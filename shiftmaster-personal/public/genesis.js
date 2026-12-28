'use strict'
;(()=>{
const $=id=>document.getElementById(id),root=$('genesis'),sheet=$('sheet'),escape=x=>String(x??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';')
const paths={
 home:'M3 10 12 3l9 7v10H15v-7H9v7H3Z',schedule:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2m-8 3h2',earnings:'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h15V8M20 12h-5v4h5',apps:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',profile:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 1 1 16 0',
 bell:'M5 10a7 7 0 0 1 14 0v5l2 2H3l2-2zm5 10q2 2 4 0',search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0m-2 6 5 5',plus:'M12 4v16M4 12h16',next:'m9 6 6 6-6 6',prev:'m15 6-6 6 6 6',x:'M5 5l14 14M19 5 5 19',arrow:'M5 19 19 5M6 5h13v13',night:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',day:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',pay19:'M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6m-6 4h6',admin:'M12 2 3 6v5q1 7 9 11 8-4 9-11V6zM8 12l3 3 5-6',check:'m4 12 5 5L20 6',exit:'M10 4H4v16h6M9 12h12m-5-5 5 5-5 5',spark:'M10 3Q9 11 2 12q7 1 8 9 2-8 9-9-7-1-9-9ZM19 2v6m-3-3h6',graph:'M4 20v-6m6 6V7m6 13V4m5 16v-9',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',edit:'m4 16 13-13 4 4-13 13-5 1ZM14 6l4 4',other:'M3 12h18M12 3v18',team:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 20q1-6 7-6t7 6M17 5q6 4 0 7m1 3q4 1 4 5',tune:'M3 7h5m5 0h8M3 17h10m5 0h3M8 5h5v4H8zM13 15h5v4h-5z'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(paths[k]||paths.spark)+'"/></svg>'
const nav={home:'Начало',schedule:'График',earnings:'Заплати',apps:'Приложения',profile:'Профил'}
const iqKeys=["sim7", "orbit7", "paint7", "watch7", "hand7", "team7", "rank7", "owner7", "safe7", "diag7"]
const names={...{"sim7": "Симона · отчет и команди", "orbit7": "Eclipse · орбита", "paint7": "Календар Pro", "watch7": "Нощен дневник", "hand7": "С една ръка", "team7": "Колеги и чат", "rank7": "Нива и цели", "owner7": "Собственик", "safe7": "Защита и сесии", "diag7": "Диагностика"},...nav,users7:'Потребители',identity7:'Лични настройки',notifications:'Известия',pay19:'Фишове',admin:'Администрация',manage19:'Контрол на модулите',adminfull:'Системни настройки',twin19:'Digital Twin',desk19:'Работен плот',tools19:'Личен център',absolute20:'Absolute',worktools:'Работни инструменти',financetools:'Финансови инструменти',intelligence:'Статистика и отличия',mission18:'Операции',infinity:'Общност',quantum:'Личен календар и екип',shiftos:'Идентичност',evolution:'Планиране',beyond:'Анализи',focus:'Фокус',myspace:'Моето пространство',live:'На смяна',recovery:'Възстановяване',year:'Годишен отчет',studio:'Студио за уиджети',customize:'Теми на инструментите',chronicle:'Версии',migration:'Миграция',preferences:'Външен вид',account:'Данни за профила',advanced:'Разширен график',night7:'Нощен център',assist7:'Асистент',story7:'Моята година',phone7:'Режими',rights7:'Права и групи',finance7:'SHIFTOS Finance',more:'Лаборатория',find19:'Търсене'}
const jumps={night7:325,assist7:345,story7:372,phone7:339,rights7:355,finance7:375}
const groups={Intelligence:iqKeys,'Работа':['night7','assist7','worktools','advanced','live','focus','mission18'],'Финанси':['pay19','twin19','financetools','year','finance7'],'Лични':['notifications','tools19','story7','phone7','recovery','myspace','desk19'],'Екип и анализи':['infinity','quantum','intelligence','absolute20'],'Още инструменти':['beyond','evolution','shiftos','studio','customize','chronicle','more']}
const icons={notifications:'bell',adminfull:'admin',manage19:'tune',rights7:'admin',night7:'night',identity7:'profile',phone7:'tune',preferences:'tune',finance7:'earnings',infinity:'team',quantum:'team',year:'graph',intelligence:'graph',advanced:'schedule',live:'time',financetools:'earnings'}
const types={night:'Нощна',day:'Дневна',other:'Редовна',rest:'Почивка',vacation:'Отпуск',sick:'Болничен'}
const fmt=(x,options)=>new Intl.DateTimeFormat('bg-BG',{...options,timeZone:'Europe/Sofia'}).format(new Date(x)),iso=x=>new Date(x).toLocaleDateString('sv-SE',{timeZone:'Europe/Sofia'}),today=()=>iso(Date.now()),pad=x=>String(x).padStart(2,'0'),cap=s=>s[0].toUpperCase()+s.slice(1),dateTitle=x=>cap(fmt(x+'T12:00',{weekday:'long',day:'numeric',month:'long'})),money=x=>Number(x).toLocaleString('bg-BG',{minimumFractionDigits:2,maximumFractionDigits:2})+' €'
const plus=(day,n)=>iso(Date.parse(day+'T12:00Z')+n*86400000),monthTitle=m=>cap(fmt(m+'-01T12:00',{month:'long',year:'numeric'})).replace(' г.','')
const button=(a,t,k='',cls='',label='')=>'<button type="button" class="'+cls+'" data-g="'+a+'" data-k="'+escape(k)+'" '+(label?'aria-label="'+escape(label)+'"':'')+'>'+t+'</button>',go=(k,text,cls='')=>button('go',text||names[k],k,cls),ico=(a,i,label,k='')=>button(a,icon(i),k,'icon',label)
const logo='<div class="brand"><img src="/orbit.svg" alt="">SHIFT<span>OS</span><sup>7</sup></div>'
let requestId=0,ctx,d,F,me,layout,notices=[],m=today().slice(0,7),route='home',serial=0,hero,gate,ready=false,timeout,restore={},lastBase='home',authMode='login',showAll=false,selectedCat='',first=true
const on=k=>!F.off.includes(String(k))
function allowed(k){
 if(iqKeys.includes(k))return on(401+iqKeys.indexOf(k))&&(k!=='owner7'||me.is_owner)&&(k!=='paint7'||allowed('schedule'))&&(!['rank7','team7'].includes(k)||allowed('infinity'))
 if(['users7','rights7','admin','adminfull','manage19','migration'].includes(k)&&!me.is_admin)return false
 if(jumps[k])return on(jumps[k])
 if(k==='advanced')k='schedule';if(k==='more')return true
 if(k==='identity7')k='profile'
 if(k==='advanced'&&!allowed('schedule'))return false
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
 root.innerHTML='<section class="welcome"><div class="sky"><canvas id="eclipse"></canvas>'+logo+'<div class="tag"><small>SHIFTOS 7.0 / SINGULARITY</small><h1>Твоето време.<br>Твоят ритъм.</h1></div></div><div class="entry"><form id="auth7"><small>SHIFTOS ID</small><h2>'+(maint?'Поддръжка':lock?'Отключване':reg?'Нов профил':'Добре дошъл')+'</h2>'+(maint?'<p>'+escape(gate.message)+'</p>'+button('reload','Провери отново','','primary')+button('auth','Вход за администратор','login'):((lock?'':formField('username','Потребителско име','','text','required maxlength="32" autocomplete="username"'))+formField('password','Парола','','password','required autocomplete="'+(reg?'new-password':'current-password')+'"')+(reg?choice('position','Длъжност',{forecourt:'Външен служител',cashier:'Касиер'},'forecourt'):'')+'<button class="primary">'+(lock?'Отключи':reg?'Регистрация':'Вход')+icon('next')+'</button>'+(lock?button('logout','Изход'):button('auth',reg?'Имам профил':'Създай профил',reg?'login':'register','link'))))+'<p id="error7" role="alert"></p></form></div></section>'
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
 quickIQ()+'<div class="dashboard"><section class="hero"><canvas id="eclipse" style="filter:hue-rotate('+tintIQ()+'deg)"></canvas>'+(on(402)?button('iq','','open','iqplanet','Команден център'):'')+'<div class="heroInfo"><small><i class="pulse"></i>'+(d.current?'В МОМЕНТА':s?'СЛЕДВАЩА СМЯНА':'ГРАФИК')+'</small><h2>'+(s?types[s.kind]+' смяна':'Свободно време')+'</h2><p>'+(s?(y===t?'Днес':y===plus(t,1)?'Утре':y===plus(t,-1)?'Вчера':fmt(y+'T12:00',{day:'numeric',month:'short'}))+' · '+s.starts_at.slice(11,16)+' – '+s.ends_at.slice(11,16):'Нямаш предстоящи смени.')+'</p>'+(s?'<div class="count"><span>'+(d.current?'До края':'До началото')+'</span><strong id="counter"></strong></div>':go('schedule','Към графика '+icon('arrow'),'ghost'))+'</div>'+(s?button('day',icon('arrow'),y,'round','Виж смяната')+(d.current&&on(342)&&!ctx.confirmed.includes(s.id)?button('confirm',icon('check')+' Потвърди',s.id,'confirmHome'):''):'')+'</section>'+
 (!(on(409)&&prefs().mask)&&!layout.hidden.includes('income')&&allowed('earnings')?'<section class="panel income">'+h('Доходи',go('earnings',icon('arrow'),'icon'))+'<p>'+monthTitle(m)+'</p><strong>'+money(total)+'</strong><span>'+(d.pay.actual!=null?'Получена заплата':'Прогноза по график')+'</span>'+chart()+'<div class="between"><b>'+d.shifts.length+' смени</b><b>'+d.pay.hours+' ч</b></div></section>':'')+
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
function basicSchedule(){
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
 return title('Профил')+strip7(['identity7','intelligence','notifications'].filter(allowed).map(x=>go(x,({identity7:'Настройки',intelligence:'Отличия',notifications:'Известия'})[x])).join(''))+'<div class="split"><div>'+section('Моят профил','<div class="user">'+avatar()+'<div><h2>'+escape([me.first_name,me.last_name].join(' ').trim()||me.username)+'</h2><p>@'+escape(me.username)+(me.is_admin?' · Администратор':'')+'</p></div></div><form id="names7">'+formField('first_name','Име',me.first_name)+formField('last_name','Фамилия',me.last_name)+'<button class="primary">Запази</button></form>')+section('Настройки',tile('account','Снимка и сигурност')+tile('preferences')+(me.is_admin?tile('admin'):'')+tile('lock','Заключи приложението','lock')+tile('exit','Изход','logout'))+'</div>'+section('Ставки и известия','<form id="rates7">'+formField('hourly_rate','Ставка €/час',ctx.rates.hourly_rate,'number','step="0.01" min="0" required')+formField('night_credit','Отчетни часове за нощна',ctx.rates.night_credit,'number','step="0.01" min="0" max="24" required')+choice('holiday_mode','Празничен труд',{multiplier:'Множител',add_hour:'Добавка на час'},ctx.rates.holiday_mode)+formField('holiday_value','Стойност',ctx.rates.holiday_value,'number','step="0.01" required')+choice('reminder_minutes','Напомняне',{0:'Изключено',15:'15 мин',30:'30 мин',60:'1 час',120:'2 часа',720:'12 часа',1440:'24 часа'},ctx.rates.reminder_minutes)+'<button class="primary">Запази</button></form><p>Ставките с начална дата имат предимство пред базовата ставка.</p>'+tile('mission18','Ставки по период'))+'</div>'
}
function preferences(){
 const check=(name,k,t,yes)=>'<label class="tick"><input type="checkbox" name="'+name+'" value="'+k+'" '+(yes?'checked':'')+'>'+escape(t)+'</label>'
 const keys=Object.values(groups).flat().filter(allowed)
 return title('Външен вид')+'<form id="prefs7"><div class="split">'+section('Тема',choice('accent','Акцент',{mint:'Мента',ice:'Лед',iris:'Ирис',gold:'Кехлибар'},layout.accent)+check('oled','yes','AMOLED черно',layout.oled)+check('reduce','yes','Ограничени анимации',layout.reduce)+h('Начало')+Object.entries({income:'Доходи',week:'Седмица',quick:'Бърз достъп',upcoming:'Предстоящи смени'}).map(([k,t])=>check('show',k,t,!layout.hidden.includes(k))).join(''))+section('Приложения','<p>Видимост и бърз достъп на началния екран</p>'+keys.map(k=>'<div class="pair">'+check('show',k,names[k],!layout.hidden.includes(k))+check('shortcut',k,'Бърз',layout.shortcuts.includes(k))+'</div>').join(''))+'</div><button class="primary sticky">Запази изгледа</button></form>'
}
function search(q){
 const words=q.toLowerCase().trim().split(/\s+/),match=s=>words.every(w=>matches(s,w))
 let rows=Object.entries(names).filter(([k,t])=>allowed(k)&&match(t+' '+k)&&k!=='find19').map(([k])=>tile(k))
 if(match('app lock заключване заключи pin'))rows.unshift(tile('lock','App Lock · Заключи','lock'))
 if(match('потвърди смяна confirm shift'))rows.unshift(tile('check','Потвърди смяна','choose'))
 if(q.trim())for(const [k,t] of Object.entries(F.modules)){
 if(!on(k)||!match(k+' '+t))continue
 if(+k===411){if(on(411)&&allowed('schedule'))rows.push(tile('schedule','Календар Ultra'));continue}
 if(+k>=401&&+k<=410){if(allowed(iqKeys[k-401]))rows.push(tile(iqKeys[k-401]));continue}
 if(+k>=316)rows.push(button('jump',escape(k+' · '+t),k,'result'))
 else if(+k){const dest=+k===311?'twin19':+k===296?'find19':+k>=291&&+k<=293?'desk19':+k<276||+k===312?'pay19':'tools19';if(allowed(dest))rows.push(tile(dest,k+' · '+t))}
 else if(k.startsWith('view_')&&names[k.slice(5)])rows.push(tile(k.slice(5),t))
 }
 for(const s of d.shifts)if(match(s.starts_at+' '+types[s.kind]+' '+s.note))rows.push(rowShift(s))
 return rows.join('')||'<p>Няма съвпадения.</p>'
}
async function admin(){
 const data=await api('absolute20/admin')
 return title('Admin Center')+'<div class="split">'+section('Управление',links73(['owner7','diag7'])+[tile('users7'),tile('manage19','Модули · '+Object.keys(F.modules).length),tile('rights7','Права, групи и графици'),tile('adminfull','Системни инструменти'),tile('migration')].join(''))+section('Състояние',pair('Профили',data.users.length)+pair('Спрени модули',data.global.length)+pair('Групи',Object.keys(data.groups).length)+pair('Копия на настройки',data.history.length)+pair('HTTP грешки в дневника',data.errors.length))+'</div>'
}
async function migration(){
 const x=await api('g7/migration')
 return title('Миграция')+section('Проверено · '+new Date(x.stamp).toLocaleString('bg-BG'),'<p>'+escape(x.backup||'Нова база данни')+'</p>'+Object.entries(x.after).map(([k,n])=>pair(({shifts:'Смени',users:'Профили',p19:'Фишове и документи',personal_salary:'Заплати',admins:'Администратори',settings:'Настройки',p19_switch:'Превключватели',abs20:'Absolute',calendar_absences:'Отсъствия',v41_shift_meta:'Потвърждения'})[k]||k,(x.before[k]??'—')+' → '+n+' ✓')).join(''))
}
function controls(){
 let category=selectedCat||'Всички'
 const q=$('modQ')?.value?.trim().toLowerCase()||''
 return Object.entries(F.modules).filter(([k,t])=>(k+' '+t).toLowerCase().includes(q)).filter(([k])=>category==='Всички'||category===(+k>=401?'Intelligence':+k>=355&&+k<=364?'Админ':+k>=316?'Absolute':+k?'Фишове и лични':'Основни')).map(([k,t])=>button('flag','<span>'+escape(t)+'<small>'+escape(k)+'</small></span><i class="switch '+(F.globalOff.includes(k)?'':'yes')+'"></i>',k,'flag')).join('')||'<p>Няма съвпадения.</p>'
}
function manager(){
 if(!['Основни','Фишове и лични','Absolute','Intelligence','Админ'].includes(selectedCat))selectedCat=''
 return title('Модули')+'<div class="panel"><input type="search" class="query" placeholder="Име или номер" id="modQ"><div class="chips">'+['','Основни','Фишове и лични','Absolute','Intelligence','Админ'].map(k=>button('modcat',k||'Всички',k,selectedCat===k?'sel':'')).join('')+'</div><p>Глобален режим · личните ограничения и планираните промени се управляват отделно.</p><div id="controls">'+controls()+'</div></div>'
}
function oldNotices(){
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
 openDate73(y)
 if(route==='schedule'&&on(411)&&U){
 const mark=U.marks.find(x=>x.date===y)
 $('sheetErr').insertAdjacentHTML('beforebegin',ub('mark:'+y,escape(mark?.label||'Бележка и цвят'),'link')+(shift7(y).length===1?ub('alt:'+y,'Предложи преместване','link'):''))
 }
}
function openDate73(y){
 const list=d.shifts.filter(s=>s.starts_at.startsWith(y))
 if(list.length>1)return panel(dateTitle(y),list.map(rowShift).join(''))
 editor(y,list[0])
}
function modalSearch(){
 panel('Търсене','<input class="query" id="query7" placeholder="Модул, смяна, действие…"><div id="results7">'+search('')+'</div>'+go('find19','Разширено търсене','link'));$('query7').focus()
}
const iqBtn=(k,t,c='')=>button('iq',t,k,c),iqList=keys=>'<div class="library">'+keys.filter(k=>allowed(k)&&!layout.hidden.includes(k)).map(k=>tile(k)).join('')+'</div>'
let strokeIQ=null
const iqKey=()=> 'iq702:'+me.id+':'+me.username
const prefs=()=>JSON.parse(localStorage.getItem(iqKey())||'{}')
const saveIQ=x=>localStorage.setItem(iqKey(),JSON.stringify({...prefs(),...x}))
function latin(s){
 const abc='a b v g d e zh z i i k l m n o p r s t u f h c ch sh sht u y i e yu ya'.split(' ')
 return s.toLowerCase().replace(/[а-я]/g,x=>abc[x.charCodeAt(0)-1072]).replace(/6/g,'sh').replace(/4/g,'ch').replace(/q/g,'ya').replace(/j/g,'zh')
}
function matches(s,w){
 if(s.toLowerCase().includes(w))return true
 if(/\d/.test(w)&&!/[a-z]/i.test(w))return false
 const a=latin(s),b=latin(w)
 if(a.includes(b))return true
 return b.length>4&&a.split(/\W+/).some(t=>{
  if(Math.abs(t.length-b.length)>1)return false
  let i=0;while(i<t.length&&t[i]===b[i])i++
  return t.slice(i+(t.length>=b.length))===b.slice(i+(b.length>=t.length))
 })
}
function briefIQ(){
 const s=d.shifts,n=s.filter(x=>x.kind==='night'),pending=s.filter(x=>Date.parse(x.starts_at)<=Date.now()&&!ctx.confirmed.includes(x.id))
 const free=d.time.freeDays.filter(y=>y>=today()&&!ctx.days.some(x=>x.date===y&&x.kind!=='rest'))
 const next=d.current||d.next
 const rows=[['Смяна',next?types[next.kind]+' · '+next.starts_at.replace('T',' '):'Няма предстояща'],['Общо смени',s.length],['Нощни',n.length],['Отчетни часове',d.pay.hours],['За потвърждение',pending.length],['Свободни дати в месеца от днес',free.map(y=>y.slice(8)).join(', ')||'—']]
 const weekends=free.filter(y=>new Date(y+'T12:00Z').getUTCDay()===6&&free.includes(plus(y,1)))
 if(weekends.length)rows.push(['Свободен уикенд',weekends[0]+' – '+plus(weekends[0],1)])
 const gaps=s.slice(1).map((x,i)=>(Date.parse(x.starts_at)-Date.parse(s[i].ends_at))/3600000)
 if(gaps.length)rows.push(['Най-кратка почивка',Math.round(Math.min(...gaps)*100)/100+' ч'])
 if(allowed('earnings')&&!(on(409)&&prefs().mask)){
  rows.push(['По график',money(d.pay.expected)])
  if(d.pay.actual!=null)rows.push(['Въведено плащане',money(d.pay.actual)],['Разлика',money(d.pay.actual-d.pay.expected)])
 }
 if(n.length>1){const gap=Math.round((Date.parse(n.at(-1).starts_at)-Date.parse(n[0].starts_at))/(n.length-1)/86400000);if(gap)rows.push(['Следваща нощна по среден интервал (прогноза)',plus(n.at(-1).starts_at.slice(0,10),gap)])}
 return {rows,pending,free}
}
const iqText=()=>monthTitle(m)+'\n'+briefIQ().rows.map(r=>r.join(' · ')).join('\n')
const rulesIQ={night:'При активна нощна',work:'При активна смяна',free:'Извън смяна',pending:'При непотвърдени смени',always:'Винаги'}
function quickIQ(){
 const {rule,target}=prefs()
 if(!on(401)||!target||!Object.hasOwn(names,target)||!allowed(target)||!({night:d.current?.kind==='night',work:d.current,free:!d.current,pending:briefIQ().pending.length,always:true})[rule])return ''
 return go(target,icon('spark')+escape(names[target]),'link')
}
const optsIQ=(obj,x)=>Object.entries(obj).map(([v,t])=>'<option value="'+escape(v)+'" '+(x===v?'selected':'')+'>'+escape(t)+'</option>').join('')
let draft={},past=[],brush='day',draftMonth='',planIQ
const iqHours=()=>+fmt(Date.now(),{hour:'2-digit',hourCycle:'h23'})
function tintIQ(){
 const p=prefs(),hr=iqHours()
 return !on(402)||!p.auto?0:(d.current?.kind==='night'?52:hr<7||hr>=19?33:hr<10?-21:0)+[0,-9,12,22][Math.floor((new Date().getMonth()+1)%12/3)]
}
function gridIQ(){
 const start=m+'-01',offset=(new Date(start+'T12:00Z').getUTCDay()+6)%7
 let html='<div class="iqgrid'+(prefs().draw?' draw':'')+'">'+weekdays.map(x=>'<small>'+x+'</small>').join('')+'<span></span>'.repeat(offset)
 for(let y=start;y.startsWith(m);y=plus(y,1)){
  const s=d.shifts.find(x=>x.starts_at.startsWith(y))||ctx.days.find(x=>x.date===y)
  html+='<button type="button" data-g="iq" data-k="date-'+y+'" class="'+(draft[y]||'')+'" '+(s?'disabled':'')+'>'+Number(y.slice(-2))+'<small>'+(s?types[s.kind]?.[0]||'×':draft[y]==='day'?'Д':draft[y]?'Н':'·')+'</small></button>'
 }
 return html+'</div><p>'+Object.keys(draft).length+' смени · '+Object.keys(draft).length*12+' ч по график</p>'
}
function rememberIQ(){past=[...past.slice(-39),{...draft}]}
function changeIQ(y){if(draft[y]===brush||brush==='erase')delete draft[y];else draft[y]=brush}
const logKey=()=>d.current?.starts_at.slice(0,10)||plus(today(),iqHours()<7?-1:0)
async function hub(k){
 const p=prefs(),br=briefIQ(),wrap=body=>title(names[k],['sim7','paint7','rank7'].includes(k)?period():'')+'<div class="iq">'+body+'</div>'
 const chips=body=>'<div class="chips">'+body+'</div>'
 const toggles=obj=>Object.entries(obj).map(([v,t])=>iqBtn('toggle-'+v,t+' · '+(p[v]?'Вкл':'Изкл'),p[v]?'sel':'')).join('')
 if(k==='sim7')return wrap('<div class="split">'+section('Попитай Симона','<input class="query" id="askIQ" placeholder="Кога почивам? / potvurdi smqna">'+chips(iqBtn('voice','Микрофон')+iqBtn('read','Прочети отчета')+iqBtn('copy','Копирай')+iqBtn('download','Отчет ↓'))+'<p>Локални правила и търсене. Гласът може да се обработва от услугата на браузъра.</p><div id="replyIQ">'+br.rows.map(r=>pair(...r)).join('')+(br.pending.length?button('choose','Потвърди смяна','','link'):go('schedule'))+'</div>')+section('Автоматичен пряк път','<p>Показва се на началния екран при изпълнение на условието.</p><select id="ruleIQ">'+optsIQ(rulesIQ,p.rule)+'</select><select id="targetIQ">'+optsIQ({'':'Изключен',...Object.fromEntries(iqKeys.filter(allowed).map(x=>[x,names[x]])),schedule:'График',notifications:'Известия'},p.target)+'</select>'+iqBtn('rule','Запази','primary'))+'</div>')
 if(k==='orbit7')return wrap(section('Eclipse · 02',chips(toggles({auto:'Цвят по час, сезон и смяна',still:'Статична орбита',slow:'Бавна орбита'}))+iqBtn('open','Команден център','primary')))
 if(k==='paint7'){
  if(m!==draftMonth){draftMonth=m;draft={};past=[]}
  return wrap('<div class="split">'+section('Рисувай с докосване',chips(['day','night','erase'].map((x,i)=>iqBtn('brush-'+x,['Дневна','Нощна','Гума'][i],brush===x?'sel':'')).join(''))+'<div id="gridIQ">'+gridIQ()+'</div>'+chips(iqBtn('toggle-draw',p.draw?'Рисуване с плъзгане · Вкл':'Рисуване с плъзгане · Изкл')+iqBtn('undo','Назад')+iqBtn('clear','Изчисти')+iqBtn('preview','Провери','primary')))+section('Цикъл от избран ден','<input type="number" id="fromIQ" min="1" max="31" value="1"><input id="patternIQ" value="ДДДННН---"><p>Д 07–19 · Н 19–07 · тире за пропуск. Нов цикъл заменя черновата.</p>'+iqBtn('cycle','Попълни до края')+(on(345)?'<hr><p>Снимка към сървъра за разчитане. Провери редовете във формат 15 Д или 16 Н.</p><input type="file" id="scanIQ" accept="image/*">'+iqBtn('scan','Разчети')+'<textarea id="rawIQ" placeholder="15 Д"></textarea>'+iqBtn('parse','Добави редовете'):'') )+'</div>')
 }
 if(k==='watch7'){
  const entries=p.logDate===logKey()?p.log||[]:[]
  return wrap(section('Нощен дневник · '+logKey().slice(0,10),'<p>На това устройство · последните 50 записа за смяната</p>'+chips(['Обход','Проверка','Почивка','Предаване'].map(t=>iqBtn('log-'+t,t)).join(''))+'<input id="noteIQ" maxlength="160" placeholder="Бележка за следващата смяна">'+chips(iqBtn('note','Запиши')+iqBtn('copyLog','Копирай')+iqBtn('undoLog','Върни последния'))+entries.map(x=>'<p>'+escape(x)+'</p>').join('')+go('night7','Нощен център','link')))
 }
 if(k==='hand7')return wrap(section('С една ръка',chips(toggles({swipe:'Плъзгане за смяна на месец',dock:'Плаващ бутон',left:'Лява ръка',large:'Големи бутони'}))+'<p>Плъзни върху календара.</p>'+go('preferences')))
 if(k==='team7'||k==='rank7'){
  const z=await api('v6/infinity/home')
  if(k==='team7')return wrap(section('Моите контакти','<input class="query" id="peerIQ" placeholder="Име или потребител">'+z.peers.map(x=>iqBtn('chat-'+x.id,escape(x.name+' · @'+x.username),'tile')).join('')+(!z.peers.length?'<p>След приемане на поканата контактите се появяват тук.</p>':'')+go('infinity','Покани и профили','link')))
  const goal=p.goal||15
  return wrap(section('Ниво '+z.level+' · '+z.xp+' XP',pair('Потвърдени през месеца',ctx.confirmed.length+' / '+goal)+'<progress max="'+goal+'" value="'+ctx.confirmed.length+'"></progress>'+chips([10,15,18,20,22].map(n=>iqBtn('goal-'+n,n+' смени',n===goal?'sel':'')).join(''))+z.collectibles.map(x=>pair(escape(x.title),x.earned?escape(x.icon):'Заключено')).join('')+go('infinity')))
 }
 if(k==='owner7'){
  const a=await api('iq/owner')
  return wrap(section('Eclipse · собственик',[['Профили',a.users],['С активна сесия',a.active],['Смени',a.shifts],['Памет',a.memory+' MB'],['База данни',(a.storage/1048576).toFixed(2)+' MB'],['Стартиран преди',a.uptime+' сек']].map(x=>pair(...x)).join('')+iqList(['manage19','users7','migration','adminfull'])))
 }
 if(k==='safe7'){
  const a=await api('iq/sessions')
  return wrap(section('Сесии · изтичат на',a.map(x=>pair((x.current?'Тук':'Друго устройство')+(x.locked?' · заключено':''),new Date(x.expires_at).toLocaleString('bg-BG'))).join('')+chips(button('lock','Заключи')+iqBtn('revoke','Изход от останалите')+toggles({mask:'Скрий сумата на таблото'})+iqBtn('wipe','Изчисти локалните настройки и дневника'))))
 }
 const t=performance.now(),health=await (await fetch('/health',{cache:'no-store'})).json(),ms=Math.round(performance.now()-t),space=await navigator.storage?.estimate?.()
 return wrap(section('Диагностика',[['Сървър',health.ok?'Online':'Проблем'],['Версия',escape(health.version)],['Заявка',ms+' ms'],['Екран',innerWidth+' × '+innerHeight],['Локални данни',space?Math.round(space.usage/1024)+' KB':'—'],['Service Worker',navigator.serviceWorker?.controller?'Активен':'—'],['Глас',window.SpeechRecognition||window.webkitSpeechRecognition?'Да':'—'],['Изключени модули',F.off.length]].map(x=>pair(...x)).join('')+chips(iqBtn('refresh','Провери пак')+toggles({eco:'Икономична анимация'}))))
}
async function iqAction(k,b){
 const p=prefs(),v=k.split('-').slice(1).join('-'),value=id=>$(id).value.trim()
 if(k==='open')return panel('Eclipse · 02',iqList(iqKeys)+iqList(['schedule','notifications','preferences']))
 if(k.startsWith('toggle-'))saveIQ({[v]:!p[v]})
 else if(k==='rule'){saveIQ({rule:value('ruleIQ'),target:value('targetIQ')});toast('Запазено')}
 else if(k==='voice'){
  const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
  if(!Speech)throw Error('Браузърът не поддържа гласово търсене.')
  const r=new Speech();r.lang='bg-BG';r.onresult=e=>{if($('askIQ')){$('askIQ').value=e.results[0][0].transcript;$('askIQ').dispatchEvent(new Event('input',{bubbles:true}))}};r.onerror=()=>toast('Не чух командата. Провери микрофона.');r.start();return toast('Слушам…')
 }
 else if(k==='download'){
  const url=URL.createObjectURL(new Blob([iqText()],{type:'text/plain;charset=utf-8'}))
  const a=document.createElement('a');a.href=url;a.download='SHIFTOS-'+m+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);return
 }
 else if(k==='read'){
  if(!window.speechSynthesis)throw Error('Липсва синтез на реч.')
  const t=new SpeechSynthesisUtterance(iqText());t.lang='bg-BG';speechSynthesis.cancel();return speechSynthesis.speak(t)
 }
 else if(k==='copy'||k==='copyLog'){await navigator.clipboard.writeText(k==='copy'?iqText():p.logDate===logKey()?(p.log||[]).join('\n'):'');return toast('Копирано')}
 else if(k.startsWith('goal-'))saveIQ({goal:+v})
 else if(k==='wipe'){if(!await confirm73('Изтриване на настройките и дневника на Intelligence от това устройство?'))return;localStorage.removeItem(iqKey())}
 else if(k==='revoke'){if(!await confirm73('Изход от всички други сесии?'))return;await api('iq/revoke',{})}
 else if(k==='note'||k==='undoLog'||k.startsWith('log-')){
  const log=p.logDate===logKey()?p.log||[]:[]
  if(k==='undoLog')log.shift()
  else{const msg=v||value('noteIQ');if(!msg)return;log.unshift(fmt(Date.now(),{hour:'2-digit',minute:'2-digit'})+' · '+msg)}
  saveIQ({logDate:logKey(),log:log.slice(0,50)})
 }
 else if(k.startsWith('chat-')){
  const msgs=await api('v6/infinity/messages/'+v)
  return panel('Разговор','<div class="iqthread">'+msgs.slice(-20).map(x=>'<p><b>'+(x.sender===me.id?'Аз':'Колега')+'</b> · '+escape(x.body)+'</p>').join('')+'</div><textarea maxlength="1500" id="msgIQ"></textarea>'+iqBtn('send-'+v,'Изпрати','primary'))
 }
 else if(k.startsWith('send-')){await api('v6/infinity/messages/'+v,{body:value('msgIQ')});return iqAction('chat-'+v)}
 else if(k==='scan'){
 const file=$('scanIQ').files[0];if(!file)throw Error('Избери снимка')
 const img=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(1,1700/Math.max(img.width,img.height))
 c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close()
 let image=''
 for(let q=.9;q>.18;q-=.12){image=c.toDataURL('image/jpeg',q).split(',')[1].replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');if(image.length<475000)break}
 if(image.length>=475000)throw Error('Изрежи по-малка област')
 $('rawIQ').value=(await api('omega18/scan',{image})).text
 return
 }
 else if(k==='preview'){
  planIQ=Object.entries(draft).sort().map(([date,kind])=>({date,kind}))
  if(!planIQ.length)throw Error('Избери смени.')
  if(on(411))return preview7('add',planIQ.map(x=>preset7(x.date,x.kind)))
  const z=await api('iq/plan',{rows:planIQ,preview:true})
  return panel('Проверени смени · '+z.rows.length,z.rows.map(x=>pair(x.start.replace('T',' '),x.end.replace('T',' '))).join('')+iqBtn('commit','Запази всички','primary'))
 }
 else if(k==='commit'){await api('iq/plan',{rows:planIQ,preview:false});past=[];draft={};toast('Записано');return refresh()}
 else if(route==='paint7'){
  if(k.startsWith('brush-')){brush=v;for(const x of b.parentNode.children)x.classList.toggle('sel',x===b);return}
  if(k==='undo'){if(past.length)draft=past.pop()}
  else{
   rememberIQ()
   if(k==='clear')draft={}
   if(k.startsWith('date-'))changeIQ(v)
   if(k==='cycle'){
    const n=Number(value('fromIQ')),pattern=value('patternIQ').toUpperCase()
    if(!Number.isInteger(n)||n<1||n>new Date(+m.slice(0,4),+m.slice(5),0).getDate()||!/^[ДНDN-]{1,31}$/.test(pattern))throw Error('Провери деня и цикъла.')
    draft={}
    for(let i=0,y=m+'-'+pad(n);y.startsWith(m);i++,y=plus(y,1)){
     const a=pattern[i%pattern.length]
     if(a!=='-'&&!d.shifts.some(s=>s.starts_at.startsWith(y))&&!ctx.days.some(s=>s.date===y))draft[y]=/[ДD]/.test(a)?'day':'night'
    }
   }
   if(k==='parse'){
    let count=0
    for(const line of value('rawIQ').toUpperCase().split('\n')){
     const x=line.trim().match(/^(\d{1,2})\s+([ДНDN])$/)
     if(!x)continue
     const y=m+'-'+pad(+x[1])
     if(document.querySelector('#gridIQ [data-k="date-'+y+'"]:enabled')){draft[y]=/[ДD]/.test(x[2])?'day':'night';count++}
    }
    toast('Добавени редове · '+count)
   }
  }
  $('gridIQ').innerHTML=gridIQ();return
 }
 return k==='refresh'?refresh():render(scrollY)
}
document.addEventListener('input',e=>{
 const q=e.target.value||''
 if(e.target.id==='peerIQ')for(const el of document.querySelectorAll('[data-k^="chat-"]'))el.hidden=!matches(el.textContent,q.toLowerCase())
 if(e.target.id==='askIQ'){
  const s=latin(q),rows=briefIQ().rows,i=/uikend|weekend/.test(s)?rows.findIndex(x=>x[0]==='Свободен уикенд'):/pochiv|svobod/.test(s)?5:/sledva|koga|sega/.test(s)?0:/kolko.*nosht/.test(s)?2:/chas/.test(s)?3:-1
  $('replyIQ').innerHTML=!q?rows.map(r=>pair(...r)).join(''):i>=0?pair(...rows[i]):search(q)
 }
})
document.addEventListener('click',e=>{if(e.detail>0&&e.target.closest('.iqgrid.draw button'))e.stopImmediatePropagation()},true)
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest('.iqgrid.draw button:enabled')
 if(!b||!e.isPrimary||e.button!==0)return
 const grid=b.parentElement
 strokeIQ={grid,first:b,seen:new Set(),id:e.pointerId}
 grid.setPointerCapture(e.pointerId)
})
document.addEventListener('pointermove',e=>{
 const st=strokeIQ
 if(!st||st.id!==e.pointerId)return
 const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('.iqgrid.draw button:enabled')
 if(!b||(!st.seen.size&&b===st.first))return
 if(!st.seen.size)rememberIQ()
 for(const el of [st.first,b]){
  if(st.seen.has(el))continue
  st.seen.add(el)
  const y=el.dataset.k.slice(5)
  if(brush==='erase')delete draft[y];else draft[y]=brush
  el.className=draft[y]||''
  el.querySelector('small').textContent=draft[y]?brush==='day'?'Д':'Н':'·'
 }
})
function finishIQ(e){
 const st=strokeIQ
 if(!st||e.pointerId!==st.id)return
 strokeIQ=null
 if(!st.seen.size&&e.type==='pointerup'){rememberIQ();changeIQ(st.first.dataset.k.slice(5))}
 if($('gridIQ'))$('gridIQ').innerHTML=gridIQ()
}
document.addEventListener('pointerup',finishIQ)
document.addEventListener('pointercancel',finishIQ)
let swipeIQ
document.addEventListener('touchstart',e=>{
 swipeIQ=ready&&e.touches.length===1&&e.target.closest('.calendar,.iqgrid:not(.draw)')&&on(405)&&prefs().swipe?e.touches[0]:null
},{passive:true})
document.addEventListener('touchend',e=>{
 if(!swipeIQ)return
 const dx=e.changedTouches[0].clientX-swipeIQ.clientX,dy=e.changedTouches[0].clientY-swipeIQ.clientY
 swipeIQ=null
 if(Math.abs(dx)>75&&Math.abs(dy)<35)changePeriod(plus(m+'-01',dx<0?31:-1).slice(0,7)).catch(error)
},{passive:true})

let observer73
let U,view7='month',anchor7=today(),select7=false,picked7=new Set(),hidden7=new Set(),span7=2,proposal7,drag7,hold7,ignore7=0
const ub=(k,t,c='')=>button('ultra',t,k,c)
const strip7=s=>'<div class="chips strip7">'+s+'</div>'
const y7=s=>s.starts_at.slice(0,10)
const shift7=y=>U.index?(U.index.get(y)||[]):U.shifts.filter(s=>y7(s)===y)
const offset7=(month,n)=>new Date(Date.UTC(+month.slice(0,4),+month.slice(5)-1+n,1)).toISOString().slice(0,7)
const days7=month=>Array.from({length:new Date(+month.slice(0,4),+month.slice(5),0).getDate()},(_,i)=>month+'-'+pad(i+1))
const fmt7=s=>s.starts_at.replace('T',' ')+' → '+(s.ends_at.slice(0,10)===y7(s)?s.ends_at.slice(11):s.ends_at.replace('T',' '))
const line7=s=>pair(types[s.kind],fmt7(s))
function cell7(y,mini){
 const a=shift7(y),k=(a[0]||U.days.find(x=>x.date===y))?.kind,tag=U.marks.find(x=>x.date===y),visible=k&&!hidden7.has(k)
 return '<button type="button" class="daybox '+(visible?k:'')+(y===today()?' today':'')+(picked7.has(y)?' chosen7':'')+'" data-g="ultra" data-k="date:'+y+'" data-y="'+y+'" draggable="'+(a.length===1&&!mini)+'" aria-label="'+escape(y+' '+(visible?types[k]:'')+' '+(tag?.label||''))+'" title="'+escape(tag?.label||y)+'"><b>'+Number(y.slice(-2))+'</b>'+(mini?'':'<small>'+(visible?types[k][0]+(a.length>1?'×'+a.length:''):'')+'</small>')+(tag&&!hidden7.has('tag')?'<i style="background:'+escape(tag.color)+'"></i>':'')+'</button>'
}
function grid7(month,mini=false,week=false){
 const dates=days7(month),gap=(new Date(month+'-01T12:00Z').getUTCDay()+6)%7
 const first=plus(anchor7,-((new Date(anchor7+'T12:00Z').getUTCDay()+6)%7))
 return '<div class="calendar cal7 '+(mini?'micro7':'')+'">'+weekdays.map(x=>'<span>'+x+'</span>').join('')+(week?'':'<div></div>'.repeat(gap))+(week?Array.from({length:7},(_,i)=>plus(first,i)):dates).map(y=>cell7(y,mini)).join('')+'</div>'
}
function calendarBody7(){
 const multi=view7==='year'||view7==='flow',week=view7==='week'
 const list=U.shifts.filter(s=>picked7.has(y7(s)))
 const menu=strip7(Object.entries({month:'Месец',week:'Седмица',year:'Година',flow:'Поток'}).map(([v,t])=>ub('view:'+v,t,view7===v?'sel':'')).join('')+button('ultra',icon('tune')+'<span>Слоеве</span>','layers','layers73','Слоеве'))
 const selected=strip7(ub('select',select7?'Готово · '+picked7.size:'Избери',select7?'sel':'')+ub('tools','Планер')+(allowed('paint7')?go('paint7','Рисувай'):'')+(select7?ub('all','Цял месец')+ub('reset','Изчисти')+ub('batch','Действия · '+picked7.size,'primary'):''))
 const bar=h(period(),button('today','Днес','','link'))+'<div class="mode73">'+menu+'</div><div class="actions73">'+selected+'</div>'
 const side=section(select7?'Избрани смени · '+list.length:d.shifts.length+' смени · '+d.pay.hours+' ч',strip7(ub('history','История')+ub('trash','Кошче')+ub('versions','Версии'))+U.marks.filter(x=>x.date.startsWith(m)&&!hidden7.has('tag')).map(x=>ub('mark:'+x.date,escape(x.date.slice(-2)+' · '+x.label),'result')).join('')+((select7?list:d.shifts).filter(s=>!hidden7.has(s.kind)).map(s=>ub('date:'+y7(s),pair(types[s.kind],fmt7(s)),'result')).join('')||empty7('Няма смени за показване. Избери дата в календара.')))
 if(multi){
 const year=view7==='year',months=Array.from({length:year?12:span7},(_,i)=>offset7(year?m.slice(0,4)+'-01':m,i)).filter(x=>x.startsWith('20'))
 return '<section class="panel bar73">'+bar+'</section><div class="'+(year?'wall7':'flow7')+'">'+months.map(x=>section(ub('month:'+x,monthTitle(x),'link'),grid7(x,year))).join('')+'</div>'+(!year&&months.length===span7?ub('more','Още месеци','result'):'')
 }
 return '<div class="split"><section class="panel">'+bar+(week?strip7(ub('week:-7','← 7 дни')+ub('week:7','7 дни →')):'')+grid7(m,false,week)+'<div class="legend">'+Object.entries(types).filter(([k])=>!hidden7.has(k)).map(([k,t])=>'<span class="'+k+'">'+t+'</span>').join('')+'</div><p>Задръж дата за редакция или избери две дати за размяна.</p></section><div>'+side+'</div></div>'
}
function observe7(){
 observer73?.disconnect()
 const more=root.querySelector('[data-k="more"][data-g="ultra"]')
 if(more&&window.IntersectionObserver){const o=new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&more.isConnected){o.disconnect();more.click()}});observer73=o;o.observe(more)}
}
function draw7(){
 const el=$('ultra7');if(!el)return
 el.innerHTML=calendarBody7();observe7()
}
async function schedule(){
 if(!on(411))return basicSchedule()
 const data=await api('ultra')
 if(route!=='schedule')return ''
 U=data
 U.index=new Map()
 for(const s of U.shifts){const y=y7(s);if(!U.index.has(y))U.index.set(y,[]);U.index.get(y).push(s)}
 if(!anchor7.startsWith(m))anchor7=m+'-01'
 return title('График',plusButton())+'<div id="ultra7">'+calendarBody7()+'</div>'
}
const pack7=(s,date)=>({id:s.id,original:s.starts_at,starts_at:date+s.starts_at.slice(10),ends_at:(s.ends_at.slice(0,10)===y7(s)?date:plus(date,1))+s.ends_at.slice(10),kind:s.kind,note:s.note})
const preset7=(y,kind,s)=>({id:s?.id,original:s?.starts_at,kind,note:s?.note||'',starts_at:y+(kind==='night'?'T19:00':'T07:00'),ends_at:kind==='night'?plus(y,1)+'T07:00':y+'T19:00'})
async function preview7(op,items,id){
 const payload={op,items,id,preview:true}
 let z
 try{z=await api('ultra',payload)}catch(e){
 if(sheet.open)throw e
 panel('Провери графика',empty7(e.message)+'<p>Пакетът остана без промени. Коригирай избора и опитай отново.</p>'+button('cancel','Към графика','','primary'))
 return
 }
 proposal7={...payload,preview:false}
 panel(op==='delete'?'Преместване в кошчето':'Преглед преди запис',(z.before.length?h('Преди')+z.before.map(line7).join(''):'')+(z.after.length?h('След')+z.after.map(line7).join(''):'')+'<p>Променени часове или тип изискват ново потвърждение.</p>'+ub('save',op==='delete'?'Премести в кошчето':'Запази промените',op==='delete'?'danger':'primary'))
}
function swap7(a,b){
 const x=shift7(a),y=shift7(b)
 if(a===b||x.length>1||y.length>1||!x.length&&!y.length)throw Error('Избери две различни дати с най-много една смяна на ден.')
 return preview7(x.length&&y.length?'swap':'move',[...x.map(s=>pack7(s,b)),...y.map(s=>pack7(s,a))])
}
function pattern7(){
 const end=U.shifts.filter(x=>y7(x).slice(0,7)<=m).at(-1)
 if(!end)return null
 const last=y7(end),code=y=>({day:'Д',night:'Н',other:'?'})[shift7(y)[0]?.kind]||'-'
 for(let n=1;n<=31;n++){
 const a=Array.from({length:n},(_,i)=>code(plus(last,i+1-n))).join('')
 if(n===1&&code(plus(last,-3))!==a)continue
 if(!a.includes('?')&&[1,2].every(j=>[...a].every((v,i)=>code(plus(last,i+1-n-j*n))===v)))return {a,last}
 }
 return null
}
function free7(y){
 const start=Date.parse(y+'T07:00'),end=start+43200000
 return !U.days.some(x=>x.date===y)&&!U.shifts.some(s=>Date.parse(s.starts_at)<end+43200000&&Date.parse(s.ends_at)+43200000>start)
}
function replace73(y){
 const s=shift7(y)[0]
 if(!s)return
 const alternatives=days7(y.slice(0,7)).filter(z=>{
 if(z===y||shift7(z).length||U.days.some(x=>x.date===z))return false
 const a=pack7(s,z)
 return !U.shifts.some(x=>x.id!==s.id&&Date.parse(a.starts_at)<Date.parse(x.ends_at)+43200000&&Date.parse(a.ends_at)+43200000>Date.parse(x.starts_at))
 }).sort((a,b)=>Math.abs(Date.parse(a)-Date.parse(y))-Math.abs(Date.parse(b)-Date.parse(y)))
 panel('Премести смяната',line7(s)+'<p>Най-близки дати с достатъчно почивка. Заключванията се проверяват при преглед.</p>'+strip7(alternatives.slice(0,12).map(z=>ub('replace:'+y+','+z,z)).join('')||'Няма свободна дата.'))
}
function tools7(){
 const pat=pattern7(),next=offset7(m,1)
 panel('Календар Ultra',strip7(ub('bulk','Потвърди всички приключили')+ub('history','Върни промяна')+ub('trash','Кошче')+ub('versions','Версии')+ub('layers','Слоеве')+ub('bridge','Отпуск и празници'))+h('Следващ месец · '+monthTitle(next))+'<p>'+ (pat?'Възможен цикъл от последните три повторения · '+pat.a:'Няма три еднакви цикъла. Въведи примерен ритъм от първо число.')+'</p><input class="query" id="cycle7" maxlength="31" value="'+(pat?.a||'ДДДННН---')+'"><p>Д · дневна, Н · нощна, тире · пропуск</p>'+ub('generate','Генерирай предложение','primary')+h('Възможни допълнителни дневни')+'<p>07–19 ч с поне 12 ч почивка. Окончателна проверка при преглед.</p>'+strip7(days7(m).filter(y=>y>=today()&&free7(y)).map(y=>ub('extra:'+y,y.slice(-2))).join('')||'Няма свободни дати.')+go('advanced','Планиране','link'))
}
function diff7(a,b){
 const key=s=>JSON.stringify([s.starts_at,s.ends_at,s.kind,s.note,s.reported_centi])
 const diff=(x,y)=>x.filter(s=>!y.some(t=>key(s)===key(t))).map(s=>line7(s)+'<p>'+escape(s.note)+' '+(s.reported_centi!=null?s.reported_centi/100+' ч':'')+'</p>').join('')||'<p>Няма разлики.</p>'
 panel('Сравнение',h('Само в първата версия')+diff(a,b)+h('Само във втората')+diff(b,a))
}
async function ultraAction(k){
 const [op,v]=k.split(':'),selected=[...picked7].sort(),list=U?.shifts.filter(s=>picked7.has(y7(s)))||[]
 if(op==='view'){view7=v;span7=2;draw7();window.scrollTo(0,0);return}
 if(op==='month'){view7='month';window.scrollTo(0,0);return changePeriod(v)}
 if(op==='more'){const y=scrollY;span7+=2;draw7();window.scrollTo(0,y);return}
 if(op==='week'){anchor7=plus(anchor7,+v);return changePeriod(anchor7.slice(0,7))}
 if(op==='select'){select7=!select7;picked7.clear();return draw7()}
 if(op==='all'||op==='reset'){picked7=new Set(op==='all'?days7(m):[]);return draw7()}
 if(op==='date'){
 if(Date.now()<ignore7)return
 if(select7){if(picked7.has(v))picked7.delete(v);else picked7.add(v);return draw7()}
 anchor7=v
 if(!v.startsWith(m))await changePeriod(v.slice(0,7))
 return showDay(v)
 }
 if(op==='alt')return replace73(v)
 if(op==='replace')return swap7(...v.split(','))
 if(op==='mark'){
 const tag=U.marks.find(x=>x.date===v)
 return panel(dateTitle(v),'<textarea maxlength="300" id="note73" placeholder="Лична бележка">'+escape(tag?.label||'')+'</textarea><label>Цвят<input type="color" id="color73" value="'+(tag?.color||'#72f5d0')+'"></label><p>Остави бележката празна, за да премахнеш етикета.</p>'+ub('tag:'+v,'Запази','primary'))
 }
 if(op==='tag')await api('ultra',{op:'mark',date:v,label:$('note73').value,color:$('color73').value})
 else if(op==='layers')return panel('Слоеве',strip7(Object.entries({...types,tag:'Бележки'}).map(([x,t])=>ub('layer:'+x,t,hidden7.has(x)?'':'sel')).join(''))+button('cancel','Готово','','primary'))
 else if(op==='layer'){if(hidden7.has(v))hidden7.delete(v);else hidden7.add(v);draw7();return ultraAction('layers')}
 else if(op==='tools')return tools7()
 else if(op==='batch'){
 if(!selected.length)throw Error('Докосни дати в календара.')
 return panel('Избрани дати · '+selected.length,'<p>'+selected.join(' · ')+'</p>'+strip7((selected.length===2?ub('swap','Размени или премести'):'')+(list.length?ub('type:day','Промени на дневни')+ub('type:night','Промени на нощни')+ub('remove','Кошче · '+list.length,'danger'):'')+(selected.some(y=>!shift7(y).length)?ub('fill:day','Добави дневни в празните дни')+ub('fill:night','Добави нощни в празните дни'):'')))
 }
 else if(op==='swap')return swap7(...selected)
 else if(op==='type')return preview7('edit',list.map(s=>preset7(y7(s),v,s)))
 else if(op==='remove')return preview7('delete',list.map(s=>pack7(s,y7(s))))
 else if(op==='fill')return preview7('add',selected.filter(y=>!shift7(y).length).map(y=>preset7(y,v)))
 else if(op==='extra')return preview7('add',[preset7(v,'day')])
 else if(op==='generate'){
 const a=$('cycle7').value.trim().toUpperCase(),pat=pattern7(),next=offset7(m,1)
 if(!/^[ДН-]{1,31}$/.test(a))throw Error('Използвай Д, Н и тире.')
 const items=[]
 for(const [i,y] of days7(next).entries()){
 const index=pat?.a===a?Math.round((Date.parse(y)-Date.parse(pat.last))/86400000)-1:i
 const c=a[index%a.length]
 if(c!=='-'&&!shift7(y).length&&!U.days.some(x=>x.date===y))items.push(preset7(y,c==='Д'?'day':'night'))
 }
 if(!items.length)throw Error('Няма нови смени за добавяне.')
 return preview7('add',items)
 }
 else if(op==='save'){
 const p=proposal7;if(!p)return
 await api('ultra',p);proposal7=null;if(route==='paint7'){draft={};past=[]}
 if(p.op==='add'&&p.items.length)m=y7(p.items[0]).slice(0,7)
 picked7.clear();select7=false
 }
 else if(op==='bridge')return panel('Планирай отпуск','<p>Предложения по графика за '+monthTitle(m)+'. Провери ги преди заявка за отпуск.</p>'+([...d.time.holidayBridges,...d.time.vacations].filter((x,i,a)=>a.findIndex(z=>z.start===x.start&&z.end===x.end)===i).slice(0,8).map(x=>pair(x.start+' – '+x.end,x.length+' дни · '+x.leave+' отпуск · '+x.holiday+' празници')).join('')||empty7('Няма подходящ период.')))
 else if(op==='bulk')return panel('Всички месеци','<p>Ще потвърдиш всички приключили смени до този момент.</p>'+ub('bulkYes','Потвърди всички','primary'))
 else if(op==='bulkYes'){const result=await api('v41/confirm/all',{confirmed:true,completedOnly:true});toast('Потвърдени · '+result.updated)}
 else if(op==='versions'){
 const versions=U.history.filter(x=>x.kind==='snapshot'),opts=versions.map(x=>'<option value="'+x.id+'">'+escape(x.title)+' · '+new Date(x.stamp).toLocaleString('bg-BG')+'</option>').join('')
 return panel('Версии на всички смени','<input class="query" maxlength="60" id="vs7" placeholder="Име на версията">'+ub('snapshot','Запази версия','primary')+(opts?h('Сравни часове, типове и бележки')+'<select id="va7">'+opts+'</select><select id="vb7"><option value="">Текущ график</option>'+opts+'</select>'+ub('diff','Сравни'):''))
 }
 else if(op==='snapshot'){await api('ultra',{op,title:$('vs7').value});U=await api('ultra');return ultraAction('versions')}
 else if(op==='diff'){const a=$('va7').value,b=$('vb7').value;return diff7(await api('ultra/version/'+a),b?await api('ultra/version/'+b):U.shifts)}
 else if(op==='history'||op==='trash')return panel(op==='trash'?'Кошче':'История на Ultra',U.history.filter(x=>!x.undone&&x.kind!=='snapshot'&&(op!=='trash'||x.kind==='delete')).map(x=>ub('undo:'+x.id,escape(x.title)+' · '+new Date(x.stamp).toLocaleString('bg-BG'),'result')).join('')||empty7('Няма промени за връщане.'))
 else if(op==='undo')return preview7('undo',[],+v)
 else return
 history.replaceState({...history.state,m},'','#'+route);await refresh()
}
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('[data-y]');clearTimeout(hold7)
 if(!el||select7||e.button!==0)return
 hold7=setTimeout(()=>{if(!el.isConnected)return;ignore7=0;ultraAction('date:'+el.dataset.y).catch(error);ignore7=Date.now()+650},520)
})
for(const event of ['pointerup','pointercancel','pointermove','dragstart','scroll'])document.addEventListener(event,()=>clearTimeout(hold7),{passive:true})
document.addEventListener('change',e=>{
 if(e.target.id==='mode73')ultraAction('view:'+e.target.value).catch(error)
})
document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-y]'))e.preventDefault()})
document.addEventListener('dragstart',e=>{const el=e.target.closest('[data-y]');if(el){drag7=el.dataset.y;e.dataTransfer.setData('text/plain',drag7)}})
document.addEventListener('dragover',e=>{if(drag7&&e.target.closest('[data-y]'))e.preventDefault()})
document.addEventListener('drop',e=>{const b=e.target.closest('[data-y]');if(!b||!drag7)return;e.preventDefault();swap7(drag7,b.dataset.y).catch(error);drag7=null})
document.addEventListener('dragend',()=>drag7=null)

const empty7=text=>'<div class="empty73">'+icon('spark')+'<p>'+escape(text)+'</p></div>'
const nb=(k,t,c='')=>button('native',t,k,c)
const field73=(id,t,v='',type='text',extra='')=>formField(id,t,v,type,'id="'+id+'" '+extra)
const links73=keys=>'<div class="library links73">'+keys.filter(allowed).map(x=>tile(x)).join('')+'</div>'
const split73=(a,b)=>'<div class="split"><div>'+a+'</div><div>'+b+'</div></div>'
let clock73,filter73='all',widget73=[]
function feed73(){
 const items=notices.filter(x=>filter73==='all'||x.state===filter73)
 return title('Известия',button('read','Прочети всички','','link'))+section('Входящи',strip7(['all','new','read'].map((k,i)=>nb('filter:'+k,['Всички','Нови','Прочетени'][i],k===filter73?'sel':'')).join(''))+(items.map(x=>'<article class="note '+(x.state==='new'?'new':'')+'"><b>'+escape(x.title)+'</b><p>'+escape(x.body)+'</p>'+strip7((x.state==='new'?nb('read:'+x.key,'Прочетено'):'')+nb('archive:'+x.key,'Архивирай'))+'</article>').join('')||empty7('Тук няма известия.')))
}
async function badges73(){
 const [manager,v4Data,metadata,status,rows]=await Promise.all(['achievements','v4/data','v41/data','v4/status','shifts'].map(x=>api(x)))
 const v4Prefs=status.prefs,smPersonal=ctx,parseLocal=x=>new Date(x),v4At=x=>new Date(x+'T00:00'),v4Days=(a,b)=>Math.round((Date.parse(iso(b))-Date.parse(iso(a)))/86400000)
 const meta=new Map(metadata.meta.map(x=>[x.shift_id,x])),v41Meta=id=>meta.get(id)||{}
 const now=new Date(),completed=rows.filter(s=>parseLocal(s.ends_at)<=now)
 const years=[...new Set(completed.flatMap(s=>[+s.starts_at.slice(0,4),+s.ends_at.slice(0,4)]))]
 const holidays=new Set((await Promise.all(years.map(y=>api('holiday-dates/'+y)))).flat())
 const summary={count:completed.length,night:completed.filter(s=>s.kind==='night').length,hours:completed.reduce((a,s)=>a+(s.kind==='night'?Number(ctx.rates.night_credit):(Date.parse(s.ends_at)-Date.parse(s.starts_at))/3600000),0)}
 const paid=ctx.salaries.reduce((n,x)=>n+Math.max(0,Number(x.cents)||0)/100,0)
 const holiday=completed.filter(s=>holidays.has(y7(s))||(!s.ends_at.endsWith('T00:00')&&holidays.has(s.ends_at.slice(0,10)))).length
 const sorted=completed.slice().sort((a,b)=>a.starts_at.localeCompare(b.starts_at));
 const begun=new Set(sorted.map(s=>s.starts_at.slice(0,10)));
 const dates=[...begun].sort();
 const reviews=new Map(v4Data.reviews.map(r=>[Number(r.shift_id),r]));
 const recorded=completed.map(s=>reviews.get(Number(s.id))).filter(Boolean);
 const confirmed=completed.filter(s=>v41Meta(s.id).confirmed_at).length;
 const emergency=completed.filter(s=>v41Meta(s.id).emergency).length;
 const saturday=completed.filter(s=>[0,6].includes(parseLocal(s.starts_at).getDay())).length;
 const early=completed.filter(s=>parseLocal(s.starts_at).getHours()<8).length;
 const totalMonths=[...new Set(completed.map(s=>s.starts_at.slice(0,7)))].sort();
 let longestStreak=0,streak=0,last=null;for(const date of dates){const current=v4At(date);streak=last&&v4Days(last,current)===1?streak+1:1;longestStreak=Math.max(longestStreak,streak);last=current}
 let breakHours=0;for(let i=1;i<sorted.length;i++)breakHours=Math.max(breakHours,(parseLocal(sorted[i].starts_at)-parseLocal(sorted[i-1].ends_at))/3600000);
 const monthsWithSalary=smPersonal.salaries.filter(x=>Number(x.cents)>0).length;
 const anniversary=v4Prefs.anniversary?Math.max(0,v4Days(v4At(v4Prefs.anniversary),now)):0;
 const fiveStar=recorded.filter(r=>Number(r.rating)===5).length,goodMood=recorded.filter(r=>Number(r.mood)>=4).length;
 const nightReviews=completed.filter(s=>s.kind==='night'&&reviews.has(Number(s.id))).length;
 const yearCount=new Set(completed.map(s=>s.starts_at.slice(0,4))).size;
 const completedDays=new Set(completed.map(s=>s.starts_at.slice(0,10))).size;
 const metrics={shifts:summary.count,hours:summary.hours,nights:summary.night,days:completed.filter(s=>s.kind==='day').length,regular:completed.filter(s=>s.kind==='other').length,paid,holiday,weekend:saturday,early,confirmed,emergency,reviewed:recorded.length,fivestar:fiveStar,goodmood:goodMood,nightreviews:nightReviews,streak:longestStreak,rest:Math.max(0,breakHours),months:totalMonths.length,years:yearCount,workdays:completedDays,salaries:monthsWithSalary,anniversary};
 const achievements=[];
 const tierNames=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
 const add=(category,emoji,title,key,targets,unit)=>{targets.forEach((goal,index)=>achievements.push({category,emoji,title:title+' '+(tierNames[index]||String(index+1)),value:Math.max(0,Number(metrics[key])||0),goal,unit,id:key+':'+goal,level:index+1}))};
 add('Кариера','🧭','Първи стъпки','shifts',[1,10,25,50,100,250,500,1000,2000,5000],'приключили смени');
 add('Кариера','💎','Железен човек','hours',[12,100,250,500,1000,2500,5000,10000,20000,40000],'отчетни часа');
 add('Кариера','📆','Работни дни','workdays',[1,10,30,60,120,250,500,1000,2000],'различни дни със смяна');
 add('Кариера','🗓️','Месеци с график','months',[1,3,6,12,18,24,36,60,84,120],'месеци с приключили смени');
 add('Кариера','🎂','Годишнина','anniversary',[30,90,180,365,730,1095,1825,2555,3650],'дни от началната дата');
 add('Кариера','🌍','Години в графика','years',[1,2,3,5,7,10],'календарни години със смени');
 add('Смени','🌙','Night Legend','nights',[1,10,25,50,100,250,500,1000,2000,3500],'нощни смени');
 add('Смени','☀️','Day Warrior','days',[1,10,25,50,100,250,500,1000,2000,3500],'дневни смени');
 add('Смени','🕘','Office Hours','regular',[1,10,25,50,100,250,500,1000],'редовни смени');
 add('Смени','🌅','Early Bird','early',[1,10,25,50,100,250,500,1000],'смени, започващи преди 08:00');
 add('Смени','🎄','Holiday Hero','holiday',[1,5,10,20,50,100,200,500],'смени на официални празници');
 add('Смени','📍','Weekend Warrior','weekend',[1,10,25,50,100,250,500,1000],'смени, започнали през уикенд');
 add('Постижения','🔥','Work Streak','streak',[2,3,4,5,6,7,10,14,21,30],'поредни календарни дни със смяна');
 add('Постижения','☕','Freedom','rest',[12,24,48,72,96,120,168,240,336],'часа най-дълга пауза между смени');
 add('Постижения','✅','Verified','confirmed',[1,10,25,50,100,250,500,1000,2000],'потвърдени приключили смени');
 add('Постижения','⚡','Emergency Responder','emergency',[1,3,5,10,25,50,100,250],'извънредно добавени приключили смени');
 add('Финанси','💰','Money Machine','paid',[100,500,1000,2500,5000,10000,25000,50000,100000,250000],'€ записани получени заплати');
 add('Финанси','🧾','Payday Collector','salaries',[1,3,6,12,18,24,36,60,120],'месеци със записана заплата');
 add('Лични','⭐','Shift Reviewer','reviewed',[1,5,10,25,50,100,250,500,1000],'оценени приключили смени');
 add('Лични','🏆','Five Star','fivestar',[1,5,10,25,50,100,250,500],'смени с оценка 5/5');
 add('Лични','😊','Good Vibes','goodmood',[1,5,10,25,50,100,250,500],'смени с настроение 4–5/5');
 add('Лични','🌌','Night Reviewer','nightreviews',[1,5,10,25,50,100,250,500],'оценени нощни смени');
 for(const a of manager.special){achievements.push({...a,value:0,goal:1,unit:'ръчно присъждане',level:1})}
 const allowed=achievements.filter(a=>{const p=manager.policies[a.id];if(!p)return false;return !p.hidden&&(!p.secret||(p.granted||(!p.locked&&!p.manual&&a.value>=a.goal)))});
 const earned=a=>{const p=manager.policies[a.id];return !!p&&!p.hidden&&!p.locked&&(p.granted||(!p.manual&&a.value>=a.goal))};
 const unlocked=allowed.filter(earned).length;
 const cats=[...new Set(allowed.map(x=>x.category))]
 return section('Колекция · '+unlocked+' / '+allowed.length,'<progress max="'+Math.max(allowed.length,1)+'" value="'+unlocked+'"></progress><input id="badgeQuery73" type="search" class="query" placeholder="Търси отличие"><select id="badgeCat73">'+optsIQ({'':'Всички категории',...Object.fromEntries(cats.map(x=>[x,x]))},'')+'</select><label><input id="earned73" type="checkbox"> Само отключени</label><div class="wall7 badges73">'+allowed.sort((x,y)=>Number(earned(y))-Number(earned(x))).map(x=>'<article data-cat="'+escape(x.category)+'" data-earned="'+earned(x)+'"><small>'+escape(x.category)+' · '+(earned(x)?'Отключено':manager.policies[x.id].locked?'Заключено':'В процес')+'</small><h3>'+escape(x.emoji+' '+(x.title||x.name))+'</h3><progress max="'+x.goal+'" value="'+(earned(x)?x.goal:Math.min(x.goal,x.value))+'"></progress><p>'+escape(x.unit)+' · '+Math.round(x.value*100)/100+' / '+x.goal+'</p></article>').join('')+'</div><p id="badgeEmpty73" hidden>Няма съвпадения.</p>')
}
document.addEventListener('input',e=>{
 if(!['badgeQuery73','badgeCat73','earned73'].includes(e.target.id))return
 const q=$('badgeQuery73').value.trim().toLowerCase(),category=$('badgeCat73').value
 let count=0
 for(const x of root.querySelectorAll('[data-earned]')){
 x.hidden=!!((category&&x.dataset.cat!==category)||($('earned73').checked&&x.dataset.earned!=='true')||!matches(x.innerText||x.textContent,q))
 if(!x.hidden)count++
 }
 $('badgeEmpty73').hidden=count>0
})
function confirm73(message){
 return new Promise(resolve=>{
 const dialog=document.createElement('dialog')
 dialog.innerHTML='<form method="dialog"><h2>Потвърждение</h2><p>'+escape(message)+'</p><div class="chips strip7"><button value="cancel" autofocus>Отказ</button><button class="primary" value="yes">Продължи</button></div></form>'
 dialog.addEventListener('close',()=>{resolve(dialog.returnValue==='yes');dialog.remove()},{once:true})
 document.body.append(dialog);dialog.showModal()
 })
}

async function social73(){
 const [a,polls]=await Promise.all([api('v6/infinity/home'),api('v6/infinity/polls')])
 const pollForm=field73('pollTitle73','Въпрос','','text','maxlength="180"')+'<label>Възможни отговори, по един на ред<textarea id="options73" rows="4" placeholder="Дневна&#10;Нощна"></textarea></label><p>Публикуваните анкети са видими за всички потребители.</p>'+nb('newPoll','Публикувай','primary')
 const feed=polls.map(x=>'<article class="note"><small>@'+escape(x.username)+'</small><h3>'+escape(x.question)+'</h3>'+strip7(x.options.map((o,i)=>nb('vote:'+x.id+','+i,escape(o)+' · '+(x.votes.find(v=>v.choice===i)?.n||0),x.mine===i?'sel':'')).join(''))+'</article>').join('')
 const people=a.connections.filter(x=>x.other).map(x=>'<article class="note"><b>'+escape(x.other.name)+'</b><p>@'+escape(x.other.username)+'</p>'+strip7((x.status==='accepted'?iqBtn('chat-'+x.other.id,'Разговор'):x.recipient===me.id?nb('accept:'+x.id,'Приеми'):'Изпратена покана')+nb('remove:'+x.id,x.status==='accepted'?'Премахни':'Откажи'))+'</article>').join('')
 return split73(section('Търси колега',field73('who73','Име или потребител')+nb('users','Търси','primary')+'<div id="people73"></div>'),section('Контакти и покани',people||empty7('Потърси колега, за да изпратиш покана.')))+section('Анкети',fold73('Нова анкета',pollForm)+(feed||empty7('Все още няма анкети.')))
}
function widgets73(){
 const a={shift:'Следваща смяна',rest:'Почивка',month:'Месец',night:'Нощни',quick:'Бърз достъп',calendar:'Календар',progress:'Напредък',digest:'Обзор'}
 return section('Моите карти',widget73.map(({id,size},i)=>pair(a[id],size===2?'Широк':'Малък')+strip7(nb('up:'+i,'↑ Нагоре')+nb('size:'+i,'Размер')+nb('drop:'+i,'Премахни'))).join('')+strip7(Object.keys(a).filter(k=>!widget73.some(x=>x.id===k)).map(k=>nb('append:'+k,'+ '+a[k])).join(''))+nb('widgets','Запази','primary'))
}
const tick73=(id,label,state)=>'<label class="tick"><input type="checkbox" id="'+id+'" '+(state?'checked':'')+'>'+escape(label)+'</label>'
const fold73=(t,x)=>'<details class="fold7"><summary>'+escape(t)+'</summary>'+x+'</details>'
let adminData73
async function system73(){
 const [a,z,v,g,l,aw]=await Promise.all(['admin/v6/health','v6/info','admin/v41','v53/features','v52/features','admin/achievements'].map(x=>api(x)))
 adminData73={v,aw}
 const c=v.config
 function access(group,info,safe=[]){
 return Object.entries(info.features).filter(([id])=>!safe.includes(id)).map(([id,state])=>'<label class="access73">'+escape(info.labels?.[id]||id.replaceAll('_',' '))+'<select data-access="'+escape(group+'/'+id)+'">'+optsIQ({on:'Активна',locked:'Заключена',hidden:'Скрита',...(group==='v6/features'?{disabled:'Изключена'}:{})},state)+'</select></label>').join('')
 }
 const config=tick73('maintenance73','Поддръжка',c.maintenance)+field73('maintenanceMsg73','Текст при поддръжка',c.maintenance_message,'text','maxlength="500"')+tick73('banner73','Покажи банер',c.banner_enabled)+field73('bannerMsg73','Текст на банера',c.banner_message,'text','maxlength="500"')+nb('config','Запази','primary')
 const users=v.users.map(x=>'<div class="access73">'+pair(x.username,x.sessions+' сесии')+strip7(tick73('beta73-'+x.id,'Бета',x.beta)+tick73('price73-'+x.id,'Цена във време',x.price)+nb('rights:'+x.id,'Запази'))+'</div>').join('')
 const badges='<select id="badgeAdmin73">'+aw.catalog.map((x,i)=>'<option value="'+i+'">'+escape(x.name)+'</option>').join('')+'</select>'+nb('badgeEdit','Редактирай','link')
 return split73(section('Система',pair('База данни',a.database)+pair('Профили',a.users)+pair('Смени',a.shifts)+links73(['users7','manage19','rights7','migration','owner7']))+fold73('Поддръжка и банер',config)+fold73('Сесии и достъп',users)+fold73('Права за отличия',badges),section('Достъп до функции','<input class="query" id="accessQuery73" placeholder="Търси настройка">'+fold73('Раздели',access('v52/feature',l,['profile','personal']))+fold73('Действия',access('v53/features',g,g.safe))+fold73('Разширени функции',access('v6/features',z))+nb('features','Запази промените','primary'))+fold73('Системен дневник',(a.events||[]).map(x=>pair(x.kind,x.created_at)).join('')||empty7('Няма събития.')))
}
document.addEventListener('input',e=>{
 if(e.target.id==='settings73'){
 const q=e.target.value.toLowerCase().trim()
 for(const section of root.querySelectorAll('#settingsList73 section')){
 for(const btn of section.querySelectorAll('.tile'))btn.hidden=!matches(btn.textContent+' '+section.querySelector('h2').textContent+' '+btn.dataset.k+(btn.dataset.k==='safe7'?' app lock pin заключване':'')+(btn.dataset.k==='profile'?' ставки известия име':''),q)
 section.hidden=!section.querySelector('.tile:not([hidden])')
 }
 $('settingsNone73').hidden=!!root.querySelector('#settingsList73 section:not([hidden])')
 }
 if(e.target.id!=='accessQuery73')return
 for(const el of root.querySelectorAll('label.access73')){
 el.hidden=!matches(el.textContent,e.target.value.toLowerCase())
 if(!el.hidden&&e.target.value)el.closest('details').open=true
 }
})
async function systemAction73(op,v){
 if(op==='config'){
 const data={maintenance:$('maintenance73').checked,banner_enabled:$('banner73').checked,maintenance_message:$('maintenanceMsg73').value,banner_message:$('bannerMsg73').value}
 if(data.maintenance&&!await confirm73('Активиране на режим поддръжка за потребителите?'))return
 await api('admin/v41/config',data,'PUT');gate=await api('v41/gate')
 }
 if(op==='rights')await api('admin/v41/access/'+v,{price:$('price73-'+v).checked,beta:$('beta73-'+v).checked},'PUT')
 if(op==='badgeEdit'){
 const i=$('badgeAdmin73').value,x=adminData73.aw.catalog[i],p=x.policy
 return panel(escape(x.name),tick73('hidden73','Скрито',p.hidden)+tick73('locked73','Заключено',p.locked)+tick73('secret73','Тайно',p.secret)+tick73('adminOnly73','Само за администратори',p.admin_only)+field73('start73','От',p.start_date,'date')+field73('end73','До',p.end_date,'date')+nb('badgeSave:'+i,'Запази настройките','primary')+h('Лично присъждане')+'<select id="grant73">'+adminData73.aw.users.map(u=>'<option value="'+u.id+'">'+escape(u.username)+(p.grants.includes(u.id)?' ✓':'')+'</option>').join('')+'</select>'+strip7(nb('grant:'+i,'Присъди')+nb('revokeBadge:'+i,'Отнеми')))
 }
 if(['badgeSave','grant','revokeBadge'].includes(op)){
 const x=adminData73.aw.catalog[v],url='admin/achievements/'+encodeURIComponent(x.id)
 if(op==='badgeSave')await api(url,{...x.policy,hidden:$('hidden73').checked,locked:$('locked73').checked,secret:$('secret73').checked,admin_only:$('adminOnly73').checked,start_date:$('start73').value,end_date:$('end73').value},'PUT')
 else await api(url+'/grants',{user_id:+$('grant73').value,enabled:op==='grant'})
 }
 await refresh();toast('Запазено')
}

async function native73(k){
 const top=title(names[k],['year','worktools','recovery','live','beyond','financetools'].includes(k)?period():'')
 let body=''
 const s=d.shifts,n=s.filter(x=>x.kind==='night').length,work=section(monthTitle(m),pair('Смени',s.length)+pair('Нощни',n)+pair('Отчетни часове',d.pay.hours)+pair('Потвърдени',ctx.confirmed.length)+go('schedule','Към графика','link'))
 const resting=section('Почивки',pair('Свободни дни',d.time.freeDays.length)+'<p>'+escape(d.time.freeDays.map(y=>y.slice(-2)).join(' · ')||'Няма свободни дати')+'</p>'+briefIQ().rows.filter(([t])=>/уикенд|почивка/.test(t)).map(x=>pair(...x)).join(''))
 const map={
 worktools:['schedule','paint7','advanced','live','focus','watch7','recovery','sim7'],advanced:['schedule','paint7','evolution','quantum','recovery'],evolution:['schedule','paint7','sim7','recovery'],financetools:['earnings','pay19','mission18','twin19','year'],beyond:['year','story7','sim7','intelligence'],more:['apps','diag7','studio','chronicle'],customize:['preferences','orbit7','hand7','phone7'],shiftos:['account','profile','preferences','rank7','safe7'],identity7:['account','preferences','hand7','safe7','notifications','customize'],myspace:['profile','tools19','quantum','desk19','rank7','studio'],recovery:['watch7','night7','schedule']}
 if(k==='identity7'){
 const menu=[['Профил и достъп',['account','safe7','infinity']],['Екран и управление',['preferences','hand7','orbit7','phone7','studio']],['Работа и напомняния',['profile','mission18','notifications','watch7']],['Система',['diag7','chronicle','admin','manage19']]]
 body='<input class="query" id="settings73" type="search" placeholder="Търси настройка…"><div id="settingsList73">'+menu.map(([t,keys])=>section(t,links73(keys))).join('')+'</div><p id="settingsNone73" hidden>Няма съвпадения.</p>'
 }else if(k==='infinity')body=await social73()
 else if(k==='intelligence'){
 const a=await api('v6/infinity/home')
 body=split73(section('Ниво '+a.level,pair('Опит',a.xp+' XP')+pair('Смени',a.shiftCount)+pair('Колекция',a.collectibles.filter(x=>x.earned).length+' / '+a.collectibles.length)+go('rank7','Месечни цели','link')),section('Отличия',a.collectibles.map(x=>pair(x.title,x.earned?x.icon+' Отключено':'Заключено')).join('')))+links73(['story7','rank7','profile'])+await badges73()
 }else if(k==='chronicle'){
 const items=await api('v6/changelog')
 body=items.reverse().map(x=>section(escape(x.version),'<small>'+escape(x.date)+'</small><p>'+escape(x.title)+'</p>'+x.items.map(t=>'<p>• '+escape(t)+'</p>').join(''))).join('')
 }else if(k==='adminfull'){body=await system73()
 }else if(k==='mission18'){
 const rates=await api('nexus/payroll/rules')
 body=split73(section('Нова ставка',field73('effective73','От дата',today(),'date')+field73('hour73','€/час',ctx.rates.hourly_rate,'number','step=".01" min="0"')+field73('credit73','Часове за нощна',ctx.rates.night_credit,'number','step=".01" min="0" max="24"')+nb('rate','Запази','primary')),section('По периоди',rates.map(x=>pair(x.effective_from,money(x.hourly_cents/100)+' · '+x.night_credit_centi/100+' ч')).join('')||empty7('Използва се основната ставка от профила.')))+links73(['earnings','pay19','watch7','assist7'])
 }else if(k==='quantum'){
 const a=await api('v4/data')
 body=split73(section('Личен календар',field73('when73','Дата',today(),'date')+field73('event73','Събитие','','text','maxlength="100"')+nb('event','Добави','primary')),section('Събития',a.events.map(x=>pair(x.date,x.title)+nb('erase:'+x.id,'Премахни','link')).join('')||empty7('Добави първото си събитие.')))+links73(['infinity','schedule'])
 }else if(k==='studio'){
 widget73=(await api('v6/interface12/layout')).widgets
 body='<div id="widgets73">'+widgets73()+'</div>'+links73(['preferences','desk19'])
 }else if(k==='year'){
 const a=(await api('omega18/home?month='+m+'&history19=1')).all19.filter(x=>x.starts_at.startsWith(m.slice(0,4)))
 body=split73(section(m.slice(0,4),pair('Смени',a.length)+pair('Нощни',a.filter(x=>x.kind==='night').length)+pair('Въведено нето',money(ctx.salaries.filter(x=>x.month.startsWith(m.slice(0,4))).reduce((sum,x)=>sum+x.cents,0)/100))),section('По месеци',Array.from({length:12},(_,i)=>m.slice(0,5)+pad(i+1)).map(x=>pair(monthTitle(x),a.filter(s=>s.starts_at.startsWith(x)).length+' смени')).join('')))
 }else if(k==='focus'||k==='live'){
 const a=d.current||d.next
 body=section(a?types[a.kind]+' смяна':'Свободно време',(a?line7(a):empty7('Няма предстояща смяна.'))+'<strong id="clock73" class="clock73"></strong>'+strip7(nb('timer:15','15 мин')+nb('timer:30','30 мин')+nb('timer:60','60 мин')+nb('timer:0','Нулирай')))+links73(['watch7','night7','schedule'])
 }else if(map[k])body=links73(map[k])+(['beyond','worktools','recovery','evolution','advanced'].includes(k)?split73(work,resting):'')
 if(k==='advanced'&&on(411))body=section('Календар Ultra',nb('openTools','Планирай следващия месец','primary'))+body
 const old=({advanced:'schedule',more:'overview',identity7:'profile'})[k]||k
 return top+body+'<details class="fold7"><summary>Допълнителни инструменти</summary><a class="link" href="/modules.html?open='+encodeURIComponent(old)+'">Отвори пълната предишна версия на раздела</a></details>'
}
function time73(){
 const el=$('clock73');if(!el)return
 const target=clock73||Date.parse(d.current?.ends_at||d.next?.starts_at)
 const t=Math.max(0,Math.ceil((target-Date.now())/1000))
 el.textContent=!target?'—':!t?'Готово':[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(pad).join(':')
}
async function nativeAction73(k){
 const [op,...parts]=k.split(':'),v=parts.join(':'),value=id=>$(id).value.trim()
 if(['config','rights','badgeEdit','badgeSave','grant','revokeBadge'].includes(op))return systemAction73(op,v)
 if(op==='timer'){clock73=+v?Date.now()+v*60000:0;return time73()}
 if(op==='openTools'){await visit('schedule');return tools7()}
 if(op==='filter'){filter73=v;return render(0)}
 if(op==='read'||op==='archive')await api('v6/interface12/notifications',{key:v,state:op==='read'?'read':'archived'},'PUT')
 if(op==='newPoll'){
 const question=value('pollTitle73'),options=value('options73').split('\n').map(x=>x.trim()).filter(Boolean)
 if(!question||options.length<2||options.length>6)throw Error('Въведи въпрос и между 2 и 6 отговора.')
 if(!await confirm73('Публикуване на анкетата за всички потребители?'))return
 await api('v6/infinity/polls',{question,options})
 }
 if(op==='vote'){const [id,choice]=v.split(',');await api('v6/infinity/polls/'+id+'/vote',{choice:+choice})}
 if(op==='users'){
 const a=await api('v6/infinity/users?q='+encodeURIComponent(value('who73')))
 $('people73').innerHTML=a.map(x=>pair(x.name,'@'+x.username)+nb('invite:'+x.id,'Изпрати покана','link')).join('')||empty7('Няма съвпадения.');return
 }
 if(op==='invite')await api('v6/infinity/connections',{userId:+v})
 if(op==='accept'||op==='remove'){if(op==='remove'&&!await confirm73('Премахване на тази връзка?'))return;await api('v6/infinity/connections/'+v,{action:op})}
 if(op==='event')await api('v4/events',{date:value('when73'),title:value('event73'),color:'green',countdown:false})
 if(op==='erase'){if(!await confirm73('Премахване на събитието?'))return;await api('v4/events/'+v,{},'DELETE')}
 if(op==='rate'){
 if(!value('hour73')||!value('credit73'))throw Error('Попълни ставката и часовете.')
 await api('nexus/payroll/rules',{effectiveFrom:value('effective73'),hourlyCents:Math.round(+value('hour73')*100),nightCreditCenti:Math.round(+value('credit73')*100)})
 }
 if(op==='features')for(const el of root.querySelectorAll('[data-access]'))if(!el.selectedOptions[0].defaultSelected)await api('admin/'+el.dataset.access,{state:el.value},'PUT')
 if(['append','drop','size','up'].includes(op)){
 if(op==='append')widget73.push({id:v,size:1})
 if(op==='drop')widget73.splice(+v,1)
 if(op==='size')widget73[v].size=3-widget73[v].size
 if(op==='up'&&+v>0)widget73.splice(+v-1,0,...widget73.splice(+v,1))
 $('widgets73').innerHTML=widgets73();return
 }
 if(op==='widgets')await api('v6/interface12/layout',{widgets:widget73},'PUT')
 await refresh();toast('Запазено')
}

const formRoutes={...Object.fromEntries(iqKeys.map(k=>[k,()=>hub(k)])),account,users7,home,schedule,earnings,apps:library,profile,notifications:feed73,admin,migration,manage19:manager,preferences}
async function render(restoreY=0){
 const token=++serial
 hero=null
 if(!allowed(route))route='home'
 if(nav[route])lastBase=route
 const action=formRoutes[route],native=['find19','pay19','desk19','tools19','absolute20','twin19'].includes(route)||jumps[route]
 let body=''
 const busy=setTimeout(()=>{if(token===serial&&$('v6Content'))$('v6Content').innerHTML='<div class="skeleton73" role="status" aria-label="Зареждане"></div>'},160)
 try{body=action?await action():native?'':await native73(route)}
 catch(e){body=title(names[route])+section('Възникна проблем',empty7(e.message)+go(route,'Опитай отново','link'))}
 finally{clearTimeout(busy)}
 if(token!==serial)return
 root.innerHTML=header()+'<div class="workspace">'+(!nav[route]?button('back',icon('prev')+' Назад','','back'):'')+'<div id="v6Content">'+body+'</div></div>'
 document.title=names[route]+' · SHIFTOS 7'
 const config=prefs()
 root.classList.toggle('iqbig',on(405)&&!!config.large)
 if(on(405)&&on(402)&&config.dock)root.insertAdjacentHTML('beforeend',button('iq',icon('spark'),'open','iqdock '+(config.left?'left':''),'Команден център'))
 if($('eclipse'))orbit($('eclipse'))
 tick()
 if(native){
 window.genesisMonth=m
 if(jumps[route]){$('v6Content').innerHTML='<div class="p19"></div>';await A20.jump(jumps[route],$('v6Content').firstChild,m,F)}else await P19.open(route)
 }
 if(token===serial){observe7();time73();window.scrollTo(0,restoreY)}
}
async function visit(k,replace=false,back=false){
 if(!Object.hasOwn(names,k)||!allowed(k))return toast('Модулът е изключен.')
 sheet.close()
 const previous=route
 restore[previous]=scrollY
 if(!first&&!back)history.replaceState({...history.state,sy:scrollY,view7,anchor7,span7,query:$('appQuery')?.value,category:selectedCat},'')
 if(back){view7=history.state?.view7||'month';anchor7=history.state?.anchor7||today();span7=history.state?.span7||2}
 if(k!==previous){selectedCat='';P19.position(previous,k)}
 route=k
 if(!back)history[replace||k===previous?'replaceState':'pushState']({k,m,previous:!replace&&k!==previous?previous:history.state?.previous},'','#'+k)
 if(!first&&(back||['home','schedule','earnings','profile','notifications','manage19','admin'].includes(k))){
 if(k==='home')m=today().slice(0,7)
 if(!await load()||route!==k)return
 }
 if(back&&k==='apps')selectedCat=history.state?.category||''
 first=false;await render(back?(history.state?.sy??restore[k]??0):0)
 if(back&&k==='apps'&&history.state?.query&&$('appQuery')){
 $('appQuery').value=history.state.query;$('library7').innerHTML=search(history.state.query);window.scrollTo(0,history.state.sy||0)
 }
}
async function refresh(){sheet.close();const pos=scrollY,k=route;if(await load()&&k===route)await render(pos)}
async function changePeriod(period){
 if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(period))return
 m=period;history.replaceState({...history.state,k:route,m},'','#'+route);await refresh()
}
function error(e){const x=sheet.open?$('sheetErr'):$('error7');if(x){x.textContent=e.message;x.scrollIntoView({block:'nearest'})}else toast(e.message)}
async function submit(e){
 const f=e.target,data=Object.fromEntries(new FormData(f))
 if(f.id==='auth7'){await api(authMode==='unlock'?'v4/unlock':authMode,data);return location.replace('/')}
 if(f.id==='edit7'){
 const id=f.dataset.id,day=data.date
 if(data.start===data.end)throw Error('Началото и краят съвпадат.')
 if(ctx.days.some(x=>x.date===day))throw Error('Премахни отбелязаното отсъствие за тази дата.')
 if(on(411)&&allowed('schedule')){
 const old=d.shifts.find(x=>x.id===+id)
 await api('ultra',{op:id?'edit':'add',items:[{id:old?.id,original:old?.starts_at,kind:data.kind,note:data.note,starts_at:day+'T'+data.start,ends_at:(data.end<data.start?plus(day,1):day)+'T'+data.end}]})
 }else await api('shifts'+(id?'/'+id:''),{kind:data.kind,note:data.note,starts_at:day+'T'+data.start,ends_at:(data.end<data.start?plus(day,1):day)+'T'+data.end},id?'PUT':'POST')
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
 if(b.dataset.g==='ultra')return ultraAction(b.dataset.k)
 if(b.dataset.g==='native')return nativeAction73(b.dataset.k)
 if(b.dataset.g==='iq')return iqAction(b.dataset.k,b)
 const {g:a,k}=b.dataset
 if(a==='person')return person(k)
 if(a==='setAdmin'){const u=people.find(u=>u.id===+k);if(!await confirm73('Промяна на администраторските права за '+u.username+'?'))return;await api('admin/users/'+k+'/admin',{enabled:!u.is_admin});return refresh()}
 if(a==='dropPhoto'){if(!await confirm73('Премахване на профилната снимка?'))return;await api('profile/avatar',{avatar:null},'PUT');return refresh()}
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
 if(a==='today'){anchor7=today();return changePeriod(today().slice(0,7))}
 if(a==='add')return editor(today().startsWith(m)?today():m+'-01')
 if(a==='day'){
 if(!k.startsWith(m)){await visit('schedule');await changePeriod(k.slice(0,7))}
 return showDay(k)}
 if(a==='edit'){const s=d.shifts.find(s=>s.id===+k);if(s)editor(s.starts_at.slice(0,10),s);else{const other=ctx.upcoming.find(x=>x.id===+k);if(other){await visit('schedule');await changePeriod(other.starts_at.slice(0,7));showDay(other.starts_at.slice(0,10))}}return}
 if(a==='choose')return panel('Потвърди смяна',d.shifts.filter(s=>Date.parse(s.starts_at)<=Date.now()).reverse().map(rowShift).join('')||'Няма започнали смени за месеца.')
 if(a==='flag'){
 await api('p19/flags/'+k,{enabled:F.globalOff.includes(k)},'PUT')
 F=await api('p19/flags');P19.sync(F,me);$('controls').innerHTML=controls();return}
 if(a==='delete'&&on(411)){const s=d.shifts.find(x=>x.id===+k);if(s)return preview7('delete',[pack7(s,y7(s))])}
 if(a==='delete'){if(!await confirm73('Изтриване на смяната?'))return;await api('shifts/'+k,{},'DELETE')}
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
window.onpopstate=e=>{if(!ready)return;sheet.close();m=e.state?.m||today().slice(0,7);visit(e.state?.k||'home',false,true).catch(error)}
history.scrollRestoration='manual'
function tick(){
 time73()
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
 const opt=me&&F?prefs():{},slow=F&&on(402)&&opt.slow,still=F&&on(402)&&opt.still,eco=F&&on(410)&&opt.eco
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
 if(w&&h&&(!last||t-last>(eco?120:41))&&!document.hidden){
 last=t;g.drawImage(space,0,0,w,h)
 for(const [x,y,z] of stars){if(Math.hypot(x-cx,y-cy)<r)continue;g.globalAlpha=.4+.36*Math.sin(x+t/1100);g.fillStyle='white';g.fillRect(x-2,y,5,.65);g.fillRect(x,y-2,.65,5)}
 g.globalAlpha=1;g.save();g.translate(cx,cy);g.rotate(-.38)
 for(let i=0;i<3;i++){
 const a=t/(slow?2:1)/(8600+i*2500)+i*2.1,rad=r*(1.59+i*.235),x=rad*Math.cos(a),y=rad*.235*Math.sin(a)
 if(y<0&&Math.hypot(x,y)<r)continue
 g.shadowBlur=14;g.shadowColor='#9bfff2';g.fillStyle=i?'#dabfff':'#ebfffb';g.beginPath();g.arc(x,y,i?2.3:3.3,0,tau);g.fill()}
 g.restore()
 }
 if(!still&&!layout?.reduce&&!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(paint)
 }
 size();paint(performance.now())
}
})()
