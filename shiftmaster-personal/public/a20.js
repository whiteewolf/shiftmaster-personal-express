'use strict'
window.A20=(()=>{
let api,nav,me,E,M,R,box,line,grid,paper,F,el,d,state,history,archive,month,page='money',focus,adm,all,model,queue=[],opt={},timer,nowShift,year
const $=id=>document.getElementById('a20'+id),v=id=>$(id)?.value||'',n=id=>Math.max(0,+v(id)||0),on=k=>!F.off.includes(String(k))
const btn=(a,t,x='')=>'<button type="button" data-absolute="'+a+'" data-arg="'+E(x)+'">'+E(t)+'</button>',field=(id,t,val='',type='number')=>'<label>'+E(t)+'<input id="a20'+id+'" type="'+type+'" value="'+E(val)+'" '+(type==='number'?'min="0" step="any"':'')+'></label>',select=(id,ls)=>'<select id="a20'+id+'">'+ls.map(([k,t])=>'<option value="'+E(k)+'">'+E(t)+'</option>').join('')+'</select>',card=(k,b)=>on(k)?'<div id="a20m'+k+'">'+box(k+' · '+F.modules[k],b)+'</div>':''
const groups={money:['Заплата',316,317,318,322,323,324,350,375],night:['Нощна',325,326,327,328,329,330,331,333,334],plan:['Асистент',345,348,349,351,352,354],look:['Телефон',339,341,342,343,365,366,367],story:['Моята година',368,372,373,374],admin:['Admin Center',355,356,357,358,359,360,361,362,363,364]}
const save=(k,value)=>api('/absolute20',{k,value,month}),admin=(op,data={})=>api('/absolute20/admin',{op,...data})
const date=t=>new Date(t).toLocaleDateString('sv-SE',{timeZone:'Europe/Sofia'}),stamp=t=>new Date(t).toLocaleString('bg-BG'),hrs=s=>(Date.parse(s.ends_at)-Date.parse(s.starts_at))/36e5
const pref=k=>on(k)&&!!opt[k],switcher=k=>btn('toggle',pref(k)?'Изключи':'Включи',k),key=()=> 'absolute20:'+me.username
const notice=t=>{if($('msg'))$('msg').textContent=t}
const night=()=>nowShift?.kind==='night'&&Date.parse(nowShift.ends_at)>Date.now()
function clock(){
 const t=new Date(),h=t.getHours()+t.getMinutes()/60,active=nowShift&&Date.parse(nowShift.ends_at)>Date.now(),left=active?Math.ceil((Date.parse(nowShift.ends_at)-t)/60000):0
 const cl=document.body.classList
 cl.toggle('oled20',pref(339));cl.toggle('quiet20',pref(330)&&(h>=23||h<6));cl.toggle('ambient20',pref(366)||pref(326)&&night())
 document.body.style.setProperty('--h20',Math.round(210+Number(opt.weather||0)*22+55*Math.cos(h/24*6.28))+'')
 const island=$('island')
 if(island){island.hidden=!pref(365)&&!pref(341)&&(!pref(365)||!(active&&on(342)))
 const label=active?(night()?'Нощна':'Смяна')+' · '+Math.floor(left/60)+'ч '+left%60+'м':'Почивка'
 island.innerHTML=(pref(365)?btn('night',label):'')+(active&&on(342)?btn('confirm','✓ Потвърди'):'')+(pref(341)?btn('toggle','Покажи екрана',341):'')
 cl.toggle('privacy20',pref(341))}
 if($('sun'))$('sun').textContent=sunrise();if($('clock'))$('clock').textContent=active?'Остават '+Math.floor(left/60)+' ч '+left%60+' мин':'Няма активна смяна'
 if($('last'))$('last').textContent=night()&&left<=60?'Финал · '+left+' мин до предаване':'Активира се в последните 60 минути'
 document.body.classList.toggle('last20',!!(night()&&pref(333)&&left<=60))
}
async function start(ctx){
 ;({api,nav,me,E,M,R,box,line,grid,paper,flags:F}=ctx)
 try{opt=JSON.parse(localStorage.getItem(key())||'{}');nowShift=(ctx.home||await api('/omega18/home')).current}catch{}
 if(!$('island'))document.body.insertAdjacentHTML('beforeend','<div id="a20island" hidden></div>')
 window.A20Night=night()&&on(325)&&opt[325]===true
 if(window.A20Night)page='night';if(self!==top)return
 clock();clearInterval(timer);timer=setInterval(clock,30000)
 let before=night()
 setInterval(async()=>{if(document.hidden)return;try{const z=await api('/omega18/home');nowShift=z.current;F=await api('/p19/flags');clock();if(!before&&night()&&on(325)&&opt[325]===true&&!document.activeElement?.matches('input,textarea,select')&&!document.querySelector('.p19 #paper'))jump(325);before=night()}catch{}},90000)
 let y=null
 document.addEventListener('touchstart',e=>{y=pref(343)&&scrollY<=0&&!e.target.closest('input,button,select,textarea,.paper')?e.touches[0].clientY:null},{passive:true})
 document.addEventListener('touchend',e=>{if(y!==null&&e.changedTouches[0].clientY-y>115&&confirm('Обновяване на страницата? Незапазените промени ще се загубят.'))location.reload();y=null},{passive:true})
}
async function jump(k,target,period,flags){page=Object.keys(groups).find(g=>groups[g].includes(k))||'money';focus=k;if(target)return open(target,period,flags);await nav('absolute20')}
async function open(root,m,flags){
 el=root;month=m;year=m.slice(0,4);F=flags
 const values=await Promise.all([api('/omega18/home?history19=1&month='+m),api('/absolute20'),api('/personal'),on(254)?api('/p19/254/items'):[]])
 if(!root.isConnected||root!==el)return
 ;[d,model,history,archive]=values;state=model.state;all=d.all19;nowShift=d.current
 if(me.is_admin)adm=await api('/absolute20/admin')
 render()
}
const latest=m=>archive.find(x=>x.data?.month===m&&x.data.c&&x.data.f)?.data
function render(){
 if(!el?.isConnected)return
 const tabs=Object.keys(groups).filter(g=>(g!=='admin'||me.is_admin)&&groups[g].slice(1).some(on))
 if(!tabs.includes(page))page=tabs[0]
 if(!page){el.textContent='Изключено';return}
 el.innerHTML='<div class="pbar"><small>SHIFTOS / 7</small><h2>'+groups[page][0]+'</h2>'+tabs.map(g=>btn('page',groups[g][0],g)).join('')+field('month','Период',month,'month')+'</div><div role="status" id="a20msg"></div>'+({money,night:nightView,plan,look,story,admin:adminView}[page])()
 clock();calculate();rights()
 if(focus){$('m'+focus)?.scrollIntoView({block:'start'});focus=null}
}
function amounts(){
 const map=new Map()
 for(const x of archive)if(x.data?.c&&!map.has(x.data.month))map.set(x.data.month,x.data.c.net)
 for(const x of history.salaries)map.set(x.month,x.cents/100)
 return [...map].sort(([a],[b])=>a.localeCompare(b))
}
const rec=r=>r?line('Месец',r.month)+line('Смени / часове',r.count+' / '+r.hours)+line('По ставките по дати',M(r.estimate))+line('Записано нето',r.actual==null?'—':M(r.actual))+line('Създаден',stamp(r.stamp)):'Няма запис за периода'
function money(){
 const x=latest(month),a=x?.f.bank||x?.f.cash?R(+x.f.bank + +x.f.cash):d.pay.actual,b=x?.due??d.pay.expected
 const rows=amounts(),max=Math.max(1,...rows.map(r=>r[1]))
 return card(316,line(x?'По фиш':'По график · провери дали ставката е нетна',M(b))+line('Получено',a==null?'—':M(a))+(a!=null?line(a>b?'Над очакваното':'Остатък',M(Math.abs(b-a)))+line('Провери отчетните часове',d.pay.missingHours??'Липсва платен брой часове')+line('Аванс / други',M(x?.f.advance||0)+' / '+M(x?.f.other||d.pay.deduction)):'')+btn('pay','Към фишове'))+
 card(317,'<p>Записани заплати или последен фиш при липса на запис</p>'+rows.map(([m,z])=>line(m,M(z))+'<meter max="'+max+'" value="'+Number(z)+'"></meter>').join(''))+
 card(318,grid(field('net','Нето €',x?.c.net??a??'')+field('travel','Път общо на смяна · мин',state[318]||0))+btn('travel','Запази времето')+'<div id="a20real"></div>')+
 card(322,'<p>Чернова за предходния месец при работещ сървър. Сметката използва ставките по дати.</p>'+btn('auto',state[322]?'Спри':'Включи')+rec(state['draft:'+month])+btn('pay','Оформи фиш за периода'))+
 card(323,line('Архивирани месеци',Array.from({length:12},(_,i)=>latest(year+'-'+String(i+1).padStart(2,'0'))).filter(Boolean).length)+btn('book','Годишен PDF · '+year))+
 card(324,grid(field('old','Сегашна ставка',d.config.base.hourly_rate)+field('raise','Нова ставка',7)+field('hours','Часове',d.pay.hours))+'<div id="a20raise"></div>')+
 card(350,rec(state['close:'+month])+btn('close','Запази месечен отчет и фиш'))+
 card(375,'<p>Отделен сайт · подготовка за четене само на записани месечни нетни суми. Ключът важи 30 дни.</p>'+line('Сървър',model.finance?'Разрешен':'Връзката е изключена')+(model.finance?btn('issue','Издай нов ключ'):'')+(model.expires?line('Валиден до',stamp(model.expires))+btn('revoke','Отмени ключ'):'')+'<output id="a20key"></output>')
}
function calculate(){
 if($('real')){const h=d.time.work+n('travel')*d.shifts.length/60;$('real').innerHTML=line('Работа + път',R(h)+' ч')+line('Чисто на час',h&&v('net')?M(n('net')/h):'—')}
 if($('raise'))$('raise').innerHTML=line('Нова сума',M(n('raise')*n('hours')))+line('Разлика',M((n('raise')-n('old'))*n('hours')))
}
function sunrise(){
 const t=new Date(),day=(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())-Date.UTC(t.getFullYear(),0,0))/86400000
 for(let i=0;i<2;i++){
 const a=(day+i)*2*Math.PI/365,dec=.409*Math.sin(a-1.39),lat=.745,tau=a-1.4
 const angle=Math.acos((-0.01454-Math.sin(lat)*Math.sin(dec))/(Math.cos(lat)*Math.cos(dec)))
 const ms=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()+i)+(720-4*23.32-4*angle*180/Math.PI-(9.87*Math.sin(2*tau)-7.53*Math.cos(tau)-1.5*Math.sin(tau)))*60000
 if(ms>t)return new Date(ms).toLocaleTimeString('bg-BG',{timeZone:'Europe/Sofia',hour:'2-digit',minute:'2-digit'})+' · след '+Math.ceil((ms-t)/60000)+' мин'}
}
function current(){return nowShift||[...d.shifts].reverse().find(s=>Date.parse(s.starts_at)<=Date.now())}
function nightView(){
 const s=current(),id=s?.id||date(Date.now())
 const tasks=(state[329]||[]).filter(t=>t.id===id)
 return card(325,'<h2 id="a20clock"></h2>'+line('Автоматично при нощна',opt[325]===true?'Да':'Не')+btn('autoNight','Смени режима'))+
 card(326,switcher(326))+card(327,'<p>София · приблизително</p><output id="a20sun"></output>')+
 card(328,switcher(328)+(pref(328)?'<p>Сам на обекта · провери служебния телефон, аварийните изходи и контакта за подкрепа.</p>'+field('tel','Служебен телефон',opt.tel||'','tel')+btn('tel','Запази')+(opt.tel?'<a href="tel:'+E(opt.tel)+'">Обади се</a>':'')+btn('check','На линия съм')+line('Последно отбелязване',opt.check?stamp(opt.check):'—')+'<p>Локален запис, без автоматично изпращане.</p>':''))+
 card(329,line('Смяна',s?.starts_at||id)+field('time','Час','23:00','time')+field('task','Задача','','text')+btn('task','Добави')+tasks.map(t=>btn('done',(t.done?'✓ ':'○ ')+t.time+' '+t.text,t.key)).join(''))+
 card(330,'<p>По-ниска яркост и ограничени анимации от 23 до 06 ч.</p>'+switcher(330))+
 card(331,field('journal','Случка','','text')+btn('journal','Запиши')+(state[331]||[]).slice(0,30).map(t=>line(stamp(t.at),t.text)).join(''))+
 card(333,switcher(333)+'<h2 id="a20last"></h2>')+
 card(334,(s?line('Смяна',s.starts_at)+line('Часове',R(hrs(s)))+line('По график',M(d.shifts.find(z=>z.id===s.id)?.pay??d.livePay))+line('Изпълнени',tasks.filter(t=>t.done).length+' / '+tasks.length)+field('cost','Разходи €',0)+field('note','Предаване','','text')+btn('report','Запази отчета'):'Няма започнала смяна')+'<details><summary>Автоматични отчети · приключили смени</summary>'+(state.finished||[]).map(t=>line(t.date,M(t.pay)+' · '+t.done+' задачи')).join('')+'</details>'+(state[334]||[]).slice(0,12).map(t=>line(t.date,M(t.pay)+' − '+M(t.cost)+' · '+t.done+' задачи · '+t.note)).join(''))
}
function plan(){
 const overlap=[],gaps=[],counts={}
 for(let i=1;i<all.length;i++){
 const a=all[i-1],b=all[i],gap=Math.round((Date.parse(b.starts_at)-Date.parse(a.starts_at))/86400000)
 if(b.starts_at<a.ends_at)overlap.push(line(a.starts_at,b.starts_at))
 if(gap>0)counts[gap]=(counts[gap]||0)+1
 }
 const typical=+Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0]
 all.forEach((s,i)=>{if(i&&typical&&Date.parse(s.starts_at)-Date.parse(all[i-1].starts_at)>Math.max(3,typical*2)*86400000)gaps.push(line(all[i-1].ends_at,s.starts_at))})
 return card(345,field('cmd','Например „Добави нощна утре“','','text')+btn('parse','Предложи смяна'))+
 card(348,overlap.join('')||'Няма застъпвания')+card(349,'<p>По-дълги прекъсвания от обичайното. Възможна е отпуска.</p>'+(gaps.slice(-12).join('')||'Няма необичайни паузи'))+
 card(351,line('Общо смени',all.length)+line('От тях нощни',all.filter(s=>s.kind==='night').length)+line('Най-чест интервал между началата',typical?typical+' дни':'—')+line('Общо време',R(all.reduce((a,s)=>a+hrs(s),0))+' ч'))+
 card(352,field('memo','Пример „Ивета каза дневна на 15-и“','','text')+btn('memo','Запази и разчети')+(state[352]||[]).slice(0,8).map(x=>btn('reuse',x.text,x.text)).join(''))+
 card(354,'<p>Изрежи своята част от снимката. Поддържа текстови редове като „15.11.2026 Нощна“ или „15 Д“. Провери датите преди запис.</p><input type="file" id="a20file" accept="image/*">'+btn('ocr','Разпознай')+'<textarea id="a20text" rows="6" placeholder="Една смяна на ред"></textarea>'+btn('extract','Преглед'))+'<div id="a20queue"></div>'
}
function proposal(text){
 const t=text.toLowerCase();if(/отмени|махни|изтрий|почивка|няма|отпуск|не съм|не добавяй/.test(t))return;const kind=/нощ|night|(?:^|\s)н(?:\s|$)|19:00\s*[-–]/.test(t)?'night':/днев|day|(?:^|\s)д(?:\s|$)|07:00\s*[-–]/.test(t)?'day':null
 if(!kind)return
 const dt=t.match(/20\d\d-\d\d-\d\d/),m=t.match(/(?:^|\s)(\d{1,2})(?:[./](\d{1,2})(?:[./](20\d\d))?)?(?![\d:])/)
 const pad=n=>String(n).padStart(2,'0')
 let y=dt?.[0]||(m?(m[3]||year)+'-'+pad(m[2]||month.slice(5))+'-'+pad(m[1]):'')
 if(/днес|утре|вдругиден/.test(t))y=date(Date.now()+(t.includes('вдругиден')?2:t.includes('утре')?1:0)*86400000)
 if(!y||!Number.isFinite(Date.parse(y))||date(y+'T12:00')!==y)return
 const night=kind==='night'
 return {kind,starts_at:y+(night?'T19:00':'T07:00'),ends_at:night?date(Date.parse(y+'T12:00')+86400000)+'T07:00':y+'T19:00'}
}
function propose(t){
 queue=t.split('\n').map(proposal).filter(Boolean)
 $('queue').innerHTML=box('Преглед преди запис',queue.map((s,i)=>all.some(x=>x.starts_at<s.ends_at&&s.starts_at<x.ends_at)?line(s.starts_at,'Застъпване'):btn('insert',s.starts_at+' → '+s.ends_at,i)).join('')||'Посочи дата и дневна или нощна.')
 $('queue').scrollIntoView({block:'center'})
}
async function scan(){
 const file=$('file').files[0];if(!file)throw Error('Избери снимка')
 const img=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(1,1700/Math.max(img.width,img.height))
 c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close()
 let image=''
 for(let q=.9;q>.18;q-=.12){image=c.toDataURL('image/jpeg',q).split(',')[1].replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');if(image.length<475000)break}
 if(image.length>=475000)throw Error('Изрежи по-малка област')
 $('text').value=(await api('/omega18/scan',{image})).text
 propose(v('text'))
}
function look(){
 return [[339,'Черни фонове'],[341,'Скрива целия екран до връщане с бутона горе.'],[342,'При активна смяна има бутон горе.'],[343,'Издърпай от началото и потвърди.'],[365,'Статус на смяната над приложението'],[366,'Цветът следва часа. Избери и времето навън.'],[367,'Празничен ефект при запис на заплата']].map(([k,t])=>card(k,'<p>'+t+'</p>'+(k===342?btn('confirm','Потвърди текущата'):switcher(k))+(k===366?['Ясно','Дъжд','Сняг'].map((s,i)=>btn('weather',s,i)).join(''):'')+(k===367?btn('party','Преглед'):'') )).join('')
}
function story(){
 const rows=all.filter(s=>s.starts_at.startsWith(year)),nightCount=rows.filter(s=>s.kind==='night').length,h=R(rows.reduce((a,s)=>a+hrs(s),0)),z=amounts().filter(([m])=>m.startsWith(year)),net=R(z.reduce((a,r)=>a+r[1],0)),name=[me.first_name,me.last_name].filter(Boolean).join(' ')||me.username
 const medals=[[rows.length>=1,'Първа смяна'],[nightCount>=10,'10 нощни'],[rows.length>=100,'100 смени'],[h>=1000,'1000 часа'],[nightCount>=50,'50 нощни']].filter(x=>x[0])
 return card(368,'<div class="id20">'+(String(me.avatar).startsWith('data:image/')?'<img width="72" src="'+E(me.avatar)+'" alt="">':'')+'<h2>'+E(name)+'</h2>'+E(me.position)+line('Първа смяна',all[0]?.starts_at||'—')+line('Смени',all.length)+'</div>'+btn('card','Свали карта',me.position+' · '+all.length+' смени'))+
 card(372,'<div class="id20"><h2>'+year+'</h2><output id="a20slide">'+rows.length+' смени</output></div>'+[rows.length+' смени',nightCount+' нощни',h+' часа',M(net)+' за '+z.length+' месеца'].map((s,i)=>btn('slide','0'+(i+1),s)).join('')+btn('card','Свали обзор',year+' · '+h+' часа · '+rows.length+' смени'))+
 card(373,medals.map(x=>btn('card',x[1]+' ↓ PNG',year+' · '+x[1])).join('')||'Няма отключени годишни отличия')+
 card(374,'<div class="stars20">'+rows.map((s,i)=>{const a=i*2.39996,r=46*Math.sqrt((i+1)/rows.length);return '<button style="left:'+(50+r*Math.cos(a))+'%;top:'+(50+r*Math.sin(a))+'%;color:'+(s.kind==='night'?'#9aabff':'#ffe6ad')+'" data-absolute="star" data-arg="'+E(s.starts_at+' → '+s.ends_at)+'" aria-label="'+E(s.starts_at)+'">✦</button>'}).join('')+'</div><output id="a20star">Избери звезда · '+rows.length+' смени</output>')
}
function cardPNG(title){
 const c=document.createElement('canvas');c.width=1500;c.height=840;const g=c.getContext('2d'),bg=g.createLinearGradient(0,0,1500,840)
 bg.addColorStop(0,'#0c1631');bg.addColorStop(1,'#156363');g.fillStyle=bg;g.fillRect(0,0,1500,840)
 for(let i=0;i<32;i++){g.strokeStyle='#7ededa33';g.beginPath();g.ellipse(1350,400,260+i*15,400+i*14,.6,0,7);g.stroke()}
 g.fillStyle='#92ffe8';g.font='46px sans-serif';g.fillText('S H I F T O S   /   20',80,125)
 g.fillStyle='white';g.font='bold 92px sans-serif';g.fillText(title,80,440,1340);g.font='52px sans-serif';g.fillText(me.username,80,690,1300)
 const a=document.createElement('a');a.download='SHIFTOS-card.png';a.href=c.toDataURL();a.click()
}
function rights(){
 if(!$('rights'))return
 const k=v('mod'),u=v('user'),only=adm.rules.only?.[k]
 $('rights').textContent=(only?'Само за ID '+only+' · ':'')+({true:'Разрешено',false:'Спряно'}[adm.rules[u]?.[k]]||'По подразбиране')
}
function adminView(){
 if(!me.is_admin)return ''
 const users=adm.users.map(x=>[x.id,x.username+' · '+(x.admin?'Admin':'User')]),mods=Object.entries(F.modules).map(([k,l])=>[k,k+' · '+l])
 const deps={221:[246,247,248,249,250,251,252,253,254,312],254:[323,311,350],291:[292,293],325:[326,327,328,329,330,331,333,334],354:['OCR · Tesseract'],375:['SHIFTOS_FINANCE_ENABLED']}
 return card(355,btn('manage','Глобални модули')+btn('core','Основен админ панел')+line('Глобално спрени',adm.global.length))+
 box('Избор за настройките',grid(select('user',users)+select('mod',mods))+ '<p>Общото спиране има предимство пред личното разрешение. Времевият прозорец временно замества глобалния режим.</p>')+
 card(356,['off','on','only','reset'].map((x,i)=>btn('access',['Спри за профила','Разреши','Само този профил','Изчисти и премахни ограничението'][i],x)).join('')+'<div id="a20rights"></div>')+
 card(357,grid(field('from','От','','datetime-local')+field('to','До','','datetime-local'))+btn('time','Включи в периода','on')+btn('time','Спри в периода','off')+btn('time','Изчисти','reset')+Object.entries(adm.times).map(([k,x])=>line(k+' '+(x.enabled?'✓':'×'),stamp(x.start)+' → '+stamp(x.end))).join(''))+
 card(358,btn('preview','Покажи достъпните модули')+'<div id="a20preview"></div>')+
 card(359,'<details><summary>Таблици · колони / записи</summary>'+adm.tables.map(([t,c,f])=>line(t,f+' / '+c)).join('')+'</details>')+
 card(360,btn('undo','Върни последната промяна на модулите'))+
 card(361,field('group','Име','','text')+'<select multiple size="7" id="a20keys">'+mods.map(([k,l])=>'<option value="'+E(k)+'">'+E(l)+'</option>').join('')+'</select>'+btn('group','Запази група')+Object.keys(adm.groups).map(name=>line(name,adm.groups[name].length)+btn('enable','Включи',name)+btn('disable','Спри',name)).join(''))+
 card(362,'<p>Последните 50 копия на превключватели, права, групи и графици. Не променя лични записи.</p>'+btn('save','Снимка на настройките')+adm.history.map(x=>btn('inspect',stamp(x.stamp)+' · '+x.label,x.id)).join('')+'<div id="a20inspect"></div>')+
 card(363,btn('refresh','Обнови')+adm.errors.map(x=>line(stamp(x.stamp),x.area+' · HTTP '+x.code)).join(''))+
 card(364,Object.entries(deps).map(([k,ls])=>line(F.modules[k],ls.map(x=>F.modules[x]||x).join(', '))).join(''))
}
function book(){
 const docs=Array.from({length:12},(_,i)=>latest(year+'-'+String(i+1).padStart(2,'0'))).filter(Boolean)
 if(!docs.length)throw Error('Няма архивирани фишове за годината')
 const total=k=>M(docs.reduce((a,x)=>a+Number(x.c[k]),0))
 const div=document.createElement('div');div.id='p19Print'
 div.innerHTML='<article class="paper t247"><h2>SHIFTOS · '+year+'</h2><p>Лична прогноза · последен фиш за всеки архивиран месец</p>'+docs.map(x=>line(x.month,M(x.c.net))).join('')+line('Бруто',total('g'))+line('Нето',total('net'))+'</article>'+docs.map(paper).join('')
 document.body.append(div);window.addEventListener('afterprint',()=>div.remove(),{once:true});window.print()
}
function party(){const e=document.createElement('div');e.className='party20';e.textContent='✦  Заплата  ✦';document.body.append(e);setTimeout(()=>e.remove(),2600)}
function persist(){localStorage.setItem(key(),JSON.stringify(opt));clock()}
const refresh=async()=>{F=await api('/p19/flags');await open(el,month,F)}
document.addEventListener('input',e=>{if(el?.contains(e.target))calculate()})
document.addEventListener('change',e=>{
 if(e.target===$('month')&&v('month')){month=v('month');refresh().catch(e=>notice(e.message))}
 if(e.target===$('user')||e.target===$('mod'))rights()
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-absolute]');if(!b)return
 const {absolute:a,arg:x}=b.dataset,s=current(),id=s?.id||date(Date.now())
 b.disabled=true
 try{
 if(a==='admin')return await jump(355)
 if(a==='night')return await jump(325)
 if(a==='page'){page=x;if(x==='admin')adm=await api('/absolute20/admin');render();return}
 if(a==='pay'){await nav('pay19');const p=document.getElementById('p_month');if(p){p.value=month;p.dispatchEvent(new Event('change',{bubbles:true}))}return}
 if(a==='manage'||a==='core')return await nav(a==='manage'?'manage19':'adminfull')
 if(a==='toggle'){opt[x]=!opt[x];persist();if(el?.isConnected&&x!=='341')render();return}
 if(a==='autoNight'){opt[325]=!opt[325];persist();render();return}
 if(a==='confirm'){
 if(!nowShift||Date.parse(nowShift.ends_at)<=Date.now())throw Error('Няма текуща смяна')
 await api('/v41/confirm/'+nowShift.id,{confirmed:true},'PUT');alert('Смяната е потвърдена.');return}
 if(a==='book')return book()
 if(a==='weather'){opt.weather=+x;opt[366]=true;persist();render();notice('Приложен е фонът за '+b.textContent);return}
 if(a==='party')return party()
 if(a==='card')return cardPNG(x)
 if(a==='star'||a==='slide'){$(a).textContent=x;return}
 if(a==='tel'||a==='check'){if(a==='tel')opt.tel=v('tel').replace(/[^+0-9]/g,'');else opt.check=Date.now();persist();render();return}
 if(a==='travel')await save(318,n('travel'))
 if(a==='auto')await save(322,!state[322])
 if(a==='close'){if(!confirm('Запази отчет за '+month+' и предварителен фиш при липса на архив?'))return;await save(350,true)}
 if(a==='issue'){if(!confirm('Издай ключ за четене на месечните заплати? Старият ще бъде отменен.'))return;const r=await save(375,'issue');$('key').textContent=r.token;$('key').after(Object.assign(document.createElement('button'),{textContent:'Отмени',onclick:async()=>{await save(375,'revoke');await refresh()}}));return}
 if(a==='revoke')await save(375,'revoke')
 if(a==='task'){if(!v('task')||!v('time'))throw Error('Въведи час и задача');await save(329,[{id,key:Date.now(),text:v('task'),time:v('time'),done:false},...(state[329]||[])])}
 if(a==='done')await save(329,state[329].map(t=>t.key===+x?{...t,done:!t.done}:t))
 if(a==='journal'||a==='memo'){
 const k=a==='memo'?352:331,t=v(a).trim();if(!t)throw Error('Въведи текст')
 const list=[{at:Date.now(),id,text:t},...(state[k]||[])];await save(k,list)
 if(k===352){state[k]=list;render();return propose(t)}}
 if(a==='report')await save(334,[{date:s.starts_at,pay:d.shifts.find(z=>z.id===s.id)?.pay??d.livePay,cost:n('cost'),done:(state[329]||[]).filter(t=>t.id===id&&t.done).length,note:v('note')},...(state[334]||[])])
 if(a==='ocr')return await scan()
 if(['parse','reuse','extract'].includes(a))return propose(a==='parse'?v('cmd'):a==='reuse'?x:v('text'))
 if(a==='insert'){
 const shift=queue[+x];if(all.some(t=>t.starts_at<shift.ends_at&&shift.starts_at<t.ends_at))throw Error('Смяната се застъпва със записана смяна');if(!confirm('Добавяне на '+shift.starts_at+'?'))return
 await api('/shifts',shift);all.push(shift);all.sort((a,b)=>a.starts_at.localeCompare(b.starts_at));d=await api('/omega18/home?history19=1&month='+month);nowShift=d.current;clock();b.replaceWith(document.createTextNode('✓ '+shift.starts_at));return}
 if(a==='preview'){const r=await admin('preview',{u:n('user')});$('preview').textContent=(r.admin?'Администратор':'Потребител')+' · '+r.position+' · '+Object.keys(F.modules).filter(k=>!r.off.includes(k)).map(k=>F.modules[k]).join(' • ');return}
 if(a==='inspect'){const r=await admin('inspect',{id:+x});$('inspect').innerHTML=line('Спрени',r.off.join(', '))+line('Групи',r.groups.join(', '))+line('Правила',r.rules)+btn('restore','Възстанови настройките',x);$('inspect').scrollIntoView();return}
 if(['undo','restore','access','time','group','enable','disable','save'].includes(a)){
 if(!confirm('Потвърждаваш ли промяната в Admin Center?'))return
 await admin(['enable','disable'].includes(a)?'apply':a,{id:+x||0,u:n('user'),k:v('mod'),mode:a==='enable'?'on':a==='disable'?'off':x,start:Date.parse(v('from')),end:Date.parse(v('to')),name:a==='group'?v('group'):x,keys:Array.from($('keys')?.selectedOptions||[],o=>o.value)})
 }
 const uk=v('user'),mk=v('mod');await refresh();if($('user')){$('user').value=uk;$('mod').value=mk;rights()}notice('Готово')
 }catch(err){if($('msg'))notice(err.message);else alert(err.message)}finally{b.disabled=false}
})
return {start,open,jump,payday:()=>{if(pref(367))party()}}
})()
