'use strict'
module.exports=({app,db,auth,adminId,nxMonthLocked,nxRestConflict,fail})=>{
 const gate=k=>(req,res,next)=>app.locals.allowIQ(req.userId,k)?next():fail(res,403,'Изключен модул')
 const get=(k,url,f)=>app.get('/api/iq/'+url,auth,gate(k),(q,r)=>r.set('Cache-Control','private,no-store').json(f(q)))
 get(409,'sessions',q=>db.prepare('SELECT expires_at,locked,token_hash=? AS current FROM sessions WHERE user_id=? AND expires_at>? ORDER BY current DESC').all(q.sessionHash,q.userId,Date.now()))
 app.post('/api/iq/revoke',auth,gate(409),(q,r)=>r.json({count:db.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>?').run(q.userId,q.sessionHash).changes}))
 app.get('/api/iq/owner',auth,gate(408),(q,r)=>{
  if(q.userId!==adminId)return fail(r,403,'Само за собственика')
  const stats=db.prepare('SELECT (SELECT count(*) FROM users) users,(SELECT count(*) FROM shifts) shifts,(SELECT count(DISTINCT user_id) FROM sessions WHERE expires_at>?) active').get(Date.now())
  r.set('Cache-Control','no-store').json({...stats,uptime:Math.floor(process.uptime()),memory:Math.round(process.memoryUsage().rss/1048576),storage:db.pragma('page_count',{simple:true})*db.pragma('page_size',{simple:true})})
 })
 const insert=db.prepare("INSERT INTO shifts(user_id,starts_at,ends_at,kind,note) VALUES(?,?,?,?,'')")
 const absent=db.prepare('SELECT kind FROM calendar_absences WHERE user_id=? AND date=?')
 const batch=db.transaction((u,rows,preview)=>{
  const result=[]
  for(const {date,kind} of rows){
   const next=new Date(Date.parse(date)+86400000).toISOString().slice(0,10)
   const start=date+(kind==='night'?'T19:00':'T07:00'),end=kind==='night'?next+'T07:00':date+'T19:00'
   for(const y of new Set([date,end.slice(0,10)])){
    if(nxMonthLocked(u,y))throw Error(y+' · заключен месец')
    if(absent.get(u,y))throw Error(y+' · отбелязана почивка или отсъствие')
   }
   if(nxRestConflict(u,start,end))throw Error(date+' · застъпване или почивка под 12 часа')
   insert.run(u,start,end,kind)
   result.push({start,end})
  }
  if(preview)throw Object.assign(Error('preview'),{result})
  return result
 })
 app.post('/api/iq/plan',auth,gate(403),gate('view_schedule'),(q,r)=>{
  const {rows,preview}=q.body||{}
  if(typeof preview!=='boolean'||!Array.isArray(rows)||!rows.length||rows.length>31||rows.some(x=>typeof x?.date!=='string'||!/^20\d\d-\d\d-\d\d$/.test(x.date)||!Number.isFinite(Date.parse(x.date))||new Date(x.date).toISOString().slice(0,10)!==x.date||!['day','night'].includes(x.kind)))return fail(r,400,'Избери от 1 до 31 валидни смени.')
  try{r.json({rows:batch.immediate(q.userId,rows,preview)})}
  catch(e){if(e.result)return r.json({rows:e.result});fail(r,409,e.code?'Провери графика.':e.message)}
 })
}
