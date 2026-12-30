'use strict'
const crypto=require('crypto'),express=require('express'),features=require('./aurora.json')
const digest=s=>crypto.createHash('sha256').update(s).digest('hex')
const validDate=x=>typeof x==='string'&&/^20\d\d-\d\d-\d\d$/.test(x)&&isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x
const ensure=(test,msg='Провери данните.')=>{if(!test)throw Object.assign(Error(msg),{safe:true})}
const round=Math.round
module.exports=({db,app,auth,fail,adminId,isAdmin,checkPass,limit,holidayDates})=>{
 db.exec(`
 CREATE TABLE IF NOT EXISTS au_pref(uid INTEGER REFERENCES users(id) ON DELETE CASCADE,k INTEGER,v TEXT,PRIMARY KEY(uid,k));
 CREATE TABLE IF NOT EXISTS au_acl(uid INTEGER REFERENCES users(id) ON DELETE CASCADE,k INTEGER,PRIMARY KEY(uid,k));
 CREATE TABLE IF NOT EXISTS au_device(token TEXT PRIMARY KEY REFERENCES sessions(token_hash) ON DELETE CASCADE,id TEXT UNIQUE,agent TEXT,last INTEGER);
 CREATE TABLE IF NOT EXISTS au_clock(id INTEGER PRIMARY KEY,uid INTEGER REFERENCES users(id) ON DELETE CASCADE,shift INTEGER,plan TEXT,start INTEGER,finish INTEGER,paused INTEGER,rest INTEGER DEFAULT 0);
 CREATE UNIQUE INDEX IF NOT EXISTS au_active ON au_clock(uid) WHERE finish IS NULL;
 CREATE TABLE IF NOT EXISTS au_files(id INTEGER PRIMARY KEY,uid INTEGER REFERENCES users(id) ON DELETE CASCADE,name TEXT,stamp INTEGER,data BLOB);
 CREATE TABLE IF NOT EXISTS au_keys(uid INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,digest TEXT UNIQUE,expires INTEGER,scope TEXT);
 CREATE TABLE IF NOT EXISTS au_pin(uid INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,salt TEXT,pin TEXT,tries INTEGER DEFAULT 0,until INTEGER DEFAULT 0);
 CREATE TABLE IF NOT EXISTS au_events(id INTEGER PRIMARY KEY AUTOINCREMENT,uid INTEGER REFERENCES users(id) ON DELETE CASCADE,stamp INTEGER,op TEXT,old TEXT,fresh TEXT);
 CREATE INDEX IF NOT EXISTS au_index ON au_events(uid,id);
 CREATE TABLE IF NOT EXISTS au_station(id INTEGER PRIMARY KEY,rev INTEGER,data TEXT);
 INSERT OR IGNORE INTO au_station VALUES(1,0,'{"count":12,"cells":{}}');
 `)
 const row=p=>"json_object('id',"+p+".id,'starts_at',"+p+".starts_at,'ends_at',"+p+".ends_at,'kind',"+p+".kind,'note',"+p+".note,'reported_centi',"+p+".reported_centi)"
 for(const op of ['INSERT','UPDATE','DELETE']){
 const u=op==='DELETE'?'OLD':'NEW'
 db.exec(`CREATE TRIGGER IF NOT EXISTS au_track_${op} AFTER ${op} ON shifts WHEN EXISTS(SELECT 1 FROM users WHERE id=${u}.user_id)
 BEGIN INSERT INTO au_events(uid,stamp,op,old,fresh) VALUES(${u}.user_id,CAST(unixepoch('subsec')*1000 AS INTEGER),'${op}',${op==='INSERT'?'NULL':row('OLD')},${op==='DELETE'?'NULL':row('NEW')}); END`)
 }
 const has=(u,k)=>app.locals.allowIQ(u,300+Number(k))
 const grant=(u,k)=>u===adminId||!!db.prepare('SELECT 1 FROM sn_access WHERE uid=? AND k=? AND until>?').get(u,k,Date.now())&&has(u,410)||!!db.prepare('SELECT 1 FROM au_acl WHERE uid=? AND k=?').get(u,k)
 const pref=(u,k)=>JSON.parse(db.prepare('SELECT v FROM au_pref WHERE uid=? AND k=?').get(u,k)?.v||'{}')
 const put=(u,k,v)=>db.prepare('INSERT OR REPLACE INTO au_pref VALUES(?,?,?)').run(u,k,JSON.stringify(v))
 const shifts=u=>db.prepare('SELECT id,starts_at,ends_at,kind,note,reported_centi FROM shifts WHERE user_id=? ORDER BY starts_at').all(u)
 const live=u=>db.prepare('SELECT * FROM au_clock WHERE uid=? AND finish IS NULL').get(u)
 const siteKeys=[399,400,442,443,444,445,446,447,448,449,450,451]
 const siteAllowed=(u,k)=>(grant(u,k)||has(u,233)&&grant(u,233))&&(![442,443,444,445,446,450].includes(k)||has(u,400))&&(![448,449].includes(k)||has(u,399))
 const guard=k=>(q,r,n)=>{
 const u=q.userId
 if(siteKeys.includes(k)&&!siteAllowed(u,k)||!has(u,k)||([220,283,410].includes(k)&&u!==adminId)||([233,285].includes(k)&&!grant(u,k))||(k===216&&!isAdmin(u)))return fail(r,403,'Нямаш достъп до този модул.')
 n()
 }
 const run=fn=>(q,r)=>{try{r.set('Cache-Control','private,no-store').json(fn(q.userId,q.body||{},q)||{ok:true})}catch(e){if(!e.safe)console.error(e);fail(r,e.safe?409:500,e.safe?e.message:'Промяната не е записана.')}}
 const get=(url,k,fn)=>app.get('/api/au/'+url,auth,guard(k),run(fn))
 const post=(url,k,fn)=>app.post('/api/au/'+url,auth,guard(k),run(fn))
 const keys=Object.keys(features).map(Number)
 const writable=[293,298,301,305,310,311,337,343,344,345,312,313,314,315,316,317,372,374,385,422,423,424,441,351,364,432,433,434,435,436,437,438,439,440,399,400,442,443,444,445,446,447,448,449,450,451,341,416,420,421,452,453,454,455,456,457,458,459,460,461,471,201,202,204,205,207,208,210,212,214,215,217,230,238,240,272,273,280,281,282,285]
 const device=q=>db.prepare('INSERT INTO au_device VALUES(?,?,?,?) ON CONFLICT(token) DO UPDATE SET last=excluded.last').run(q.sessionHash,crypto.randomUUID(),String(q.get('user-agent')||'').slice(0,200),Date.now())
 app.get('/api/au/context',auth,run((u,b,q)=>{
 device(q)
 const off=new Set(app.locals.policy74(u)),enabled=k=>!off.has(String(k+300))
 const available=siteKeys.filter(k=>enabled(k)&&(grant(u,k)||enabled(233)&&grant(u,233)))
 const personal=db.prepare('SELECT k,v FROM au_pref WHERE uid=?').all(u).filter(x=>enabled(x.k)&&x.k!==285||x.k===285&&enabled(285)&&grant(u,285))
 return {now:Date.now(),prefs:Object.fromEntries(personal.map(x=>[x.k,JSON.parse(x.v)])),grants:[233,285].filter(k=>grant(u,k)).concat(available),active:enabled(211)?live(u)||null:null,latest:db.prepare('SELECT max(id) id FROM au_events WHERE uid=?').get(u).id||0}
 }))
 app.post('/api/au/prefs/:id',auth,(q,r,next)=>{
 const k=Number(q.params.id)
 if(!writable.includes(k))return fail(r,403,'Непозната настройка.')
 guard(k)(q,r,next)
 },run((u,b,q)=>{
 const k=Number(q.params.id)
 ensure(b&&typeof b==='object'&&!Array.isArray(b)&&JSON.stringify(b).length<90000)
 ensure(Object.values(b).every(x=>typeof x==='string'||typeof x==='number'||typeof x==='boolean'))
 if(k===230)ensure(Object.entries(b).every(([d,v])=>d==='share'?typeof v==='boolean':validDate(d)&&['day','night','off','both'].includes(v)))
 put(u,k,b)
 }))
 get('history',213,u=>({items:shifts(u),days:db.prepare('SELECT date,kind FROM calendar_absences WHERE user_id=?').all(u)}))
 get('events',272,(u,b,q)=>db.prepare('SELECT * FROM au_events WHERE uid=? AND id<? ORDER BY id DESC LIMIT 100').all(u,Number(q.query.before)||Number.MAX_SAFE_INTEGER).map(x=>({...x,old:JSON.parse(x.old),fresh:JSON.parse(x.fresh)})))
 get('asof/:id',272,(u,b,q)=>{
 const id=Number(q.params.id)
 const change=db.prepare('SELECT old,fresh FROM au_events WHERE uid=? AND id=?').get(u,id)
 ensure(change,'Няма такава промяна.')
 const month=JSON.parse(change.old||change.fresh).starts_at.slice(0,7)
 const rows=new Map(shifts(u).map(s=>[s.id,s]))
 for(const event of db.prepare('SELECT old,fresh FROM au_events WHERE uid=? AND id>=? ORDER BY id DESC').iterate(u,id)){
  if(event.fresh)rows.delete(JSON.parse(event.fresh).id)
  if(event.old){const s=JSON.parse(event.old);rows.set(s.id,s)}
 }
 return {month,items:[...rows.values()].filter(s=>s.starts_at.startsWith(month)||s.ends_at.startsWith(month)).sort((a,b)=>a.starts_at.localeCompare(b.starts_at))}
 })
 get('radar',205,(u,b,q)=>db.prepare('SELECT stamp,op,id FROM au_events WHERE uid=? AND id>? ORDER BY id DESC LIMIT 50').all(u,Number(q.query.since)||0))
 post('clock',211,db.transaction((u,b)=>{
 const t=Date.now(),a=live(u)
 if(b.action==='enable'){ensure(typeof b.enabled==='boolean'&&(!a||b.enabled),'Приключи активната работа преди изключване.');put(u,211,{enabled:b.enabled});return}
 ensure(pref(u,211).enabled===true,'Активирай отчитането в настройките на модула.')
 if(b.action==='start'){
 ensure(!a,'Вече има започната работа.')
 const s=shifts(u).find(x=>x.id===b.shift)
 ensure(!b.shift||s,'Смяната липсва.')
 ensure(!s||Math.abs(Date.parse(s.starts_at)-t)<36*3600000,'Избери съседна смяна или работа извън графика.')
 ensure(!s||!db.prepare('SELECT 1 FROM au_clock WHERE uid=? AND shift=? AND json_extract(plan,\'$.starts_at\')=?').get(u,s.id,s.starts_at),'Тази смяна вече е записана. Коригирай часа от историята.')
 db.prepare('INSERT INTO au_clock(uid,shift,plan,start) VALUES(?,?,?,?)').run(u,s?.id||null,JSON.stringify(s||null),t)
 }else if(b.action==='edit'||b.action==='manual'){
 const {start,finish,rest}=b
 ensure([start,finish,rest].every(Number.isSafeInteger)&&start>=946684800000&&start<finish&&finish<=t&&finish-start<=48*3600000&&rest>=0&&rest<finish-start,'Невалиден период или почивка. Часовете трябва да са в миналото.')
 const old=b.action==='edit'?db.prepare('SELECT * FROM au_clock WHERE id=? AND uid=?').get(b.id,u):null
 ensure(b.action==='manual'||old,'Няма такъв запис.')
 ensure(!db.prepare('SELECT 1 FROM au_clock WHERE uid=? AND id<>? AND start<? AND coalesce(finish,?)>?').get(u,old?.id||0,finish,t,start),'Има застъпващ се запис.')
 if(old)db.prepare('UPDATE au_clock SET start=?,finish=?,rest=?,paused=NULL WHERE uid=? AND id=?').run(start,finish,rest,u,b.id)
 else{
 const s=shifts(u).find(x=>x.id===b.shift)
 ensure(!b.shift||s)
 ensure(!s||!db.prepare("SELECT 1 FROM au_clock WHERE uid=? AND shift=? AND json_extract(plan,'$.starts_at')=?").get(u,s.id,s.starts_at),'Смяната вече има запис.')
 db.prepare('INSERT INTO au_clock(uid,shift,plan,start,finish,rest) VALUES(?,?,?,?,?,?)').run(u,s?.id||null,JSON.stringify(s||null),start,finish,rest)
 }
 }else{
 ensure(a&&b.id===a.id,'Обнови страницата. Активният запис е променен.')
 const rest=a.rest+(a.paused?t-a.paused:0)
 if(b.action==='finish'){ensure(t>a.start+rest);db.prepare('UPDATE au_clock SET finish=?,rest=?,paused=NULL WHERE id=?').run(t,rest,a.id)}
 else{ensure(b.action===(a.paused?'resume':'pause'));db.prepare('UPDATE au_clock SET paused=?,rest=? WHERE id=?').run(a.paused?null:t,rest,a.id)}
 }
 }))
 get('clock',211,u=>db.prepare('SELECT * FROM au_clock WHERE uid=? ORDER BY start DESC').all(u).map(x=>({...x,plan:JSON.parse(x.plan)})))
 for(const k of [226,227,240])get('time/'+k,k,u=>db.prepare('SELECT * FROM au_clock WHERE uid=? AND finish IS NOT NULL ORDER BY start DESC').all(u).map(x=>({...x,plan:JSON.parse(x.plan)})))
 get('devices',250,(u,b,q)=>db.prepare('SELECT d.id,d.agent,d.last,s.expires_at,s.locked,s.token_hash=? current FROM sessions s LEFT JOIN au_device d ON d.token=s.token_hash WHERE s.user_id=? AND expires_at>? ORDER BY current DESC').all(q.sessionHash,u,Date.now()))
 get('sessions75',337,(u,b,q)=>db.prepare('SELECT d.id,d.agent,d.last,s.expires_at,s.locked,s.token_hash=? current FROM sessions s LEFT JOIN au_device d ON d.token=s.token_hash WHERE s.user_id=? AND expires_at>? ORDER BY current DESC').all(q.sessionHash,u,Date.now()))
 post('revoke',250,(u,b,q)=>{ensure(typeof b.id==='string');ensure(db.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>? AND token_hash=(SELECT token FROM au_device WHERE id=?)').run(u,q.sessionHash,b.id).changes)})
 post('revoke75',337,(u,b,q)=>{ensure(typeof b.id==='string');ensure(db.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>? AND token_hash=(SELECT token FROM au_device WHERE id=?)').run(u,q.sessionHash,b.id).changes)})
 const station=()=>{const x=db.prepare('SELECT * FROM au_station').get();return {revision:x.rev,...JSON.parse(x.data)}}
 get('station',233,station)
 post('station',233,db.transaction((u,b)=>{
 const x=station();ensure(x.revision===b.revision,'Има нови данни. Обнови картата.')
 if(b.count){ensure(u===adminId&&[6,12].includes(b.count));x.count=b.count}
 else{
 ensure(Number.isInteger(b.id)&&b.id>0&&b.id<=x.count&&['ok','clean','issue','idle'].includes(b.status)&&typeof b.note==='string'&&b.note.length<=160)
 x.cells[b.id]={status:b.status,note:b.note,stamp:Date.now(),author:db.prepare('SELECT username FROM users WHERE id=?').get(u).username}
 }
 db.prepare('UPDATE au_station SET rev=rev+1,data=? WHERE id=1').run(JSON.stringify({count:x.count,cells:x.cells}));return station()
 }))
 get('labs',216,u=>{ensure(isAdmin(u));return db.prepare('SELECT id,username FROM users ORDER BY username').all().map(x=>({...x,station:grant(x.id,233),beta:grant(x.id,285),owner:x.id===adminId}))})
 post('labs',216,(u,b)=>{
 ensure(isAdmin(u)&&[233,285].includes(b.k)&&Number.isSafeInteger(b.id)&&b.id!==adminId&&typeof b.allow==='boolean'&&db.prepare('SELECT id FROM users WHERE id=?').get(b.id))
 db.prepare(b.allow?'INSERT OR IGNORE INTO au_acl(uid,k) VALUES(?,?)':'DELETE FROM au_acl WHERE uid=? AND k=?').run(b.id,b.k)
 })
 const files=u=>db.prepare('SELECT id,name,stamp,length(data) size FROM au_files WHERE uid=? ORDER BY id DESC').all(u)
 get('files',248,files)
 app.post('/api/au/upload',auth,guard(248),express.raw({type:'application/octet-stream',limit:'5mb'}),run((u,b,q)=>{
 ensure(Buffer.isBuffer(b)&&b.length&&typeof q.query.name==='string'&&q.query.name.length<=120)
 ensure(files(u).reduce((s,x)=>s+x.size,0)+b.length<=52428800,'Лимитът е 50 MB на профил.')
 return {id:db.prepare('INSERT INTO au_files(uid,name,stamp,data) VALUES(?,?,?,?)').run(u,q.query.name,Date.now(),b).lastInsertRowid}
 }))
 app.get('/api/au/file/:id',auth,guard(248),(q,r)=>{
 const f=db.prepare('SELECT name,data FROM au_files WHERE uid=? AND id=?').get(q.userId,q.params.id)
 if(!f)return fail(r,404,'Липсва файл.')
 r.set({'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'",'Cache-Control':'private,no-store','Content-Disposition':"attachment; filename*=UTF-8''"+encodeURIComponent(f.name.replace(/[\/\\]/g,'_'))}).type('application/octet-stream').send(f.data)
 })
 post('delete',248,(u,b)=>{ensure(db.prepare('DELETE FROM au_files WHERE uid=? AND id=?').run(u,b.id).changes)})
 get('keys',261,u=>db.prepare('SELECT expires,scope FROM au_keys WHERE uid=?').get(u)||{})
 post('keys',261,(u,b)=>{
 if(b.remove){db.prepare('DELETE FROM au_keys WHERE uid=?').run(u);return}
 ensure(['counts','hours','all'].includes(b.scope))
 const token=crypto.randomBytes(32).toString('base64url')
 db.prepare('INSERT OR REPLACE INTO au_keys VALUES(?,?,?,?)').run(u,digest(token),Date.now()+2592000000,b.scope)
 return {token}
 })
 app.get('/api/aurora/stats',limit,(q,r)=>{
 const key=db.prepare("SELECT * FROM au_keys WHERE digest=? AND expires>?").get(digest((q.get('authorization')||'').replace(/^Bearer /,'')),Date.now())
 if(!key||!has(key.uid,261)||db.prepare("SELECT 1 FROM v51_flags WHERE user_id=? AND flag='suspended'").get(key.uid))return fail(r,401,'Невалиден достъп.')
 const a=shifts(key.uid).filter(s=>Date.parse(s.ends_at)<=Date.now())
 r.set('Cache-Control','no-store').json({...key.scope!=='hours'&&{completed:a.length,nights:a.filter(x=>x.kind==='night').length},...key.scope!=='counts'&&{scheduledHours:round(a.reduce((n,x)=>n+Date.parse(x.ends_at)-Date.parse(x.starts_at),0)/36000)/100}})
 })
 const verify=(u,password)=>typeof password==='string'&&password.length<=256&&checkPass(password,db.prepare('SELECT password_hash FROM users WHERE id=?').get(u).password_hash)
 require('./supernova')({db,app,auth,limit,guard,get,post,features,has,shifts,live,pref,put,adminId,siteAllowed,ensure,run,verify,digest,fail,grant})
 app.locals.snReady=true
 app.post('/api/au/pin',auth,guard(206),limit,run((u,b)=>{
 ensure(verify(u,b.password),'Провери паролата.')
 if(b.pin===''){db.prepare('DELETE FROM au_pin WHERE uid=?').run(u);return}
 ensure(typeof b.pin==='string'&&/^\d{6,10}$/.test(b.pin),'Избери от 6 до 10 цифри.')
 const salt=crypto.randomBytes(16).toString('hex')
 db.prepare('INSERT OR REPLACE INTO au_pin(uid,salt,pin) VALUES(?,?,?)').run(u,salt,crypto.scryptSync(b.pin,salt,32).toString('hex'))
 }))
 app.post('/api/au/unlock',limit,auth,guard(206),run((u,b,q)=>{
 const p=db.prepare('SELECT * FROM au_pin WHERE uid=?').get(u)
 ensure(p&&p.until<=Date.now()&&typeof b.pin==='string'&&/^\d{6,10}$/.test(b.pin),'Използвай парола или опитай по-късно.')
 if(!crypto.timingSafeEqual(Buffer.from(p.pin,'hex'),crypto.scryptSync(b.pin,p.salt,32))){
 db.prepare('UPDATE au_pin SET tries=?,until=? WHERE uid=?').run((p.tries+1)%5,p.tries>=4?Date.now()+900000:0,u)
 ensure(false,'Провери PIN кода.')
 }
 db.prepare('UPDATE au_pin SET tries=0,until=0 WHERE uid=?').run(u)
 db.prepare('UPDATE sessions SET locked=0 WHERE token_hash=?').run(q.sessionHash)
 }))
 db.exec('CREATE TABLE IF NOT EXISTS au_backups(id INTEGER PRIMARY KEY,uid INTEGER REFERENCES users(id) ON DELETE CASCADE,stamp INTEGER,data TEXT)')
 const backup=u=>({
 format:'SHIFTOS-74',stamp:Date.now(),shifts:rowsForBackup(u),settings:db.prepare('SELECT * FROM settings WHERE user_id=?').get(u),
 salaries:db.prepare('SELECT month,cents FROM personal_salary WHERE user_id=?').all(u),
 days:db.prepare('SELECT date,kind FROM calendar_absences WHERE user_id=?').all(u),tags:db.prepare('SELECT date,label,color FROM ultra_marks WHERE uid=?').all(u),
 clocks:db.prepare('SELECT * FROM au_clock WHERE finish IS NOT NULL AND uid=?').all(u),
 preferences:db.prepare('SELECT k,v FROM au_pref WHERE uid=?').all(u)})
 const rowsForBackup=u=>db.prepare('SELECT s.*,m.confirmed_at,m.emergency FROM shifts s LEFT JOIN v41_shift_meta m ON m.shift_id=s.id WHERE s.user_id=?').all(u)
 const backups=u=>db.prepare('SELECT id,stamp,length(data) size FROM au_backups WHERE uid=? ORDER BY id DESC').all(u)
 get('backups',218,backups)
 get('backup/:id',218,(u,b,q)=>{const a=db.prepare('SELECT data FROM au_backups WHERE uid=? AND id=?').get(u,q.params.id);ensure(a);return JSON.parse(a.data)})
 post('backup',218,db.transaction((u,b)=>{
 if(!b.id){
 const x=backup(u)
 db.prepare('INSERT INTO au_backups(uid,stamp,data) VALUES(?,?,?)').run(u,x.stamp,JSON.stringify(x))
 db.prepare('DELETE FROM au_backups WHERE uid=? AND id NOT IN (SELECT id FROM au_backups WHERE uid=? ORDER BY id DESC LIMIT 10)').run(u,u)
 return backups(u)
 }
 const f=db.prepare('SELECT data FROM au_backups WHERE id=? AND uid=?').get(b.id,u);ensure(f)
 const a=JSON.parse(f.data),existing=shifts(u),missing=a.shifts.filter(x=>!existing.some(y=>y.starts_at===x.starts_at))
 const blocked=db.prepare('SELECT 1 FROM v52_month_locks WHERE user_id=? AND month=? UNION SELECT 1 FROM nx_schedule_locks WHERE user_id=? AND month=?')
 const locked=y=>blocked.get(u,y.slice(0,7),u,y.slice(0,7))
 const saved=missing.filter(x=>![x.starts_at,x.ends_at].some(y=>locked(y)||db.prepare('SELECT 1 FROM calendar_absences WHERE user_id=? AND date=? UNION SELECT 1 FROM v6_protected_days WHERE user_id=? AND date=?').get(u,y.slice(0,10),u,y.slice(0,10)))&&!existing.some(y=>y.ends_at>x.starts_at&&y.starts_at<x.ends_at))
 if(!b.commit)return {added:saved.length,skipped:a.shifts.length-saved.length}
 ensure(verify(u,b.password),'Провери паролата.')
 for(const s of saved){
 const id=db.prepare('INSERT INTO shifts(user_id,starts_at,ends_at,kind,note,reported_centi) VALUES(?,?,?,?,?,?)').run(u,s.starts_at,s.ends_at,s.kind,s.note,s.reported_centi).lastInsertRowid
 if(s.confirmed_at||s.emergency)db.prepare('INSERT OR REPLACE INTO v41_shift_meta(shift_id,confirmed_at,emergency) VALUES(?,?,?)').run(id,s.confirmed_at,s.emergency||0)
 }
 for(const x of a.tags)db.prepare('INSERT OR IGNORE INTO ultra_marks VALUES(?,?,?,?)').run(u,x.date,x.label,x.color)
 for(const x of a.days)if(!locked(x.date)&&!db.prepare('SELECT 1 FROM shifts WHERE user_id=? AND substr(starts_at,1,10)=?').get(u,x.date))db.prepare('INSERT OR IGNORE INTO calendar_absences(user_id,date,kind) VALUES(?,?,?)').run(u,x.date,x.kind)
 for(const x of a.salaries)if(!locked(x.month))db.prepare('INSERT OR IGNORE INTO personal_salary(user_id,month,cents) VALUES(?,?,?)').run(u,x.month,x.cents)
 for(const x of a.clocks)if(!db.prepare('SELECT 1 FROM au_clock WHERE uid=? AND start<? AND coalesce(finish,?)>?').get(u,x.finish,Date.now(),x.start))db.prepare('INSERT INTO au_clock(uid,start,finish,rest,plan,shift) VALUES(?,?,?,?,?,?)').run(u,x.start,x.finish,x.rest,x.plan,x.shift)
 if(b.settings){
 for(const x of a.preferences)if(writable.includes(x.k)&&has(u,x.k))put(u,x.k,JSON.parse(x.v))
 if(a.settings){const x=a.settings;db.prepare('UPDATE settings SET hourly_rate=?,night_credit=?,reminder_minutes=?,holiday_mode=?,holiday_value=? WHERE user_id=?').run(x.hourly_rate,x.night_credit,x.reminder_minutes,x.holiday_mode,x.holiday_value,u)}
 }
 return {added:saved.length}
 }))
 get('sentinel',221,u=>{
 const a=shifts(u),duplicates=a.filter((x,i)=>i&&a[i-1].starts_at===x.starts_at),bad=a.filter(x=>!(Date.parse(x.ends_at)>Date.parse(x.starts_at)))
 return {integrity:db.pragma('quick_check(1)',{simple:true})==='ok',duplicates:duplicates.length,invalid:bad.length,backup:backups(u)[0]?.stamp,orphan:!!live(u)&&Date.now()-live(u).start>64800000,clock:!!live(u),modules:keys.length}
 })
 get('owner',283,u=>({users:db.prepare('SELECT COUNT(*) n FROM users').get().n,active:db.prepare('SELECT count(*) n FROM au_device WHERE last>?').get(Date.now()-300000).n,events:db.prepare('SELECT stamp,op FROM au_events ORDER BY id DESC LIMIT 20').all(),uptime:round(process.uptime()),memory:round(process.memoryUsage().rss/1048576)}))
 get('god',220,u=>({counts:db.prepare('SELECT (SELECT count(*) FROM users) users,(SELECT count(*) FROM shifts) shifts,(SELECT count(*) FROM au_clock WHERE finish IS NULL) active').get(),memory:round(process.memoryUsage().rss/1048576),uptime:round(process.uptime())}))
 get('availability',230,(u,b,q)=>{const date=q.query.date;ensure(validDate(date));return db.prepare("SELECT users.username,p.v FROM au_pref p JOIN users ON users.id=p.uid WHERE p.k=230").all().flatMap(x=>{const a=JSON.parse(x.v);return a[date]&&a.share===true?[{username:x.username,status:a[date]}]:[]})})
}
