'use strict'
;(()=>{
const $=id=>document.getElementById(id),root=$('genesis'),sheet=$('sheet'),escape=x=>String(x??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';')
const paths={
 home:'M3 10 12 3l9 7v10H15v-7H9v7H3Z',schedule:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2m-8 3h2',earnings:'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h15V8M20 12h-5v4h5',apps:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',profile:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 1 1 16 0',
 bell:'M5 10a7 7 0 0 1 14 0v5l2 2H3l2-2zm5 10q2 2 4 0',search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0m-2 6 5 5',plus:'M12 4v16M4 12h16',next:'m9 6 6 6-6 6',prev:'m15 6-6 6 6 6',x:'M5 5l14 14M19 5 5 19',arrow:'M5 19 19 5M6 5h13v13',night:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',day:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',pay19:'M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6m-6 4h6',admin:'M12 2 3 6v5q1 7 9 11 8-4 9-11V6zM8 12l3 3 5-6',check:'m4 12 5 5L20 6',exit:'M10 4H4v16h6M9 12h12m-5-5 5 5-5 5',spark:'M10 3Q9 11 2 12q7 1 8 9 2-8 9-9-7-1-9-9ZM19 2v6m-3-3h6',graph:'M4 20v-6m6 6V7m6 13V4m5 16v-9',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',edit:'m4 16 13-13 4 4-13 13-5 1ZM14 6l4 4',other:'M3 12h18M12 3v18',team:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 20q1-6 7-6t7 6M17 5q6 4 0 7m1 3q4 1 4 5',tune:'M3 7h5m5 0h8M3 17h10m5 0h3M8 5h5v4H8zM13 15h5v4h-5z'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(paths[k]||paths.spark)+'"/></svg>'
const nav={home:'Начало',schedule:'График',earnings:'Заплати',apps:'Приложения',profile:'Профил'}
const catalog74={
"201":"Автоматизации","202":"Кога да стана","203":"Следващите 72 часа","204":"Рутини","205":"Радар на графика","206":"Заключен екран","207":"Dynamic Island","208":"Стартова анимация","209":"Настолен часовник","210":"Сцени","211":"Начало и край на работа","212":"Бързи бележки","213":"Лична хронология","214":"Преди работа","215":"Броячи","216":"Labs","217":"Подредба на таблото","218":"Личен архив","219":"Wrapped Live","220":"GOD MODE","221":"Sentinel",
"226":"Баланс на времето","227":"Точност на смените","230":"Кога съм свободен","233":"Карта на обекта","238":"Температура по часове","240":"Отчет след смяна","242":"Spotlight","243":"Последни приложения","248":"Моите файлове","250":"Устройства","252":"Работен профил","257":"Годишен постер","258":"Сравни периоди","259":"Следващ рекорд","261":"Личен API","272":"Black Box","273":"Преди път","276":"Chronos",
"280":"Eclipse · Визуализации","281":"Симона 2.0","282":"Нощен режим","283":"Собственически център","284":"Universe","285":"Лабораторен преглед"
}
Object.assign(catalog74,{"293": "Live Activity", "298": "Forgotten Clock Out", "301": "Извънредно повикване", "305": "App Shortcuts", "310": "Долна навигация", "311": "Privacy Blur", "337": "Управление на сесиите", "343": "Живот извън работа", "344": "Паралелна реалност", "345": "Universe 2.0", "312": "Supernova Engine", "313": "Слънчева система", "314": "Dynamic Weather", "315": "Live Day Cycle", "316": "Преход между месеците", "317": "Liquid Glass", "372": "Interstellar", "374": "Earth Live", "385": "Universe Evolution", "422": "Universe Time Machine", "423": "Планети по месеци", "424": "Раждане на звезда", "441": "Companion Control Center", "351": "Dynamic Island", "364": "Android уиджети", "432": "Island Studio", "433": "Жестове", "434": "Мини табло", "435": "Widget Studio", "436": "Прозрачни уиджети", "437": "Прогрес около камерата", "438": "Биометрична защита", "439": "При зареждане", "440": "Адаптивна капсула", "399": "Редактор на карта", "400": "Station 3D", "442": "Station Builder", "443": "Ден и нощ", "444": "Време на обекта", "445": "Интерактивни колонки", "446": "Разходка", "447": "Моите обекти", "448": "Шаблони", "449": "Оборудване", "450": "Позиции на камерата", "451": "Експорт на схема", "341": "Wrapped 2026", "416": "SHIFTOS Museum", "420": "SHIFTOS Legacy", "421": "Последна смяна", "452": "Първият ден", "453": "Лични спомени", "454": "Глави от кариерата", "455": "На този ден", "456": "Моят филм", "457": "Кариерен паспорт", "458": "Сертификат", "459": "Съзвездие на спомените", "460": "Ретроспекция", "461": "Ново начало", "471": "System DNA", "472": "The Last Star", "410": "Временни права"})
catalog74[473]='Update Center · Обновления'
Object.assign(catalog74,{"475": "Shift Inbox", "476": "Интерактивен фиш", "477": "Рисувай график", "479": "Доказателства за смяна", "494": "Симона · Поща", "495": "Напомняния", "496": "Снимка на графика", "499": "Постави от Viber", "482": "Генератор на екипен график", "483": "Равномерност на смените", "484": "Спешен заместник", "485": "Одобрение на график", "486": "Потвърждения на екипа", "487": "Анонимна обратна връзка", "488": "Симулатор на персонала", "489": "Отдели", "490": "Борса за смени", "491": "Временен линк", "493": "Обща почивка", "497": "QR трансфер", "500": "SHIFTOS Passport", "511": "SHIFTOS Online", "513": "Arcade", "514": "Колекционерски карти", "515": "Сезони", "519": "Business Tycoon", "520": "Second Life", "501": "White Label Studio", "502": "Нива на достъп", "503": "Кодове за достъп", "505": "История на администратора", "506": "Maintenance Protocol · Поддръжка", "507": "Събития при вход", "508": "Анализ на търсенето", "510": "Founder Console"})
const routes74=Object.fromEntries(Object.entries(catalog74).map(([k,t])=>['au'+k,t]))
const iqKeys=["sim7", "orbit7", "paint7", "watch7", "hand7", "team7", "rank7", "owner7", "safe7", "diag7"]
const extensions74={quantum74:'quantum',infinity74:'infinity',mission74:'mission18'}
const names={quantum74:'Quantum · Знания и предаване',infinity74:'Infinity · Споделяне и екип',mission74:'Mission Control · Операции',aurora:"Supernova",...routes74,...{"sim7": "Симона · отчет и команди", "orbit7": "Eclipse · орбита", "paint7": "Календар Pro", "watch7": "Нощен дневник", "hand7": "С една ръка", "team7": "Колеги и чат", "rank7": "Нива и цели", "owner7": "Собственик", "safe7": "Защита и сесии", "diag7": "Диагностика"},...nav,users7:'Потребители',identity7:'Лични настройки',notifications:'Известия',pay19:'Фишове',admin:'Администрация',manage19:'Контрол на модулите',adminfull:'Системни настройки',twin19:'Digital Twin',desk19:'Работен плот',tools19:'Личен център',absolute20:'Absolute',worktools:'Работни инструменти',financetools:'Финансови инструменти',intelligence:'Статистика и отличия',mission18:'Операции',infinity:'Общност',quantum:'Личен календар и екип',shiftos:'Идентичност',evolution:'Планиране',beyond:'Анализи',focus:'Фокус',myspace:'Моето пространство',live:'На смяна',recovery:'Възстановяване',year:'Годишен отчет',studio:'Студио за уиджети',customize:'Теми на инструментите',chronicle:'Версии',migration:'Миграция',preferences:'Външен вид',account:'Данни за профила',advanced:'Разширен график',night7:'Нощен център',assist7:'Асистент',story7:'Моята година',phone7:'Режими',rights7:'Права и групи',finance7:'SHIFTOS Finance',more:'Лаборатория',find19:'Търсене'}
const jumps={night7:325,assist7:345,story7:372,phone7:339,rights7:355,finance7:375}
const aeNames={"ae521": "Жив интерфейс", "ae522": "Пространствена дълбочина", "ae523": "Студио за фон", "ae524": "Кинематографично начало", "ae525": "Midnight OLED", "ae526": "Динамични отражения", "ae527": "Околно осветление", "ae528": "Времето навън", "ae529": "Заключен екран", "ae530": "Галерия с теми", "ae531": "Динамични числа", "ae532": "Адаптивна производителност", "ae533": "Aurora Glass", "ae534": "Тайни анимации", "ae535": "Личен подпис", "ae551": "Безкраен календар", "ae566": "Автоматичен разчет", "ae567": "Доходи по дни", "ae568": "Брояч на живо", "ae569": "Проверка на плащане", "ae570": "Разделени плащания", "ae571": "Архив на заплатите", "ae572": "Дизайнер на фиш", "ae573": "QR проверка", "ae574": "Календар на плащанията", "ae575": "Преговори за ставка", "ae576": "Реална часова ставка", "ae577": "Липсващи суми", "ae578": "Годишен отчет", "ae579": "Сравни периоди", "ae580": "ПИН за доходите", "ae678": "Automation Studio", "ae681": "Connected Ecosystem · Симона", "ae683": "Сутрешен брифинг", "ae686": "Founder Entrance", "ae687": "Black Edition", "ae688": "Тайни команди", "ae691": "Developer Console", "ae692": "Великденски яйца", "ae693": "Инструкции за Симона", "ae694": "Founder ID", "ae695": "Midnight Protocol", "ae696": "Тайни теми", "ae697": "Статистика на сайта", "ae698": "Музей на версиите", "ae699": "Годишнина", "ae700": "Project Infinity"}
Object.assign(names,aeNames)
const groups={AETHER:Object.keys(aeNames).filter(x=>+x.slice(2)<566||+x.slice(2)>580),'Payroll Pro':Object.keys(aeNames).filter(x=>+x.slice(2)>=566&&+x.slice(2)<=580),Phantom:["au475", "au476", "au477", "au479", "au494", "au495", "au496", "au499", "au482", "au483", "au484", "au485", "au486", "au487", "au488", "au489", "au490", "au491", "au493", "au497", "au500", "au511", "au513", "au514", "au515", "au519", "au520", "au501", "au502", "au503", "au505", "au506", "au507", "au508", "au510"],Supernova:['au473','aurora','au345','au441','au341','au400','au472','au410'],Aurora:['aurora','au211','au281','au282','au242','au243'],Intelligence:iqKeys,'Работа':['night7','assist7','worktools','advanced','live','focus','mission18'],'Финанси':['pay19','twin19','financetools','year','finance7'],'Лични':['notifications','tools19','story7','phone7','recovery','myspace','desk19'],'Екип и анализи':['quantum74','infinity74','mission74','infinity','quantum','intelligence','absolute20'],'Още инструменти':['beyond','evolution','shiftos','studio','customize','chronicle','more']}
const icons={aurora:'spark',au211:'time',au282:'night',au242:'search',au243:'apps',au233:'apps',au238:'day',au201:'tune',au206:'lock',au209:'time',au252:'profile',au258:'graph',au216:'admin',au283:'admin',au250:'lock',au217:'edit',au240:'check',notifications:'bell',adminfull:'admin',manage19:'tune',rights7:'admin',night7:'night',identity7:'profile',phone7:'tune',preferences:'tune',finance7:'earnings',infinity:'team',quantum:'team',year:'graph',intelligence:'graph',advanced:'schedule',live:'time',financetools:'earnings'}
const types={night:'Нощна',day:'Дневна',other:'Редовна',rest:'Почивка',vacation:'Отпуск',sick:'Болничен'}
const fmt=(x,options)=>new Intl.DateTimeFormat('bg-BG',{...options,timeZone:'Europe/Sofia'}).format(new Date(x)),iso=x=>new Date(x).toLocaleDateString('sv-SE',{timeZone:'Europe/Sofia'}),today=()=>iso(Date.now()),pad=x=>String(x).padStart(2,'0'),cap=s=>s[0].toUpperCase()+s.slice(1),dateTitle=x=>cap(fmt(x+'T12:00',{weekday:'long',day:'numeric',month:'long'})),money=x=>Number(x).toLocaleString('bg-BG',{minimumFractionDigits:2,maximumFractionDigits:2})+' €'
const plus=(day,n)=>iso(Date.parse(day+'T12:00Z')+n*86400000),monthTitle=m=>cap(fmt(m+'-01T12:00',{month:'long',year:'numeric'})).replace(' г.','')
const button=(a,t,k='',cls='',label='')=>'<button type="button" class="'+cls+'" data-g="'+a+'" data-k="'+escape(k)+'" '+(label?'aria-label="'+escape(label)+'"':'')+'>'+t+'</button>',go=(k,text,cls='')=>button('go',text||names[k],k,cls),ico=(a,i,label,k='')=>button(a,icon(i),k,'icon',label)
const logo='<div class="brand"><img src="/orbit.svg" alt="">SHIFT<span>OS</span><sup>8.1</sup></div>'
let requestId=0,ctx,d,F,me,layout,notices=[],m=today().slice(0,7),route='home',serial=0,hero,gate,ready=false,timeout,restore={},lastBase='home',authMode='login',showAll=false,selectedCat='',first=true
const on=k=>!F.off.includes(String(k))
function allowed(k){
 if(Object.hasOwn(aeNames,k))return on(300+Number(k.slice(2)))&&(+k.slice(2)<686||me.is_owner)
 if(Object.hasOwn(extensions74,k))return allowed(extensions74[k])
 if(k==='aurora')return true
 if(Object.hasOwn(routes74,k))return AU.can(+k.slice(2))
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
 if(j.vault)location.reload();if(!r.ok){if(ready&&[401,423,503].includes(r.status)&&(r.status===401||j.locked||j.maintenance))location.reload();throw Error(j.error||'Възникна грешка. Опитай отново.')}
 return j
}
function formField(k,title,value='',type='text',extra=''){return '<label>'+title+'<input name="'+k+'" type="'+type+'" value="'+escape(value)+'" '+extra+'></label>'}
const choice=(k,title,options,value)=>'<label>'+title+'<select name="'+k+'">'+Object.entries(options).map(([v,t])=>'<option value="'+v+'" '+(String(value)===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
function auth(mode='login'){
 authMode=mode;const reg=mode==='register',lock=mode==='unlock',maint=mode==='maintenance'
 root.innerHTML='<section class="welcome"><div class="sky"><canvas id="eclipse"></canvas>'+logo+'<div class="tag"><small>SHIFTOS 8.1 / AETHER</small><h1>Твоето време.<br>Твоят ритъм.</h1></div></div><div class="entry"><form id="auth7"><small>SHIFTOS ID</small><h2>'+(maint?'Поддръжка':lock?'Отключване':reg?'Нов профил':'Добре дошъл')+'</h2>'+(maint?'<p>'+escape(gate.message)+'</p>'+button('reload','Провери отново','','primary')+button('auth','Вход за администратор','login'):((lock?'':formField('username','Потребителско име','','text','required maxlength="32" autocomplete="username"'))+(lock?'<b id="lock74"></b>'+formField('pin','PIN · ако е настроен','','password','inputmode="numeric" maxlength="10"'):'')+formField('password',lock?'Или парола':'Парола','','password',(lock?'':'required ')+'autocomplete="'+(reg?'new-password':'current-password')+'"')+(reg?choice('position','Длъжност',{forecourt:'Външен служител',cashier:'Касиер'},'forecourt'):'')+'<button class="primary">'+(lock?'Отключи':reg?'Регистрация':'Вход')+icon('next')+'</button>'+(lock?button('logout','Изход'):button('auth',reg?'Имам профил':'Създай профил',reg?'login':'register','link'))))+'<p id="error7" role="alert"></p></form></div></section>'
 orbit($('eclipse'));brand8()
}
async function load(period=m){
 const request=++requestId
 const [a,b,f,q]=await Promise.all([api('g7/context?month='+period),api('omega18/home?month='+period),api('p19/flags'),api('v6/interface12/notifications').catch(()=>({items:[]}))])
 if(period!==m||request!==requestId)return false
 ctx=a;me=a.me;d=b;F=f;await AU.context();if(period!==m||request!==requestId)return false;notices=q.items.filter(x=>x.state!=='archived')
 layout=a.layout||{hidden:[],accent:'mint',oled:false,reduce:false,shortcuts:['pay19','night7','assist7','tools19']}
 theme();AU.automate();P19.sync?.(F,me);return true
}
function theme(){
 const html=document.documentElement;html.dataset.accent=layout.accent;html.classList.toggle('oled',layout.oled);html.classList.toggle('still',layout.reduce)
}
function avatar(){
 return '<span class="avatar">'+(String(me.avatar).startsWith('data:image/')?'<img src="'+escape(me.avatar)+'" alt="">':escape((me.first_name||me.username).slice(0,1).toUpperCase()))+'</span>'
}
function header(){
 const base=nav[route]?route:lastBase
 return '<header class="top">'+go('home',logo,'logoBtn')+'<nav class="tabs">'+AU.tabs().filter(([k])=>allowed(k)).map(([k,t])=>go(k,icon(k)+'<span>'+t+'</span>',base===k?'active':'')).join('')+'</nav><div class="row">'+(AU.can(212)?ico('au','edit','Бърза бележка','quick'):'')+(on(296)?ico('search','search','Търсене'):'')+(allowed('notifications')?button('go',icon('bell')+(notices.some(x=>x.state==='new')?'<i></i>':''),'notifications','icon','Известия'):'')+go(allowed('profile')?'profile':me.is_admin?'admin':'account',avatar(),'avatarBtn')+'</div></header>'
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
 AU.controls()+quickIQ()+'<div class="dashboard"><section class="hero"><canvas id="eclipse" style="filter:hue-rotate('+tintIQ()+'deg)"></canvas>'+(on(402)?button('iq','','open','iqplanet','Команден център'):'')+'<div class="heroInfo"><small><i class="pulse"></i>'+(d.current?'В МОМЕНТА':s?'СЛЕДВАЩА СМЯНА':'ГРАФИК')+'</small><h2>'+(s?types[s.kind]+' смяна':'Свободно време')+'</h2><p>'+(s?(y===t?'Днес':y===plus(t,1)?'Утре':y===plus(t,-1)?'Вчера':fmt(y+'T12:00',{day:'numeric',month:'short'}))+' · '+s.starts_at.slice(11,16)+' – '+s.ends_at.slice(11,16):'Нямаш предстоящи смени.')+'</p>'+(s?'<div class="count"><span>'+(d.current?'До края':'До началото')+'</span><strong id="counter"></strong></div>':go('schedule','Към графика '+icon('arrow'),'ghost'))+'</div>'+(s?button('day',icon('arrow'),y,'round','Виж смяната')+(d.current&&on(342)&&!ctx.confirmed.includes(s.id)?button('confirm',icon('check')+' Потвърди',s.id,'confirmHome'):''):'')+'</section>'+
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
 if(+k>=500)continue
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
 return title('Admin Center')+'<div class="split">'+section('Управление',links73(['au510','au473','au410','au216','au283','au220','au221','owner7','diag7'])+[tile('users7'),tile('manage19','Модули · '+Object.keys(F.modules).length),tile('rights7','Права, групи и графици'),tile('adminfull','Системни инструменти'),tile('migration')].join(''))+section('Състояние',pair('Профили',data.users.length)+pair('Спрени модули',data.global.length)+pair('Групи',Object.keys(data.groups).length)+pair('Копия на настройки',data.history.length)+pair('HTTP грешки в дневника',data.errors.length))+'</div>'
}
async function migration(){
 const x=await api('g7/migration')
 return title('Миграция')+section('Проверено · '+new Date(x.stamp).toLocaleString('bg-BG'),'<p>'+escape(x.backup||'Нова база данни')+'</p>'+Object.entries(x.after).map(([k,n])=>pair(({shifts:'Смени',users:'Профили',p19:'Фишове и документи',personal_salary:'Заплати',admins:'Администратори',settings:'Настройки',p19_switch:'Превключватели',abs20:'Absolute',calendar_absences:'Отсъствия',v41_shift_meta:'Потвърждения'})[k]||k,(x.before[k]??'—')+' → '+n+' ✓')).join(''))
}
function controls(){
 let category=selectedCat||'Всички'
 const q=$('modQ')?.value?.trim().toLowerCase()||''
 return Object.entries(F.modules).filter(([k,t])=>(k+' '+t).toLowerCase().includes(q)).filter(([k])=>category==='Всички'||category===(+k>=775?'Phantom':+k>=500?'Aurora':+k>=401?'Intelligence':+k>=355&&+k<=364?'Админ':+k>=316?'Absolute':+k?'Фишове и лични':'Основни')).map(([k,t])=>button('flag','<span>'+escape(t)+'<small>'+escape(k)+'</small></span><i class="switch '+(F.globalOff.includes(k)?'':'yes')+'"></i>',k,'flag')).join('')||'<p>Няма съвпадения.</p>'
}
function manager(){
 if(!['Основни','Фишове и лични','Absolute','Intelligence','Aurora','Phantom','Админ'].includes(selectedCat))selectedCat=''
 return title('Модули')+'<div class="panel"><input type="search" class="query" placeholder="Име или номер" id="modQ"><div class="chips">'+['','Основни','Фишове и лични','Absolute','Intelligence','Aurora','Phantom','Админ'].map(k=>button('modcat',k||'Всички',k,selectedCat===k?'sel':'')).join('')+'</div><p>Глобален режим · личните ограничения и планираните промени се управляват отделно.</p><div id="controls">'+controls()+'</div></div>'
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
 panel('Търсене',(AU.can(242)?go('au242','Spotlight · файлове и бележки','link'):'')+'<input class="query" id="query7" placeholder="Модул, смяна, действие…"><div id="results7">'+search('')+'</div>'+go('find19','Разширено търсене','link'));$('query7').focus()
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
 if(k==='open')return panel('Phantom · 01',iqList(['aurora','au211','au281','au233','au282','au284'])+iqList(iqKeys)+iqList(['schedule','notifications','preferences']))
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
 const menu=[['Aurora',['aurora','au211','au206','au217','au250','au280']],['Профил и достъп',['account','safe7','infinity']],['Екран и управление',['preferences','hand7','orbit7','phone7','studio']],['Работа и напомняния',['profile','mission18','notifications','watch7']],['Система',['diag7','chronicle','admin','manage19']]]
 body='<input class="query" id="settings73" type="search" placeholder="Търси настройка…"><div id="settingsList73">'+menu.map(([t,keys])=>section(t,links73(keys))).join('')+'</div><p id="settingsNone73" hidden>Няма съвпадения.</p>'
 }else if(k==='infinity')body=await social73()+links73(['au230','au233','team7'])
 else if(k==='intelligence'){
 const a=await api('v6/infinity/home')
 body=split73(section('Ниво '+a.level,pair('Опит',a.xp+' XP')+pair('Смени',a.shiftCount)+pair('Колекция',a.collectibles.filter(x=>x.earned).length+' / '+a.collectibles.length)+go('rank7','Месечни цели','link')),section('Отличия',a.collectibles.map(x=>pair(x.title,x.earned?x.icon+' Отключено':'Заключено')).join('')))+links73(['story7','rank7','profile'])+await badges73()
 }else if(k==='chronicle'){
 const items=await api('v6/changelog')
 body=items.reverse().map(x=>section(escape(x.version),'<small>'+escape(x.date)+'</small><p>'+escape(x.title)+'</p>'+x.items.map(t=>'<p>• '+escape(t)+'</p>').join(''))).join('')
 }else if(k==='adminfull'){body=await system73()
 }else if(k==='mission18'){
 const rates=await api('nexus/payroll/rules')
 body=split73(section('Нова ставка',field73('effective73','От дата',today(),'date')+field73('hour73','€/час',ctx.rates.hourly_rate,'number','step=".01" min="0"')+field73('credit73','Часове за нощна',ctx.rates.night_credit,'number','step=".01" min="0" max="24"')+nb('rate','Запази','primary')),section('По периоди',rates.map(x=>pair(x.effective_from,money(x.hourly_cents/100)+' · '+x.night_credit_centi/100+' ч')).join('')||empty7('Използва се основната ставка от профила.')))+links73(['earnings','pay19','watch7','assist7','au211','au240','au233','au248'])
 }else if(k==='quantum'){
 const a=await api('v4/data')
 body=split73(section('Личен календар',field73('when73','Дата',today(),'date')+field73('event73','Събитие','','text','maxlength="100"')+nb('event','Добави','primary')),section('Събития',a.events.map(x=>pair(x.date,x.title)+nb('erase:'+x.id,'Премахни','link')).join('')||empty7('Добави първото си събитие.')))+links73(['infinity','schedule','au212','au215','au213','au276'])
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
 if(['quantum','infinity','mission18'].includes(k))return top+links73([({quantum:'quantum74',infinity:'infinity74',mission18:'mission74'})[k]])+body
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

const AU=(()=>{
let state={prefs:{},grants:[]},all=[],holiday=[],station,clocks=[],files=[],eventList=[],recent=[],delta=0,mode='day',scene,year,comparison,focusDay,clockWindow,viewId=0
const ids=Object.keys(catalog74).map(Number),key=n=>'au'+n,can=n=>on(300+Number(n))&&(![501,502,505,507,508,510].includes(+n)||me.is_owner)&&(![482,483,484,488,506].includes(+n)||me.is_admin)&&(![442,443,444,445,446,450].includes(+n)||on(700))&&(![448,449].includes(+n)||on(699))&&(![220,283,410].includes(+n)||me.is_owner)&&(+n!==216||me.is_admin)&&(![233,285,399,400,442,443,444,445,446,447,448,449,450,451].includes(+n)||state.grants.includes(+n))
const p=n=>state.prefs[n]||{},now=()=>Date.now()+delta
const dateOf=t=>new Date(t).toLocaleDateString('sv-SE',{timeZone:'Europe/Sofia'})
const clock=t=>fmt(t,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}),stamp=t=>dateOf(t)+' · '+clock(t),local=t=>dateOf(t)+'T'+clock(t)
const timeCache=new Map()
const time=t=>{if(timeCache.has(t))return timeCache.get(t);const [date,hour]=t.split('T');const n=Date.parse(t+'Z');if(!Number.isFinite(n))throw Error('Провери датата и часа.');for(const off of [2,3]){const ms=n-off*3600000;if(local(ms)===date+'T'+hour.slice(0,5)){timeCache.set(t,ms);return ms}}throw Error('Невалиден час в София.')}
const hours=(t,signed=false)=>{const a=Math.round(t/60000);return (a<0?'−':signed&&a>0?'+':'')+Math.floor(Math.abs(a)/60)+' ч '+pad(Math.abs(a)%60)+' мин'}
const timer=t=>{const a=Math.max(0,Math.floor(t/1000));return [Math.floor(a/3600),Math.floor(a/60)%60,a%60].map(pad).join(':')}
const btn=(a,t,c='')=>button('au',t,a,c),row=strip7,card=section,field=(id,t,v='',type='text',extra='')=>field73('au'+id,t,v,type,extra)
const val=id=>$('au'+id)?.value.trim()||'',yes=id=>$('au'+id)?.checked===true
const sel=(id,t,obj,v)=>'<label>'+t+'<select id="au'+id+'">'+optsIQ(obj,String(v))+'</select></label>'
const check=(id,t,v)=>tick73('au'+id,t,v)
const area=(id,t,v='',max=3000)=>'<label>'+t+'<textarea id="au'+id+'" maxlength="'+max+'">'+escape(v)+'</textarea></label>'
const empty=empty7,save=(title='Запази')=>btn('save',title,'primary'),links=list=>links73(list.map(key)),message=x=>'<p>'+escape(x)+'</p>'
const read=(obj,k,def=[])=>{try{const a=JSON.parse(obj[k]);return Array.isArray(a)?a:def}catch{return def}}
const call=(path,b)=>api('au/'+path,b)
const set=async(n,v)=>{await call('prefs/'+n,v);state.prefs[n]=v}
const patch=(n,x)=>set(n,{...p(n),...x})
const type=s=>types[s.kind]||'Друга',ts=s=>time(s.starts_at),te=s=>time(s.ends_at)
const describe=s=>s?type(s)+' · '+s.starts_at.replace('T',' ')+' – '+s.ends_at.slice(11):'Извън графика'
const done=()=>all.filter(s=>te(s)<=now()),current=()=>all.find(x=>ts(x)<=now()&&te(x)>now()),next=()=>all.find(x=>ts(x)>now())
const tally=a=>({count:a.length,night:a.filter(s=>s.kind==='night').length,day:a.filter(s=>s.kind==='day').length,work:a.reduce((sum,s)=>sum+te(s)-ts(s),0)})
const planOf=x=>typeof x?.plan==='string'?JSON.parse(x.plan):x?.plan
const duration=x=>(x.finish||x.paused||now())-x.start-x.rest,planned=x=>planOf(x)?te(planOf(x))-ts(planOf(x)):0
const listTime=a=>a.map(x=>'<article class="entry74">'+pair(stamp(x.start),hours(duration(x)))+message(describe(planOf(x)))+row(btn('edit:'+x.id,'Коригирай')+(can(240)?btn('report:'+x.id,'Отчет'):''))+'</article>').join('')||empty('Няма приключени записи за този месец.')
const download=(file,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
const json=(data,name)=>download(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),name+'.json')
const activeId=()=>Number(route.slice(2))
const recentKey=()=>iqKey()+':recent'
async function context(){
 const data=await call('context');state=data;delta=state.now-Date.now()
 try{recent=JSON.parse(localStorage.getItem(recentKey())||'[]')}catch{recent=[]}
}
async function loadAll(){
 const a=await api('omega18/home?month='+m+'&history19=1');all=a.all19||[]
}
const groups74=[["Днес", [475, 476, 477, 479, 494, 495, 496, 499]], ["Екип", [482, 483, 484, 485, 486, 487, 488, 489, 490]], ["Споделяне", [491, 493, 497, 500, 511]], ["Свободно време", [513, 514, 515, 519, 520]], ["Управление", [501, 502, 503, 505, 506, 507, 508, 510]]].concat([["Денят ми", [293, 298, 301, 305, 310, 311, 337, 343, 344]], ["Вселената", [345, 312, 313, 314, 315, 316, 317, 372, 374, 385, 422, 423, 424]], ["Android Companion", [473, 441, 351, 364, 432, 433, 434, 435, 436, 437, 438, 439, 440]], ["Station 3D", [399, 400, 442, 443, 444, 445, 446, 447, 448, 449, 450, 451]], ["Museum & Legacy", [341, 416, 420, 421, 452, 453, 454, 455, 456, 457, 458, 459, 460, 461, 471, 472]], ["Администриране", [410]]].concat([['Днес',[211,281,282,209,203,202,273,238,240]],['Екип и обект',[233,230,204,214,212,215,205]],['Моето време',[226,227,213,272,276,252,257,258,259,219,284]],['Изглед и управление',[280,210,217,201,206,207,208,242,243]],['Данни и достъп',[248,250,218,261,221,216,285,283,220]]]))
function directory(){return title('Supernova',ico('go','search','Търсене','au242'))+groups74.map(([t,ns])=>ns.some(can)?'<h2>'+t+'</h2>'+links(ns):'').join('')}
function controls(){
 const active=state.active
 if(!p(211).enabled||!can(211))return ''
 return '<div class="punch74">'+(active?'<b data-clock74>'+timer(duration(active))+'</b>'+btn(active.paused?'resume':'pause',active.paused?'Продължи':'Почивка')+btn('finish','Приключи работа','primary'):btn('start',icon('time')+' Започни работа','primary'))+'</div>'
}
function timeSummary(n){
 const month=clockWindow||m
 const items=clocks.filter(x=>x.finish&&dateOf(x.start).startsWith(month)),a=items.filter(x=>x.plan)
 const sum=a.reduce((s,x)=>s+duration(x)-planned(x),0)
 const avg=f=>a.length?hours(a.reduce((s,x)=>s+f(x),0)/a.length,true):'—'
 const average=field=>{if(!a.length)return '—';const mins=a.map(x=>{const [h,m]=clock(x[field]).split(':').map(Number);return (h*60+m)*Math.PI/720});const angle=Math.atan2(mins.reduce((s,r)=>s+Math.sin(r),0),mins.reduce((s,r)=>s+Math.cos(r),0));const t=Math.round(angle*720/Math.PI+1440)%1440;return pad(Math.floor(t/60))+':'+pad(t%60)}
 return card('Реални часове',field('clockMonth','Месец',month,'month')+pair('Изработени',hours(items.reduce((s,x)=>s+duration(x),0)))+pair('Почивки',hours(items.reduce((s,x)=>s+x.rest,0)))+pair('Сравними смени',a.length+' / '+items.length)+pair('Баланс · месец',hours(sum,true))+pair('Баланс · година',hours(clocks.filter(x=>x.finish&&x.plan&&dateOf(x.start).slice(0,4)===month.slice(0,4)).reduce((s,x)=>s+duration(x)-planned(x),0),true))+(n===227?pair('Средно начало',average('start'))+pair('Среден край',average('finish'))+pair('Средна продължителност',a.length?hours(a.reduce((s,x)=>s+duration(x),0)/a.length):'—')+pair('Ранно застъпване',a.filter(x=>x.start<ts(x.plan)).length)+pair('Отклонение в началото',avg(x=>x.start-ts(x.plan)))+pair('Отклонение в края',avg(x=>x.finish-te(x.plan))):'')+message('Балансът сравнява реалното време без почивките с продължителността по график. Извънредните записи без план се броят само в общите часове.'))+card('Записи',n===211?listTime(items):items.map(x=>pair(stamp(x.start),x.plan?hours(duration(x)-planned(x),true):hours(duration(x)))).join('')||empty('Няма отчетени смени.'))
}
function clockPage(){
 const x=state.active
 return card(p(211).enabled?'Отчитането е активно':'Отчитането е изключено',message('Реалните часове се пазят отделно от графика, фишовете и заплатата.')+(x?pair('Начало',stamp(x.start))+message(describe(planOf(x)))+((planOf(x)&&te(planOf(x))<now()||now()-x.start>46800000)?message('Провери дали си приключил работа. Можеш да зададеш реалния край.'):''):'')+controls()+row((x?btn('edit:'+x.id,'Задай реален край'):btn('enable',p(211).enabled?'Изключи':'Активирай Time Clock','primary'))+(p(211).enabled?btn('manual','Минала смяна'):'')))+links([226,227,240])+(p(211).enabled?timeSummary(211):'')
}
function timeEditor(id){
 const x=clocks.find(a=>a.id===id),s=planOf(x)
 const end=x?.finish||(s&&te(s)<now()&&te(s)>x.start?te(s):now())
 panel(x?'Реални часове':'Добави минала смяна',(x?message(describe(s)):sel('shift','По график',{'0':'Извън графика',...Object.fromEntries(done().reverse().map(s=>[s.id,describe(s)]))},0))+field('start','Начало · София',local(x?.start||end-43200000),'datetime-local')+field('end','Край · София',local(end),'datetime-local')+field('rest','Почивки в минути',Math.max(0,Math.round(((x?.rest||0)+(x?.paused?Math.max(0,end-x.paused):0))/60000)),'number','min="0"')+btn('timeSave:'+(x?.id||0),'Запази часовете','primary'))
}
let reportId=0
function report(){
 const x=clocks.find(s=>s.id===reportId)||clocks[0],s=x?.plan||done().at(-1)
 if(!s&&!x)return empty('Няма приключили смени.')
 const day=x?dateOf(x.start):y7(s)
 const text=[describe(s),x?'Реално · '+stamp(x.start)+' – '+stamp(x.finish):'Липсва реален запис',x?'След почивки · '+hours(duration(x)):'',x&&s?'Баланс · '+hours(duration(x)-planned(x),true):'',s?.note||'',...read(p(282),'log').filter(y=>y.day===day).map(y=>y.text),p(240)[day]||''].filter(Boolean).join('\n')
 return card('Предаване · '+day,(clocks.length?sel('report','Приключена смяна',Object.fromEntries(clocks.map(x=>[x.id,stamp(x.start)])),x.id):'')+'<pre id="report74">'+escape(text)+'</pre>'+area('note','Бележка за предаване',p(240)[day]||'')+row(btn('handover:'+day,'Запази')+btn('copyReport','Копирай')+btn('downloadReport','Свали TXT')))
}
function radar(){
 const gaps=all.slice(1).map((s,i)=>({s,gap:ts(s)-te(all[i])})).filter(x=>x.gap<43200000)
 const periods=all.filter(s=>te(s)>now()&&ts(s)<now()+604800000)
 return card('Следващите 7 дни',pair('Планирани смени',periods.length)+pair('Часове по цели смени',hours(tally(periods).work))+pair('Нощни',tally(periods).night)+check('watch','Сигнал за промени, докато сайтът е отворен',p(205).watch)+save())+card('Почивки под 12 часа',gaps.slice(-25).reverse().map(x=>pair(describe(x.s),hours(x.gap))).join('')||empty('Няма засечени конфликти.'))+links([272,230])
}
const status74={idle:'За проверка',ok:'Проверена',clean:'Почистена',issue:'Проблем'}
function mapPage(){
 const cells=Array.from({length:station.count},(_,i)=>{const x=station.cells[i+1]||{status:'idle'};return btn('cell:'+(i+1),'<small>КОЛОНКА</small><b>'+pad(i+1)+'</b><span>'+status74[x.status]+'</span>','pump74 '+x.status)}).join('')
 return card('Площадка · '+station.count,message('Обща карта за разрешените профили. Избери колонка за проверка.')+'<div class="pumps74">'+cells+'</div>'+row(btn('refresh','Обнови')+(me.is_owner?btn('count:'+(station.count===6?12:6),'Покажи '+(station.count===6?12:6)+' колонки')+go('au216','Достъп'):'')))+card('Отворени проблеми',Object.entries(station.cells).filter(([id,x])=>+id<=station.count&&x.status==='issue').map(([id,x])=>pair('№ '+id,x.note||'Проверка')).join('')||empty('Няма отбелязани проблеми.'))
}
const modes74={day:'Дневна',night:'Нощна',free:'Почивка'}
function checklist(n){
 const r=p(n),k=n===204?mode:'bag',items=(r[k]??(n===214?'Телефон\nЗарядно\nВода\nКлючове':'')).split('\n').filter(Boolean)
 const y=current()?y7(current()):today()
 return card(n===204?'Моят ритъм':'Преди тръгване',(n===204?sel('routine','Рутина',modes74,mode):'')+items.map((s,i)=>check('list'+i,s,r[k+'Date']===y&&read(r,k+'Done').includes(i))).join('')+row(btn('checklist:'+k,'Запази отметките'))+fold73('Редактирай списъка',area('items','По един ред на задача',items.join('\n'))+btn('listSave:'+k,'Обнови списъка','primary')))
}
function cloudDates(n){
 const a=read(p(n),'list').sort((x,y)=>n===215?x.date.localeCompare(y.date):y.id-x.id)
 return card(n===215?'Нов брояч':'Нова бележка',area('text',n===215?'Събитие':'Бележка','',500)+field('when','Дата',today(),'date')+btn('addMemo:'+n,'Добави','primary'))+card('Запазени',a.map(x=>'<article class="entry74">'+pair(x.date,n===215?Math.round((Date.parse(x.date)-Date.parse(today()))/86400000)+' дни':'')+message(x.text)+btn('delMemo:'+x.id,'Премахни','link')+'</article>').join('')||empty('Няма записи.'))
}
function availability(){
 const q=p(230),day=focusDay||today()
 return card('Лична наличност',field('availability','Дата',day,'date')+sel('avail','Мога да поема',{'':'Без предпочитание',day:'Дневна',night:'Нощна',off:'Не съм на разположение',both:'Дневна или нощна'},q[day])+save()+message('Отбелязването е лично. Графикът се запазва без промени.'))+card('Дати',Object.entries(q).sort().map(([d,v])=>pair(d,({...modes74,off:'Зает',both:'Всяка смяна'})[v])).join('')||empty('Избери ден от календара.'))
}
function awake(n){
 const q=p(n),s=next(),trip=Number(q.trip??30),prep=Number(q.prep??45)
 return card(n===202?'Подготовка':'Преди да потеглиш',message(describe(s))+(s?(n===202?pair('Ставане',stamp(ts(s)-(trip+prep)*60000)):'')+pair('Тръгване',stamp(ts(s)-trip*60000))+pair('При тръгване сега',stamp(now()+trip*60000)):'')+field('trip','Път · минути',trip,'number','min="0" max="480"')+(n===202?field('prep','Подготовка · минути',prep,'number','min="0" max="480"'):'')+row(save()+(n===273?btn('speakDrive','Чуй преди път'):''))+message(n===273?'Времето за път е по твоя оценка. Използвай екрана само докато си паркирал.':'Разчет по следващата смяна. Не задава системна аларма.'))
}
function timeline72(){
 const begin=now(),end=begin+72*3600000,list=[]
 let last=begin
 for(const s of all.filter(s=>te(s)>begin&&ts(s)<end)){
 if(ts(s)>last)list.push([last,ts(s),'Свободно'])
 list.push([Math.max(begin,ts(s)),Math.min(end,te(s)),type(s)]);last=Math.max(last,te(s))
 }
 if(last<end)list.push([last,end,'Свободно'])
 return card('От сега до '+stamp(end),list.map(([a,b,t])=>'<article class="entry74">'+pair(t,hours(b-a))+message(stamp(a)+' — '+stamp(b))+'<progress max="72" value="'+(b-a)/3600000+'"></progress></article>').join(''))
}
const yearField=()=>sel('year','Година',Object.fromEntries([...new Set([today().slice(0,4),...all.map(s=>y7(s).slice(0,4))])].map(y=>[y,y])),year)
const facts=a=>{const t=tally(a);return pair('Смени',t.count)+pair('Дневни',t.day)+pair('Нощни',t.night)+pair('Планирана продължителност',hours(t.work))}
const months74=a=>Array.from({length:12},(_,i)=>a.filter(s=>+s.starts_at.slice(5,7)===i+1))
function reports(n){
 const a=done(),t=tally(a),y=a.filter(s=>s.starts_at.startsWith(year)),x=tally(y)
 if(n===252)return card('Моят профил',h(!a.length?'Без история':t.night>t.count*.55?'Нощна птица':t.day>t.count*.55?'Ранобуден':'Смесен ритъм')+message('По приключили смени. Над 55% от един вид определят водещия ритъм.')+facts(a)+pair('Дял нощни',Math.round(100*t.night/Math.max(1,t.count))+'%'))
 if(n===258){
 const b=comparison||offset7(m,-12),compare=z=>card(monthTitle(z),facts(a.filter(s=>s.starts_at.startsWith(z))))
 return card('Приключили смени',field('first','Първи период',m,'month')+field('second','Втори период',b,'month'))+split73(compare(m),compare(b))+card('Разлика в часовете',hours(tally(a.filter(s=>s.starts_at.startsWith(m))).work-tally(a.filter(s=>s.starts_at.startsWith(b))).work,true))
 }
 if(n===259){
 const past=a.filter(s=>ts(s)>=now()-90*86400000),v=tally(past),days=Math.max(1,Math.min(90,Math.ceil((now()-ts(a[0]||{starts_at:today()+'T00:00'}))/86400000)))
 const goal=(name,count,step,recent)=>{const target=(Math.floor(count/step)+1)*step,wait=recent?Math.ceil((target-count)*days/recent):0
 return card(name+' · '+target,pair('Постигнати',Math.floor(count))+'<progress max="'+target+'" value="'+count+'"></progress>'+pair('Прогноза',wait&&wait<36500?plus(today(),wait):'Недостатъчно данни'))}
 return message('Линейна оценка по последните до 90 дни.')+goal('Смени',t.count,100,v.count)+goal('Нощни',t.night,50,v.night)+goal('Часове по график',t.work/3600000,1000,v.work/3600000)
 }
 if(n===276||n===213){
 const e=[...y.map(s=>({d:y7(s),t:describe(s),id:s.id})),...historyDays.filter(s=>s.date.startsWith(year)).map(x=>({d:x.date,t:types[x.kind]})),...read(p(215),'list').filter(x=>x.date.startsWith(year)).map(x=>({d:x.date,t:x.text})),...read(p(212),'list').filter(x=>x.date.startsWith(year)).map(x=>({d:x.date,t:x.text}))].sort((a,b)=>a.d.localeCompare(b.d))
 return card('Моята история',yearField()+(n===276?'<input type="range" id="auzoom" min="0" max="2" value="'+zoom+'" aria-label="Година, месец или ден">'+row(['Година','Месеци','Дати'].map((l,i)=>btn('zoom:'+i,l,zoom===i?'sel':'')).join('')):'')+facts(y))+(n===276&&zoom===0?card('Съзвездия на месеците',months74(y).map((a,i)=>btn('zoomMonth:'+pad(i+1),pair(monthTitle(year+'-'+pad(i+1)),a.length+' смени'),'result')).join('')):Array.from({length:12},(_,i)=>{const mon=year+'-'+pad(i+1),a=e.filter(x=>x.d.startsWith(mon));if(!a.length)return ''
 const content='<div class="trail74">'+a.map(x=>x.id?btn('shift:'+x.id,escape(x.t),'result'):pair(x.d,x.t)).join('')+'</div>'
 return n===276&&zoom===1?fold73(monthTitle(mon)+' · '+a.length,content):card(monthTitle(mon),content)}).join('')||empty('Няма събития.'))
 }
 if(n===284)return card('Моята галактика',yearField()+'<canvas id="stars74" aria-label="Избери звезда за смяна"></canvas>'+message('Дневни в златно, нощни във виолетово, празници в червено. Докосни звезда за подробности.')+links([276]))
 return card('SHIFTOS · '+year,yearField()+facts(y)+pair('Най-натоварен месец',x.count?monthTitle(year+'-'+pad(1+months74(y).map(z=>z.length).indexOf(Math.max(...months74(y).map(z=>z.length))))):'—')+'<canvas id="poster74" width="1080" height="1440"></canvas>'+btn('poster','Свали PNG','primary'))
}
let zoom=1,historyDays=[],starDots=[]
function poster(c){
 const g=c.getContext('2d'),a=done().filter(s=>s.starts_at.startsWith(year)),t=tally(a)
 const bg=g.createRadialGradient(910,290,0,910,290,1200);bg.addColorStop(0,'#274b63');bg.addColorStop(.55,'#132038');bg.addColorStop(1,'#080d19');g.fillStyle=bg;g.fillRect(0,0,1080,1440)
 function text(t,x,y,size,color='#e6f4ff'){g.fillStyle=color;g.font='600 '+size+'px system-ui';g.fillText(t,x,y,935)}
 for(let i=0;i<350;i++){g.fillStyle='#ceeaff55';g.fillRect(i*757%1080,i*i*9%550,2,2)}
 const orb=g.createRadialGradient(680,380,10,755,286,225);orb.addColorStop(0,'#0a1422');orb.addColorStop(.83,'#0e2032');orb.addColorStop(1,'#7bfade');g.fillStyle=orb;g.beginPath();g.arc(755,286,225,0,Math.PI*2);g.fill();g.strokeStyle='#8effef99';g.lineWidth=3;g.beginPath();g.ellipse(755,286,320,66,-.42,0,Math.PI*2);g.stroke()
 text('SHIFTOS   /   SUPERNOVA',70,100,32,'#7bfade');text(year,65,315,144);text('Моята година',70,405,48)
 text(t.count+' смени',70,620,74);text(t.night+' нощни    ·    '+hours(t.work)+' по график',70,698,38,'#91f7d8')
 months74(a).forEach((list,i)=>{const x=75+i%3*320,y=840+Math.floor(i/3)*130;text(monthTitle(year+'-'+pad(i+1)).split(' ')[0],x,y,29);text(list.length,x+205,y,29,'#7bfade')
 list.forEach((s,j)=>{g.fillStyle=s.kind==='night'?'#bea5fc':'#f9d999';g.fillRect(x+j%31*8,y+28+Math.floor(j/31)*16,5,12)})})
 text('@'+me.username+'    /    '+today(),70,1360,30,'#a8b7ce')
}
function galaxy(c){
 const a=done().filter(s=>s.starts_at.startsWith(year)),g=c.getContext('2d'),w=c.width=900,h=c.height=1200
 starDots=[]
 for(const [i,group] of months74(a).entries()){
 const cx=150+300*(i%3),cy=145+300*Math.floor(i/3)
 g.fillStyle='#adc4db';g.font='24px system-ui';g.textAlign='center';g.fillText(monthTitle(year+'-'+pad(i+1)).split(' ')[0],cx,cy+134)
 group.forEach((s,j)=>{const radius=19*Math.sqrt(j),ang=j*2.4+i;starDots.push({x:cx+Math.cos(ang)*radius,y:cy+Math.sin(ang)*radius,s,color:holiday.includes(y7(s))?'#ff646f':s.kind==='night'?'#bf93ff':'#ffda82'})})
 }
 const background=g.getImageData(0,0,w,h)
 function frame(t){
 if(!c.isConnected)return
 if(!document.hidden){g.putImageData(background,0,0)
 starDots.forEach(({x,y,color},i)=>{g.shadowColor=color;g.shadowBlur=15;g.fillStyle=color;g.beginPath();g.arc(x,y,6+Math.sin(i+t/950),0,Math.PI*2);g.fill()})}
 if(!layout.reduce&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(()=>requestAnimationFrame(frame),90)
 }
 frame(0)
 c.onclick=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*w/r.width,y=(e.clientY-r.top)*h/r.height,a=starDots.map(v=>({...v,d:Math.hypot(x-v.x,y-v.y)})).sort((a,b)=>a.d-b.d)[0];if(a?.d<32)action('shift:'+a.s.id).catch(error)}
}
function eventPage(){
 return card('Дневник на смените',message('От инсталирането на AURORA. Възстановяването минава през проверките на Ultra.')+(eventList.map((x,i)=>'<article class="entry74">'+pair(({INSERT:'Добавяне',UPDATE:'Редакция',DELETE:'Изтриване'})[x.op],stamp(x.stamp))+[x.old,x.fresh].filter(Boolean).map(s=>message(describe(s)+' · '+s.note)).join('')+btn('asof:'+x.id,'Преди промяната')+(on(411)&&allowed('schedule')?btn('reverse:'+i,'Преглед на връщането','link'):'')+'</article>').join('')||empty('Няма нови промени.'))+(eventList.length>=100?btn('older','По-стари'):''))+links([276])
}
function devices74(a){
 return card('Активни сесии',a.map(x=>'<article class="entry74">'+pair(x.current?'Тук':x.locked?'Заключено':'Друга сесия',x.last?stamp(x.last):'Преди AURORA')+message(x.agent||'Отвори сайта от това устройство за повече информация.')+pair('Изтича',stamp(x.expires_at))+(!x.current&&x.id?btn('revoke:'+x.id,'Прекрати','danger'):'')+'</article>').join(''))+go('safe7','Прекрати всички останали сесии','link')
}
function filePage(){
 return card('Лични файлове',message('До 5 MB на файл · общо '+(files.reduce((s,x)=>s+x.size,0)/1048576).toFixed(2)+' / 50 MB. Файловете се пазят в базата на приложението.')+field('file','Избери файл','','file')+btn('upload','Качи','primary'))+card('Библиотека',field('fileQuery','Филтър','','search')+'<div id="auFiles">'+fileRows('')+'</div>')+links73(['pay19','au257','au218'])
}
const fileRows=q=>files.filter(x=>matches(x.name,q)).map(x=>'<article class="entry74">'+pair(x.name,Math.ceil(x.size/1024)+' KB')+row('<a class="link" href="/api/au/file/'+x.id+'" download>Свали</a>'+btn('delFile:'+x.id,'Изтрий','danger'))+'</article>').join('')||empty('Няма файлове.')
function spotlight(q){
 if(!q)return links([243,211,233,281,218])
 const test=s=>q.toLowerCase().split(/\s+/).every(w=>matches(s,w))
 return search(q)+files.filter(x=>test(x.name)).map(x=>'<a class="result" href="/api/au/file/'+x.id+'" download>'+escape(x.name)+'</a>').join('')+read(p(212),'list').filter(x=>test(x.text+x.date)).map(x=>go('au212',escape(x.date+' '+x.text),'result')).join('')+all.filter(s=>!y7(s).startsWith(m)&&test(describe(s)+' '+s.note)).slice(-40).map(s=>btn('shift:'+s.id,escape(describe(s)),'result')).join('')
}
function apiPage(x){
 return card('Само за четене',message('Срок 30 дни. Издаването заменя стария ключ. Показва само обобщения за приключили смени, включително продължителност по график.')+(x.expires?pair('Валиден до',stamp(x.expires))+pair('Права',x.scope):'')+sel('scope','Какво да споделям',{counts:'Брой смени и нощни',hours:'Часове по график',all:'Двете обобщения'},'counts')+row(btn('key','Издай ключ','primary')+(x.expires?btn('removeKey','Отмени ключа','danger'):''))+'<pre>GET '+escape(location.origin)+'/api/aurora/stats\nAuthorization: Bearer TOKEN</pre>')
}
function backups74(a){
 return card('Личен архив',message('В базата се пазят последните 10 версии. Включват смени, реални часове, отсъствия, заплати, етикети, ставки и настройки на Aurora. Свали JSON за независимо копие. Файловете и паролите не се включват.')+btn('backup','Създай копие','primary'))+card('Облачни версии',a.map(x=>pair(stamp(x.stamp),Math.ceil(x.size/1024)+' KB')+row(btn('getBackup:'+x.id,'Свали JSON')+btn('restore:'+x.id,'Преглед преди връщане'))).join('')||empty('Няма копия.'))
}
function nightPage(){
 const x=current()||next(),a=p(282),day=x?y7(x):today(),log=read(a,'log').filter(y=>y.day===day)
 return card('Нощно табло','<div class="night74"><small>'+escape(describe(x))+'</small><strong id="auTime"></strong><p id="auLeft"></p><progress id="auProg" max="100"></progress><p id="auSun"></p></div>'+row(btn('ambient','Цял екран')+go('night7','Изгрев и задачи'))+check('solo','Сам на обекта',a.solo)+field('interval','Интервал за обход · минути',a.interval||60,'number','min="5" max="360"')+save()+'<p id="auPatrol"></p>')+card('Дневник',area('note','Събитие или бележка')+row(btn('log:Обход','Обход')+btn('log:Инцидент','Инцидент')+btn('log:Предаване','Предаване'))+log.map(x=>message(x.text)).join(''))+links([204,233,238,240])
}
function speak(t){
 if(!window.speechSynthesis)throw Error('Липсва синтез на реч.')
 const s=new SpeechSynthesisUtterance(t);s.lang='bg-BG';speechSynthesis.cancel();speechSynthesis.speak(s)
}
function assistant(){
 return card('Симона · на български',message('Локални команди, включително на шльокавица. Гласът може да се обработва от браузъра.')+'<div id="auChat">'+chats()+'</div>'+field('ask','Попитай или въведи команда','','text','placeholder="Добави нощна на 15"')+row(btn('ask','Изпрати','primary')+btn('mic','Глас')+btn('say','Прочети')+btn('forget','Изчисти'))+row(['Следваща смяна','Колко часа','Кога почивам','Добави дневна утре'].map((x,i)=>btn('hint:'+i,x)).join(''))+'<div id="auSuggestion"></div>')+links73(['sim7','au242','au201'])
}
const chats=()=>read(p(281),'chat').slice(-12).map(x=>'<article class="entry74"><b>'+escape(x.q)+'</b>'+message(x.a)+'</article>').join('')
let suggested
async function ask(){
 const q=val('ask').slice(0,400),s=latin(q),x=next()
 if(!q)return
 let a='',suggest=''
 suggested=null
 if(/dobavi|slozhi|zapis|iskam|oshte/.test(s)&&/nosht|dnev/.test(s)){
 const date=q.match(/20\d\d-\d\d-\d\d/)?.[0]||(/utre/.test(s)?plus(today(),1):/dnes/.test(s)?today():m+'-'+pad(Number(q.match(/\d{1,2}/)?.[0]||0)))
 if(!/^20\d\d-\d\d-\d\d$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)throw Error('Уточни датата във формат ГГГГ-ММ-ДД.')
 suggested=preset7(date,/nosht/.test(s)?'night':'day')
 a='Предложение · '+describe(suggested)+'. 12 ч по график. Не е записано.'
 if(on(411)&&allowed('schedule'))suggest=btn('proposal','Провери и прегледай','primary')
 }else if(/pochiv|svobod/.test(s))a='Свободни дати през '+m+' · '+briefIQ().free.join(', ')
 else if(/chas|kolko/.test(s))a=iqText()
 else if(/sledva|koga|smena|smyana/.test(s))a=x?describe(x):'Нямаш предстояща смяна.'
 else if(/nosht/.test(s))a=describe(all.find(x=>x.kind==='night'&&ts(x)>now()))
 else {a='Намерих следните действия.';suggest=spotlight(q)}
 await patch(281,{chat:JSON.stringify([...read(p(281),'chat'),{q,a}].slice(-30))})
 $('auChat').innerHTML=chats();$('auChat').scrollTop=$('auChat').scrollHeight;$('auask').value='';$('auSuggestion').innerHTML=suggest
}
const themes={original:'Eclipse',earth:'Нощна планета',aurora:'Северно сияние',hole:'Черна дупка'}
const blocks=['hero','income','weekly','quick','future'],blockTitles=['Планета','Доходи','Седмица','Бързи действия','График']
function configPage(n){
 const q=p(n)
 if(n===217){
 const order=read(q,'order',blocks).filter(x=>blocks.includes(x))
 return card('Начален екран',message('Влачи картите или използвай стрелките. Видимостта се настройва от „Външен вид“.')+'<div id="auOrder">'+order.map((x,i)=>'<div draggable="true" data-block="'+x+'" class="block74">'+icon('apps')+'<b>'+blockTitles[blocks.indexOf(x)]+'</b>'+btn('up:'+i,'↑')+btn('wide:'+i,q[x]?'Стандарт':'Широка')+'</div>').join('')+'</div>'+row(btn('default','По подразбиране')+go('preferences')))}
 if(n===280||n===210||n===285)return card('Визуален профил',sel('theme','Сцена',themes,q.theme||'original')+sel('fps','Движение',{0:'Статично',8:'Eco',20:'Balanced',30:'Ultra'},q.fps??20)+sel('accent','Акцент',{auto:'По подразбиране',mint:'Мента',ice:'Лед',gold:'Злато',iris:'Ирис'},q.accent)+check('ring','Прогрес на смяната',q.ring)+check('compact','Компактни карти',q.compact)+(n===210?field('scene','Име на сцена'):'')+save(n===210?'Запази сцена':n===285?'Преглед':'Приложи')+(n===210?read(q,'scenes').map((x,i)=>row(btn('apply:'+i,escape(x.name))+btn('removeScene:'+i,'Изтрий'))).join(''):'')+(n===285?'<canvas id="scene74"></canvas>':''))
 if(n===201)return card('Правила при отваряне',message('Правилата се изпълняват, когато сайтът е отворен. Първото съвпадение избира екран.')+Object.entries(modes74).map(([k,t])=>sel(k,t,{'':'Без действие',...Object.fromEntries([209,282,204,214,273,240].filter(can).map(x=>[x,catalog74[x]]))},q[k])).join('')+check('oled','Автоматичен OLED при нощна',q.oled)+save())
 if(n===206)return card('PIN на приложението',message('Използвай 6–10 цифри. За премахване остави PIN празен. Можеш винаги да отключиш с паролата.')+field('password','Текуща парола','','password','autocomplete="current-password"')+field('pin','Нов PIN','','password','inputmode="numeric" autocomplete="new-password"')+row(btn('pin','Запази','primary')+button('lock','Заключи сега')))
 return card(catalog74[n],check('enabled',n===207?'Показвай капсулата над навигацията':'Пускай при зареждане на сайта',q.enabled)+save())
}
function sentinelView(x){
 return card('Проверка на системата',pair('SQLite',x.integrity?'OK':'Нужна е проверка')+pair('Еднакво начало',x.duplicates)+pair('Невалидни часове',x.invalid)+pair('Личен архив',x.backup?stamp(x.backup):'Липсва')+pair('Активна работа',x.orphan?'Провери края на смяната':x.clock?'Да':'Не')+pair('Достъпни модули',ids.filter(can).length+' / '+x.modules)+pair('Интерфейс',document.querySelector('.workspace')?'Зареден':'Провери')+row(btn('refresh','Провери пак')+btn('diag','Свали доклад')))+links([218,205,211,272])
}
function weatherPage(){
 return card('София · прогноза по смяна',message('Избери смяна за следващите 7 дни. При заявка браузърът се свързва с Open-Meteo с координатите на София.')+sel('weather','Период',{'0':'Следващите 12 часа',...Object.fromEntries(all.filter(x=>te(x)>now()&&ts(x)<now()+604800000).map(x=>[x.id,describe(x)]))},p(238).shift)+btn('forecast','Покажи прогнозата','primary')+'<div id="auWeather"></div><a class="link" href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo</a>')
}
async function weather(){
 const s=all.find(x=>x.id===+val('weather')),start=s?ts(s):now(),end=s?te(s):start+43200000
 const target=$('auWeather');target.textContent='Зареждане…'
 try{
 const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=42.6977&longitude=23.3219&hourly=temperature_2m,apparent_temperature&forecast_days=9&past_days=1&timeformat=unixtime',{signal:AbortSignal.timeout(9000),referrerPolicy:'no-referrer'})
 const a=(await r.json()).hourly,z=a.time.map((t,i)=>({t:t*1000,c:a.temperature_2m[i],f:a.apparent_temperature[i]})).filter(x=>x.t>=Math.floor(start/3600000)*3600000&&x.t<end&&Number.isFinite(x.c))
 if(!z.length)throw Error()
 const min=Math.min(...z.map(x=>x.c)),max=Math.max(...z.map(x=>x.c))
 target.innerHTML=pair('Температура',min+'° до '+max+'°')+z.map(x=>'<div class="temp74"><small>'+clock(x.t)+'</small><progress max="'+(max-min+1)+'" value="'+(x.c-min+1)+'"></progress><b>'+x.c+'°</b><span>'+escape(x.f)+'°</span></div>').join('')+message('Последната колона е усещането за температура.')
 }catch{target.textContent='Не успях да заредя прогнозата. Провери връзката и опитай отново.'}
}
async function page(n){
 const token=++viewId;let body=''
 if(n>=293){await loadAll();body=await snPage(n)}
 year=year||m.slice(0,4)
 if([202,203,204,205,209,211,213,238,240,242,252,257,258,259,272,273,276,281,282,284,219].includes(n))await loadAll()
 if([211,226,227,240].includes(n))clocks=await call(n===211?'clock':'time/'+n)
 if([242,248].includes(n))files=can(248)?await call('files'):[]
 if(n===211)body=clockPage()
 if([226,227].includes(n))body=timeSummary(n)
 if(n===240)body=report()
 if(n===230)body=availability()
 if(n===233){station=await call('station');body=mapPage()}
 if(n===238)body=weatherPage()
 if(n===242)body=card('Търси във всичко',field('spot','Функция, дата, файл или бележка','','search')+'<div id="auResults">'+spotlight('')+'</div>')
 if(n===243)body=card('Последно отваряни',recent.filter(x=>x!==route&&Object.hasOwn(names,x)&&allowed(x)).map(x=>tile(x)).join('')||empty('Отвори приложение, за да го видиш тук.'))+btn('clearRecent','Изчисти историята')
 if(n===248)body=filePage()
 if(n===250)body=devices74(await call('devices'))
 if(n===261)body=apiPage(await call('keys'))
 if(n===218)body=backups74(await call('backups'))
 if(n===221)body=sentinelView(await call('sentinel'))
 if(n===272){eventList=await call('events');body=eventPage()}
 if(n===205)body=radar()
 if(n===216)body=card('Достъп по профили',message('Картата е споделена между избраните потребители. Labs дава преглед на експерименталните сцени. Глобалното изключване има предимство.')+(await call('labs')).map(x=>'<article class="entry74"><b>'+escape(x.username)+'</b>'+(!x.owner?row(btn('acl:'+x.id+':233:'+Number(!x.station),'Карта · '+(x.station?'Вкл':'Изкл'),x.station?'sel':'')+btn('acl:'+x.id+':285:'+Number(!x.beta),'Labs · '+(x.beta?'Вкл':'Изкл'),x.beta?'sel':'')):message('Собственик'))+'</article>').join(''))
 if([202,273].includes(n))body=awake(n)
 if(n===203)body=timeline72()
 if([204,214].includes(n)){mode=current()?.kind==='night'?'night':current()?'day':'free';body=checklist(n)}
 if([212,215].includes(n))body=cloudDates(n)
 if([201,206,207,208,210,217,280,285].includes(n))body=configPage(n)
 if([213,276].includes(n))historyDays=await api('absences')
 if(n===284)holiday=await api('holiday-dates/'+year)
 if([213,219,252,257,258,259,276,284].includes(n))body=reports(n)
 if(n===281)body=assistant()
 if(n===282)body=nightPage()
 if(n===209)body='<div class="night74"><strong id="auTime"></strong><p id="auLeft"></p><progress id="auProg" max="100"></progress><p id="auSun"></p>'+btn('ambient','Цял екран')+'</div>'
 if(n===283){
 const a=await call('owner')
 body=card('Последните пет минути',pair('Активни сесии',a.active)+pair('Профили',a.users)+pair('Памет',a.memory+' MB')+pair('Сървър',timer(a.uptime*1000)))+links73(['adminfull','manage19','users7','au216','au221','au220','au218'])+card('Последни промени в графиците',a.events.map(x=>pair(x.op,stamp(x.stamp))).join('')||empty('Няма промени.'))
 }
 if(n===220){
 const x=await call('god')
 body='<div class="god74"><canvas id="scene74"></canvas><small>FOUNDER · '+escape(me.username)+'</small>'+pair('Профили',x.counts.users)+pair('Смени',x.counts.shifts)+pair('На работа',x.counts.active)+pair('Памет',x.memory+' MB')+'</div>'+links73(['au283','au216','manage19','adminfull'])
 }
 if(token!==viewId)return ''
 return title(names[key(n)],n>=475?go('apps','Phantom','link'):go('aurora','Supernova','link'))+'<div class="au74">'+body+'</div>'
}
function options(){
 return {theme:val('theme'),fps:+val('fps'),accent:val('accent'),compact:yes('compact'),ring:yes('ring')}
}
async function savePage(n){
 if([202,273].includes(n)){
 const trip=+val('trip'),prep=+val('prep')
 if(!val('trip')||![trip,prep].every(x=>Number.isInteger(x)&&x>=0&&x<=480))throw Error('Избери между 0 и 480 минути.')
 await set(n,{trip,prep})
 }
 if(n===201)await set(n,{day:val('day'),free:val('free'),night:val('night'),oled:yes('oled')})
 if(n===205)await patch(n,{watch:yes('watch'),since:state.latest})
 if([207,208].includes(n)){await set(n,{enabled:yes('enabled')});if(n===208)sessionStorage.removeItem('intro74')}
 if(n===230){const a={...p(n)},k=val('availability');if(!k)throw Error('Избери дата.');if(val('avail'))a[k]=val('avail');else delete a[k];await set(n,a)}
 if(n===210){if(!val('scene'))throw Error('Въведи име на сцената.');await patch(n,{scenes:JSON.stringify([...read(p(n),'scenes'),{...options(),name:val('scene').slice(0,40)}].slice(-30))})}
 if(n===280||n===285)await set(n,options())
 if(n===282){const interval=+val('interval');if(!Number.isInteger(interval)||interval<5||interval>360)throw Error('Интервал от 5 до 360 минути.');await patch(n,{solo:yes('solo'),interval})}
}
async function action(k){
 if(k.startsWith("ph:"))return ph.action(...k.split(":").slice(1))
 if(k.startsWith("sn:"))return snAction(...k.split(":").slice(1))
 const [op,v,w,j]=k.split(':'),n=activeId(),x=+v
 if(op==='save')await savePage(n)
 if(op==='enable'){
 const enabled=!p(211).enabled
 await call('clock',{action:'enable',enabled})
 }
 if(op==='start'){
 await loadAll()
 const a=all.filter(s=>Math.abs(ts(s)-now())<36*3600000).sort((x,y)=>Math.abs(ts(x)-now())-Math.abs(ts(y)-now()))
 return panel('Начало · '+clock(now()),sel('shift','За коя смяна?',{'0':'Извън графика',...Object.fromEntries(a.map(s=>[s.id,describe(s)]))},a[0]?.id||0)+btn('startNow','Започни сега','primary'))
 }
 if(op==='startNow')await call('clock',{action:'start',shift:+val('shift')})
 if(['finish','pause','resume'].includes(op)){
 if(op==='finish'&&!await confirm73('Приключване на работа в '+clock(now())+'?'))return
 await call('clock',{action:op,id:state.active.id})
 }
 if(op==='manual'||op==='edit')return timeEditor(x)
 if(op==='timeSave')await call('clock',{action:x?'edit':'manual',id:x,shift:+val('shift'),start:time(val('start')),finish:time(val('end')),rest:+val('rest')*60000})
 if(op==='report'){reportId=x;return visit('au240')}
 if(op==='handover')await patch(240,{[v]:val('note')})
 if(op==='copyReport'){await navigator.clipboard.writeText($('report74').innerText);return toast('Копирано')}
 if(op==='downloadReport')return download(new Blob([$('report74').innerText],{type:'text/plain'}),'handover.txt')
 if(op==='acl')await call('labs',{id:x,k:+w,allow:+j===1})
 if(op==='count'||op==='mark')await call('station',{revision:station.revision,...op==='count'?{count:x}:{id:x,status:val('status'),note:val('comment')}})
 if(op==='cell'){
 const z=station.cells[x]||{}
 return panel('Колонка '+pad(x),sel('status','Състояние',status74,z.status)+area('comment','Бележка',z.note||'',160)+(z.stamp?message(z.author+' · '+stamp(z.stamp)):'')+btn('mark:'+x,'Запази','primary'))
 }
 if(op==='pin')await call('pin',{password:val('password'),pin:val('pin')})
 if(op==='revoke'){if(!await confirm73('Прекрати тази сесия?'))return;await call(n===337?'revoke75':'revoke',{id:v})}
 if(op==='upload'){
 const file=$('aufile').files[0];if(!file||!file.size||file.size>5242880)throw Error('Избери файл до 5 MB.')
 const r=await fetch('/api/au/upload?name='+encodeURIComponent(file.name),{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:file})
 if(!r.ok)throw Error((await r.json()).error||'Грешка при качването.')
 }
 if(op==='delFile'){if(!await confirm73('Изтриване на този файл?'))return;await call('delete',{id:x})}
 if(op==='key'){
 if(!await confirm73('Издаването обезсилва предишния ключ. Продължаваме ли?'))return
 const a=await call('keys',{scope:val('scope')})
 await render(0);return panel('Копирай ключа сега',message('Показва се само веднъж.')+'<pre>'+escape(a.token)+'</pre>')
 }
 if(op==='removeKey'){if(!await confirm73('Прекратяване на достъпа?'))return;await call('keys',{remove:true})}
 if(op==='backup')await call('backup',{})
 if(op==='getBackup')return json(await call('backup/'+x),'SHIFTOS-'+x)
 if(op==='restore'){
 const a=await call('backup',{id:x})
 return panel('Възстановяване',pair('Липсващи смени',a.added)+pair('Пропуснати',a.skipped)+message('Добавят се липсващи смени, заплати, етикети, отсъствия и реални часове. Провери периода след записа.')+check('restorePrefs','Замени настройките и ставките',false)+field('pw','Парола','','password')+btn('commitBackup:'+x,'Възстанови','primary'))
 }
 if(op==='commitBackup')await call('backup',{id:x,commit:true,settings:yes('restorePrefs'),password:val('pw')})
 if(op==='diag')return json(await call('sentinel'),'Sentinel-'+today())
 if(op==='forecast')return weather()
 if(op==='poster')return $('poster74').toBlob(b=>download(b,'SHIFTOS-'+year+'.png'))
 if(op==='speakDrive')return speak((next()?describe(next()):'Нямаш следваща смяна')+'. Очаквано пристигане '+clock(now()+(+val('trip')||0)*60000))
 if(op==='zoom')zoom=x
 if(op==='zoomMonth'){zoom=2;await render(0);return Array.from(root.querySelectorAll('.au74 h2')).find(e=>e.textContent===monthTitle(year+'-'+v))?.scrollIntoView({block:'center'})}
 if(op==='shift'){
 const s=all.find(s=>s.id===x)
 return panel(dateTitle(y7(s)),message(describe(s))+message(s.note)+btn('calendar:'+y7(s),'Към графика','primary'))
 }
 if(op==='calendar'){m=v.slice(0,7);view7='month';anchor7=v;await visit('schedule');return showDay(v)}
 if(op==='asof'){
 const snapshot=await call('asof/'+x)
 return panel('Преди промяната · '+snapshot.month,snapshot.items.map(s=>message(describe(s)+' · '+(s.note||''))).join('')||empty('Няма смени през този месец.'))
 }
 if(op==='older'){eventList.push(...await call('events?before='+eventList.at(-1).id));root.querySelector('.au74').innerHTML=eventPage();return}
 if(op==='reverse'){
 const e=eventList[x],a=e.old,b=e.fresh
 if(e.op==='DELETE')return preview7('add',[a])
 const z=all.find(s=>s.id===b.id)
 if(!z||['starts_at','ends_at','kind','note'].some(k=>z[k]!==b[k]))throw Error('Има по-нови промени. Върни ги първо от историята.')
 return preview7(a?'edit':'delete',[{...a,id:b.id,original:b.starts_at}])
 }
 if(op==='addMemo'){
 if(!val('text')||!val('when'))throw Error('Попълни текста и датата.')
 await patch(x,{list:JSON.stringify([...read(p(x),'list'),{text:val('text'),date:val('when'),id:Date.now()}].slice(-120))})
 if(route!=='au'+x){sheet.close();return toast('Бележката е запазена.')}
 }
 if(op==='delMemo')await patch(n,{list:JSON.stringify(read(p(n),'list').filter(a=>a.id!==x))})
 if(op==='listSave'||op==='checklist'){
 const y=current()?y7(current()):today()
 if(op==='listSave')await patch(n,{[v]:val('items'),[v+'Done']:'[]'})
 else await patch(n,{[v+'Date']:y,[v+'Done']:JSON.stringify(Array.from(document.querySelectorAll('[id^=aulist]')).flatMap((a,i)=>a.checked?[i]:[]))})
 if(op==='listSave')root.querySelector('.au74').innerHTML=checklist(n)
 return toast('Запазено')
 }
 if(op==='up'||op==='wide'){
 const order=read(p(217),'order',blocks.slice())
 if(op==='up'&&x>0)order.splice(x-1,0,...order.splice(x,1))
 await patch(217,op==='up'?{order:JSON.stringify(order)}:{[order[x]]:!p(217)[order[x]]})
 }
 if(op==='default')await set(217,{})
 if(op==='apply'){if(!can(280))throw Error('Визуализациите са изключени.');await set(280,read(p(210),'scenes')[x])}
 if(op==='removeScene')await patch(210,{scenes:JSON.stringify(read(p(210),'scenes').filter((s,i)=>i!==x))})
 if(op==='clearRecent'){recent=[];localStorage.removeItem(recentKey())}
 if(op==='log'){
 const note=val('note')
 if(v==='Инцидент'&&!note)throw Error('Опиши инцидента.')
 const s=current()||next(),day=s?y7(s):today()
 await patch(282,{log:JSON.stringify([...read(p(282),'log'),{day,stamp:now(),kind:v,text:clock(now())+' · '+v+' · '+note.slice(0,400)}].slice(-140))})
 }
 if(op==='ambient'){
 const el=document.querySelector('.night74')
 if(document.fullscreenElement)return document.exitFullscreen()
 if(el.requestFullscreen)return el.requestFullscreen()
 return el.classList.toggle('full74')
 }
 if(op==='quick')return panel('Бърза бележка',area('text','Текст','',500)+field('when','Дата',today(),'date')+btn('addMemo:212','Запази','primary'))
 if(op==='island')return panel('Сега',message(describe(d.current||d.next))+controls()+links([212,209,211,281])+go('notifications','Известия · '+notices.length))
 if(op==='hint'){$('auask').value=['Следваща смяна','Колко часа','Кога почивам','Добави дневна утре'][x];return ask()}
 if(op==='ask')return ask()
 if(op==='proposal'&&suggested)return preview7('add',[suggested])
 if(op==='say')return speak(read(p(281),'chat').at(-1)?.a||iqText())
 if(op==='forget')await patch(281,{chat:'[]'})
 if(op==='mic'){
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
 if(!Speech)throw Error('Гласът не се поддържа в този браузър.')
 const r=new Speech();r.lang='bg-BG';r.onresult=e=>{if($('auask'))$('auask').value=e.results[0][0].transcript};r.onerror=()=>toast('Няма достъп до микрофона.');return r.start()
 }
 await refresh();if(op!=='refresh')toast('Запазено')
}
function sun74(){
 const t=new Date(now()),day=(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())-Date.UTC(t.getFullYear(),0,0))/86400000
 for(let i=0;i<2;i++){
 const a=(day+i)*2*Math.PI/365,dec=.409*Math.sin(a-1.39),lat=.745,tau=a-1.4
 const angle=Math.acos((-0.01454-Math.sin(lat)*Math.sin(dec))/(Math.cos(lat)*Math.cos(dec)))
 const ms=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()+i)+(720-4*23.32-4*angle*180/Math.PI-(9.87*Math.sin(2*tau)-7.53*Math.cos(tau)-1.5*Math.sin(tau)))*60000
 if(ms>t)return 'Изгрев · София ≈ '+clock(ms)+' · след '+timer(ms-now())}
}
function tick(){
 snTick()
 if($('lock74'))$('lock74').textContent=clock(now())
 if(!ready)return
 root.querySelectorAll('[data-clock74]').forEach(x=>{if(state.active)x.textContent=timer(duration(state.active))})
 if($('auTime')){
 const t=now(),s=current()||next()
 $('auTime').textContent=clock(t)+':'+pad(new Date(t).getSeconds())
 $('auLeft').textContent=s?(ts(s)>t?'Начало след ':'Край след ')+timer((ts(s)>t?ts(s):te(s))-t):'Почивка'
 $('auProg').value=s?Math.max(0,100*(t-ts(s))/(te(s)-ts(s))):0
 $('auSun').textContent=sun74()
 if($('auPatrol')){
 const q=p(282),last=read(q,'log').filter(y=>y.kind==='Обход'&&y.day===(s?y7(s):today())).at(-1)
 const left=(last?.stamp|| (s?ts(s):t))+(q.interval||60)*60000-t
 $('auPatrol').textContent=(q.solo?'Сам на обекта · ':'')+(left>0?'Следващ обход след '+timer(left):'Време за обход')
 }
 }
}
function visual(canvas,q,hero=false){
 if(!canvas)return
 const c=canvas.getContext('2d'),hole=q.theme==='hole',aur=q.theme==='aurora'
 let angle=0,last=0,raf
 const dots=Array.from({length:250},(_,i)=>[i*373%997/997,i*i*733%991/991,i%3])
 const points=Array.from({length:14500},(_,i)=>{
 const lat=Math.asin(2*(i+.5)/14500-1),lng=i*2.39996323
 const v=Math.sin(lng*3+Math.sin(lat*7))+Math.cos(6*lat+Math.sin(lng*4))+.45*Math.cos(17*lng+lat*20)
 return [Math.sin(lat),Math.cos(lat),lng,v]
 })
 const draw=t=>{
 if(!canvas.isConnected)return
 const scale=Math.min(1.75,devicePixelRatio||1),w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)}
 c.setTransform(scale,0,0,scale,0,0)
 const r=Math.min(w*(hero?.21:.27),h*.36),cx=w*(hero?(w<480?.82:.74):.5),cy=h*.50
 const g=c.createRadialGradient(cx,cy,1,cx,cy,r*2.7);g.addColorStop(0,hole?'#eea043':'#74edff');g.addColorStop(.44,hole?'#502410':'#134363');g.addColorStop(1,'#080e19')
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(const [x,y,z] of dots){c.fillStyle=z?'#ffffff66':'#99bfff88';c.fillRect(x*w,y*h,z*.6+.25,z*.6+.25)}
 if(aur){
 c.globalCompositeOperation='lighter'
 for(let i=0;i<100;i++){
 c.beginPath();for(let x=0;x<w+4;x+=4)c.lineTo(x,h*(.42+.2*Math.sin(x/w*4+angle)+.07*Math.sin(x/w*11+i/120+angle))-.002*i*h)
 c.strokeStyle='hsla('+(153+i*.85)+',90%,65%,'+(.065*(1-i/110))+')';c.lineWidth=3;c.stroke()
 }
 c.globalCompositeOperation='source-over'
 }
 c.save();c.translate(cx,cy);c.rotate(-.25)
 if(hole){
 for(let side of [0,1]){
 for(let i=0;i<95;i++){
 const radius=r*(.84+i*.017)
 c.beginPath();c.ellipse(0,0,radius,radius*.168,0,side?0:Math.PI,side?Math.PI:2*Math.PI)
 c.strokeStyle='rgba(255,'+(185+56*Math.sin(i+angle*5))+',110,'+(.7/(1+i/12))+')';c.lineWidth=1.2;c.stroke()
 }
 if(!side){c.fillStyle='#020308';c.shadowColor='#ffbf5b';c.shadowBlur=15;c.beginPath();c.arc(0,0,r*.8,0,Math.PI*2);c.fill();c.strokeStyle='#ffe2a2';c.lineWidth=2;c.stroke();c.shadowBlur=0}
 }
 }else{
 const sphere=c.createRadialGradient(-r*.34,-r*.25,r*.1,0,0,r)
 sphere.addColorStop(0,'#1b4364');sphere.addColorStop(.88,'#050d23');sphere.addColorStop(1,'#3a8baf')
 c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fillStyle=sphere;c.fill()
 for(const [y,cos,l,v] of points){
 if(v<.26)continue
 const z=cos*Math.cos(l+angle)
 if(z<=0)continue
 const x=cos*Math.sin(l+angle)
 c.fillStyle=v>1.3&&Math.sin(l*43)>.15?'#ffd687':'#79e5c4'
 c.globalAlpha=(.28+.65*z)*(v>1.3?1:.52)
 const size=Math.max(1,r*.019)
 c.fillRect(x*r,y*r,size,size)
 }
 c.globalAlpha=1
 }
 c.restore()
 const s=d.current
 if(q.ring&&s){c.beginPath();c.arc(cx,cy,r*1.14,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,Math.max(0,(now()-ts(s))/(te(s)-ts(s)))));c.strokeStyle='#7affa4';c.lineWidth=3;c.stroke()}
 }
 const fps=layout?.reduce||matchMedia('(prefers-reduced-motion: reduce)').matches?0:(q.fps??20)
 const frame=t=>{if(!canvas.isConnected)return;if(!document.hidden&&(!last||t-last>=1000/fps)){angle+=last?(t-last)/11000:0;last=t;draw(t)}if(fps)raf=requestAnimationFrame(frame)}
 frame(performance.now())
 canvas.onpointermove=e=>{if(e.buttons&&canvas.isConnected){angle+=e.movementX*.015;draw(performance.now())}}
 if(!fps)window.addEventListener('resize',()=>draw(0),{once:true})
}
function hero74(canvas){
 const q=p(280)
 if(!me||!F||!can(280)||!['hole','earth','aurora'].includes(q.theme))return false
 visual(canvas,q,true);return true
}
function boot(){
 if(can(208)&&p(208).enabled&&!layout.reduce&&!sessionStorage.getItem('intro74')){
 sessionStorage.setItem('intro74','1')
 const el=document.createElement('div');el.className='intro74';el.innerHTML='<img src="/orbit.svg" alt=""><b>SHIFTOS · SUPERNOVA</b>';document.body.append(el);setTimeout(()=>el.remove(),1600)
 }
}
function automate(){
 if(!can(201))return ''
 const k=d.current?.kind==='night'?'night':d.current?'day':'free',a=p(201)
 document.documentElement.classList.toggle('oled',!!layout.oled||!!a.oled&&k==='night')
 return ['209','282','204','214','273','240'].includes(a[k])&&can(+a[k])?key(a[k]):''
}
let dragging
function mount(){
 snMount()
 if(route!=='au243'&&can(243)&&names[route]){
 recent=[route,...recent.filter(k=>k!==route)].slice(0,15);localStorage.setItem(recentKey(),JSON.stringify(recent))
 }
 const q=p(280)
 if(can(280)&&['mint','ice','gold','iris'].includes(q.accent))document.documentElement.dataset.accent=q.accent
 root.classList.toggle('compact74',!!q.compact&&can(280))
 const dash=root.querySelector('.dashboard')
 if(dash&&can(217)&&Object.keys(p(217)).length){
 const config=p(217),order=read(config,'order',blocks)
 for(const [i,name] of order.entries()){
 if(!blocks.includes(name))continue
 const el=dash.querySelector('.'+name)
 if(el){el.style.order=i;if(config[name])el.style.gridColumn='1/-1'}
 }
 }
 if(can(207)&&p(207).enabled)root.insertAdjacentHTML('beforeend',btn('island',icon('spark')+(d.current?'На работа':'SHIFTOS')+' · '+notices.filter(x=>x.state==='new').length,'island74'))
 if($('poster74'))poster($('poster74'))
 if($('stars74'))galaxy($('stars74'))
 if($('scene74'))visual($('scene74'),route==='au220'?{theme:'hole'}:p(285))
 if($('auChat'))$('auChat').scrollTop=$('auChat').scrollHeight
 tick()
}
document.addEventListener('change',e=>{
 const id=e.target.id,v=e.target.value
 if(id==='auroutine'){mode=v;root.querySelector('.au74').innerHTML=checklist(204);return}
 if(id==='auavailability'){focusDay=v;root.querySelector('.au74').innerHTML=availability();return}
 if(id==='aushift'&&$('austart')){const s=all.find(s=>s.id===+v);if(s){$('austart').value=s.starts_at;$('auend').value=s.ends_at}return}
 if(!v)return
 if(id==='auyear')year=v
 else if(id==='auclockMonth')clockWindow=v
 else if(id==='aufirst')return changePeriod(v).catch(error)
 else if(id==='ausecond')comparison=v
 else if(id==='auzoom')zoom=+v
 else if(id==='aureport')reportId=+v
 else return
 render(scrollY).catch(error)
})
document.addEventListener('input',e=>{
 const q=e.target.value?.trim().toLowerCase()
 if(e.target.id==='auspot')$('auResults').innerHTML=spotlight(q)
 if(e.target.id==='aufileQuery')$('auFiles').innerHTML=fileRows(q)
})
document.addEventListener('keydown',e=>{if(!ready)return;if(e.target.id==='auask'&&e.key==='Enter'){e.preventDefault();ask().catch(error)}if(e.altKey&&e.key.toLowerCase()==='n'&&can(212)){e.preventDefault();action('quick')}})
document.addEventListener('dragstart',e=>{dragging=e.target.closest('[data-block]')?.dataset.block})
document.addEventListener('dragover',e=>{if(dragging&&e.target.closest('[data-block]'))e.preventDefault()})
document.addEventListener('drop',e=>{
 const el=e.target.closest('[data-block]');if(!dragging||!el)return
 e.preventDefault();const a=read(p(217),'order',blocks.slice()).filter(x=>x!==dragging);a.splice(a.indexOf(el.dataset.block),0,dragging);dragging=null;patch(217,{order:JSON.stringify(a)}).then(refresh).catch(error)
})
let previous,seen
setInterval(async()=>{
 if(!ready||document.hidden)return
 try{
 const active=d.current?.id||0,upcoming=d.next
 if((active&&time(d.current.ends_at)<=now())||(!active&&upcoming&&time(upcoming.starts_at)<=now())){
 if(!sheet.open&&!root.querySelector('input:focus,textarea:focus')){await load();const target=automate();if(target&&route==='home')await visit(target);else if(route==='home')await render(scrollY)}
 }
 if(can(205)&&p(205).watch){
 const a=await call('radar?since='+(seen??p(205).since??state.latest))
 if(a.length){seen=a[0].id;toast('Графикът има промени · '+a.length);await patch(205,{since:seen})}
 }
 if(state.active&&!sheet.open&&route==='home'){const fresh=await call('context');if(fresh.active?.id!==state.active.id)await refresh()}
 }catch{}
},30000)
//SN75
let gallery=[],sites75=[],site75,selected75=0,scene75,access75,final75,frame75,prevMonth,reminded,year75='',archive75,cam75,weather75
const mobile75=[473,441,351,364,432,433,434,435,436,437,438,439,440]
const space75=[345,312,313,372,374,385,422,423,424,459]
const station75=[399,400,442,443,444,445,446,447,448,449,450,451]
const legacy75=[341,416,420,421,452,453,454,455,456,457,458,459,460,461,471,472]
const is75=n=>can(n)&&(p(n).enabled??[293,298,316,424,364,433,434,438,439,440,305].includes(n))
const action75=(k,t,style='')=>btn('sn:'+k,t,style)
const primary75=(k,t)=>action75(k,t,'primary')
const save75=(t='Запази')=>primary75('save',t)
const msg75=(s)=>'<div class="snNote">'+message(s)+'</div>'
const num75=(id,name,x,min,max)=>field(id,name,x,'number','min="'+min+'" max="'+max+'" step="any"')
const number75=(id,min,max)=>{const a=Number(val(id));if(!val(id)||!isFinite(a)||a<min||a>max)throw Error('Допустимо от '+min+' до '+max);return a}
const entries75=x=>Object.fromEntries(x.map(s=>[s.id,describe(s)]))
const fmt75=t=>Math.round(t*10)/10
function tabs(){
 const keys=Object.keys(nav)
 if(!can(310))return Object.entries(nav)
 const sorted=read(p(310),'order').filter(x=>keys.includes(x))
 return [...new Set([...sorted,...keys])].map(k=>[k,nav[k]])
}
function birth(){
 if(!is75(424))return
 const b=document.createElement('div');b.className='birth75';b.textContent='✦';document.body.appendChild(b);setTimeout(()=>b.remove(),1900)
}
const frames75=()=>'<div class="snScreen"><div id="world75"></div><small id="snReadout"></small></div>'
const normal75={293:'Показвай текущата смяна на началната страница и в Companion.',298:'Предупреждавай при активен таймер след планирания край. За фон включи Android Companion.',305:'Задръж върху иконата на инсталираното приложение. Системата решава кои преки пътища да покаже.',311:'Замъглявай сайта, когато изгуби фокус. Системата може да заснеме екрана и по-рано.',314:'Показвай условията в София на началния екран чрез Open-Meteo.',315:'Цветовете следват часа в София.',316:'Анимирай отварянето на нов месец.',317:'Прозрачни панели със стъклен ефект.',351:'Плаваща капсула над приложенията при разрешение от Android.',364:'В Android задръж началния екран и избери Уиджети → SHIFTOS.',433:'Плъзни върху капсулата за друго показание. Задръж за отчитане.',434:'Докосни капсулата за часовете на смяната.',436:'Прозрачен фон на уиджета.',438:'Включи заключването и в Companion. Защитата е за настройките на телефона.',439:'Голям часовник при отворен Companion на зарядно.',440:'Променя символа според смяната и оставащото време.'}
function companion75(n){
 const r=p(n)
 let b=''
 if(n===441)b=links([473])+message('Инсталирай APK на Android 10 или по-нов. Въведи адреса и кода в Companion. Нов код прекратява предишната връзка.')+'<a class="dl75" href="/ShiftOS-Companion.apk" download>↓ Изтегли Android APK</a>'+field('host','HTTPS адрес',location.origin,'text','readonly')+row(primary75('pair','Нов код')+action75('unpair','Прекрати връзката'))+'<div id="snCode"></div>'+message('Валидност 90 дни · само текущо време и настройки. Не споделяй кода.')
 else if(n===432)b=field('color','Акцент',r.color||'#76ffdc','color')+num75('width','Ширина',r.width??155,105,300)+num75('size','Текст',r.size??15,11,23)+num75('x','Хоризонтално',r.x??0,-120,120)+num75('y','Отгоре',r.y??40,0,650)+num75('opacity','Видимост %',r.opacity??96,40,100)+save75()
 else if(n===435)b=sel('mode','Информация',{0:'Оставащо време при обновяване',1:'Отработено при обновяване',2:'Начало и край'},r.mode??2)+num75('size','Размер',r.size??16,11,26)+save75()
 else if(n===437)b=check('enabled','Покажи прогреса',is75(n))+num75('y','Отгоре',r.y??0,0,120)+save75()
 else b=message(normal75[n])+check('enabled','Включено',is75(n))+save75()
 return card('Android · '+catalog74[n],b+message('Промените се получават при следващото синхронизиране.'))+links(mobile75.filter(k=>k!==n))
}
const objects75={pump:'Колонка',shop:'Каса',air:'Компресор',vac:'Прахосмукачка',wash:'Автомивка',tank:'Резервоар',roof:'Навес',tree:'Дърво'}
const statuses75={ok:'Работи',clean:'Почистване',idle:'Спряна',issue:'Повреда'}
function template75(count,name){
 const objects=Array.from({length:count},(_,i)=>({type:'pump',x:(i% (count/2)-(count/2-1)/2)*5,z:i<count/2?-4:4,status:'ok',note:''}))
 objects.push({type:'shop',x:0,z:-13,status:'ok',note:''})
 return {name:name||'Моят обект',objects}
}
function inspect75(){
 const t=site75.objects[selected75]
 return t?message(objects75[t.type]+' · '+statuses75[t.status]+' · '+t.note)+(can(445)?(t.log||[]).map(v=>message(stamp(v.at)+' · '+statuses75[v.status]+' '+v.note)).join(''):''):message('Няма елементи.')
}
function siteEditor75(){
 const t=site75.objects[selected75]
 return sel('element','Елемент',Object.fromEntries(site75.objects.map((x,i)=>[i,(i+1)+' · '+objects75[x.type]])),selected75)+(t?num75('x','X',t.x,-18,18)+num75('z','Z',t.z,-18,18)+sel('status','Състояние',statuses75,t.status)+area('note','Бележка',t.note,240)+row(action75('update','Приложи')+action75('remove','Премахни'))+fold73('История',(t.log||[]).slice().reverse().map(v=>message(stamp(v.at)+' · '+statuses75[v.status]+' '+v.note)).join('')):'')
}
function sitePage75(n){
 const edit=can(399),view=can(400)||[442,443,444,445,446,450].includes(n)
 const pick=sel('site','Обект',Object.fromEntries([...sites75.map(x=>[x.id,x.name]),...(!sites75.length||can(447)&&edit?[['new',edit?'Нов обект':'Примерен обект']]:[])]),site75.id||'new')
 return card('Station · '+catalog74[n],pick+frames75()+(view?row(action75('cam','Камера')+(can(446)?action75('walk','Разходка'):'')+action75('over','Отгоре'))+row(action75('left','↶')+action75('forward','↑')+action75('back','↓')+action75('right','↷')):'')+(can(450)?row(action75('remember','Запази изглед')+action75('recall','Моят изглед')):'')+(can(451)?row(action75('png','PNG')+action75('print','PDF / Печат')):'')+message('Избери елемент. Промените остават в чернова до запис. Обектите са споделени с разрешените профили.'))+(edit?card('Подредба',field('siteName','Име',site75.name)+row((can(447)?action75('new','Нов обект'):'')+primary75('siteSave','Запази обекта'))+(can(448)?sel('count','Колонки',{4:4,6:6,8:8,10:10,12:12},12)+action75('template','Приложи шаблон'):'')+(can(449)?sel('addType','Оборудване',objects75,'pump')+action75('object','Добави елемент'):'')+'<section id="snElement">'+siteEditor75()+'</section>'):card('Детайли','<div id="snElement">'+inspect75()+'</div>'))+links(station75.filter(k=>k!==n))
}
function summary75(rows){
 const h=rows.reduce((z,x)=>z+(te(x)-ts(x))/3600000,0)
 return '<div class="snStats">'+[['Смени',rows.length],['Часове',fmt75(h)],['Нощни',rows.filter(s=>s.kind==='night').length]].map(([k,v])=>'<div><strong>'+v+'</strong>'+k+'</div>').join('')+'</div>'
}
function spacePage75(n){
 let years=[...new Set(done().map(s=>s.starts_at.slice(0,4)))]
 gallery=done().filter(s=>!year75||s.starts_at.startsWith(year75))
 if(n===345&&can(461)&&p(461).start&&!year75)gallery=gallery.filter(s=>s.starts_at>=p(461).start)
 if(n===459&&!can(453))gallery=[]
 if(n===459)gallery=gallery.filter(s=>read(p(453),'items').some(v=>v.id===s.id))
 const solar=[313,374,423].includes(n)
 return '<div class="snSky"><small>SHIFTOS　 /　 '+escape(catalog74[n])+'</small>'+frames75()+'<div id="snDetails" aria-live="polite"></div>'+row(action75('full','⛶')+action75('minus','−')+action75('plus','＋')+action75('play','▶ / Ⅱ')+action75('png','↓ PNG'))+(!solar?sel('year','Период',{'':'Всички години',...Object.fromEntries(years.map(y=>[y,y]))},year75)+'<input aria-label="История" type="range" id="snRange" min="0" max="'+gallery.length+'" value="'+gallery.length+'">':'')+message(solar?'Завърти с пръст. Избери планета за детайли.':'Плъзни, за да завъртиш. Избери звезда за смяната. Плъзгачът следва историята ти.')+summary75(gallery)+'</div>'+(n===424?card('При потвърждение',check('enabled','Раждане на звезда',is75(n))+save75()):'')+links(space75.filter(k=>k!==n))
}
function finalPage75(){
 const f=final75
 return card('✦  THE LAST STAR · '+(f.enabled?'Активно':'Изключено'),message('Не се задейства автоматично. Финалът се потвърждава лично след края на избраната смяна.')+field('secret','Специален ключ · минимум 8 знака','','password','autocomplete="new-password"')+(f.configured?((f.archive?summary75(f.archive)+row(primary75('farewell','Пусни отново')+action75('reopen','Отвори периода')):sel('last','Избери последна смяна',entries75([...all].reverse()),f.shift||all.at(-1)?.id)+primary75('plan',f.enabled?'Промени последната смяна':'Включи с ключ')+(f.enabled?message('Избрана · '+describe(all.find(s=>s.id===f.shift)))+action75('close','Финализирай периода'):''))+(f.enabled?action75('off','Изключи'):action75('resume','Покажи запазен финал'))):'')+field('password','Парола на профила за задаване на ключ','','password','autocomplete="current-password"')+action75('setup',f.configured?'Смени ключа и изключи':'Задай ключ'))+links([421,420,461])
}
function story75(n){
 const r=p(n),since=can(461)?p(461).start||'':'',list=done(),items=read(r,'items'),first=list[0],last=list.at(-1)
 let rows=n===341?list.filter(x=>x.starts_at.startsWith('2026')):n===455?list.filter(x=>x.starts_at.slice(5,10)===today().slice(5)&&x.starts_at.slice(0,10)<today()):n===452?list.slice(0,1):n===421?list.slice(-1):list.filter(x=>x.starts_at>=since)
 if(archive75)rows=archive75
 gallery=rows
 let body='<div class="snCover"><small>SHIFTOS　 /　 '+escape(me.username)+'</small><h2>'+escape(n===341?'2026 · Wrapped':catalog74[n])+'</h2>'+message(rows.length?rows[0].starts_at.slice(0,10)+' — '+rows.at(-1).ends_at.slice(0,10):'Няма приключени смени')+summary75(rows)+'</div>'
 if(n===341&&rows.length){
 const months=Array.from(new Set(rows.map(s=>s.starts_at.slice(0,7)))).map(k=>[k,rows.filter(x=>x.starts_at.startsWith(k)).length]).sort((a,b)=>b[1]-a[1])
 const longest=[...rows].sort((a,b)=>(te(b)-ts(b))-(te(a)-ts(a)))[0]
 body+=card('Годината в числа',pair('Най-натоварен месец',months[0].join(' · '))+pair('Най-дълга смяна',hours(te(longest)-ts(longest)))+pair('Почивни дни с работа',new Set(rows.filter(x=>[0,6].includes(new Date(y7(x)+'T12:00Z').getUTCDay())).map(y7)).size))
 }
 if(n===471)return card('System DNA',['ShiftMaster · график и отчетност','Nexus 6 · автоматизации и анализи','Eclipse 01 · новият интерфейс','Eclipse 02 · орбита и дневник','Eclipse 03 · календар Ultra','Aurora 04 · реално време и история','Supernova 05 · Companion и Universe'].map((t,i)=>pair('0'+(i+1),t)).join(''))
 if([453,454].includes(n)){
 body+=card(n===453?'Запази спомен':'Нова глава',(n===453?sel('memory','Смяна',entries75([...all].reverse()),last?.id)+field('photo','Снимка по желание','','file','accept="image/*"'):field('date','Начало',today(),'date'))+area('text','История','',1200)+save75('Добави')+items.map((x,i)=>'<article>'+message(x.date+' · '+x.text)+(Number.isInteger(x.photo)?'<a href="/api/au/file/'+x.photo+'">↓ Снимка</a>':'')+action75('forget:'+i,'Изтрий')+'</article>').join(''))
 }else if(n===457)body+=card('Кариерен паспорт',field('job','Длъжност',r.job||'')+field('place','Обект',r.place||'')+field('name','Име',r.name||me.username)+save75())
 else if(n===461)body+=card('Започни следваща глава',field('date','Начална дата',since||today(),'date')+field('place','Място',r.place||'')+save75('Започни нов период')+action75('history','Цялата история')+items.map((x,i)=>action75('past:'+i,escape(x.place+' · '+x.start+' – '+x.end))).join(''))
 else if([455,452,421].includes(n))body+=card('Дневник',rows.map(x=>message(describe(x)+' · '+(x.note||''))).join('')+(n===421?links([472]):''))
 else{
 body+=card('Хронология',row(primary75('film','▶ История')+action75('poster',n===458?'Сертификат PNG':'↓ Постер'))+Object.entries(rows.reduce((a,x)=>{const k=x.starts_at.slice(0,7);(a[k]??=[]).push(x);return a},{})).reverse().map(([k,v])=>fold73(k+' · '+v.length+' смени',summary75(v)+message(describe(v[0])))).join(''))
 if([416,420].includes(n))body+=card('Глави и спомени',[454,453].filter(can).flatMap(k=>read(p(k),'items')).map(x=>message(x.date+' · '+x.text)).join('')+message('Първа смяна · '+describe(first)))
 }
 return body+links(legacy75.filter(k=>k!==n))
}
let releases76
async function updates76(){
 const data=releases76=await call('releases'),s=data.stable,b=data.beta
 const editor=x=>card('Публикуване · '+escape(x.channel)+' '+escape(x.version),area('releaseNotes'+x.code,'Какво е новото',x.notes,1800)+check('must'+x.code,'Задължително за по-старите версии',x.mandatory===1)+primary75('publish:'+x.code,'Запази и публикувай'))
 return '<div class="snCover"><small>ANDROID   /   STABLE</small><h2>Companion '+escape(s.version)+'</h2>'+message(s.notes)+'<a href="/api/companion/releases/stable/apk" class="dl75" download>↓ Изтегли APK · '+Math.ceil(s.bytes/1024)+' KB</a>'+message('Ако имаш 7.0.5, инсталирай тази версия върху нея. Запази старото приложение и данните му.')+'</div>'+
 card('Канали',pair('Stable',s.version)+pair('Обновяване',s.mandatory?'Задължително':'Препоръчително')+pair('Beta',!data.policy.beta?'Изключен':b.fallback?'Следва Stable':b.version)+(b.fallback?'':'<a class="dl75" href="/api/companion/releases/beta/apk">↓ Beta APK</a>')+message('Изборът на канал е в Companion на телефона. Приложението проверява при отваряне и през 6 часа, докато услугата работи.')+fold73('SHA-256 · Stable','<code style="overflow-wrap:anywhere">'+escape(s.sha256)+'</code>'))+
 (me.is_owner?card('Собственик',check('enableBeta','Разреши Beta канала',!!data.policy.beta)+message('Настройката се записва при публикуване. Публикувай само публични бележки. Новият APK се добавя с деплой на подписан build. При задължително обновяване Companion от 7.0.6 спира услугата до обновяването.'))+editor(s)+(b.fallback?'':editor(b)):'')+
 card('История',data.history.map(x=>'<article class="entry74"><b>'+escape(x.version)+' · '+escape(x.channel)+'</b><small>　'+escape(x.stamp)+'</small>'+message(x.notes)+'</article>').join(''))+links([441,351,364])
}

const ph=(()=>{
const B=(op,t,c='')=>btn('ph:'+op,t,c),P=(op,t)=>B(op,t,'primary'),E=escape,M=message,C=card,F=field,V=val,Y=yes,S=sel
const choice=a=>Object.fromEntries(a.map(x=>[x,x])),users=a=>Object.fromEntries(a.map(x=>[x.id,x.username])),list=(arr,f)=>arr.map(f).join('')||M('Няма записи.'),wrap=s=>'<div class="phStack">'+s+'</div>',box=s=>'<div class="phItem">'+s+'</div>'
const pic=v=>v?'<img class="phPhoto" src="'+E(v)+'">':'',upload=()=>F('picture','Снимка по желание','','file','accept="image/*"'),readFile=()=>$('aupicture')?.files[0]
const fmtDay=x=>x.starts_at.slice(0,10)+' · '+type(x),who=(a,id)=>a.find(x=>x.id===id)?.username||'№'+id
const lvl={operational:'Нормална работа',degraded:'Затруднена работа',restoring:'Възстановяване',major:'Сериозно прекъсване',unavailable:'Недостъпна'}
const stages=['Чернова','За преглед','Одобрен','Публикуван'],ops=['Предай за преглед','Одобри','Публикувай']
let X={},n,paint={},brush='day',drag=false,bootTimer,mini=null,closeTime=0
const rpc=(op,b={},k=n)=>api('ph/'+k,{op,...b})
const stampField=(id,t,v)=>F(id,t,v?local(v):'','datetime-local')
const dates=()=>Array.from({length:new Date(+m.slice(0,4),+m.slice(5),0).getDate()},(_,i)=>m+'-'+pad(i+1))
function painting(){
 paint={}
 return C(monthTitle(m),M('Плъзни върху датите. Почивка премахва смяната след преглед и потвърждение. Дни с няколко смени се редактират отделно.')+row(P('brush:day','Дневна')+B('brush:night','Нощна')+B('brush:off','Почивка'))+'<div class="phPaint" id="phPaint">'+['П','В','С','Ч','П','С','Н'].map(x=>'<small>'+x+'</small>').join('')+'<i style="display:none"></i>'+dates().map((y,i)=>{
 const set=all.filter(x=>y7(x)===y),s=set[0]
 return '<button '+(i?'':'style="grid-column:'+((new Date(y+'T12:00').getDay()+6)%7+1)+'"')+' data-date="'+y+'" '+(set.length>1?'disabled':'')+'>'+y.slice(-2)+'<small>'+(s?type(s).slice(0,1):'·')+'</small></button>'}).join('')+'</div>'+row(P('preview','Преглед преди запис')+B('clear','Изчисти')))
}
function plan(a,k){
 if(!a)return ''
 const names=Object.fromEntries(a.stats.map(x=>[x.id,x.name]))
 return C(a.month+' · '+a.role,M(stages[a.stage]+' · Непокрити места '+a.gaps)+list(a.stats,x=>box(pair(x.name,x.total+' смени')+M(x.night+' нощни · '+x.weekend+' уикенд · '+x.holiday+' празник')+(a.seen[x.id]?M('Видян · '+stamp(a.seen[x.id])):'')))+fold73('Дневен график',a.rows.map(x=>pair(x.day.slice(5)+' '+(x.kind==='day'?'Д':'Н'),x.ids.map(id=>names[id]).join(', ')||'—')).join(''))+(k===485&&a.stage<3&&me.is_admin?P('advance:'+a.id+':'+a.stage,ops[a.stage]):'')+(k===486&&a.stage===3&&names[me.id]&&!a.seen[me.id]?P('seen:'+a.id,'Видях графика'):''))
}
function team(){
 if(n===489)return C('Екип на този сайт',M('С участието си споделяш потребителско име и отдел с екипа. Генераторът проверява заетостта ти. Публикуваният график се вижда от участниците.')+S('role','Длъжност',choice(X.roles),X.me.role)+check('join','Участвам',X.me.join)+P('join','Запази'))+X.roles.map(k=>C(k,M(X.staff.filter(x=>x.role===k).map(x=>x.username).join(' · ')||'—'))).join('')
 if(n===487)return C('Съобщение до администратора',M('Текстът се записва без автор и час. Изисква се вход. Не въвеждай разпознаваеми лични данни.')+area('body','Текст','',2000)+P('feedback','Изпрати'))+(me.is_admin?C('Получени',list(X.items,x=>box(M(x.body)))):'')
 if(n===490)return C('Свободни предложения',S('sid','Моя бъдеща смяна',entries75(all.filter(s=>ts(s)>now())))+P('offer','Предложи')+M('При приемане смяната се премества в графика на кандидата. Личната бележка не се прехвърля.')+list(X.offers,x=>box(M(describe(x.s)+' · '+who(X.staff,x.uid))+(x.uid===me.id?B('withdraw:'+x.id,'Оттегли')+x.candidates.map(v=>P('accept:'+x.id+':'+v,'Приеми · '+E(who(X.staff,v)))).join(''):x.candidates.length?M('Кандидатстваш'):B('apply:'+x.id,'Кандидатствай')))))
 if([483,485,486].includes(n))return M('Екипните планове са отделни от личните смени. Потвърждението отбелязва прочит.')+list(X.plans,a=>plan(a,n))
 const filter=S('role','Длъжност',choice(X.roles),X.role)
 if(n===484)return C('Провери наличност',filter+F('day','Дата',X.day||today(),'date')+S('kind','Тип',{day:'Дневна',night:'Нощна'},X.kind)+P('find','Провери')+(X.staff?list(X.staff,v=>M(v.username)):''))
 return C(n===482?'Нов месечен план':'Пробен сценарий',M('По 12 часа от 07 и 19 ч. Минимум 12 часа почивка. Участниците се записват в Отдели. Генераторът разпределя свободните хора с приоритет към по-малко смени.')+filter+F('month','Месец',X.plan?.month||m,'month')+num75('count','Хора на смяна',X.plan?.count||1,1,10)+(n===488?num75('extra','Промяна в персонала',0,-20,20):'')+P('generate',n===482?'Създай чернова':'Симулирай'))+plan(X.plan,n)+links([489,483,485,486])
}
function share(){
 const passport=n===500,qr=n===497,id=new URLSearchParams(location.search).get('transfer')||''
 return C(passport?'Публична служебна карта':qr?'Трансфер между профили':'Сподели график',M(passport?'Само попълнените данни стават видими за всеки с линка.':qr?'Само избраният профил може да прегледа смените за импорт.':'Всеки с линка вижда часовете и вида на смените без заплата и бележки.')+(passport?F('name','Име',me.username)+F('role','Длъжност')+F('since','От',all[0]?.starts_at.slice(0,10)||today(),'date')+F('awards','Отличия',done().length+' приключени смени')+upload():F('month','Месец',m,'month'))+(qr?S('recipient','Получател',users(X.users.filter(x=>x.id!==me.id))):'')+S('hours','Валидност',{1:'1 час',24:'1 ден',168:'7 дни'},24)+P('create','Създай линк и QR'))+(qr?C('Получена покана',F('transfer','Код или линк',id)+P('read','Преглед за импорт')):'')+C('Активни линкове',list(X.links,x=>{
 const url=location.origin+'/?'+(qr?'transfer':'share')+'='+x.token
 return box('<img class="phQr" alt="QR код" src="/api/ph-qr/'+x.token+'">'+M('До '+stamp(x.until))+'<a href="'+E(url)+'">'+E(url)+'</a>'+row(B('copy:'+x.token,'Копирай')+B('remove:'+x.token,'Отнеми')))
 }))
}
const picked=()=>Array.from(root.querySelectorAll('input[data-friend]:checked'),v=>+v.value)
const selectPeople=a=>a.map(v=>'<label class="tick"><input type="checkbox" data-friend value="'+v.id+'">'+E(v.username)+'</label>').join('')
function social(){
 if(n===493)return C('Свободни дни без смени',check('consent','Участвай в общо планиране',X.consent)+B('consent','Запази избора')+M('Нужни са потвърдено приятелство и съгласие от всеки участник.')+selectPeople(X.friends)+F('month','Месец',m,'month')+P('plan','Покажи общите дни')+(X.planned?M(X.free.join(', ')||'Няма обща дата'):'')+links([511]))
 const contacts=X.users.filter(v=>v.out&&v.incoming)
 return C('Профил · '+me.username,pic(X.profile.cover)+F('status','Статус',X.profile.status||'')+upload()+check('private','Скрий корицата и статуса',X.profile.private)+B('profile','Запази профила')+fold73('Хора и покани',list(X.users,v=>box(pic(v.cover)+M(v.username+' · '+(v.status||''))+B('friend:'+v.id,v.out?v.incoming?'Премахни приятел':'Оттегли поканата':v.incoming?'Приеми поканата':'Добави приятел')))))+C('Лични и групови съобщения',M('Избери един или повече приятели. Историите са за всички приятели и се скриват след 24 часа.')+selectPeople(contacts)+area('body','Съобщение','',1500)+F('postPhoto','Снимка','','file','accept="image/*"')+check('story','История за всички',false)+P('post','Изпрати')+B('reload','Обнови'))+C('Разговори',list(X.feed,v=>box(M(who([...X.users,me],v.uid)+' · '+stamp(v.at)+' · '+(v.story?'История':v.to.map(x=>who([...X.users,me],x)).join(', ')))+pic(v.photo)+M(v.body)+row(['❤️','👍','😂'].map(i=>B('react:'+v.id+':'+i,i+' '+Object.values(v.reactions).filter(x=>x===i).length)).join('')+(v.uid===me.id?B('delete:'+v.id,'Изтрий'):'')))))+links([493])
}
function management(){
 if(n===506){
 const c=X.config
 return C('Състояние · '+X.effective.label,'<div class="phCount" id="phCountdown"></div>'+S('level','Ниво',lvl,c.level)+F('title','Заглавие',c.title)+area('notice','Съобщение',c.maintenance_message,500)+check('block','Блокирай достъпа веднага',!!c.maintenance)+stampField('start','Начало',c.schedule_start)+stampField('end','Край',c.schedule_end)+check('scheduleBlock','Блокирай само в периода при изключен незабавен режим',!!c.schedule_block)+stampField('eta','Очаквано възстановяване',c.eta)+num75('progress','Напредък %',c.progress??'',0,100)+check('notifications','Известия',!!c.notifications)+check('banner','Банер',!!c.banner_enabled)+F('bannerText','Текст на банера',c.banner_message)+row(P('maint','Запази режима')+B('normal','Нормална работа')))+C('История',list(X.history,x=>pair(stamp(x.at),x.title)))
 }
 if(n===501||n===507)return C('Публичен изглед',check('enabled','Активен',X.enabled)+F('name','Име или заглавие',X.name||'')+F('line','Подзаглавие',X.line||'')+F('color','Акцент',X.color||'#6df5d6','color')+pic(X.logo)+upload()+check('clearLogo','Премахни логото',false)+(n===507?F('start','От',X.start||today(),'date')+F('end','До',X.end||today(),'date'):S('landing','Начален екран',{home:'Начало',apps:'Приложения',schedule:'График'},X.landing))+P('save','Публикувай'))
 if(n===502)return C('Нива за Phantom',M('Нивата управляват модулите от тази версия. Административните права се задават отделно.')+S('user','Профил',Object.fromEntries(X.users.filter(v=>v.id!==me.id).map(v=>[v.id,v.username+' · '+v.rank])))+S('rank','Ниво',choice(X.tiers))+B('rank','Задай')+S('module','Модул',Object.fromEntries(Object.entries(catalog74).filter(([k])=>+k>=475&&![502,503,510].includes(+k)).map(([k,t])=>[k,t+' · '+(X.gates[k]||'Standard')])) )+S('required','Минимално ниво',choice(X.tiers))+P('require','Приложи ограничението'))
 if(n===503)return C('Ниво · '+X.rank,F('coupon','Код за еднократна употреба')+P('redeem','Активирай'))+(me.is_owner?C('Нов код',S('reward','Награда',{tier:'Постоянно ниво',pass:'Временен достъп през ограничение по ниво',theme:'Визуална сцена'})+M('Използва се само избраната награда. Срокът важи за активиране и за продължителност на временен достъп. ПИН остава задължителен.')+S('module','Временен достъп',{513:'Arcade',514:'Карти',515:'Сезони',519:'Tycoon',520:'Second Life'})+S('gift','Сцена',{earth:'Нощна планета',aurora:'Северно сияние',hole:'Черна дупка'})+S('rank','Ниво',choice(X.tiers))+S('days','Валидност за активиране',{1:'Ден',7:'Седмица',30:'Месец'})+B('issue','Генерирай')+(X.code?F('newCode','Копирай сега',X.code):'')):'')
 if(n===505)return C('Последни 150 записани действия',list(X,x=>box(pair(x.created_at,x.action)+M('Автор №'+x.actor_id+' · '+(x.details||'')+' '+(x.target_id?'→ '+x.target_id:'')))))
 if(n===508)return C('Търсения в Приложения',M('Отчитат се намерените Phantom модули и празните резултати. Текстът и профилът не се записват.')+list(X,v=>pair(catalog74[v.k]||'Без резултат',v.hits)))
 if(n===510)return C('FOUNDER · '+X.version,pair('Профили',X.profiles)+pair('Сесии',X.sessions)+pair('Смени',X.shifts))+links([501,502,503,505,506,507,508,520,410,473])+links73(['admin','adminfull','manage19','diag7','users7'])
}
function everyday(){
 const missing=done().filter(s=>!ctx.confirmed.includes(s.id)),nextShift=next(),rows=d.shifts,notices=[]
 const months=[...new Set(done().map(s=>s.starts_at.slice(0,7)))].filter(y=>y<today().slice(0,7))
 if(n===475){
 if(X.unpaid?.length)notices.push(fold73('Месеци без въведена заплата · '+X.unpaid.length,X.unpaid.map(month=>B('salary:'+month,month)).join('')))
 if(missing.length)notices.push(tile('schedule',missing.length+' непотвърдени смени'))
 if(d.pay.actual==null)notices.push(tile('earnings','Липсва реална заплата за '+m))
 const conflict=all.filter((x,i)=>i&&ts(x)-te(all[i-1])<43200000)
 if(conflict.length)notices.push(tile('schedule',conflict.length+' кратки почивки'))
 if(state.latest>(p(205).since||0)&&can(205))notices.push(tile('au205','Промени по графика'))
 if(state.active&&planOf(state.active)&&now()>te(planOf(state.active)))notices.push(tile('au211','Провери края на смяната'))
 return C('За преглед',notices.join('')||M('Всичко е прегледано.'))+fold73('Непотвърдени',list(missing,s=>B('confirm:'+s.id,E(describe(s)))))+links([205,211,476])
 }
 if(n===476){
 if(!allowed('earnings'))return M('Заплатите са изключени.')
 const t=d.pay
 return C(monthTitle(m),fold73('По график · '+money(t.expected),list(rows,s=>fold73(E(describe(s))+' · '+money(s.pay),pair('Часове',s.hours)+pair('База',money(s.pay-(s.holidayBonus||0)))+pair('Ставка за отчетен час',money((s.pay-(s.holidayBonus||0))/(s.hours||1)))+pair('Празнични часове',Math.round((s.holidayHours||0)*100)/100)+pair('Празнична добавка',money(s.holidayBonus||0))))+pair('Бонус',money(t.bonus||0))+pair('Удръжки',money(t.deduction||0)))+pair('Получено',t.actual==null?'—':money(t.actual))+(t.actual!=null?fold73('Разлика · '+money(t.actual-t.expected),pair('Получено',money(t.actual))+pair('Минус очаквано',money(t.expected))):'')+links73(['pay19','earnings']))
 }
 if(n===477)return painting()
 if(n===479)return C('Лични документи',S('shift','Смяна',entries75([...all].reverse()),current()?.id||done().at(-1)?.id)+area('body','Описание','',500)+F('picture','Документ или снимка до 5 MB','','file')+P('add','Прикачи')+list(X.items,x=>box(M(describe(all.find(y=>y.id===x.shift)))+M(x.body)+(x.file?'<a href="/api/au/file/'+Number(x.file)+'">↓ Файл</a>':'')+B('drop:'+x.id,'Махни връзката'))))+links([248])
 if(n===494){
 const id=today()+'-'+all.length
 return C('Симона · '+(X.items.includes(id)?'Прочетено':'Ново'),M('Здравей, '+me.username+'! '+(current()?'Остават '+hours(te(current())-now())+' до края.':'В момента нямаш активна смяна.'))+M(nextShift?'Следва '+describe(nextShift)+' след '+hours(ts(nextShift)-now()):'Нямаш следваща смяна в графика.')+M(missing.length?'Чакат те '+missing.length+' потвърждения.':'Всички приключили смени са потвърдени.')+(!X.items.includes(id)?B('read:'+id,'Отбележи като прочетено'):''))+links([475,281,495])
 }
 if(n===495)return C('Лични напомняния',F('body','За какво да напомня?')+stampField('at','Дата и час',now()+3600000)+P('add','Добави')+M('За фонови напомняния включи Push известията на телефона.')+list(X.items,x=>box(pair(stamp(x.at),x.body)+M(x.at<now()?'Изминало':'Предстои')+B('drop:'+x.id,'Изтрий'))))+links73(['notifications'])
 if(n===496)return C(monthTitle(m),S('format','Формат',{square:'Квадрат 1080 × 1080',story:'Story 1080 × 1920'})+P('png','Изтегли PNG')+'<canvas class="phPreview" id="phPoster"></canvas>')
 if(n===499)return C('Постави съобщение',M('Пример за '+m+' • 5 дневна, 6 нощна, 8 почивка. Един запис на ред или разделени със запетая. Поддържа и ГГГГ-ММ-ДД. Пропуски и заети дни се показват за преглед.')+area('body','Текст от Viber')+P('parse','Разчети')+'<div id="phParse"></div>')
}
const games={reaction:'Реакция',parking:'Паркиране',cars:'Авто куиз',station:'Колонки'}
const costs={pumps:'Колонки',sites:'Обекти',crew:'Служители',trucks:'Цистерни',shops:'Магазини',washes:'Автомивки',cars:'Служебни коли'}
const cars={0:'Сив Avant',1:'Спортно купе',2:'Суперавтомобил'},homes={0:'Студио',1:'Лофт',2:'Пентхаус'}
function city(scene,car,home){
 return '<div class="phCity '+scene+' v'+car+' h'+home+'"><div class="phMoon"></div><div class="phBuilding">'+(scene==='home'?'HOME • 0'+(home+1):scene==='work'?'PHANTOM OIL':'SOFIA')+'</div>'+(scene==='home'?'<span style="position:absolute;bottom:26%;left:10%;font-size:27px">'+['🪴','🎹','📺'][X.game?.decor||0]+'</span>':'')+'<div class="phPerson" style="color:'+['#5cf5c9','#ad93ff','#ff9045'][X.game?.outfit||0]+'">♟</div><div class="phCar"><i></i></div></div>'
}
function play(){
 if(n===513)return C('Arcade · избери игра',row(Object.entries(games).map(([k,t])=>B('game:'+k,t)).join(''))+'<div id="phArc"></div>')+C('Седмична класация',Object.entries(games).map(([k,t])=>fold73(t,list(X.scores.filter(x=>x.scores[k]!=null).sort((a,b)=>b.scores[k]-a.scores[k]),x=>pair(x.name,x.scores[k])))).join(''))
 if(n===514){
 const count=done().length,sets=[['Първи ден','Common',1],['По пътя','Rare',20],['Сред звездите','Epic',70],['Пазител на времето','Legendary',150],['Орбитален пилот','Mythic',250],['Създател','Founder',me.is_owner?0:Infinity],...X.seasons.map(y=>['Сезон '+y,'Epic',0])]
 return C('Витрина',M(X.items.join(' · ')||'Избери отключена карта.'))+'<div class="phCards">'+sets.map(([t,l,r])=>'<article class="phCard '+l+'"><small>'+l+'</small><strong>✦</strong><b>'+t+'</b>'+(count>=r?B('fav:'+t,X.items.includes(t)?'Прибери':'Покажи'):M(r===Infinity?'За собственика':r+' смени'))+'</article>').join('')+'</div>'
 }
 if(n===515){
 const key=today().slice(0,7),ok=done().filter(s=>s.starts_at.startsWith(key)&&ctx.confirmed.includes(s.id)).length
 return C('Сезон · '+key,M('Потвърди поне една приключена смяна през месеца за колекционерска карта.')+pair('Потвърдени',ok)+(X.items.includes(key)?M('Картата е получена'):ok?P('claim:'+key,'Вземи карта'):go('schedule','Към графика'))+links([514]))
 }
 if(n===519)return C('PHANTOM OIL · Ден '+X.day,city('work',Math.min(X.cars,2),0)+pair('Регион',X.region)+pair('Виртуална каса',money(X.cash))+pair('Налични литри',X.litres)+pair('Цена на едро',money(X.quote))+M('Симулация без реални пари. Всеки ден плащаш 110 на служител и 130 на обект. Капацитетът зависи от хората и колонките. Новите обекти отварят региони до Берлин.')+num75('litres','Поръчка · л',0,0,5000+10000*X.trucks)+num75('price','Продажна цена',X.price,1,4)+P('day','Приключи деня'))+C('Инвестиции',Object.entries(costs).map(([k,t])=>box(pair(t,X[k])+B('buy:'+k,'+1 · '+money(X.cost[k])))).join(''))+C('Дневник',X.log.map(M).join('')+B('reset','Започни отначало'))
 const g=X.game
 if(!g)return C('🔒 Second Life',M(X.configured?'Въведи специалния ПИН. Достъпът е за 10 минути.':'Собственикът трябва първо да зададе ПИН.')+F('pin','Специален ПИН · 6–12 цифри','','password','inputmode="numeric" autocomplete="off" maxlength="12"')+(X.configured?P('unlock','Отключи'):'')+(me.is_owner?fold73('Настройка от собственика',M('Въведи новия ПИН горе и потвърди с паролата си тук. Смяната заключва всички сесии.')+F('password','Парола на профила','','password')+B('setup','Задай ПИН')):''))
 return C('Second Life · '+({work:'На смяна',home:'У дома',road:'На път'}[g.scene]),city(g.scene,g.car,g.home)+pair('Приключени смени',g.done)+pair('Гараж',cars[g.car])+pair('Дом',homes[g.home])+M('Следващите модели се отключват на 5 и 10 смени. След реално приключване пътуването е 30 минути.')+S('car','Автомобил',cars,g.car)+S('home','Жилище',homes,g.home)+S('outfit','Облекло',{0:'Мента',1:'Виолетово',2:'Огън'},g.outfit||0)+S('decor','Обзавеждане',{0:'Растения',1:'Музикален кът',2:'Кино'},g.decor||0)+row(P('choose','Запази')+B('lock','Заключи')))
}
function game(k){
 const a=$('phArc'),start=performance.now()
 if(!a)return
 if(mini)clearTimeout(mini)
 let ended=false
 async function end(score){
 if(ended||!a.isConnected)return
 ended=true;score=Math.max(0,Math.round(score));a.innerHTML=M('Резултат · '+score)
 try{await rpc('score',{game:k,score},513);a.innerHTML+=B('reload','Обнови класацията')}catch(e){toast(e.message)}
 }
 a.onclick=null
 if(k==='reaction'){
 let at=0;a.innerHTML='<button class="phSignal">Изчакай…</button>'
 mini=setTimeout(()=>{if(!ended&&a.isConnected){at=performance.now();a.innerHTML='<button class="phSignal primary">СЕГА</button>'}},1000+Math.random()*2400)
 a.onclick=()=>end(at?1000-(performance.now()-at):0)
 }else if(k==='parking'){
 let pos=20,steps=0
 const draw=()=>a.innerHTML='<div class="phPark">'+Array.from({length:25},(_,i)=>'<button data-pos="'+i+'">'+(i===pos?'🚙':i===4?'P':[1,6,8,11,13,16,18].includes(i)?'🚧':'·')+'</button>').join('')+'</div>'+M('Премести колата до P с докосване на съседна клетка.')
 draw();a.onclick=e=>{const i=+e.target.dataset.pos;if(Math.abs(i%5-pos%5)+Math.abs(Math.floor(i/5)-Math.floor(pos/5))!==1||[1,6,8,11,13,16,18].includes(i))return;steps++;pos=i;draw();if(i===4)end(1800-steps*35-(performance.now()-start)/100)}
 }else{
 let i=0,score=0,goal
 const q=[['Колко цилиндъра има V6?',6],['Колко такта има четиритактовият мотор?',4],['Колко колела задвижва 4×4?',4],['Колко цилиндъра има V10?',10],['Колко цилиндъра има V8?',8]]
 const draw=()=>{goal=k==='cars'?q[i][1]:1+Math.floor(Math.random()*6);a.innerHTML=M(k==='cars'?q[i][0]:'Обслужи колонка '+goal+' · '+(i+1)+'/10')+(k==='cars'?[4,6,8,10]:[1,2,3,4,5,6]).map(x=>'<button data-ans="'+x+'">'+x+'</button>').join('')}
 draw();a.onclick=e=>{if(!e.target.dataset.ans)return;score+=+e.target.dataset.ans===goal?200:-50;if(++i===(k==='cars'?5:10))end(score-(performance.now()-start)/150);else draw()}
 }
}
async function page(k,res){
 n=k
 if(k===506)X=await api('admin/v42')
 else X=res||await rpc('')
 if(n===520&&X.game&&!closeTime)closeTime=Date.now()+595000
 const content=[482,483,484,485,486,487,488,489,490].includes(n)?team():[491,497,500].includes(n)?share():[493,511].includes(n)?social():n>=513?play():n>=501?management():everyday()
 return wrap('<div class="phTag">PHANTOM　 /　 '+n+'</div>'+content)
}
async function jpeg(f){
 if(!f)return ''
 if(f.size>15000000)throw Error('Снимката е над 15 MB.')
 const im=await createImageBitmap(f),c=document.createElement('canvas'),s=Math.min(1,520/Math.max(im.width,im.height))
 c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close()
 return c.toDataURL('image/jpeg',.68)
}
function poster(){
 const c=$('phPoster');if(!c)return
 c.width=1080;c.height=V('format')==='story'?1920:1080
 const g=c.getContext('2d'),f=g.createLinearGradient(0,0,1080,c.height)
 f.addColorStop(0,'#111937');f.addColorStop(1,'#06423c');g.fillStyle=f;g.fillRect(0,0,1080,c.height)
 const top=(c.height-1080)/2;g.translate(0,top);g.textAlign='center'
 function t(v,x,y,color,size){g.fillStyle=color;g.font='600 '+size+'px sans-serif';g.fillText(v,x,y)}
 t('S H I F T O S    /    '+m,540,95,'#76fbd4',40);t('Дневна      •      Нощна      •      Почивка',540,165,'white',28)
 ;['Пн','Вт','Ср','Чт','Пт','Сб','Нд'].forEach((v,i)=>t(v,108+i*144,258,'#a5cbce',28))
 dates().forEach((day,i)=>{const a=i+(new Date(m+'-01T12:00').getDay()+6)%7,x=108+a%7*144,y=335+Math.floor(a/7)*123,s=d.shifts.find(z=>y7(z)===day)
 g.fillStyle=!s?'#24394a':s.kind==='night'?'#5142a0':'#166854';g.beginPath();g.roundRect(x-63,y-52,126,108,18);g.fill();t(i+1,x,y-4,'white',37);t(s?type(s):'—',x,y+32,'#d0fff2',21)})
}
function brushAt(el){
 const y=el?.dataset.date;if(!y||el.disabled)return
 paint[y]=brush
 el.dataset.paint=brush;el.lastChild.textContent=brush==='off'?'·':brush==='day'?'Д':'Н'
}
let parsed=[]
function change8(y,kind){
 const old=all.find(s=>y7(s)===y)
 if(kind==='off')return old?{...old,original:old.starts_at,erase:true}:null
 return preset7(y,kind,old)
}
function parse(){
 const out=[],problems=[]
 for(const raw of V('body').split(/[\n,;]+/).filter(x=>x.trim())){
 const r=raw.trim().match(/^(?:(20\d\d-\d\d-))?(\d{1,2})\s*[-: ]*\s*(дневна|нощна|почивка|д|н|п|day|night|off)$/i)
 if(!r){problems.push('Неясно · '+raw);continue}
 const y=(r[1]||m+'-')+pad(+r[2])
 if(!dates().includes(y)||out.some(x=>y7(x)===y)||all.filter(x=>y7(x)===y).length>1){problems.push('Провери дата · '+y);continue}
 const item=change8(y,/^(п|off)/i.test(r[3])?'off':/^(н|night)/i.test(r[3])?'night':'day');if(item)out.push(item);else problems.push(y+' · вече почивка')
 }
 parsed=out;$('phParse').innerHTML=out.map(x=>M(x.erase?y7(x)+' · премахни смяната':describe(x))).join('')+problems.map(M).join('')+(out.length?P('parsed','Провери готовите смени'):'')
}
async function action(op,x,y){
 if(n!==activeId())return
 if(op==='salary'){m=x;return visit('earnings')}
 if(op==='game')return game(x)
 if(op==='brush'){brush=x;root.querySelectorAll('[data-k^="ph:brush"]').forEach(v=>v.classList.toggle('primary',v.dataset.k.endsWith(x)));return}
 if(op==='clear'){brush='day';return render(scrollY)}
 if(op==='parse')return parse()
 if(op==='preview'||op==='parsed'||(n===497&&op==='read')){
 if(!on(411))throw Error('Активирай Календар Ultra.')
 const plan=n===497?(await rpc('read',{id:V('transfer').split('=').pop()})).rows.map(x=>({...x,note:''})):op==='preview'?Object.entries(paint).map(([y,k])=>change8(y,k)).filter(Boolean):parsed
 if(!plan.length)throw Error('Няма смени за добавяне.')
 return preview7(n===497?'add':'paint',plan)
 }
 if(op==='png')return $('phPoster').toBlob(b=>download(b,'SHIFTOS-'+m+'.png'))
 if(op==='copy'){await navigator.clipboard.writeText(location.origin+'/?'+(n===497?'transfer':'share')+'='+x);return toast('Копирано')}
 if(op==='confirm'){await api('v41/confirm/'+x,{confirmed:true},'PUT');return refresh()}
 if(op==='maint'||op==='normal'){
 if(!await confirm73('Приложи промяната за целия сайт?'))return
 const t=id=>V(id)?time(V(id)):null
 const c={...X.config,level:V('level'),title:V('title'),maintenance:Y('block'),maintenance_message:V('notice'),schedule_block:Y('scheduleBlock'),schedule_start:t('start'),schedule_end:t('end'),eta:t('eta'),progress:V('progress')===''?null:+V('progress'),notifications:Y('notifications'),banner_enabled:Y('banner'),banner_message:V('bannerText')}
 if(op==='normal')Object.assign(c,{level:'operational',title:'',maintenance:false,schedule_start:null,schedule_end:null,schedule_block:false,eta:null,progress:null,banner_enabled:false,steps:[0,0,0,0]})
 await api('admin/v42',c,'PUT');gate=await api('v41/gate');await render();return toast('Промяната е записана.')
 }
 if(['reset','accept','setup','advance','delete','remove','feedback','require','rank'].includes(op)&&!await confirm73('Потвърждаваш ли действието?'))return
 const f=readFile(),b={id:x,at:V('at')?time(V('at')):0,body:V('body'),day:V('day'),month:V('month')||m,kind:V('kind'),role:V('role'),shift:+V('shift'),price:+V('price'),litres:+V('litres'),item:x,car:+V('car'),home:+V('home'),outfit:+V('outfit'),decor:+V('decor'),count:+V('count'),extra:+V('extra'),stage:+y,join:Y('join'),sid:+V('sid'),candidate:+y,hours:+V('hours'),recipient:+V('recipient'),name:V('name'),since:V('since'),awards:V('awards'),yes:Y('consent'),ids:picked(),to:picked(),icon:y,private:Y('private'),status:V('status'),story:Y('story'),color:V('color'),line:V('line'),enabled:Y('enabled'),landing:V('landing'),start:V('start'),end:V('end'),clear:Y('clearLogo'),module:+V('module'),user:+V('user'),rank:op==='require'?V('required'):V('rank'),reward:V('reward'),theme:V('gift'),code:V('coupon'),days:+V('days'),key:x}
 if(op==='friend')b.id=+x
 if(n===479&&op==='add'&&f){
 if(!V('body')||!b.shift)throw Error('Попълни смяна и описание.')
 const r=await fetch('/api/au/upload?name='+encodeURIComponent(f.name),{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:f})
 const data=await r.json();if(!r.ok)throw Error(data.error);b.file=data.id
 }
 if(op==='post')b.photo=await jpeg($('aupostPhoto').files[0])
 if(op==='profile'||n===500&&op==='create')b.photo=await jpeg(f)
 if([501,507].includes(n))b.logo=await jpeg(f)
 if(n===520){b.pin=V('pin');b.password=V('password');if($('aupin'))$('aupin').value='';if($('aupassword'))$('aupassword').value=''}
 const k=n,result=await rpc(op==='reload'?'':op,b)
 if(k!==activeId())return
 if(op==='redeem'||op==='save')return location.reload()
 if(k===520)closeTime=result.game?(op==='unlock'?Date.now()+595000:closeTime):0
 if(k===484)Object.assign(result,{day:b.day,role:b.role,kind:b.kind})
 if(k===493&&op==='plan')result.planned=true
 if(k===490&&op==='accept')await loadAll()
 const host=root.querySelector('.au74');if(host)host.innerHTML=await page(k,result)
 mount();toast('Готово')
}
function mount(){
 if(activeId()===477&&$('phPaint')){
 const a=$('phPaint');a.onpointerdown=e=>{e.preventDefault();a.setPointerCapture(e.pointerId);drag=true;brushAt(e.target.closest('[data-date]'))}
 a.onpointermove=e=>{if(drag)brushAt(document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-date]'))}
 a.onpointerup=a.onpointercancel=()=>drag=false
 a.onkeydown=e=>{if(['Enter',' '].includes(e.key))brushAt(e.target)}
 }
 if($('phPoster')){poster();$('auformat').onchange=poster}
 if(me?.is_admin&&route==='admin'&&can(506))$('v6Content').insertAdjacentHTML('afterbegin',go('au506','Maintenance Protocol · Поддръжка','primary'))
 tick()
}
function tick(){
 if(!ready)return
 if($('phCountdown')&&X.config){
 const c=X.config,t=now(),v=c.schedule_start>t?c.schedule_start:c.schedule_end>t?c.schedule_end:c.eta
 $('phCountdown').textContent=v>t?(v===c.schedule_start?'Начало след ':'Край след ')+timer(v-t):'Няма предстояща промяна'
 }
 if(activeId()===520&&X.game&&Date.now()>closeTime){X={};closeTime=0;render()}
}
return {page,action,mount,tick}
})()

async function snPage(n){
 if(n>=475)return ph.page(n)
 if(n===473)return updates76()
 const r=p(n)
 if(n!==461)archive75=null
 if(n===472){final75=await call('final');return finalPage75()}
 if(space75.includes(n)){
 const years=[...new Set(done().map(s=>s.starts_at.slice(0,4)))].filter(y=>y>=2000&&y<=2100)
 const red=new Set((await Promise.all(years.map(y=>api('holiday-dates/'+y).catch(()=>[])))).flat())
 all=all.map(s=>({...s,red:red.has(y7(s))}))
 return spacePage75(n)
 }
 if(mobile75.includes(n))return companion75(n)
 if(station75.includes(n)){
 sites75=await call('sites/'+n);site75=structuredClone(sites75.find(x=>x.id===site75?.id)||sites75[0]||template75(12));selected75=0;return sitePage75(n)
 }
 if(legacy75.includes(n))return story75(n)
 if(n===337)return devices74(await call('sessions75'))+links([250,441])
 if(n===301)return card('Извънредна смяна',field('start','Начало',local(now()),'datetime-local')+field('end','Край',local(now()+43200000),'datetime-local')+sel('kind','Тип',{day:'Дневна',night:'Нощна',other:'Друга'},'day')+area('text','Причина','',250)+primary75('emergency','Преглед и запис'))
 if(n===410){
 access75=await call('access')
 return card('Достъп до избрана дата',message('Временният достъп не отменя глобално изключване. При изтичане се връщат обичайните права. За Station избери конкретен модул.')+sel('user','Профил',Object.fromEntries(access75.users.filter(x=>x.id!==me.id).map(x=>[x.id,x.username])))+sel('mod','Модул',Object.fromEntries(Object.entries(catalog74).filter(([k])=>![216,220,283,410].includes(+k))),400)+field('until','До',local(now()+86400000),'datetime-local')+primary75('grant','Разреши')+access75.entries.map(x=>message(access75.users.find(y=>y.id===x.uid)?.username+' · '+catalog74[x.k]+' · '+stamp(x.until))+action75('revoke:'+x.uid+':'+x.k,'Отнеми')).join(''))
 }
 if(n===310)return card('Подредба',tabs().map(([k,t],i)=>'<div class="pair"><span>'+escape(t)+'</span>'+(i?action75('move:'+k,'↑'):'1')+'</div>').join('')+action75('reset','По подразбиране'))
 if(n===343||n===344){
 const sleep=r.sleep??8,road=r.road??45,count=new Date(+m.slice(0,4),+m.slice(5),0).getDate(),begin=time(m+'-01T00:00'),end=time(plus(m+'-01',count)+'T00:00'),total=(end-begin)/36e5
 const rows=all.filter(x=>ts(x)<end&&te(x)>begin),work=rows.reduce((v,s)=>v+(Math.min(end,te(s))-Math.max(begin,ts(s)))/36e5,0)
 const stats=(t,w,c)=>card(t,pair('Работа',fmt75(w)+' ч')+pair('Път',fmt75(c*road/60)+' ч')+pair('Сън',fmt75(count*sleep)+' ч')+pair('Свободно време',fmt75(total-count*sleep-w-c*road/60)+' ч'))
 return card(m+' · оценка',num75('sleep','Сън на ден · ч',sleep,0,24)+num75('road','Път общо на смяна · мин',road,0,600)+save75('Преизчисли'))+stats('По график',work,rows.filter(x=>ts(x)>=begin).length)+(n===344?[2,3,5].map(x=>{const c=Array.from({length:count},(_,i)=>x===5?new Date(m+'-01T12:00Z').getUTCDay()+i:i).filter(i=>x===5?i%7>0&&i%7<6:i%(2*x)<x).length;return stats(x===5?'Понеделник – петък':x+' / '+x,c*(x===5?8:12),c)}).join('')+message('Циклите започват на първо число с работен ден.'):links([344]))
 }
 return card(catalog74[n],message(normal75[n]||'')+check('enabled','Включено',is75(n))+save75()+(n===305?links([211,301,345,441]):'')+([293,298].includes(n)?links([211,441]):''))
}
function poster75(cert){
 const c=document.createElement('canvas');c.width=1080;c.height=1440
 const g=c.getContext('2d'),bg=g.createLinearGradient(0,0,1080,1440)
 bg.addColorStop(0,'#080f28');bg.addColorStop(.52,'#333166');bg.addColorStop(1,'#0e454b')
 g.fillStyle=bg;g.fillRect(0,0,1080,1440)
 for(let i=0;i<3200;i++){g.fillStyle='rgba(190,226,255,'+Math.random()*.6+')';g.fillRect(Math.random()*1080,Math.random()*1440,2,2)}
 const text=(s,y,size,color='#effcff')=>{g.fillStyle=color;g.textAlign='center';g.font='600 '+size+'px sans-serif';g.fillText(s,540,y,945)}
 g.strokeStyle='#c9d6ff';g.strokeRect(38,38,1004,1364)
 text('S H I F T O S     /     S U P E R N O V A',152,29,'#80ffe3')
 text('✦',397,175,'#ffd899');text(cert?'СЕРТИФИКАТ':catalog74[activeId()],555,76);text(p(457).name||me.username,708,58)
 text(gallery.length+' смени',920,96);text(fmt75(gallery.reduce((v,x)=>v+(te(x)-ts(x))/36e5,0))+' часа  ·  '+gallery.filter(x=>x.kind==='night').length+' нощни',1020,48)
 text((gallery[0]?.starts_at.slice(0,10)||'')+'   —   '+(gallery.at(-1)?.ends_at.slice(0,10)||''),1230,40)
 text('ЛИЧНА РЕТРОСПЕКЦИЯ',1340,22,'#80ffe3')
 c.toBlob(b=>download(b,'SHIFTOS-'+activeId()+'.png'))
}
function film75(rows,last=false){
 if(!rows.length)return toast('Няма приключени смени')
 const el=document.createElement('dialog');el.className='film75';el.innerHTML='<div id="filmStars"></div><article></article><button>Затвори</button>'
 document.body.append(el);el.showModal();el.querySelector('button').onclick=()=>el.close()
 const first=rows[0],parts=[['Оттук започна всичко',first.starts_at.slice(0,10)],...Array.from(new Set(rows.map(s=>s.starts_at.slice(0,7)))).map(k=>[k,rows.filter(x=>x.starts_at.startsWith(k)).length+' смени']),[rows.length+' смени',rows.filter(s=>s.kind==='night').length+' нощни'],[last?'Последната смяна приключи.':'Твоята история',last?'Благодаря ти, '+(p(457).name||me.username)+'.  — Симона':me.username]]
 const scene=World75.stars($('filmStars'),rows,385,()=>{},last)
 let i=0,h;function slide(){const a=el.querySelector('article');a.innerHTML='<h2>'+escape(parts[i][0])+'</h2>'+message(parts[i][1]);a.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:480});scene.limit(Math.max(1,Math.round(rows.length*i/(parts.length-1))));if(++i<parts.length)h=setTimeout(slide,i===1?2600:Math.max(800,18000/parts.length))}
 el.onclose=()=>{clearTimeout(h);scene.destroy();el.remove()};slide()
}
async function snAction(op,x,y){
 if(op==='publish'&&activeId()===473&&me.is_owner){
 const mandatory=yes('must'+x)
 if(!await confirm73(mandatory?'Изисквай тази версия и публикувай бележките за всички?':'Публикувай настройките и публичните бележки?'))return
 await call('releases',{rev:releases76.policy.rev,beta:yes('enableBeta'),mandatory,code:+x,notes:val('releaseNotes'+x)})
 await render(scrollY);return toast('Публикувано')
 }
 const n=activeId(),r=p(n)
 if(op==='save'){
 let v={enabled:yes('enabled')}
 if(n===432)v={width:number75('width',105,300),size:number75('size',11,23),x:number75('x',-120,120),y:number75('y',0,650),opacity:number75('opacity',40,100),color:val('color')}
 if(n===435)v={mode:+val('mode'),size:number75('size',11,26)}
 if(n===437)v.y=number75('y',0,120)
 if([343,344].includes(n))v={sleep:number75('sleep',0,24),road:number75('road',0,600)}
 if(n===457)v={name:val('name'),place:val('place'),job:val('job')}
 if(n===461){
 const start=val('date');if(!start||start<=(r.start||''))throw Error('Избери по-късна дата.')
 v={start,place:val('place'),items:JSON.stringify([...read(r,'items'),{start:r.start||all[0]?.starts_at.slice(0,10)||'1900-01-01',end:start,place:r.place||'Първи период'}])}
 }
 if(n===453||n===454){
 const s=all.find(s=>s.id===+val('memory')),t={date:n===453?s?.starts_at.slice(0,10):val('date'),text:val('text'),id:s?.id}
 if(!t.date||!t.text)throw Error('Добави дата или смяна и текст.')
 const file=$('auphoto')?.files[0]
 if(file){
 const img=await createImageBitmap(file),c=document.createElement('canvas'),scale=Math.min(1,500/Math.max(img.width,img.height))
 c.width=img.width*scale;c.height=img.height*scale;c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close()
 const blob=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.76))
 if(!can(248))throw Error('Включи Моите файлове за снимките.')
 const up=await fetch('/api/au/upload?name=memory-'+Date.now()+'.jpg',{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:blob})
 if(!up.ok)throw Error('Неуспешно качване на снимката.')
 const answer=await up.json();t.photo=(Array.isArray(answer)?answer[0]:answer).id
 }
 v={items:JSON.stringify([t,...read(r,'items')])}
 }
 await patch(n,v)
 }else if(op==='forget'){if(!await confirm73('Изтриване на записа? Прикачената снимка остава в Моите файлове.'))return;await patch(n,{items:JSON.stringify(read(r,'items').filter((_,i)=>i!==+x))})}
 else if(op==='past'||op==='history'){
 const a=read(r,'items')[+x];archive75=a?done().filter(s=>s.starts_at>=a.start&&s.starts_at<a.end):done()
 const selected=archive75;archive75=null;return film75(selected)
 }
 else if(op==='poster')return poster75(n===458)
 else if(op==='film')return film75(gallery)
 else if(op==='pair'||op==='unpair'){
 if(!await confirm73('Предишният код ще спре да работи. Продължаваш ли?'))return
 const data=await call('pair',{off:op==='unpair'})
 $('snCode').innerHTML=data.key?field('pairKey','Личен код',data.key,'text','readonly')+action75('copy','Копирай'):'Връзката е прекратена.'
 return
 }
 else if(op==='copy'){await navigator.clipboard.writeText(val('pairKey'));return toast('Копирано')}
 else if(op==='emergency'){
 const s={starts_at:val('start'),ends_at:val('end'),kind:val('kind'),note:'Извънредно · '+val('text')}
 if(!s.starts_at||!s.ends_at||te(s)<=ts(s)||all.some(t=>ts(t)<te(s)+43200000&&te(t)>ts(s)-43200000))throw Error('Провери часовете и 12-часовата почивка.')
 if(!await confirm73(describe(s)+' · Добавяне в графика?'))return
 await api('supernova/emergency',s);await load(s.starts_at.slice(0,7));return visit('schedule')
 }
 else if(op==='move'||op==='reset'){const keys=tabs().map(v=>v[0]),i=keys.indexOf(x);if(i>0)keys.splice(i-1,0,...keys.splice(i,1));await patch(310,{order:JSON.stringify(op==='reset'?[]:keys)})}
 else if(op==='grant'||op==='revoke'){await call('access',{uid:+(x||val('user')),k:+(y||val('mod')),until:x?0:time(val('until'))})}
 else if(op==='full'){const el=$('world75').closest('.snSky');return document.fullscreenElement?document.exitFullscreen():el.requestFullscreen()}
 else if(op==='png'){const c=$('world75').querySelector('canvas');if(c)c.toBlob(b=>b&&download(b,'SHIFTOS-'+n+'.png'));return}
 else if(op==='print')return window.print()
 else if(['cam','walk','over','forward','back','left','right','play','minus','plus','recall','remember'].includes(op)){
 if(op==='remember'){await patch(450,{camera:JSON.stringify(scene75?.camera?.())});return toast('Запазено')}
 return scene75?.command(op,op==='recall'?read(p(450),'camera'):null)
 }
 else if(station75.includes(n)){
 site75.name=val('siteName')
 const apply=()=>{const t=site75.objects[selected75];if(t)Object.assign(t,{x:number75('x',-18,18),z:number75('z',-18,18),status:val('status'),note:val('note')})}
 if(op==='siteSave'){
 apply()
 if(!site75.name)throw Error('Въведи име на обекта.')
 const list=await call('sites/'+n,site75);site75=list.find(x=>x.id===site75.id)||list.at(-1)
 }else{
 if(op==='new')site75=template75(6,'Нов обект')
 if(op==='update')apply()
 if(op==='template'){
 if(!await confirm73('Замени подредбата на тази чернова?'))return
 site75.objects=template75(+val('count')).objects
 }
 if(op==='object')site75.objects.push({type:val('addType'),x:0,z:0,status:'ok',note:''})
 if(op==='remove')site75.objects.splice(selected75,1)
 selected75=op==='object'?site75.objects.length-1:op==='update'?selected75:0
 return drawSite75(n)
 }
 }
 else if(n===472){
 if(op==='farewell')return film75(final75.archive,true)
 if(['close','reopen','setup'].includes(op)&&!await confirm73(op==='close'?'Запази финален архив и пусни последната звезда?':op==='reopen'?'Отвори периода за нов избор и премахни финалното копие? Графикът се запазва.':'Задай този специален ключ? Финалът остава изключен.'))return
 final75=await call('final',{op,password:val('password'),secret:val('secret'),shift:+val('last')})
 if(op==='close')film75(final75.archive,true)
 }
 await render(scrollY);toast('Запазено')
}
function drawSite75(n){
 root.querySelector('.au74').innerHTML=sitePage75(n)
 scene75?.destroy();scene75=World75.station($('world75'),site75.objects,(!can(400)&&![442,443,444,445,446,450].includes(n))?399:n,i=>{selected75=i;$('snElement').innerHTML=can(399)?siteEditor75():inspect75()},objects75,weather75)
}
async function fetchSky75(){
 if(!weather75||now()-weather75.ts>1800000){
 const res=await fetch('https://api.open-meteo.com/v1/forecast?latitude=42.6977&longitude=23.3219&current=temperature_2m,weather_code',{signal:AbortSignal.timeout(7000)})
 if(!res.ok)throw Error('Прогнозата не е достъпна')
 weather75={...(await res.json()).current,ts:now()}
 }
 return weather75
}
function snMount(){
 ph.mount();brand8()
 scene75?.destroy();scene75=null
 const n=activeId()
 root.classList.toggle('glass75',is75(317))
 root.classList.toggle('day75',is75(315)&&+clock(now()).slice(0,2)>=7&&+clock(now()).slice(0,2)<19)
 if(prevMonth&&prevMonth!==m&&is75(316)&&route==='schedule')$('v6Content').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:450})
 prevMonth=m
 if(route==='home'){
 if(is75(293)||is75(314))root.querySelector('.hero')?.insertAdjacentHTML('afterend','<section class="live75"><strong id="snLive"></strong><small id="snSky"></small></section>')
 if(is75(314))fetchSky75().then(x=>{if($('snSky')){$('snSky').textContent='София · '+x.temperature_2m+' °C';$('snSky').parentElement.dataset.weather=x.weather_code>=71&&x.weather_code<=77?'snow':x.weather_code>=50?'rain':'clear'}}).catch(()=>{if($('snSky'))$('snSky').textContent='София · офлайн'})
 }
 if($('world75')&&space75.includes(n)){
 scene75=World75.stars($('world75'),gallery,n,s=>{$('snDetails').textContent=typeof s==='string'?s:describe(s)})
 if($('snRange'))$('snRange').oninput=e=>scene75.limit(+e.target.value)
 }
 if($('world75')&&station75.includes(n)){
 drawSite75(n)
 if(n===444)fetchSky75().then(w=>{if(activeId()===444)scene75?.weather?.(w)}).catch(()=>toast('Няма връзка с прогнозата'))
 }
 snTick()
}
function snTick(){
 ph.tick()
 const active=state.active,plan=planOf(active),z=d?.current||d?.next
 if($('snLive')&&is75(293))$('snLive').textContent=active?'Отработено · '+timer(duration(active)):z?(d.current?'До края · '+timer(te(z)-now()):'Следваща · '+describe(z)):'Почивка'
 if(active&&plan&&te(plan)<=now()&&is75(298)&&reminded!==active.id){reminded=active.id;toast('Смяната приключи. Провери работния таймер.')}
}
root.addEventListener('change',e=>{
 const id=e.target.id,n=activeId()
 if(id==='auyear'&&space75.includes(n)){year75=e.target.value;render(scrollY)}
 if(id==='ausite'&&station75.includes(n)){site75=structuredClone(sites75.find(x=>x.id===+e.target.value)||template75(6));selected75=0;drawSite75(n)}
 if(id==='auelement'&&station75.includes(n)){selected75=+e.target.value;$('snElement').innerHTML=siteEditor75()}
})
const blur75=()=>document.documentElement.classList.toggle('hide75',!!ready&&is75(311)&&(document.hidden||!document.hasFocus()))
window.addEventListener('blur',blur75);window.addEventListener('focus',blur75);document.addEventListener('visibilitychange',blur75)
return {tabs,birth,can,context,directory,page,action,controls,boot,automate,mount,tick,hero74}
})()

const formRoutes={aurora:AU.directory,...Object.fromEntries(Object.keys(routes74).map(k=>[k,()=>AU.page(+k.slice(2))])),...Object.fromEntries(iqKeys.map(k=>[k,()=>hub(k)])),account,users7,home,schedule,earnings,apps:library,profile,notifications:feed73,admin,migration,manage19:manager,preferences}
async function render(restoreY=0){
 const token=++serial
 hero=null
 if(!allowed(route))route='home'
 if(nav[route])lastBase=route
 const action=formRoutes[route],native=Object.hasOwn(extensions74,route)||['find19','pay19','desk19','tools19','absolute20','twin19'].includes(route)||jumps[route]
 let body=''
 const busy=setTimeout(()=>{if(token===serial&&$('v6Content'))$('v6Content').innerHTML='<div class="skeleton73" role="status" aria-label="Зареждане"></div>'},160)
 try{body=Object.hasOwn(aeNames,route)?await AE.page(+route.slice(2)):action?await action():native?'':await native73(route)}
 catch(e){body=title(names[route])+section('Възникна проблем',empty7(e.message)+go(route,'Опитай отново','link'))}
 finally{clearTimeout(busy)}
 if(token!==serial)return
 root.innerHTML=header()+'<div class="workspace">'+(!nav[route]?button('back',icon('prev')+' Назад','','back'):'')+'<div id="v6Content">'+body+'</div></div>'
 document.title=names[route]+' · SHIFTOS 8'
 const config=prefs()
 root.classList.toggle('iqbig',on(405)&&!!config.large)
 if(on(405)&&on(402)&&config.dock)root.insertAdjacentHTML('beforeend',button('iq',icon('spark'),'open','iqdock '+(config.left?'left':''),'Команден център'))
 if($('eclipse'))orbit($('eclipse'))
 tick()
 if(native){
 window.genesisMonth=m
 if(Object.hasOwn(extensions74,route)){
 const host=$('v6Content')
 host.classList.add('extension74')
 try{
 if(route==='quantum74')await window.SHIFTOS16.open()
 if(route==='infinity74')await window.SHIFTOS17.open()
 if(route==='mission74')await window.OMEGA18.open('mission',host)
 if(host.isConnected)host.insertAdjacentHTML('afterbegin',title(names[route],go(extensions74[route],'Обзор','link')))
 }catch(e){host.innerHTML=section(names[route],empty7(e.message)+go(route,'Опитай отново'))}
 }else if(jumps[route]){$('v6Content').innerHTML='<div class="p19"></div>';await A20.jump(jumps[route],$('v6Content').firstChild,m,F)}else await P19.open(route)
 }
 if(token===serial){AU.mount();AE.mount();observe7();time73();window.scrollTo(0,restoreY)}
}
async function visit(k,replace=false,back=false){
 if(!Object.hasOwn(names,k)||!allowed(k))return toast('Модулът е изключен.')
 sheet.close()
 const previous=route
 if(previous==='infinity74'&&k!==previous)window.SHIFTOSGalaxy?.dispose?.()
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
 if(f.id==='auth7'){await api(authMode==='unlock'?(data.pin?'au/unlock':'v4/unlock'):authMode,data);return location.replace(location.search.includes('client=')?location.pathname+location.search:'/')}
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
 if(b.dataset.g==='au')return AU.action(b.dataset.k)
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
 if(a==='confirm'){await api('v41/confirm/'+k,{confirmed:!ctx.confirmed.includes(+k)},'PUT');if(AU.can(424)&&!ctx.confirmed.includes(+k))AU.birth()}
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
 if(id==='appQuery'){
 $('library7').innerHTML=value?search(value):catalog()
 clearTimeout(phTimeout);if(value.trim().length>=3)phTimeout=setTimeout(()=>{const el=$('library7');if(!el)return;const match=el.querySelector('[data-k^="au"]');const k=+match?.dataset.k.slice(2);if(k>=475||!el.querySelector('button'))api('phantom-search',{k:k>=475?k:0}).catch(()=>{})},750)
 }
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
 phCountdown();AU.tick();time73()
 if(!$('counter')||!hero)return
 const sec=Math.max(0,Math.floor((Date.parse(d.current?hero.ends_at:hero.starts_at)-Date.now())/1000))
 $('counter').textContent=pad(Math.floor(sec/3600))+':'+pad(Math.floor(sec/60)%60)+':'+pad(sec%60)
 if(sec===0&&!sheet.open&&route==='home'){hero=null;refresh().catch(error)}
}
setInterval(tick,1000)
let phStyle={},phTimeout
function brand8(){
 const a=phStyle.brand||{},b=phStyle.event||{},e=b.enabled&&b.start<=today()&&b.end>=today()&&root.querySelector('.welcome')?b:a
 if(!e.enabled)return
 if(/^#[a-f0-9]{6}$/i.test(e.color))root.style.setProperty('--a',e.color)
 const tag=root.querySelector('.brand')
 if(tag&&e.name){tag.textContent=e.name.slice(0,22);tag.style.cssText='max-width:32vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'}
 if(tag&&e.logo){const img=document.createElement('img');img.src=e.logo;img.width=30;tag.prepend(img)}
 if(root.querySelector('.welcome')&&e.name){const h=root.querySelector('.welcome h1');if(h)h.textContent=e.name}
 if(root.querySelector('.welcome')&&e.line)root.querySelector('.welcome form')?.insertAdjacentHTML('afterbegin','<div class="phEvent">'+escape(e.line)+'</div>')
}
async function public8(key){
 try{
 const x=await api('phantom-share/'+encodeURIComponent(key))
 const b=x.rows?section('График · '+escape(x.month),x.rows.map(s=>pair(s.starts_at.replace('T',' '),types[s.kind]+' → '+s.ends_at.replace('T',' '))).join('')||'Няма смени'):section(escape(x.name),(x.photo?'<img class="phPhoto" src="'+escape(x.photo)+'">':'')+pair('Длъжност',x.role)+pair('От',x.since)+pair('Отличия',x.awards))
 root.innerHTML='<div class="phPublic">'+logo+b+'</div>'
 }catch{root.innerHTML='<div class="phPublic">Линкът е невалиден или е изтекъл.</div>'}
}
function phCountdown(){
 if(!gate?.status)return
 const g=gate.status,t=Date.now(),a=g.schedule_start>t?g.schedule_start:g.schedule_end>t?g.schedule_end:null
 let e=$('maintenance8')
 if(!a){e?.remove();if(g.scheduled&&gate.active&&!document.hidden)location.reload();return}
 if(a===g.schedule_end&&!g.scheduled&&!window.transition8){window.transition8=true;location.reload();return}
 if(!e){e=document.createElement('div');e.id='maintenance8';e.style.cssText='text-align:center;padding:10px;background:#382b13;color:#ffdd93;font-weight:600';root.prepend(e)}
 e.textContent=(a===g.schedule_start?'Поддръжка след ':'Поддръжка · край след ')+Math.floor((a-t)/3600000)+' ч '+pad(Math.floor((a-t)/60000)%60)+' мин '+pad(Math.floor((a-t)/1000)%60)+' сек'
}

const AE=(()=>{
let state={},cfg={},sky='',weather='',data=[],market=[],splits={},year,runTimer,lockTimer,rain,auto={},ending,performanceLow=false,compare,gesture,booted=false
const html=document.documentElement,E=escape,call=(p,b={})=>api('ae/'+p,b),ok=n=>allowed('ae'+n),get=n=>ok(n)?cfg[n]||{}:{},active=n=>ok(n)&&(get(n).enabled??[521,524,527,531,532,533,534,683,686,699].includes(n)),B=(k,t,cls='')=>'<button type="button" class="'+cls+'" data-ae="'+E(k)+'">'+E(t)+'</button>',P=(k,t)=>B(k,t,'primary'),msg=x=>'<p class="aeHint">'+E(x)+'</p>',field=(k,t,v='',type='text',extra='')=>formField('z'+k,t,v,type,extra),sel=(k,t,o,v)=>choice('z'+k,t,o,v),input=k=>document.querySelector('[name="z'+k+'"]'),V=k=>input(k)?.value||'',I=k=>Math.max(0,+V(k)||0),C=section,link=n=>ok(n)?go('ae'+n):'',wrap=s=>'<div class="aeStack">'+s+'</div>',pinField=()=>field('pin','Отделен ПИН · 6–12 цифри','','password','inputmode="numeric" maxlength="12" autocomplete="off"'),pw=()=>field('password','Парола на профила','','password'),colors={mint:'Мента',ice:'Лед',gold:'Злато',iris:'Ирис'},time=x=>x?.replace('T',' ').slice(0,16)||'—',round=x=>Math.round(x*100)/100
const month=(s,i)=>{let t=new Date(s+'-15T12:00Z');t.setUTCMonth(t.getUTCMonth()+i);return t.toISOString().slice(0,7)}
function download(x,file){const a=document.createElement('a');a.href=URL.createObjectURL(x);a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function lockScreen(inner){root.innerHTML='<main class="aeCover"><article><small>SHIFTOS　/　PRIVATE</small>'+inner+'<p id="aeError"></p></article></main>'}
async function pin(){
 if(!(await call('pin')).locked)return false
 lockScreen('<h1>Защитен профил</h1>'+msg('Началната страница съдържа доходи.')+pinField()+P('unlock','Отключи')+'<details><summary>Забравен ПИН</summary>'+pw()+B('reset','Премахни с парола')+'</details>'+B('logout','Изход'))
 return true}
function verify(id){lockScreen('<h1>Проверка на разчет</h1>'+msg('Въведи месеца и сумата от документа. Проверява се записът в SHIFTOS, без удостоверяване от работодател.')+field('m','Месец',m,'month')+field('sum','Нето €','','number','step=".01"')+P('verify:'+id,'Провери'))}
async function sync(){
 state=await call('state');cfg=state.cfg
 clearTimeout(lockTimer)
 if(state.pin&&state.until)lockTimer=setTimeout(()=>location.reload(),Math.max(500,state.until-Date.now()+100))
}
const save=async(n,v)=>{await call('save',{n,v});await sync();effects();await render();toast('Запазено')}
function photoTheme(v){return {color:/^#[\da-f]{6}$/i.test(v.color)?v.color:'#56ebd4',density:Math.min(110,Math.max(0,Number(v.density)||0)),mist:!!v.mist,enabled:true}}
function effects(){
 if(!booted)return
 const clock=new Date(),hour=clock.getHours(),night=hour<7||hour>=19,win=active(695)&&(hour<6),t=photoTheme(get(523))
 const lite=layout.reduce||matchMedia('(prefers-reduced-motion: reduce)').matches||active(532)&&(performanceLow||navigator.hardwareConcurrency<=3||navigator.connection?.saveData)
 for(const [key,value] of Object.entries({aeGlass:active(533),aeMove:active(524)&&!lite,aeOLED:active(525)||win||auto.oled,aeLight:active(527),aeGold:active(687),aeMirror:active(526),aeTilt:active(522),aeStill:lite,aeMask:auto.mask}))html.classList.toggle(key,!!value)
 const tone=active(687)?'#ffcd72':active(696)?get(696).color:active(523)?t.color:active(521)?(d.current?'#ffb971':night?'#91a7ff':['#85deff','#87f7ba','#fae092','#edaf80'][Math.floor(((clock.getMonth()+1)%12)/3)]):'var(--a)'
 html.style.setProperty('--ae',tone)
 html.style.setProperty('--ax',hour/24*90+'%')
 let bg=$('aeSky')
 if(!bg){bg=document.createElement('div');bg.id='aeSky';document.body.prepend(bg)}
 bg.className=(active(521)||active(523)?'aeBloom ':'')+(active(523)&&t.mist?'fog ':'')+(active(528)?sky:'')
 const amount=lite?0:sky&&active(528)?55:active(523)?t.density:0
 if(bg.childElementCount!==amount)bg.innerHTML=Array.from({length:amount},()=>'<i style="left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*14+'s;--speed:'+(6+Math.random()*10)+'s"></i>').join('')
}
function move(x,y){if(html.classList.contains('aeStill'))return;html.style.setProperty('--mx',x*100+'%');html.style.setProperty('--my',y*100+'%');html.style.setProperty('--rx',(0.5-y)*4+'deg');html.style.setProperty('--ry',(x-.5)*5+'deg')}
document.addEventListener('pointermove',e=>{if(booted&&(active(522)||active(526)))move(e.clientX/innerWidth,e.clientY/innerHeight)})
function tilt(e){if(active(522))move(Math.min(1,Math.max(0,.5+e.gamma/70)),Math.min(1,Math.max(0,e.beta/90)))}
async function forecast(){
 if(!active(528))return
 try{const x=(await(await fetch('https://api.open-meteo.com/v1/forecast?latitude=42.6977&longitude=23.3219&current=temperature_2m,weather_code',{signal:AbortSignal.timeout(3500)})).json()).current
 const c=x.weather_code;weather='София · '+x.temperature_2m+' °C';sky=c>=95?'storm':c>=71&&c<=77||c>=85?'snow':c>=51?'rain':c>=45?'fog':'';effects()}catch{weather='Няма връзка с прогнозата'}}
const ann=()=>today().slice(5)===(get(699).date||state.first?.slice(0,10)||'2025-05-09').slice(5)
function overlay(head,lines,ms=6500,foot=''){
 return new Promise(resolve=>{
 const o=document.createElement('div');o.className='aeCover';o.innerHTML='<article><small>✦　SHIFTOS　/　AETHER　8.1</small><div class="aeRing"></div><h1>'+E(head)+'</h1>'+lines.filter(Boolean).map((l,i)=>'<p style="--i:'+i+'">'+E(l)+'</p>').join('')+foot+'<button type="button" class="primary">Продължи　→</button></article>'
 document.body.append(o);let timer
 const close=()=>{clearTimeout(timer);o.remove();resolve()};o.querySelector('button').onclick=close
 if(active(686)){o.classList.add('aeFounder');o.querySelector('.aeRing').textContent='◆'}
 if(!ms&&ending){o.classList.add('aeInfinity');const stars=document.createElement('div');stars.className='orbit81';stars.innerHTML=ending.shifts.map((x,j)=>'<i style="left:'+(50+Math.cos(j*2.4)*Math.sqrt((1+j)/ending.shifts.length)*48)+'%;top:'+(50+Math.sin(j*2.4)*Math.sqrt((1+j)/ending.shifts.length)*48)+'%;animation-delay:'+j/ending.shifts.length*5+'s"></i>').join('');o.prepend(stars)}
 if(ms)timer=setTimeout(close,ms)
 })
}
function brief(){
 const s=d.current||d.next,h=new Date().getHours(),holiday=['01-01','12-25','03-03'].includes(today().slice(5))
 return overlay((active(699)&&ann()?'Честита годишнина':h<11?'Добро утро':h<18?'Здравей':'Добър вечер')+', '+(me.first_name||me.username),[
 active(686)&&'FOUNDER　◆　'+me.username,active(535)&&get(535).text,
 active(534)&&(holiday?'Празнична орбита ✦':d.shifts.length>=15?'✦ 15+ смени този месец':ann()?'✧ Годишнина':''),
 active(683)&&(s?(d.current?'Сега':'Следва')+' · '+(s.kind==='night'?'Нощна':'Дневна')+' · '+time(s.starts_at):'Няма предстояща смяна'),
 active(683)&&!d.current&&s&&'Тръгване около '+new Date(Date.parse(s.starts_at)-(get(683).minutes??30)*60000).toLocaleString('bg-BG',{dateStyle:'short',timeStyle:'short'}),
 active(683)&&!auto.mask&&!layout.hidden.includes('income')&&!prefs().mask&&allowed('earnings')&&'Очаквано за месеца · '+money(d.pay.expected),
 active(683)&&'Известия · '+notices.length,weather],active(683)?6500:2700)}
async function automation(event){
 if(!ok(678))return
 for(const x of get(678).rules||[]){
 if(x.event!==event)continue
 if(event!=='open'){const key='ae81:'+me.id+':'+x.id+':'+(event==='paid'?m+'-'+d.pay.actual:d.current?.id||today());if(localStorage.getItem(key))continue;localStorage.setItem(key,'1')}
 for(const a of x.actions){if(a==='brief'){if(booted)brief();else auto.brief=true;}else if(a==='mask'||a==='oled')auto[a]=true;else if(allowed(a)){if(booted)await visit(a);else auto.landing=a}}
 }effects()}
async function init(params){
 await sync();await automation('open');booted=true;effects();if(active(522))window.addEventListener('deviceorientation',tilt)
 if(active(532)){let count=0,start=performance.now();const tick=()=>{if(++count<16)requestAnimationFrame(tick);else if(performance.now()-start>700){performanceLow=true;effects()}};requestAnimationFrame(tick)}
 await Promise.race([forecast(),new Promise(r=>setTimeout(r,850))])
 if(!params.has('open')&&!location.hash&&(active(683)||active(686)||active(535)||active(699)&&ann()||active(534)&&['01-01','12-25','03-03'].includes(today().slice(5))||auto.brief))await brief()
 let prev
 function check(){if(document.hidden)return;let cur=d.current?.id;if(prev!==cur&&cur)automation(d.current.kind);if(prev&&!cur)automation('end');prev=cur;if(d.pay.actual!=null)automation('paid');effects()}
 setInterval(async()=>{if(document.hidden)return;try{const x=await api('omega18/home?month='+today().slice(0,7));d.current=x.current;d.next=x.next;if(x.month===m)d.pay=x.pay;check()}catch{}},60000)
 setTimeout(check,900)
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active(529)&&!$('aeCurtain'))curtain()})
 if(auto.landing&&!params.has('open'))params.set('open',auto.landing)
}
function curtain(){
 const o=document.createElement('div');o.id='aeCurtain';o.className='aeCover'
 o.innerHTML='<article><small>SHIFTOS　/　'+E(get(529).text||'PAUSE')+'</small><h1></h1>'+msg('Следваща смяна · '+time(d.next?.starts_at))+msg(notices.length+' известия')+B('wake','Продължи')+B('logout','Изход')+'</article>'
 o.style.background='radial-gradient(circle at 50% 20%,'+photoTheme(get(529)).color+'44,transparent 58%),#040811'
 document.body.append(o);const tick=()=>o.querySelector('h1').textContent=new Date().toLocaleTimeString('bg-BG');tick();const id=setInterval(()=>o.isConnected?tick():clearInterval(id),1000)}
const actions={oled:'OLED',mask:'Скрий сумите',brief:'Брифинг при старт',ae568:'Брояч',schedule:'График',ae569:'Проверка',au476:'Интерактивен фиш',ae571:'Архив',ae551:'Календар'},events={open:'При отваряне',day:'Начало на дневна',night:'Начало на нощна',end:'Край на смяна',paid:'Отчетена заплата'}
const descriptions={521:'Цветът следва часа, сезона и текущата смяна. Персоналният фон и Black Edition имат приоритет.',522:'Леко накланяне при движение на курсора или телефона.',523:'Създай сцена с цвят, мъгла и светлинни частици.',524:'Плавно появяване на панелите.',525:'Черни фонове и панели.',526:'Светлинният отблясък следва курсора.',527:'Сияние около панелите според текущия цвят.',528:'София · Open-Meteo. При включване браузърът заявява прогноза за града.',529:'Визуална завеса при смяна на таба. За реално заключване използвай бутона с парола.',531:'Плавно натрупване на стойностите в справките.',532:'Намалява ефектите при ниска кадрова честота или икономия на данни.',533:'Полупрозрачни панели със светлинен контур.',534:'Допълнителен поздрав за празници, годишнина и 15 смени.',535:'Личен подпис в началната анимация.',683:'Преглед преди началната страница. Времето за път е в минути.',686:'Персонален вход за собственика.',687:'Златни акценти и графитено черно.',695:'Включва OLED режим между 00 и 06 ч.',699:'Автоматичен поздрав всяка година на избраната дата.'}
const sum=rows=>round(rows.reduce((a,x)=>a+x.cents/100,0)),amount=x=>splits[x.month]?.length?sum(splits[x.month]):x.pay.actual
const payF=()=>{let x=d.current;return x?Math.min(1,Math.max(0,(Date.now()-Date.parse(x.starts_at))/(Date.parse(x.ends_at)-Date.parse(x.starts_at))))*d.livePay:0}
const val=x=>x==null?'Без запис':money(x)
const cash=(label,x)=>'<div class="pair"><span>'+E(label)+'</span><b data-cash="'+E(x)+'">'+E(val(x))+'</b></div>'
const channels={bank:'Карта',hand:'В брой',advance:'Аванс',bonus:'Бонус',other:'Други'}
const homeData=mm=>api('omega18/home?month='+mm)
const statement=x=>pair('Период',x.month)+pair('Смени',x.shifts.length)+pair('Отчетни часове',x.pay.hours)+cash('По график',x.pay.expected)+cash('Получено',amount(x))+cash('Разлика',amount(x)==null?null:round(amount(x)-x.pay.expected))
function document81(n){
 const z=get(572),value=amount(d)??d.pay.expected
 return '<article id="aePaper" style="--ink:'+photoTheme(z).color+'"><small>SHIFTOS　/　'+m+'</small><h2>'+E(z.text||'Личен разчет')+'</h2>'+pair('Профил',me.username)+statement(d)+(splits[m]||[]).map(x=>cash(channels[x.channel],x.cents/100)).join('')+cash('Нето за проверка',value)+msg('Личен разчет · не е документ от работодател')+'<div id="aeQR"></div></article>'
}
async function payroll(n){
 const z=get(n),s=d.shifts,p=d.pay
 if([569,570,571,572,573,574,576,577,578,579].includes(n))splits=(await call('pay')).payments
 const rows=splits[m]||[],actual=amount(d)
 if(n===566){
 const done=s.filter(x=>ctx.confirmed.includes(x.id)),paid=round(done.reduce((a,x)=>a+x.pay,0)+p.bonus-p.deduction+(+z.bonus||0))
 return C('Потвърдени · '+done.length+' от '+s.length,cash('Начислено с добавките',paid)+cash('Всички планирани',p.expected+(+z.bonus||0))+field('bonus','Допълнително за всеки месец €',z.bonus||0,'number')+P('save','Запази')+go('schedule','Към графика'))+C('Изчисление',done.map(x=>cash(time(x.starts_at),x.pay)).join('')+cash('Бонуси минус удръжки',p.bonus-p.deduction))}
 if(n===567){let total=0;return C('Натрупване · планирани смени',s.map(x=>{total+=x.pay;return cash(x.starts_at.slice(8,10)+' · +'+money(x.pay),round(total))+'<meter value="'+total+'" max="'+Math.max(1,p.expected,total)+'"></meter>'}).join('')||msg('Няма смени.'))}
 if(n===568)return C(d.current?'На смяна':'Извън смяна','<h1 id="aeLive">'+money(payF())+'</h1>'+msg('Оценка според изминалата част от смяната.')+pair('Начало',time(d.current?.starts_at))+cash('Цяла смяна',d.livePay))
 if(n===569)return C('Сверяване',statement(d)+cash('Основни начисления',p.expected-p.bonus+p.deduction)+cash('Добавки',p.bonus)+cash('Удръжки',p.deduction)+pair('Непотвърдени',s.filter(x=>!ctx.confirmed.includes(x.id)).length)+msg(actual==null?'Въведи реалното плащане.':actual===p.expected?'Сумите съвпадат.':'Провери потвърдените смени и липсващите преводи.')+(rows.length&&p.actual!=null?cash('Разлика спрямо стария запис',actual-p.actual):'')+link(570))
 if(n===570)return C('Получени · '+m,rows.map((x,i)=>cash(x.date+' · '+channels[x.channel],x.cents/100)+B('drop:'+i,'Премахни')).join('')+cash('Общо',sum(rows))+msg('Сборът замества показаната получена сума в Payroll Pro. Пази се отделно от предишния запис.')+sel('channel','Начин',channels)+field('date','Дата',today(),'date')+field('amount','Сума €','','number','step=".01"')+P('add','Добави плащане'))
 if(n===572||n===573)return (n===572?C('Оформление',field('text','Заглавие',z.text)+field('color','Акцент',z.color||'#35a595','color')+P('save','Приложи')):C('Проверка',msg('Нов код отменя предходния за месеца. Проверяват се месецът и сумата нето.')+P('qr','Издай QR')))+document81(n)+B('print','Печат / PDF')+go('au476','Детайлен фиш')
 if(n===574)return C('Плащане за '+m,field('day','Прогнозен ден през следващия месец',z.day||15,'number')+P('save','Запази')+pair('Очаквана дата',days7(month(m,1))[Math.min(days7(month(m,1)).length,z.day||15)-1])+rows.map(x=>cash(x.date,x.cents/100)).join('')+link(570))
 if(n===575)return C('Нетна ставка за смяна',field('rate','Предложена ставка €',z.rate??72,'number')+P('save','Изчисли')+cash(s.length+' смени',s.length*(z.rate??72))+cash('Промяна спрямо графика',s.length*(z.rate??72)-p.expected))
 if(n===576){let hours=p.hours+s.length*((z.minutes||0)+(z.extra||0))/60;return C('Време за работа',field('minutes','Път общо на смяна · мин',z.minutes||0,'number')+field('extra','Подготовка · мин',z.extra||0,'number')+P('save','Изчисли')+pair('Часове с път',round(hours))+cash('За един час',hours?(amount(d)??p.expected)/hours:0))}
 if(n===579){const other=await homeData(compare||month(m,-1));return C('Сравни с',field('other','Месец',other.month,'month')+P('compare','Сравни'))+C(m,statement(d))+C(other.month,statement(other))+cash('Разлика по график',p.expected-other.pay.expected)}
 if(n===580)return C(state.pin?'ПИН е активен':'ПИН е изключен',msg('Защитава целия профил заради доходите на началния екран. Отключване за 15 минути. Възстановяване с паролата.')+pinField()+pw()+P('set','Задай ПИН')+(state.pin?B('lock','Заключи сега')+B('reset','Премахни ПИН'):''))
 year=m.slice(0,4);data=[]
 for(let i=1;i<=12;i+=3)data.push(...await Promise.all([0,1,2].map(j=>homeData(year+'-'+pad(i+j)))))
 const missing=x=>amount(x)==null?0:Math.max(0,x.pay.expected-amount(x)),total=f=>round(data.reduce((a,x)=>a+f(x),0))
 if(n===577)return C('Непокрити суми · '+year,cash('Разлика при отчетени плащания',total(missing))+data.map(x=>amount(x)==null?pair(x.month,'Няма плащане'):cash(x.month,missing(x))).join(''))
 return '<div id="aeReport">'+C('Година · '+year,cash('По график',total(x=>x.pay.expected))+cash('Платено',total(x=>amount(x)||0))+pair('Смени',total(x=>x.shifts.length))+data.map(x=>n===571?'<details><summary>'+x.month+' · '+val(amount(x))+'</summary>'+statement(x)+B('month:'+x.month,'Виж фиш')+'</details>':cash(x.month,amount(x))).join(''))+'</div>'+B('print','Печат / PDF')
}
function calendar(){
 let anchor=get(551).day||today();if(!anchor.startsWith(m))anchor=m+'-01'
 const mode=get(551).mode||'month',range=mode==='week'?Array.from({length:7},(_,i)=>plus(anchor,i)):mode==='day'?[anchor]:days7(m)
 return C('Плъзни за следващ период',sel('mode','Изглед',{month:'Месец',week:'7 дни',day:'Ден',year:'Година'},mode)+field('anchor','Начало',anchor,'date')+B('prev','←')+P('range','Покажи')+B('next','→'))+'<div id="aeDates">'+(mode==='year'?'<div class="library">'+Array.from({length:12},(_,i)=>B('year:'+m.slice(0,4)+'-'+pad(i+1),monthTitle(m.slice(0,4)+'-'+pad(i+1)))).join('')+'</div>':range.map(y=>{const x=data.filter(s=>s.starts_at.startsWith(y));return '<div>'+B('date:'+y,new Date(y+'T12:00').toLocaleDateString('bg-BG',{day:'numeric',month:'short',weekday:'short'}))+ (x.length?x.map(s=>pair(s.kind==='night'?'☾ Нощна':'☀ Дневна',s.starts_at.slice(11,16)+' – '+s.ends_at.slice(11,16))).join(''):msg('Свободно'))+'</div>'}).join(''))+'</div>'
}
async function content(n){
 const z=get(n)
 if(n>=566&&n<=580)return payroll(n)
 if(n===551){data=(await api('omega18/home?month='+m+'&history19=1')).all19;return calendar()}
 if(n===530){market=await call('market');return C('Общи сцени',msg('Публикуваш текущата сцена от №523 с потребителското си име.')+field('text','Име на тема')+P('publish','Публикувай')+B('unlist','Свали моята тема'))+market.map((x,i)=>C(E(x.name),pair('Автор',x.by)+'<div style="background:'+photoTheme(x.theme).color+';height:5px"></div>'+B('install:'+i,'Инсталирай'))).join('')}
 if(n===678)return C('Ново правило',msg('Изпълнява се в отворения сайт. Последната избрана страница има приоритет.')+sel('event','Кога',events)+Object.entries(actions).map(([k,t])=>'<label class="tick"><input type="checkbox" class="aeAction" value="'+k+'">'+t+'</label>').join('')+P('rule','Добави'))+(z.rules||[]).map((x,i)=>C(E(events[x.event]),msg(x.actions.map(a=>actions[a]).join(' · '))+B('remove:'+i,'Премахни'))).join('')
 if(n===681){
 const p=new URLSearchParams(location.search),id=p.get('client')
 return (Object.hasOwn(state.clients,id)?C('Разрешение за '+id,msg(state.clients[id]+' ще получи отделен идентификатор и потребителско име за 30 дни.')+'<label class="tick"><input id="aeScope" type="checkbox"> Разреши вид и часове на смени'+(id==='simona'?' и инструкции за Симона':'')+'</label>'+P('approve','Разреши и продължи')+B('deny','Откажи')):'')+C('Свързани сайтове',msg('Влез чрез SHIFTOS от съответния сайт. При повторно свързване старият ключ се отменя.')+Object.entries(state.clients).map(([k,v])=>'<a href="'+E(v)+'" target="_blank" rel="noopener">'+E(k)+' ↗</a>').join('　')+state.links.map(x=>pair(x.client,x.scope+' · '+new Date(x.expires).toLocaleDateString())+B('revoke:'+x.client,'Отнеми')).join('')+(!Object.keys(state.clients).length?msg('Добави SIMONA_URL в настройките на сървъра.'):''))
 }
 if(n===688||n===692)return C('Въведи командата в търсачката и натисни Enter',field('text','Команда',z.text)+(n===688?sel('target','Отвори',Object.fromEntries(Object.entries(names).filter(([k])=>allowed(k))),z.target):field('reply','Скрита изненада',z.reply))+P('save','Запази'))
 if(n===693)return C('Правила за отделния сайт',msg('Поддържа „кратко“ за един резултат и „тихо“ за отговор без говор. Изпращат се само към свързаната Симона.')+field('text','Инструкции',z.text)+P('save','Запази')+link(681))
 if(n===694)return '<article class="aeID"><small>FOUNDER　◆　08.1</small><h1>'+E(me.username)+'</h1>'+E((me.first_name||'')+' '+(me.last_name||''))+'<p>SHIFTOS / '+String(me.id).padStart(6,'0')+'</p></article>'+B('print','Печат / PDF')
 if(n===696)return C('Заключена палитра',B('off','Изключи')+field('code','Код','','password')+sel('color','Палитра',{ice:'Полярна нощ',gold:'Кехлибар',iris:'Аметист'})+P('secret','Активирай')+msg('Кодове за собственика · FROST81, SUN81, IRIS81'))
 if([691,697,698].includes(n)){
 const x=await call('dev',{n})
 if(n===691)return C(x.version,pair('Памет',Math.round(x.memory/1048576)+' MB')+pair('Време на работа',Math.round(x.uptime)+' сек')+pair('База',round(x.db/1048576)+' MB')+B('reload','Обнови')+x.errors.map(y=>pair(y.area,y.code)).join(''))
 if(n===697)return C('От началото',pair('Профили',x.users)+pair('Въведени смени',x.shifts)+pair('Описани версии',x.log.length)+pair('Активни модули в профила',Object.keys(F.modules).filter(on).length))
 return x.log.slice().reverse().map(y=>C(y.version+' · '+y.title,msg(y.date)+msg(y.items.join(' • ')))).join('')}
 if(n===700)return C('INFINITY · '+(z.enabled?'Включен':'Изключен'),msg('Планирай последната смяна в №472. След края ѝ отключи прожекцията с този отделен ПИН. Историята остава достъпна.')+go('au472','Последна смяна')+pinField()+(z.enabled?P('final','Потвърди и започни'):'')+pw()+B('arm','Задай ПИН и включи')+B('disarm','Изключи')+'<div id="aeArchive"></div>')
 return C(active(n)?'Включено':'Изключено',msg(descriptions[n])+
 ([529,535].includes(n)?field('text','Надпис',z.text):'')+([523,529].includes(n)?field('color','Цвят',z.color||'#54e7d0','color'):'')+
 (n===523?field('density','Частици',z.density??42,'range','min="0" max="110"')+sel('mist','Мъгла',{yes:'Да',no:'Не'},z.mist?'yes':'no')+link(530):'')+
 (n===683?field('minutes','Път до работа',z.minutes??30,'number'):'')+(n===699?field('date','Годишнина',z.date||state.first?.slice(0,10)||'2025-05-09','date'):'')+
 (n===528?msg(weather||'Прогнозата е изключена или недостъпна.'):'')+P('save','Запази и включи')+B('off','Изключи')+(n===529?B('curtain','Преглед')+P('secure','Заключи с парола'):[534,535,683,686,699].includes(n)?B('preview','Преглед'):''))
}
async function page(n){return title(aeNames['ae'+n],n>=551&&n<=579?period():'')+wrap('<small>'+(n>=566&&n<=580?'PAYROLL PRO':'AETHER')+'　/　'+n+'</small>'+await content(n)+(n>=566&&n<=580?'<details><summary>Всички инструменти · Payroll Pro</summary><div class="library">'+Array.from({length:15},(_,j)=>566+j).filter(k=>k!==n&&ok(k)).map(k=>tile('ae'+k)).join('')+'</div></details>':''))}
async function act(button){
 const [op,key]=button.dataset.ae.split(':'),n=+route.slice(2),z=get(n),credentials={pin:V('pin'),password:V('password')}
 if(op==='verify'){if(!V('sum'))throw Error('Въведи сума.');const x=await call('verify',{id:key,m:V('m'),cents:Math.round(I('sum')*100)});$('aeError').textContent=x.valid?'Месецът и сумата съвпадат.':'Няма съвпадение.';return}
 if(op==='logout'){await api('logout',{});return location.replace('/')}
 if(['unlock','set','reset','lock'].includes(op)){await call('pin',{op,...credentials});return location.reload()}
 if(op==='wake'){if($('aeCurtain'))return $('aeCurtain').remove();await api('v4/unlock',{password:V('password')});sessionStorage.removeItem('lock81');return location.reload()}
 if(op==='secure'){sessionStorage.setItem('lock81',JSON.stringify({color:z.color,text:z.text,hint:'Следваща смяна · '+time(d.next?.starts_at)+' · '+notices.length+' известия'}));await api('v4/lock',{});return location.reload()}
 if(op==='curtain')return curtain()
 if(op==='preview')return brief()
 if(op==='off'){if(n===528){weather='';sky=''}return save(n,{...z,enabled:false})}
 if(op==='save'){if(n===696)return;
 if(n===522){if(window.DeviceOrientationEvent?.requestPermission)await DeviceOrientationEvent.requestPermission();window.addEventListener('deviceorientation',tilt)}
 const v={enabled:true}
 for(const k of ['text','target','reply','date','color'])if(input(k))v[k]=V(k).slice(0,500)
 for(const k of ['minutes','rate','extra','density','day','bonus'])if(input(k))v[k]=I(k)
 if(n===574)v.day=Math.min(31,Math.max(1,Math.floor(v.day)))
 if(n===523)v.mist=V('mist')==='yes'
 await save(n,v);if(n===528){await forecast();effects();await render()}return}
 if(op==='approve'){const p=new URLSearchParams(location.search);location.assign((await call('connect',{client:p.get('client'),state:p.get('state'),challenge:p.get('challenge'),schedule:$('aeScope').checked})).url);return}
 if(op==='deny')return location.replace('/')
 if(op==='revoke'){await call('connect',{client:key,remove:true});await sync();return render()}
 if(op==='publish'||op==='unlist'){await call('market',op==='publish'?{name:V('text')||me.username,theme:photoTheme(get(523))}:{remove:true});return render()}
 if(op==='install')return save(523,photoTheme(market[key].theme))
 if(op==='secret'){let i=['FROST81','SUN81','IRIS81'].indexOf(V('code'));if(i<0||['ice','gold','iris'][i]!==V('color'))throw Error('Кодът и палитрата не съвпадат.');return save(696,{color:['#85d5ff','#efbf63','#b597ff'][i],enabled:true})}
 if(op==='rule'||op==='remove'){let rules=[...(z.rules||[])];if(op==='remove')rules.splice(+key,1);else{let actions=[...document.querySelectorAll('.aeAction:checked')].map(e=>e.value);if(!actions.length)throw Error('Избери действие.');rules.push({event:V('event'),actions,id:Date.now()})}return save(n,{rules})}
 if(op==='add'||op==='drop'){
 const rows=[...(splits[m]||[])]
 if(op==='drop'){if(!confirm('Премахни избраното плащане?'))return;rows.splice(+key,1)}
 else{if(!I('amount')||!V('date'))throw Error('Попълни сума и дата.');rows.push({channel:V('channel'),cents:Math.round(I('amount')*100),date:V('date')})}
 return save(n,{month:m,rows})}
 if(op==='qr'){const x=await call('slip',{m,cents:Math.round((amount(d)??d.pay.expected)*100)});$('aeQR').innerHTML='<img width="154" alt="QR код" src="/api/ae/qr/'+x.id+'">';return}
 if(op==='compare'){compare=V('other');return render()}
 if(op==='month'){await changePeriod(key);return visit(ok(572)?'ae572':'au476')}
 if(op==='print'){
 const doc=document.querySelector('#aePaper,#aeReport,.aeID')
 if(!doc)return
 const w=window.open('','_blank');if(!w)return window.print()
 w.document.head.innerHTML='<title>SHIFTOS · '+m+'</title><style>body{font:15px system-ui;color:#162338;max-width:680px;margin:6vh auto}article{border-top:6px solid var(--ink,#bc9454);padding:24px}.pair{display:flex;justify-content:space-between;border-bottom:1px solid #ddd;padding:7px 0}button{display:none}h2{font-size:26px}img{width:125px}@page{size:A4;margin:13mm}</style>'
 w.document.body.append(doc.cloneNode(true));await Promise.all([...w.document.images].map(x=>x.decode().catch(()=>{})));w.print();return}
 if(op==='reload')return render()
 if(op==='date'){anchor7=key;await changePeriod(key.slice(0,7));await visit('schedule');document.querySelector('[data-y="'+key+'"]')?.click();return}
 if(['year','prev','next','range'].includes(op)){
 let day=key?key+'-01':V('anchor'),mode=key?'month':V('mode'),dir=op==='prev'?-1:op==='next'?1:0
 if(!day)throw Error('Избери дата.')
 if(dir)day=['day','week'].includes(mode)?plus(day,dir*(mode==='day'?1:7)):month(day.slice(0,7),dir*(mode==='year'?12:1))+'-01'
 if(!/^20\d\d-/.test(day))return
 await call('save',{n,v:{day,mode}});await sync();return changePeriod(day.slice(0,7))}
 if(op==='arm'||op==='disarm')return save(700,{...credentials,enabled:op==='arm'})
 if(op==='final'){
 if(!confirm('Потвърждаваш ли прожекцията за последната смяна? Данните остават.'))return
 ending=await call('end',{pin:credentials.pin});input('pin').value=''
 const rows=ending.shifts.slice(0,ending.shifts.findIndex(x=>x.id===ending.selected)+1),months=[...new Set(rows.map(s=>s.starts_at.slice(0,7)))],name=me.first_name||me.username
 const text=name+', последната ти смяна приключи. Всяка ранна сутрин. Всяка безсънна нощ. Историята ти остава тук. Днес започва следващата глава.'
 if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(text);u.lang='bg-BG';speechSynthesis.speak(u)}
 await overlay('INFINITY　✧',[rows[0].starts_at.slice(0,10)+' → '+rows.at(-1).ends_at.slice(0,10),rows.length+' смени · '+rows.filter(s=>s.kind==='night').length+' нощни',text],0,'<div class="aeReel"><div>'+months.map(mm=>'<p>'+mm+' · '+rows.filter(s=>s.starts_at.startsWith(mm)).length+' смени</p>').join('')+'</div></div>')
 window.speechSynthesis?.cancel()
 if($('aeArchive'))$('aeArchive').innerHTML=B('archive','Архив JSON')+B('book','Книга TXT')+(window.MediaRecorder?B('film','Създай видео'):'')
 return}
 if(op==='archive')return download(new Blob([JSON.stringify(ending,null,2)]),'Infinity.json')
 if(op==='book'){
 const rows=ending.shifts,chapters=[...new Set(rows.map(x=>x.starts_at.slice(0,7)))].map(mm=>{const a=rows.filter(s=>s.starts_at.startsWith(mm));return monthTitle(mm)+' · '+a.length+' смени\n'+a.map(s=>fmt7(s)+' · '+(s.kind==='night'?'Нощна':'Дневна')+' '+(s.note||'')).join('\n')})
 return download(new Blob([me.username+' · INFINITY\nЗапочнах на '+time(rows[0].starts_at)+'. В графика ми останаха '+rows.length+' смени, от които '+rows.filter(s=>s.kind==='night').length+' нощни.\n\n'+chapters.join('\n\n')]),'Infinity.txt')}
 if(op==='film'){
 let c=document.createElement('canvas');c.width=1280;c.height=720
 const g=c.getContext('2d'),stream=c.captureStream(25),rec=new MediaRecorder(stream),chunks=[],rows=ending.shifts
 rec.ondataavailable=e=>chunks.push(e.data);rec.onstop=()=>{download(new Blob(chunks,{type:rec.mimeType}),'Infinity.'+(rec.mimeType.includes('mp4')?'mp4':'webm'));stream.getTracks().forEach(t=>t.stop())}
 rec.start();button.textContent='Създаване · 12 сек'
 for(let i=0;i<240;i++){const f=i/239;g.fillStyle='#061220';g.fillRect(0,0,1280,720);g.fillStyle='#72f5d0'
 for(let j=0;j<rows.length*f;j++){g.beginPath();g.arc(640+Math.cos(j*2.4+i*.002)*Math.sqrt(j/rows.length)*550,360+Math.sin(j*2.4+i*.002)*Math.sqrt(j/rows.length)*310,2,0,7);g.fill()}
 g.textAlign='center';g.fillStyle='white';g.font='bold 54px system-ui';g.fillText('INFINITY · '+me.username,640,340);g.font='32px system-ui';g.fillText(i>205?rows.length+' смени · Следваща глава':time(rows[Math.floor((rows.length-1)*f)].starts_at),640,412);await new Promise(r=>setTimeout(r,50))}
 rec.stop();button.textContent='Създай видео'}
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-ae]');if(!b)return;e.preventDefault();e.stopPropagation();b.disabled=true;try{await act(b)}catch(e){if($('aeError'))$('aeError').textContent=e.message;else toast(e.message)}finally{b.disabled=false}},true)
document.addEventListener('keydown',e=>{if(!booted||e.target.id!=='appQuery'||e.key!=='Enter')return;let v=e.target.value.trim();if(v&&v===get(688).text)visit(get(688).target);if(v&&v===get(692).text)overlay('✦',[get(692).reply])})
function mount(){
 clearInterval(runTimer)
 if($('aeLive'))runTimer=setInterval(()=>{if($('aeLive'))$('aeLive').textContent=money(payF())},1000)
 if(route==='schedule'&&ok(551))$('v6Content').insertAdjacentHTML('afterbegin',link(551))
 if(route==='earnings'&&ok(566))$('v6Content').insertAdjacentHTML('afterbegin',go('ae566','Payroll Pro　↗'))
 if(route==='ae551'&&$('aeDates')){let last=0;$('aeDates').addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<45||Math.abs(e.deltaY)>Math.abs(e.deltaX)||Date.now()-last<650)return;e.preventDefault();last=Date.now();document.querySelector('[data-ae="'+(e.deltaX>0?'next':'prev')+'"]').click()},{passive:false})}
 if(route==='ae551'&&$('aeDates')&&!html.classList.contains('aeStill'))$('aeDates').animate([{opacity:0,translate:'18px 0'},{opacity:1,translate:'0 0'}],{duration:280,easing:'ease-out'})
 if(route==='ae551'||route==='schedule'&&ok(551)){
 const el=$('aeDates')||document.querySelector('.cal7');if(el){el.ontouchstart=e=>{gesture=e.touches[0]};el.ontouchend=e=>{if(!gesture)return;const t=e.changedTouches[0],x=t.clientX-gesture.clientX;if(Math.abs(x)>68&&Math.abs(t.clientY-gesture.clientY)<60){if(route==='ae551')document.querySelector('[data-ae="'+(x<0?'next':'prev')+'"]').click();else changePeriod(month(m,x<0?1:-1))}}}}
 if(route==='ae691')runTimer=setTimeout(()=>{if(route==='ae691'&&!document.hidden)render(scrollY)},10000)
 if(active(531)&&!html.classList.contains('aeStill'))document.querySelectorAll('[data-cash]').forEach(x=>x.animate([{opacity:.42,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:380,easing:'ease-out'}))
}
function locked(){
 let v;try{v=JSON.parse(sessionStorage.getItem('lock81'))}catch{}
 if(!v)return false
 lockScreen('<h1>'+new Date().toLocaleTimeString('bg-BG')+'</h1>'+msg(v.text||'Заключено')+msg(v.hint)+pw()+P('wake','Отключи с парола')+B('logout','Изход'))
 root.querySelector('.aeCover').style.background='radial-gradient(circle at 50% 20%,'+photoTheme(v).color+'38,transparent 58%),#040811'
 return true
}
return {mount,page,pin,verify,init,locked}
})()

async function start(){
 const params=new URLSearchParams(location.search)
 if(params.has('verify'))return AE.verify(params.get('verify'));if(params.has('share'))return public8(params.get('share'))
 phStyle=await api('phantom-style').catch(()=>({}))

 gate=await api('v41/gate')
 if(gate.active)return auth('maintenance')
 if(!gate.authenticated)return auth()
 if(gate.locked){if(AE.locked())return;return auth('unlock')};if(await AE.pin())return
 await load()
 await P19.init(visit,Object.entries(names).map(([k,l])=>[k,'',l]),{flags:F,me,home:d})
 window.confirm74=confirm73;window.SHIFTOS={navigate:k=>visit(({overview:'home',infinity:'infinity74',mission18:'mission74',quantum:'quantum74'})[k]||k).catch(error)};ready=true;AU.boot();await AE.init(params)
 const deep=params.has('transfer')?'au497':params.get('open')||location.hash.slice(1)
 const k=Object.hasOwn(names,deep)?deep:AU.automate()||(window.A20Night?'night7':phStyle.brand?.enabled?phStyle.brand.landing||'home':'home')
 await visit(allowed(k)?k:'home',true)
 setInterval(async()=>{if(document.hidden)return;try{const g=await api('v41/gate');gate=g;if(g.active||!g.authenticated||g.locked)location.reload()}catch{}},60000)
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
start().catch(e=>{root.innerHTML='<div class="entry">'+logo+'<p>'+escape(e.message)+'</p>'+button('reload','Опитай отново','','primary')+'</div>'})
function orbit(canvas){
 if(AU.hero74(canvas))return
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
