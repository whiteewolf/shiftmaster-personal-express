'use strict'
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
module.exports=({app,db,auth,adminId,fail})=>{
 db.exec(`CREATE TABLE IF NOT EXISTS companion_releases(
 code INTEGER PRIMARY KEY, version TEXT UNIQUE, notes TEXT, stamp TEXT, mandatory INTEGER, channel TEXT);
 CREATE TABLE IF NOT EXISTS companion_policy(id INTEGER PRIMARY KEY, beta INTEGER, rev INTEGER);
 INSERT OR IGNORE INTO companion_policy VALUES(1,1,0);`)
 const config=()=>db.prepare('SELECT * FROM companion_policy WHERE id=1').get()
 const rows=()=>db.prepare('SELECT * FROM companion_releases ORDER BY code DESC').all()
 const files=new Map()
 const add=db.prepare('INSERT OR IGNORE INTO companion_releases VALUES(@code,@version,@notes,@stamp,0,@channel)')
 for(const release of require('./releases.json')){
  const {code,version,channel,sha256}=release
  add.run(release)
  if(!sha256)continue
  const apk=path.join(__dirname,channel==='stable'?'public/ShiftOS-Companion.apk':'beta/ShiftOS-Companion.apk')
  const bytes=fs.readFileSync(apk)
  if(crypto.createHash('sha256').update(bytes).digest('hex')!==sha256)throw Error('Unexpected APK digest for '+version)
  files.set(code,{bytes:bytes.length,sha256,apk})
 }
 const enabled=()=>db.prepare("SELECT enabled FROM p19_switch WHERE k='773'").get()?.enabled!==0
 const resolve=channel=>{
  const items=rows().filter(x=>files.has(x.code))
  const stable=items.find(x=>x.channel==='stable')
  const beta=items.find(x=>x.channel==='beta'&&x.code>stable.code)
  const x=channel==='beta'&&config().beta&&beta?beta:stable
  const {bytes,sha256,apk}=files.get(x.code)
  return {apk,data:{...x,package:'me.ilieff.shiftos',bytes,sha256,minCode:x.mandatory?x.code:stable.mandatory?stable.code:0,fallback:channel!==x.channel}}
 }
 const publicRoute=(q,r,next)=>{
  if(!enabled()||!['stable','beta'].includes(q.params.channel))return fail(r,404,'Каналът не е наличен.')
  r.set('Cache-Control','no-store');r.locals.release=resolve(q.params.channel);next()
 }
 app.get('/api/companion/releases/:channel',publicRoute,(q,r)=>r.json(r.locals.release.data))
 app.get('/api/companion/releases/:channel/apk',publicRoute,(q,r)=>r.download(r.locals.release.apk,'ShiftOS-Companion-'+r.locals.release.data.version+'.apk',{cacheControl:false}))
 const access=(q,r,next)=>{
  if(!app.locals.allowIQ(q.userId,773))return fail(r,403,'Модулът е изключен.')
  r.set('Cache-Control','private,no-store');next()
 }
 const result=()=>({history:rows(),stable:resolve('stable').data,beta:resolve('beta').data,policy:config()})
 app.get('/api/au/releases',auth,access,(q,r)=>r.json(result()))
 app.post('/api/au/releases',auth,access,(q,r)=>{
  if(q.userId!==adminId)return fail(r,403,'Само собственикът може да публикува промени.')
  const {rev,beta,notes,mandatory,code}=q.body||{}
  if(!files.has(code)||typeof beta!=='boolean'||typeof mandatory!=='boolean'||typeof notes!=='string'||!notes.trim()||notes.length>1800)return fail(r,400,'Провери версията и бележките.')
  if(config().rev!==rev)return fail(r,409,'Промените са остарели. Отвори центъра отново.')
  db.transaction(()=>{
   db.prepare('UPDATE companion_policy SET beta=?,rev=rev+1 WHERE id=1').run(+beta)
   db.prepare('UPDATE companion_releases SET mandatory=?,notes=? WHERE code=?').run(+mandatory,notes.trim(),code)
  })()
  r.json(result())
 })
}
