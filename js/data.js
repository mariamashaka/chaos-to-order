const KEY='cto-demo-v1';
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
const id=()=>Math.random().toString(36).slice(2,9);
function demo(){const m=day(0).slice(0,7);return{salary:3400000,salaryDay:6,
wallets:[{id:'w1',name:'Карман',icon:'wallet',start:200000,save:''},{id:'w2',name:'Банк',icon:'bank',start:100000,save:''},{id:'w3',name:'Носок на поездку',icon:'sock',start:300000,save:'да'}],
cats:[{id:'c1',name:'Продукты',icon:'basket',type:'расход'},{id:'c2',name:'Транспорт',icon:'bus',type:'расход'},{id:'c3',name:'Школа',icon:'school',type:'расход'},{id:'c4',name:'Аренда',icon:'house',type:'расход'},{id:'c5',name:'Непонятно куда',icon:'q',type:'расход'},{id:'c6',name:'Зарплата',icon:'coin',type:'доход'}],
records:[{id:id(),type:'расход',amount:15000,wallet:'w1',cat:'c1',project:'',date:day(0),note:'рынок'},{id:id(),type:'расход',amount:5000,wallet:'w1',cat:'c2',project:'',date:day(-1),note:''}],
payments:[{id:id(),name:'Школа детей',amount:760000,date:day(12),repeat:'3',wallet:'w2',cat:'c3',project:''},{id:id(),name:'Аренда',amount:600000,date:day(45),repeat:'3',wallet:'w2',cat:'c4',project:''}],
alloc:[{id:id(),month:m,cat:'c1',amount:400000},{id:id(),month:m,cat:'c2',amount:150000}],
projects:[{id:'p1',name:'Тариме',icon:'car',deadline:'2027-12-01',wallet:'w3'}],
lines:[{id:id(),project:'p1',name:'Бензин',amount:600000,hist:[]},{id:id(),project:'p1',name:'Сервис машины',amount:300000,hist:[]},{id:id(),project:'p1',name:'Подарки и помощь дома',amount:800000,hist:[]},{id:id(),project:'p1',name:'Еда в дороге',amount:300000,hist:[]}]}}
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}S=S||demo();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
