'use strict'
;(()=>{
const $=id=>document.getElementById(id),root=$('genesis'),sheet=$('sheet'),escape=x=>String(x??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';')
const paths={
 home:'M3 10 12 3l9 7v10H15v-7H9v7H3Z',schedule:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2m-8 3h2',earnings:'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h15V8M20 12h-5v4h5',apps:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',profile:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 1 1 16 0',
 bell:'M5 10a7 7 0 0 1 14 0v5l2 2H3l2-2zm5 10q2 2 4 0',search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0m-2 6 5 5',plus:'M12 4v16M4 12h16',next:'m9 6 6 6-6 6',prev:'m15 6-6 6 6 6',x:'M5 5l14 14M19 5 5 19',arrow:'M5 19 19 5M6 5h13v13',night:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',day:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',pay19:'M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6m-6 4h6',admin:'M12 2 3 6v5q1 7 9 11 8-4 9-11V6zM8 12l3 3 5-6',check:'m4 12 5 5L20 6',exit:'M10 4H4v16h6M9 12h12m-5-5 5 5-5 5',spark:'M10 3Q9 11 2 12q7 1 8 9 2-8 9-9-7-1-9-9ZM19 2v6m-3-3h6',graph:'M4 20v-6m6 6V7m6 13V4m5 16v-9',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',edit:'m4 16 13-13 4 4-13 13-5 1ZM14 6l4 4',other:'M3 12h18M12 3v18',team:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 20q1-6 7-6t7 6M17 5q6 4 0 7m1 3q4 1 4 5',tune:'M3 7h5m5 0h8M3 17h10m5 0h3M8 5h5v4H8zM13 15h5v4h-5z'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(paths[k]||paths.spark)+'"/></svg>'
const nav={home:'Начало',schedule:'График',earnings:'Заплати',apps:'Приложения',profile:'Профил'}
const names={...nav,users7:'Потребители',identity7:'Лични настройки',notifications:'Известия',pay19:'Фишове',admin:'Администрация',manage19:'Контрол на модулите',adminfull:'Системни настройки',twin19:'Digital Twin',desk19:'Работен плот',tools19:'Личен център',absolute20:'Absolute',worktools:'Работни инструменти',financetools:'Финансови инструменти',intelligence:'Статистика и отличия',mission18:'Операции',infinity:'Общност',quantum:'Личен календар и екип',shiftos:'Идентичност',evolution:'Планиране',beyond:'Анализи',focus:'Фокус',myspace:'Моето пространство',live:'На смяна',recovery:'Възстановяване',year:'Годишен отчет',studio:'Студио за уиджети',customize:'Теми на инструментите',chronicle:'Версии',migration:'Миграция',preferences:'Външен вид',account:'Данни за профила',advanced:'Разширен график',night7:'Нощен център',assist7:'Асистент',story7:'Моята година',phone7:'Режими',rights7:'Права и групи',finance7:'SHIFTOS Finance',more:'Лаборатория',find19:'Търсене'}
const jumps={night7:325,assist7:345,story7:372,phone7:339,rights7:355,finance7:375}
const groups={'Работа':['night7','assist7','worktools','advanced','live','focus','mission18'],'Финанси':['pay19','twin19','financetools','year','finance7'],'Лични':['notifications','tools19','story7','phone7','recovery','myspace','desk19'],'Екип и анализи':['infinity','quantum','intelligence','absolute20'],'Още инструменти':['beyond','evolution','shiftos','studio','customize','chronicle','more']}
const icons={notifications:'bell',adminfull:'admin',manage19:'tune',rights7:'admin',night7:'night',identity7:'profile',phone7:'tune',preferences:'tune',finance7:'earnings',infinity:'team',quantum:'team',year:'graph',intelligence:'graph',advanced:'schedule',live:'time',financetools:'earnings'}
const types={night:'Нощна',day:'Дневна',other:'Редовна',rest:'Почивка',vacation:'Отпуск',sick:'Болничен'}
const fmt=(x,options)=>new Intl.DateTimeFormat('bg-BG',{...options,timeZone:'Europe/Sofia'}).format(new Date(x)),iso=x=>new Date(x).toLocaleDateString('sv-SE',{timeZone:'Europe/Sofia'}),today=()=>iso(Date.now()),pad=x=>String(x).padStart(2,'0'),cap=s=>s[0].toUpperCase()+s.slice(1),dateTitle=x=>cap(fmt(x+'T12:00',{weekday:'long',day:'numeric',month:'long'})),money=x=>Number(x).toLocaleString('bg-BG',{minimumFractionDigits:2,maximumFractionDigits:2})+' €'
const plus=(day,n)=>iso(Date.parse(day+'T12:00Z')+n*86400000),monthTitle=m=>cap(fmt(m+'-01T12:00',{month:'long',year:'numeric'})).replace(' г.','')
const button=(a,t,k='',cls='',label='')=>'<button type="button" class="'+cls+'" data-g="'+a+'" data-k="'+escape(k)+'" '+(label?'aria-label="'+escape(label)+'"':'')+'>'+t+'</button>',go=(k,text,cls='')=>button('go',text||names[k],k,cls),ico=(a,i,label,k='')=>button(a,icon(i),k,'icon',label)
const logo='<div class="brand"><img src="/orbit.svg" alt="">SHIFT<span>OS</span><sup>7</sup></div>'
let requestId=0,ctx,d,F,me,layout,notices=[],m=today().slice(0,7),route='home',serial=0,hero,gate,ready=false,timeout,restore={},lastBase='home',authMode='login',showAll=false,selectedCat='',first=true
const on=k=>!F.off.includes(String(k))
function allowed(k){
 if(['users7','rights7','admin','adminfull','manage19','migration'].includes(k)&&!me.is_admin)return false
 if(jumps[k])return on(jumps[k])
 if(k==='advanced')k='schedule';if(k==='more')return true
 if(k==='identity7')k='profile'
 if(P19.menu[k])return !!P19.enabled(k)
 return Object.hasOwn(names,k)&&on('view_'+k)
}
function toast(msg){const t=$('toast');t.hidden=false;t.textContent=msg;clearTimeout(timeout);timeout=setTimeout(()=>t.hidden=true,3700)}
async function api(url,body,method='POST'){
 const r=await fetch('/api/'+url,body===undefined?{cache:'no-store'}:{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 const j=await r.json().catch(()=>({}))
 if(!r.ok){if(ready&&[401,423,503].includes(r.status)&&(r.status===401||j.locked||j.maintenance))location.reload();throw Error(j.error||'Възникна грешка. Опитай отново.')}
 return j
}
function formField(k,title,value='',type='text',extra=''){return '<label>'+title+'<input name="'+k+'" type="'+type+'" value="'+escape(value)+'" '+extra+'></label>'}
const choice=(k,title,options,value)=>'<label>'+title+'<select name="'+k+'">'+Object.entries(options).map(([v,t])=>'<option value="'+v+'" '+(String(value)===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
function auth(mode='login'){
 authMode=mode;const reg=mode==='register',lock=mode==='unlock',maint=mode==='maintenance'
 root.innerHTML='<section class="welcome"><div class="sky"><canvas id="eclipse"></canvas>'+logo+'<div class="tag"><small>SHIFTOS 7.0 / GENESIS</small><h1>Твоето време.<br>Твоят ритъм.</h1></div></div><div class="entry"><form id="auth7"><small>SHIFTOS ID</small><h2>'+(maint?'Поддръжка':lock?'Отключване':reg?'Нов профил':'Добре дошъл')+'</h2>'+(maint?'<p>'+escape(gate.message)+'</p>'+button('reload','Провери отново','','primary')+button('auth','Вход за администратор','login'):((lock?'':formField('username','Потребителско име','','text','required maxlength="32" autocomplete="username"'))+formField('password','Парола','','password','required autocomplete="'+(reg?'new-password':'current-password')+'"')+(reg?choice('position','Длъжност',{forecourt:'Външен служител',cashier:'Касиер'},'forecourt'):'')+'<button class="primary">'+(lock?'Отключи':reg?'Регистрация':'Вход')+icon('next')+'</button>'+(lock?button('logout','Изход'):button('auth',reg?'Имам профил':'Създай профил',reg?'login':'register','link'))))+'<p id="error7" role="alert"></p></form></div></section>'
 orbit($('eclipse'))
}
async function load(period=m){
 const request=++requestId
 const [a,b,f,q]=await Promise.all([api('g7/context?month='+period),api('omega18/home?month='+period),api('p19/flags'),api('v6/interface12/notifications').catch(()=>({items:[]}))])
 if(period!==m||request!==requestId)return false
 ctx=a;me=a.me;d=b;F=f;notices=q.items.filter(x=>x.state!=='archived')
 layout=a.layout||{hidden:[],accent:'mint',oled:false,reduce:false,shortcuts:['pay19','night7','assist7','tools19']}
 theme();P19.sync?.(F,me);return true
}
function theme(){
 const html=document.documentElement;html.dataset.accent=layout.accent;html.classList.toggle('oled',layout.oled);html.classList.toggle('still',layout.reduce)
}
function avatar(){
 return '<span class="avatar">'+(String(me.avatar).startsWith('data:image/')?'<img src="'+escape(me.avatar)+'" alt="">':escape((me.first_name||me.username).slice(0,1).toUpperCase()))+'</span>'
}
function header(){
 const base=nav[route]?route:lastBase
 return '<header class="top">'+go('home',logo,'logoBtn')+'<nav class="tabs">'+Object.entries(nav).filter(([k])=>allowed(k)).map(([k,t])=>go(k,icon(k)+'<span>'+t+'</span>',base===k?'active':'')).join('')+'</nav><div class="row">'+(on(296)?ico('search','search','Търсене'):'')+(allowed('notifications')?button('go',icon('bell')+(notices.some(x=>x.state==='new')?'<i></i>':''),'notifications','icon','Известия'):'')+go(allowed('profile')?'profile':me.is_admin?'admin':'account',avatar(),'avatarBtn')+'</div></header>'
}
const tile=(k,t=names[k],a='go')=>button(a,'<em>'+icon(icons[k]||k)+'</em><span>'+escape(t)+'</span>'+icon('next'),k,'tile')
const h=(title,extra='')=>'<div class="between"><h2>'+title+'</h2>'+extra+'</div>'
const title=(t,extra='')=>'<div class="between title"><h1>'+t+'</h1>'+extra+'</div>'
const section=(s,html)=>'<section class="panel">'+h(s)+html+'</section>'
const plusButton=()=>allowed('schedule')?button('add',icon('plus')+'Добави смяна','','primary','Добави смяна'):''
function dayInfo(y){return d.shifts.find(s=>s.starts_at.startsWith(y))||ctx.days.find(a=>a.date===y)||ctx.week.find(s=>s.date===y)}
const weekdays=['Пн','Вт','Ср','Чт','Пт','Сб','Нд']
function dayButton(y,i,mini=false){
 const s=dayInfo(y),k=s?.kind
 return button('day',(mini?'<span>'+weekdays[i]+'</span>':'')+'<b>'+Number(y.slice(-2))+'</b>'+(mini?(k?icon(k):'<i></i>'):'<small>'+(k?types[k].slice(0,1):'')+'</small>'),y,'daybox '+(k||'')+(y===today()?' today':''),y+' '+(types[k]||'Свободно'))
}
function rowShift(s){
 const y=s.starts_at.slice(0,10)
 return button('edit','<em class="'+s.kind+'">'+icon(s.kind)+'</em><span><b>'+types[s.kind]+' смяна</b><small>'+escape(dateTitle(y))+'</small></span><strong>'+s.starts_at.slice(11,16)+' – '+s.ends_at.slice(11,16)+'</strong>'+icon('next'),s.id,'shiftRow')
}
function home(){
 const t=today(),s=d.current||d.next,y=s?.starts_at.slice(0,10),hour=+fmt(Date.now(),{hour:'2-digit',hourCycle:'h23'}),week=plus(t,-(new Date(t+'T12:00').getDay()+6)%7)
 hero=s
 const future=(ctx.upcoming||[]).slice(0,3)
 const heading=(hour<5||hour>=18?'Добър вечер':hour<11?'Добро утро':'Здравей')+', '+escape(me.first_name||me.username)
 const total=d.pay.actual??d.pay.expected
 return '<div class="intro"><div><p>'+escape(dateTitle(t))+'</p><h1>'+heading+'<span>.</span></h1></div>'+plusButton()+'</div>'+
 (gate.banner?'<aside>'+escape(gate.banner)+'</aside>':'')+
 '<div class="dashboard"><section class="hero"><canvas id="eclipse"></canvas><div class="heroInfo"><small><i class="pulse"></i>'+(d.current?'В МОМЕНТА':s?'СЛЕДВАЩА СМЯНА':'ГРАФИК')+'</small><h2>'+(s?types[s.kind]+' смяна':'Свободно време')+'</h2><p>'+(s?(y===t?'Днес':y===plus(t,1)?'Утре':y===plus(t,-1)?'Вчера':fmt(y+'T12:00',{day:'numeric',month:'short'}))+' · '+s.starts_at.slice(11,16)+' – '+s.ends_at.slice(11,16):'Нямаш предстоящи смени.')+'</p>'+(s?'<div class="count"><span>'+(d.current?'До края':'До началото')+'</span><strong id="counter"></strong></div>':go('schedule','Към графика '+icon('arrow'),'ghost'))+'</div>'+(s?button('day',icon('arrow'),y,'round','Виж смяната')+(d.current&&on(342)&&!ctx.confirmed.includes(s.id)?button('confirm',icon('check')+' Потвърди',s.id,'confirmHome'):''):'')+'</section>'+
 (!layout.hidden.includes('income')&&allowed('earnings')?'<section class="panel income">'+h('Доходи',go('earnings',icon('arrow'),'icon'))+'<p>'+monthTitle(m)+'</p><strong>'+money(total)+'</strong><span>'+(d.pay.actual!=null?'Получена заплата':'Прогноза по график')+'</span>'+chart()+'<div class="between"><b>'+d.shifts.length+' смени</b><b>'+d.pay.hours+' ч</b></div></section>':'')+
 (!layout.hidden.includes('week')&&allowed('schedule')?'<section class="panel weekly">'+h('Тази седмица',go('schedule','График '+icon('next'),'link'))+'<div class="week">'+weekdays.map((_,i)=>dayButton(plus(week,i),i,true)).join('')+'</div></section>':'')+
 (!layout.hidden.includes('quick')?section('Бърз достъп','<div class="quick">'+layout.shortcuts.filter(allowed).map(k=>tile(k)).join('')+button('go',icon('tune')+' Подреди','preferences','link')):'')+
 (!layout.hidden.includes('upcoming')&&future.length&&allowed('schedule')?'<section class="panel future">'+h('По график')+future.map(rowShift).join('')+'</section>':'')+'</div>'
}
function chart(){
 const days=new Date(+m.slice(0,4),+m.slice(5),0).getDate(),nums=Array.from({length:days},(_,i)=>d.shifts.filter(s=>+s.starts_at.slice(8,10)===i+1).reduce((a,s)=>a+s.pay,0)),max=Math.max(1,...nums)
 return '<div class="bars" aria-label="Прогноза по дни">'+nums.map((n,i)=>'<i title="'+(i+1)+' · '+money(n)+'" class="'+(n?'filled':'')+'" style="height:'+Math.max(7,n/max*100)+'%"></i>').join('')+'</div>'
}
function period(){
 return '<div class="period">'+ico('step','prev','Предходен месец','-1')+'<label>'+monthTitle(m)+'<input type="month" value="'+m+'" min="2000-01" max="2099-12" aria-label="Месец" id="month7"></label>'+ico('step','next','Следващ месец','1')+'</div>'
}
function schedule(){
 const from=(new Date(m+'-01T12:00').getDay()+6)%7,days=new Date(+m.slice(0,4),+m.slice(5),0).getDate()
 return title('График',plusButton())+'<div class="split"><section class="panel">'+h(period(),button('today','Днес','','link'))+'<div class="calendar">'+weekdays.map(x=>'<span>'+x+'</span>').join('')+'<div></div>'.repeat(from)+Array.from({length:days},(_,i)=>dayButton(m+'-'+pad(i+1),i)).join('')+'</div><div class="legend">'+Object.entries(types).map(([k,t])=>'<span class="'+k+'">'+t+'</span>').join('')+'</div></section><div>'+section(d.shifts.length+' смени · '+d.pay.hours+' ч',tile('advanced','Масови действия и шаблони')+(d.shifts.length?'<div class="scrollList">'+d.shifts.map(rowShift).join('')+'</div>':'<p>Натисни дата, за да добавиш смяна.</p>'))+'</div></div>'
}
function earnings(){
 return title('Заплати',period())+'<div class="split"><div><section class="panel income">'+h('По график',icon('graph'))+'<strong>'+money(d.pay.expected)+'</strong>'+chart()+pair('Отчетни часове',d.pay.hours)+pair('Бонуси',money(d.pay.bonus))+pair('Удръжки',money(d.pay.deduction))+'</section>'+section('Реално получено','<form id="salary7">'+formField('amount','Нетна заплата €',d.pay.actual??'','number','min="0" step="0.01" required')+'<button class="primary">Запази</button></form>')+'</div><div>'+section('Фишове и анализи',['pay19','twin19','absolute20','financetools','finance7'].filter(allowed).map(k=>tile(k)).join(''))+section('История',ctx.salaries.map(x=>pair(monthTitle(x.month),money(x.cents/100))).join('')||'<p>Няма записани плащания.</p>')+'</div></div>'
}
function pair(a,b){return '<div class="pair"><span>'+escape(a)+'</span><b>'+escape(b)+'</b></div>'}
function library(){
 const keys=Object.keys(groups)
 return title('Приложения',ico('go','tune','Персонализирай','preferences'))+'<input type="search" class="query" id="appQuery" placeholder="Търси приложение или функция…" aria-label="Търси приложение"><div class="chips">'+['',...keys].map(k=>button('cat',k||'Всички',k,selectedCat===k?'sel':'')).join('')+'</div><div id="library7">'+catalog()+'</div>'
}
function catalog(){
 return Object.entries(groups).filter(([g])=>!selectedCat||selectedCat===g).map(([g,keys])=>{
 const cards=keys.filter(k=>allowed(k)&&!layout.hidden.includes(k)).map(k=>tile(k)).join('')
 return cards?'<h2>'+g+'</h2><div class="library">'+cards+'</div>':''
 }).join('')||'<p>Няма видими инструменти.</p>'
}
async function account(){
 const p=await api('profile')
 return title('Профил и сигурност')+'<div class="split"><div>'+section('Снимка','<div class="user">'+avatar()+formField('photo','Избери снимка','','file','accept="image/png,image/webp,image/jpeg" id="photo7"')+'</div>'+button('dropPhoto','Премахни снимка','','link'))+section('Рожден ден','<form id="birthday7">'+formField('birthday','Дата',p.birthday||'','date')+'<label class="tick"><input name="visible" type="checkbox" '+(p.birthday_visible?'checked':'')+'>Споделяй деня и месеца с колегите</label><button class="primary">Запази</button></form>')+'</div>'+section('Вход и парола','<form id="password7">'+formField('username','Потребителско име',me.username,'text','required')+formField('currentPassword','Текуща парола','','password','required autocomplete="current-password"')+formField('newPassword','Нова парола по желание','','password','autocomplete="new-password" minlength="8"')+'<button class="primary">Обнови</button></form>'+tile('identity7','Още настройки на профила'))+'</div>'
}
async function photo(file){
 if(!file)return
 const img=await createImageBitmap(file),size=Math.min(img.width,img.height),out=document.createElement('canvas')
 out.width=out.height=384;out.getContext('2d').drawImage(img,(img.width-size)/2,(img.height-size)/2,size,size,0,0,384,384);img.close()
 await api('profile/avatar',{avatar:out.toDataURL('image/jpeg',.84)},'PUT');await refresh();toast('Снимката е обновена')
}
let people=[]
const roles={forecourt:'Външен служител',cashier:'Касиер',manager:'Управител',deputy_manager:'Заместник-управител'}
function personList(q=''){
 return people.filter(u=>[u.username,u.first_name,u.last_name].join(' ').toLowerCase().includes(q.toLowerCase())).map(u=>button('person',icon(u.is_admin?'admin':'profile')+'<span>'+escape(u.username)+'<small>'+escape(roles[u.position]||u.position)+'</small></span>'+icon('edit'),u.id,'flag')).join('')
}
async function users7(){
 people=(await api('admin/overview')).users
 return title('Потребители')+section('Профили · '+people.length,'<input id="people7" type="search" placeholder="Име или потребител"><div id="list7">'+personList()+'</div>')
}
function person(id){
 const u=people.find(u=>u.id===+id)
 panel(escape(u.username),'<form id="person7" data-id="'+u.id+'">'+formField('first_name','Име',u.first_name)+formField('last_name','Фамилия',u.last_name)+choice('position','Длъжност',roles,u.position)+'<button class="primary">Запази промените</button></form>'+button('setAdmin',u.is_admin?'Премахни администраторски права':'Направи администратор',u.id,'link'))
}
function profile(){
 return title('Профил')+'<div class="split"><div>'+section('Моят профил','<div class="user">'+avatar()+'<div><h2>'+escape([me.first_name,me.last_name].join(' ').trim()||me.username)+'</h2><p>@'+escape(me.username)+(me.is_admin?' · Администратор':'')+'</p></div></div><form id="names7">'+formField('first_name','Име',me.first_name)+formField('last_name','Фамилия',me.last_name)+'<button class="primary">Запази</button></form>')+section('Настройки',tile('account','Снимка и сигурност')+tile('preferences')+(me.is_admin?tile('admin'):'')+tile('lock','Заключи приложението','lock')+tile('exit','Изход','logout'))+'</div>'+section('Ставки и известия','<form id="rates7">'+formField('hourly_rate','Ставка €/час',ctx.rates.hourly_rate,'number','step="0.01" min="0" required')+formField('night_credit','Отчетни часове за нощна',ctx.rates.night_credit,'number','step="0.01" min="0" max="24" required')+choice('holiday_mode','Празничен труд',{multiplier:'Множител',add_hour:'Добавка на час'},ctx.rates.holiday_mode)+formField('holiday_value','Стойност',ctx.rates.holiday_value,'number','step="0.01" required')+choice('reminder_minutes','Напомняне',{0:'Изключено',15:'15 мин',30:'30 мин',60:'1 час',120:'2 часа',720:'12 часа',1440:'24 часа'},ctx.rates.reminder_minutes)+'<button class="primary">Запази</button></form><p>Ставките с начална дата имат предимство пред базовата ставка.</p>'+tile('mission18','Ставки по период'))+'</div>'
}
function preferences(){
 const check=(name,k,t,yes)=>'<label class="tick"><input type="checkbox" name="'+name+'" value="'+k+'" '+(yes?'checked':'')+'>'+escape(t)+'</label>'
 const keys=Object.values(groups).flat().filter(allowed)
 return title('Външен вид')+'<form id="prefs7"><div class="split">'+section('Тема',choice('accent','Акцент',{mint:'Мента',ice:'Лед',iris:'Ирис',gold:'Кехлибар'},layout.accent)+check('oled','yes','AMOLED черно',layout.oled)+check('reduce','yes','Ограничени анимации',layout.reduce)+h('Начало')+Object.entries({income:'Доходи',week:'Седмица',quick:'Бърз достъп',upcoming:'Предстоящи смени'}).map(([k,t])=>check('show',k,t,!layout.hidden.includes(k))).join(''))+section('Приложения','<p>Видимост и бърз достъп на началния екран</p>'+keys.map(k=>'<div class="pair">'+check('show',k,names[k],!layout.hidden.includes(k))+check('shortcut',k,'Бърз',layout.shortcuts.includes(k))+'</div>').join(''))+'</div><button class="primary sticky">Запази изгледа</button></form>'
}
function search(q){
 const words=q.toLowerCase().trim().split(/\s+/),match=s=>words.every(w=>s.toLowerCase().includes(w))
 let rows=Object.entries(names).filter(([k,t])=>allowed(k)&&match(t+' '+k)&&k!=='find19').map(([k])=>tile(k))
 if(match('app lock заключване заключи pin'))rows.unshift(tile('lock','App Lock · Заключи','lock'))
 if(match('потвърди смяна confirm shift'))rows.unshift(tile('check','Потвърди смяна','choose'))
 if(q.trim())for(const [k,t] of Object.entries(F.modules)){
 if(!on(k)||!match(k+' '+t))continue
 if(+k>=316)rows.push(button('jump',escape(k+' · '+t),k,'result'))
 else if(+k){const dest=+k===311?'twin19':+k===296?'find19':+k>=291&&+k<=293?'desk19':+k<276||+k===312?'pay19':'tools19';if(allowed(dest))rows.push(tile(dest,k+' · '+t))}
 else if(k.startsWith('view_')&&names[k.slice(5)])rows.push(tile(k.slice(5),t))
 }
 for(const s of d.shifts)if(match(s.starts_at+' '+types[s.kind]+' '+s.note))rows.push(rowShift(s))
 return rows.join('')||'<p>Няма съвпадения.</p>'
}
async function admin(){
 const data=await api('absolute20/admin')
 return title('Admin Center')+'<div class="split">'+section('Управление',[tile('users7'),tile('manage19','Модули · '+Object.keys(F.modules).length),tile('rights7','Права, групи и графици'),tile('adminfull','Системни инструменти'),tile('migration')].join(''))+section('Състояние',pair('Профили',data.users.length)+pair('Спрени модули',data.global.length)+pair('Групи',Object.keys(data.groups).length)+pair('Копия на настройки',data.history.length)+pair('HTTP грешки в дневника',data.errors.length))+'</div>'
}
async function migration(){
 const x=await api('g7/migration')
 return title('Миграция')+section('Проверено · '+new Date(x.stamp).toLocaleString('bg-BG'),'<p>'+escape(x.backup||'Нова база данни')+'</p>'+Object.entries(x.after).map(([k,n])=>pair(({shifts:'Смени',users:'Профили',p19:'Фишове и документи',personal_salary:'Заплати',admins:'Администратори',settings:'Настройки',p19_switch:'Превключватели',abs20:'Absolute',calendar_absences:'Отсъствия',v41_shift_meta:'Потвърждения'})[k]||k,(x.before[k]??'—')+' → '+n+' ✓')).join(''))
}
function controls(){
 let category=selectedCat||'Всички'
 const q=$('modQ')?.value?.trim().toLowerCase()||''
 return Object.entries(F.modules).filter(([k,t])=>(k+' '+t).toLowerCase().includes(q)).filter(([k])=>category==='Всички'||category===(+k>=355&&+k<=364?'Админ':+k>=316?'Absolute':+k?'Фишове и лични':'Основни')).map(([k,t])=>button('flag','<span>'+escape(t)+'<small>'+escape(k)+'</small></span><i class="switch '+(F.globalOff.includes(k)?'':'yes')+'"></i>',k,'flag')).join('')||'<p>Няма съвпадения.</p>'
}
function manager(){
 if(!['Основни','Фишове и лични','Absolute','Админ'].includes(selectedCat))selectedCat=''
 return title('Модули')+'<div class="panel"><input type="search" class="query" placeholder="Име или номер" id="modQ"><div class="chips">'+['','Основни','Фишове и лични','Absolute','Админ'].map(k=>button('modcat',k||'Всички',k,selectedCat===k?'sel':'')).join('')+'</div><p>Глобален режим · личните ограничения и планираните промени се управляват отделно.</p><div id="controls">'+controls()+'</div></div>'
}
function noticesView(){
 return title('Известия',button('read','Прочети всички','','link'))+section('Последни събития',notices.map(x=>'<article class="note '+(x.state==='new'?'new':'')+'"><b>'+escape(x.title)+'</b><p>'+escape(x.body)+'</p></article>').join('')||'<p>Няма нови известия.</p>')
}
function panel(t,body){
 sheet.innerHTML=h(t,ico('cancel','x','Затвори'))+body+'<p id="sheetErr" role="alert"></p>'
 if(!sheet.open)sheet.showModal()
}
function editor(y,s){
 const absence=ctx.days.find(a=>a.date===y)
 if(!s&&absence)return panel(types[absence.kind],'<p>'+dateTitle(y)+'</p>'+button('clear','Премахни отбелязването',y,'danger'))
 const ok=s&&ctx.confirmed.includes(s.id)
 panel(s?'Редакция на смяна':'Нова смяна','<form id="edit7" data-id="'+(s?.id||'')+'">'+formField('date','Дата',y,'date','required')+choice('kind','Тип',{day:'Дневна',night:'Нощна',other:'Редовна'},s?.kind||'day')+'<div class="two">'+formField('start','Начало',s?.starts_at.slice(11)||'07:00','time','required')+formField('end','Край',s?.ends_at.slice(11)||'19:00','time','required')+'</div>'+formField('note','Бележка',s?.note||'','text','maxlength="300"')+'<button class="primary">Запази смяната</button></form>'+(s?((Date.parse(s.starts_at)<=Date.now()?button('confirm',ok?'Отмени потвърждение':'Потвърди смяната',s.id,'link'):'')+button('delete','Изтрий',s.id,'danger')):'<div class="chips">'+['rest','vacation','sick'].map(k=>button('abs',types[k],k)).join('')+'</div>'))
}
function showDay(y){
 const list=d.shifts.filter(s=>s.starts_at.startsWith(y))
 if(list.length>1)return panel(dateTitle(y),list.map(rowShift).join(''))
 editor(y,list[0])
}
function modalSearch(){
 panel('Търсене','<input class="query" id="query7" placeholder="Модул, смяна, действие…"><div id="results7">'+search('')+'</div>'+go('find19','Разширено търсене','link'));$('query7').focus()
}
const formRoutes={account,users7,home,schedule,earnings,apps:library,profile,notifications:noticesView,admin,migration,manage19:manager,preferences}
async function render(restoreY=0){
 const token=++serial
 hero=null
 if(!allowed(route))route='home'
 if(nav[route])lastBase=route
 const action=formRoutes[route],native=['pay19','desk19','tools19','absolute20','twin19'].includes(route)||jumps[route]
 const body=action?await action():''
 if(token!==serial)return
 const target=({more:'overview',advanced:'schedule',identity7:'profile'})[route]||route
 root.innerHTML=header()+'<div class="workspace">'+(!nav[route]?button('back',icon('prev')+' Назад','','back'):'')+'<div id="v6Content">'+(action?body:native?'':h(names[route])+'<iframe title="'+escape(names[route])+'" src="/modules.html?open='+encodeURIComponent(target)+'"></iframe>')+'</div></div>'
 document.title=names[route]+' · SHIFTOS 7'
 if($('eclipse'))orbit($('eclipse'))
 tick()
 if(native){
 window.genesisMonth=m
 if(jumps[route]){$('v6Content').innerHTML='<div class="p19"></div>';await A20.jump(jumps[route],$('v6Content').firstChild,m,F)}else await P19.open(route)
 }
 if(token===serial)window.scrollTo(0,restoreY)
}
async function visit(k,replace=false,back=false){
 if(!Object.hasOwn(names,k)||!allowed(k))return toast('Модулът е изключен.')
 sheet.close()
 const previous=route
 restore[previous]=scrollY
 if(k!==previous){selectedCat='';P19.position(previous,k)}
 route=k
 if(!back)history[replace||k===previous?'replaceState':'pushState']({k,m,previous:!replace&&k!==previous?previous:history.state?.previous},'','#'+k)
 if(!first&&['home','schedule','earnings','profile','notifications','manage19','admin'].includes(k)){
 if(k==='home')m=today().slice(0,7)
 if(!await load()||route!==k)return
 }
 first=false;await render(back?restore[k]||0:0)
}
async function refresh(){sheet.close();const pos=scrollY,k=route;if(await load()&&k===route)await render(pos)}
async function changePeriod(period){
 if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(period))return
 m=period;history.replaceState({...history.state,k:route,m},'','#'+route);await refresh()
}
function error(e){const x=$('sheetErr')||$('error7');if(x)x.textContent=e.message;else toast(e.message)}
async function submit(e){
 const f=e.target,data=Object.fromEntries(new FormData(f))
 if(f.id==='auth7'){await api(authMode==='unlock'?'v4/unlock':authMode,data);return location.replace('/')}
 if(f.id==='edit7'){
 const id=f.dataset.id,day=data.date
 if(data.start===data.end)throw Error('Началото и краят съвпадат.')
 if(ctx.days.some(x=>x.date===day))throw Error('Премахни отбелязаното отсъствие за тази дата.')
 await api('shifts'+(id?'/'+id:''),{kind:data.kind,note:data.note,starts_at:day+'T'+data.start,ends_at:(data.end<data.start?plus(day,1):day)+'T'+data.end},id?'PUT':'POST')
 if(route==='schedule')m=day.slice(0,7)
 }
 if(f.id==='person7')await api('admin/users/'+f.dataset.id,data,'PATCH')
 if(f.id==='password7'){if(!data.newPassword)delete data.newPassword;await api('account',data,'PUT')}
 if(f.id==='birthday7')await api('profile/birthday',{birthday:data.birthday||null,visible:!!data.visible},'PUT')
 if(f.id==='names7')await api('profile/name',data,'PUT')
 if(f.id==='salary7'){await api('personal/salary',{month:m,cents:Math.round(+data.amount*100)},'PUT');A20.payday()}
 if(f.id==='rates7'){for(const k of Object.keys(data))if(k!=='holiday_mode')data[k]=Number(data[k]);await api('settings',data,'PUT')}
 if(f.id==='prefs7'){
 const fd=new FormData(f)
 await api('g7/layout',{accent:data.accent,reduce:!!data.reduce,oled:!!data.oled,hidden:Array.from(f.querySelectorAll('[name=show]:not(:checked)'),x=>x.value),shortcuts:fd.getAll('shortcut').filter(x=>fd.getAll('show').includes(x))},'PUT')
 }
 await refresh();toast('Запазено')
}
async function handle(b){
 const {g:a,k}=b.dataset
 if(a==='person')return person(k)
 if(a==='setAdmin'){const u=people.find(u=>u.id===+k);if(!confirm('Промяна на администраторските права за '+u.username+'?'))return;await api('admin/users/'+k+'/admin',{enabled:!u.is_admin});return refresh()}
 if(a==='dropPhoto'){if(!confirm('Премахване на профилната снимка?'))return;await api('profile/avatar',{avatar:null},'PUT');return refresh()}
 if(a==='go')return visit(k)
 if(a==='auth')return auth(k)
 if(a==='reload')return location.reload()
 if(a==='back')return history.state?.previous?history.back():visit(lastBase==='apps'?'apps':'home',true)
 if(a==='search')return modalSearch()
 if(a==='jump'){sheet.close();await A20.jump(+k);return}
 if(a==='cancel')return sheet.close()
 if(a==='lock'||a==='logout'){await api(a==='lock'?'v4/lock':'logout',{});location.replace('/');return}
 if(a==='cat'||a==='modcat'){selectedCat=k;return render(scrollY)}
 if(a==='step'){const t=new Date(m+'-15T12:00:00Z');t.setUTCMonth(t.getUTCMonth()+Number(k));return changePeriod(iso(t).slice(0,7))}
 if(a==='today')return changePeriod(today().slice(0,7))
 if(a==='add')return editor(today().startsWith(m)?today():m+'-01')
 if(a==='day'){
 if(!k.startsWith(m)){await visit('schedule');await changePeriod(k.slice(0,7))}
 return showDay(k)}
 if(a==='edit'){const s=d.shifts.find(s=>s.id===+k);if(s)editor(s.starts_at.slice(0,10),s);else{const other=ctx.upcoming.find(x=>x.id===+k);if(other){await visit('schedule');await changePeriod(other.starts_at.slice(0,7));showDay(other.starts_at.slice(0,10))}}return}
 if(a==='choose')return panel('Потвърди смяна',d.shifts.filter(s=>Date.parse(s.starts_at)<=Date.now()).reverse().map(rowShift).join('')||'Няма започнали смени за месеца.')
 if(a==='flag'){
 await api('p19/flags/'+k,{enabled:F.globalOff.includes(k)},'PUT')
 F=await api('p19/flags');P19.sync(F,me);$('controls').innerHTML=controls();return}
 if(a==='delete'){if(!confirm('Изтриване на смяната?'))return;await api('shifts/'+k,{},'DELETE')}
 if(a==='confirm')await api('v41/confirm/'+k,{confirmed:!ctx.confirmed.includes(+k)},'PUT')
 if(a==='abs'){
 const y=$('edit7').elements.date.value
 const result=await api('absences/bulk',{dates:[y],kind:k})
 if(!result.added)throw Error('Има запис за тази дата.')
 }
 if(a==='clear')await api('absences/clear',{dates:[k]})
 if(a==='read')await api('v6/interface12/notifications/read-all',{})
 await refresh()
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;b.disabled=true;handle(b).catch(error).finally(()=>b.disabled=false)})
document.addEventListener('submit',e=>{if(!e.target.id.endsWith('7'))return;e.preventDefault();const b=e.submitter;if(b)b.disabled=true;submit(e).catch(error).finally(()=>{if(b)b.disabled=false})})
document.addEventListener('input',e=>{
 const {id,value}=e.target
 if(id==='people7')$('list7').innerHTML=personList(value)
 if(id==='appQuery')$('library7').innerHTML=value?search(value):catalog()
 if(id==='query7')$('results7').innerHTML=search(value)
 if(id==='modQ')$('controls').innerHTML=controls()
})
document.addEventListener('change',e=>{
 if(e.target.id==='photo7')photo(e.target.files[0]).catch(error)
 if(e.target.id==='month7')changePeriod(e.target.value).catch(error)
 if(e.target.form?.id==='edit7'&&e.target.name==='kind'){
 const f=e.target.form.elements,k=e.target.value;f.start.value=k==='night'?'19:00':k==='other'?'08:00':'07:00';f.end.value=k==='night'?'07:00':k==='other'?'17:00':'19:00'}
})
document.addEventListener('keydown',e=>{if(ready&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&on(296)){e.preventDefault();modalSearch()}})
window.addEventListener('message',e=>{
 const frame=root.querySelector('iframe')
 if(!frame||e.source!==frame.contentWindow||e.origin!==location.origin)return
 if(e.data?.session7)location.reload()
})
window.onpopstate=e=>{if(!ready)return;m=e.state?.m||today().slice(0,7);visit(e.state?.k||'home',false,true).catch(error)}
history.scrollRestoration='manual'
function tick(){
 if(!$('counter')||!hero)return
 const sec=Math.max(0,Math.floor((Date.parse(d.current?hero.ends_at:hero.starts_at)-Date.now())/1000))
 $('counter').textContent=pad(Math.floor(sec/3600))+':'+pad(Math.floor(sec/60)%60)+':'+pad(sec%60)
 if(sec===0&&!sheet.open&&route==='home'){hero=null;refresh().catch(error)}
}
setInterval(tick,1000)
async function start(){
 gate=await api('v41/gate')
 if(gate.active)return auth('maintenance')
 if(!gate.authenticated)return auth()
 if(gate.locked)return auth('unlock')
 await load()
 await P19.init(visit,Object.entries(names).map(([k,l])=>[k,'',l]),{flags:F,me,home:d})
 ready=true
 const deep=new URLSearchParams(location.search).get('open')||location.hash.slice(1)
 const k=Object.hasOwn(names,deep)?deep:window.A20Night?'night7':'home'
 await visit(allowed(k)?k:'home',true)
 setInterval(async()=>{if(document.hidden)return;try{const g=await api('v41/gate');if(g.active||!g.authenticated||g.locked)location.reload()}catch{}},60000)
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
start().catch(e=>{root.innerHTML='<div class="entry">'+logo+'<p>'+escape(e.message)+'</p>'+button('reload','Опитай отново','','primary')+'</div>'})
function orbit(canvas){
 const g=canvas.getContext('2d'),space=document.createElement('canvas'),p=space.getContext('2d')
 let w,h,scale,cx,cy,r,last=0,stars=[]
 const tau=Math.PI*2
 function glow(x,y,r,stops){
 const grad=p.createRadialGradient(x,y,0,x,y,r);for(const [stop,color] of stops)grad.addColorStop(stop,color)
 p.fillStyle=grad;p.fillRect(0,0,w,h)
 }
 function size(){
 const rect=canvas.getBoundingClientRect()
 w=rect.width;h=rect.height;if(!w||!h)return
 scale=Math.min(2,devicePixelRatio||1)
 canvas.width=space.width=w*scale;canvas.height=space.height=h*scale
 p.scale(scale,scale);g.scale(scale,scale)
 const login=canvas.closest('.sky')
 cx=login?w*.57:w*(w<480?.82:.735);cy=login?h*.44:h*.53;r=login?Math.min(w*.33,h*.29):Math.min(w*.24,h*.417)
 p.fillStyle='#0c1521';p.fillRect(0,0,w,h)
 glow(cx+r*.45,cy+r*.35,r*2.7,[[0,'#7752e8'],[.46,'#412c8566'],[1,'#29124300']])
 glow(cx-r*.65,cy-r*.58,r*2.35,[[0,'#63fceaaa'],[.32,'#14c2cf66'],[.77,'#08779314'],[1,'#00000000']])
 let seed=217
 const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 stars=[]
 for(let i=0;i<w*h/338;i++){
 const x=w*rand(),y=h*rand(),s=.2+rand()**5*1.35
 p.fillStyle='rgba(200,241,255,'+(.08+rand()*.65)+')';p.fillRect(x,y,s,s)
 if(s>1.3)stars.push([x,y,s])}
 for(let i=0;i<6500;i++){
 const a=rand()*tau,t=r*(1+rand()**3*.4)
 p.fillStyle='rgba(158,239,255,'+rand()*.26+')';p.fillRect(cx+t*Math.cos(a),cy+t*Math.sin(a),.8,.8)}
 const grad=p.createLinearGradient(cx-r,cy-r,cx+r,cy+r)
 ;['#eefff9','#50fff0','#215b88','#926aff','#ece2ff'].forEach((c,i)=>grad.addColorStop(i/4,c))
 p.beginPath();p.arc(cx,cy,r,0,tau);p.strokeStyle=grad
 for(const [a,b] of [[.06,34],[.13,18],[.25,8],[.8,3],[1,1]]){
 p.globalAlpha=a;p.lineWidth=b;p.stroke()}p.globalAlpha=1
 const sphere=p.createRadialGradient(cx+r*.06,cy+r*.06,r*.25,cx,cy,r)
 ;[[0,'#040813'],[.55,'#080e20'],[.86,'#0b1930'],[.97,'#10304a'],[1,'#183e5b']].forEach(z=>sphere.addColorStop(...z))
 p.fillStyle=sphere;p.fill()
 p.save();p.clip()
 glow(cx+r*.75,cy+r*.82,r,[[0,'#7653bebb'],[.46,'#4833a244'],[1,'#00000000']])
 for(let i=0;i<9000;i++){
 const x=rand()*2-1,y=rand()*2-1
 p.fillStyle='rgba(122,190,255,'+rand()*.095+')';p.fillRect(cx+x*r,cy+y*r,1.3,.65)}
 p.restore()
 glow(cx-r*.75,cy-r*.655,r*.74,[[0,'#ffffff'],[.045,'#d7ffff'],[.1,'#8efffaaa'],[.3,'#27ecfb44'],[1,'#00dfff00']])
 p.save();p.translate(cx,cy);p.rotate(-.38)
 for(let i=0;i<45;i++){
 const rad=r*(1.55+i*.013)
 p.beginPath();p.ellipse(0,0,rad,rad*.235,0,-1.01,Math.PI+1.01)
 p.strokeStyle=i===3||i===40?'#c4f9ff88':'rgba(148,185,255,'+(rand()*.16)+')'
 p.lineWidth=i===3?1.1:.55;p.stroke()}
 p.restore()
 }
 function paint(t){
 if(!canvas.isConnected)return
 if(canvas.clientWidth!==Math.round(w)||canvas.clientHeight!==Math.round(h))size()
 if(w&&h&&(!last||t-last>41)&&!document.hidden){
 last=t;g.drawImage(space,0,0,w,h)
 for(const [x,y,z] of stars){if(Math.hypot(x-cx,y-cy)<r)continue;g.globalAlpha=.4+.36*Math.sin(x+t/1100);g.fillStyle='white';g.fillRect(x-2,y,5,.65);g.fillRect(x,y-2,.65,5)}
 g.globalAlpha=1;g.save();g.translate(cx,cy);g.rotate(-.38)
 for(let i=0;i<3;i++){
 const a=t/(8600+i*2500)+i*2.1,rad=r*(1.59+i*.235),x=rad*Math.cos(a),y=rad*.235*Math.sin(a)
 if(y<0&&Math.hypot(x,y)<r)continue
 g.shadowBlur=14;g.shadowColor='#9bfff2';g.fillStyle=i?'#dabfff':'#ebfffb';g.beginPath();g.arc(x,y,i?2.3:3.3,0,tau);g.fill()}
 g.restore()
 }
 if(!layout?.reduce&&!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(paint)
 }
 size();paint(performance.now())
}
})()
