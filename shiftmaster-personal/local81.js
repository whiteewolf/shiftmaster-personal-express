'use strict'
const {spawn}=require('node:child_process')
const port=process.env.PORT||3000, sim=process.env.SIMONA_PORT||3001
const run=(file,settings)=>spawn(process.execPath,[file],{env:{...process.env,...settings},stdio:'inherit'})
const a=run('server.js',{PORT:port,SIMONA_URL:'http://localhost:'+sim})
const b=run('simona81/server.js',{PORT:sim,SHIFTOS_URL:'http://localhost:'+port})
function stop(){if(a.exitCode===null)a.kill();if(b.exitCode===null)b.kill()}
for(const child of [a,b])child.once('exit',code=>{if(code)process.exitCode=code;stop()})
process.once('SIGINT',stop);process.once('SIGTERM',stop)
