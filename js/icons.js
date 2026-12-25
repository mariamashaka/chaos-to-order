/* пиксельные иконки: k контур, p сливовый, g зелёный, l светлый, y жёлтый */
const PAL={k:'#2E1029',p:'#B0479E',g:'#8FB31E',l:'#E6F2B8',y:'#F2B52B',w:'#fff'};
const ICONS={
wallet:'............|..kkkkkkk...|.klllllllk..|kkkkkkkkkkk.|kppppppppppk|kpppppppkkkk|kppppppkyywk|kpppppppkkkk|kppppppppppk|.kkkkkkkkkk.|............|............',
bank:'.....kk.....|...kkppkk...|.kkppppppkk.|kkkkkkkkkkkk|.kl.kl.kl.k.|.kl.kl.kl.k.|.kl.kl.kl.k.|.kl.kl.kl.k.|kkkkkkkkkkkk|kgggggggggk.|kkkkkkkkkkkk|............',
card:'............|............|kkkkkkkkkkkk|kggggggggggk|kkkkkkkkkkkk|kggggggggggk|kgyyggggggkk|kgyyggglllgk|kggggggggggk|kkkkkkkkkkkk|............|............',
pig:'............|...kk.......|..kppkkkkk..|.kpppppyppk.|kpkppppppppk|kpppppppppkk|kkpppppppppk|.kpppppppkk.|..kpkkkkpk..|..kk....kk..|............|............',
sock:'...kkkkk....|...kgggk....|...kkkkk....|...kpppk....|...kpppk....|...kpppk....|..kppppk....|.kpppppk....|kggpppkk....|kgggkkk.....|.kkkk.......|............',
coin:'....kkkk....|..kkyyyykk..|.kyywwyyyyk.|.kywyyyyyyk.|kyyyykkyyyyk|kyyyykkyyyyk|kyyyykkyyyyk|kyyyykkyyyyk|.kyyyyyyyyk.|.kyyyyyyyyk.|..kkyyyykk..|....kkkk....',
car:'............|............|...kkkkkk...|..kllkllkk..|.kllkklllkk.|kkkkkkkkkkkk|kppppppppppk|kykkppppkkyk|kkwwkkkkwwkk|.kkk....kkk.|............|............',
bus:'............|.kkkkkkkkkk.|kggggggggggk|kllkllkllkgk|kllkllkllkgk|kggggggggggk|kyggggggggyk|kkkkkkkkkkkk|.kwk....kwk.|..k......k..|............|............',
moto:'............|............|.......kk...|........k...|...kkkk.k...|..kppppkk...|.kkppppkkk..|kwwkkkkkwwk.|kwwk...kwwk.|.kk.....kk..|............|............',
house:'.....kk.....|....kppk....|...kppppk...|..kppppppk..|.kppppppppk.|kkkkkkkkkkkk|.kllllllllk.|.klyylkkklk.|.klyylkgklk.|.kllllkgklk.|.kkkkkkkkkk.|............',
basket:'............|....kkkk....|...k....k...|..k......k..|kkkkkkkkkkkk|kygyyyyyygyk|.kykykykykk.|.kykykykyyk.|..kyyyyyyk..|..kkkkkkkk..|............|............',
food:'...k..k.....|....k..k....|...k..k.....|............|kkkkkkkkkkkk|kllllllllllk|kppppppppppk|.kppppppppk.|..kppppppk..|...kkkkkk...|............|............',
school:'............|.....kk.....|...kkppkk...|.kkppppppkk.|kppppppppppk|.kkppppppkk.|..kkkppkkkk.|..kggkkggkk.|..kggggggky.|...kkkkkkyy.|............|............',
gift:'............|...kk..kk...|..k..kk..k..|...kkyykk...|kkkkkyykkkkk|kppppyyppppk|kkkkkyykkkkk|.kppkyykppk.|.kppkyykppk.|.kppkyykppk.|.kkkkkkkkkk.|............',
heart:'............|..kk....kk..|.kppk..kppk.|kpwppkkppppk|kpwppppppppk|kppppppppppk|.kppppppppk.|..kppppppk..|...kppppk...|....kppk....|.....kk.....|............',
doc:'..kkkkkk....|..kwwwwkk...|..kwwwwkwk..|..kwggwkkkk.|..kwwwwwwwk.|..kwgggggwk.|..kwwwwwwwk.|..kwgggggwk.|..kwwwwyywk.|..kwwwwyywk.|..kkkkkkkkk.|............',
tech:'............|.kkkkkkkkkk.|.kllllllllk.|.klwllllllk.|.kllllllllk.|.kllllllllk.|.kkkkkkkkkk.|kkkkkkkkkkkk|kggggkkggggk|.kkkkkkkkkk.|............|............',
beauty:'.....kk.....|....kppk....|....kppk....|....kkkk....|...kyyyyk...|...kkkkkk...|..kllllllk..|..klwllllk..|..klwllllk..|..kllllllk..|...kkkkkk...|............',
fuel:'............|..kkkkk.....|..kyyyk.kk..|..klllk..kk.|..kyyyk...k.|..kyyykk..k.|..kyyyk.k.k.|..kyyyk.kk..|..kyyyk.....|.kkkkkkk....|............|............',
plane:'............|.....kk.....|....kllk....|....kllk....|..kkkllkkk..|kkppkllkppkk|kkkkkllkkkkk|....kllk....|...kkllkk...|...kkkkkk...|............|............',
star:'.....kk.....|....kyyk....|....kyyk....|kkkkyyyykkkk|kyyyyyyyyyyk|.kyywyyyyyk.|..kyyyyyyk..|..kyyyyyyk..|.kyyykkyyyk.|.kyk....kyk.|.kk......kk.|............',
q:'...kkkkkk...|..kppppppk..|.kppkkkkppk.|.kkk....kpk.|.......kppk.|......kppk..|.....kppk...|.....kppk...|.....kkkk...|.....kppk...|.....kkkk...|............'};
function icon(n,s=36){let r='';(ICONS[n]||ICONS.q).split('|').forEach((row,y)=>[...row].forEach((c,x)=>{if(PAL[c])r+=`<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${PAL[c]}"/>`}));return `<svg width="${s}" height="${s}" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`}
