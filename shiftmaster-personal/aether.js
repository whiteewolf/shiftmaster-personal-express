'use strict'
const c=require('node:crypto'), QR=require('qrcode'),names=require('./aether.json')
const random=()=>c.randomBytes(32).toString('base64url'),digest=x=>c.createHash('sha256').update(String(x)).digest('base64url')
module.exports=({db,app,auth,adminId,checkPass,limit,fail,v42})=>{
db.exec(`CREATE TABLE IF NOT EXISTS ae81(uid INTEGER REFERENCES users(id) ON DELETE CASCADE,k TEXT,v TEXT,PRIMARY KEY(uid,k));
CREATE TABLE IF NOT EXISTS bridge81(uid INTEGER REFERENCES users(id) ON DELETE CASCADE,client TEXT,code TEXT UNIQUE,challenge TEXT,access TEXT UNIQUE,expires INTEGER,scope TEXT,PRIMARY KEY(uid,client));
CREATE TABLE IF NOT EXISTS vault81(s TEXT REFERENCES sessions(token_hash) ON DELETE CASCADE,uid INTEGER,until INTEGER,PRIMARY KEY(s));
CREATE TABLE IF NOT EXISTS slips81(uid INTEGER REFERENCES users(id) ON DELETE CASCADE,m TEXT,id TEXT UNIQUE,hash TEXT,PRIMARY KEY(uid,m));`)
const run=(s,...a)=>db.prepare(s).run(...a),one=(s,...a)=>db.prepare(s).get(...a),all=(s,...a)=>db.prepare(s).all(...a)
const get=(u,k,d=null)=>JSON.parse(one('SELECT v FROM ae81 WHERE uid=? AND k=?',u,String(k))?.v||'null')??d
const put=(u,k,v)=>run('INSERT OR REPLACE INTO ae81 VALUES(?,?,?)',u,String(k),JSON.stringify(v))
const can=(u,n)=>!!names[n]&&(n<686||u===adminId)&&app.locals.allowIQ(u,300+Number(n))
const check=x=>{if(!x)throw Error('invalid')}
const post=(path,f,limited=false)=>app.post('/api/ae/'+path,...(path==='pin'?[]:[auth]),...(limited?[limit]:[]),(q,r)=>{r.set('Cache-Control','no-store');try{r.json(db.transaction(()=>f(q.userId,q.body||{},q))()??{ok:true})}catch(e){if(process.env.AE_DEBUG)console.log(e.message);fail(r,400,'Провери данните, правата и срока на достъп.')}})
const clients={simona:process.env.SIMONA_URL||(!process.env.RAILWAY_ENVIRONMENT&&process.env.NODE_ENV!=='production'?'http://localhost:3001':''),aura:process.env.AURA_URL,garage:process.env.MOTORVAULT_URL,ilieff:process.env.ILIEFF_URL}
for(const [id,url] of Object.entries(clients)){try{const a=new URL(url);if(a.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(a.hostname))throw Error();clients[id]=a.origin}catch{delete clients[id]}}
const locked=q=>!!get(q.userId,'pin')&&!one('SELECT 1 FROM vault81 WHERE s=? AND until>?',q.sessionHash,Date.now())
app.locals.aeLock=q=>!['/api/logout','/api/ae/pin','/api/v4/unlock','/api/au/unlock','/api/omega18/biometric/options','/api/omega18/biometric/unlock'].includes(q.path)&&locked(q)
const recent=new Map()
app.post('/api/ae/pin',auth,(q,r,next)=>{
 if(!q.body?.op)return next()
 const t=Date.now(),a=(recent.get(q.userId)||[]).filter(v=>v>t-300000)
 if(a.length>=8)return fail(r,429,'Изчакай 5 минути преди следващия опит.')
 recent.set(q.userId,a.concat(t));next()
})
post('pin',(u,b,q)=>{
 const h=get(u,'pin')
 if(!b.op)return {locked:locked(q),set:!!h}
 if(b.op==='lock'){run('DELETE FROM vault81 WHERE uid=?',u);return}
 if(b.op==='reset'||b.op==='set'){
 check(typeof b.password==='string'&&b.password.length<=128&&checkPass(b.password,one('SELECT password_hash FROM users WHERE id=?',u).password_hash))
 if(b.op==='set')check(can(u,580)&&/^\d{6,12}$/.test(b.pin))
 const salt=random()
 put(u,'pin',b.op==='reset'?null:[salt,c.scryptSync(b.pin,salt,32).toString('hex')]);run('DELETE FROM vault81 WHERE uid=?',u)
 }else check(b.op==='unlock'&&h&&/^\d{6,12}$/.test(b.pin)&&c.timingSafeEqual(Buffer.from(h[1],'hex'),c.scryptSync(b.pin,h[0],32)))
 recent.delete(u);run('INSERT OR REPLACE INTO vault81 VALUES(?,?,?)',q.sessionHash,u,Date.now()+900000)
},false)
post('state',(u,b,q)=>{
 const cfg={},hidden=new Set(app.locals.policy74(u))
 for(const {k,v} of all("SELECT k,v FROM ae81 WHERE uid=? AND k GLOB '[0-9]*'",u))if(names[k]&&(+k<686||u===adminId)&&!hidden.has(String(300+Number(k))))cfg[k]=JSON.parse(v)
 return {cfg,pin:!!get(u,'pin'),until:one('SELECT until FROM vault81 WHERE s=?',q.sessionHash)?.until,clients:can(u,681)?clients:{},links:all('SELECT client,expires,scope FROM bridge81 WHERE uid=? AND access IS NOT NULL AND expires>?',u,Date.now()),first:one('SELECT min(starts_at) d FROM shifts WHERE user_id=?',u).d,final:one('SELECT sid,active FROM sn_final WHERE uid=?',u)}
})
post('save',(u,{n,v})=>{
 check(Number.isInteger(n)&&can(u,n)&&v&&typeof v==='object'&&!Array.isArray(v)&&JSON.stringify(v).length<28000)
 if(n===696)check(!v.enabled||['#85d5ff','#efbf63','#b597ff'].includes(v.color))
 if(n===678)check(Array.isArray(v.rules)&&v.rules.length<=40&&v.rules.every(x=>typeof x.event==='string'&&Array.isArray(x.actions)&&x.actions.every(a=>typeof a==='string')))
 if(n===570){check(/^20\d\d-(0[1-9]|1[012])$/.test(v.month)&&Array.isArray(v.rows)&&v.rows.every(x=>Number.isSafeInteger(x.cents)&&x.cents>=0&&x.cents<=1e8&&['bank','hand','advance','bonus','other'].includes(x.channel)&&/^20\d\d-\d\d-\d\d$/.test(x.date)));put(u,'split:'+v.month,v.rows);return}
 if(n===700){check(typeof v.password==='string'&&v.password.length<=128&&checkPass(v.password,one('SELECT password_hash FROM users WHERE id=?',u).password_hash));delete v.password
 if(v.enabled){check(/^\d{6,12}$/.test(v.pin));const salt=random();put(u,'endKey',[salt,c.scryptSync(v.pin,salt,32).toString('hex')])}delete v.pin}
 put(u,n,v)
})
post('end',(u,b)=>{
 const key=get(u,'endKey')
 check(can(u,700)&&app.locals.allowIQ(u,772)&&get(u,700)?.enabled&&key&&/^\d{6,12}$/.test(b.pin)&&c.timingSafeEqual(c.scryptSync(b.pin,key[0],32),Buffer.from(key[1],'hex')))
 const shifts=all('SELECT id,starts_at,ends_at,kind,note FROM shifts WHERE user_id=? ORDER BY starts_at',u)
 const last=one('SELECT sid FROM sn_final WHERE uid=? AND active=1',u)
 check(last&&shifts.some(x=>x.id===last.sid&&Date.parse(x.ends_at)<=Date.now()))
 return {shifts,selected:last.sid,days:all('SELECT date,kind FROM calendar_absences WHERE user_id=?',u),tags:all('SELECT date,label,color FROM ultra_marks WHERE uid=?',u),clocks:all('SELECT * FROM au_clock WHERE uid=?',u),ledgers:all('SELECT * FROM o18_pay WHERE user_id=?',u),confirmed:all('SELECT shift_id,confirmed_at FROM v41_shift_meta JOIN shifts ON shift_id=id WHERE user_id=?',u),profile:one('SELECT username,first_name,last_name FROM users WHERE id=?',u),salaries:all('SELECT month,cents FROM personal_salary WHERE user_id=?',u),payments:all("SELECT k,v FROM ae81 WHERE uid=? AND k LIKE 'split:%'",u)}
},true)
post('pay',(u,b)=>{
 check(can(u,570)||can(u,571)||can(u,577)||can(u,578)||can(u,579)||can(u,574)||can(u,576)||can(u,569)||can(u,572)||can(u,573))
 return {payments:Object.fromEntries(all("SELECT k,v FROM ae81 WHERE uid=? AND k LIKE 'split:%'",u).map(x=>[x.k.slice(6),JSON.parse(x.v)])),history:all('SELECT month,cents FROM personal_salary WHERE user_id=? ORDER BY month DESC',u)}
})
post('slip',(u,b)=>{
 check(can(u,573)&&/^20\d\d-\d\d$/.test(b.m)&&Number.isSafeInteger(b.cents))
 const id=random(),hash=digest([b.m,b.cents,id].join('|'))
 run('INSERT OR REPLACE INTO slips81 VALUES(?,?,?,?)',u,b.m,id,hash);return {id}
})
app.post('/api/ae/verify',(q,r)=>{const {m,cents,id}=q.body||{};r.json({valid:!!one('SELECT 1 FROM slips81 WHERE id=? AND hash=?',String(id),digest([m,cents,id].join('|')))})})
app.get('/api/ae/qr/:id',auth,async(q,r)=>{if(!one('SELECT 1 FROM slips81 WHERE uid=? AND id=?',q.userId,q.params.id))return r.sendStatus(404)
 const url=(q.get('x-forwarded-proto')==='https'?'https':q.protocol)+'://'+q.get('host')+'/?verify='+q.params.id
 r.type('png').send(await QR.toBuffer(url))})
post('market',(u,b)=>{
 check(can(u,530))
 if(b.remove)put(u,'listing',null)
 if(b.theme){check(typeof b.name==='string'&&b.name.length<=40&&JSON.stringify(b.theme).length<1500);put(u,'listing',{name:b.name,theme:b.theme})}
 return all("SELECT v,username FROM ae81 JOIN users ON id=uid WHERE k='listing' AND v!='null' LIMIT 120").map(x=>({...JSON.parse(x.v),by:x.username}))
})
post('dev',(u,b)=>{
 check([691,697,698].includes(b.n)&&can(u,b.n))
 return {uptime:process.uptime(),memory:process.memoryUsage().rss,version:require('./package.json').version,log:require('./changelog.json'),users:one('SELECT count(*) n FROM users').n,shifts:one('SELECT count(*) n FROM shifts').n,db:db.pragma('page_count',{simple:true})*db.pragma('page_size',{simple:true}),errors:all('SELECT stamp,code,area FROM err20 ORDER BY id DESC LIMIT 10')}
})
post('connect',(u,b)=>{
 check(can(u,681)&&Object.hasOwn(clients,b.client))
 if(b.remove){run('DELETE FROM bridge81 WHERE uid=? AND client=?',u,b.client);return}
 check(/^[\w-]{43}$/.test(b.challenge)&&/^[\w-]{32,64}$/.test(b.state))
 const code=random()
 run('INSERT OR REPLACE INTO bridge81 VALUES(?,?,?,?,NULL,?,?)',u,b.client,digest(code),b.challenge,Date.now()+90000,b.schedule?'schedule':'identity')
 return {url:clients[b.client]+'/callback?code='+code+'&state='+b.state}
})
app.post('/api/bridge81',(q,r)=>{
 if(q.get('origin'))return r.sendStatus(403)
 r.set('Cache-Control','no-store')
 const b=q.body||{},x=b.code?one('SELECT * FROM bridge81 WHERE code=?',digest(b.code)):one('SELECT * FROM bridge81 WHERE access=?',digest(b.token))
 if(!x||!clients[x.client]||x.expires<=Date.now()||!can(x.uid,681)||v42.effective().blocked||one("SELECT 1 FROM v51_flags WHERE user_id=? AND flag='suspended'",x.uid))return r.sendStatus(403)
 if(b.code){
 if(x.challenge!==digest(b.verifier))return r.sendStatus(403)
 const token=random();run('UPDATE bridge81 SET code=NULL,access=?,expires=? WHERE code=?',digest(token),Date.now()+2592000000,x.code);return r.json({token})}
 const user=one('SELECT id,username FROM users WHERE id=?',x.uid)
 if(b.logout){run('DELETE FROM bridge81 WHERE access=?',x.access);return r.json({ok:true})}
 let subject=get(x.uid,'subject:'+x.client)
 if(!subject){subject=random();put(x.uid,'subject:'+x.client,subject)}
 const res={user:{id:subject,username:user.username},scope:x.scope}
 if(x.scope==='schedule'&&app.locals.allowIQ(x.uid,'view_schedule')){
 res.shifts=all("SELECT starts_at,ends_at,kind FROM shifts WHERE user_id=? AND ends_at>=? ORDER BY starts_at LIMIT 100",x.uid,new Date().toLocaleString('sv-SE',{timeZone:'Europe/Sofia'}).replace(' ','T').slice(0,16))
 if(x.client==="simona"&&can(x.uid,693))res.instructions=String(get(x.uid,693)?.text||'').slice(0,500)}
 r.json(res)
})
}
