function view(){const free=S.wallets.filter(w=>!w.save).reduce((s,w)=>s+bal(w),0),ns=nextSalary(),soon=S.payments.filter(p=>p.date<ns),f=free-total(soon);
return `<h1>Мои деньги</h1>${card(`Свободно до ${nice(ns)}<b>${fmt(f)}</b><div class="small">на руках ${fmt(free)} − платежи ${fmt(total(soon))}</div>${f<0?'<div class="small">⚠ Не хватает!</div>':''}`,null,'hero')}
<h2>Кошельки</h2><div class="grid">${S.wallets.map(w=>card(`${icon(w.icon,44)}<div>${esc(w.name)}</div><div class="sum">${fmt(bal(w))}</div>`,()=>edit('wallets','wallets',w),w.save?'lg':'lp')).join('')}</div>
<h2>Скоро платить</h2>${[...S.payments].sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3).map(payCard).join('')||card('Пока ничего')}`}
