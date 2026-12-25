 'use strict';
module.exports=({app,db,auth,fail})=>{
 db.exec(`CREATE TABLE IF NOT EXISTS nx12_layout (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, widgets_json TEXT NOT NULL DEFAULT '[]');
 CREATE TABLE IF NOT EXISTS nx12_notification_state (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, notification_key TEXT NOT NULL, state TEXT NOT NULL CHECK(state IN ('new','read','archived')), PRIMARY KEY(user_id,notification_key));`);
 const widgets=['shift','rest','month','night','quick','calendar','progress','digest'];
 const defaults=['shift','rest','month','quick'];
 const getLayout=db.prepare('SELECT widgets_json FROM nx12_layout WHERE user_id=?');
 const putLayout=db.prepare('INSERT INTO nx12_layout(user_id,widgets_json) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET widgets_json=excluded.widgets_json');
 const readLayout=uid=>{try {const rows=JSON.parse(getLayout.get(uid)?.widgets_json||'null');if(Array.isArray(rows)&&rows.length<=8&&rows.every(x=>x&&widgets.includes(x.id)&&[1,2].includes(x.size))&&new Set(rows.map(x=>x.id)).size===rows.length)return rows;}catch{}return defaults.map(id=>({id,size:1}));};
 app.get('/api/v6/interface12/layout',auth,(req,res)=>{res.set('Cache-Control','no-store');res.json({widgets:readLayout(req.userId)});});
 app.put('/api/v6/interface12/layout',auth,(req,res)=>{const a=req.body?.widgets;if(!Array.isArray(a)||a.length>8||new Set(a.map(x=>x?.id)).size!==a.length||a.some(x=>!x||!widgets.includes(x.id)||![1,2].includes(x.size)))return fail(res,400,'Невалидна подредба.');putLayout.run(req.userId,JSON.stringify(a));res.json({widgets:a});});
 const getStates=db.prepare('SELECT notification_key,state FROM nx12_notification_state WHERE user_id=?');
 function alerts(uid){
  const now=Date.now();const shifts=db.prepare('SELECT id,starts_at,ends_at,kind FROM shifts WHERE user_id=? AND starts_at>? ORDER BY starts_at LIMIT 4').all(uid,new Date(now-86400000).toISOString().slice(0,16));
  const events=db.prepare('SELECT id,kind,details,created_at FROM v6_events WHERE user_id=? ORDER BY id DESC LIMIT 25').all(uid);
  const out=[];
  for(const s of shifts){const dt=Date.parse(s.starts_at);if(dt>=now&&dt<now+7*86400000)out.push({key:'shift:'+s.id+':'+s.starts_at,title:'Предстояща '+(s.kind==='night'?'нощна':'дневна')+' смяна',body:s.starts_at.replace('T',' · ')+' → '+s.ends_at.replace('T',' · '),when:s.starts_at,category:'schedule'});}
  for(const e of events){out.push({key:'event:'+e.id,title:'NEXUS · '+e.kind.replace(/_/g,' '),body:e.details.slice(0,240),when:e.created_at,category:'history'});}
  return out.slice(0,30);
 }
 app.get('/api/v6/interface12/notifications',auth,(req,res)=>{res.set('Cache-Control','no-store');const states=new Map(getStates.all(req.userId).map(x=>[x.notification_key,x.state]));res.json({items:alerts(req.userId).map(x=>({...x,state:states.get(x.key)||'new'}))});});
 app.put('/api/v6/interface12/notifications',auth,(req,res)=>{
  const key=req.body?.key,state=req.body?.state;if(typeof key!=='string'||key.length>170||!['read','archived'].includes(state)||!alerts(req.userId).some(x=>x.key===key))return fail(res,400,'Невалидно известие.');
  db.prepare('INSERT INTO nx12_notification_state(user_id,notification_key,state) VALUES(?,?,?) ON CONFLICT(user_id,notification_key) DO UPDATE SET state=excluded.state').run(req.userId,key,state);res.json({ok:true});
 });
 app.post('/api/v6/interface12/notifications/read-all',auth,(req,res)=>{const all=alerts(req.userId);const t=db.transaction(()=>{const q=db.prepare("INSERT INTO nx12_notification_state(user_id,notification_key,state) VALUES(?,?,'read') ON CONFLICT(user_id,notification_key) DO UPDATE SET state=CASE WHEN state='archived' THEN 'archived' ELSE 'read' END");for(const a of all)q.run(req.userId,a.key);});t();res.json({ok:true,count:all.length});});
};
