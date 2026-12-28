'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
process.env.TZ='Europe/Sofia';
const {monthTime,dayFree,vacationIdeas,ruleValid}=require('../omega18');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('calendar time merges overlaps, accounts for overnight and keeps all seven mobile columns',()=>{
 const s=[{starts_at:'2026-12-01T19:00',ends_at:'2026-12-02T07:00'},{starts_at:'2026-12-02T05:00',ends_at:'2026-12-02T09:00'}];
 a.equal(monthTime(s,'2026-12').work,14);a.equal(dayFree(s,'2026-12-02'),false);a.equal(dayFree(s,'2026-12-03'),true);
 a.ok(vacationIdeas(s,'2026-12',new Set(['2026-12-25']),2).every(x=>x.leave<=2));
 const css=read('public/shiftos-omega18.css');a.match(css,/grid-template-columns:repeat\(7,minmax\(0,1fr\)\)!important/);a.match(css,/min-width:0!important/);a.match(read('public/v6-client.js'),/mission18:\(\)=>window\.OMEGA18\.open/);
 a.match(read('public/sw.js'),/intelligence-702/);a.match(read('public/modules.html'),/shiftos-omega18\.css\?v=6019/);
});
test('automation rejects unrecognized destructive actions',()=>{
 a.equal(ruleValid({name:'ok',trigger:'start',condition:'always',actions:[{kind:'task',title:'Task'}]}),true);
 a.equal(ruleValid({name:'bad',trigger:'start',condition:'always',actions:[{kind:'delete_shift',title:'No'}]}),false);
});
test('real API: authenticated new modules, ownership, scanner toggle, rate history, automation and WebAuthn unlock',async t=>{
 const dataDir=fs.mkdtempSync(path.join(os.tmpdir(),'omega18-'));
 const port=await new Promise(resolve=>{const s=net.createServer();s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p))})});
 const base='http://localhost:'+port;
 const child=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{...process.env,PORT:String(port),DATA_DIR:dataDir,ADMIN_USER_ID:'1',NODE_ENV:'development'},stdio:['ignore','pipe','pipe']});
 t.after(async()=>{child.kill();await new Promise(r=>child.once('exit',r));fs.rmSync(dataDir,{recursive:true,force:true})});
 let logs='';child.stdout.on('data',d=>logs+=d);child.stderr.on('data',d=>logs+=d);
 let alive=false;for(let i=0;i<60;i++){try{if((await fetch(base+'/health')).ok){alive=true;break}}catch{}await new Promise(r=>setTimeout(r,100))}
 a.ok(alive,logs);let cookie='';
 async function call(url,body,method='POST',as=cookie){
  const res=await fetch(base+url,{headers:{cookie:as,'Content-Type':'application/json'},...(body===undefined?{}:{method,body:JSON.stringify(body)})});let d=await res.json();if(res.headers.get('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0];return {status:res.status,d};
 }
 const ok=async(...args)=>{const r=await call(...args);a.equal(r.status,200,JSON.stringify(r));return r.d};
 a.equal((await call('/api/omega18/home',undefined,'GET','')).status,401);
 await ok('/api/register',{username:'omega1',password:'Password123',position:'forecourt'});
 const one=cookie;
 await ok('/api/settings',{hourly_rate:6,night_credit:13.25,reminder_minutes:60,holiday_mode:'multiplier',holiday_value:2},'PUT');
 const shift=await ok('/api/shifts',{starts_at:'2026-12-01T07:00',ends_at:'2026-12-01T19:00',kind:'day'});
 const sh2=await ok('/api/shifts',{starts_at:'2026-12-03T19:00',ends_at:'2026-12-04T07:00',kind:'night'});
 let home=await ok('/api/omega18/home?month=2026-12');a.equal(home.pay.hours,25.25);a.equal(home.time.work,24);a.equal(home.pay.expected,151.5);
 const record=await ok('/api/omega18/records',{shiftId:shift.id,kind:'task',title:'My task'});
 await ok('/api/omega18/prefs',{norm:160,hourCost:5,month:'2026-12',budget:[{title:'Car',hours:25}],bank:[{title:'Work',hours:2}]},'PUT');
 await ok('/api/omega18/pay/2026-12',{paid_hours:24,paid_amount:130,bonus:10,deduction:2,notes:'Check'},'PUT');
 await ok('/api/omega18/pay-rules',{effectiveFrom:'2026-12-03',hourlyRate:7,nightRate:8,nightCredit:13.25,holidayMode:'multiplier',holidayValue:2});
 home=await ok('/api/omega18/home?month=2026-12');a.equal(home.pay.expected,186);a.equal(home.pay.difference,-56);a.equal(home.pay.rates.length,1);a.equal(home.config.budget.length,1);a.equal(home.config.bank[0].hours,2);
 a.equal((await ok('/api/omega18/home?month=2026-11')).config.budget.length,0);
 const rule={name:'Before shift',trigger:'start',condition:'always',actions:[{kind:'task',title:'Test chain'},{kind:'checkpoint',title:'Check'}]};
 await ok('/api/omega18/rules',rule);a.equal((await call('/api/omega18/rules',rule)).status,409);
 await ok('/api/omega18/records/'+record.id,{done:true},'PATCH');
 await ok('/api/omega18/scanner',{enabled:false},'PUT');a.equal((await call('/api/omega18/scan',{image:'xxx'})).status,403);
 await ok('/api/register',{username:'omega2',password:'Password123',position:'forecourt'},'POST','');const two=cookie;
 a.equal((await ok('/api/omega18/home?month=2026-12')).records.length,0);
 a.equal((await call('/api/omega18/records',{shiftId:shift.id,kind:'task',title:'Not mine'})).status,400);
 a.equal((await call('/api/omega18/records/'+record.id,{done:false},'PATCH')).status,404);
 a.equal((await call('/api/omega18/scanner',{enabled:true},'PUT')).status,403);
 cookie=one;await ok('/api/omega18/scanner',{enabled:true},'PUT');
 // Simulate a platform authenticator's crypto protocol. Real browser/device UX is tested separately.
 const keypair=crypto.generateKeyPairSync('ec',{namedCurve:'prime256v1'}),id=crypto.randomBytes(32),rp=crypto.createHash('sha256').update('localhost').digest();
 const opt=await ok('/api/omega18/biometric/register/options',{password:'Password123'});
 const client=Buffer.from(JSON.stringify({type:'webauthn.create',challenge:opt.challenge,origin:base,crossOrigin:false}));
 const authent=Buffer.alloc(55+id.length);rp.copy(authent);authent[32]=0x45;authent.writeUInt16BE(id.length,53);id.copy(authent,55);
 await ok('/api/omega18/biometric/register',{id:id.toString('base64url'),clientDataJSON:client.toString('base64url'),authenticatorData:authent.toString('base64url'),publicKey:keypair.publicKey.export({format:'der',type:'spki'}).toString('base64url'),alg:-7});
 await ok('/api/v4/lock',{});a.equal((await call('/api/omega18/home')).status,423);
 const request=await ok('/api/omega18/biometric/options',{}),cd=Buffer.from(JSON.stringify({type:'webauthn.get',challenge:request.challenge,origin:base,crossOrigin:false})),ad=Buffer.alloc(37);rp.copy(ad);ad[32]=5;ad.writeUInt32BE(1,33);
 const sig=crypto.sign('sha256',Buffer.concat([ad,crypto.createHash('sha256').update(cd).digest()]),keypair.privateKey);
 const body={id:id.toString('base64url'),clientDataJSON:cd.toString('base64url'),authenticatorData:ad.toString('base64url'),signature:sig.toString('base64url')};
 await ok('/api/omega18/biometric/unlock',body);a.equal((await call('/api/omega18/biometric/unlock',body)).status,403);
 home=await ok('/api/omega18/home?month=2026-12');a.ok(home.records.find(r=>r.id===record.id&&r.done));a.equal(home.shifts.length,2);
 // Existing shifts/salary API remains available.
 a.equal((await ok('/api/shifts')).length,2);
 cookie=two;a.equal((await ok('/api/shifts')).length,0);
 // Set up a recent event on the temporary SQLite fixture. The real scheduler must claim it once.
 cookie=one;const DB=require('better-sqlite3'),db=new DB(path.join(dataDir,'shiftmaster.sqlite'));const fmt=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
 const now=Date.now(),recentId=Number(db.prepare("INSERT INTO shifts(user_id,starts_at,ends_at,kind,note) VALUES(1,?,?,'day','automation fixture')").run(fmt(new Date(now-3600000)),fmt(new Date(now+3600000))).lastInsertRowid);
 db.prepare('UPDATE o18_rules SET created_at=? WHERE user_id=1').run(now-7200000);db.close();
 const first=await ok('/api/omega18/home'),second=await ok('/api/omega18/home');
 a.equal(first.records.filter(r=>r.shift_id===recentId&&['Test chain','Check'].includes(r.title)).length,2);
 a.equal(second.records.filter(r=>r.shift_id===recentId&&['Test chain','Check'].includes(r.title)).length,2);
 a.equal(second.runs.filter(r=>r.shift_id===recentId).length,1);

});
