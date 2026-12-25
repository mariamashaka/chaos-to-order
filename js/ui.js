let acts=[];
const on=f=>`data-a="${acts.push(f)-1}"`;
const card=(inner,f,cls='')=>f?`<button class="card tap ${cls}" ${on(f)}>${inner}</button>`:`<div class="card ${cls}">${inner}</div>`;
const line=(ic,a,b,sum,extra='')=>`<div class="row">${icon(ic)}<div class="m"><b>${esc(a)}</b><div class="small">${esc(b)}</div></div><div class="sum">${sum}</div></div>${extra}`;
const bar=(a,b,over)=>`<div class="bar ${over&&a>b?'over':''}"><i style="width:${b?Math.min(100,a/b*100):0}%"></i></div>`;
const btn=(t,f,c='')=>`<button class="b ${c}" ${on(f)}>${t}</button>`;
function pay(p){if(!confirm(`Отметить «${p.name}» оплаченным: ${fmt(p.amount)}?`))return;
S.records.push({id:id(),type:'расход',amount:+p.amount,wallet:p.wallet,cat:p.cat,project:p.project,date:day(0),note:p.name});
if(+p.repeat){const d=new Date(p.date+'T12:00');d.setMonth(d.getMonth()+ +p.repeat);p.date=iso(d)}else S.payments=S.payments.filter(x=>x!==p);save();draw()}
const payCard=p=>`<div class="card">${card(line(by('cats',p.cat).icon,p.name,'до '+nice(p.date)+(p.date<day(0)?' · просрочено':''),fmt(p.amount)),null,'tap').replace('class="card ','style="border:0;padding:0;margin:0" class="')}<div class="grid" style="margin-top:10px"><button class="b alt" style="margin:0" ${on(()=>pay(p))}>Оплачено</button><button class="b alt" style="margin:0" ${on(()=>edit('payments','payments',p))}>Изменить</button></div></div>`;


const PAGES=[['home','Главная','house',''],['records','Записи','basket','records/'],['plan','План','doc','plan/'],['projects','Проекты','star','projects/'],['settings','Настройки','tech','settings/']];
function draw(){acts=[];document.getElementById('app').innerHTML='<button id="status" class="card tap lg" hidden></button>'+view();
document.getElementById('nav').innerHTML=PAGES.map(([k,t,i,dir])=>`<a class="${PAGE===k?'on':''}" href="${ROOT}${dir}index.html">${icon(i,28)}${t}</a>`).join('');status()}
document.body.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)acts[b.dataset.a]()});
