'use strict';
// Status and access policy are independent; the database is the source of truth.
module.exports=function({app,db,auth,requireAdmin,fail,audit,webpush,pushEnabled,v4}){
 const labels={operational:'Нормална работа',degraded:'Затруднена работа',restoring:'Възстановяване',major:'Сериозно прекъсване',unavailable:'Системата е недостъпна'};
 db.exec(`
 CREATE TABLE IF NOT EXISTS v41_config(id INTEGER PRIMARY KEY CHECK(id=1),maintenance INTEGER NOT NULL DEFAULT 0,maintenance_message TEXT NOT NULL DEFAULT 'Обновяваме ShiftMaster. Благодарим за търпението!',banner_enabled INTEGER NOT NULL DEFAULT 0,banner_message TEXT NOT NULL DEFAULT '');
 INSERT OR IGNORE INTO v41_config(id) VALUES(1);
 CREATE TABLE IF NOT EXISTS v42_status(id INTEGER PRIMARY KEY CHECK(id=1),level TEXT NOT NULL,title TEXT NOT NULL DEFAULT '',eta INTEGER,progress INTEGER,steps TEXT NOT NULL DEFAULT '[0,0,0,0]',schedule_start INTEGER,schedule_end INTEGER,schedule_block INTEGER NOT NULL DEFAULT 0,notifications INTEGER NOT NULL DEFAULT 0,updated INTEGER NOT NULL,last_phase TEXT NOT NULL DEFAULT '');
 CREATE TABLE IF NOT EXISTS v42_incidents(id INTEGER PRIMARY KEY,at INTEGER NOT NULL,actor INTEGER,level TEXT NOT NULL,title TEXT NOT NULL,message TEXT NOT NULL,blocked INTEGER NOT NULL,reason TEXT NOT NULL);
 `);
 db.prepare("INSERT OR IGNORE INTO v42_status(id,level,updated) SELECT 1,CASE WHEN maintenance=1 THEN 'degraded' ELSE 'operational' END,? FROM v41_config WHERE id=1").run(Date.now());
 const raw=()=>({...db.prepare('SELECT * FROM v42_status WHERE id=1').get(),...db.prepare('SELECT maintenance,maintenance_message,banner_enabled,banner_message FROM v41_config WHERE id=1').get()});
 function effective(now=Date.now()){
   const c=raw(),scheduled=c.schedule_start!==null&&now>=c.schedule_start&&now<c.schedule_end,blocked=!!c.maintenance||(scheduled&&!!c.schedule_block),level=scheduled&&c.level==='operational'?'degraded':c.level;
   return {level,label:labels[level],title:c.title|| (scheduled?'Планирана профилактика':blocked&&level==='operational'?'Ограничен достъп':labels[level]),message:level==='operational'&&!blocked&&!c.title?'Всички услуги са достъпни.':c.maintenance_message,blocked,eta:c.eta??(scheduled?c.schedule_end:null),progress:c.progress,steps:JSON.parse(c.steps),schedule_start:c.schedule_start,schedule_end:c.schedule_end,scheduled,notifications:!!c.notifications,updated:c.updated,version:'4.2'};
 }
 const phase=s=>JSON.stringify([s.level,s.blocked,s.scheduled]);
 function sendStatus(s){
   if(!s.notifications||!pushEnabled)return;
   const payload=JSON.stringify({title:'ShiftMaster · '+s.label,tag:'shiftmaster-status',body:s.title+(s.blocked?' · Достъпът е ограничен.':'')});
   for(const sub of db.prepare('SELECT id,subscription_json FROM subscriptions').all()){
     Promise.resolve().then(()=>webpush.sendNotification(JSON.parse(sub.subscription_json),payload,{TTL:3600})).catch(e=>{if(e.statusCode===404||e.statusCode===410)db.prepare('DELETE FROM subscriptions WHERE id=?').run(sub.id);else console.warn('Status push:',e.message)});
   }
 }
 function record(s,actor,reason){db.prepare('INSERT INTO v42_incidents(at,actor,level,title,message,blocked,reason) VALUES(?,?,?,?,?,?,?)').run(Date.now(),actor,s.level,s.title,s.message,+s.blocked,reason);db.prepare('DELETE FROM v42_incidents WHERE id NOT IN (SELECT id FROM v42_incidents ORDER BY id DESC LIMIT 300)').run()}
 function tick(){const s=effective(),p=phase(s),c=raw();if(c.last_phase===p)return;if(c.last_phase){db.transaction(()=>{record(s,null,'Автоматична промяна на графика');db.prepare('UPDATE v42_status SET updated=?,last_phase=? WHERE id=1').run(Date.now(),p)})();sendStatus(s)}else db.prepare('UPDATE v42_status SET last_phase=? WHERE id=1').run(p)}
 tick();setInterval(()=>{try{tick()}catch(e){console.error('Status schedule:',e.message)}},15000).unref();
 const noCache=(req,res,next)=>{res.set('Cache-Control','no-store');next()};
 app.get('/api/admin/v42',auth,requireAdmin,noCache,(req,res)=>{tick();const c=raw();res.json({config:{...c,steps:JSON.parse(c.steps)},effective:effective(),history:db.prepare('SELECT at,level,title,message,blocked,reason FROM v42_incidents ORDER BY id DESC LIMIT 80').all(),push_available:!!pushEnabled})});
 const timestamp=x=>x===null||Number.isSafeInteger(x)&&x>=0&&x<=4102444800000;
 const bool=x=>typeof x==='boolean';
 app.put('/api/admin/v42',auth,requireAdmin,(req,res)=>{
   const c=req.body||{};
   if(!Object.hasOwn(labels,c.level)||typeof c.title!=='string'||c.title.length>120||typeof c.maintenance_message!=='string'||!c.maintenance_message.trim()||c.maintenance_message.length>500||!bool(c.maintenance)||!bool(c.banner_enabled)||typeof c.banner_message!=='string'||c.banner_message.length>500||(c.banner_enabled&&!c.banner_message.trim())||!timestamp(c.eta)||!timestamp(c.schedule_start)||!timestamp(c.schedule_end)||(c.schedule_start===null)!==(c.schedule_end===null)||(c.schedule_start!==null&&c.schedule_end<=c.schedule_start)||!bool(c.schedule_block)||!bool(c.notifications)||!(c.progress===null||Number.isInteger(c.progress)&&c.progress>=0&&c.progress<=100)||!Array.isArray(c.steps)||c.steps.length!==4||!c.steps.every(n=>[0,1,2].includes(n)))return fail(res,400,'Провери полетата, процента и часовете на профилактиката.');
   const old=effective();let after;db.transaction(()=>{
      db.prepare('UPDATE v41_config SET maintenance=?,maintenance_message=?,banner_enabled=?,banner_message=? WHERE id=1').run(+c.maintenance,c.maintenance_message.trim(),+c.banner_enabled,c.banner_message.trim());
      db.prepare('UPDATE v42_status SET level=?,title=?,eta=?,progress=?,steps=?,schedule_start=?,schedule_end=?,schedule_block=?,notifications=?,updated=? WHERE id=1').run(c.level,c.title.trim(),c.eta,c.progress,JSON.stringify(c.steps),c.schedule_start,c.schedule_end,+c.schedule_block,+c.notifications,Date.now());
      after=effective();record(after,req.userId,'Ръчна промяна');db.prepare('UPDATE v42_status SET last_phase=? WHERE id=1').run(phase(after));audit(req.userId,'v42_status',null,JSON.stringify({level:c.level,blocked:after.blocked,scheduled:after.scheduled}));
   })();
   if(phase(old)!==phase(after)||old.title!==after.title||old.message!==after.message)sendStatus(after);res.json({ok:true,status:after});
 });
 function legacy(actor){const before=raw(),s=effective();db.transaction(()=>{record(s,actor,'Промяна от стар админ панел');db.prepare('UPDATE v42_status SET updated=?,last_phase=? WHERE id=1').run(Date.now(),phase(s))})();if(before.last_phase!==phase(s))sendStatus(s)}
 // No device information is exposed before password authentication or while locked.
 app.get('/api/v42/device',auth,noCache,(req,res)=>{
   if(!v4.flags().history)return res.json({current:null,previous:null});
   const rows=db.prepare('SELECT at,device FROM v4_logins WHERE user_id=? ORDER BY id DESC LIMIT 2').all(req.userId);
   const compact=r=>{if(!r)return null;const u=r.device||'',os=/Android/i.test(u)?'Android':/iPhone|iPad/i.test(u)?'iOS':/Windows/i.test(u)?'Windows':/Macintosh/i.test(u)?'macOS':/Linux/i.test(u)?'Linux':'Устройство',browser=/Edg\//i.test(u)?'Edge':/OPR\//i.test(u)?'Opera':/SamsungBrowser/i.test(u)?'Samsung Internet':/Firefox/i.test(u)?'Firefox':/Chrome/i.test(u)?'Chrome':/Safari/i.test(u)?'Safari':'Браузър';return {at:r.at,device:browser+' · '+os}};
   res.json({current:compact(rows[0]),previous:compact(rows[1])});
 });
 return {effective,legacy,refresh:tick};
};
