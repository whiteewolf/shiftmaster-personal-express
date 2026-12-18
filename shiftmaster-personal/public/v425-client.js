// Calendar leave/personal estimates. Never mixed into hours worked.
let v425Data={settings:{vacation_daily_cents:0,sick_employer_daily_cents:0,sick_noi_daily_cents:0,annual_leave_days:20},absences:[]};
async function v425Load(){v425Data=await api('/v425/leave');for(const [id,key] of [['v425Vacation','vacation_daily_cents'],['v425Employer','sick_employer_daily_cents'],['v425Noi','sick_noi_daily_cents']])$(id).value=(v425Data.settings[key]/100).toFixed(2);$('v425Annual').value=v425Data.settings.annual_leave_days;}
function v425Working(d){const w=new Date(d+'T12:00:00').getDay();return w>=1&&w<=5;}
function v425Result(month){
 const entries=v425Data.absences.filter(x=>x.kind!=='rest').sort((a,b)=>a.date.localeCompare(b.date));
 const vacation=entries.filter(a=>a.kind==='vacation'&&v425Working(a.date));
 const sick=entries.filter(a=>a.kind==='sick'&&v425Working(a.date));
 // Each uninterrupted calendar-date episode starts employer-paid 2 days anew. Missing weekends do not split an episode.
 let employer=0,noi=0,daysInEpisode=0,prev=null;
 for(const row of sick){const date=new Date(row.date+'T12:00:00Z');if(prev){const diff=Math.round((date-prev)/86400000);if(diff>3||diff===3&&prev.getUTCDay()!==5||diff===2&&prev.getUTCDay()!==5)daysInEpisode=0;}daysInEpisode++;if(row.date.startsWith(month)){if(daysInEpisode<=2)employer++;else noi++;}prev=date;}
 const vacMonth=vacation.filter(x=>x.date.startsWith(month));const y=Number(month.slice(0,4));const yvac=vacation.filter(x=>x.date.startsWith(String(y))).length;const s=v425Data.settings;
 return {vacDays:vacMonth.length,vacHours:vacMonth.length*8,employer,noi,sickDays:employer+noi,vacCents:vacMonth.length*s.vacation_daily_cents,sickCents:Math.round(employer*s.sick_employer_daily_cents*.7+noi*s.sick_noi_daily_cents*.8),remaining:s.annual_leave_days-yvac};
}
function v425Render(){const month=`${view.getFullYear()}-${String(view.getMonth()+1).padStart(2,'0')}`;const r=v425Result(month);if(typeof finCards==='function')finCards('v425LeaveSummary', [['Отпуск · отчетени дни',r.vacDays+' дни'],['Отпуск · отчетени часове (неотработени)',r.vacHours+' ч.'],['Отпуск · прогнозна сума',smMoney(r.vacCents/100)],['Болничен · първи 2 дни от епизод',r.employer+' дни'],['Болничен · останали условни дни',r.noi+' дни'],['Болничен · ориентировъчно',smMoney(r.sickCents/100)],['Оставащ отпуск за '+month.slice(0,4),r.remaining+' дни']]);$('v425LeaveHint').textContent='Отпуск + болничен (ориентировъчно): '+smMoney((r.vacCents+r.sickCents)/100)+'. Не е включено автоматично в отработените часове или заплата от смени.';}
$('v425LeaveForm').onsubmit=e=>{e.preventDefault();safe(async()=>{const cents=id=>Math.round(Number($(id).value)*100),annual=Number($('v425Annual').value);await api('/v425/leave/settings',{method:'PUT',body:JSON.stringify({vacation_daily_cents:cents('v425Vacation'),sick_employer_daily_cents:cents('v425Employer'),sick_noi_daily_cents:cents('v425Noi'),annual_leave_days:annual})});await v425Load();v425Render();notify('Настройките за отпуск и болничен са запазени.')})};
