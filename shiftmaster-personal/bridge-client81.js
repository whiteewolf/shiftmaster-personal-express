// Express adapter for a separate site using server-side express-session storage.
// Mount before a SPA fallback. Pass an explicit local account lookup by issuer and ID.
const crypto=require('node:crypto')
module.exports=function mount(app,{issuer,client,signIn}){
 const base=new URL(issuer).origin
 if(!['aura','garage','ilieff'].includes(client)||typeof signIn!=='function')throw Error('Missing client / signIn')
 const send=async payload=>{
  const r=await fetch(base+'/api/bridge81',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(6000)})
  if(!r.ok)throw Error('Access denied')
  return r.json()
 }
 const rnd=()=>crypto.randomBytes(32).toString('base64url')
 app.get('/login/shiftos',(req,res)=>{
  const state=rnd(),verifier=rnd(),challenge=crypto.createHash('sha256').update(verifier).digest('base64url')
  req.session.shiftosPending={state,verifier,expires:Date.now()+600000}
  res.redirect(base+'/?'+new URLSearchParams({open:'ae681',state,client,challenge}))
 })
 app.get('/callback',async(req,res)=>{
  res.set({'Referrer-Policy':'no-referrer','Cache-Control':'no-store'})
  const x=req.session.shiftosPending;delete req.session.shiftosPending
  if(!x||x.expires<Date.now()||x.state!==req.query.state||typeof req.query.code!=='string')return res.sendStatus(403)
  try{
   const {token}=await send({code:req.query.code,verifier:x.verifier})
   const {user}=await send({token})
   await signIn(req,{issuer:base,subject:String(user.id),username:user.username})
   req.session.shiftosToken=token;res.redirect('/')
  }catch{res.sendStatus(403)}
 })
 return {read:req=>send({token:req.session.shiftosToken}),disconnect:async req=>{const token=req.session.shiftosToken;delete req.session.shiftosToken;await send({token,logout:true})}}
}
