'use strict';
// v4.2.3 - Achievement Manager. All administrative changes go through authenticated server endpoints.
window.smAchievements={policies:{},special:[]};
let smAchAdmin=null,smAchLoading=null;
async function smAchievementLoad(){
 if(smAchLoading)return smAchLoading;
 smAchLoading=api('/achievements').then(data=>{window.smAchievements=data;v41AchievementRender();return data}).finally(()=>{smAchLoading=null});
 return smAchLoading;
}
const smAchEl=id=>document.getElementById(id);
function smAchSelected(){return smAchAdmin?.catalog.find(a=>a.id===smAchEl('achAdminSelect').value)}
function smAchFill(){
 const a=smAchSelected();if(!a)return;
 const p=a.policy;
 for(const [key,id] of [['hidden','achAdminHidden'],['locked','achAdminLocked'],['secret','achAdminSecret'],['admin_only','achAdminOnly']])smAchEl(id).checked=!!p[key];
 smAchEl('achAdminFrom').value=p.start_date||'';smAchEl('achAdminUntil').value=p.end_date||'';
 for(const o of smAchEl('achAdminAccess').options)o.selected=p.access.includes(Number(o.value));
 const uid=Number(smAchEl('achAdminUser').value),granted=p.grants.includes(uid);
 smAchEl('achAdminGrant').disabled=granted;smAchEl('achAdminRevoke').disabled=!granted;
 smAchEl('achAdminInfo').textContent=(a.automatic?'Автоматично постижение':'Само ръчно присъждане')+' · '+a.category+' · '+p.grants.length+' ръчно присъждания'+(granted?' · Избраният потребител има наградата':'');
}
function smAchOptions(){
 const term=smAchEl('achAdminSearch').value.toLocaleLowerCase('bg-BG'),select=smAchEl('achAdminSelect'),old=select.value;
 select.replaceChildren();
 for(const a of smAchAdmin.catalog){if(term&&!(`${a.name} ${a.category} ${a.id}`).toLocaleLowerCase('bg-BG').includes(term))continue;const o=document.createElement('option');o.value=a.id;o.textContent=a.emoji+' '+a.name+' · '+a.category;select.append(o)}
 if([...select.options].some(o=>o.value===old))select.value=old;
 smAchFill();
}
async function smAchievementAdminLoad(){
 smAchAdmin=await api('/admin/achievements');
 const users=smAchEl('achAdminUser'),access=smAchEl('achAdminAccess'),selected=users.value;
 users.replaceChildren();access.replaceChildren();
 for(const u of smAchAdmin.users){for(const select of [users,access]){const opt=document.createElement('option');opt.value=u.id;opt.textContent=(u.first_name||u.last_name?`${u.first_name||''} ${u.last_name||''} `:'')+'(@'+u.username+')';select.append(opt)}}
 if(selected&&[...users.options].some(o=>o.value===selected))users.value=selected;
 smAchOptions();
}
smAchEl('achAdminSearch').oninput=smAchOptions;
smAchEl('achAdminSelect').onchange=smAchFill;
smAchEl('achAdminUser').onchange=smAchFill;
smAchEl('achAdminSave').onclick=()=>safe(async()=>{
 const a=smAchSelected();if(!a)throw Error('Избери значка.');
 const body={hidden:smAchEl('achAdminHidden').checked,locked:smAchEl('achAdminLocked').checked,secret:smAchEl('achAdminSecret').checked,admin_only:smAchEl('achAdminOnly').checked,start_date:smAchEl('achAdminFrom').value,end_date:smAchEl('achAdminUntil').value,access:[...smAchEl('achAdminAccess').selectedOptions].map(x=>Number(x.value))};
 if(!confirm('Да запазя ли правилата за „'+a.name+'“?'))return;
 await api('/admin/achievements/'+encodeURIComponent(a.id),{method:'PUT',body:JSON.stringify(body)});
 await smAchievementAdminLoad();await smAchievementLoad();notify('Правилата за значката са запазени.');
});
async function smAchAward(enabled){
 const a=smAchSelected(),uid=Number(smAchEl('achAdminUser').value);if(!a||!uid)throw Error('Избери значка и потребител.');
 if(!confirm((enabled?'Да присъдя':'Да отнема ръчното присъждане на')+' „'+a.name+'“?'))return;
 await api('/admin/achievements/'+encodeURIComponent(a.id)+'/grants',{method:'POST',body:JSON.stringify({user_id:uid,enabled})});
 await smAchievementAdminLoad();await smAchievementLoad();notify(enabled?'Наградата е присъдена.':'Ръчното присъждане е отменено.');
}
smAchEl('achAdminGrant').onclick=()=>safe(()=>smAchAward(true));
smAchEl('achAdminRevoke').onclick=()=>safe(()=>smAchAward(false));
