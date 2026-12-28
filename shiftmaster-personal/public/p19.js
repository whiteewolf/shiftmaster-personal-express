'use strict';
(()=>{
const $=id=>document.getElementById(id), E=x=>String(x??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';'), M=x=>Number(x).toFixed(2)+' €', R=x=>Math.round((x+1e-9)*100)/100
const api=async(path,body,method='POST')=>{let r=await fetch('/api'+path,body===undefined?{cache:'no-store'}:{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.error||'Няма достъп или връзка');return j}
let flags={off:[],modules:{}},me={},month=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Sofia'}).slice(0,7),d,leave,tab,items={},liveTimer,root,search=[],restore={},nav,tabs,closed=[],z=5
const on=k=>!flags.off.includes(String(k)),key=()=> 'device19:'+me.username+':'+(innerWidth<761?'phone':'desktop'),get=k=>JSON.parse(localStorage.getItem(key()+k)||'{}'),save=(k,v)=>localStorage.setItem(key()+k,JSON.stringify(v))
const button=(a,t,id='')=>'<button type="button" data-p="'+a+'" data-x="'+E(id)+'">'+E(t)+'</button>',field=(k,l,v='',type='number')=>'<label>'+E(l)+'<input id="p_'+k+'" type="'+type+'" '+(type==='number'?'min="0" step="any"':'')+' value="'+E(v)+'"></label>',v=k=>$('p_'+k)?.value||'',num=k=>Math.max(0,+v(k)||0),box=(t,b)=>'<section class="pcard"><h3>'+E(t)+'</h3>'+b+'</section>',grid=b=>'<div class="pgrid">'+b+'</div>',line=(t,x)=>'<div class="pline"><span>'+E(t)+'</span><b>'+E(x)+'</b></div>',list=(k,action='load')=>(items[k]||[]).map(x=>'<div class="pline">'+button(action,x.name,x.id)+button('del','Изтрий',k+'-'+x.id)+'</div>').join('')||'<p>Няма записи.</p>'
const menu={absolute20:'✦ ABSOLUTE',pay19:'Фишове',twin19:'Digital Twin',desk19:'Desktop',find19:'Търсене',tools19:'Личен център',manage19:'Модули • 20'}
const group={absolute20:[316,317,318,322,323,324,325,326,327,328,329,330,331,333,334,339,341,342,343,345,348,349,350,351,352,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,372,373,374,375],pay19:[221,222,223,237,241,242,243,246,247,248,249,250,251,252,253,254,312],twin19:[311],desk19:[291,292,293],find19:[296],tools19:[276,277,283,302,304,305,307,308,309,310]}
const enabled=t=>t==='pay19'?on(221):t==='manage19'?me.is_admin:t==='twin19'?on(311)&&!get('twin').off:t==='desk19'?on(291):group[t]?.some(on)
async function init(go,all,seed){nav=go;tabs=all;[flags,me]=seed?[seed.flags,seed.me]:await Promise.all([api('/p19/flags'),api('/me')]);apply();await A20.start({home:seed?.home,nav,api,on,me,E,M,R,box,grid,line,paper,flags})}
const allowed=(k,x)=>on('view_'+k)&&(!x||on(k+'_'+x))
function apply(){

 
 const css=$('switches19')||document.head.appendChild(document.createElement('style'));css.id='switches19'
 css.textContent=[...tabs.filter(([k])=>!allowed(k)||menu[k]&&!enabled(k)).map(([k])=>'#v6Page [data-action="'+k+'"]'),...window.P19catalog.filter(([k,l,s,x])=>!allowed(k,x)).map(([k,l,s])=>'#v6Page '+s)].map(s=>s+'{display:none!important}').join('\n')
 document.querySelectorAll('[data-action]').forEach(b=>{if(menu[b.dataset.action])b.classList.toggle('pOff',!enabled(b.dataset.action))});document.documentElement.classList.toggle('pDense',on(307)&&get('layout').compact===true)}
const fetchItems=async k=>items[k]=on(k)?await api('/p19/'+k+'/items'):[]
const write=async(k,name,data)=>{await api('/p19/'+k+'/items',{name,data});await fetchItems(k)}
let revision=0
async function open(t){
 if(window.genesisMonth)month=window.genesisMonth;const token=++revision
 clearInterval(liveTimer);tab=t;flags=await api('/p19/flags');if(token!==revision)return;apply()
 const target=$('v6Content');if(!target)return;target.innerHTML='<div class="p19"></div>';root=target.firstChild
 if(!enabled(t)){root.textContent='Изключено от администратора';return}
 const here=root
 if(t==='absolute20')return A20.open(root,month,flags)
 if(t!=='manage19'){
 const [home,absence]=await Promise.all([api('/omega18/home?month='+month+(t==='find19'?'&history19=1':'')),t==='pay19'?api('/v425/leave'):null]);if(token!==revision)return;d=home;leave=absence
 items={};await Promise.all(({pay19:[242,243,254],tools19:[254,283,302],find19:[243,254,283,302],desk19:[],twin19:[254]}[t]).map(fetchItems))
 }
 if(token!==revision||here!==root||!here.isConnected)return
 root.innerHTML='<div class="pbar"><small>SHIFTOS / 7</small><h2>'+menu[t]+'</h2>'+Object.keys(menu).filter(enabled).map(k=>button('nav',menu[k],k)).join('')+'</div><div id="pmsg" role="status"></div><div id="pbody"></div>'
 if(['pay19','twin19','tools19'].includes(t))root.querySelector('.pbar').insertAdjacentHTML('beforeend',field('month','Месец',month,'month'))
 $('pbody').innerHTML=({pay19:pay,twin19:twin,desk19:desktop,tools19:tools,find19:find,manage19:manage}[t])()
 if(t==='pay19'){
 if(window.genesisMonth){
 root.classList.add('studio73')
 const toolbar=document.createElement('div')
 toolbar.className='chips strip7'
 for(const [id,label] of [['netFields','Нетна сума'],['p_salary','Разчет'],['paper','Преглед'],['oldpaper','Архив']]){
 const el=$(id);if(!el)continue
 const btn=document.createElement('button');btn.type='button';btn.textContent=label
 btn.onclick=()=>{const parent=el.closest('details');if(parent)parent.open=true;el.scrollIntoView({block:'center'})}
 toolbar.append(btn)
 }
 root.querySelector('.pbar').after(toolbar)

 const cards=Array.from($('pbody').children)
 for(const card of cards){
 const title=card.querySelector('h3')
 if(!title||card.querySelector('#p_received,#paper'))continue
 const fold=document.createElement('details'),label=document.createElement('summary')
 label.textContent=title.textContent;fold.className='fold7';card.before(fold);fold.append(label,card)
 }
 }
 preview()
}
 if(t==='find19'){index();$('p_query').focus({preventScroll:true})}
 if(t==='tools19'){tick();liveTimer=setInterval(tick,1000)}
 if(t==='desk19')windowList()
}
function manage(){return '<button data-absolute="admin">Admin Center · ABSOLUTE</button>'+box('Достъп за всички профили',field('filter','Филтър по име или номер','','search')+Object.entries(flags.modules).map(([k,l])=>'<div class="pline"><span>'+(+k?k+' · ':'')+E(l)+'</span>'+button('flag',!flags.globalOff.includes(k)?'Включено ✓':'Спряно',k)+'</div>').join(''))}
const taxFields=()=>grid(field('doo','ДОО %',8.38)+field('upf','УПФ %',2.2)+field('health','Здравно %',3.2)+field('tax','ДДФЛ %',10)+field('base','Осигурителна база € · празно = бруто')+field('relief','Облекчение от основата €',0))
function calc(g){
 const base=v('base')===''?g:num('base'),fees=['doo','upf','health'].map(k=>R(base*num(k)/100)),sum=R(fees.reduce((a,b)=>a+b,0)),taxable=R(Math.max(0,g-sum-num('relief'))),tax=R(taxable*num('tax')/100)
 return {g,fees,sum,taxable,tax,net:R(g-sum-tax),base}
}
// Search integer cents. Verify against the same rounded contributions used in the document.
function inverse(n,min=0){
 const target=R(n),floor=Math.ceil(R(min)*100-1e-6)
 if(!Number.isFinite(target)||target<0||num('tax')>=100||(v('base')===''&&num('doo')+num('upf')+num('health')>=100))return null
 let lo=floor,hi=10000000000
 while(lo<hi){
  const mid=Math.floor((lo+hi)/2)
  if(calc(mid/100).net<target)lo=mid+1
  else hi=mid
 }
 for(let i=lo;i>=Math.max(floor,lo-10);i--)if(calc(i/100).net===target)return i/100
 return null
}
function paymentLines(f,due){
 if(!f.bank&&!f.cash)return ''
 const paid=R(+f.bank + +f.cash),delta=R(due-paid)
 return line('По карта',M(+f.bank))+line('В брой',M(+f.cash))+line('Общо получено',M(paid))+line(delta>=0?'Остава до сумата за получаване':'Над сумата за получаване',M(Math.abs(delta)))
}
function syncNet(){
 const field=$('p_received'),salary=$('p_salary'),status=$('netStatus')
 if(!field)return true
 const active=$('netFields').hidden===false
 if(active&&!salary.readOnly)salary.dataset.manual=salary.value
 if(!active&&salary.readOnly)salary.value=salary.dataset.manual
 salary.readOnly=active
 salary.closest('label').hidden=active
 if(!active){status.textContent='';return true}
 const per=v('perShift')!==''?R(num('perShift')*d.shifts.length):null
 const parts=v('bank')!==''||v('cash')!==''
 const net=v('received')!==''?num('received'):parts?R(num('bank')+num('cash')+num('advance')+num('other')):per
 $('rateTotal').innerHTML=per===null?'':line(d.shifts.length+' смени × '+M(num('perShift')),M(per))
 if(net===null||[field,$('p_bank'),$('p_cash'),$('p_perShift')].some(el=>!el.validity.valid)){
  salary.value='';status.textContent=net===null?'Въведи месечно нето, плащания или ставка за смяна.':'Провери сумите. Използвай до два знака след десетичната запетая.';return false
 }
 const extra=R(snapshot().earn.slice(1).reduce((sum,row)=>sum+row[1],0))
 const total=inverse(net,extra)
 if(total!==null&&field.validity.valid){
  salary.value=R(total-extra).toFixed(2)
  const x=snapshot()
  if(x.c.net===net){
   status.innerHTML=line('Нетна заплата',M(net))+line('За получаване след аванс и удръжки',M(x.due))+paymentLines(x.f,x.due)+(per===null?'':line('Нето минус сумата по смени',M(R(net-per))))+line('Прогнозно бруто',M(x.c.g))
   return true
  }
 }
 salary.value=''
 status.textContent='Няма точен разчет. Провери сумата, добавките, процентите и осигурителната база.'
 return false
}
const themes=[247,248,249,250,251],parts=['Работно време','Начисления','Удръжки']
function pay(){
 const holiday=R(d.shifts.reduce((a,x)=>a+(x.holidayBonus||0),0))
 const days=leave.absences.filter(a=>a.kind==='vacation'&&a.date.startsWith(month)&&![0,6].includes(new Date(a.date+'T12:00').getDay())).length
 const moneyInput=(key,label,hint)=>'<label>'+label+'<input id="p_'+key+'" type="number" step="0.01" min="0" inputmode="decimal" placeholder="'+hint+'"></label>'
 return (on(223)?box('Нетна заплата','<div id="netFields">'+moneyInput('received','Месечно нето €','Например 1315')+'<p>Въведи чистата заплата за месеца преди аванс и други лични удръжки. Данъците не се приспадат повторно.</p>'+grid(moneyInput('bank','По карта €','0,00')+moneyInput('cash','В брой €','0,00'))+'<p>Ако оставиш нетото празно, то се изчислява от плащанията плюс аванса и удръжките. При попълнено нето плащанията служат за сверяване.</p>'+moneyInput('perShift','Чисто за една смяна € · '+d.shifts.length+' смени','Например 72')+'<div id="rateTotal"></div><p>Еднаква ставка за всички смени. Използва се за нето само при празни полета по-горе.</p><div id="netStatus" aria-live="polite"></div></div>'+button('manualGross','Въведи бруто вместо нето')):'')+
 (on(243)?box('Профили на работодатели',list(243)+button('profile','Запази нов профил')):'')+
 box('Данни за разчета',grid(field('name','Служител',[me.first_name,me.last_name].join(' ').trim()||me.username,'text')+field('company','Работодател','','text')+field('role','Длъжност / обект','','text')+field('salary','База от графика €',R(d.pay.expected-d.pay.bonus+d.pay.deduction-holiday))+field('night','Нощни добавки €',0)+field('extra','Извънреден труд €',0)+field('holiday','Празници €',holiday)+field('years','Клас €',0)+field('bonus','Бонус €',d.pay.bonus)+field('advance','Аванс €',0)+field('other','Други удръжки €',d.pay.deduction))+'<p>При нетна заплата добавките са част от общото възнаграждение. В режим бруто базата идва от графика, а празничните добавки са отделно.</p>'+
 (on(237)?grid(field('days','Дни отпуск',days)+field('daily','Брутно за ден отпуск €',leave.settings.vacation_daily_cents/100)):'')+taxFields()+'<p>Примерни проценти за III категория. Провери приложимите прагове и въведи коригираната база при нужда. Всички начисления тук се приемат за облагаеми.</p>')+
 (on(242)?box('Данъчни настройки по период',button('rate','Запази за '+month)+list(242)):'')+
 (on(222)||on(223)?box('Калкулатор в евро',field('convert','Сума',1300)+'<div id="converted"></div>'):'')+
 (on(221)?box('Оформление','<select id="p_style" aria-label="Стил">'+themes.filter(on).map(k=>'<option value="'+k+'">'+flags.modules[k]+'</option>').join('')+'</select>'+(on(252)?'<div id="order">'+parts.map((p,i)=>'<div data-part="'+i+'">'+button('up','↑ '+p,i)+'</div>').join('')+'</div>':'')+(on(254)?button('archive','Запази фиша'):'')+(on(312)?button('png','Свали PNG'):'')+(on(246)?button('print','PDF / Печат'):'')+'<div id="paper"></div>'):'')+
 (on(254)?box('Архив на фишовете',list(254,'read')+'<div id="oldpaper"></div>'):'')
}
const inputs=()=>Object.fromEntries([...root.querySelectorAll('#pbody input')].map(x=>[x.id.slice(2),x.value]))
function snapshot(){
 const f=inputs();if($('netFields')&&!$('netFields').hidden)f.netMode=true;else for(const k of ['bank','cash','received','perShift'])delete f[k];const earn=['salary','night','extra','holiday','years','bonus'].map((k,i)=>[['База','Нощни','Извънредни','Празнични','Стаж','Бонус'][i],num(k)])
 if(on(237))earn.push(['Отпуск '+num('days')+' × '+num('daily'),R(num('days')*num('daily'))])
 const c=calc(R(earn.reduce((a,b)=>a+b[1],0))),due=R(c.net-num('advance')-num('other'))
 return {f,month,earn,c,due,real:d.time.work,credit:d.pay.hours,nights:d.shifts.filter(s=>s.kind==='night').length,count:d.shifts.length,style:v('style'),order:$('order')?[...$('order').children].map(e=>+e.dataset.part):[0,1,2],stamp:new Date().toLocaleString('bg-BG')}
}
function paper(x){
 const {c,f}=x,detail=(a,b,t)=>line(a,M(b))+(on(241)?'<details><summary>Формула</summary>'+E(t)+'</details>':'')
 const blocks=[line('Смени / нощни',x.count+' / '+x.nights)+line('Реални / отчетни часове',x.real+' / '+x.credit),x.earn.map(([k,a])=>line(k,M(a))).join('')+detail('Бруто',c.g,x.earn.map(a=>a[1]).join(' + ')),line('Осигурителна база',M(c.base))+c.fees.map((a,i)=>detail(['ДОО','УПФ','Здравно'][i],a,c.base+' × '+f[['doo','upf','health'][i]]+'%')).join('')+line('Общо осигуровки',M(c.sum))+detail('Данъчна основа',c.taxable,c.g+' − '+c.sum+' − '+f.relief)+detail('ДДФЛ',c.tax,c.taxable+' × '+f.tax+'%')+detail('Нето',c.net,c.g+' − '+c.sum+' − '+c.tax)+line('Аванс / други',M(f.advance)+' / '+M(f.other))]
 return '<article class="paper t'+(themes.includes(+x.style)&&on(x.style)?+x.style:0)+'"><div class="mark">SHIFTOS　 /　 '+E(x.month)+'</div><h2>Фиш за заплата</h2><p>Лична прогноза • не е документ от работодателя</p>'+(f.netMode||f.received?'<p>Прогнозно бруто по нетната заплата</p>':'')+'<strong>'+E(f.name)+'</strong><p>'+E(f.company)+' · '+E(f.role)+'</p>'+x.order.filter(i=>[0,1,2].includes(i)).map(i=>'<h4>'+parts[i]+'</h4>'+blocks[i]).join('')+'<div class="due">За получаване <strong>'+M(x.due)+'</strong></div>'+paymentLines(f,x.due)+'<p>'+E(x.stamp)+' · EUR</p></article>'
}
function preview(){
 const valid=syncNet()
 for(const b of root.querySelectorAll('[data-p=archive],[data-p=print],[data-p=png]'))b.disabled=!valid
 if(!valid&&$('paper'))$('paper').replaceChildren()
 const gross=inverse(num('convert'))
 if($('converted'))$('converted').innerHTML=(on(222)?line('Нето',M(calc(num('convert')).net)):'')+(on(223)?line('Приблизително бруто',gross===null?'Провери ставките':M(gross)):'')
 if(valid&&$('paper')&&on(253))$('paper').innerHTML=paper(snapshot())
}
function twin(){
 const x=items[254].find(r=>r.data.month===month)?.data
 const gross=x?.c.g??R(d.pay.expected+d.pay.deduction),net=x?.c.net??standard(gross)
 return box('Digital Twin · '+month,line('Източник',x?'Последен архивиран фиш':'График · примерни ставки')+line('Смени',d.shifts.length)+line('Отчетни часове',R(d.pay.hours))+line('Бруто',M(gross))+line('Осигуровки и данък',M(R(gross-net)))+line('Нето',M(net))+line('След аванс и удръжки',M(x?.due??R(net-d.pay.deduction)))+button('hideTwin','Скрий Digital Twin на това устройство'))+box('Сверяване на плащанията',field('paid','Общо получено по карта и в брой €',x?.f.bank||x?.f.cash?R(+x.f.bank + +x.f.cash):d.pay.actual??'')+'<p>Използва последния архивиран разчет за периода или прогнозата от графика с примерните удръжки.</p>'+button('compare','Сравни')+'<div id="gap"></div>')}
function compare(){
 if(!v('paid'))throw Error('Въведи сумата')
 const x=items[254].find(r=>r.data.month===month)?.data,a=x?.due??R(standard(d.pay.expected+d.pay.deduction)-d.pay.deduction),diff=R(num('paid')-a),rate=d.config.base.hourly_rate
 $('gap').innerHTML=line('Източник',x?'Архив '+x.stamp:'Ориентировъчен график')+line('Очаквано',M(a))+line('Получено − очаквано',M(diff))+(diff?'<p>Провери по редовете във ведомостта. Това са хипотези.</p>'+line('Равностойност в базови часове',rate?(Math.abs(diff)/standard(rate)).toFixed(2):'Няма ставка')+line('Нощни смени за проверка',d.shifts.filter(s=>s.kind==='night').length)+line('Празнични отчетни часове',R(d.shifts.reduce((s,x)=>s+x.holidayHours,0)))+line('Бонуси',M(x?.f.bonus??d.pay.bonus))+line('Потенциално непокрити часове',d.pay.missingHours??'Липсват данни')+'<p>Провери още аванса, периода за извънреден труд и осигурителната база.</p>':'Сумите съвпадат.')
}
const standard=g=>R((g-R(g*.0838)-R(g*.022)-R(g*.032))*.9)
function tools(){
 return (on(311)?box('Digital Twin',button('hideTwin',get('twin').off?'Покажи страницата':'Скрий страницата')):'')+(on(276)||on(277)?box('Заработено в текущата смяна','<div id="pLive"></div>'):'')+
 (on(283)?box('Разписки по смени','<select id="p_receipt">'+d.shifts.filter(s=>Date.parse(s.ends_at)<=d.now).map(s=>'<option value="'+s.id+'">'+E(s.starts_at.replace('T',' '))+'</option>').join('')+'</select>'+button('receipt','Създай разписка')+list(283,'showReceipt')+'<div id="receiptView"></div>'):'')+
 (on(302)?box('Лични документи','<p>PDF, JPEG, PNG до 8 MB. Лично хранилище в SQLite без отделно криптиране.</p><input type="file" id="p_doc" accept="image/jpeg,image/png,application/pdf">'+button('upload','Качи')+list(302,'download')):'')+
 (on(304)?box('Тапет на телефона',field('caption','Заглавие','Моята следваща смяна','text')+button('wall','Свали PNG · статичен брояч')):'')+
 (on(305)?box('Личен QR',field('qr','Само текстът, който искаш да споделиш',me.username,'text')+button('qr','Генерирай')+'<div id="qimage"></div>'):'')+
 (on(307)?box('Изглед на това устройство',button('compact',get('layout').compact?'Стандартен изглед':'Компактен изглед')):'')+
 (on(308)?box('Smart Return',button('remember',get('memory').off?'Включи запомнянето':'Спри запомнянето')):'')+
 (on(309)?box('Какво е новото',Object.keys(group).filter(enabled).map(k=>button('nav',menu[k],k)).join('')+'<p>Отвори модул за проба. Фишовете и профилите се пазят само при изричен запис.</p>'+button('nav','История на версиите','chronicle')):'')+
 (on(310)?box('Лични данни',line('Смени за месеца',d.shifts.length)+line('Фишове',items[254].length)+line('Документи',items[302].length)+'<a href="/api/p19/310/export">Експорт JSON · без пароли и файлове</a>'+button('forget','Изчисти локалните настройки')):'')
}
function tick(){
 if(!$('pLive'))return
 const s=d.current
 if(!s){$('pLive').textContent='Няма активна смяна';return}
 const fraction=Math.min(1,Math.max(0,(Date.now()-Date.parse(s.starts_at))/(Date.parse(s.ends_at)-Date.parse(s.starts_at)))),g=(d.livePay??0)*fraction
 $('pLive').innerHTML=(on(277)?line('Бруто',M(g)):'')+(on(276)?line('Нето ≈',M(standard(g))):'')+'<p>Пропорционално на смяната • стандартна оценка 13,78% и 10%, без прагове и облекчения.</p>'
}
function desktop(){return box('Работен плот',['График','Заплати','Задачи','Калкулатор'].map((s,i)=>button('win',s,i)).join('')+'<div id="closed19"></div><div id="windows19"></div>')}
function windowList(){if($('closed19'))$('closed19').innerHTML=on(293)&&closed.length?'Затворени '+closed.map(i=>button('win',['График','Заплати','Задачи','Калкулатор'][i],i)).join(''):''}
function win(i){
 const pane=document.createElement('section'),floating=on(292)&&innerWidth>760
 if(!on(292))$('windows19').replaceChildren()
 pane.className='pcard '+(floating?'float19':'');pane.style.left=10+i*12+'vw';pane.style.top=12+i*7+'vh';pane.style.zIndex=++z
 pane.innerHTML='<div class="drag19">'+['График','Заплати','Задачи','Калкулатор'][i]+button('close','×',i)+'</div>'+[d.shifts.map(s=>line(s.starts_at,s.ends_at.slice(11))).join('')+button('nav','График','schedule'),line('Прогноза',M(d.pay.expected))+button('nav','Заплати','earnings'),d.records.filter(r=>!r.done).map(r=>line(r.title,r.kind)).join('')+button('nav','Задачи','mission18'),'<input type="number" placeholder="Часове"> × <input type="number" placeholder="€/ч"><output></output>'][i]
 pane.oninput=()=>pane.querySelector('output').textContent=M([...pane.querySelectorAll('input')].reduce((a,b)=>a*+b.value,1))
 pane.onpointerdown=e=>{pane.style.zIndex=++z;if(!floating||!e.target.matches('.drag19'))return;const x=e.clientX-pane.offsetLeft,y=e.clientY-pane.offsetTop;pane.setPointerCapture(e.pointerId);pane.onpointermove=f=>{pane.style.left=Math.max(0,Math.min(innerWidth-pane.offsetWidth,f.clientX-x))+'px';pane.style.top=Math.max(0,Math.min(innerHeight-48,f.clientY-y))+'px'};pane.onlostpointercapture=()=>pane.onpointermove=null}
 $('windows19').append(pane);closed=closed.filter(k=>k!==i);windowList()
}
function find(){return box('Търси функция или личен запис',field('query','Например App Lock, потвърди смяна, отпуск, дата','','search')+'<div id="results"></div>')}
function index(){
 search=[['App Lock · Заключи приложението · заключване PIN парола пръстов отпечатък',()=>{if(confirm('Заключване на сесията?'))$('navLock').click()}],['Потвърди смяна · потвърждение · confirm shift',()=>chooseShift()],['Масово потвърждаване на смени',()=>jump('worktools',$('confirmAllShifts'))]]
 for(const [k,,l] of tabs)if(allowed(k)&&(!['adminfull','manage19'].includes(k)||me.is_admin))if(!menu[k]||enabled(k))search.push([l+' · '+k,()=>nav(k)])
 for(const [k,l] of Object.entries(flags.modules))if(+k&&+k<401&&on(k)&&enabled(Object.keys(group).find(t=>group[t].includes(+k))))search.push([l+' · '+k,()=>+k>=316?A20.jump(+k):nav(Object.keys(group).find(t=>group[t].includes(+k)))])
 for(const [id,k] of Object.entries({app:'worktools',profilePage:'profile',adminPage:'adminfull',financePage:'financetools',insightsPage:'intelligence',livePage:'live'})){
 if(!allowed(k)||id==='adminPage'&&!me.is_admin)continue
 for(const el of $(id).querySelectorAll('h2,h3,h4,summary,button[id],label[for]')){const name=el.textContent.trim();if(name&&name.length<115)search.push([name+' · '+k,()=>jump(k,el)])}}
 for(const [k,label,selector,x] of window.P19catalog||[])if(allowed(k,x)&&(x!=='owner'||me.is_admin))search.push([label+' · '+k,async()=>{await nav(k);document.querySelector(selector)?.click()}])
 if(allowed('schedule'))for(const s of d.all19)search.push([s.starts_at.replace('T',' ')+' · '+(s.kind==='night'?'Нощна':'Смяна')+' '+s.note,()=>window.nx13OpenMonth(s.starts_at.slice(0,7))])
 if(allowed('mission18','operations'))for(const r of d.records)search.push([r.title+' · '+r.kind,async()=>{await nav('mission18');document.querySelector('[data-o18=tab][data-id=operations]')?.click()}])
 for(const k of [254,283,302,243])if(enabled([254,243].includes(k)?'pay19':'tools19'))for(const x of items[k])search.push([x.name+' · '+flags.modules[k],()=>nav([254,243].includes(k)?'pay19':'tools19')])
 results()
}
async function jump(k,el){await nav(k);const sector=el.closest('[data-sector]');if(sector)document.querySelector('[data-for="'+sector.closest('[id]').id+'"] [data-target="-1"]')?.click();for(let x=el;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;el.scrollIntoView({block:'center'});el.animate([{outline:'3px solid #61e4cf'},{outline:'3px solid transparent'}],1800)}
function chooseShift(){$('results').innerHTML=d.all19.filter(s=>Date.parse(s.starts_at)<=Date.now()).reverse().map(s=>button('confirm','Потвърди '+s.starts_at.replace('T',' '),s.id)).join('')||'Няма започнали смени'}
function results(){const q=v('query').toLowerCase().trim().split(/\s+/);$('results').innerHTML=search.map(([l],i)=>q.every(w=>l.toLowerCase().includes(w))?button('result',l,i):'').filter(Boolean).slice(0,v('query')?search.length:100).join('')||'Няма съвпадения'}
function wall(){
 const c=document.createElement('canvas');c.width=1440;c.height=3120;const g=c.getContext('2d'),bg=g.createLinearGradient(0,0,1440,3120);bg.addColorStop(0,'#090e21');bg.addColorStop(.6,'#24416a');bg.addColorStop(1,'#0b1120');g.fillStyle=bg;g.fillRect(0,0,1440,3120)
 for(let i=0;i<34;i++){g.strokeStyle='#8de4fe35';g.beginPath();g.ellipse(850,1600,420+i*14,760+i*6,i*.018,0,7);g.stroke()}
 g.textAlign='center';g.fillStyle='#a5ffde';g.font='600 54px sans-serif';g.fillText('S H I F T O S   /   1 9',720,1190);g.fillText(v('caption'),720,1390,1250);g.font='bold 98px sans-serif';g.fillStyle='white';g.fillText(d.next?.starts_at.replace('T','  ')||'Свободно време',720,1600,1270);g.font='50px sans-serif';if(d.next)g.fillText('След '+Math.max(0,Math.floor((Date.parse(d.next.starts_at)-Date.now())/60000))+' минути',720,1770);g.fillText('Към '+new Date().toLocaleString('bg-BG'),720,1920)
 const a=document.createElement('a');a.download='SHIFTOS.png';a.href=c.toDataURL();a.click()
}
async function downloadSlip(x){
 const doc=document.createElement('div')
 doc.innerHTML=paper(x)
 const article=doc.firstElementChild
 const [bg,ink,accent,end]=({
 t247:['#102f4b','#edf6ff','#7dfade','#10162f'],
 t249:['#201e1c','#fff7ef','#f4cd82','#121212'],
 t250:['#472f70','#ffffff','#bbeaff','#115059'],
 t251:['#ffffff','#161616','#222222','#ffffff']
 })[article.classList[1]]||['#ffffff','#17263a','#2352b2','#eff5ff']
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=1600
 const font=(size,w=500)=>w+' '+size+'px system-ui, sans-serif'
 const draw=()=>{
  let y=96
  for(const el of article.children){
   if(el.tagName==='DETAILS')continue
   const title=el.tagName==='H2',head=el.tagName==='H4'||el.classList.contains('mark'),due=el.classList.contains('due'),row=el.classList.contains('pline')||due
   const size=title?68:due?44:head?32:el.tagName==='P'?27:34
   const val=row?el.lastElementChild.textContent:''
   if(head||due)y+=25
   g.fillStyle=head||due?accent:ink
   g.textAlign='right';g.font=font(size,700)
   const max=1408-(row?Math.min(620,g.measureText(val).width)+55:0)
   if(row)g.fillText(val,1504,y,620)
   g.textAlign='left';g.font=font(size,head||title||due?750:500)
   const label=row?el.firstChild.textContent:el.textContent
   let line=''
   for(const char of head?label.toUpperCase():label){
    if(g.measureText(line+char).width>max){g.fillText(line,96,y);y+=size+10;line=''}
    line+=char
   }
   g.fillText(line,96,y)
   if(row){g.fillStyle=accent+'45';g.fillRect(96,y+18,1408,2)}
   y+=size+(row?30:21)
  }
  return y+45
 }
 const h=draw()
 if(h>15000)throw Error('Съкрати дългите полета за PNG.')
 c.height=h
 const grad=g.createLinearGradient(0,0,1600,h)
 grad.addColorStop(0,bg);grad.addColorStop(1,end);g.fillStyle=grad;g.fillRect(0,0,1600,h)
 g.fillStyle=accent;g.fillRect(0,0,1600,12);draw()
 const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'))
 if(!blob)throw Error('Неуспешен PNG експорт')
 const a=document.createElement('a');a.href=URL.createObjectURL(blob)
 a.download='SHIFTOS-'+x.month+'.png';document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function print(x){$('p19Print')?.remove();const el=document.createElement('div');el.id='p19Print';el.innerHTML=paper(x);document.body.append(el);window.addEventListener('afterprint',()=>el.remove(),{once:true});window.print()}
function message(s){if($('pmsg'))$('pmsg').textContent=s}
document.addEventListener('input',e=>{if(!root?.contains(e.target))return;if(tab==='pay19')preview();if(e.target.id==='p_query')results();if(e.target.id==='p_filter')for(const el of root.querySelectorAll('.pline'))el.hidden=!el.textContent.toLowerCase().includes(v('filter').toLowerCase())})
document.addEventListener('change',e=>{if(e.target.id==='p_month'&&v('month')){month=v('month');if(window.genesisMonth)window.genesisMonth=month;open(tab).catch(e=>message(e.message))}})
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-p]');if(!b||!root?.contains(b))return
 const {p:a,x}=b.dataset,i=+x;b.disabled=true
 try{
 if(a==='hideTwin'){save('twin',{off:!get('twin').off});apply();return await nav(enabled('tools19')?'tools19':'overview')}
 if(a==='nav')return await nav(x)
 if(a==='flag'){await api('/p19/flags/'+x,{enabled:flags.globalOff.includes(x)},'PUT');flags=await api('/p19/flags');apply();b.textContent=!flags.globalOff.includes(x)?'Включено ✓':'Спряно';b.setAttribute('aria-pressed',String(on(x)));return}
 if(a==='result')return await search[i][1]()
 if(a==='confirm'){await api('/v41/confirm/'+i,{confirmed:true},'PUT');b.remove();message('Смяната е потвърдена.');return}
 if(a==='compare')return compare()
 if(a==='up'){const row=b.parentNode;if(row.previousElementSibling)row.parentNode.insertBefore(row,row.previousElementSibling);return preview()}
 if(a==='manualGross'){const area=$('netFields');area.hidden=!area.hidden;b.textContent=area.hidden?'Въведи нетна заплата':'Въведи бруто вместо нето';return preview()}
 if((a==='archive'||a==='print'||a==='png')&&!syncNet())return
 if((a==='png'||a==='oldpng')&&on(312))return await downloadSlip(a==='png'?snapshot():items[254].find(r=>r.id===i).data)
 if(a==='print')return print(snapshot())
 if(a==='read'){const s=items[254].find(r=>r.id===i).data;$('oldpaper').innerHTML=paper(s)+(on(312)?button('oldpng','Свали PNG',i):'')+(on(246)?button('oldprint','PDF',i):'');return}
 if(a==='oldprint')return print(items[254].find(r=>r.id===i).data)
 if(a==='profile'||a==='rate'||a==='archive'){
 const k=a==='profile'?243:a==='rate'?242:254,f=inputs(),props=['doo','upf','health','tax','relief','base']
 if(k===243&&!f.company.trim())throw Error('Въведи работодател')
 if(k===243)props.push('company','role','daily')
 await write(k,k===243?f.company:month+' · '+(k===242?'Данъчни ставки':M(snapshot().due))+' · '+new Date().toLocaleString('bg-BG'),k===254?snapshot():Object.fromEntries(props.map(k=>[k,f[k]])))
 const html=list(k,k===254?'read':'load'),card=b.closest('section');if(k===254){$('oldpaper').parentNode.innerHTML='<h3>Архив</h3>'+html+'<div id="oldpaper"></div>'}else card.innerHTML='<h3>'+flags.modules[k]+'</h3>'+button(a,'Нов запис')+html
 message('Записано.');return}
 if(a==='load'){const r=[...items[242],...items[243]].find(r=>r.id===i);for(const [k,y] of Object.entries(r.data))if($('p_'+k))$('p_'+k).value=y;preview();message('Приложено към черновата.');return}
 if(a==='del'){if(!confirm('Да изтрия този запис?'))return;const [k,id]=x.split('-');await api('/p19/'+k+'/items/'+id,{},'DELETE');await fetchItems(k);b.parentElement.remove();if($('oldpaper'))$('oldpaper').replaceChildren();return}
 if(a==='win')return win(i)
 if(a==='close'){b.closest('.pcard').remove();closed=[i,...closed.filter(n=>n!==i)];windowList();return}
 if(a==='wall')return wall()
 if(a==='qr'){const j=await api('/p19/305/qr',{text:v('qr')});$('qimage').innerHTML='<a download="profile.png" href="'+j.url+'"><img alt="Свали QR" src="'+j.url+'"></a>';return}
 if(a==='upload'){const f=$('p_doc').files[0];if(!f||f.size>8388608)throw Error('Избери файл до 8 MB');const r=await fetch('/api/p19/302/upload?name='+encodeURIComponent(f.name),{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:f});if(!r.ok)throw Error('Провери файла и лимита.')}
 if(a==='download'){location.href='/api/p19/302/file/'+i;return}
 if(a==='compact'){save('layout',{compact:!get('layout').compact});apply()}
 if(a==='remember')save('memory',{off:!get('memory').off})
 if(a==='forget'){for(const k of ['layout','memory','positions','twin'])localStorage.removeItem(key()+k);apply()}
 if(a==='receipt'){const s=d.shifts.find(s=>s.id===num('receipt'));if(!s)throw Error('Няма приключила смяна');await write(283,s.starts_at.replace('T',' ')+' · '+M(s.pay),s)}
 if(a==='showReceipt'){const s=items[283].find(r=>r.id===i).data;$('receiptView').innerHTML=box('SHIFTOS / '+s.starts_at,line('Край',s.ends_at)+line('Отчетни часове',s.hours)+line('Бруто',M(s.pay))+line('Стандартно нето ≈',M(standard(s.pay))));return}
 await open(tab)
 }catch(err){message(err.message)}finally{b.disabled=false}
})
function position(from,to){if(from!==to){revision++;clearInterval(liveTimer)}if(!on(308)||get('memory').off||from===to)return null;const p=get('positions');if($('v6Content')?.firstElementChild)p[from]=scrollY;save('positions',p);return p[to]||0}
window.P19catalog=[["infinity", "Галактика", "[data-i17=\"section\"][data-id=\"galaxy\"]", "galaxy"], ["infinity", "Radar", "[data-i17=\"section\"][data-id=\"radar\"]", "radar"], ["infinity", "Колекция", "[data-i17=\"section\"][data-id=\"identity\"]", "identity"], ["infinity", "Колеги", "[data-i17=\"section\"][data-id=\"colleagues\"]", "colleagues"], ["infinity", "Съобщения", "[data-i17=\"section\"][data-id=\"messages\"]", "messages"], ["infinity", "Анкети", "[data-i17=\"section\"][data-id=\"polls\"]", "polls"], ["infinity", "Whiteboard", "[data-i17=\"section\"][data-id=\"board\"]", "board"], ["infinity", "Скенер", "[data-i17=\"section\"][data-id=\"scanner\"]", "scanner"], ["infinity", "Контакти", "[data-i17=\"section\"][data-id=\"contacts\"]", "contacts"], ["infinity", "Quick Capture", "[data-i17=\"section\"][data-id=\"capture\"]", "capture"], ["infinity", "Споделяне", "[data-i17=\"section\"][data-id=\"shares\"]", "shares"], ["quantum", "Quantum Home", "[data-q16=\"tab\"][data-tab=\"home\"]", "home"], ["quantum", "Intelligence", "[data-q16=\"tab\"][data-tab=\"schedule\"]", "schedule"], ["quantum", "Life Universe", "[data-q16=\"tab\"][data-tab=\"life\"]", "life"], ["quantum", "Private Calendar", "[data-q16=\"tab\"][data-tab=\"calendar\"]", "calendar"], ["quantum", "Knowledge", "[data-q16=\"tab\"][data-tab=\"knowledge\"]", "knowledge"], ["quantum", "Handover", "[data-q16=\"tab\"][data-tab=\"handover\"]", "handover"], ["quantum", "Incidents", "[data-q16=\"tab\"][data-tab=\"incidents\"]", "incidents"], ["quantum", "Push Notify", "[data-q16=\"tab\"][data-tab=\"notify\"]", "notify"], ["quantum", "Owner Core", "[data-q16=\"tab\"][data-tab=\"owner\"]", "owner"], ["evolution", "◷ Времева линия", "[data-nx14=\"tab\"][data-tab=\"forecast\"]", "forecast"], ["evolution", "⬡ Почивки & Защита", "[data-nx14=\"tab\"][data-tab=\"safety\"]", "safety"], ["evolution", "☾ Нощни & Ритъм", "[data-nx14=\"tab\"][data-tab=\"night\"]", "night"], ["evolution", "✧ Лично", "[data-nx14=\"tab\"][data-tab=\"personal\"]", "personal"], ["evolution", "◎ Focus 2060", "[data-nx14=\"tab\"][data-tab=\"focus\"]", "focus"], ["evolution", "▦ Календар", "[data-nx14=\"tab\"][data-tab=\"calendar\"]", "calendar"], ["evolution", "◇ Екип", "[data-nx14=\"tab\"][data-tab=\"team\"]", "team"], ["evolution", "⬡ Owner Core", "[data-nx14=\"tab\"][data-tab=\"owner\"]", "owner"], ["mission18", "◈ Mission Control", "[data-o18=\"tab\"][data-id=\"mission\"]", "mission"], ["mission18", "◷ Live Operations", "[data-o18=\"tab\"][data-id=\"operations\"]", "operations"], ["mission18", "⌛ Time Intelligence", "[data-o18=\"tab\"][data-id=\"time\"]", "time"], ["mission18", "€ Payroll PRO", "[data-o18=\"tab\"][data-id=\"pay\"]", "pay"], ["mission18", "◇ Scenario Engine", "[data-o18=\"tab\"][data-id=\"scenario\"]", "scenario"], ["mission18", "⚡ Automation Studio", "[data-o18=\"tab\"][data-id=\"automation\"]", "automation"], ["mission18", "◎ Security", "[data-o18=\"tab\"][data-id=\"security\"]", "security"], ["beyond", "◎ Начало", "[data-nx13=\"section\"][data-key=\"pulse\"]", "pulse"], ["beyond", "☕ Почивки", "[data-nx13=\"section\"][data-key=\"rest\"]", "rest"], ["beyond", "◫ Анализи", "[data-nx13=\"section\"][data-key=\"analytics\"]", "analytics"], ["beyond", "▦ Календар", "[data-nx13=\"section\"][data-key=\"calendar\"]", "calendar"], ["beyond", "⚡ Инструменти", "[data-nx13=\"section\"][data-key=\"tools\"]", "tools"], ["beyond", "✧ Лично", "[data-nx13=\"section\"][data-key=\"personal\"]", "personal"], ["beyond", "⬡ Control", "[data-nx13=\"section\"][data-key=\"control\"]", "control"], ["shiftos", "IDENTITY 2060", "[data-so15=\"tab\"][data-tab=\"identity\"]", "identity"], ["shiftos", "HOME & STATUS", "[data-so15=\"tab\"][data-tab=\"home\"]", "home"], ["shiftos", "CALENDAR 2060", "[data-so15=\"tab\"][data-tab=\"calendar\"]", "calendar"], ["shiftos", "LIVE CORE", "[data-so15=\"tab\"][data-tab=\"live\"]", "live"], ["shiftos", "INTELLIGENCE", "[data-so15=\"tab\"][data-tab=\"intelligence\"]", "intelligence"], ["shiftos", "OWNER UNIVERSE", "[data-so15=\"tab\"][data-tab=\"owner\"]", "owner"]];window.P19={sync(f,u){flags=f;me=u},allowed,apply,init,open,menu,enabled,position}
})()
