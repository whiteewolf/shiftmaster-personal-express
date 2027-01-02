'use strict'
const crypto=require('crypto')
module.exports=({app,db,auth,requireAdmin,isAdmin,fail,modules,shiftAccounting})=>{
 const add={
 316:'Липсващи плащания',317:'История на доходите',318:'Реална ставка',322:'Автоматичен фиш',323:'Годишна книга',324:'Преговори за ставка',
 325:'Нощен център',326:'Цветове през нощта',327:'Изгрев',328:'Сам на обекта',329:'Задачи по час',330:'Тихи часове',331:'Дневник',333:'Последен час',334:'Отчет на смяната',
 339:'OLED Black',341:'Поверителен екран',342:'Потвърди сега',343:'Издърпай за обновяване',345:'Асистент',348:'Дублирани смени',349:'Пропуснати смени',350:'Приключване на месец',351:'Лични наблюдения',352:'Умни бележки',354:'График от снимка',
 355:'Admin God Mode',356:'Индивидуален достъп',357:'График на модулите',358:'Преглед на роли',359:'Структура на базата',360:'Отмяна',361:'Групи модули',362:'Възстановяване',363:'Грешки',364:'Зависимости',
 365:'Dynamic Island',366:'Ambient',367:'Ден за заплата',368:'Профилна карта',372:'Годишен обзор',373:'Карти на постиженията',374:'Лична вселена',375:'SHIFTOS Finance'}
 Object.assign(add,{"401": "Симона · отчет и команди", "402": "Eclipse · орбита", "403": "Календар Pro", "404": "Нощен дневник", "405": "С една ръка", "406": "Колеги и чат", "407": "Нива и цели", "408": "Собственик", "409": "Защита и сесии", "410": "Диагностика"})
 Object.assign(modules,Object.fromEntries(Object.entries(require('./aurora.json')).map(([id,t])=>[300+(+id),t])))
 Object.assign(modules,Object.fromEntries(Object.entries(Object.assign({},...Object.values(require('./phantom.json')))).map(([k,t])=>[300+(+k),t])))
 Object.assign(modules,Object.fromEntries(Object.entries(require('./aether.json')).map(([k,t])=>[300+(+k),t])))
 Object.assign(modules,add,{411:'Календар Ultra'})
 db.exec(`CREATE TABLE IF NOT EXISTS abs20(uid INTEGER,k TEXT,v TEXT,PRIMARY KEY(uid,k));
 CREATE TABLE IF NOT EXISTS history20(id INTEGER PRIMARY KEY,stamp INTEGER,label TEXT,data TEXT);
 CREATE TABLE IF NOT EXISTS err20(id INTEGER PRIMARY KEY,stamp INTEGER,code INTEGER,area TEXT);
 CREATE TABLE IF NOT EXISTS finance_tokens20(uid INTEGER PRIMARY KEY,digest TEXT,expires INTEGER);
 CREATE TRIGGER IF NOT EXISTS abs20_delete AFTER DELETE ON users BEGIN
 DELETE FROM abs20 WHERE uid=OLD.id;
 DELETE FROM finance_tokens20 WHERE uid=OLD.id;
 UPDATE abs20 SET v=json_remove(v,'$."'||OLD.id||'"') WHERE uid=0 AND k='rules';
 END;`)
 const read=(u,k,d=null)=>JSON.parse(db.prepare('SELECT v FROM abs20 WHERE uid=? AND k=?').get(u,String(k))?.v||'null')??d
 const put=(u,k,v)=>db.prepare('INSERT OR REPLACE INTO abs20 VALUES(?,?,?)').run(u,String(k),JSON.stringify(v))
 const global=k=>db.prepare('SELECT enabled FROM p19_switch WHERE k=?').get(String(k))?.enabled!==0
 const policy=u=>{
  const off=new Set(db.prepare('SELECT k FROM p19_switch WHERE enabled=0').all().map(x=>x.k))
  const rules=read(0,'rules',{}),personal=rules[u]||{},now=Date.now()
  for(const k of Object.keys(modules)){
   const r=rules.time?.[k]
   if(global(357)&&r&&now>=r.start&&now<r.end){if(r.enabled)off.delete(k);else off.add(k)}
   if(global(356)&&(personal[k]===false||(rules.only?.[k]&&rules.only[k]!==u)))off.add(k)
   if(+k>=355&&+k<=364&&!isAdmin(u))off.add(k)
  }
  if(app.locals.snReady&&global(710)){
   for(const {k} of db.prepare('SELECT k FROM sn_access WHERE uid=? AND until>?').all(u,now))if(global(k+300)&&!rules.only?.[k+300])off.delete(String(k+300))
  }
  app.locals.phPolicy?.(u,off);return [...off]
 }
 const allowed=(u,k)=>!policy(u).includes(String(k))
 app.locals.allowIQ=allowed
 app.locals.policy74=policy
 const snapshot=()=>({switches:db.prepare('SELECT * FROM p19_switch ORDER BY k').all(),rules:read(0,'rules',{}),groups:read(0,'groups',{})})
 const backup=label=>{db.prepare('INSERT INTO history20(stamp,label,data) VALUES(?,?,?)').run(Date.now(),label,JSON.stringify(snapshot()));db.exec('DELETE FROM history20 WHERE id NOT IN (SELECT id FROM history20 ORDER BY id DESC LIMIT 50)')}
 const set=(k,e)=>db.prepare('INSERT OR REPLACE INTO p19_switch VALUES(?,?)').run(k,+e)
 const path='/api/absolute20'
 const users=()=>db.prepare('SELECT id,username FROM users ORDER BY username').all().map(x=>({...x,admin:isAdmin(x.id)}))
 const errors=(code,area)=>{db.prepare('INSERT INTO err20(stamp,code,area) VALUES(?,?,?)').run(Date.now(),code,area);db.exec('DELETE FROM err20 WHERE id NOT IN (SELECT id FROM err20 ORDER BY id DESC LIMIT 100)')}
 app.get(path+'/admin',auth,requireAdmin,(q,r)=>{
 r.set('Cache-Control','private,no-store')
 const ok=k=>allowed(q.userId,k)
 const snap=snapshot()
 r.json({global:snap.switches.filter(x=>!x.enabled).map(x=>x.k),users:ok(356)||ok(358)?users():[],rules:ok(356)?snap.rules:{},groups:ok(361)?snap.groups:{},times:ok(357)?snap.rules.time||{}:{},history:ok(360)||ok(362)?db.prepare('SELECT id,stamp,label FROM history20 ORDER BY id DESC').all():[],errors:ok(363)?db.prepare('SELECT * FROM err20 ORDER BY id DESC').all():[],tables:ok(359)?db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().filter(t=>/^\w+$/.test(t.name)).map(t=>[t.name,db.prepare('SELECT count(*) n FROM "'+t.name+'"').get().n,db.pragma('table_info("'+t.name+'")').length]):[]})})
 app.post(path+'/admin',auth,requireAdmin,(q,r)=>{
 const {op,k,u,mode,start,end,keys,name,id}=q.body||{},bad=()=>fail(r,400,'Провери настройките')
 const gate={access:356,time:357,preview:358,undo:360,group:361,apply:361,save:362,restore:362,inspect:362}[op]
 if(!gate||!allowed(q.userId,gate))return fail(r,403,'Недостъпно')
 const {rules,groups}=snapshot(),valid=k=>typeof k==='string'&&Object.hasOwn(modules,k)
 if(op==='preview'||op==='access'){if(!users().some(x=>x.id===u))return bad();if(op==='preview')return r.json({off:policy(u),admin:isAdmin(u),position:db.prepare('SELECT position FROM users WHERE id=?').get(u).position})}
 if(['access','time'].includes(op)&&(!valid(k)||!['on','off','reset',...(op==='access'?['only']:[])].includes(mode)))return bad()
 if(op==='access'&&mode==='only'&&+k>=355&&+k<=364)return bad()
 if(op==='access'&&mode==='only'){rules.only??={};rules.only[k]=u;rules[u]??={};rules[u][k]=true}
 else if(op==='access'){if(mode==='reset'&&rules.only)delete rules.only[k];rules[u]??={};if(mode==='reset')delete rules[u][k];else rules[u][k]=mode==='on'}
 if(op==='time'){rules.time??={};if(mode==='reset')delete rules.time[k];else{if(!Number.isFinite(start)||!Number.isFinite(end)||start>=end)return bad();rules.time[k]={start,end,enabled:mode==='on'}}}
 if(op==='group'){if(Object.keys(groups).length>=50&&!Object.hasOwn(groups,name))return bad();if(typeof name!=='string'||!name.trim()||name.length>60||name in Object.prototype||!Array.isArray(keys)||!keys.length||keys.length>200||!keys.every(valid))return bad();groups[name]=[...new Set(keys)]}
 if(op==='apply'&&(typeof name!=='string'||!Object.hasOwn(groups,name)||!['on','off'].includes(mode)))return bad()
 let data
 if(['inspect','restore','undo'].includes(op)){
 const row=op==='undo'?db.prepare('SELECT * FROM history20 ORDER BY id DESC LIMIT 1').get():db.prepare('SELECT * FROM history20 WHERE id=?').get(+id)
 if(!row)return bad();data=JSON.parse(row.data)
 if(op==='inspect')return r.json({off:data.switches.filter(x=>!x.enabled).map(x=>x.k),groups:Object.keys(data.groups),rules:Object.keys(data.rules).length})}
 db.transaction(()=>{backup(op+' '+(k||name||id||''))
 if(data){db.exec('DELETE FROM p19_switch');for(const x of data.switches)set(x.k,x.enabled)}
 if(op==='apply')for(const key of groups[name])set(key,mode==='on')
 put(0,'rules',data?.rules||rules);put(0,'groups',data?.groups||groups)})()
 r.json({ok:true})})
 const monthOf=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')
 function close(u,m,auto){
 const shifts=db.prepare('SELECT * FROM shifts WHERE user_id=? AND substr(starts_at,1,7)=?').all(u,m)
 const calculate=app.locals.shiftCalculator20(u)
 const actual=db.prepare('SELECT cents FROM personal_salary WHERE user_id=? AND month=?').get(u,m)?.cents
 const rows=shifts.map(calculate),sum=k=>Math.round(rows.reduce((a,x)=>a+x[k],0)*100)/100
 const record={month:m,count:rows.length,hours:sum('hours'),estimate:sum('pay'),actual:actual==null?null:actual/100,stamp:Date.now(),auto}
 put(u,(auto?'draft:':'close:')+m,record)
 if(allowed(u,221)&&allowed(u,254)&&rows.length){
 const exists=db.prepare("SELECT 1 FROM p19 WHERE uid=? AND k='254' AND json_extract(data,'$.month')=?").get(u,m)
 if(!exists){
 const round=x=>Math.round((x+1e-9)*100)/100
 function compute(g){
 const fees=[.0838,.022,.032].map(a=>round(g*a)),sum=round(fees.reduce((a,b)=>a+b,0)),taxable=round(g-sum),tax=round(taxable*.1)
 return {g,fees,sum,taxable,tax,net:round(taxable-tax),base:g}
 }
 let c=compute(record.estimate)
 if(record.actual!==null){let lo=0,hi=Math.ceil(record.actual*200)+100;while(lo<hi){const mid=Math.floor((lo+hi)/2);if(compute(mid/100).net<record.actual)lo=mid+1;else hi=mid}c=compute(lo/100)}
 const person=db.prepare('SELECT username,first_name,last_name,position FROM users WHERE id=?').get(u)
 const f={name:[person.first_name,person.last_name].filter(Boolean).join(' ')||person.username,role:person.position,company:'Чернова · '+(record.actual===null?'график като бруто':'по записано нето'),advance:0,other:0,bonus:0,doo:8.38,upf:2.2,health:3.2,relief:0,netMode:record.actual!==null}
 const slip={month:m,auto:true,c,due:c.net,f,earn:[['Общо · предварително',c.g]],real:round(shifts.reduce((a,x)=>a+(Date.parse(x.ends_at)-Date.parse(x.starts_at))/36e5,0)),credit:record.hours,nights:shifts.filter(x=>x.kind==='night').length,count:rows.length,style:247,order:[0,1,2],stamp:new Date().toLocaleString('bg-BG')}
 db.prepare("INSERT INTO p19(uid,k,name,data,created) VALUES(?,'254',?,?,?)").run(u,m+' · Чернова',JSON.stringify(slip),Date.now())
 }}
 return record}
 function cycle(){
 const t=new Date(),m=monthOf(new Date(t.getFullYear(),t.getMonth()-1,1))
 for(const {user_id:u} of db.prepare('SELECT DISTINCT user_id FROM shifts WHERE substr(starts_at,1,7)=?').all(m)){
 if(!allowed(u,322)||!read(u,'322',false)||read(u,'draft:'+m))continue
 close(u,m,true)
 }}
 const run=()=>{try{cycle()}catch{errors(500,'monthly')}}
 setTimeout(run,1500).unref();setInterval(run,3600000).unref()
 const digest=t=>crypto.createHash('sha256').update(t).digest('hex')
 app.get('/api/finance/v1/months',(q,r)=>{
 r.set('Cache-Control','no-store')
 const token=q.get('authorization')||''
 if(process.env.SHIFTOS_FINANCE_ENABLED!=='1'||!/^Bearer [a-f0-9]{64}$/.test(token))return r.sendStatus(401)
 const u=db.prepare('SELECT uid FROM finance_tokens20 WHERE digest=? AND expires>?').get(digest(token.slice(7)),Date.now())?.uid
 if(!u||db.prepare("SELECT 1 FROM v51_flags WHERE user_id=? AND flag='suspended'").get(u)||!allowed(u,375)||!db.prepare('SELECT id FROM users WHERE id=?').get(u))return r.sendStatus(403)
 r.json({version:1,currency:'EUR',months:db.prepare('SELECT month,cents AS netCents FROM personal_salary WHERE user_id=? ORDER BY month').all(u)})})
 app.get(path,auth,(q,r)=>{
 const u=q.userId,off=policy(u),state={}
 if(!off.includes('334')){
 const calc=app.locals.shiftCalculator20(u)
 const end=new Date().toLocaleString('sv-SE').replace(' ','T')
 state.finished=db.prepare('SELECT * FROM shifts WHERE user_id=? AND ends_at<=? ORDER BY ends_at DESC LIMIT 15').all(u,end).map(s=>({date:s.starts_at,pay:Math.round(calc(s).pay*100)/100,done:off.includes('329')?0:read(u,329,[]).filter(t=>t.id===s.id&&t.done).length}))
 }
 for(const {k,v} of db.prepare('SELECT k,v FROM abs20 WHERE uid=?').all(u))if(!off.includes(k.split(':')[0]==='draft'?'322':k.startsWith('close:')?'350':k))state[k]=JSON.parse(v)
 r.set('Cache-Control','private,no-store').json({state,off,finance:process.env.SHIFTOS_FINANCE_ENABLED==='1',expires:db.prepare('SELECT expires FROM finance_tokens20 WHERE uid=?').get(u)?.expires})})
 app.post(path,auth,(q,r)=>{
 const {k,value,month}=q.body||{},u=q.userId
 if(k===375&&value==='revoke'){db.prepare('DELETE FROM finance_tokens20 WHERE uid=?').run(u);return r.json({ok:true})}
 if(!Number.isInteger(k)||!allowed(u,k))return fail(r,403,'Изключено')
 if(k===375&&process.env.SHIFTOS_FINANCE_ENABLED==='1'&&value==='issue'){
 const token=crypto.randomBytes(32).toString('hex');db.prepare('INSERT OR REPLACE INTO finance_tokens20 VALUES(?,?,?)').run(u,digest(token),Date.now()+30*86400000);return r.json({token})}
 if(k===350&&typeof month==='string'&&/^20\d\d-(0[1-9]|1[0-2])$/.test(month))return r.json(close(u,month,false))
 if(k===322&&typeof value!=='boolean'||k===318&&(!Number.isFinite(value)||value<0)||[329,331,334,352].includes(k)&&(!Array.isArray(value)||value.some(x=>!x||typeof x!=='object'))||![322,329,331,334,352,318].includes(k)||value===undefined||JSON.stringify(value).length>100000)return fail(r,400,'Провери размера на записа')
 put(u,k,value);if(k===322&&value)run();r.json({ok:true})})
 return {policy,allowed,backup,errors}
}
