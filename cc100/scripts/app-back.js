(()=>{
 const pages=new Set(["annual-spending.html", "audit.html", "authorizations.html", "bill-reminders.html", "bills.html", "budget.html", "card-lock.html", "credit.html", "debt-risk.html", "expenses.html", "goals.html", "income.html", "index.html", "insights.html", "investment-ai.html", "investments.html", "link-investments.html", "link-share.html", "notifications.html", "overview.html", "price-api.html", "price-finder.html", "receipts.html", "savings.html", "settings.html", "shopping.html", "spending-limit.html", "support.html", "transfer.html", "vpn.html"]);
 const base=new URL('./',location.href);
 function appPage(value){try{const u=new URL(value);return u.origin===base.origin&&u.pathname.startsWith(base.pathname)&&pages.has(u.pathname.slice(base.pathname.length)||'index.html')?u:null;}catch{return null;}}
 const current=appPage(location.href);
 const ref=appPage(document.referrer);
 const state=history.state||{};
 // Preserve the predecessor on reload and browser back/forward restoration.
 if(!state.ccBack){const previous=ref&&current&&ref.pathname!==current.pathname?ref.href:null;history.replaceState({...state,ccBack:{previous}},'');}
 const back=document.querySelector('.cc-app-back');
 if(!back)return;
 back.addEventListener('click',event=>{
  event.preventDefault();
  if(window.cosmicSession?.locked())return;
  const previous=appPage(history.state?.ccBack?.previous||'');
  if(previous&&history.length>1){history.back();}else{location.assign(new URL('index.html',base).href);}
 });
})();
