let period='month';
function view(){const from={day:day(0),week:day(-6),month:day(0).slice(0,8)+'01',all:''}[period],r=S.records.filter(x=>x.date>=from).sort((a,b)=>b.date.localeCompare(a.date)),ex=r.filter(x=>x.type==='расход'),sum=total(ex);
const groups=S.cats.map(c=>[c,total(ex.filter(x=>x.cat===c.id))]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
return `<h1>Записи</h1><div class="tabs">${[['day','День'],['week','Неделя'],['month','Месяц'],['all','Всё']].map(([k,t])=>`<button class="${period===k?'on':''}" ${on(()=>{period=k;draw()})}>${t}</button>`).join('')}</div>
<div class="grid"><button class="b" ${on(()=>edit('расход','records',null,{type:'расход'}))}>− Расход</button><button class="b alt" ${on(()=>edit('доход','records',null,{type:'доход'}))}>+ Доход</button></div>${btn('⇄ Перевести / отложить',()=>edit('перевод','records',null,{type:'перевод'}),'alt')}
${card(`Расходы<b style="display:block;font-size:30px">${fmt(sum)}</b>Доходы: <b>${fmt(total(r.filter(x=>x.type==='доход')))}</b>`)}
${groups.map(([c,v])=>card(line(c.icon,c.name,Math.round(v/sum*100)+'%',fmt(v),bar(v,sum)))).join('')}
<h2>По порядку</h2>${r.map(x=>{const t=x.type==='перевод',c=t?{icon:'pig',name:by('wallets',x.wallet).name+' → '+by('wallets',x.to).name}:by('cats',x.cat);return card(line(c.icon,c.name,[nice(x.date),x.note,x.project&&by('projects',x.project).name].filter(Boolean).join(' · '),(x.type==='доход'?'+':t?'':'−')+fmt(x.amount)),()=>edit(x.type,'records',x))}).join('')||card('За это время записей нет')}`}
