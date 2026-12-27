/* SHIFTOS GALAXY REBORN — standalone cinematic canvas scene, no network/third-party assets. */
(()=>{'use strict';
 const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const entries=[
 {id:'schedule',name:'CALENDAR',type:'ocean',tint:'#3ac6f8',orbit:1.04,angle:3.58,size:34,speed:.010,moons:[['MONTH','schedule'],['WEEK','schedule'],['DAY','schedule']]},
 {id:'profile',name:'IDENTITY',type:'gas',tint:'#c0a3ff',orbit:1.50,angle:5.25,size:40,speed:.008,moons:[['PROFILE','profile'],['COLLECTION','identity']]},
 {id:'quantum',name:'QUANTUM',type:'plasma',tint:'#db7bff',orbit:1.99,angle:4.65,size:36,speed:.006,moons:[['NOTIFY','quantum'],['LIFE','quantum']]},
 {id:'evolution',name:'EVOLUTION',type:'terran',tint:'#54eac4',orbit:2.39,angle:5.94,size:41,speed:.005,moons:[['EVOLUTION','evolution']]},
 {id:'beyond',name:'BEYOND',type:'ice',tint:'#b3d4ff',orbit:2.74,angle:2.54,size:31,speed:.004,moons:[['BEYOND','beyond']]},
 {id:'live',name:'LIVE CORE',type:'lava',tint:'#ff8669',orbit:1.78,angle:1.25,size:35,speed:.007,moons:[['LIVE','live']]},
 {id:'colleagues',name:'TEAM',type:'desert',tint:'#ffce81',orbit:2.90,angle:.28,size:37,speed:.004,moons:[['TEAM','colleagues']]},
 {id:'identity',name:'COLLECTIONS',type:'gold',tint:'#f8d689',orbit:1.28,angle:2.4,size:30,speed:.009,moons:[['COLLECTIONS','identity']]}
 ];
 function rng(seed){let s=seed|0;return ()=>((s=(s*1664525+1013904223)|0)>>>0)/4294967296}
 const rand=rng(206017),stars=Array.from({length:850},()=>({x:rand(),y:rand(),r:rand()*.95+.16,a:rand()*.65+.12,d:rand()*.6+.15,phase:rand()*TAU}));
 function rgba(hex,alpha){const h=hex.replace('#','');return `rgba(${parseInt(h.slice(0,2),16)},${parseInt(h.slice(2,4),16)},${parseInt(h.slice(4,6),16)},${alpha})`}
 function noise(x,y,z){return Math.sin(x*13.93+y*8.15+z*2.7)*.32+Math.sin(x*28.11-y*7.7+z*8.4)*.21+Math.sin(x*49.7+y*31.2-z*4.4)*.12+Math.sin(x*91.2-y*66.9)*.055}
 function sphereTexture(p){const n=170,can=document.createElement('canvas');can.width=can.height=n;const cx=can.getContext('2d');const im=cx.createImageData(n,n),d=im.data;const palettes={ocean:[[9,41,98],[17,105,168],[52,183,224],[205,240,246]],gas:[[37,24,90],[107,70,169],[183,129,211],[238,206,244]],plasma:[[41,17,93],[95,24,180],[205,56,236],[252,183,255]],terran:[[8,48,55],[26,100,105],[48,183,143],[184,236,191]],ice:[[28,53,85],[77,137,192],[164,205,232],[230,243,250]],lava:[[55,15,29],[129,35,34],[231,84,38],[255,207,96]],desert:[[67,37,44],[139,76,48],[210,138,76],[251,215,146]],gold:[[72,42,19],[152,90,25],[222,172,54],[255,229,155]]}[p.type];
 const rr=n/2-2;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=(x-n/2)/rr,dy=(y-n/2)/rr,r2=dx*dx+dy*dy,i=(y*n+x)*4;if(r2>1){d[i+3]=0;continue}const dz=Math.sqrt(1-r2),lon=Math.atan2(dx,dz),lat=Math.asin(dy),a=noise(lon*2.2,lat*2.1,p.orbit),b=noise(lon*4,lat*5,p.orbit*3),band=Math.sin(lat*18+noise(lon,lat,0)*5);let v=.45+a*.5+b*.32;
 if(p.type==='gas'||p.type==='plasma')v+=band*.20;else if(p.type==='ocean')v+=Math.sin(lon*7+lat*16)*.08;else if(p.type==='lava')v+=Math.pow(Math.max(0,Math.sin(lon*9+lat*13+noise(lon,lat,5)*4)),7)*.45;
 v=clamp(v,0,.999);const step=v*3,index=Math.min(2,Math.floor(step)),f=step-index,p1=palettes[index],p2=palettes[index+1];const light=clamp(.24+Math.max(0,(dx*-.6+dy*-.33+dz*.75))*.88,.12,1),rim=Math.pow(1-dz,3.8)*.22;
 for(let k=0;k<3;k++)d[i+k]=clamp((p1[k]*(1-f)+p2[k]*f)*light+ (k===2?90:35)*rim,0,255);d[i+3]=Math.min(255,255*Math.min(1,(1-r2)*180))}
 cx.putImageData(im,0,0);return can}
 const textures=new Map();function tex(p){if(!textures.has(p.id))textures.set(p.id,sphereTexture(p));return textures.get(p.id)}
 class Galaxy{
 constructor(el,opts){this.el=el;this.opts=opts;this.canvas=el.querySelector('canvas');this.c=this.canvas.getContext('2d',{alpha:false});this.lite=!!opts.lite||matchMedia('(prefers-reduced-motion: reduce)').matches;this.zoom=1;this.pan={x:0,y:0};this.active=null;this.hit=[];this.pointer=new Map();this.last=performance.now();this.lastPaint=0;this.time=0;this.paused=false;this.dragged=false;this.rot=0;this.raf=0;this.disposed=false;this.resize=()=>this.measure();this.measure();this.bound();this.loop(this.last)}
 measure(){const b=this.el.getBoundingClientRect();this.w=Math.max(1,b.width);this.h=Math.max(1,b.height);this.mobile=this.w<620;const dpr=Math.min(devicePixelRatio||1,this.mobile?1.25:2);this.canvas.width=Math.round(this.w*dpr);this.canvas.height=Math.round(this.h*dpr);this.c.setTransform(dpr,0,0,dpr,0,0);this.center={x:this.w/2,y:this.h*.51};this.scale=Math.min(this.w/760,this.h/400,1.65);this.scale=Math.max(this.mobile?.43:.61,this.scale)}
 bound(){this.observer=new ResizeObserver(this.resize);this.observer.observe(this.el);this.io=new IntersectionObserver(x=>{this.paused=!x[0].isIntersecting},{threshold:0});this.io.observe(this.el);
 this.canvas.addEventListener('pointerdown',e=>{this.canvas.setPointerCapture(e.pointerId);this.pointer.set(e.pointerId,{x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY});this.dragged=false;this.prevDist=0;this.start=performance.now()});
 this.canvas.addEventListener('pointermove',e=>{if(!this.pointer.has(e.pointerId))return;const p=this.pointer.get(e.pointerId),dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;if(Math.hypot(p.ox-p.x,p.oy-p.y)>7)this.dragged=true;if(this.pointer.size===1){this.pan.x=clamp(this.pan.x+dx,-this.w*.8,this.w*.8);this.pan.y=clamp(this.pan.y+dy,-this.h*.8,this.h*.8)}else if(this.pointer.size===2){const [a,b]=[...this.pointer.values()];const dist=Math.hypot(a.x-b.x,a.y-b.y);if(this.prevDist)this.zoom=clamp(this.zoom*dist/this.prevDist,.58,2.4);this.prevDist=dist}});
 this.canvas.addEventListener('pointerup',e=>{const p=this.pointer.get(e.pointerId);this.pointer.delete(e.pointerId);this.prevDist=0;if(!p||this.dragged||performance.now()-this.start>850)return;const rect=this.canvas.getBoundingClientRect();this.pick(e.clientX-rect.left,e.clientY-rect.top)});
 this.canvas.addEventListener('pointercancel',e=>{this.pointer.delete(e.pointerId);this.prevDist=0});
 this.canvas.addEventListener('wheel',e=>{e.preventDefault();this.zoom=clamp(this.zoom*(e.deltaY>0?.90:1.1),.58,2.4)},{passive:false});
 this.el.addEventListener('click',e=>{const b=e.target.closest('[data-galaxy]');if(!b)return;const action=b.dataset.galaxy;if(action==='zoom-in')this.zoom=clamp(this.zoom*1.22,.58,2.4);if(action==='zoom-out')this.zoom=clamp(this.zoom/1.22,.58,2.4);if(action==='reset'){this.zoom=1;this.pan={x:0,y:0};this.active=null}if(action==='launch')this.launch(this.active);if(action==='moon')this.launch({id:b.dataset.destination});if(action==='select')this.select(entries.find(x=>x.id===b.dataset.destination))})}
 launch(p){if(!p)return;this.el.classList.add('galaxy-warp');setTimeout(()=>{if(!this.disposed)this.opts.onNavigate(p.id)},380)}
 select(p){if(!p)return;this.active=p;const detail=this.el.querySelector('.galaxy-target');detail.hidden=false;detail.querySelector('.galaxy-target-title').textContent=p.name;detail.querySelector('.galaxy-target-description').textContent='PLANETARY SYSTEM · '+p.moons.length+' SUB-ORBIT'+(p.moons.length>1?'S':'');detail.querySelector('.galaxy-moons').innerHTML=p.moons.map(([label,id])=>`<button type="button" data-galaxy="moon" data-destination="${id}">◌ ${label}</button>`).join('');this.el.querySelector('.galaxy-launch').textContent='ENTER '+p.name+' ↗'}
 pick(x,y){const found=this.hit.slice().reverse().find(p=>Math.hypot(p.x-x,p.y-y)<Math.max(23,p.r+9));if(found){if(found.item.moon)this.launch(found.item);else if(this.active?.id===found.item.id)this.launch(found.item);else this.select(found.item)}else if(Math.hypot(x-this.coreX,y-this.coreY)<this.coreR){this.opts.onNavigate('overview')}else{this.active=null;this.el.querySelector('.galaxy-target').hidden=true}}
 loop(t){if(this.disposed)return;if(!document.contains(this.el)){this.destroy();return}const dt=Math.min(.05,(t-this.last)/1000);this.last=t;if(!this.paused&&!document.hidden){if(!this.lite&&this.pointer.size===0)this.time+=dt;const budget=this.lite?100:this.mobile?40:16;if(t-this.lastPaint>=budget||!this.lastPaint){this.lastPaint=t;this.paint()}}this.raf=requestAnimationFrame(tt=>this.loop(tt))}
 ellipse(cx,cy,rx,ry,angle=0){const c=this.c;c.save();c.translate(cx,cy);c.rotate(angle);c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.stroke();c.restore()}
 glow(x,y,r,color,a=1){const c=this.c,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(color,.56*a));g.addColorStop(.28,rgba(color,.16*a));g.addColorStop(1,rgba(color,0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 paint(){const c=this.c,w=this.w,h=this.h,tm=this.time;c.setTransform(this.canvas.width/w,0,0,this.canvas.height/h,0,0);
 const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#030612');bg.addColorStop(.4,'#080c24');bg.addColorStop(.8,'#0a0c1b');bg.addColorStop(1,'#02040b');c.fillStyle=bg;c.fillRect(0,0,w,h);
 // Painted deep-space dust lanes and off-axis galaxies.
 this.glow(w*.32,h*.27,w*.58,'#6732b2',.60);this.glow(w*.71,h*.66,w*.53,'#0a7dba',.47);this.glow(w*.5,h*.45,w*.35,'#c044bc',.19);
 const ox=this.pan.x*.10,oy=this.pan.y*.08;
 for(const s of (this.mobile?stars.slice(0,480):stars)){const x=(s.x*w+ox*s.d+w)%w,y=(s.y*h+oy*s.d+h)%h;let alpha=s.a*(this.lite?1:.87+.13*Math.sin(tm*.6+s.phase));c.fillStyle=`rgba(204,223,255,${alpha})`;c.beginPath();c.arc(x,y,s.r*s.d,0,TAU);c.fill();if(s.r>.91&&s.a>.55){c.globalAlpha=.32;c.fillRect(x-2,y,4,.65);c.fillRect(x,y-2,.65,4);c.globalAlpha=1}}
 const base=this.scale*this.zoom, cx=this.center.x+this.pan.x,cy=this.center.y+this.pan.y;
 this.coreX=cx;this.coreY=cy;this.coreR=clamp(54*base,31,96);
 c.save();c.translate(cx,cy);c.scale(base,base);
 // True spiral star cloud: two winding Milky Way-like arms projected into the orbital plane.
 for(let arm=0;arm<3;arm++){for(let j=0,steps=this.mobile?160:320;j<steps;j++){const v=j/steps,R=45+v*360,ang=v*TAU*1.3+arm*TAU/3+tm*.009;const spread=Math.sin(j*23+arm)*17*v,px=Math.cos(ang)*(R+spread),py=Math.sin(ang)*(R+spread)*.49;const z=Math.max(0,1-v);c.fillStyle=`rgba(${arm===1?'133,201,255':'220,139,255'},${(.025+.15*z)*(1-v*.38)})`;c.beginPath();c.arc(px,py,1+2.7*(1-v),0,TAU);c.fill()}}
 // Orbit tracks, deliberately wide and subtle; planet positions derive from them.
 for(const p of entries){const rx=88*p.orbit,ry=rx*(this.w<620?.90:.63);c.strokeStyle=rgba(p.tint,.09);c.lineWidth=.85;c.beginPath();c.ellipse(0,0,rx,ry,-.24,0,TAU);c.stroke()}
 c.restore();
 this.glow(cx,cy,160*base,'#a962ff',.85);this.glow(cx,cy,74*base,'#ffc6e0',.55);
 // Accretion rings behind the luminous galactic core.
 c.strokeStyle='rgba(151,168,255,.21)';c.lineWidth=Math.max(.65,base);this.ellipse(cx,cy,81*base,27*base,-.32);c.strokeStyle='rgba(255,176,242,.23)';this.ellipse(cx,cy,106*base,18*base,.29);
 const cr=this.coreR,core=c.createRadialGradient(cx-cr*.3,cy-cr*.34,1,cx,cy,cr);core.addColorStop(0,'#fff7ff');core.addColorStop(.17,'#e2cbff');core.addColorStop(.36,'#b67ce9');core.addColorStop(.75,'#53339f');core.addColorStop(1,'#291d53');c.fillStyle=core;c.beginPath();c.arc(cx,cy,cr,0,TAU);c.fill();c.strokeStyle='rgba(237,221,255,.77)';c.lineWidth=1.2;c.stroke();c.font=`700 ${clamp(13*base,10,19)}px system-ui`;c.textAlign='center';c.fillStyle='#fff';c.shadowColor='#d6abff';c.shadowBlur=15;c.fillText('SHIFTOS',cx,cy+4);c.shadowBlur=0;c.font=`${clamp(8*base,7,10)}px system-ui`;c.fillStyle='#ddd0ff';c.fillText('GALACTIC CORE',cx,cy+19*base);
 // Orbiting planet sprites: no tile / card shape; continuous motion with 3D sphere lighting.
 this.hit=[];const sorted=entries.map(p=>{const angle=p.angle+(this.lite?0:tm*p.speed);const a=angle-.24,rr=88*p.orbit*base;const px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr*(this.w<620?.90:.63);return {p,x:px,y:py,depth:Math.sin(a)}}).sort((a,b)=>a.depth-b.depth);
 for(const item of sorted){const p=item.p,x=item.x,y=item.y,depth=item.depth;const r=clamp(p.size*base*(.85+.22*(depth+1)),16,67);this.glow(x,y,r*2.8,p.tint,.45);const t=tex(p);c.save();c.globalAlpha=depth<-.6?.84:1;c.shadowColor=p.tint;c.shadowBlur=17*base;c.drawImage(t,x-r,y-r,r*2,r*2);c.shadowBlur=0;c.strokeStyle=rgba(p.tint,.6);c.lineWidth=.75;c.beginPath();c.arc(x,y,r-.7,0,TAU);c.stroke();
 if(p.type==='gas'||p.type==='gold'){c.save();c.translate(x,y);c.rotate(-.27);c.strokeStyle=rgba(p.tint,.57);c.lineWidth=r*.11;c.beginPath();c.ellipse(0,0,r*1.53,r*.35,0,0,TAU);c.stroke();c.strokeStyle='rgba(255,255,255,.30)';c.lineWidth=.9;c.stroke();c.restore()}
 if(this.active?.id===p.id){c.strokeStyle=rgba(p.tint,.85);c.lineWidth=1.6;c.setLineDash([3,5]);c.beginPath();c.arc(x,y,r+11,0,TAU);c.stroke();c.setLineDash([])}
 c.restore();this.hit.push({x,y,r,item:p});
 if(this.active?.id===p.id){for(let j=0;j<p.moons.length;j++){const ma=tm*.12+j*TAU/p.moons.length+2,md=r+25*base,mx=x+Math.cos(ma)*md,my=y+Math.sin(ma)*md*.7,mr=clamp(r*.20,5,11);c.strokeStyle=rgba(p.tint,.24);c.beginPath();c.ellipse(x,y,md,md*.7,0,0,TAU);c.stroke();this.glow(mx,my,mr*3,'#c7c3ff',.28);const mg=c.createRadialGradient(mx-mr*.3,my-mr*.4,1,mx,my,mr);mg.addColorStop(0,'#ffffff');mg.addColorStop(.4,'#afb7da');mg.addColorStop(1,'#455178');c.fillStyle=mg;c.beginPath();c.arc(mx,my,mr,0,TAU);c.fill();this.hit.push({x:mx,y:my,r:mr,item:{id:p.moons[j][1],moon:true}})}}
 const labelY=y+r+clamp(14*base,12,17);c.font=`700 ${clamp(10*base,9,13)}px system-ui`;c.textAlign='center';c.fillStyle='#f0f3ff';c.shadowColor='#000';c.shadowBlur=9;c.fillText(p.name,x,labelY);c.shadowBlur=0;
 }
 // Galaxies are spatial: distant dust glows on top of projected scene.
 const edge=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.15,w/2,h/2,Math.max(w,h)*.79);edge.addColorStop(0,'rgba(0,0,0,0)');edge.addColorStop(1,'rgba(0,0,9,.76)');c.fillStyle=edge;c.fillRect(0,0,w,h)
 }
 destroy(){this.disposed=true;cancelAnimationFrame(this.raf);this.observer?.disconnect();this.io?.disconnect()}
 }
 let current=null;window.SHIFTOSGalaxy={mount(el,opts){if(current)current.destroy();if(!el)return;current=new Galaxy(el,opts);return current},dispose(){if(current){current.destroy();current=null}}};
})();
