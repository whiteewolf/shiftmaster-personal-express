'use strict'
const qr=require('qrcode')
const names='Фиш за заплата|Бруто → нето|Нето → бруто|Платен отпуск|Формули|Данъчна история|Работодатели|PDF|Midnight|Executive|Black & Gold|Glass|Minimal|Дизайнер|Преглед|Архив|Нето на живо|Бруто на живо|Разписки|Desktop|Плаващи прозорци|Последно затворени|Smart Search|Документи|Тапет|QR профил|Изглед по устройство|Smart Return|Преглед на версията|Лични данни|Digital Twin'.split('|')
const modules=Object.fromEntries('221 222 223 237 241 242 243 246 247 248 249 250 251 252 253 254 276 277 283 291 292 293 296 302 304 305 307 308 309 310 311'.split(' ').map((k,i)=>[k,names[i]]))
modules[312]="Фиш като снимка · PNG"
Object.assign(modules,require('./legacy19.json'))
module.exports=({app,db,auth,requireAdmin,fail,audit,express,isAdmin,shiftAccounting})=>{
 const root='/api/p19'
 db.exec(`CREATE TABLE IF NOT EXISTS p19_switch(k TEXT PRIMARY KEY,enabled INTEGER);
 CREATE TABLE IF NOT EXISTS p19(id INTEGER PRIMARY KEY AUTOINCREMENT,uid INTEGER REFERENCES users(id) ON DELETE CASCADE,k TEXT,name TEXT,data TEXT,blob BLOB,created INTEGER);
 CREATE INDEX IF NOT EXISTS p19user ON p19(uid,k);`)
 const control=require('./absolute20')({app,db,auth,requireAdmin,isAdmin,fail,modules,shiftAccounting});app.locals.log20=control.errors
 const on=k=>db.prepare('SELECT enabled FROM p19_switch WHERE k=?').get(String(k))?.enabled!==0
 const rows=(u,k)=>db.prepare('SELECT id,name,data,created FROM p19 WHERE uid=? AND k=? ORDER BY id DESC').all(u,k).map(r=>({...r,data:JSON.parse(r.data)}))
 const insert=(u,k,name,d,b=null)=>db.prepare('INSERT INTO p19(uid,k,name,data,blob,created) VALUES(?,?,?,?,?,?)').run(u,k,name,JSON.stringify(d),b,Date.now()).lastInsertRowid
 app.get(root+'/flags',auth,(q,r)=>r.set('Cache-Control','no-store').json({modules,off:control.policy(q.userId),globalOff:db.prepare('SELECT k FROM p19_switch WHERE enabled=0').all().map(x=>x.k)}))
 app.put(root+'/flags/:k',auth,requireAdmin,(q,r)=>{const k=q.params.k,e=q.body?.enabled;if(!Object.hasOwn(modules,k)||typeof e!=='boolean')return fail(r,400,'Невалиден модул');control.backup('Модул '+k);db.prepare('INSERT OR REPLACE INTO p19_switch VALUES(?,?)').run(k,+e);audit(q.userId,'module19',null,k+' '+e);r.json({ok:true})})
 const guard=(q,r,next)=>{r.set('Cache-Control','private,no-store');const k=q.params.k;if(!Object.hasOwn(modules,k)||!control.allowed(q.userId,k))return fail(r,403,'Изключено от администратора');next()}
 app.get(root+'/:k/items',auth,guard,(q,r)=>r.json(rows(q.userId,q.params.k)))
 app.post(root+'/:k/items',auth,guard,(q,r)=>{
 const k=q.params.k,{name,data}=q.body||{}
 if(!['243','254','242','283','311'].includes(k)||typeof name!=='string'||!name.trim()||name.length>120||!data||typeof data!=='object'||JSON.stringify(data).length>60000)return fail(r,400,'Провери полетата')
 if(k==='254'&&!control.allowed(q.userId,221))return fail(r,403,'Фишовете са спрени')
 r.json({id:insert(q.userId,k,name,data)})})
 app.delete(root+'/:k/items/:id',auth,guard,(q,r)=>{db.prepare('DELETE FROM p19 WHERE uid=? AND k=? AND id=?').run(q.userId,q.params.k,q.params.id);r.json({ok:true})})
 app.post(root+'/:k/upload',auth,guard,express.raw({type:'application/octet-stream',limit:'8mb'}),(q,r)=>{
 const b=q.body,n=q.query.name;if(q.params.k!=='302'||!Buffer.isBuffer(b)||typeof n!=='string'||!n.trim()||n.length>120||!['255044462d','ffd8ff','89504e470d0a1a0a'].some(s=>b.subarray(0,8).toString('hex').startsWith(s)))return fail(r,400,'Избери PDF, JPG или PNG')
 if(db.prepare('SELECT coalesce(sum(length(blob)),0) n FROM p19 WHERE uid=?').get(q.userId).n+b.length>104857600)return fail(r,413,'Лимит 100 MB')
 r.json({id:insert(q.userId,'302',n,{bytes:b.length},b)})})
 app.get(root+'/:k/file/:id',auth,guard,(q,r)=>{const x=db.prepare("SELECT name,blob FROM p19 WHERE uid=? AND id=? AND k='302'").get(q.userId,q.params.id);if(!x||q.params.k!=='302')return r.sendStatus(404);r.attachment(x.name).type('application/octet-stream').set('X-Content-Type-Options','nosniff').send(x.blob)})
 app.post(root+'/:k/qr',auth,guard,async(q,r)=>{if(q.params.k!=='305'||typeof q.body.text!=='string'||!q.body.text.trim()||q.body.text.length>400)return r.sendStatus(400);try{r.json({url:await qr.toDataURL(q.body.text,{width:500})})}catch{r.sendStatus(400)}})
 app.get(root+'/:k/export',auth,guard,(q,r)=>{
 if(q.params.k!=='310')return r.sendStatus(403)
 const out={}
 for(const {name} of db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all()){
 if(!/^[a-z0-9_]+$/i.test(name)||/session|admin|subscription|credential|challenge|token|password|audit|login|secret|push|message|security|pin|flags/i.test(name))continue
 const cols=db.prepare('PRAGMA table_info('+name+')').all().map(x=>x.name)
 const owner=name==='users'?'id':cols.includes('user_id')?'user_id':cols.includes('owner')?'owner':null
 if(!owner)continue
 const fields=cols.filter(c=>!(/hash|password|secret|token|key|pin|salt/i.test(c))).map(c=>'"'+c+'"')
 out[name]=db.prepare('SELECT '+fields.join(',')+' FROM '+name+' WHERE '+owner+'=?').all(q.userId)
 }
 const hidden=control.policy(q.userId);out.payroll=Object.keys(modules).filter(k=>!hidden.includes(k)).flatMap(k=>rows(q.userId,k).map(x=>({...x,k})))
 r.attachment('SHIFTOS-personal.json').json(out)})
}
