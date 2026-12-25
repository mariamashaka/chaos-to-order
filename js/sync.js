const rows=(d,t)=>t==='set'?(+d.salary?[{id:'main',salary:d.salary,salaryDay:d.salaryDay}]:[]):d[t];
const flat=r=>r.hist?{...r,hist:JSON.stringify(r.hist)}:r;
function diff(a,b){const ops=[];[...TABS,'set'].forEach(t=>{const old=new Map(rows(a,t).map(r=>[r.id,JSON.stringify(flat(r))]));
rows(b,t).forEach(r=>{if(old.get(r.id)!==JSON.stringify(flat(r)))ops.push({t:'put',tab:t,row:flat(r)});old.delete(r.id)});
old.forEach((v,k)=>ops.push({t:'del',tab:t,id:k}))});return ops}
function save(){if(get(CONN))put(QUEUE,[...(get(QUEUE)||[]),...diff(base,S)]);put(KEY,S);base=clone(S);sync()}
function fromSheet(d){const s=empty();TABS.forEach(t=>s[t]=d[t]||[]);
s.lines.forEach(l=>{try{l.hist=JSON.parse(l.hist||'[]')}catch(e){l.hist=[]}});
const m=(d.set||[])[0];if(m){s.salary=m.salary;s.salaryDay=m.salaryDay}return s}
async function sync(){const c=get(CONN);if(!c||busy)return;busy=true;state='Сохраняю и обновляю…';status();
let again=false;
try{const sent=get(QUEUE)||[];
const r=await(await fetch(c.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({pass:c.pass,ops:sent})})).json();
if(r.error)throw new Error(r.error);
const rest=(get(QUEUE)||[]).slice(sent.length);put(QUEUE,rest);put(LINKED,true);state='';
if(rest.length)again=true;else if(!document.getElementById('dlg').open){S=fromSheet(r.data);base=clone(S);put(KEY,S);draw()}
}catch(e){state='⚠ Нет связи с таблицей: '+e.message+'. Нажми, чтобы повторить.'}
busy=false;status();if(again)sync()}
function status(){const el=document.getElementById('status');if(!el)return;
const text=get(CONN)?state:'Таблица не подключена: записи пока только в этом телефоне. Подключить ›';
el.textContent=text;el.hidden=!text;
el.onclick=()=>get(CONN)?sync():edit('conn','C',null,get(CONN)||{})}
function connect(d){if(!/^https:\/\/script\.google\.com\/.+\/exec$/.test(d.url.trim())){alert('Ссылка должна начинаться с https://script.google.com и заканчиваться на /exec');return}
put(CONN,{url:d.url.trim(),pass:d.pass});if(!get(LINKED))put(QUEUE,diff(empty(),S));state='';status();sync()}
