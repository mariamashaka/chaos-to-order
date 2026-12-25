const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('ru-RU');
const by=(k,i)=>S[k].find(x=>x.id===i)||{name:'—',icon:'q'};
const total=a=>a.reduce((s,x)=>s+ +x.amount,0);
const bal=w=>S.records.reduce((s,r)=>s+(r.wallet===w.id?(r.type==='доход'?1:-1)*r.amount:0)+(r.type==='перевод'&&r.to===w.id?+r.amount:0),+w.start);
const nice=d=>new Date(d+'T12:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short',year:'numeric'});
const nextSalary=()=>{const d=new Date();if(d.getDate()>=S.salaryDay)d.setMonth(d.getMonth()+1);d.setDate(+S.salaryDay);return iso(d)};

const opt=k=>()=>S[k].map(x=>[x.id,x.name]);
const none=k=>()=>[['','— нет —'],...opt(k)()];
const catsOf=t=>()=>S.cats.filter(c=>c.type===t).map(c=>[c.id,c.name]);
