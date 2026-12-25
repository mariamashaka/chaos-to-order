const F={
conn:['Подключить таблицу',[['url','Ссылка из Apps Script (кончается на /exec)','url'],['pass','Пароль из скрипта','password']]],
wallets:['Кошелёк',[['name','Название'],['icon','Иконка','icon'],['start','Сколько там сейчас (начальная сумма)','number'],['save','Это накопления? (не считать свободными)',()=>[['','нет'],['да','да']]]]],
cats:['Категория',[['name','Название'],['type','Тип',()=>[['расход','расход'],['доход','доход']]],['icon','Иконка','icon']]],
'расход':['Расход',[['amount','Сумма','number'],['wallet','Откуда',opt('wallets')],['cat','Категория',catsOf('расход')],['project','Проект',none('projects')],['date','Дата','date'],['note','Комментарий']]],
'доход':['Доход',[['amount','Сумма','number'],['wallet','Куда',opt('wallets')],['cat','Категория',catsOf('доход')],['project','Проект',none('projects')],['date','Дата','date'],['note','Комментарий']]],
'перевод':['Перевод / отложить',[['amount','Сумма','number'],['wallet','Откуда',opt('wallets')],['to','Куда',opt('wallets')],['date','Дата','date'],['note','Комментарий']]],
payments:['Платёж впереди',[['name','Что платить'],['amount','Сумма','number'],['date','До какого числа','date'],['repeat','Повторять',()=>[['0','не повторять'],['1','каждый месяц'],['3','раз в 3 месяца'],['12','раз в год']]],['wallet','Из какого кошелька',opt('wallets')],['cat','Категория',catsOf('расход')],['project','Проект',none('projects')]]],
alloc:['Строка плана',[['month','Месяц','month'],['cat','Категория',catsOf('расход')],['amount','Запланировано','number']]],
projects:['Проект / цель',[['name','Название'],['icon','Картинка','icon'],['deadline','К какому числу','date'],['wallet','Где лежат накопления',none('wallets')]]],
lines:['Статья сметы',[['name','На что'],['amount','Сколько','number']]],
set:['Зарплата',[['salary','Сколько приходит','number'],['salaryDay','До какого числа приходит','number']]]};

function edit(form,key,item,preset={}){const[title,fields]=F[form],isNew=!item,v={date:day(0),month:day(0).slice(0,7),deadline:day(90),icon:'star',repeat:'0',type:'расход',...preset,...(item||{})};
const dlg=document.getElementById('dlg');
dlg.innerHTML=`<form><h2 style="margin-top:0">${title}</h2>${fields.map(([n,l,t])=>{
if(t==='icon')return `<label>${l}</label><input type="hidden" name="${n}" value="${esc(v[n])}"><div class="icons">${Object.keys(ICONS).map(k=>`<button type="button" data-i="${k}" aria-label="${k}" class="${k===v[n]?'on':''}">${icon(k,32)}</button>`).join('')}</div><br>`;
if(typeof t==='function'){const o=t();return `<label>${l}<select name="${n}" ${o.some(x=>x[0]==='')?'':'required'}>${o.map(([a,b])=>`<option value="${esc(a)}"${a===v[n]?' selected':''}>${esc(b)}</option>`).join('')}</select></label>`}
return `<label>${l}<input name="${n}" type="${t||'text'}" ${t==='number'?'inputmode="numeric" min="0"':''} ${n==='note'?'':'required'} value="${esc(v[n])}"></label>`}).join('')}
<button class="b">Сохранить</button>${item&&key!=='S'&&key!=='C'?'<button type="button" class="b del" id="rm">Удалить</button>':''}<button type="button" class="b alt" id="no">Отмена</button></form>`;
dlg.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{dlg.querySelector('[name=icon]').value=b.dataset.i;dlg.querySelectorAll('[data-i]').forEach(x=>x.classList.toggle('on',x===b))});
dlg.querySelector('#no').onclick=()=>dlg.close();
const rm=dlg.querySelector('#rm');if(rm)rm.onclick=()=>{
if((key==='wallets'&&S.records.concat(S.payments).some(r=>r.wallet===item.id||r.to===item.id))||(key==='cats'&&S.records.concat(S.payments,S.alloc).some(r=>r.cat===item.id))){alert('Здесь уже есть записи. Сначала перенеси их или просто переименуй.');return}
if(!confirm('Удалить?'))return;S[key]=S[key].filter(x=>x!==item);if(key==='projects')S.lines=S.lines.filter(l=>l.project!==item.id);save();dlg.close();draw()};
dlg.querySelector('form').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
if(key==='C'){dlg.close();connect(d);return}
if(key==='S')Object.assign(S,d);else{if(key==='lines'&&item&&+item.amount!==+d.amount)item.hist.push(+item.amount);
if(item)Object.assign(item,d);else S[key].push({id:id(),hist:[],...preset,...d})}save();dlg.close();draw()};
dlg.showModal()}
