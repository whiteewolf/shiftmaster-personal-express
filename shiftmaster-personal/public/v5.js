'use strict';
// v5 presentation only: achievements keep existing server-managed permissions.
(function(){
 const el=id=>document.getElementById(id);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tiers=[{min:0,name:'ROOKIE',icon:'◈'},{min:400,name:'EXPLORER',icon:'✧'},{min:1250,name:'OPERATOR',icon:'◆'},{min:3000,name:'ELITE',icon:'✦'},{min:6000,name:'VANGUARD',icon:'✺'},{min:11000,name:'LEGEND',icon:'♛'},{min:22000,name:'MYTHIC',icon:'❖'}];
 const fmt=n=>new Intl.NumberFormat('bg-BG',{maximumFractionDigits:0}).format(n);
 function rankFor(xp){let i=0;for(let j=0;j<tiers.length;j++)if(xp>=tiers[j].min)i=j;return {rank:tiers[i],next:tiers[i+1]||null,index:i};}
 function rarity(a){if(a.category==='Специални'||a.manual)return 'mythic';const n=Number(a.level)||1;return n>=9?'mythic':n>=7?'legendary':n>=5?'epic':n>=3?'rare':'common';}
 const rarityNames={common:'COMMON',rare:'RARE',epic:'EPIC',legendary:'LEGENDARY',mythic:'MYTHIC'};
 function enhanceBadges(visible,earned,all){const root=el('v41Achievements');if(!root)return;
  root.querySelectorAll('.achievement').forEach((node,i)=>{const a=visible[i];if(!a)return;let r=rarity(a);node.classList.add('v5-rarity-'+r);node.style.setProperty('--v5-badge-rarity',({common:'#8eb7ce',rare:'#51b5ff',epic:'#af80fa',legendary:'#f0b65c',mythic:'#fb6eaf'})[r]);const label=document.createElement('span');label.className='v5-rarity-label';label.textContent=rarityNames[r];node.prepend(label)});
  const earnedAll=all.filter(earned);const xp=earnedAll.reduce((sum,a)=>sum+(a.category==='Специални'?75:10+Math.min(Number(a.level)||1,10)*8),0);
  const {rank,next,index}=rankFor(xp),min=rank.min,max=next?.min??xp,percent=next?Math.round((xp-min)/(max-min)*100):100;
  const rankRoot=el('v5RankWidget');if(rankRoot){rankRoot.innerHTML='<div class="v5-rank-symbol" aria-hidden="true">'+esc(rank.icon)+'</div><div class="v5-rank-details"><span class="v5-overline">SHIFTMASTER IDENTITY LEVEL</span><strong>'+esc(rank.name)+'</strong><span>LEVEL '+(index+1)+' · '+fmt(xp)+' XP · '+fmt(earnedAll.length)+' значки</span><div class="v5-progress"><i style="width:'+percent+'%"></i></div><small>'+(next?'Остават '+fmt(next.min-xp)+' XP до '+esc(next.name):'Максимален ранг')+'</small></div>';}
  const profile=el('v5IdentityRank');if(profile)profile.innerHTML='<div class="v5-identity-level"><span class="v5-rank-glyph">'+esc(rank.icon)+'</span><div><span class="v5-overline">WORK IDENTITY</span><h3>'+esc(rank.name)+'</h3><span>Ниво '+(index+1)+' · '+fmt(xp)+' XP · '+earnedAll.length+' отключени значки</span></div></div><div class="v5-progress"><i style="width:'+percent+'%"></i></div><p class="muted">XP се изчислява от видимите ти отключени постижения. Не променя права, заплата или график.</p>';
  const trophy=el('smProfileTrophyGrid');if(trophy){let nodes=trophy.querySelectorAll('.sm-profile-trophy');nodes.forEach((node,i)=>{const a=earnedAll[i];if(!a)return;node.classList.add('v5-trophy-'+rarity(a));node.title=(a.title||a.name||'Значка')+' · '+rarityNames[rarity(a)];node.dataset.tooltip=node.title;});}
 }
 window.v5BadgeUpdate=enhanceBadges;
 function yearly(year){const rows=(window.shifts||shifts||[]).filter(s=>String(s.starts_at||'').startsWith(year+'-'));
  const completed=rows.filter(s=>{const t=+parseLocal(s.ends_at);return Number.isFinite(t)&&t<=Date.now();});
  const byMonth=Array.from({length:12},(_,i)=>({month:i,label:new Date(year,i,1).toLocaleDateString('bg-BG',{month:'short'}),shifts:0,hours:0,night:0}));
  let hours=0,night=0,day=0;for(const s of completed){let m=Number(s.starts_at.slice(5,7))-1;if(m<0||m>11)continue;const h=Math.max(0,(parseLocal(s.ends_at)-parseLocal(s.starts_at))/3600000)||0;hours+=h;byMonth[m].hours+=h;byMonth[m].shifts++;if(s.kind==='night'){night++;byMonth[m].night++}else if(s.kind==='day')day++;}
  const completedMonths=byMonth.filter(m=>m.shifts);const best=completedMonths.reduce((a,b)=>!a||b.hours>a.hours?b:a,null);
  const longest=(()=>{let max=0,st=0,last=null;for(const date of [...new Set(completed.map(s=>s.starts_at.slice(0,10)))].sort()){const d=new Date(date+'T12:00:00');st=last&&Math.round((d-last)/86400000)===1?st+1:1;max=Math.max(max,st);last=d}return max})();
  return {completed,byMonth,best,hours,night,day,longest,year};
 }
 function recap(){const root=el('v5Recap');if(!root)return;let year=Number(el('v5RecapYear')?.value)||new Date().getFullYear();const d=yearly(year);const max=Math.max(1,...d.byMonth.map(m=>m.hours));
  const x=[['ПРИКЛЮЧИЛИ СМЕНИ',d.completed.length,'◈'],['ОТЧЕТНИ ЧАСОВЕ',d.hours.toFixed(1)+' ч','◷'],['НОЩНИ СМЕНИ',d.night,'☾'],['ДНЕВНИ СМЕНИ',d.day,'☀'],['НАЙ-ДЪЛГА СЕРИЯ',d.longest+' дни','✧'],['НАЙ-НАТОВАРЕН МЕСЕЦ',d.best?d.best.label:'—','✺']];
  root.innerHTML='<div class="v5-recap-hero"><span class="v5-overline">SHIFTMASTER / ANNUAL TRANSMISSION</span><strong>'+year+' · YEAR IN REVIEW</strong><p>Твоята работна година, показана през реално въведените приключили смени.</p></div><div class="v5-recap-stats">'+x.map(([l,v,i])=>'<div class="v5-recap-stat"><span class="v5-recap-glyph">'+i+'</span><small>'+l+'</small><strong>'+esc(v)+'</strong></div>').join('')+'</div><div class="v5-recap-chart" role="img" aria-label="Отчетни часове по месеци">'+d.byMonth.map(m=>'<div class="v5-recap-bar"><div class="v5-bar-track"><i style="height:'+(m.hours/max*100).toFixed(2)+'%"></i></div><span>'+esc(m.label)+'</span><small>'+fmt(m.hours)+'</small></div>').join('')+'</div><p class="muted">Показани са реално въведени и приключили смени. Липсващи месеци не се попълват с предположения. Отпускът и болничният не са отработени часове.</p>';
 }
 window.v5PageChanged=function(id){document.body.dataset.v5Page=id;const titles={app:'Command Center',profilePage:'Identity Hub',financePage:'Finance Lab',adminPage:'Admin Nexus',insightsPage:'Insights & Vault',livePage:'Live Operations',updatesPage:'Update Center'};const headline=document.querySelector('.shell>header h1');if(headline)headline.innerHTML=esc(titles[id]||'Command Center')+'<span class="v5-header-dot">.</span>';if(id==='insightsPage')recap();if(id==='profilePage')document.querySelector('.sm-profile-trophies')?.classList.add('v5-vault');if(id==='app')updateHero();};
 function updateHero(){const label=el('v5HeroClock');if(label){const t=el('smCountdown')?.textContent?.trim();label.textContent=t&&t!=='—'?t:'Твоят ден, твоят ритъм';} }
 window.v5Init=function(){const y=el('v5RecapYear');if(y){y.value=new Date().getFullYear();y.addEventListener('change',recap)};
  const btn=el('v5JumpVault');if(btn)btn.onclick=()=>{el('navInsights')?.click();setTimeout(()=>el('v41Achievements')?.scrollIntoView({behavior:'smooth',block:'start'}),90)};
  const next=el('v5GoProfile');if(next)next.onclick=()=>el('navProfile')?.click();
  document.querySelectorAll('header .header-actions button').forEach((button)=>{button.addEventListener('click',()=>{document.querySelectorAll('header .header-actions button').forEach(b=>b.classList.remove('v5-nav-active'));button.classList.add('v5-nav-active')})});
  const observer=new MutationObserver(updateHero);const clock=el('smCountdown');if(clock)observer.observe(clock,{childList:true,characterData:true,subtree:true});updateHero();
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',window.v5Init);else window.v5Init();
})();
