'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../public/nexus-build13.js'),'utf8');
const response={current:null,next:{start:'2026-12-27T19:00',end:'2026-12-28T07:00',kind:'night'},previous:null,restOptions:[{from:'2026-12-26T07:00',to:'2026-12-27T19:00',hours:36}],gaps:[{from:'2026-12-26T07:00',to:'2026-12-27T19:00',hours:36,short:false,overlap:false}],recovery:[{date:'2026-12-26',free:true,afterNight:true,work:false},{date:'2026-12-27',free:false,afterNight:false,work:true}],months:[{month:'2026-12',shifts:10,nights:6,hours:120,days:10}],years:[{year:'2026',shifts:10,nights:6,hours:120}],currentMonth:{shifts:10,nights:6},all:10,completed:8,pattern:'Д → Н',workload30:10,readiness:{hours:24,restBefore:36},records:{mostShifts:{month:'2026-12',shifts:10},mostNights:{month:'2026-12',nights:6},longestRest:{hours:36},lifetime:10},locks:[{month:'2026-11'}],team:[]};
test('BEYOND frontend renders all 7 sections with authenticated mock API responses',async()=>{
 const events=new Map(),nodes=new Map([['v6Content',{innerHTML:''}]]);
 const doc={getElementById:id=>nodes.get(id)||null,addEventListener:(type,fn)=>events.set(type,fn),querySelectorAll:()=>[]};
 const apiData={'/api/v6/beyond/preferences':{lastTab:'overview',rotation:true,pinned:['overview','schedule'],split:false,recent:[],timelineMonth:null},'/api/v6/beyond/bookmarks':[],'/api/v6/beyond/undo':null,'/api/v6/beyond/overview':response};
 const ctx={window:{},document:doc,console,Date,JSON,fetch:async(url)=>({ok:true,json:async()=>apiData[url]||{}}),confirm:()=>true,alert:()=>{},setTimeout:()=>{},Event:class{}};vm.createContext(ctx);vm.runInContext(src,ctx,{filename:'nexus-build13.js'});
 await ctx.window.NX13.open();assert.match(nodes.get('v6Content').innerHTML,/Shift Autopilot/);
 for(const [key,expected] of [['rest','Rest Opportunity Finder'],['analytics','Personal Work Rhythm'],['calendar','Time Machine'],['tools','Session Restore'],['personal','Pinned Modules'],['control','Team Presence Wall']]){
  const target={dataset:{nx13:'section',key}},event={target:{closest:()=>target},preventDefault:()=>{}};
  events.get('click')(event);
  await new Promise(resolve=>setImmediate(resolve));await new Promise(resolve=>setImmediate(resolve));
  assert.match(nodes.get('v6Content').innerHTML,new RegExp(expected),key);
 }
});
