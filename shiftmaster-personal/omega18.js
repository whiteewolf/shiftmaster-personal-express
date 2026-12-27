'use strict';
const crypto=require('node:crypto'),{spawn}=require('node:child_process');
const H=3600000, monthRE=/^20\d\d-(0[1-9]|1[0-2])$/, dateRE=/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const rounded=n=>Math.round(n*100)/100;
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const dayAdd=(d,n)=>{const a=new Date(d+'T12:00:00');a.setDate(a.getDate()+n);return dateKey(a)};
const validDate=d=>typeof d==='string'&&dateRE.test(d)&&Number.isFinite(Date.parse(d+'T12:00:00'))&&dateKey(new Date(d+'T12:00:00'))===d;
const validMonth=m=>typeof m==='string'&&monthRE.test(m);
const text=(s,n)=>typeof s==='string'&&s.trim().length>0&&s.length<=n;
const num=(n,min,max)=>typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max;
const bounds=m=>{const a=new Date(m+'-01T00:00:00'),b=new Date(a);b.setMonth(b.getMonth()+1);return [+a,+b]};
function rangeTime(shifts,a,b){
 const intervals=shifts.map(s=>[Math.max(a,Date.parse(s.starts_at)),Math.min(b,Date.parse(s.ends_at))]).filter(([x,y])=>y>x).sort((x,y)=>x[0]-y[0]);
 let work=0,end=a;for(const [x,y] of intervals){work+=Math.max(0,y-Math.max(x,end));end=Math.max(end,y)}
 return {work:rounded(work/H),free:rounded((b-a-work)/H),total:rounded((b-a)/H)};
}
function monthTime(shifts,m){return rangeTime(shifts,...bounds(m))}
function dayFree(shifts,d){const a=Date.parse(d+'T00:00:00'),b=Date.parse(dayAdd(d,1)+'T00:00:00');return !shifts.some(s=>Date.parse(s.starts_at)<b&&Date.parse(s.ends_at)>a)}
function vacationIdeas(shifts,m,holidays,leave,preferHoliday=false){
 const [a,b]=bounds(m),days=[];for(let d=dateKey(new Date(a));Date.parse(d+'T00:00:00')<b;d=dayAdd(d,1))days.push(d);
 const results=[];for(let i=0;i<days.length;i++){let cost=0,removed=0,holiday=0,blocked=false;for(let j=i;j<days.length&&j<i+21;j++){
 const d=days[j],w=new Date(d+'T12:00:00').getDay(),free=dayFree(shifts,d);
 if(holidays.has(d))holiday++;
 if(!free){if(w===0||w===6||holidays.has(d)){blocked=true;break}cost++;removed++}
 if(cost>leave)break;
 if(!blocked&&cost>0&&j-i+1>=2)results.push({start:days[i],end:d,length:j-i+1,leave:cost,holiday,removed});
 }}
 return results.filter(x=>!preferHoliday||x.holiday>0).sort((x,y)=>(preferHoliday?y.holiday-x.holiday:0)||y.length-x.length||x.leave-y.leave||y.holiday-x.holiday).filter((x,i,a)=>a.findIndex(y=>y.start===x.start&&y.end===x.end)===i).slice(0,8);
}
const defaults={norm:160,hourCost:0,leaveDays:3,scanner:true,budget:[],budgets:{},bank:[],base:null};
const events=['start','end'],conditions=['always','day','night','next_free'],actionKinds=['task','draft','checkpoint'];
function ruleValid(r){return r&&text(r.name,100)&&events.includes(r.trigger)&&conditions.includes(r.condition)&&Array.isArray(r.actions)&&r.actions.length>=1&&r.actions.length<=5&&r.actions.every(a=>a&&actionKinds.includes(a.kind)&&text(a.title,140))}
const token=()=>crypto.randomBytes(32).toString('base64url');
function decode(s,max=10000){if(typeof s!=='string'||s.length>max||!/^[A-Za-z0-9_-]+$/.test(s))throw Error('Невалидни данни за удостоверяване.');return Buffer.from(s,'base64url')}
function jpegDimensions(img){
 let i=2;while(i+4<img.length){if(img[i++]!==255)return null;let marker=img[i++];while(marker===255&&i<img.length)marker=img[i++];if(marker===0xda||marker===0xd9)return null;const length=img.readUInt16BE(i);if(length<2||i+length>img.length)return null;if([0xc0,0xc1,0xc2].includes(marker)&&length>=8)return {height:img.readUInt16BE(i+3),width:img.readUInt16BE(i+5)};i+=length}return null;
}
function ocr(image){
 return new Promise((resolve,reject)=>{
  const p=spawn('tesseract',['stdin','stdout','-l','bul+eng','--psm','6'],{stdio:['pipe','pipe','pipe']});let out='',err='',done=false;
  const finish=(e,v)=>{if(done)return;done=true;clearTimeout(t);e?reject(e):resolve(v)};
  const t=setTimeout(()=>{p.kill('SIGKILL');finish(Error('Сканирането отне прекалено дълго.'))},20000);
  p.on('error',()=>finish(Error('OCR не е инсталиран на сървъра. Използвай ръчно въвеждане.')));
  p.stdout.on('data',d=>{out+=d;if(out.length>40000)p.kill()});p.stderr.on('data',d=>{err+=d.toString().slice(0,2000)});
  p.stdin.on('error',()=>{});p.on('close',code=>code===0?finish(null,out.slice(0,30000)):finish(Error('OCR не успя. Провери снимката или въведи текста ръчно.')));p.stdin.end(image);
 });
}
module.exports=function({app,db,auth,fail,requireAdmin,isAdmin,shiftAccounting,holidayDates,checkPass,limit}){
 const api='/api/omega18';
 db.exec(`
 CREATE TABLE IF NOT EXISTS o18_prefs(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,data TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS o18_config(key TEXT PRIMARY KEY,value TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS o18_records(id INTEGER PRIMARY KEY,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,shift_id INTEGER REFERENCES shifts(id) ON DELETE CASCADE,kind TEXT NOT NULL,title TEXT NOT NULL,value REAL NOT NULL DEFAULT 0,done INTEGER NOT NULL DEFAULT 0,created_at INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS o18_drafts(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,shift_id INTEGER NOT NULL REFERENCES shifts(id) ON DELETE CASCADE,PRIMARY KEY(user_id,shift_id));
 CREATE TABLE IF NOT EXISTS o18_pay(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,month TEXT NOT NULL,paid_hours REAL,paid_amount REAL,bonus REAL NOT NULL DEFAULT 0,deduction REAL NOT NULL DEFAULT 0,notes TEXT NOT NULL DEFAULT '',PRIMARY KEY(user_id,month));
 CREATE TABLE IF NOT EXISTS o18_rate_extras(rule_id INTEGER PRIMARY KEY REFERENCES nx_salary_rules(id) ON DELETE CASCADE,night_rate REAL,holiday_mode TEXT NOT NULL,holiday_value REAL NOT NULL);
 CREATE TABLE IF NOT EXISTS o18_rules(id INTEGER PRIMARY KEY,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,data TEXT NOT NULL,enabled INTEGER NOT NULL DEFAULT 1,created_at INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS o18_runs(rule_id INTEGER NOT NULL REFERENCES o18_rules(id) ON DELETE CASCADE,shift_id INTEGER NOT NULL REFERENCES shifts(id) ON DELETE CASCADE,event TEXT NOT NULL,created_at INTEGER NOT NULL,result TEXT NOT NULL,PRIMARY KEY(rule_id,shift_id,event));
 CREATE TABLE IF NOT EXISTS o18_credentials(id TEXT PRIMARY KEY,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,public_key TEXT NOT NULL,alg INTEGER NOT NULL,counter INTEGER NOT NULL DEFAULT 0,created_at INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS o18_challenges(session_hash TEXT PRIMARY KEY,challenge TEXT NOT NULL,kind TEXT NOT NULL,origin TEXT NOT NULL,expires INTEGER NOT NULL);
 INSERT OR IGNORE INTO o18_config VALUES('scanner','on');
 `);
 const bad=(res,msg='Невалидни данни.')=>fail(res,400,msg);
 const getShifts=u=>db.prepare('SELECT * FROM shifts WHERE user_id=? ORDER BY starts_at').all(u);
 const settings=u=>db.prepare('SELECT hourly_rate,night_credit,holiday_mode,holiday_value FROM settings WHERE user_id=?').get(u)||{};
 const pref=u=>{const row=db.prepare('SELECT data FROM o18_prefs WHERE user_id=?').get(u);return {...defaults,...(row?JSON.parse(row.data):{}),base:row?JSON.parse(row.data).base||settings(u):settings(u)}};
 const savePref=(u,p)=>db.prepare('INSERT INTO o18_prefs VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data').run(u,JSON.stringify(p));
 const scannerOn=()=>db.prepare("SELECT value FROM o18_config WHERE key='scanner'").get()?.value==='on';
 const rec=(u,id,kind,title,value=0)=>db.prepare('INSERT INTO o18_records(user_id,shift_id,kind,title,value,created_at) VALUES(?,?,?,?,?,?)').run(u,id,kind,title,value,Date.now());
 const owns=(u,id)=>db.prepare('SELECT * FROM shifts WHERE user_id=? AND id=?').get(u,id);
 const rules=u=>db.prepare('SELECT * FROM o18_rules WHERE user_id=? ORDER BY id DESC').all(u).map(r=>({...r, ...JSON.parse(r.data)}));
 const payRules=u=>db.prepare('SELECT r.id,r.effective_from,r.hourly_cents,r.night_credit_centi,e.night_rate,e.holiday_mode,e.holiday_value FROM nx_salary_rules r LEFT JOIN o18_rate_extras e ON e.rule_id=r.id WHERE r.user_id=? ORDER BY r.effective_from DESC,r.id DESC').all(u);
 app.locals.shiftCalculator20=u=>{const p=pref(u),rules=payRules(u);return s=>accounting(s,p,rules)}
 function accounting(s,p,rs){const rule=rs.find(r=>r.effective_from<=s.starts_at.slice(0,10));const cfg={...p.base};if(rule){cfg.hourly_rate=s.kind==='night'&&rule.night_rate!==null?rule.night_rate:rule.hourly_cents/100;cfg.night_credit=rule.night_credit_centi/100;if(rule.holiday_mode){cfg.holiday_mode=rule.holiday_mode;cfg.holiday_value=rule.holiday_value}}return shiftAccounting(s,cfg)}
 function runFor(u,now=Date.now()){
  const sh=getShifts(u),recent=sh.filter(s=>Date.parse(s.ends_at)<=now&&Date.parse(s.ends_at)>now-24*H);
  for(const s of recent){db.transaction(()=>{const claim=db.prepare('INSERT OR IGNORE INTO o18_drafts VALUES(?,?)').run(u,s.id);if(claim.changes&&!db.prepare("SELECT 1 FROM o18_records WHERE user_id=? AND shift_id=? AND kind='draft'").get(u,s.id))rec(u,s.id,'draft','Чернова: '+s.starts_at.replace('T',' ')+' → '+s.ends_at.replace('T',' '));})();}
  for(const r of rules(u)){if(!r.enabled)continue;for(const s of sh){const due=Date.parse(r.trigger==='start'?s.starts_at:s.ends_at);if(due<r.created_at||due>now||due<now-48*H)continue;
   if(db.prepare('SELECT 1 FROM o18_runs WHERE rule_id=? AND shift_id=? AND event=?').get(r.id,s.id,r.trigger))continue;
   const yes=r.condition==='always'||r.condition===s.kind||(r.condition==='next_free'&&dayFree(sh,dayAdd(s.ends_at.slice(0,10),1)));
   db.transaction(()=>{let result=yes?'Изпълнено':'Условието не е изпълнено';if(yes){let skipped=0;for(const a of r.actions){if(db.prepare('SELECT 1 FROM o18_records WHERE user_id=? AND shift_id=? AND kind=? AND title=?').get(u,s.id,a.kind,a.title))skipped++;else rec(u,s.id,a.kind,a.title)}if(skipped)result+=' · '+skipped+' дублирани действия пропуснати'}db.prepare('INSERT INTO o18_runs VALUES(?,?,?,?,?)').run(r.id,s.id,r.trigger,now,result)})();
  }}
 }
 const timer=setInterval(()=>{try{db.prepare('DELETE FROM o18_challenges WHERE expires<?').run(Date.now());for(const r of db.prepare('SELECT user_id FROM o18_prefs UNION SELECT DISTINCT user_id FROM o18_rules WHERE enabled=1').all())runFor(r.user_id)}catch(e){console.error('Omega automation',e.message)}},60000);timer.unref();
 app.get(api+'/home',auth,(req,res)=>{
  const u=req.userId,m=req.query.month||dateKey(new Date()).slice(0,7);if(!validMonth(m))return bad(res);
  let p=pref(u);if(!db.prepare('SELECT 1 FROM o18_prefs WHERE user_id=?').get(u))savePref(u,p);
  runFor(u);const all=getShifts(u),now=Date.now(),selected=all.filter(s=>s.starts_at.startsWith(m)),rs=payRules(u),parts=selected.map(s=>({...s,...accounting(s,p,rs)}));
  const totals=parts.reduce((a,s)=>({hours:a.hours+s.hours,pay:a.pay+s.pay,finished:a.finished+(Date.parse(s.ends_at)<=now?s.hours:0)}),{hours:0,pay:0,finished:0});
  const payment=db.prepare('SELECT * FROM o18_pay WHERE user_id=? AND month=?').get(u,m)||{paid_hours:null,paid_amount:null,bonus:0,deduction:0,notes:''};
  const real=db.prepare('SELECT cents FROM personal_salary WHERE user_id=? AND month=?').get(u,m)?.cents;
  const expected=rounded(totals.pay+payment.bonus-payment.deduction),actual=payment.paid_amount??(real===undefined?null:real/100);
  const holiday=new Set(holidayDates(Number(m.slice(0,4))));const [a,b]=bounds(m),free=[];
  for(let d=dateKey(new Date(a));Date.parse(d+'T00:00:00')<b;d=dayAdd(d,1))if(dayFree(all,d))free.push(d);
  const bestDays=free.map(date=>{const start=Date.parse(date+'T00:00:00'),end=Date.parse(dayAdd(date,1)+'T00:00:00'),prior=all.filter(s=>Date.parse(s.ends_at)<=start).at(-1),subseq=all.find(s=>Date.parse(s.starts_at)>=end);return {date,before:prior?rounded((start-Date.parse(prior.ends_at))/H):null,after:subseq?rounded((Date.parse(subseq.starts_at)-end)/H):null}}).sort((a,b)=>(b.before??0)+(b.after??0)-(a.before??0)-(a.after??0)).slice(0,5);
  const forecast=[];for(let i=0;i<4;i++){const dt=new Date(a);dt.setMonth(dt.getMonth()+i);const mm=dateKey(dt).slice(0,7);forecast.push({month:mm,...monthTime(all,mm),count:all.filter(s=>s.starts_at.startsWith(mm)).length})}
  const current=all.find(s=>Date.parse(s.starts_at)<=now&&Date.parse(s.ends_at)>now)||null,next=all.find(s=>Date.parse(s.starts_at)>now)||null;
  res.set('Cache-Control','no-store');res.json({month:m,now,all19:req.query.history19==='1'?all:undefined,livePay:current?accounting(current,p,rs).pay:0,config:{...p,budget:p.budgets?.[m]||p.budget||[]},scanner:scannerOn()&&p.scanner,scannerGlobal:scannerOn(),admin:isAdmin(u),current,next,shifts:parts,time:{...monthTime(all,m),year:rangeTime(all,+new Date(m.slice(0,4)+'-01-01T00:00:00'),+new Date((Number(m.slice(0,4))+1)+'-01-01T00:00:00')),freeDays:free,bestDays,debt:rounded(totals.hours-p.norm),forecast,vacations:vacationIdeas(all,m,holiday,p.leaveDays),holidayBridges:vacationIdeas(all,m,holiday,p.leaveDays,true),holidays:[...holiday].filter(d=>d.startsWith(m))},pay:{...payment,expected,actual,hours:rounded(totals.hours),finished:rounded(totals.finished),difference:actual===null?null:rounded(actual-expected),missingHours:payment.paid_hours===null?null:rounded(Math.max(0,totals.finished-payment.paid_hours)),rates:rs},records:db.prepare('SELECT * FROM o18_records WHERE user_id=? ORDER BY created_at DESC,id DESC LIMIT 300').all(u),rules:rules(u),runs:db.prepare('SELECT o18_runs.*,o18_rules.data FROM o18_runs JOIN o18_rules ON o18_rules.id=o18_runs.rule_id WHERE o18_rules.user_id=? ORDER BY o18_runs.created_at DESC LIMIT 100').all(u),credentials:db.prepare('SELECT id,created_at FROM o18_credentials WHERE user_id=?').all(u)});
 });
 app.put(api+'/prefs',auth,(req,res)=>{const p=pref(req.userId),b=req.body||{};
  if(b.norm!==undefined){if(!num(b.norm,0,744))return bad(res);p.norm=b.norm}
  if(b.hourCost!==undefined){if(!num(b.hourCost,0,10000))return bad(res);p.hourCost=b.hourCost}
  if(b.leaveDays!==undefined){if(!Number.isInteger(b.leaveDays)||!num(b.leaveDays,1,14))return bad(res);p.leaveDays=b.leaveDays}
  if(b.scanner!==undefined){if(typeof b.scanner!=='boolean')return bad(res);p.scanner=b.scanner}
  for(const k of ['bank','budget'])if(b[k]!==undefined){if(!Array.isArray(b[k])||b[k].length>100||b[k].some(x=>!x||!text(x.title,100)||!num(x.hours,k==='bank'?-744:0,744)))return bad(res);const entries=b[k].map(({title,hours})=>({title,hours}));if(k==='budget'){if(!validMonth(b.month))return bad(res);p.budgets={...(p.budgets||{}),[b.month]:entries}}else p[k]=entries}
  savePref(req.userId,p);res.json({ok:true});
 });
 app.put(api+'/scanner',auth,requireAdmin,(req,res)=>{if(typeof req.body.enabled!=='boolean')return bad(res);db.prepare("UPDATE o18_config SET value=? WHERE key='scanner'").run(req.body.enabled?'on':'off');res.json({ok:true})});
 const scanning=new Set();let activeScans=0;
 app.post(api+'/scan',auth,async(req,res)=>{
  if(!scannerOn()||!pref(req.userId).scanner)return fail(res,403,'Payslip Scanner е изключен.');
  if(scanning.has(req.userId)||activeScans>=2)return fail(res,429,'Сканирането е заето. Опитай по-късно.');
  let img;try{img=decode(req.body?.image,480000)}catch{return bad(res)}
  if(img.length<10||img[0]!==255||img[1]!==216)return bad(res,'Нужна е JPEG снимка.');const dimensions=jpegDimensions(img);if(!dimensions||dimensions.width<1||dimensions.height<1||dimensions.width>2400||dimensions.height>2400)return bad(res,'Невалиден размер на снимката.');
  scanning.add(req.userId);activeScans++;try{const result=await ocr(img);res.json({text:result})}catch(e){fail(res,503,e.message)}finally{scanning.delete(req.userId);activeScans--}
 });
 app.post(api+'/records',auth,(req,res)=>{const {shiftId,kind,title,value=0}=req.body||{};if(!['task','checkpoint','workload','draft','prep'].includes(kind)||!text(title,140)||!num(value,0,100)||(shiftId!==null&&(!Number.isSafeInteger(shiftId)||!owns(req.userId,shiftId))))return bad(res);if(kind==='workload'&&!num(value,1,5))return bad(res);res.json({id:Number(rec(req.userId,shiftId,kind,title,value).lastInsertRowid)})});
 app.patch(api+'/records/:id',auth,(req,res)=>{if(typeof req.body.done!=='boolean')return bad(res);const r=db.prepare('UPDATE o18_records SET done=? WHERE id=? AND user_id=?').run(+req.body.done,req.params.id,req.userId);r.changes?res.json({ok:true}):fail(res,404,'Записът липсва.')});
 app.delete(api+'/records/:id',auth,(req,res)=>{db.prepare('DELETE FROM o18_records WHERE id=? AND user_id=?').run(req.params.id,req.userId);res.json({ok:true})});
 app.put(api+'/pay/:month',auth,(req,res)=>{const {paid_hours,paid_amount,bonus,deduction,notes=''}=req.body||{};if(!validMonth(req.params.month)||![paid_hours,paid_amount].every((v,i)=>v===null||num(v,0,i===0?744:1000000))||!num(bonus,0,1000000)||!num(deduction,0,1000000)||typeof notes!=='string'||notes.length>500)return bad(res);
 db.prepare('INSERT INTO o18_pay VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id,month) DO UPDATE SET paid_hours=excluded.paid_hours,paid_amount=excluded.paid_amount,bonus=excluded.bonus,deduction=excluded.deduction,notes=excluded.notes').run(req.userId,req.params.month,paid_hours,paid_amount,bonus,deduction,notes);res.json({ok:true})});
 app.post(api+'/pay-rules',auth,(req,res)=>{
 const {effectiveFrom,hourlyRate,nightCredit,nightRate,holidayMode,holidayValue}=req.body||{};
 if(!validDate(effectiveFrom)||!num(hourlyRate,0,10000)||!num(nightCredit,0,24)||!(nightRate===null||num(nightRate,0,10000))||!['multiplier','add_hour'].includes(holidayMode)||!num(holidayValue,holidayMode==='multiplier'?1:0,10000))return bad(res);
 const result=db.transaction(()=>{const r=db.prepare('INSERT INTO nx_salary_rules(user_id,effective_from,hourly_cents,night_credit_centi) VALUES(?,?,?,?)').run(req.userId,effectiveFrom,Math.round(hourlyRate*100),Math.round(nightCredit*100));db.prepare('INSERT INTO o18_rate_extras VALUES(?,?,?,?)').run(r.lastInsertRowid,nightRate,holidayMode,holidayValue);return Number(r.lastInsertRowid)})();res.json({id:result});
 });
 app.post(api+'/rules',auth,(req,res)=>{const r=req.body;if(!ruleValid(r))return bad(res);const clean={name:r.name,trigger:r.trigger,condition:r.condition,actions:r.actions.map(({kind,title})=>({kind,title}))};if(rules(req.userId).length>=50)return bad(res,'Максимум 50 правила.');const duplicate=rules(req.userId).some(x=>x.trigger===clean.trigger&&x.condition===clean.condition&&JSON.stringify(x.actions)===JSON.stringify(clean.actions));if(duplicate)return fail(res,409,'Вече има идентично правило.');res.json({id:Number(db.prepare('INSERT INTO o18_rules(user_id,data,created_at) VALUES(?,?,?)').run(req.userId,JSON.stringify(clean),Date.now()).lastInsertRowid)})});
 app.patch(api+'/rules/:id',auth,(req,res)=>{if(typeof req.body.enabled!=='boolean')return bad(res);db.prepare('UPDATE o18_rules SET enabled=?,created_at=CASE WHEN ?=1 THEN ? ELSE created_at END WHERE user_id=? AND id=?').run(+req.body.enabled,+req.body.enabled,Date.now(),req.userId,req.params.id);res.json({ok:true})});
 app.delete(api+'/rules/:id',auth,(req,res)=>{db.prepare('DELETE FROM o18_rules WHERE user_id=? AND id=?').run(req.userId,req.params.id);res.json({ok:true})});
 function origin(req){const raw=req.get('origin');const proto=req.get('x-forwarded-proto')==='https'?'https':req.protocol;const expected=proto+'://'+req.get('host');if(raw&&raw!==expected)throw Error('Невалиден origin.');const URLObj=new URL(expected);if(URLObj.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(URLObj.hostname))throw Error('WebAuthn изисква HTTPS.');return URLObj}
 function challenge(req,kind){const url=origin(req),c=token();db.prepare('INSERT INTO o18_challenges VALUES(?,?,?,?,?) ON CONFLICT(session_hash) DO UPDATE SET challenge=excluded.challenge,kind=excluded.kind,origin=excluded.origin,expires=excluded.expires').run(req.sessionHash,c,kind,url.origin,Date.now()+120000);return {c,url}}
 function validate(req,kind){const r=db.prepare('SELECT * FROM o18_challenges WHERE session_hash=?').get(req.sessionHash);db.prepare('DELETE FROM o18_challenges WHERE session_hash=?').run(req.sessionHash);if(!r||r.kind!==kind||r.expires<Date.now())throw Error('Заявката е изтекла.');const raw=decode(req.body.clientDataJSON),client=JSON.parse(raw.toString());if(client.type!==(kind==='register'?'webauthn.create':'webauthn.get')||client.challenge!==r.challenge||client.origin!==r.origin||client.crossOrigin===true)throw Error('Невалидно удостоверяване.');const ad=decode(req.body.authenticatorData),rp=crypto.createHash('sha256').update(new URL(r.origin).hostname).digest();if(ad.length<37||!ad.subarray(0,32).equals(rp)||(ad[32]&5)!==5)throw Error('Изисква се потвърдено устройство.');return {raw,ad,counter:ad.readUInt32BE(33)}}
 app.post(api+'/biometric/register/options',auth,limit,(req,res)=>{try{const user=db.prepare('SELECT username,password_hash FROM users WHERE id=?').get(req.userId);if(typeof req.body.password!=='string'||req.body.password.length>128||!checkPass(req.body.password,user.password_hash))return fail(res,403,'Невалидна парола.');const {c,url}=challenge(req,'register');res.json({challenge:c,rp:{name:'SHIFTOS',id:url.hostname},user:{id:Buffer.from(String(req.userId)).toString('base64url'),name:user.username,displayName:user.username},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},timeout:60000,attestation:'none',excludeCredentials:db.prepare('SELECT id FROM o18_credentials WHERE user_id=?').all(req.userId).map(x=>({type:'public-key',id:x.id}))})}catch(e){bad(res,e.message)}});
 app.post(api+'/biometric/register',auth,limit,(req,res)=>{try{const {ad,counter}=validate(req,'register'),id=decode(req.body.id),key=decode(req.body.publicKey),alg=req.body.alg;if(!(ad[32]&64)||ad.length<55||ad.readUInt16BE(53)!==id.length||!ad.subarray(55,55+id.length).equals(id)||![-7,-257].includes(alg))throw Error('Невалиден ключ.');const pk=crypto.createPublicKey({key,format:'der',type:'spki'});if((alg===-7&&pk.asymmetricKeyType!=='ec')||(alg===-257&&pk.asymmetricKeyType!=='rsa'))throw Error('Неподдържан ключ.');db.prepare('INSERT INTO o18_credentials VALUES(?,?,?,?,?,?)').run(req.body.id,req.userId,key.toString('base64'),alg,counter,Date.now());res.json({ok:true})}catch(e){bad(res,e.message)}});
 app.post(api+'/biometric/options',auth,limit,(req,res)=>{try{const allow=db.prepare('SELECT id FROM o18_credentials WHERE user_id=?').all(req.userId);if(!allow.length)return fail(res,404,'Няма регистрирано устройство.');const {c,url}=challenge(req,'unlock');res.json({challenge:c,rpId:url.hostname,allowCredentials:allow.map(x=>({type:'public-key',id:x.id})),userVerification:'required',timeout:60000})}catch(e){bad(res,e.message)}});
 app.post(api+'/biometric/unlock',auth,limit,(req,res)=>{try{const r=db.prepare('SELECT * FROM o18_credentials WHERE id=? AND user_id=?').get(req.body.id,req.userId);if(!r)throw Error('Непознат ключ.');const {raw,ad,counter}=validate(req,'unlock');const data=Buffer.concat([ad,crypto.createHash('sha256').update(raw).digest()]);const key=crypto.createPublicKey({key:Buffer.from(r.public_key,'base64'),format:'der',type:'spki'});if(!crypto.verify('sha256',data,key,decode(req.body.signature))||(r.counter&&counter&&counter<=r.counter))throw Error('Невалидно удостоверяване.');db.transaction(()=>{db.prepare('UPDATE o18_credentials SET counter=? WHERE id=?').run(Math.max(r.counter,counter),r.id);db.prepare('UPDATE sessions SET locked=0 WHERE token_hash=?').run(req.sessionHash)})();res.json({ok:true})}catch(e){fail(res,403,e.message)}});
 app.delete(api+'/biometric/:id',auth,(req,res)=>{db.prepare('DELETE FROM o18_credentials WHERE user_id=? AND id=?').run(req.userId,req.params.id);res.json({ok:true})});
};
module.exports.monthTime=monthTime;module.exports.vacationIdeas=vacationIdeas;module.exports.dayFree=dayFree;module.exports.ruleValid=ruleValid;
