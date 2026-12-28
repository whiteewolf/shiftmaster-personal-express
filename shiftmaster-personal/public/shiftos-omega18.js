'use strict';
(()=>{
 const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const url='/api/omega18',req=async(path='',body,method='POST',base=url)=>{const r=await fetch(base+path,{credentials:'same-origin',headers:{'Content-Type':'application/json'},...(body===undefined?{}:{method,body:JSON.stringify(body)})});const d=await r.json();if(!r.ok)throw Error(d.error||'Грешка от сървъра.');return d};
 const monthNow=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Sofia'}).slice(0,7);
 const dt=v=>v?esc(v.replace('T',' ')):'—',money=n=>n===null||n===undefined?'—':Number(n).toLocaleString('bg-BG',{minimumFractionDigits:2,maximumFractionDigits:2})+' €',hours=n=>n===null||n===undefined?'—':Number(n).toLocaleString('bg-BG',{maximumFractionDigits:2})+' ч.';
 let month=monthNow(),section='mission',data=null,host=null,ruleActions=[],scannerText='',seq=0;
 const lab=(name,body)=>'<label>'+name+body+'</label>', input=(id,type,value='',attr='')=>'<input id="'+id+'" type="'+type+'" value="'+esc(value)+'" '+attr+'>',select=(id,opts)=>'<select id="'+id+'">'+opts.map(([v,l])=>'<option value="'+esc(v)+'">'+esc(l)+'</option>').join('')+'</select>';
 const btn=(name,action,attrs='')=>'<button type="button" class="v6-btn" data-o18="'+action+'" '+attrs+'>'+esc(name)+'</button>';
 const metric=(l,v,s='')=>'<div class="o18-metric"><span>'+esc(l)+'</span><strong>'+esc(v)+'</strong><small>'+esc(s)+'</small></div>';
 const panel=(name,body)=>'<section class="o18-panel"><h3>'+esc(name)+'</h3>'+body+'</section>';
 const grid=(...s)=>'<div class="o18-grid">'+s.join('')+'</div>';
 const form=(id,body,button)=>'<form class="o18-form" data-o18-form="'+id+'">'+body+'<button type="submit" class="v6-btn v6-primary">'+esc(button)+'</button></form>';
 const empty=t=>'<p class="o18-muted">'+esc(t)+'</p>';
 const kindNames={task:'Задача',checkpoint:'Checkpoint',workload:'Натоварване',draft:'Чернова',prep:'Подготовка'};
 const sections=[['mission','◈ Mission Control'],['operations','◷ Live Operations'],['time','⌛ Time Intelligence'],['pay','€ Payroll PRO'],['scenario','◇ Scenario Engine'],['automation','⚡ Automation Studio'],['security','◎ Security']];
 const v=id=>$(id)?.value??'',n=id=>Number(v(id)),nullable=id=>v(id)===''?null:n(id);
 function notice(t,bad=false){const e=$('o18Notice');if(e){e.textContent=t;e.classList.toggle('bad',bad)}}
 async function refresh(scroll=true){const id=++seq,y=window.scrollY,el=host;const result=await req('/home?month='+encodeURIComponent(month));if(id!==seq||!el?.isConnected||el!==host)return;data=result;render();if(scroll)requestAnimationFrame(()=>{if(host===el&&el.isConnected)window.scrollTo(0,y)})}
 async function open(id='mission',target){const next=target||$('v6Content');if(next===host&&host.querySelector('.o18')){await refresh();return}if(window.genesisMonth)month=window.genesisMonth;section=id;host=next;host.innerHTML='<div class="o18-loading">Синхронизиране на OMEGA INFINITY…</div>';await refresh(false)}
 function render(){if(window.P19&&!window.P19.allowed('mission18',section)){const alt=window.P19catalog.find(([k,l,s,x])=>k==='mission18'&&x!=='owner'&&window.P19.allowed(k,x));if(!alt){document.getElementById('v6Content').textContent='Разделите са спрени от администратора.';return}section=alt[3]}
  const d=data,p=d.pay,t=d.time,c=d.current;
  host.innerHTML='<div class="o18"><header class="o18-hero"><div><p>SHIFTOS 6.0 · BUILD 18</p><h2>OMEGA <em>INFINITY</em></h2><p>'+esc(sections.find(z=>z[0]===section)?.[1]||'Mission Control')+'</p></div><div class="o18-orbit" aria-hidden="true">Ω</div></header><nav class="o18-tabs" aria-label="OMEGA модули">'+sections.map(([key,label])=>btn(label,'tab','data-id="'+key+'" aria-current="'+(section===key?'page':'false')+'"')).join('')+'</nav><div class="o18-toolbar">'+lab('Отчетен месец',input('o18Month','month',month)) + btn('Този месец','today')+btn('Обнови','refresh')+'</div><p id="o18Notice" role="status" aria-live="polite"></p><div id="o18View"></div></div>';
  $('o18View').innerHTML=({mission,operations,time,pay,scenario,automation,security}[section])();
  $('o18Month').onchange=()=>{if(v('o18Month')){month=v('o18Month');refresh(false).catch(e=>notice(e.message,true))}};
  if(section==='scenario'){for(const el of host.querySelectorAll('.o18-scenario input,.o18-scenario select'))el.oninput=simulate;simulate()}
  if(section==='automation')renderActions();
  if(section==='time'&&$('o18Exchange'))$('o18Exchange').oninput=()=>{const h=Math.max(0,Math.min(24,n('o18Exchange')));$('o18ExchangeResult').textContent=hours(h)+' свободно време = '+money(h*data.config.hourCost)+' по твоя оценка. Ориентировъчен доход за същите дневни отчетни часове: '+money(h*(data.config.base?.hourly_rate||0))+'.'};
  if(section==='pay'&&$('o18OCRText'))$('o18OCRText').value=scannerText;
 }
 function mission(){
  const c=data.current,next=data.next,t=data.time,p=data.pay,now=data.now;
  const progress=c?Math.min(100,Math.max(0,(now-Date.parse(c.starts_at))/(Date.parse(c.ends_at)-Date.parse(c.starts_at))*100)):0;
  const status=c?'В смяна':next?'Свободно време':'Няма предстояща смяна';
  return panel('Оперативен статус','<div class="o18-status"><span class="o18-dot"></span><b>'+status+'</b></div><strong class="o18-big">'+(c?dt(c.ends_at):next?dt(next.starts_at):'—')+'</strong><p class="o18-muted">'+(c?'Край на текущата смяна':next?'Начало на следващата смяна':'Добави смяна в графика')+'</p>'+((c||next)?'<p id="o18MissionTicks" class="o18-live-tick">Оставащо време…</p>':'')+(c?'<progress max="100" value="'+progress+'"></progress><p>'+progress.toFixed(1)+'% от смяната</p>':'')+btn('Към оперативния център','tab','data-id="operations"'))+
   grid(metric('Отчетени часове',hours(p.hours),month),metric('Прогнозно възнаграждение',money(p.expected),'по въведените правила'),metric('Извън записаните смени',hours(t.free),'включва сън и ангажименти'),metric('Отворени задачи',data.records.filter(r=>['task','checkpoint','prep'].includes(r.kind)&&!r.done).length),metric('Автоматизации',data.rules.filter(r=>r.enabled).length),metric('Свободни дати',t.freeDays.length,'без застъпена смяна'))+
   panel('Бързи действия','<div class="o18-actions">'+[...sections.slice(1).map(([id,l])=>btn(l,'tab','data-id="'+id+'"')),btn('График','goSchedule')].join('')+'</div>')+
   panel('Последни автоматизации',data.runs.slice(0,4).map(r=>'<p>'+esc(JSON.parse(r.data).name)+' · '+esc(r.result)+'</p>').join('')||empty('Все още няма изпълнени правила.'));
 }
 function recordList(records){
  return records.length?'<div class="o18-list">'+records.map(r=>'<article><div><span class="o18-muted">'+kindNames[r.kind]+' · '+new Date(r.created_at).toLocaleString('bg-BG')+'</span><strong>'+esc(r.title)+'</strong>'+(r.kind==='workload'?'<span>Ниво '+r.value+'/5</span>':'')+(r.shift_id?'<small>Смяна #'+r.shift_id+'</small>':'')+'</div><div class="o18-actions">'+(r.kind!=='workload'?btn(r.done?'Възстанови':'Готово','done','data-id="'+r.id+'" data-done="'+(!r.done)+'"'):'')+btn('Изтрий','deleteRecord','data-id="'+r.id+'"')+'</div></article>').join('')+'</div>':empty('Няма записи.');
 }
 function operations(){
  const d=data,c=d.current,next=d.next,opts=[['','Общ запис'],...([c,next].filter(Boolean).map(s=>[s.id,(s===c?'Текуща · ':'Следваща · ')+s.starts_at.replace('T',' ')]) )];
  const elapsed=c?Math.max(0,Math.min(100,(d.now-Date.parse(c.starts_at))/(Date.parse(c.ends_at)-Date.parse(c.starts_at))*100)):0;
  return panel('Shift Control Room',c?'<p>'+dt(c.starts_at)+' → '+dt(c.ends_at)+'</p><progress id="o18LiveProgress" value="'+elapsed+'" max="100"></progress><p id="o18LiveTicks">'+elapsed.toFixed(1)+'% · оставащи '+hours((Date.parse(c.ends_at)-d.now)/3600000)+'</p>'+form('changeEnd',lab('Нов край',input('o18End','datetime-local',c.ends_at,'required'))+'<div class="o18-actions">'+btn('− 1 ч.','adjustEnd','data-min="-60"')+btn('− 30 мин.','adjustEnd','data-min="-30"')+btn('+ 30 мин.','adjustEnd','data-min="30"')+btn('+ 1 ч.','adjustEnd','data-min="60"')+'</div>','Запази нов край')+'<p class="o18-muted">Удължаване или ранно освобождаване. Сървърът проверява 12 часа почивка и заключени месеци, както при обикновена редакция.</p>':empty('В момента няма активна смяна.'))+
   panel('Shift Checkpoints & Live Task Queue',(d.records.filter(r=>r.kind==='workload'&&(!c||r.shift_id===c.id)).length?'<p>Средно натоварване: <strong>'+ (d.records.filter(r=>r.kind==='workload'&&(!c||r.shift_id===c.id)).reduce((acc,r)=>acc+r.value,0)/d.records.filter(r=>r.kind==='workload'&&(!c||r.shift_id===c.id)).length).toFixed(1)+'/5</strong></p>':'')+form('record',lab('Вид',select('o18Kind',[['task','Задача'],['checkpoint','Checkpoint'],['workload','Натоварване'],['prep','Подготовка'],['draft','Чернова']]))+lab('Свържи със смяна',select('o18Shift',opts))+lab('Заглавие / задача',input('o18Title','text','','required maxlength="140"'))+lab('Ниво натоварване (само за Workload Meter)',select('o18Level',[[1,'1 · Леко'],[2,'2'],[3,'3 · Средно'],[4,'4'],[5,'5 · Високо']])),'Добави запис')+
   (c?'<div class="o18-actions">'+btn('Създай 4 checkpoints','checkpoints')+'</div>':'')+recordList(d.records.filter(r=>['task','checkpoint','workload'].includes(r.kind))))+
   panel('Next Shift Preparation',next?'<p>'+dt(next.starts_at)+' → '+dt(next.ends_at)+'</p>'+btn('Добави стандартна подготовка','prepNext')+recordList(d.records.filter(r=>r.kind==='prep')):empty('Няма предстояща смяна.'))+
   panel('Shift Auto Draft',empty('Чернова за всяка приключила смяна от последните 24 часа. Потвърди я, когато прегледаш отчета.')+recordList(d.records.filter(r=>r.kind==='draft')));
 }
 function time(){
  const d=data,t=d.time,p=d.config,used=p.budget.reduce((a,x)=>a+x.hours,0),bank=p.bank.reduce((a,x)=>a+x.hours,0);
  return grid(metric('Time Debt',hours(t.debt),'отчетни часове минус лична норма'),metric('Time Wealth',hours(t.free),'непланирано време, не само почивка'),metric('Time Compression',(t.year?.total?t.year.work/t.year.total*100:0).toFixed(1)+'%','от годината в записани смени'),metric('Personal Time Bank',hours(bank),'личен баланс, не официално вземане'))+
   panel('Лична норма и Time Exchange',form('timePrefs',lab('Норма за месеца (ч.)',input('o18Norm','number',p.norm,'min="0" max="744" step=".01" required'))+lab('Стойност на 1 свободен час (€)',input('o18HourCost','number',p.hourCost,'min="0" max="10000" step=".01" required'))+lab('Дни за Vacation Maximizer',input('o18Leave','number',p.leaveDays,'min="1" max="14" step="1" required')),'Запази')+lab('Часове за сравнение',input('o18Exchange','number',12,'min="1" max="24" step=".25"'))+'<p id="o18ExchangeResult">12 часа свободно време = <b>'+money(p.hourCost*12)+'</b> по твоя оценка. Ориентировъчен доход за 12 дневни отчетни часа: <b>'+money((p.base?.hourly_rate||0)*12)+'</b>.</p>')+
   panel('Free Time Budget',grid(metric('Разпределени',hours(used)),metric('Неразпределени',hours(t.free-used)))+form('budget',lab('Категория',input('o18BudgetTitle','text','','required maxlength="100"'))+lab('Часове',input('o18BudgetHours','number','','required min="0" max="744" step=".01"')),'Добави')+entries(p.budget,'budget'))+
   panel('Personal Time Bank',form('bank',lab('Причина',input('o18BankTitle','text','','required maxlength="100"'))+lab('Часове (+ натрупани, − компенсирани)',input('o18BankHours','number','','required min="-744" max="744" step=".01"')),'Добави')+entries(p.bank,'bank'))+
   panel('Perfect Day Finder',(t.bestDays?.length?'<div class="o18-list">'+t.bestDays.map(x=>'<article><div><strong>'+esc(x.date)+'</strong><small>Преди: '+hours(x.before)+' · след: '+hours(x.after)+' свободни часове до съседна смяна</small></div></article>').join('')+'</div>':'')+(t.freeDays.length?'<div class="o18-dates">'+t.freeDays.map(x=>'<span>'+esc(x.slice(5))+'</span>').join('')+'</div>':empty('Няма цяла свободна дата.'))+empty('Подредени според известните интервали между записаните смени.'))+
   panel('Vacation Maximizer & Holiday Bridge',empty('Варианти за преглед: отпуск само понеделник–петък; записаните смени трябва да бъдат разрешено премахнати. Не отменя и не променя графика.')+(t.vacations.length?'<div class="o18-list">'+t.vacations.map(x=>'<article><div><strong>'+esc(x.start)+' → '+esc(x.end)+'</strong><small>'+x.length+' дни общо · '+x.leave+' делнични дни за отпуск · '+x.holiday+' празника</small></div></article>').join('')+'</div>':empty('Няма подходящ вариант в този месец.'))+'<p>Официални празници: '+esc(t.holidays.join(', ')||'няма')+'</p><h4>Holiday Bridge</h4>'+(t.holidayBridges?.length?t.holidayBridges.slice(0,4).map(x=>'<div class="o18-line"><span>'+esc(x.start)+' → '+esc(x.end)+'</span><strong>'+x.length+' дни · '+x.leave+' отпуск</strong></div>').join(''):empty('Няма подходящ мост с празник.')))+
   panel('Life Balance Forecast',t.forecast.map(x=>'<div class="o18-forecast"><strong>'+esc(x.month)+'</strong><progress max="'+x.total+'" value="'+x.work+'"></progress><small>'+hours(x.work)+' работа · '+hours(x.free)+' извън смени · '+x.count+' записани смени'+(!x.count?' (липсва график)':'')+'</small></div>').join(''));
 }
 function entries(a,k){return a.map((x,i)=>'<div class="o18-line"><span>'+esc(x.title)+' · '+hours(x.hours)+'</span>'+btn('Премахни','removeEntry','data-id="'+k+'" data-index="'+i+'"')+'</div>').join('')}
 function pay(){
  const p=data.pay,scanner=data.scanner;
  return grid(metric('Очаквано',money(p.expected),'лична прогноза'),metric('Получено',money(p.actual),'въведена сума / история'),metric('Разлика',money(p.difference),'получено минус очаквано'),metric('Потенциален недостиг',p.difference===null?'—':money(Math.max(0,-p.difference)),'ориентировъчен за целия месец'),metric('Възможни липсващи часове',hours(p.missingHours),'приключили отчетни − платени'))+
   panel('Salary Reconciliation & Bonus Tracker',form('payment',lab('Реално платени часове',input('o18PaidHours','number',p.paid_hours??'','min="0" max="744" step=".01"'))+lab('Реално платена сума (€)',input('o18PaidAmount','number',p.paid_amount??'','min="0" max="1000000" step=".01"'))+lab('Бонуси (€)',input('o18Bonus','number',p.bonus,'min="0" max="1000000" step=".01" required'))+lab('Удръжки (€)',input('o18Deduct','number',p.deduction,'min="0" max="1000000" step=".01" required'))+lab('Бележка',input('o18PayNotes','text',p.notes,'maxlength="500"')),'Запази проверката')+empty('Сравнявай еднаква база (бруто/нето). Разлика не доказва неплатена заплата. Отчетени приключили: '+hours(p.finished))+btn('Salary Evidence Pack · PDF / печат','print'))+
   panel('Custom Pay Rules & Pay Rule History',empty('Новите правила са с начална дата. При изчисляване на OMEGA се избира най-новата ставка, валидна за датата на смяната; по-старите записи остават непроменени.')+form('payRule',lab('В сила от',input('o18RuleFrom','date',month+'-01','required'))+lab('Ставка €/час',input('o18RuleRate','number',data.config.base?.hourly_rate||0,'min="0" max="10000" step=".01" required'))+lab('Отчетни нощни часове',input('o18NightCredit','number',data.config.base?.night_credit??13.5,'min="0" max="24" step=".01" required'))+lab('Отделна нощна ставка €/ч (по избор)',input('o18NightRate','number','','min="0" max="10000" step=".01"'))+lab('Празнично заплащане',select('o18HolidayMode',[['multiplier','Множител'],['add_hour','Добавка €/ч']]))+lab('Стойност за празник',input('o18HolidayValue','number',data.config.base?.holiday_value??2,'min="0" max="10000" step=".01" required')),'Запази нова ставка')+'<p>Базова ставка при първо отваряне: '+money(data.config.base?.hourly_rate||0)+'/ч.</p>'+p.rates.map(r=>'<div class="o18-line"><span>'+esc(r.effective_from)+'</span><strong>'+money(r.hourly_cents/100)+'/ч · '+hours(r.night_credit_centi/100)+(r.night_rate!==null?' · нощна '+money(r.night_rate)+'/ч':'')+(r.holiday_mode?' · празник '+(r.holiday_mode==='multiplier'?'×':'€ +')+r.holiday_value:'')+'</strong></div>').join(''))+
   panel('Payslip Scanner',empty('OCR на изображение; снимката се обработва на сървъра и не се съхранява. Винаги проверявай разпознатите данни. Не променя отчетите автоматично.')+'<div class="o18-actions">'+btn(data.config.scanner?'Изключи лично':'Включи лично','toggleScanner')+(data.admin?btn(data.scannerGlobal?'Изключи глобално (Admin)':'Включи глобално (Admin)','globalScanner'):'')+'</div><p class="o18-muted">'+(scanner?'Активен':'Изключен')+'</p>'+(scanner?'<div class="o18-form">'+lab('Снимка на фиша','<input id="o18File" type="file" accept="image/*">')+btn('Разчети снимката','scan')+lab('Разпознат текст / постави ръчно','<textarea id="o18OCRText" rows="7"></textarea>')+btn('Намери възможни суми и часове','extract')+'<div id="o18Extract"></div></div>':''))+
   panel('Разбивка на смените',data.shifts.map(s=>'<div class="o18-line"><span>'+dt(s.starts_at)+' · '+hours(s.hours)+'</span><strong>'+money(s.pay)+'</strong></div>').join('')||empty('Няма записани смени.'));
 }
 function scenario(){
  const p=data.pay,t=data.time;
  return panel('Scenario Engine · симулация',empty('Не променя реалния график. Избери часове, допълнителни смени, отпуск и ставка. Резултатът е ориентировъчен; не включва автоматично данъци и празници.')+'<div class="o18-scenario o18-form">'+lab('Начални отчетни часове',input('o18SimBase','number',p.hours,'min="0" max="744" step=".01"'))+lab('Допълнителни смени',input('o18SimCount','number',0,'min="0" max="31" step="1"'))+lab('Продължителност на допълнителна смяна',select('o18SimDuration',[[8,'8 часа'],[10,'10 часа'],[12,'12 часа']]))+lab('Дни отпуск вместо 12-часови смени',input('o18SimLeave','number',0,'min="0" max="31" step="1"'))+lab('Заплатени часове за ден отпуск',input('o18SimLeaveCredit','number',8,'min="0" max="24" step=".01"'))+lab('Ставка €/час',input('o18SimRate','number',data.config.base?.hourly_rate||0,'min="0" max="10000" step=".01"'))+'</div><div id="o18Simulation"></div>');
 }
 function simulate(){
  const base=Math.max(0,n('o18SimBase')),count=Math.max(0,Math.min(31,n('o18SimCount'))),duration=n('o18SimDuration'),leave=Math.max(0,Math.min(31,n('o18SimLeave'))),rate=Math.max(0,n('o18SimRate')),credit=Math.max(0,n('o18SimLeaveCredit'));
  const worked=Math.max(0,base+count*duration-leave*12),paid=worked+leave*credit;
  $('o18Simulation').innerHTML=grid(metric('Прогнозни отчетни часове',hours(paid)),metric('Прогнозен доход',money(paid*rate)),metric('Разлика спрямо начално',money((paid-base)*rate)),metric('Промяна в работно време',hours(count*duration-leave*12)))+empty('Симулацията не проверява конкретни дати. Преди промяна на графика използвай Schedule Conflict Detector.');
 }
 function automation(){
  return panel('Automation Studio',empty('Правилата се изпълняват от сървъра при начало/край на смяна. Условията се проверяват при изпълнение. Верига до 5 безопасни действия; без промяна на график и заплати.')+form('automation',lab('Име на правило',input('o18AutoName','text','','required maxlength="100"'))+lab('КОГАТО',select('o18Trigger',[['start','Начало на смяна'],['end','Край на смяна']]))+lab('ПРИ УСЛОВИЕ',select('o18Condition',[['always','Винаги'],['day','Дневна смяна'],['night','Нощна смяна'],['next_free','Следващият календарен ден след края е свободен']]))+'<div id="o18Actions"></div>'+btn('+ Добави действие','addAction'),'Създай правило'))+
   panel('Активни правила',data.rules.map(r=>'<article class="o18-rule"><div><strong>'+esc(r.name)+'</strong><p>'+esc(r.trigger==='start'?'Начало':'Край')+' · '+esc(({always:'Винаги',day:'Дневна',night:'Нощна',next_free:'Следващ ден свободен'})[r.condition])+'</p><ol>'+r.actions.map(a=>'<li>'+esc(kindNames[a.kind])+' — '+esc(a.title)+'</li>').join('')+'</ol></div><div class="o18-actions">'+btn(r.enabled?'Пауза':'Активирай','toggleRule','data-id="'+r.id+'" data-enabled="'+(!r.enabled)+'"')+btn('Изтрий','deleteRule','data-id="'+r.id+'"')+'</div></article>').join('')||empty('Няма правила.'))+
   panel('Automation History',data.runs.map(r=>'<div class="o18-line"><span>'+esc(JSON.parse(r.data).name)+' · '+new Date(r.created_at).toLocaleString('bg-BG')+'</span><b>'+esc(r.result)+'</b></div>').join('')||empty('Няма изпълнения.'))+panel('Automation Conflict Guard',empty('Идентични правила се отхвърлят. Всяко правило се изпълнява само веднъж за съответното събитие на смяната. Действията не могат да задействат други правила.'));
 }
 function renderActions(){
  const box=$('o18Actions');if(!box)return;
  if(!ruleActions.length)ruleActions=[{kind:'task',title:''}];
  box.innerHTML=ruleActions.map((a,i)=>'<div class="o18-action-editor">'+lab('Действие '+(i+1),select('o18ActionKind'+i,[['task','Добави задача'],['draft','Създай чернова'],['checkpoint','Добави checkpoint']]))+lab('Текст',input('o18ActionTitle'+i,'text',a.title,'required maxlength="140"'))+btn('Премахни','removeAction','data-index="'+i+'"')+'</div>').join('');
  ruleActions.forEach((a,i)=>{$('o18ActionKind'+i).value=a.kind;$('o18ActionKind'+i).onchange=e=>a.kind=e.target.value;$('o18ActionTitle'+i).oninput=e=>a.title=e.target.value});
 }
 function security(){
  return panel('Biometric Unlock',empty('WebAuthn: потвърждение с платформен удостоверител (например пръстов отпечатък, лице или PIN на устройството). Паролата остава резервен начин за отключване. Изисква HTTPS или localhost.')+form('biometric',lab('Текуща парола',input('o18Password','password','','required autocomplete="current-password" maxlength="128"')),'Регистрирай това устройство')+data.credentials.map((c,i)=>'<div class="o18-line"><span>Устройство '+(i+1)+' · '+new Date(c.created_at).toLocaleDateString('bg-BG')+'</span>'+btn('Премахни','removeCredential','data-id="'+esc(c.id)+'"')+'</div>').join('')+btn('Заключи приложението','lock'));
 }
 const b64=a=>{let s='';for(const b of new Uint8Array(a))s+=String.fromCharCode(b);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
 const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 async function register(){
  if(!window.PublicKeyCredential||!navigator.credentials)throw Error('Този браузър не поддържа WebAuthn.');
  const p=await req('/biometric/register/options',{password:v('o18Password')});p.challenge=bytes(p.challenge);p.user.id=bytes(p.user.id);p.excludeCredentials.forEach(c=>c.id=bytes(c.id));
  const result=await navigator.credentials.create({publicKey:p}),r=result?.response;if(!r?.getPublicKey||!r.getAuthenticatorData)throw Error('Браузърът не поддържа регистрация на този удостоверител.');
  await req('/biometric/register',{id:b64(result.rawId),clientDataJSON:b64(r.clientDataJSON),authenticatorData:b64(r.getAuthenticatorData()),publicKey:b64(r.getPublicKey()),alg:r.getPublicKeyAlgorithm()});
 }
 async function unlock(){
  if(!window.PublicKeyCredential||!navigator.credentials)throw Error('WebAuthn не се поддържа.');
  const p=await req('/biometric/options',{});p.challenge=bytes(p.challenge);p.allowCredentials.forEach(c=>c.id=bytes(c.id));
  const result=await navigator.credentials.get({publicKey:p}),r=result.response;
  await req('/biometric/unlock',{id:b64(result.rawId),clientDataJSON:b64(r.clientDataJSON),authenticatorData:b64(r.authenticatorData),signature:b64(r.signature)});location.reload();
 }
 async function scan(){
  const file=$('o18File').files[0];if(!file)throw Error('Избери снимка.');if(file.size>20*1024*1024)throw Error('Максимум 20 MB.');
  const bmp=await createImageBitmap(file),canvas=document.createElement('canvas'),scale=Math.min(1,1800/Math.max(bmp.width,bmp.height));canvas.width=Math.max(1,Math.round(bmp.width*scale));canvas.height=Math.max(1,Math.round(bmp.height*scale));const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bmp,0,0,canvas.width,canvas.height);bmp.close();
  let q=.85,s=canvas.toDataURL('image/jpeg',q).split(',')[1];while(s.length>470000&&q>.25){q-=.1;s=canvas.toDataURL('image/jpeg',q).split(',')[1]}if(s.length>470000)throw Error('Снимката е прекалено голяма. Изрежи ненужните полета.');notice('Сканиране…');
  const r=await req('/scan',{image:s.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')});scannerText=r.text;$('o18OCRText').value=r.text;notice('Провери разпознатия текст преди попълване.');
 }
 function extract(){
  scannerText=v('o18OCRText');const matches=scannerText.split(/\r?\n/).filter(s=>/час|hour|нето|net|бруто|gross|бонус|bonus|удръж|deduct/i.test(s)).slice(0,30);
  function numberFrom(line){const m=line.match(/-?\d+(?:[ \u00a0]\d{3})*(?:[.,]\d{1,2})?/g);if(!m?.length)return null;return Number(m.at(-1).replace(/[ \u00a0]/g,'').replace(',','.'))}
  const keys=[['paidHours','Платени часове',/платен.*час|отчетен.*час|paid.*hour|total.*hour|worked.*hour/i],['paidAmount','Получена сума (нето)',/нето|net\s*(pay|amount|salary)|за получаване/i],['bonus','Бонус',/бонус|bonus/i],['deduct','Удръжки',/удръж|deduct/i]];
  const guesses=keys.map(([id,label,rx])=>{const line=matches.find(x=>rx.test(x));return {id,label,value:line?numberFrom(line):null,line}});
  $('o18Extract').innerHTML=empty('Потенциални редове от фиша. Провери стойностите и избери кои да попълниш. Нищо не се записва автоматично.')+
    guesses.filter(x=>x.value!==null&&Number.isFinite(x.value)&&x.value>=0).map(x=>'<div class="o18-line"><div><strong>'+esc(x.label)+' · '+esc(x.value)+'</strong><p class="o18-muted">'+esc(x.line)+'</p></div>'+btn('Попълни','fillExtract','data-id="'+x.id+'" data-value="'+x.value+'"')+'</div>').join('')+
    '<details><summary>Всички потенциални редове</summary>'+matches.map(s=>'<p>'+esc(s)+'</p>').join('')+'</details>';
  if(!matches.length)$('o18Extract').innerHTML+=empty('Не са намерени обозначени редове. Въведи данните ръчно.');
 }
 function print(){
  const win=window.open('','_blank');if(!win)throw Error('Разреши изскачащите прозорци за PDF.');const p=data.pay;
  win.document.write('<!doctype html><html lang="bg"><meta charset="UTF-8"><title>SHIFTOS Salary Evidence '+esc(month)+'</title><style>body{font:15px system-ui;margin:32px;color:#17233a}h1{font-size:26px}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #ccc;padding:8px;text-align:left}small{color:#555}</style><h1>SHIFTOS · Salary Evidence Pack</h1><p>Месец '+esc(month)+'</p><p>Отчетни часове: '+hours(p.hours)+' · приключили: '+hours(p.finished)+'</p><p>Очаквано: '+money(p.expected)+' · реално получено: '+money(p.actual)+' · разлика: '+money(p.difference)+'</p><p>Платени часове: '+hours(p.paid_hours)+' · потенциална разлика: '+hours(p.missingHours)+'</p><p>Бонуси: '+money(p.bonus)+' · удръжки: '+money(p.deduction)+'</p><table><thead><tr><th>Начало</th><th>Край</th><th>Отчетни ч.</th><th>Прогноза</th></tr></thead><tbody>'+data.shifts.map(s=>'<tr><td>'+dt(s.starts_at)+'</td><td>'+dt(s.ends_at)+'</td><td>'+hours(s.hours)+'</td><td>'+money(s.pay)+'</td></tr>').join('')+'</tbody></table><p>'+esc(p.notes)+'</p><small>Личен ориентировъчен отчет. Не е официален фиш. Сравнявай еднаква база на заплащане.</small></html>');win.document.close();win.focus();win.print();
 }
 async function submit(id){
  const c=data.current;
  switch(id){
   case 'changeEnd': if(!c||!confirm('Да запиша новия край на текущата смяна?'))return false;await req('/shifts/'+c.id,{starts_at:c.starts_at,ends_at:v('o18End'),kind:c.kind,note:c.note},'PUT','/api');break;
   case 'record':await req('/records',{shiftId:v('o18Shift')?n('o18Shift'):null,kind:v('o18Kind'),title:v('o18Title'),value:v('o18Kind')==='workload'?n('o18Level'):0});break;
   case 'timePrefs':await req('/prefs',{norm:n('o18Norm'),hourCost:n('o18HourCost'),leaveDays:n('o18Leave')},'PUT');break;
   case 'bank':case 'budget':{const k=id;await req('/prefs',{month,[k]:[...data.config[k],{title:v(k==='bank'?'o18BankTitle':'o18BudgetTitle'),hours:n(k==='bank'?'o18BankHours':'o18BudgetHours')}]},'PUT');break}
   case 'payment':await req('/pay/'+month,{paid_hours:nullable('o18PaidHours'),paid_amount:nullable('o18PaidAmount'),bonus:n('o18Bonus'),deduction:n('o18Deduct'),notes:v('o18PayNotes')},'PUT');break;
   case 'payRule':await req('/pay-rules',{effectiveFrom:v('o18RuleFrom'),hourlyRate:n('o18RuleRate'),nightCredit:n('o18NightCredit'),nightRate:nullable('o18NightRate'),holidayMode:v('o18HolidayMode'),holidayValue:n('o18HolidayValue')});break;
   case 'automation':await req('/rules',{name:v('o18AutoName'),trigger:v('o18Trigger'),condition:v('o18Condition'),actions:ruleActions});ruleActions=[];break;
   case 'biometric':await register();break;
   default:return false;
  }return true
 }
 async function action(a,b){
  switch(a){
   case 'tab':section=b.dataset.id;render();return false;
   case 'today':month=monthNow();break;
   case 'refresh':break;
   case 'goSchedule':window.SHIFTOS?.navigate?.('schedule');return false;
   case 'adjustEnd':{const d=new Date(v('o18End'));if(!Number.isFinite(+d))throw Error('Избери валиден край.');d.setMinutes(d.getMinutes()+Number(b.dataset.min));$('o18End').value=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');return false}
   case 'done':await req('/records/'+b.dataset.id,{done:b.dataset.done==='true'},'PATCH');break;
   case 'deleteRecord':if(!await (window.confirm74||confirm)('Да изтрия записа?'))return false;await req('/records/'+b.dataset.id,{},'DELETE');break;
   case 'checkpoints':if(!data.current)return false;for(const x of [25,50,75,100]){const title=x+'% от смяната · '+new Date(Date.parse(data.current.starts_at)+(Date.parse(data.current.ends_at)-Date.parse(data.current.starts_at))*x/100).toLocaleTimeString('bg-BG',{hour:'2-digit',minute:'2-digit'});if(!data.records.some(r=>r.shift_id===data.current.id&&r.title===title))await req('/records',{shiftId:data.current.id,kind:'checkpoint',title,value:x})}break;
   case 'prepNext':if(!data.next)return false;for(const title of ['Преглед на графика','Подготви работните принадлежности','Провери предстоящите задачи'])if(!data.records.some(r=>r.shift_id===data.next.id&&r.title===title))await req('/records',{shiftId:data.next.id,kind:'prep',title});break;
   case 'removeEntry':{const k=b.dataset.id,ix=Number(b.dataset.index);await req('/prefs',{month,[k]:data.config[k].filter((_,i)=>i!==ix)},'PUT');break}
   case 'toggleScanner':await req('/prefs',{scanner:!data.config.scanner},'PUT');if(data.config.scanner)scannerText='';break;
   case 'globalScanner':await req('/scanner',{enabled:!data.scannerGlobal},'PUT');if(data.scannerGlobal)scannerText='';break;
   case 'scan':await scan();return false;
   case 'extract':extract();return false;
   case 'fillExtract':{const k={paidHours:'o18PaidHours',paidAmount:'o18PaidAmount',bonus:'o18Bonus',deduct:'o18Deduct'}[b.dataset.id];if(k&&$(k)){$(k).value=b.dataset.value;notice('Полето е попълнено, провери го и натисни Запази проверката.')}return false;}
   case 'print':print();return false;
   case 'addAction':if(ruleActions.length<5){ruleActions.push({kind:'task',title:''});renderActions()}return false;
   case 'removeAction':if(ruleActions.length>1){ruleActions.splice(Number(b.dataset.index),1);renderActions()}return false;
   case 'toggleRule':await req('/rules/'+b.dataset.id,{enabled:b.dataset.enabled==='true'},'PATCH');break;
   case 'deleteRule':if(!await (window.confirm74||confirm)('Да изтрия правилото и историята му?'))return false;await req('/rules/'+b.dataset.id,{},'DELETE');break;
   case 'removeCredential':if(!await (window.confirm74||confirm)('Да премахна този ключ?'))return false;await req('/biometric/'+encodeURIComponent(b.dataset.id),{},'DELETE');break;
   case 'lock':await req('/v4/lock',{},'POST','/api');location.reload();return false;
   default:return false;
  }return true
 }
 document.addEventListener('click',async e=>{const b=e.target.closest('[data-o18]');if(!b||!host?.contains(b))return;e.preventDefault();e.stopPropagation();if(b.disabled)return;b.disabled=true;try{if(await action(b.dataset.o18,b)){await refresh();notice('Готово.')}}catch(err){notice(err.message,true)}finally{b.disabled=false}});
 document.addEventListener('submit',async e=>{const f=e.target.closest('[data-o18-form]');if(!f||!host?.contains(f))return;e.preventDefault();e.stopPropagation();const b=f.querySelector('[type=submit]');if(b.disabled)return;b.disabled=true;try{if(await submit(f.dataset.o18Form)){await refresh();notice('Записано.')}}catch(err){notice(err.message,true)}finally{b.disabled=false}});
 document.addEventListener('DOMContentLoaded',()=>{const f=$('unlockForm');if(f&&window.PublicKeyCredential){const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent='Отключи с устройство / биометрия';b.onclick=async()=>{b.disabled=true;try{await unlock()}catch(e){let out=$('o18UnlockError');if(!out){out=document.createElement('p');out.id='o18UnlockError';out.setAttribute('role','alert');f.append(out)}out.textContent=e.message}finally{b.disabled=false}};f.append(b)}});
 setInterval(()=>{const mission=$('o18MissionTicks'),target=data?.current?.ends_at||data?.next?.starts_at;if(mission&&target&&!host?.hidden){const r=Math.max(0,Date.parse(target)-Date.now());mission.textContent=(data.current?'До края: ':'До следващата смяна: ')+Math.floor(r/3600000)+' ч. '+String(Math.floor(r/60000)%60).padStart(2,'0')+' мин.'}const e=$('o18LiveTicks'),bar=$('o18LiveProgress'),c=data?.current;if(!e||!c||!host?.isConnected||host.hidden)return;const now=Date.now(),end=Date.parse(c.ends_at),start=Date.parse(c.starts_at),remaining=Math.max(0,end-now),pct=Math.min(100,Math.max(0,(now-start)/(end-start)*100));e.textContent=pct.toFixed(1)+'% · оставащи '+Math.floor(remaining/3600000)+' ч. '+String(Math.floor(remaining/60000)%60).padStart(2,'0')+' мин.';if(bar)bar.value=pct},1000);
 window.OMEGA18={open};
})();
