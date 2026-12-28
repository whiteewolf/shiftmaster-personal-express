'use strict';
// ShiftMaster 4.1: personal data, feature entitlements and maintenance gate.
module.exports=function({app,db,auth,requireAdmin,fail,parseShift,shiftAccounting,isAdmin,cookies,hash,audit,v4,v42}){
 db.exec(`
 CREATE TABLE IF NOT EXISTS v41_access(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,price INTEGER NOT NULL DEFAULT 0,beta INTEGER NOT NULL DEFAULT 0);
 CREATE TABLE IF NOT EXISTS v41_config(id INTEGER PRIMARY KEY CHECK(id=1),maintenance INTEGER NOT NULL DEFAULT 0,maintenance_message TEXT NOT NULL DEFAULT 'Обновяваме ShiftMaster. Благодарим за търпението!',banner_enabled INTEGER NOT NULL DEFAULT 0,banner_message TEXT NOT NULL DEFAULT '');
 INSERT OR IGNORE INTO v41_config(id) VALUES(1);
 CREATE TABLE IF NOT EXISTS v41_activity(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,last_seen INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS v41_appearance(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,glass INTEGER NOT NULL DEFAULT 0,accent TEXT NOT NULL DEFAULT '',animate INTEGER NOT NULL DEFAULT 1,wallpaper TEXT NOT NULL DEFAULT 'none',image TEXT NOT NULL DEFAULT '',seasonal INTEGER NOT NULL DEFAULT 1);
 CREATE TABLE IF NOT EXISTS v41_shift_meta(shift_id INTEGER PRIMARY KEY REFERENCES shifts(id) ON DELETE CASCADE,emergency INTEGER NOT NULL DEFAULT 0,confirmed_at INTEGER);
 CREATE TABLE IF NOT EXISTS v41_deductions(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,month TEXT NOT NULL,cents INTEGER NOT NULL,PRIMARY KEY(user_id,month));
 CREATE TRIGGER IF NOT EXISTS v41_reset_confirmation AFTER UPDATE OF starts_at,ends_at,kind ON shifts WHEN new.starts_at<>old.starts_at OR new.ends_at<>old.ends_at OR new.kind<>old.kind BEGIN UPDATE v41_shift_meta SET confirmed_at=NULL WHERE shift_id=new.id; END;
 `);
 const config=()=>db.prepare('SELECT maintenance,maintenance_message,banner_enabled,banner_message FROM v41_config WHERE id=1').get();
 const rights=id=>db.prepare('SELECT price,beta FROM v41_access WHERE user_id=?').get(id)||{price:0,beta:0};
 const prefs=id=>db.prepare('SELECT glass,accent,animate,wallpaper,image,seasonal FROM v41_appearance WHERE user_id=?').get(id)||{glass:0,accent:'',animate:1,wallpaper:'none',image:'',seasonal:1};
 const track=id=>db.prepare('INSERT INTO v41_activity VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET last_seen=excluded.last_seen WHERE last_seen<excluded.last_seen-30000').run(id,Date.now());
 const noCache=(req,res,next)=>{res.set('Cache-Control','no-store');next()};
 const validMonth=m=>typeof m==='string'&&/^20\d\d-(0[1-9]|1[0-2])$/.test(m);
 const cents=n=>Number.isSafeInteger(n)&&n>=0&&n<=100000000;
 const ownShift=(id,user)=>db.prepare('SELECT id,starts_at,ends_at,kind,note FROM shifts WHERE id=? AND user_id=?').get(id,user);
 const allowedFinance=(req,res,next)=>v4.flags().finance?next():fail(res,403,'Finance е изключен.');
 const entitlement=k=>(req,res,next)=>rights(req.userId)[k]?next():fail(res,403,'Нямаш достъп до тази функция.');
 // This endpoint deliberately exposes only a maintenance message & the next start of the caller's own shift.
 app.get('/api/v41/gate',noCache,(req,res)=>{
   v42.refresh();
   const token=cookies(req).sm_session,session=token?db.prepare('SELECT user_id,locked FROM sessions WHERE token_hash=? AND expires_at>?').get(hash(token),Date.now()):null,c=config(),status=v42.effective(),admin=!!(session&&isAdmin(session.user_id)),active=status.blocked&&!admin;
   let next=null,r={price:0,beta:0};if(session&&!session.locked){track(session.user_id);r=rights(session.user_id);if(active){const now=Date.now();next=db.prepare('SELECT starts_at FROM shifts WHERE user_id=? ORDER BY starts_at').all(session.user_id).map(s=>Date.parse(s.starts_at)).find(t=>Number.isFinite(t)&&t>now)??null;}}
   res.json({active,maintenance:status.blocked,status,authenticated:!!session,locked:!!session?.locked,admin,next,server_now:Date.now(),message:status.message,banner:!!session&&!session.locked&&!active&&!!c.banner_enabled?c.banner_message:'',rights:r});
 });
 app.get('/api/v41/data',auth,noCache,(req,res)=>{const id=req.userId;res.json({rights:rights(id),appearance:prefs(id),meta:db.prepare('SELECT m.shift_id,m.emergency,m.confirmed_at FROM v41_shift_meta m JOIN shifts s ON s.id=m.shift_id WHERE s.user_id=?').all(id),deductions:v4.flags().finance?db.prepare('SELECT month,cents FROM v41_deductions WHERE user_id=?').all(id):[]})});
 app.put('/api/v41/appearance',auth,(req,res)=>{
   if(!v4.flags().custom)return fail(res,403,'Персонализацията е изключена.');
   const {glass,accent,animate,wallpaper,image,seasonal}=req.body||{};
   if(![glass,animate,seasonal].every(x=>typeof x==='boolean')||typeof accent!=='string'||!(accent===''||/^#[0-9a-f]{6}$/i.test(accent))||!['none','aurora','midnight','carbon','sunset','image'].includes(wallpaper)||typeof image!=='string'||image.length>360000||(image&&!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(image))||(wallpaper==='image'&&!image))return fail(res,400,'Невалидни визуални настройки.');
   if(image){const raw=Buffer.from(image.split(',')[1],'base64');if(raw.length<4||raw[0]!==255||raw[1]!==216||raw[raw.length-2]!==255||raw.at(-1)!==217)return fail(res,400,'Невалидна JPEG снимка.');}
   db.prepare('INSERT INTO v41_appearance VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET glass=excluded.glass,accent=excluded.accent,animate=excluded.animate,wallpaper=excluded.wallpaper,image=excluded.image,seasonal=excluded.seasonal').run(req.userId,+glass,accent.toLowerCase(),+animate,wallpaper,wallpaper==='image'?image:'',+seasonal);res.json({ok:true});
 });
 app.put('/api/v41/confirm/:id',auth,(req,res)=>{
   const s=ownShift(req.params.id,req.userId);if(!s)return fail(res,404,'Смяната не е намерена.');
   const confirmed=req.body?.confirmed;if(typeof confirmed!=='boolean'||(confirmed&&Date.parse(s.starts_at)>Date.now()))return fail(res,400,'Потвърждението е достъпно от началото на смяната.');
   db.prepare('INSERT INTO v41_shift_meta(shift_id,confirmed_at) VALUES(?,?) ON CONFLICT(shift_id) DO UPDATE SET confirmed_at=excluded.confirmed_at').run(s.id,confirmed?Date.now():null);res.json({ok:true});
 });

 // v4.2.6: confirm/revoke all existing shifts for this account, without date selection.
 // Server-side transaction and ownership filter; only completed shifts can be confirmed.
 app.post('/api/v41/confirm/all',auth,(req,res)=>{
   const confirmed=req.body?.confirmed;
   if(typeof confirmed!=='boolean')return fail(res,400,'Невалидно действие.');
   const now=Date.now();
   const rows=db.prepare(`SELECT s.id,s.starts_at,s.ends_at,m.confirmed_at FROM shifts s LEFT JOIN v41_shift_meta m ON m.shift_id=s.id WHERE s.user_id=? ORDER BY s.id`).all(req.userId);
   const result=db.transaction(()=>{
     let updated=0,skipped=0;
     const put=db.prepare('INSERT INTO v41_shift_meta(shift_id,confirmed_at) VALUES(?,?) ON CONFLICT(shift_id) DO UPDATE SET confirmed_at=excluded.confirmed_at');
     for(const row of rows){
       if((confirmed&&(Date.parse(row.starts_at)>now||(req.body?.completedOnly===true&&Date.parse(row.ends_at)>now)))||(confirmed?!!row.confirmed_at:!row.confirmed_at)){skipped++;continue;}
       put.run(row.id,confirmed?now:null);updated++;
     }
     return {updated,skipped,total:rows.length};
   })();
   res.json(result);
 });
 app.post('/api/v41/confirm/bulk',auth,(req,res)=>{
   const {dates,confirmed}=req.body||{};
   if(!Array.isArray(dates)||dates.length<1||dates.length>2000||new Set(dates).size!==dates.length||dates.some(d=>typeof d!=='string'||!/^20\d{2}-(0[1-9]|1[0-2])-([0-2]\d|3[01])$/.test(d)||new Date(d+'T12:00:00Z').toISOString().slice(0,10)!==d)||typeof confirmed!=='boolean')return fail(res,400,'Избери валидни дати и действие.');
   const find=db.prepare('SELECT s.id,s.starts_at,s.ends_at,m.confirmed_at FROM shifts s LEFT JOIN v41_shift_meta m ON m.shift_id=s.id WHERE s.user_id=? AND substr(s.starts_at,1,10)=?');
   const put=db.prepare('INSERT INTO v41_shift_meta(shift_id,confirmed_at) VALUES(?,?) ON CONFLICT(shift_id) DO UPDATE SET confirmed_at=excluded.confirmed_at');
   const result=db.transaction(()=>{let updated=0,skipped=0;const now=Date.now();for(const date of dates){for(const row of find.all(req.userId,date)){if((confirmed&&Date.parse(row.starts_at)>now)||(confirmed?!!row.confirmed_at:!row.confirmed_at)){skipped++;continue;}put.run(row.id,confirmed?now:null);updated++;}}return {updated,skipped}})();
   res.json(result);
 });
 app.post('/api/v41/emergency',auth,(req,res)=>{
   const s=parseShift(req.body||{});if(!s)return fail(res,400,'Невалидни часове на извънредната смяна.');
   const result=db.transaction(()=>{const overlap=db.prepare('SELECT 1 FROM shifts WHERE user_id=? AND starts_at<? AND ends_at>?').get(req.userId,s.ends_at,s.starts_at);if(overlap)return null;const id=Number(db.prepare('INSERT INTO shifts(user_id,starts_at,ends_at,kind,note) VALUES(?,?,?,?,?)').run(req.userId,s.starts_at,s.ends_at,s.kind,s.note).lastInsertRowid);db.prepare('INSERT INTO v41_shift_meta(shift_id,emergency) VALUES(?,1)').run(id);return id})();
   if(result===null)return fail(res,409,'Смяната се застъпва със съществуваща.');res.json({id:result,...s});
 });
 app.put('/api/v41/deductions',auth,allowedFinance,(req,res)=>{const {month,cents:amount}=req.body||{};if(!validMonth(month)||!cents(amount))return fail(res,400,'Невалидна сума или месец.');db.prepare('INSERT INTO v41_deductions VALUES(?,?,?) ON CONFLICT(user_id,month) DO UPDATE SET cents=excluded.cents').run(req.userId,month,amount);res.json({ok:true})});
 app.post('/api/v41/price',auth,allowedFinance,entitlement('price'),(req,res)=>{const amount=req.body?.cents;if(!cents(amount))return fail(res,400,'Невалидна цена.');const rate=db.prepare('SELECT hourly_rate FROM settings WHERE user_id=?').get(req.userId)?.hourly_rate||0;if(rate<=0)return fail(res,400,'Задай почасова ставка в Настройки.');const hours=amount/100/rate;res.json({hours,shifts:hours/12,rate})});
 // The beta role actually unlocks a server-backed experimental widget, not just a label.
 app.get('/api/v41/beta',auth,noCache,entitlement('beta'),(req,res)=>{const now=Date.now(),end=now+7*86400000,conf=db.prepare('SELECT hourly_rate,night_credit,holiday_mode,holiday_value FROM settings WHERE user_id=?').get(req.userId),rows=db.prepare('SELECT starts_at,ends_at,kind FROM shifts WHERE user_id=?').all(req.userId).filter(s=>Date.parse(s.starts_at)>=now&&Date.parse(s.starts_at)<end);let hours=0,pay=0;for(const s of rows){const a=shiftAccounting(s,conf);hours+=a.hours;pay+=a.pay}res.json({count:rows.length,hours,pay})});
 app.get('/api/admin/v41',auth,requireAdmin,noCache,(req,res)=>{const rows=db.prepare('SELECT u.id,u.username,u.first_name,u.last_name,COALESCE(a.price,0) price,COALESCE(a.beta,0) beta,t.last_seen,(SELECT COUNT(*) FROM sessions s WHERE s.user_id=u.id AND s.expires_at>?) sessions FROM users u LEFT JOIN v41_access a ON a.user_id=u.id LEFT JOIN v41_activity t ON t.user_id=u.id ORDER BY u.username').all(Date.now());res.json({config:config(),users:rows})});
 app.put('/api/admin/v41/access/:id',auth,requireAdmin,(req,res)=>{const {price,beta}=req.body||{};if(typeof price!=='boolean'||typeof beta!=='boolean'||!db.prepare('SELECT 1 FROM users WHERE id=?').get(req.params.id))return fail(res,400,'Невалиден потребител или права.');db.prepare('INSERT INTO v41_access VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET price=excluded.price,beta=excluded.beta').run(req.params.id,+price,+beta);audit(req.userId,'v41_access',Number(req.params.id),JSON.stringify({price,beta}));res.json({ok:true})});
 app.put('/api/admin/v41/config',auth,requireAdmin,(req,res)=>{const {maintenance,maintenance_message,banner_enabled,banner_message}=req.body||{};if(typeof maintenance!=='boolean'||typeof banner_enabled!=='boolean'||typeof maintenance_message!=='string'||!maintenance_message.trim()||maintenance_message.length>500||typeof banner_message!=='string'||banner_message.length>500||(banner_enabled&&!banner_message.trim()))return fail(res,400,'Невалидно съобщение.');db.prepare('UPDATE v41_config SET maintenance=?,maintenance_message=?,banner_enabled=?,banner_message=? WHERE id=1').run(+maintenance,maintenance_message.trim(),+banner_enabled,banner_message.trim());audit(req.userId,'v41_config',null,JSON.stringify({maintenance,banner_enabled}));v42.legacy(req.userId);res.json({ok:true})});
 return {config,track,maintenance(req,res){if(v42.effective().blocked&&!isAdmin(req.userId)&&!['/api/logout','/api/v4/unlock'].includes(req.path)){res.set('Cache-Control','no-store');res.status(503).json({error:'ShiftMaster е в режим на профилактика.',maintenance:true});return true}return false}};
};
