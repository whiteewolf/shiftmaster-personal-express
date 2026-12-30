'use strict'
window.World75=(()=>{
const tau=2*Math.PI,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),{sin,cos,sqrt}=Math
function seed(v){return ()=>((v=Math.imul(v,1664525)+1013904223>>>0)/4294967296)}
function interact(c,drag,tap,zoom){
 let last,travel=0,dist=0;const points=new Map()
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);points.set(e.pointerId,e);last=e;travel=points.size>1?12:0}
 c.onpointermove=e=>{if(!points.has(e.pointerId))return
 points.set(e.pointerId,e)
 if(points.size===2){const [a,b]=points.values(),d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(dist&&d>0)zoom(d/dist);dist=d}
 else if(last){const x=e.clientX-last.clientX,y=e.clientY-last.clientY;travel+=Math.abs(x)+Math.abs(y);drag(x,y)}
 last=e}
 c.onpointerup=e=>{points.delete(e.pointerId);if(travel<9)tap(e.offsetX,e.offsetY);dist=0;last=null}
 c.onpointercancel=e=>{points.clear();last=null;dist=0}
 c.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?.89:1.12)}
}
function glow(g,x,y,r,color,a=1){
 const f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,color);f.addColorStop(1,color.slice(0,7)+'00');g.globalAlpha=a;g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r);g.globalAlpha=1
}
function dot(g,x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
function planet(g,x,y,r,color,ring){
 glow(g,x,y,r*1.4,color,.28)
 const f=g.createRadialGradient(x-r*.42,y-r*.38,0,x,y,r)
 f.addColorStop(0,'#fff6dc');f.addColorStop(.4,color);f.addColorStop(1,'#060820');dot(g,x,y,r,f)
 if(ring){g.strokeStyle=color;g.lineWidth=r*.16;g.beginPath();g.ellipse(x,y,r*1.75,r*.4,-.38,0,tau);g.stroke()}
}
function stars(el,rows,n,show,final=false){
 const c=document.createElement('canvas'),g=c.getContext('2d'),readout=el.nextElementSibling?.id==='snReadout'?el.nextElementSibling:null
 el.replaceChildren(c)
 const rnd=seed(473),screen=document.createElement('canvas'),field=screen.getContext('2d'),start=performance.now(),solar=n===313||n===423
 let w,h,unit,zoom=1,angle=0,tilt=.55,limit=n===385?0:rows.length,play=n===385,spin=true,hits=[],id,last=-1,dead=false
 const dust=Array.from({length:4200},(_,i)=>{
 const r=.07+rnd()**1.25,a=i%4*tau/4+r*5.2+(rnd()-.5)*.8
 return [r*cos(a),r*sin(a),(rnd()-.5)*.14,rnd()*.98,rnd()>.72?'#f5cbff':'#83d6ff']
 })
 const nodes=rows.map((s,i)=>{
 const r=.17+.8*sqrt((i+1)/rows.length),a=(+s.starts_at.slice(5,7)%4)*tau/4+r*5.2+(rnd()-.5)*.68
 return [r*cos(a),r*sin(a),(rnd()-.5)*.18,final&&i===rows.length-1?'#ffcd56':s.red?'#ff5c75':s.kind==='night'?'#9b93ff':s.kind==='day'?'#ffce87':'#65fadb']
 })
 const months=Array.from(new Set(rows.map(s=>s.starts_at.slice(0,7)))).map(k=>{const a=rows.filter(s=>s.starts_at.startsWith(k));return [k,a.length,a.reduce((z,s)=>z+(Date.parse(s.ends_at)-Date.parse(s.starts_at))/36e5,0)]})
 const sun=['Меркурий','Венера','Земя','Марс','Юпитер','Сатурн','Уран','Нептун'],colors=['#aa9583','#e8a56a','#40b6ef','#ed7157','#df9e70','#e9d39c','#7aeee7','#647af3']
 const earth=new Image(),texture=document.createElement('canvas'),globe=document.createElement('canvas'),G=globe.getContext('2d');let pixels,coords
 if(n===374){earth.onload=()=>{
 texture.width=1024;texture.height=512;const b=texture.getContext('2d');b.drawImage(earth,0,0,1024,512);pixels=b.getImageData(0,0,1024,512).data
 globe.width=globe.height=320;coords=[]
 for(let a=0;a<320;a++)for(let b=0;b<320;b++){const x=b/160-1,y=a/160-1,z=sqrt(1-x*x-y*y)
 if(isFinite(z))coords.push([(a*320+b)*4,Math.atan2(x,z)/tau,Math.floor((Math.asin(y)/Math.PI+.5)*511)*1024,z,y])}
 };earth.src='/earth75.jpg'}
 function globeFrame(t){
 const r=unit*.75*zoom
 glow(g,0,0,r*1.22,'#1cc7ff',.85)
 if(!pixels)return planet(g,0,0,r,'#4084ef')
 const img=G.createImageData(320,320),d=img.data,utc=Date.now()/86400000,season=.41*sin((utc-79)/365.2422*tau)
 for(const [i,l,m,z,y] of coords){const u=l+angle/tau+tilt*.18,v=(m+((u*1024+1536)&1023))*4,k=cos(tau*(u+utc-.5))*sqrt(1-y*y)-y*season,f=.12+.88*clamp(k*5+.5,0,1),rim=(1-z)**3
 for(let j=0;j<3;j++)d[i+j]=pixels[v+j]*f+rim*[50,138,248][j]+(pixels[v+1]>140&&v%181===0&&f<.3?[225,169,72][j]:0)
 d[i+3]=255}
 G.putImageData(img,0,0);g.drawImage(globe,-r,-r,r*2,r*2)
 }
 function resize(){
 w=el.clientWidth||300;h=el.clientHeight||350;unit=Math.min(w,h)*.47
 const d=Math.min(2,devicePixelRatio);c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)
 screen.width=w*d;screen.height=h*d;field.setTransform(d,0,0,d,0,0)
 const r=seed(92);field.fillStyle='#020512';field.fillRect(0,0,w,h)
 for(let i=0;i<32;i++)glow(field,r()*w,r()*h,unit*(.25+r()),['#113ebb','#8229ae','#167693'][i%3],.09)
 for(let i=0;i<1500;i++)dot(field,r()*w,r()*h,.16+r()**6*.84,'#deecff'+(36+Math.floor(r()*165)).toString(16))
 }
 const observer=new ResizeObserver(resize);observer.observe(el);resize()
 function frame(time){
 if(dead||!el.isConnected)return
 id=requestAnimationFrame(frame)
 if(document.hidden||time-last<(n===374?80:33))return
 const dt=clamp((time-last)/1000,0,.09);last=time
 if(spin)angle+=dt*.065
 if(play&&limit<rows.length){limit=Math.min(rows.length,limit+dt*Math.max(1,rows.length/17));const r=document.getElementById('snRange');if(r&&!final)r.value=limit}
 const t=Math.max(0,time-start)/1000,R=unit*zoom
 g.drawImage(screen,0,0,w,h);g.save();g.translate(w/2,h/2);hits=[]
 if(n===374){globeFrame(t);if(readout)readout.textContent='Земя  /  '+new Date().toISOString().slice(11,19)+' UTC'}
 else if(solar){
 const count=n===313?8:months.length
 glow(g,0,0,R*.38,'#ff9944');dot(g,0,0,R*.062,'#fff5b2')
 for(let i=0;i<count;i++){
 const r=R*(.17+.77*(i+1)/count),a=2.4*i+angle*7/(i+1),x=cos(a)*r,y=sin(a)*r*tilt
 g.strokeStyle='#89b6ff44';g.lineWidth=.8;g.beginPath();g.ellipse(0,0,r,r*tilt,0,0,tau);g.stroke()
 const scale=n===313?[.022,.032,.037,.028,.075,.061,.044,.04][i]:.018+Math.min(.045,months[i][2]/5000)
 planet(g,x,y,Math.max(3,scale*R),colors[i%8],i===5)
 hits.push([x,y,n===313?sun[i]:months[i][0]+' · '+months[i][1]+' смени · '+Math.round(months[i][2])+' ч'])
 }
 if(readout)readout.textContent=count+' планети'
 }else{
 const X=cos(angle),Y=sin(angle),Z=sqrt(1-tilt*tilt),project=([x,y,z])=>{const a=x*Y+y*X,d=1/(1-(a*Z+z*tilt)*.23);return [(x*X-y*Y)*d*R,(a*tilt-z*Z)*d*R,d]}
 g.rotate(-.27)
 g.globalCompositeOperation='lighter'
 glow(g,0,0,R*.77,'#573fb2',.47)
 g.save();g.scale(1,tilt);glow(g,0,0,R*.58,n===372?'#ff8844':'#8578ff',.48);g.restore()
 for(const a of dust){const [x,y,d]=project(a);g.globalAlpha=.16+a[3]*.5;g.fillStyle=a[4];g.fillRect(x,y,d*a[3]*1.3,d*a[3]*1.3)}
 g.globalAlpha=1
 if(n===312||n===424){const v=(t%5)/5;glow(g,0,0,R*(.25+v),'#ff823e',1-v);g.strokeStyle='rgba(255,215,164,'+(1-v)+')';g.lineWidth=2;g.beginPath();g.arc(0,0,R*v,0,tau);g.stroke()}
 const core=R*(n===372?.33:.084)
 glow(g,0,0,core*2,'#ff8e52');g.globalCompositeOperation='source-over';dot(g,0,0,core,'#ffeac4');dot(g,0,0,core*.91,'#02020a')
 g.globalCompositeOperation='lighter'
 for(let i=0;i<11;i++){g.lineWidth=1;g.strokeStyle=i===4?'#ffe2ac':'#ffa96366';g.beginPath();g.ellipse(0,0,core*(1.34+i*.19),core*(.14+i*.018),0,0,tau);g.stroke()}
 let prev
 for(let i=0;i<Math.floor(limit);i++){
 const [x,y,d]=project(nodes[i]),color=nodes[i][3],r=final&&i===rows.length-1?7:d*(1.4+sin(i+t*2)*.4)
 if(prev&&prev[2]===rows[i].starts_at.slice(0,7)&&Math.hypot(x-prev[0],y-prev[1])<R*.55){g.strokeStyle='#94c9ff55';g.beginPath();g.moveTo(x,y);g.lineTo(prev[0],prev[1]);g.stroke()}
 prev=[x,y,rows[i].starts_at.slice(0,7)]
 glow(g,x,y,r*5,color,.54);dot(g,x,y,r,color)
 hits.push([x*cos(.27)+y*sin(.27),-x*sin(.27)+y*cos(.27),rows[i]])
 }
 if(readout)readout.textContent='✦ '+Math.floor(limit)+' / '+rows.length+'   '+(rows[Math.floor(limit)-1]?.starts_at.slice(0,10)||'')
 }
 g.restore()
 }
 const scale=a=>zoom=clamp(zoom*a,.45,6)
 interact(c,(x,y)=>{angle+=x*.011;tilt=clamp(tilt+y*.005,.16,.99);spin=false},(x,y)=>{
 const dist=a=>Math.hypot(x-w/2-a[0],y-h/2-a[1]),a=hits.sort((a,b)=>dist(a)-dist(b))[0];if(a&&dist(a)<26)show(a[2])
 },scale)
 id=requestAnimationFrame(frame)
 return {limit(v){limit=v;play=false},command(k){if(k==='play'){spin=!spin;if(!solar&&n!==374){if(limit>=rows.length){limit=0;play=true}else play=!play}}else scale(k==='plus'?1.25:.8)},destroy(){dead=true;cancelAnimationFrame(id);observer.disconnect()}}
}
let engine
function load3d(){return engine??=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='/three.min.js';s.onload=()=>resolve(window.THREE);s.onerror=reject;document.head.appendChild(s)})}
function station(el,items,n,select,names,wx){
 const canvas=document.createElement('canvas'),info=el.nextElementSibling
 el.replaceChildren(canvas)
 let map=[399,451,448].includes(n),walk=n===446,az=walk?0:.58,alt=.71,r=el.clientWidth<el.clientHeight?48:35,x=0,z=13,stop=false,frame,scene,renderer,cam,T,group,sky,wet,cloud,hemi,last=-1,loading=false
 const colors={ok:'#5af5d5',issue:'#ff5262',idle:'#929eb1',clean:'#ffca69'}
 const night=+new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Sofia',hour:'2-digit'}).format(new Date())<7||+new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Sofia',hour:'2-digit'}).format(new Date())>=19
 function plan(){
 const g=canvas.getContext('2d'),size=900,delta=20
 canvas.width=canvas.height=size;canvas.style.objectFit='contain'
 g.fillStyle='#061223';g.fillRect(0,0,size,size);g.strokeStyle='#213655'
 for(let i=10;i<900;i+=20){g.beginPath();g.moveTo(i,0);g.lineTo(i,900);g.moveTo(0,i);g.lineTo(900,i);g.stroke()}
 g.font='bold 24px sans-serif';g.textAlign='center'
 items.forEach((v,i)=>{const a=450+v.x*delta,b=450+v.z*delta;g.fillStyle=colors[v.status];g.beginPath();g.roundRect(a-31,b-35,62,70,12);g.fill();g.fillStyle='#032028';g.fillText(i+1,a,b+8);g.fillStyle='#cbecff';g.font='17px sans-serif';g.fillText(names[v.type],a,b+56);g.font='bold 24px sans-serif'})
 info.textContent='План · '+items.length+' елемента'
 canvas.onclick=e=>{const s=Math.min(canvas.clientWidth,canvas.clientHeight),i=items.findIndex(v=>Math.hypot((e.offsetX-canvas.clientWidth/2)*900/s-v.x*delta,(e.offsetY-canvas.clientHeight/2)*900/s-v.z*delta)<45);if(i>=0)select(i)}
 }
 function weather(a){
 wx=a;if(!hemi)return
 const snow=wx?.weather_code>=71&&wx.weather_code<=77,raining=wx?.weather_code>=50
 cloud.visible=!!raining;cloud.material.size=snow?.085:.038
 wet.roughness=raining?.21:.73
 sky.material.color.set(night?0x101833:0x9fcee1);hemi.intensity=night?1.12:2.55
 scene.fog=new T.FogExp2(night?0x141b33:0xaacdde,[45,48].includes(wx?.weather_code)?.055:.009)
 info.textContent=(walk?'Разходка':'Орбита')+' · '+(night?'Нощ':'Ден')+(wx?' · '+wx.temperature_2m+' °C':'')
 }
 async function start(){
 if(map)return plan()
 if(loading||renderer)return
 loading=true
 try{
 T=await load3d();if(stop||map)return
 const surface=document.createElement('canvas')
 renderer=new T.WebGLRenderer({canvas:surface,antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(1.65,devicePixelRatio))
 el.replaceChildren(surface);scene=new T.Scene();cam=new T.PerspectiveCamera(51,1,.08,220)
 group=new T.Group();scene.add(group)
 hemi=new T.HemisphereLight(0xdbf3ff,0x6974ac,1.9);scene.add(hemi)
 const sun=new T.DirectionalLight(0xffedc4,night?.7:2.8);sun.position.set(13,25,8);scene.add(sun)
 const cube=new T.BoxGeometry(1,1,1)
 function block(parent,x,y,z,w,h,d,color,lit=false,geometry=cube){
 const b=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.65,metalness:.14,emissive:lit?color:0,emissiveIntensity:lit?.84:0}))
 b.position.set(x,y,z);b.scale.set(w,h,d);parent.add(b);return b
 }
 sky=new T.Mesh(new T.SphereGeometry(130,24,16),new T.MeshBasicMaterial({side:T.BackSide}));scene.add(sky)
 wet=block(scene,0,-.12,0,180,.2,180,0x202c40).material
 block(scene,0,-.03,0,40,.08,40,0x354151)
 for(let i=-16;i<=16;i+=4){block(scene,i,.025,0,.065,.016,17,0xb0bec7);block(scene,i,.03,14,2,.02,.14,0xffdb86)}
 const tint=0x38d6c1
 items.forEach((v,i)=>{
 const b=new T.Group();b.position.set(v.x,0,v.z);group.add(b)
 const col=colors[v.status]
 if(v.type==='pump'){
 block(b,0,.1,0,1.82,.21,3.8,0xbac7ce);block(b,0,.75,0,1.16,1.2,.72,0x136b77)
 block(b,0,1.8,0,1.37,1.16,.83,0xe3eaeb);block(b,0,2.44,0,1.51,.19,.95,col,true)
 for(const j of [-1,1]){
 block(b,0,1.83,.421*j,.85,.57,.035,0x0a2034);block(b,0,1.93,.45*j,.55,.13,.04,0x69e4fa,true)
 const hose=new T.CatmullRomCurve3([new T.Vector3(.63*j,2.1,0),new T.Vector3(.96*j,1.4,0),new T.Vector3(.84*j,.51,.25),new T.Vector3(.57*j,1.41,.4)])
 block(b,0,0,0,1,1,1,0x101525,false,new T.TubeGeometry(hose,20,.05,6))
 }
 const canvas=document.createElement('canvas');canvas.width=canvas.height=96;const c=canvas.getContext('2d');c.fillStyle=col;c.beginPath();c.arc(48,48,42,0,tau);c.fill();c.fillStyle='#092133';c.font='bold 51px sans-serif';c.textAlign='center';c.fillText(i+1,48,65)
 const tag=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(canvas)}));tag.scale.set(1.48,1.48,1);tag.position.y=3.4;b.add(tag)
 }else if(v.type==='shop'||v.type==='wash'){
 const w=v.type==='shop'?13:5
 block(b,0,1.8,0,w,3.6,5,0xaabaca);block(b,0,1.64,2.52,w-.5,2.77,.1,0x12334b)
 for(let j=1;j<w;j+=2)block(b,j-w/2,1.64,2.6,.12,2.8,.15,0x668294)
 block(b,0,3.8,0,w+.65,.6,5.7,0x102e43);block(b,0,3.9,2.87,w+.7,.15,.06,col,true)
 }else if(v.type==='roof'){
 block(b,0,5.5,0,21,.58,13,0x182940);block(b,0,5.5,6.51,21,.2,.04,tint,true)
 for(const x of [-9,9])for(const z of [-5,5])block(b,x,2.65,z,.4,5.3,.4,0xaabbbe)
 }else if(v.type==='tree'){block(b,0,1,0,.28,2,.28,0x5d4435);block(b,0,2.3,0,1,1,1,0x257254,false,new T.ConeGeometry(1.3,3.8,8))}
 else if(v.type==='tank')block(b,0,1.4,0,1,1,1,0x9dacc1,false,new T.CylinderGeometry(1.45,1.45,2.8,24))
 else{block(b,0,1,0,.98,2,1,v.type==='air'?0x2995c8:0xe9a64c);block(b,0,2.1,0,1,.2,1,col,true)}
 b.traverse(o=>o.userData.i=i)
 })
 for(const x of [-11,0,11]){const light=new T.PointLight(0x82ffe2,night?89:16,15);light.position.set(x,5,0);scene.add(light)}
 const coords=Float32Array.from({length:4500},(_,i)=>i%3===1?Math.random()*18:Math.random()*44-22)
 cloud=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(coords,3)),new T.PointsMaterial({color:0xc9f0ff,size:.045}));scene.add(cloud)
 weather(wx)
 interact(surface,(a,b)=>{az+=a*.009;alt=clamp(alt+b*.008,.12,1.56)},(a,b)=>{
 const ray=new T.Raycaster();ray.setFromCamera({x:a/surface.clientWidth*2-1,y:1-b/surface.clientHeight*2},cam)
 const obj=ray.intersectObjects(group.children,true)[0]?.object
 if(obj){select(obj.userData.i);info.textContent=names[items[obj.userData.i].type]+' '+(obj.userData.i+1)+' · '+items[obj.userData.i].note}
 },f=>r=clamp(r/f,5,68))
 let width,height,previous=''
 function draw(t){
 if(stop||!el.isConnected)return
 frame=requestAnimationFrame(draw);if(document.hidden||t-last<38)return;last=t
 if(width!==el.clientWidth||height!==el.clientHeight){width=el.clientWidth;height=el.clientHeight;renderer.setSize(width,height,false);cam.aspect=width/height;cam.updateProjectionMatrix()}
 if(walk){cam.position.set(x,1.72,z);cam.lookAt(x-sin(az),1.72+.65-alt,z-cos(az))}
 else{cam.position.set(r*cos(alt)*sin(az),r*sin(alt),r*cos(alt)*cos(az));cam.lookAt(0,0,0)}
 const params=[width,height,az,alt,r,x,z,walk,wx?.ts].join();if(!cloud.visible&&params===previous)return;previous=params
 if(cloud.visible){for(let i=1;i<coords.length;i+=3)coords[i]=(coords[i]+17.84)%18;cloud.geometry.attributes.position.needsUpdate=true}
 renderer.render(scene,cam)
 }
 draw(100)
 }catch(e){console.error(String(e),e.stack);if(!stop){map=true;el.replaceChildren(canvas);plan();info.textContent='WebGL недостъпен · план на обекта'}}
 finally{loading=false}
 }
 start()
 return {weather,camera:()=>[az,alt,r,x,z,walk],command(k,a){
 if(map){map=false;start()}
 if(k==='recall'&&a?.length===6)[az,alt,r,x,z,walk]=a
 if(k==='over'){walk=false;alt=1.56;az=0;r=51}
 if(k==='cam'){walk=false;alt=.72;az=.55;r=35}
 if(k==='walk'){walk=true;alt=.65;az=0}
 if(k==='left'||k==='right')az+=k==='left'?-.34:.34
 if(k==='forward'||k==='back'){const d=k==='forward'?1:-1;if(walk){x=clamp(x-d*sin(az),-22,22);z=clamp(z-d*cos(az),-22,22)}else r=clamp(r-3*d,5,68)}
 weather(wx)
 },destroy(){stop=true;cancelAnimationFrame(frame);scene?.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});renderer?.dispose();renderer?.forceContextLoss()}}
}
return {stars,station}
})()
