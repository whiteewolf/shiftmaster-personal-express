'use strict'
const crypto=require('node:crypto')
module.exports=({db,app,auth,limit,guard,get,post,features,has,shifts,live,pref,put,adminId,siteAllowed,ensure,run,verify,digest,fail,grant})=>{
 db.exec(`
 CREATE TABLE IF NOT EXISTS sn_final(uid INTEGER PRIMARY KEY REFERENCES users ON DELETE CASCADE,salt TEXT,h BLOB,active INTEGER DEFAULT 0,sid INTEGER,archive TEXT);
 CREATE TRIGGER IF NOT EXISTS sn_deleted_shift AFTER DELETE ON shifts BEGIN
 UPDATE sn_final SET active=0,sid=NULL WHERE uid=OLD.user_id AND sid=OLD.id AND archive IS NULL;
 END;
 CREATE TABLE IF NOT EXISTS sn_mobile(uid INTEGER PRIMARY KEY REFERENCES users ON DELETE CASCADE,h TEXT UNIQUE,expires INTEGER);
 CREATE TABLE IF NOT EXISTS sn_sites(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,rev INTEGER,data TEXT);
 CREATE TABLE IF NOT EXISTS sn_access(uid INTEGER REFERENCES users ON DELETE CASCADE,k INTEGER,until INTEGER,PRIMARY KEY(uid,k));
 `)
 const last=u=>db.prepare('SELECT * FROM sn_final WHERE uid=?').get(u)
 const status=u=>{
 const x=last(u)
 return {configured:!!x,enabled:!!x?.active,shift:x?.sid,archive:x?.active&&x.archive?JSON.parse(x.archive):null}
 }
 get('final',472,status)
 app.post('/api/au/final',auth,guard(472),limit,run(db.transaction((u,b)=>{
 const x=last(u),k=b.secret
 ensure(typeof k==='string'&&k.length>=8&&k.length<=128,'Ключът трябва да е от 8 до 128 знака.')
 if(b.op==='setup'){
 ensure(verify(u,b.password),'Провери паролата за профила.')
 const salt=crypto.randomBytes(16).toString('hex')
 db.prepare('INSERT INTO sn_final(uid,salt,h) VALUES(?,?,?) ON CONFLICT(uid) DO UPDATE SET salt=excluded.salt,h=excluded.h,active=0').run(u,salt,crypto.scryptSync(k,salt,32))
 }else{
 ensure(x&&crypto.timingSafeEqual(x.h,crypto.scryptSync(k,x.salt,32)),'Невалиден специален ключ.')
 if(b.op==='off')db.prepare('UPDATE sn_final SET active=0 WHERE uid=?').run(u)
 else if(b.op==='reopen')db.prepare('UPDATE sn_final SET archive=NULL WHERE uid=?').run(u)
 else if(b.op==='resume'){ensure(x.archive);db.prepare('UPDATE sn_final SET active=1 WHERE uid=?').run(u)}
 else{
 const rows=shifts(u),s=rows.find(y=>y.id===b.shift)
 ensure(s&&!x.archive,'Избери съществуваща смяна или отвори периода отново.')
 if(b.op==='plan')db.prepare('UPDATE sn_final SET active=1,sid=? WHERE uid=?').run(s.id,u)
 else{
 ensure(b.op==='close'&&x.active&&s.id===x.sid&&Date.parse(s.ends_at)<=Date.now()&&!live(u),'Смяната още не е приключила или има работещ таймер.')
 const start=pref(u,461).start||'0000'
 const a=rows.filter(y=>y.ends_at<=s.ends_at&&y.starts_at>=start)
 ensure(a.length&&a.some(y=>y.id===s.id),'Провери началото на периода.')
 db.prepare('UPDATE sn_final SET archive=? WHERE uid=?').run(JSON.stringify(a),u)
 }
 }
 }
 return status(u)
 })))
 get('access',410,u=>({users:db.prepare('SELECT id,username FROM users ORDER BY username').all(),entries:db.prepare('SELECT * FROM sn_access WHERE until>?').all(Date.now())}))
 post('access',410,(u,b)=>{
 ensure(u===adminId&&b.uid!==u&&db.prepare('SELECT id FROM users WHERE id=?').get(b.uid)&&features[b.k]&&![216,220,283,410].includes(b.k))
 ensure(Number.isInteger(b.until)&&(!b.until||b.until>Date.now()&&b.until<Date.now()+366*86400000))
 db.prepare('INSERT OR REPLACE INTO sn_access VALUES(?,?,?)').run(b.uid,b.k,b.until)
 })
 const site=x=>({id:x.id,name:x.name,rev:x.rev,...JSON.parse(x.data)})
 const sites=()=>db.prepare('SELECT * FROM sn_sites ORDER BY id').all().map(site)
 for(const k of [399,400,442,443,444,445,446,447,448,449,450,451]){
 get('sites/'+k,k,sites)
 post('sites/'+k,k,db.transaction((u,b)=>{
 ensure(has(u,399)&&siteAllowed(u,399),'Редакторът на карти е изключен.')
 const x=db.prepare('SELECT * FROM sn_sites WHERE id=?').get(b.id||-1)
 ensure(x?x.rev===b.rev:!b.id,'Обектът е променен. Презареди страницата.')
 ensure(typeof b.name==='string'&&b.name.trim()&&b.name.length<=70&&Array.isArray(b.objects)&&b.objects.length<=150)
 if(!x&&db.prepare('SELECT 1 FROM sn_sites LIMIT 1').get())ensure(has(u,447)&&siteAllowed(u,447),'Създаването на допълнителен обект е изключено.')
 const objects=b.objects.map(t=>{
 ensure(['pump','shop','air','vac','wash','tank','roof','tree'].includes(t.type)&&[t.x,t.z].every(v=>Number.isFinite(v)&&Math.abs(v)<=18)&&['ok','issue','idle','clean'].includes(t.status)&&typeof t.note==='string'&&t.note.length<=240)
 return {uuid:typeof t.uuid==='string'&&/^[a-f0-9-]{36}$/.test(t.uuid)?t.uuid:crypto.randomUUID(),type:t.type,x:t.x,z:t.z,status:t.status,note:t.note,log:[]}
 })
 const old=x?site(x).objects:[]
 for(const [i,t] of objects.entries()){
 const a=old.find(o=>o.uuid===t.uuid&&o.type===t.type)
 t.log=(a?.log||[]).slice(-29)
 if(!a||a.status!==t.status||a.note!==t.note)t.log.push({at:Date.now(),status:t.status,note:t.note})
 }
 const data=JSON.stringify({objects})
 if(x)db.prepare('UPDATE sn_sites SET name=?,data=?,rev=rev+1 WHERE id=?').run(b.name,data,x.id)
 else db.prepare('INSERT INTO sn_sites(name,rev,data) VALUES(?,1,?)').run(b.name,data)
 return sites()
 }))
 }
 post('pair',441,(u,b)=>{
 db.prepare('DELETE FROM sn_mobile WHERE uid=?').run(u)
 if(b.off)return {revoked:true}
 const key=crypto.randomBytes(32).toString('hex')
 db.prepare('INSERT INTO sn_mobile VALUES(?,?,?)').run(u,digest(key),Date.now()+90*86400000)
 return {key}
 })
 app.get('/api/companion',(q,r)=>{
 const u=db.prepare('SELECT uid FROM sn_mobile WHERE h=? AND expires>?').get(digest((q.get('authorization')||'').replace(/^Bearer /,'')),Date.now())?.uid
 if(!u||!has(u,441))return fail(r,403,'Сдвои телефона отново.')
 const t=Date.now(),a=has(u,211)&&live(u),s=(a&&JSON.parse(a.plan))||shifts(u).find(y=>Date.parse(y.ends_at)>t)
 const off=new Set(app.locals.policy74(u)),settings={}
 for(const k of [293,298,305,351,364,432,433,434,435,436,437,438,439,440,441])if(!off.has(String(k+300)))settings[k]=[432,435,437].includes(k)?pref(u,k):{enabled:pref(u,k).enabled??![351,436].includes(k)}
 r.set('Cache-Control','private,no-store').json({settings,start:a?.start||Date.parse(s?.starts_at)||0,end:Date.parse(s?.ends_at)||0,night:s?.kind==='night',clock:!!a,paused:!!a?.paused,rest:a?(a.rest||0)+(a.paused?t-a.paused:0):0})
 })
}
