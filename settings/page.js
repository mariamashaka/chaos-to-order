function view(){return `<h1>Настройки</h1><h2>Кошельки</h2>${S.wallets.map(w=>card(line(w.icon,w.name,w.save?'накопления':'свободные','›'),()=>edit('wallets','wallets',w))).join('')}${btn('+ Кошелёк',()=>edit('wallets','wallets'))}
<h2>Категории</h2>${S.cats.map(c=>card(line(c.icon,c.name,c.type,'›'),()=>edit('cats','cats',c))).join('')}${btn('+ Категория',()=>edit('cats','cats'))}
<h2>Таблица</h2>${btn(get(CONN)?'Изменить подключение':'Подключить таблицу',()=>edit('conn','C',null,get(CONN)||{}),'alt')}`}
