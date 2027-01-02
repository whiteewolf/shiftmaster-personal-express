'use strict'
const day=x=>x.slice(0,10)
const valid=x=>typeof x==='string'&&/^20\d\d-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&day(new Date(x).toISOString())===x
const check=(x,msg='Провери данните.')=>{if(!x)throw Object.assign(Error(msg),{public:true})}
module.exports=({db,app,auth,fail,nxMonthLocked,parseShift} )=>{
 db.exec(`CREATE TABLE IF NOT EXISTS ultra_marks(uid INTEGER REFERENCES users(id) ON DELETE CASCADE,date TEXT,label TEXT,color TEXT,PRIMARY KEY(uid,date));
 CREATE TABLE IF NOT EXISTS ultra_log(id INTEGER PRIMARY KEY,uid INTEGER REFERENCES users(id) ON DELETE CASCADE,stamp INTEGER,kind TEXT,title TEXT,before_json TEXT,after_json TEXT,undone INTEGER DEFAULT 0);
 CREATE INDEX IF NOT EXISTS ultra_owner ON ultra_log(uid,id)`)
 const rows=u=>db.prepare('SELECT s.*,m.confirmed_at,coalesce(m.emergency,0) emergency FROM shifts s LEFT JOIN v41_shift_meta m ON m.shift_id=s.id WHERE s.user_id=? ORDER BY s.starts_at,s.id').all(u)
 const linked=db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT IN ('sent_reminders','v41_shift_meta')").all().flatMap(({name})=>db.prepare('SELECT * FROM pragma_foreign_key_list(?)').all(name).filter(f=>f.table==='shifts').map(f=>db.prepare('SELECT 1 FROM "'+name.replaceAll('"','""')+'" WHERE "'+f.from.replaceAll('"','""')+'"=? LIMIT 1')))
 const gate=(q,r,n)=>app.locals.allowIQ(q.userId,411)&&app.locals.allowIQ(q.userId,'view_schedule')?n():fail(r,403,'Календар Ultra е изключен.')
 app.get('/api/ultra',auth,gate,(q,r)=>{
 const u=q.userId
 r.set('Cache-Control','private,no-store').json({shifts:rows(u),marks:db.prepare('SELECT date,label,color FROM ultra_marks WHERE uid=?').all(u),days:db.prepare('SELECT date,kind FROM calendar_absences WHERE user_id=?').all(u),history:db.prepare("SELECT id,stamp,kind,title,undone FROM ultra_log WHERE uid=? AND (kind IN ('snapshot','delete') OR id IN (SELECT id FROM ultra_log WHERE uid=? ORDER BY id DESC LIMIT 50)) ORDER BY id DESC").all(u,u)})
 })
 app.get('/api/ultra/version/:id',auth,gate,(q,r)=>{
 const item=db.prepare('SELECT before_json FROM ultra_log WHERE uid=? AND id=?').get(q.userId,q.params.id)
 if(!item)return fail(r,404,'Липсва версия.')
 r.set('Cache-Control','private,no-store').json(JSON.parse(item.before_json))
 })
 const write=db.transaction((u,b)=>{
 const {op}=b,all=rows(u),now=Date.now()
 const log=(kind,title,before,after)=>db.prepare('INSERT INTO ultra_log(uid,stamp,kind,title,before_json,after_json) VALUES(?,?,?,?,?,?)').run(u,now,kind,title,JSON.stringify(before),JSON.stringify(after))
 if(op==='mark'){
 check(valid(b.date)&&typeof b.label==='string'&&b.label.length<=300&&/^#[a-f0-9]{6}$/i.test(b.color))
 if(b.label.trim())db.prepare('INSERT OR REPLACE INTO ultra_marks VALUES(?,?,?,?)').run(u,b.date,b.label.trim(),b.color)
 else db.prepare('DELETE FROM ultra_marks WHERE uid=? AND date=?').run(u,b.date)
 return {ok:true}
 }
 if(op==='snapshot'){
 check(typeof b.title==='string'&&b.title.length<=60&&b.title.trim())
 log(op,b.title,all,[]);return {ok:true}
 }
 let before=[],after=[],undo
 if(op==='undo'){
 undo=db.prepare("SELECT * FROM ultra_log WHERE uid=? AND id=? AND undone=0 AND kind!='snapshot'").get(u,b.id)
 check(undo,'Промяната вече е върната.')
 before=JSON.parse(undo.after_json);after=JSON.parse(undo.before_json)
 check(before.every(s=>JSON.stringify(all.find(t=>t.id===s.id))===JSON.stringify(s)),'Има по-нови промени. Връщането е спряно.')
 if(undo.kind==='delete'||undo.kind==='paint')after=after.map(s=>before.some(x=>x.id===s.id)?s:{...s,id:null})
 }else{
 check(['edit','move','delete','swap','add','paint'].includes(op)&&Array.isArray(b.items)&&b.items.length>=1&&b.items.length<=62)
 const ids=new Set()
 for(const x of b.items){
 check(x&&typeof x==='object')
 const old=all.find(s=>s.id===x.id)
 if(op!=='add'&&(op!=='paint'||x.id!=null)){
 check(old&&!ids.has(old.id)&&old.starts_at===x.original,'Графикът е променен. Обнови страницата.')
 ids.add(old.id);before.push(old)
 }
 if(op==='delete'||op==='paint'&&old&&x.erase===true)continue
 const s=parseShift(x)
 check(s&&valid(day(s.starts_at))&&valid(day(s.ends_at))&&[s.starts_at,s.ends_at].every(t=>/^.{10}T([01]\d|2[0-3]):[0-5]\d$/.test(t)))
 after.push({...s,id:op==='add'?null:old?.id??null})
 }
 }
 const locked=s=>[s.starts_at,s.ends_at].some(x=>nxMonthLocked(u,x)||db.prepare('SELECT 1 FROM v52_month_locks WHERE user_id=? AND month=?').get(u,x.slice(0,7)))
 check(![...before,...after].some(locked),'Заключен месец.')
 const others=all.filter(t=>!before.some(s=>s.id===t.id))
 const blocked=db.prepare('SELECT date FROM calendar_absences WHERE user_id=? AND date=? UNION SELECT date FROM v6_protected_days WHERE user_id=? AND date=?')
 for(const s of after){
 const old=before.find(x=>x.id===s.id)
 if(old&&s.starts_at===old.starts_at&&s.ends_at===old.ends_at)continue
 for(const y of [day(s.starts_at),day(s.ends_at)])check(!blocked.get(u,y,u,y),y+' · отсъствие или защитен ден')
 const hit=[...others,...after].find(t=>t!==s&&Date.parse(s.starts_at)<Date.parse(t.ends_at)+43200000&&Date.parse(s.ends_at)+43200000>Date.parse(t.starts_at))
 check(!hit,day(s.starts_at)+' · застъпване или почивка под 12 ч с '+(hit?.starts_at||''))
 }
 if(b.preview===true)return {before,after}
 for(const s of before)if(!after.some(t=>t.id===s.id)){
 check(!linked.some(q=>q.get(s.id)),'Има свързани записи към '+day(s.starts_at)+'. Не е изтрита нито една смяна.')
 db.prepare('DELETE FROM shifts WHERE user_id=? AND id=?').run(u,s.id)
 }
 for(const s of after){
 if(!s.id)s.id=db.prepare('INSERT INTO shifts(user_id,starts_at,ends_at,kind,note,reported_centi) VALUES(?,?,?,?,?,?)').run(u,s.starts_at,s.ends_at,s.kind,s.note,s.reported_centi??null).lastInsertRowid
 else db.prepare('UPDATE shifts SET starts_at=?,ends_at=?,kind=?,note=? WHERE user_id=? AND id=?').run(s.starts_at,s.ends_at,s.kind,s.note,u,s.id)
 if(undo)db.prepare('INSERT OR REPLACE INTO v41_shift_meta(shift_id,confirmed_at,emergency) VALUES(?,?,?)').run(s.id,s.confirmed_at,s.emergency)
 }
 if(undo)db.prepare('UPDATE ultra_log SET undone=1 WHERE uid=? AND id=?').run(u,undo.id)
 else log(op,({paint:'Рисуване',edit:'Редакция',delete:'Изтрити',add:'Добавени',move:'Преместване',swap:'Размяна'})[op]+' · '+Math.max(before.length,after.length)+' · '+day((before[0]||after[0]).starts_at),before,rows(u).filter(x=>after.some(t=>t.id===x.id)))
 return {ok:true}
 })
 app.post('/api/ultra',auth,gate,(q,r)=>{
 try{r.json(write.immediate(q.userId,q.body||{}))}
 catch(e){if(!e.public)console.error(e);fail(r,409,e.public?e.message:'Данните не бяха записани.')}
 })
}
