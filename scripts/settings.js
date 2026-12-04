const $ = id => document.getElementById(id);
const form = $('preferences');
const key = 'cosmic-security-preferences';
const defaults = Object.fromEntries([...form.querySelectorAll('input')].map(i=>[i.name,i.checked]));
function restore(){let values=defaults;try{values={...defaults,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{};for(const i of form.querySelectorAll('input'))i.checked=!!values[i.name];}
restore();
form.addEventListener('submit',e=>{e.preventDefault();localStorage.setItem(key,JSON.stringify(Object.fromEntries([...form.querySelectorAll('input')].map(i=>[i.name,i.checked]))));$('saved').textContent='Demo preferences saved.';});
$('cancel').onclick=()=>{restore();$('saved').textContent='Unsaved changes discarded.';};
for(const [id,message] of [['block','Demo device blocked and session revoked.'],['verify','Demo identity review marked complete.']]){$(id).onclick=()=>{$('loginResult').textContent=message;$('securityStatus').textContent='Demo alert reviewed';$('block').disabled=$('verify').disabled=true;};}
for(const button of document.querySelectorAll('[data-tab]'))button.onclick=()=>{if(button.hidden||button.disabled||(window.cosmicSession.locked()&&button.dataset.tab!=='Account Login'))return;for(const b of document.querySelectorAll('[data-tab]'))b.setAttribute('aria-pressed',String(b===button));const security=button.dataset.tab==='Security', db=button.dataset.tab==='Database MGMT';const account=button.dataset.tab==='Account Login';const two=button.dataset.tab==='2FA & Access';$('twoFactorPanel').hidden=!two;$('accountPanel').hidden=!account;$('securityHero').hidden=!security;$('securityPanel').hidden=!security;$('dbPanel').hidden=!db;$('dbWebHistory').hidden=!db;for(const history of document.querySelectorAll('[data-history-tab]'))history.hidden=history.dataset.historyTab!==button.dataset.tab;document.querySelector('.settings-layout').classList.toggle('db-active',db);const privacy=button.dataset.tab==='Data Privacy';$('privacyPanel').hidden=!privacy;const alerts=button.dataset.tab==='Alerts Settings';$('alertsPanel').hidden=!alerts;$('placeholder').hidden=security||db||account||two||privacy||alerts;$('placeholderTitle').textContent=button.dataset.tab;document.querySelector('.auth-content').scrollTop=0;};

window.addEventListener('DOMContentLoaded', () => {
 const raw = new URLSearchParams(location.search).get('tab');
 const requested = ({'Login':'Account Login','Accounts MGMT':'Database MGMT','Authentication':'2FA & Access'})[raw] || raw;
 const tab = [...document.querySelectorAll('[data-tab]')].find(b => b.dataset.tab === requested && !b.hidden);
 if (tab) { tab.click(); tab.scrollIntoView({block:'nearest',inline:'nearest'}); }
});
