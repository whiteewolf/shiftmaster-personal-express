'use strict'
const crypto=require('node:crypto'),QR=require('qrcode'),catalog=Object.assign({},...Object.values(require('./phantom.json')))
module.exports=({db,app,auth,adminId,isAdmin,fail,checkPass,limit,audit,nxRestConflict,nxMonthLocked,holidayDates,push})=>{
db.exec(`
CREATE TABLE IF NOT EXISTS ph(k TEXT,uid INTEGER,v TEXT,PRIMARY KEY(k,uid));
CREATE TABLE IF NOT EXISTS ph_links(token TEXT PRIMARY KEY,uid INTEGER REFERENCES users(id) ON DELETE CASCADE,k INTEGER,recipient INTEGER,until INTEGER,data TEXT);
CREATE TRIGGER IF NOT EXISTS ph_cleanup AFTER DELETE ON users BEGIN DELETE FROM ph WHERE uid=OLD.id;DELETE FROM ph_links WHERE recipient=OLD.id;END;
CREATE TABLE IF NOT EXISTS ph_feedback(id INTEGER PRIMARY KEY,body TEXT);
CREATE TABLE IF NOT EXISTS ph_search(k INTEGER PRIMARY KEY,hits INTEGER);
CREATE TABLE IF NOT EXISTS ph_pin(id INTEGER PRIMARY KEY,salt TEXT,h BLOB);
CREATE TABLE IF NOT EXISTS ph_unlock(token TEXT PRIMARY KEY REFERENCES sessions(token_hash) ON DELETE CASCADE,until INTEGER);
`)
const sql=(s,...a)=>db.prepare(s).all(...a),one=(s,...a)=>db.prepare(s).get(...a),run=(s,...a)=>db.prepare(s).run(...a)
const get=(k,u=0,d={})=>JSON.parse(one('SELECT v FROM ph WHERE k=? AND uid=?',String(k),u)?.v||'null')??d
const put=(k,u,v)=>run('INSERT OR REPLACE INTO ph VALUES(?,?,?)',String(k),u,JSON.stringify(v))
const check=(x,msg='Провери полетата.')=>{if(!x)throw Object.assign(Error(msg),{safe:true})}
const str=(v,n=100)=>{check(typeof v==='string'&&v.trim()&&v.length<=n);return v.trim()}
const text=(v,n=100)=>v?str(v,n):''
const token=()=>crypto.randomBytes(18).toString('hex')
const date=t=>new Date(t).toLocaleDateString('sv-SE',{timeZone:'Europe/Sofia'}),today=()=>date(Date.now())
const plus=(day,n)=>date(Date.parse(day+'T12:00Z')+n*86400000)
const valid=d=>/^20\d\d-\d\d-\d\d$/.test(d)&&plus(d,0)===d
const shifts=u=>sql('SELECT id,starts_at,ends_at,kind FROM shifts WHERE user_id=? ORDER BY starts_at',u)
const protectedDay=(u,s)=>one('SELECT 1 FROM v6_protected_days WHERE user_id=? AND date BETWEEN ? AND ?',u,s.starts_at.slice(0,10),s.ends_at.slice(0,10))
const locked=(u,s)=>[s.starts_at,s.ends_at].some(x=>nxMonthLocked(u,x)||one('SELECT 1 FROM v52_month_locks WHERE user_id=? AND month=?',u,x.slice(0,7)))
const busy=(u,s)=>!!protectedDay(u,s)||!!nxRestConflict(u,s.starts_at,s.ends_at)||!!one('SELECT 1 FROM calendar_absences WHERE user_id=? AND date BETWEEN ? AND ?',u,s.starts_at.slice(0,10),s.ends_at.slice(0,10))
const owners=[501,502,505,507,508,510],admin=[482,483,484,488,506]
const enabled=k=>one('SELECT enabled FROM p19_switch WHERE k=?',String(300+k))?.enabled!==0
const access=(u,k)=>!!catalog[k]&&(!owners.includes(k)||u===adminId)&&(!admin.includes(k)||isAdmin(u))&&app.locals.allowIQ(u,k+300)
const tiers=['Standard','Premium','Elite','Developer','Founder']
app.locals.phPolicy=(u,off)=>{
 if(!enabled(502)||u===adminId)return
 const c=get(502),rank=tiers.indexOf(get('rank',u,'Standard'))
 for(const [k,v] of Object.entries(c))if(rank<tiers.indexOf(v)&&!(get("pass:"+k,u,0)>Date.now()))off.add(String(300+Number(k)))
}
const people=()=>sql('SELECT id,username FROM users ORDER BY username')
const members=()=>people().map(x=>({...x,...get(489,x.id)})).filter(x=>x.join)
const roles=['Външен','Касиер','Заместник','Управител']
const slot=(day,kind)=>({starts_at:day+(kind==='day'?'T07:00':'T19:00'),ends_at:plus(day,kind==='night'?1:0)+(kind==='day'?'T19:00':'T07:00'),kind})
function generate(b,sim){
 check(valid(b.month+'-01')&&roles.includes(b.role))
 const m=b.month,count=Number(b.count),extra=sim?Number(b.extra):0
 check(Number.isInteger(count)&&count>0&&count<=10&&Number.isInteger(extra)&&Math.abs(extra)<=20)
 const staff=members().filter(x=>x.role===b.role)
 if(extra<0)staff.splice(Math.max(0,staff.length+extra))
 for(let i=1;i<=extra;i++)staff.push({id:-i,username:'Нов '+i})
 const stats=staff.map(v=>({id:v.id,name:v.username,total:0,night:0,weekend:0,holiday:0})),rows=[],hol=new Set(holidayDates(+m.slice(0,4))),ends={}
 let gaps=0
 for(let day=m+'-01';day.startsWith(m);day=plus(day,1))for(const kind of ['day','night']){
 const s=slot(day,kind),weekend=[0,6].includes(new Date(day+'T12:00').getDay()),h=hol.has(day)
 const score=x=>x.total*5+(weekend?x.weekend:0)+(h?x.holiday:0)+(kind==='night'?x.night:0)
 const chosen=stats.filter(x=>(ends[x.id]||0)+43200000<=Date.parse(s.starts_at)&&(x.id<0||!busy(x.id,s))).sort((a,b)=>score(a)-score(b)).slice(0,count)
 for(const x of chosen){ends[x.id]=Date.parse(s.ends_at);x.total++;x.weekend+=+weekend;x.holiday+=+h;x.night+=+(kind==='night')}
 gaps+=count-chosen.length;rows.push({day,kind,ids:chosen.map(x=>x.id)})
 }
 return {id:token(),month:m,role:b.role,count,rows,stats,gaps,stage:0,seen:{}}
}
const friends=u=>people().filter(x=>get('contacts',u,[]).includes(x.id)&&get('contacts',x.id,[]).includes(u))
const unlocked=q=>one('SELECT 1 FROM ph_unlock WHERE token=? AND until>?',q.sessionHash,Date.now())
function privateGame(u,b){
 const s=get(520,u,{car:0,home:0}),rows=shifts(u),done=rows.filter(x=>Date.parse(x.ends_at)<=Date.now()).length
 if(b.op==='choose'){check([0,1,2].includes(b.car)&&[0,1,2].includes(b.home)&&done>=Math.max(b.car,b.home)*5);s.car=b.car;s.home=b.home
 for(const key of ['outfit','decor'])if(b[key]!=null){check([0,1,2].includes(b[key]));s[key]=b[key]}
 put(520,u,s)}
 const live=one('SELECT start FROM au_clock WHERE uid=? AND finish IS NULL',u)
 const current=rows.find(x=>Date.parse(x.starts_at)<=Date.now()&&Date.parse(x.ends_at)>Date.now())
 const finished=current&&one('SELECT finish FROM au_clock WHERE uid=? AND shift=? AND finish IS NOT NULL',u,current.id)
 const last=one('SELECT max(finish) t FROM au_clock WHERE uid=?',u).t||0
 return {...s,done,scene:live||current&&!finished?'work':Date.now()-last<1800000?'road':'home'}
}
function industry(u,b){
 const s=get(519,u,{cash:18000,litres:3000,sites:1,pumps:2,crew:1,trucks:0,shops:0,washes:0,cars:0,day:1,price:1.75,quote:1.41,log:[],region:'София'})
 const cost={pumps:3500,sites:25000,crew:250,trucks:7000,shops:6000,washes:9000,cars:45000}
 if(b.op==='buy'){
 check(Object.hasOwn(cost,b.item)&&s.cash>=cost[b.item],'Недостатъчен баланс.')
 s.cash-=cost[b.item];s[b.item]++
 if(b.item==='sites')s.region=['София','Пловдив','Варна','Букурещ','Виена','Берлин'][Math.min(5,s.sites-1)]
 }else if(b.op==='day'){
 const p=b.price,l=b.litres
 check(Number.isFinite(p)&&p>=1&&p<=4&&Number.isInteger(l)&&l>=0&&l<=5000+s.trucks*10000&&l*s.quote<=s.cash,'Провери цената, доставката и баланса.')
 s.price=p;s.litres+=l
 const event=crypto.randomInt(10),rival=1.6+crypto.randomInt(32)/100
 const sales=Math.min(s.litres,Math.round(Math.min(s.pumps*1200,s.crew*2350,s.sites*6000)*Math.max(.05,1+(rival-p)*2)*(event===0?.45:1)))
 const profit=sales*p+s.shops*160+s.washes*120-s.crew*110-130*s.sites-(event===1?500:0)-l*s.quote
 s.cash=Math.round((s.cash+profit)*100)/100;s.litres-=sales;s.log.unshift('Ден '+s.day+' · '+sales+' л · конкурент '+rival.toFixed(2)+' · поток '+profit.toFixed(2)+' € '+(event===0?'Буря':event===1?'Ремонт':''));s.log=s.log.slice(0,15);s.day++;s.quote=1.22+crypto.randomInt(38)/100
 }else if(b.op==='reset'){run('DELETE FROM ph WHERE uid=? AND k=?',u,'519');return industry(u,{})}
 put(519,u,s);return {...s,cost}
}
const brand=()=>({brand:enabled(501)?get(501):{},event:enabled(507)?get(507):{}})
app.get('/api/phantom-style',(q,r)=>r.set('Cache-Control','no-store').json(brand()))
app.get('/api/phantom-share/:key',(q,r)=>{
 const l=one('SELECT * FROM ph_links WHERE token=? AND until>?',q.params.key,Date.now())
 if(!l||l.k===497||!access(l.uid,l.k))return fail(r,404,'Линкът е изтекъл или отнет.')
 r.set('Cache-Control','private,no-store').json(JSON.parse(l.data))
})
app.get('/api/ph-qr/:token',auth,async(q,r)=>{
 const l=one('SELECT * FROM ph_links WHERE token=? AND uid=? AND until>?',q.params.token,q.userId,Date.now())
 if(!l||!access(q.userId,l.k))return fail(r,404,'Линкът липсва.')
 const origin=(q.get('x-forwarded-proto')==='https'?'https':q.protocol)+'://'+q.get('host')
 try{r.set('Cache-Control','no-store').type('png').send(await QR.toBuffer(origin+'/?'+(l.k===497?'transfer':'share')+'='+l.token,{width:360}))}catch{fail(r,400,'QR грешка')}
})
const link=(u,k,b)=>{
 run('DELETE FROM ph_links WHERE until<=?',Date.now())
 if(b.op==='create'){
 check([1,24,168].includes(b.hours))
 const id=token(),until=Date.now()+b.hours*3600000
 if(k===497)check(b.recipient!==u&&one('SELECT id FROM users WHERE id=?',b.recipient))
 check(valid(b.month+'-01'))
 const data=k===500?{name:str(b.name),role:text(b.role),since:text(b.since),photo:photo(b.photo),awards:text(b.awards,250)}:{month:b.month,rows:shifts(u).filter(s=>s.starts_at.startsWith(b.month)).map(({id,...s})=>s)}
 run('INSERT INTO ph_links VALUES(?,?,?,?,?,?)',id,u,k,k===497?b.recipient:null,until,JSON.stringify(data))
 }
 if(b.op==='remove')run('DELETE FROM ph_links WHERE token=? AND uid=?',b.id,u)
 if(b.op==='read'&&k===497){
 const a=one('SELECT * FROM ph_links WHERE token=? AND recipient=? AND k=497 AND until>?',b.id,u,Date.now())
 check(a&&access(a.uid,497),'Изтекъл код или друг получател.');return JSON.parse(a.data)
 }
 return {links:sql('SELECT token,until FROM ph_links WHERE uid=? AND k=? ORDER BY until DESC',u,k),users:k===497?people():[]}
}
function photo(s){if(!s)return '';check(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s)&&s.length<175000);return s}
function social(u,b){
 const users=people().filter(x=>x.id!==u),out=get('contacts',u,[]),id=b.id
 if(b.op==='friend'){check(users.some(x=>x.id===id));put('contacts',u,out.includes(id)?out.filter(x=>x!==id):[...out,id])}
 const list=friends(u),ids=list.map(x=>x.id)
 if(b.op==='profile')put(511,u,{status:text(b.status),cover:photo(b.photo)||get(511,u).cover||'',private:!!b.private})
 const feed=get('feed',0,[]).filter(x=>!x.story||x.at>Date.now()-86400000)
 const visible=x=>(x.uid===u||x.to.includes(u)&&ids.includes(x.uid))
 if(b.op==='post'){
 const to=b.story?ids:b.to
 check(Array.isArray(to)&&to.length&&to.every(v=>ids.includes(v)),'Избери потвърден приятел.')
 check(b.photo||b.body?.trim())
 feed.unshift({id:token(),uid:u,to,body:text(b.body,1500),photo:photo(b.photo),at:Date.now(),story:!!b.story,reactions:{}})
 }
 if(b.op==='react'){const x=feed.find(x=>x.id===id&&visible(x));check(x&&['❤️','😂','👍'].includes(b.icon));x.reactions[u]=b.icon}
 if(b.op==='delete'){const i=feed.findIndex(x=>x.uid===u&&x.id===id);check(i>=0);feed.splice(i,1)}
 if(b.op)put('feed',0,feed.slice(0,300))
 return {profile:get(511,u),users:users.map(x=>{const a=get(511,x.id);return {...x,out:get('contacts',u,[]).includes(x.id),incoming:get('contacts',x.id,[]).includes(u),...(ids.includes(x.id)&&!a.private?a:{})}}),feed:feed.filter(visible).slice(0,60)}
}
function work(u,k,b){
 const admin=isAdmin(u),membersNow=members(),s=get(489,u),rosters=get('plans',0,[])
 if(k===489){
 if(b.op==='join'){check(roles.includes(b.role));put(489,u,{join:!!b.join,role:b.role})}
 return {roles,me:get(489,u),staff:admin||s.join?members():[]}
 }
 if(k===487){
 if(b.op==='feedback')run('INSERT INTO ph_feedback(body) VALUES(?)',str(b.body,2000))
 return {items:admin?sql('SELECT body FROM ph_feedback ORDER BY id DESC LIMIT 100'):[]}
 }
 if(k===488||k===482){
 if(b.op==='generate'){const a=generate(b,k===488);if(k===482){rosters.unshift(a);put('plans',0,rosters.slice(0,80))}return {roles,plan:a}}
 return {roles,plan:k===482?rosters[0]:null}
 }
 if([483,485,486].includes(k)){
 const a=rosters.find(x=>x.id===b.id)
 if(b.op==='advance'){check(k===485&&admin&&a&&a.stage===b.stage&&a.stage<3);a.stage++}
 if(b.op==='seen'){check(k===486&&a?.stage===3&&a.stats.some(x=>x.id===u));a.seen[u]??=Date.now()}
 if(b.op)put('plans',0,rosters)
 return {plans:rosters.filter(x=>admin||x.stage===3&&x.stats.some(v=>v.id===u))}
 }
 if(k===484){
 if(b.op!=='find')return {roles}
 check(valid(b.day)&&roles.includes(b.role))
 return {roles,staff:membersNow.filter(x=>x.role===b.role&&!busy(x.id,slot(b.day,b.kind)))}
 }
 if(k===490){
 check(s.join,'Запиши се в Отдели, за да участваш.')
 const offers=get(490,0,[]).filter(v=>v.s.starts_at>new Date().toLocaleString('sv-SE',{timeZone:'Europe/Sofia'}).replace(' ','T')&&one('SELECT id FROM shifts WHERE id=? AND user_id=? AND starts_at=? AND ends_at=?',v.s.id,v.uid,v.s.starts_at,v.s.ends_at))
 if(b.op==='offer'){
 const a=shifts(u).find(x=>x.id===b.sid&&Date.parse(x.starts_at)>Date.now())
 check(a&&!offers.some(x=>x.s.id===a.id));offers.push({id:token(),uid:u,s:a,role:s.role,candidates:[]})
 }
 const a=offers.find(x=>x.id===b.id)
 if(b.op==='apply'){check(a&&a.role===s.role&&a.uid!==u&&!busy(u,a.s),'Провери длъжността и почивката.');if(!a.candidates.includes(u))a.candidates.push(u)}
 if(b.op==='withdraw'||b.op==='accept'){
 check(a&&a.uid===u)
 if(b.op==='accept'){
 const v=b.candidate,t=a.s
 check(a.candidates.includes(v)&&membersNow.some(x=>x.id===v&&x.role===a.role)&&access(v,490)&&!busy(v,t)&&![u,v].some(i=>locked(i,t)),'Провери правата, графика и заключването.')
 check(!get(479,u,[]).some(x=>x.shift===t.id)&&!one('SELECT 1 FROM au_clock WHERE shift=?',t.id),'Има отчетено време.')
 run('INSERT INTO shifts(user_id,starts_at,ends_at,kind,note) VALUES(?,?,?,?,?)',v,t.starts_at,t.ends_at,t.kind,'Поета от борсата')
 run('DELETE FROM shifts WHERE id=? AND user_id=?',t.id,u)
 audit(u,'market-transfer',v,t.starts_at)
 }
 offers.splice(offers.indexOf(a),1)
 }
 if(b.op)put(490,0,offers)
 return {offers:offers.filter(x=>x.role===s.role).map(x=>x.uid===u?x:{...x,candidates:x.candidates.filter(y=>y===u)}),staff:membersNow}
 }
}
const games=['reaction','cars','parking','station']
function arcade(u,b){
 const week=Math.floor((Date.now()+3*86400000)/604800000)
 if(b.op==='score'){
 check(games.includes(b.game)&&Number.isInteger(b.score)&&b.score>=0&&b.score<=10000)
 const key='score'+week;const old=get(key,u)
 old[b.game]=Math.max(old[b.game]||0,b.score);put(key,u,old)
 }
 return {scores:sql("SELECT username,v FROM ph JOIN users ON id=uid WHERE k=?", 'score'+week).map(x=>({name:x.username,scores:JSON.parse(x.v)}))}
}
function handler(q,u,k,b){
 const owner=adminId===u
 if(k===520){
 const rec=one('SELECT * FROM ph_pin WHERE id=1')
 if(b.op==='setup'){
 check(owner&&typeof b.password==='string'&&b.password.length<=256&&checkPass(b.password,one('SELECT password_hash FROM users WHERE id=?',u).password_hash)&&/^\d{6,12}$/.test(str(b.pin,12)),'Провери паролата и ПИН кода от 6 до 12 цифри.')
 const salt=token()
 run('INSERT OR REPLACE INTO ph_pin VALUES(1,?,?)',salt,crypto.scryptSync(b.pin,salt,32));run('DELETE FROM ph_unlock');audit(u,'520-pin-reset',u);return {configured:true}
 }
 if(b.op==='unlock'){
 check(rec&&crypto.timingSafeEqual(rec.h,crypto.scryptSync(str(b.pin,12),rec.salt,32)),'Грешен ПИН код.')
 run('INSERT OR REPLACE INTO ph_unlock VALUES(?,?)',q.sessionHash,Date.now()+600000)
 }
 if(b.op==='lock')run('DELETE FROM ph_unlock WHERE token=?',q.sessionHash)
 if(!unlocked(q)){check(!b.op||b.op==='lock','Отключи отново с ПИН.');return {configured:!!rec}}
 return {configured:true,game:privateGame(u,b),until:one('SELECT until FROM ph_unlock WHERE token=?',q.sessionHash).until}
 }
 if(k===475)return {unpaid:sql("SELECT DISTINCT substr(starts_at,1,7) m FROM shifts WHERE user_id=? AND substr(starts_at,1,7)<? ORDER BY m DESC",u,today().slice(0,7)).map(x=>x.m).filter(m=>!one('SELECT 1 FROM personal_salary WHERE user_id=? AND month=? UNION SELECT 1 FROM o18_pay WHERE user_id=? AND month=? AND paid_amount IS NOT NULL',u,m,u,m))}
 if(k===519)return industry(u,b)
 if(k===513)return arcade(u,b)
 if(k===511)return social(u,b)
 if(k>=482&&k<=490)return work(u,k,b)
 if([491,497,500].includes(k))return link(u,k,b)
 if(k===493){
 if(b.op==='consent')put(k,u,!!b.yes)
 const a=friends(u).filter(v=>get(k,v.id,false)&&access(v.id,k))
 const free=[]
 if(b.op==='plan'){
 check(get(k,u,false)&&b.ids.length&&b.ids.every(id=>a.some(x=>x.id===id))&&valid(b.month+'-01'),'Избери приятели със съгласие.')
 const slots=[u,...b.ids].flatMap(id=>shifts(id))
 for(let day=b.month+'-01';day.startsWith(b.month);day=plus(day,1))if(!slots.some(x=>x.starts_at<plus(day,1)+'T00:00'&&x.ends_at>day+'T00:00'))free.push(day)
 }
 return {friends:a,consent:get(k,u,false),free}
 }
 if(k===501||k===507){
 if(b.op==='save'){
 check(/^#[a-fA-F0-9]{6}$/.test(b.color))
 if(k===507)check(valid(b.start)&&valid(b.end)&&b.end>=b.start)
 const v={name:text(b.name,55),line:text(b.line,220),color:b.color,logo:photo(b.logo)||get(k).logo||'',enabled:!!b.enabled,start:k===507?b.start:null,end:k===507?b.end:null,landing:['home','apps','schedule'].includes(b.landing)?b.landing:'home'}
 if(b.clear)v.logo=''
 put(k,0,v);audit(u,'customize-'+k,null,v.name)
 }
 return get(k)
 }
 if(k===502){
 if(b.op==='rank'){check(tiers.includes(b.rank)&&one('SELECT id FROM users WHERE id=?',b.user)&&b.user!==adminId);put('rank',b.user,b.rank);audit(u,'tier',b.user,b.rank)}
 if(b.op==='require'){check(tiers.includes(b.rank)&&catalog[b.module]&&![502,503,510].includes(b.module));put(k,0,{...get(k),[b.module]:b.rank});audit(u,'tier-gate',null,b.module+' '+b.rank)}
 return {users:people().map(x=>({...x,rank:x.id===adminId?'Founder':get('rank',x.id,'Standard')})),tiers,gates:get(k)}
 }
 if(k===503){
 let code
 if(b.op==='issue'){
 check(owner&&tiers.includes(b.rank)&&[1,7,30].includes(b.days))
 const reward=b.reward||'tier'
 check(reward==='tier'||reward==='theme'&&['earth','aurora','hole'].includes(b.theme)||reward==='pass'&&[513,514,515,519,520].includes(b.module))
 code=token();put('coupon:'+crypto.createHash('sha256').update(code).digest('hex'),0,{reward,theme:b.theme,module:b.module,days:b.days,rank:b.rank,until:Date.now()+86400000*b.days});audit(u,'issue-code',null,reward)
 }
 if(b.op==='redeem'){
 const key='coupon:'+crypto.createHash('sha256').update(str(b.code)).digest('hex'),a=get(key)
 check(a.until>Date.now()&&(a.reward==='pass'||a.reward==='theme'||tiers.indexOf(a.rank)>=tiers.indexOf(get('rank',u,'Standard'))),'Невалиден, използван, изтекъл или по-нисък код.')
 if(a.reward==='pass')put('pass:'+a.module,u,Math.max(Date.now(),get('pass:'+a.module,u,0))+86400000*a.days)
 else if(a.reward==='theme'){
 const pref=JSON.parse(one('SELECT v FROM au_pref WHERE uid=? AND k=280',u)?.v||'{}')
 run('INSERT OR REPLACE INTO au_pref VALUES(?,280,?)',u,JSON.stringify({...pref,theme:a.theme}))
 }else put('rank',u,a.rank)
 run('DELETE FROM ph WHERE k=?',key);audit(u,'redeem-code',u,a.reward||a.rank)
 }
 return {tiers,code,rank:owner?'Founder':get('rank',u,'Standard')}
 }
 if(k===505)return sql('SELECT * FROM audit_log ORDER BY id DESC LIMIT 150')
 if(k===508)return sql('SELECT * FROM ph_search ORDER BY hits DESC')
 if(k===510)return {profiles:people().length,shifts:one('SELECT count(*) n FROM shifts').n,sessions:one('SELECT count(*) n FROM sessions WHERE expires_at>?',Date.now()).n,version:require('./package.json').version}
 if(k===479||k===495||k===494||k===514||k===515){
 const a=get(k,u,[])
 if(b.op==='add'&&k===479){
 check(shifts(u).some(s=>s.id===b.shift)&&(!b.file||one('SELECT id FROM au_files WHERE id=? AND uid=?',b.file,u)))
 a.unshift({id:token(),shift:b.shift,body:str(b.body,500),file:b.file||0})
 }
 if(b.op==='add'&&k===495){check(Number.isSafeInteger(b.at)&&b.at>Date.now());a.unshift({id:token(),at:b.at,body:str(b.body,200)})}
 if(b.op==='drop')a.splice(0,a.length,...a.filter(x=>x.id!==b.id))
 if(b.op==='fav'&&k===514){const key=str(b.key);if(a.includes(key))a.splice(a.indexOf(key),1);else a.push(key)}
 if(b.op==='read'&&k===494)a.unshift(str(b.key))
 if(b.op==='claim'&&k===515){
 check(b.key===today().slice(0,7)&&!a.includes(b.key)&&one("SELECT id FROM shifts JOIN v41_shift_meta ON shift_id=id WHERE user_id=? AND starts_at LIKE ? AND confirmed_at IS NOT NULL AND ends_at<=?",u,b.key+'%',new Date().toLocaleString('sv-SE',{timeZone:'Europe/Sofia'}).replace(' ','T')),'Потвърди смяна този месец.')
 a.unshift(b.key)
 }
 check(a.length<=600,'Достигнат лимит от 600 записа.');if(b.op)put(k,u,a)
 return {items:a,seasons:get(515,u,[])}
 }
 return {}
}
const attempt=new Map()
app.post('/api/ph/:k',auth,(q,r)=>{
 const k=Number(q.params.k),u=q.userId,b=q.body||{}
 r.set('Cache-Control','private,no-store')
 if(!access(u,k))return fail(r,403,'Нямаш достъп.')
 const limited=k===520&&['unlock','setup'].includes(b.op)
 if(limited){
 const recent=(attempt.get(u)||[]).filter(x=>x>Date.now()-300000)
 if(recent.length>=6)return fail(r,429,'Опитай отново след 5 минути.')
 attempt.set(u,[...recent,Date.now()])
 }
 try{
 const result=db.transaction(()=>handler(q,u,k,b))()
 if(limited)attempt.delete(u)
 r.json(result)
 }catch(e){if(!e.safe)console.error(e.message);fail(r,e.safe?409:400,e.safe?e.message:'Невалидна заявка.')}
})
app.post('/api/phantom-search',auth,(q,r)=>{
 const k=Number(q.body?.k)
 if(enabled(508)&&(k===0||access(q.userId,k)))run('INSERT INTO ph_search VALUES(?,1) ON CONFLICT(k) DO UPDATE SET hits=hits+1',k)
 r.json({ok:true})
})
setInterval(()=>{
 for(const {uid,v} of sql("SELECT uid,v FROM ph WHERE k='495'")){
 const a=JSON.parse(v);let changed=false
 for(const x of a)if(!x.sent&&x.at<=Date.now()&&access(uid,495)){
 x.sent=true;changed=true
 if(x.at>Date.now()-3600000&&push)for(const y of sql('SELECT subscription_json FROM subscriptions WHERE user_id=?',uid))try{require('web-push').sendNotification(JSON.parse(y.subscription_json),JSON.stringify({title:'SHIFTOS',body:x.body,tag:x.id,url:'/?open=au495'})).catch(()=>{})}catch{}
 }
 if(changed)put(495,uid,a)
 }
},30000).unref()
}
