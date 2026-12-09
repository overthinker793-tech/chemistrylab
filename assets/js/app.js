/* Химия LAB: негізгі JavaScript */

const S="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
const N="Сутек,Гелий,Литий,Берилий,Бор,Көміртек,Азот,Оттек,Фтор,Неон,Натрий,Магний,Алюминий,Кремний,Фосфор,Күкірт,Хлор,Аргон,Калий,Кальций,Скандий,Титан,Ванадий,Хром,Марганец,Темір,Кобальт,Никель,Мыс,Мырыш,Галлий,Германий,Мышьяк,Селен,Бром,Криптон,Рубидий,Стронций,Иттрий,Цирконий,Ниобий,Молибден,Технеций,Рутений,Родий,Палладий,Күміс,Кадмий,Индий,Қалайы,Сурьма,Теллур,Йод,Ксенон,Цезий,Барий,Лантан,Церий,Празеодим,Неодим,Прометий,Самарий,Европий,Гадолиний,Тербий,Диспрозий,Гольмий,Эрбий,Тулий,Иттербий,Лютеций,Гафний,Тантал,Вольфрам,Рений,Осмий,Иридий,Платина,Алтын,Сынап,Таллий,Қорғасын,Висмут,Полоний,Астат,Радон,Франций,Радий,Актиний,Торий,Протактиний,Уран,Нептуний,Плутоний,Америций,Кюрий,Берклий,Калифорний,Эйнштейний,Фермий,Менделевий,Нобелий,Лоуренсий,Резерфордий,Дубний,Сиборгий,Борий,Хассий,Мейтнерий,Дармштадтий,Рентгений,Коперниций,Нихоний,Флеровий,Московий,Ливерморий,Теннессин,Оганесон".split(",");
const M="1.008,4.003,6.94,9.012,10.81,12.011,14.007,15.999,18.998,20.180,22.990,24.305,26.982,28.085,30.974,32.06,35.45,39.948,39.098,40.078,44.956,47.867,50.942,51.996,54.938,55.845,58.933,58.693,63.546,65.38,69.723,72.630,74.922,78.971,79.904,83.798,85.468,87.62,88.906,91.224,92.906,95.95,98,101.07,102.91,106.42,107.87,112.41,114.82,118.71,121.76,127.60,126.90,131.29,132.91,137.33,138.91,140.12,140.91,144.24,145,150.36,151.96,157.25,158.93,162.50,164.93,167.26,168.93,173.05,174.97,178.49,180.95,183.84,186.21,190.23,192.22,195.08,196.97,200.59,204.38,207.2,208.98,209,210,222,223,226,227,232.04,231.04,238.03,237,244,243,247,247,251,252,257,258,259,266,267,268,269,270,269,278,281,282,285,286,289,290,293,294,294".split(",");
const C=[["Сілтілік металдар",15],["Сілтілі жер металдары",35],["Ауыспалы металдар",210],["Постауыспалы металдар",185],["Металлоидтар",95],["Бейметалдар",130],["Галогендер",55],["Инертті газдар",280],["Лантаноидтар",320],["Актиноидтар",345]];
const inn=(a,z)=>a.includes(z);
function cat(z){
 if(inn([3,11,19,37,55,87],z))return 0; if(inn([4,12,20,38,56,88],z))return 1;
 if(z>=57&&z<=71)return 8; if(z>=89&&z<=103)return 9;
 if(inn([9,17,35,53,85,117],z))return 6; if(inn([2,10,18,36,54,86,118],z))return 7;
 if(inn([5,14,32,33,51,52],z))return 4; if(inn([1,6,7,8,15,16,34],z))return 5;
 if(inn([13,31,49,50,81,82,83,84,113,114,115,116],z))return 3; return 2;}
function pos(z){
 if(z<=2)return[1,z==1?1:18]; if(z<=10)return[2,z<=4?z-2:z+8]; if(z<=18)return[3,z<=12?z-10:z];
 if(z<=36)return[4,z-18]; if(z<=54)return[5,z-36]; if(z<=56)return[6,z-54]; if(z<=71)return[9,z-54];
 if(z<=86)return[6,z-68]; if(z<=88)return[7,z-86]; if(z<=103)return[10,z-86]; return[7,z-100];}
const gas=[1,2,7,8,9,10,17,18,36,54,86],liq=[35,80];
const st=z=>inn(gas,z)?"Газ":inn(liq,z)?"Сұйық":(z>=104||inn([85,87,118],z))?"Белгісіз":"Қатты";
function cfg(z){const o=[[1,0],[2,0],[2,1],[3,0],[3,1],[4,0],[3,2],[4,1],[5,0],[4,2],[5,1],[6,0],[4,3],[5,2],[6,1],[7,0],[5,3],[6,2],[7,1]],m={};let r=z;
 for(const a of o){const k=Math.min(r,2+4*a[1]);if(k<=0)break;m[a[0]+','+a[1]]=k;r-=k;}
 const X={24:[4,0,3,2,1],29:[4,0,3,2,1],41:[5,0,4,2,1],42:[5,0,4,2,1],44:[5,0,4,2,1],45:[5,0,4,2,1],46:[5,0,4,2,2],47:[5,0,4,2,1],78:[6,0,5,2,1],79:[6,0,5,2,1],57:[4,3,5,2,1],58:[4,3,5,2,1],64:[4,3,5,2,1],89:[5,3,6,2,1],90:[5,3,6,2,2],91:[5,3,6,2,1],92:[5,3,6,2,1],93:[5,3,6,2,1],96:[5,3,6,2,1],103:[6,2,7,1,1]};
 if(X[z]){const x=X[z],a=x[0]+','+x[1],b=x[2]+','+x[3];m[a]-=x[4];if(!m[a])delete m[a];m[b]=(m[b]||0)+x[4];}
 return Object.keys(m).map(k=>k.split(',').map(Number).concat(m[k])).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);}
function ec(z){return cfg(z).map(p=>p[0]+'spdf'[p[1]]+String(p[2]).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])).join(' ');}
function sh(z){const s={};cfg(z).forEach(p=>s[p[0]]=(s[p[0]]||0)+p[2]);return Object.values(s).join(', ');}


function initPT(){
const pt=document.getElementById("pt"),info=document.getElementById("info"),q=document.getElementById("q"),leg=document.getElementById("leg");
let fc=-1,sel=null;
S.forEach((s,i)=>{const z=i+1,[r,c]=pos(z),k=cat(z),b=document.createElement("button");
 b.className="el";b.style.cssText=`grid-row:${r};grid-column:${c};--h:${C[k][1]}`;
 b.innerHTML=`<small>${z}</small><b>${s}</b>`;b.title=N[i];b.onclick=()=>show(z);b.dataset.z=z;pt.appendChild(b);});
C.forEach((c,i)=>{const b=document.createElement("button");b.className="chip";b.style.setProperty("--h",c[1]);b.textContent=c[0];
 b.onclick=()=>{fc=fc==i?-1:i;[...leg.children].forEach((x,j)=>x.classList.toggle("on",j==fc));filt();};leg.appendChild(b);});
function filt(){const t=q.value.trim().toLowerCase();
 [...pt.children].forEach(b=>{const z=+b.dataset.z,ok=(fc<0||cat(z)==fc)&&(!t||S[z-1].toLowerCase()==t||N[z-1].toLowerCase().includes(t)||String(z)==t);b.classList.toggle("dim",!ok);});}
q.oninput=filt;
function show(z){const k=cat(z),[r,c]=pos(z);
 [...pt.children].forEach(b=>b.classList.toggle("sel",+b.dataset.z==z));
 const per=r>8?r-3:r,grp=r>8?"—":c;
 info.style.setProperty("--h",C[k][1]);
 info.innerHTML=`<div id="big" style="--h:${C[k][1]}"><div><small>${z}</small><b>${S[z-1]}</b></div></div>
 <dl><dt>Атауы</dt><dd>${N[z-1]}</dd><dt>Реттік нөмірі</dt><dd>${z} (протон саны)</dd><dt>Атомдық масса</dt><dd>${M[z-1]}</dd>
 <dt>Топ / период</dt><dd>${grp} / ${per}</dd><dt>Тобы</dt><dd>${C[k][0]}</dd><dt>Агрегаттық күйі (20 °C)</dt><dd>${st(z)}</dd><dt>Электрон конфигурациясы</dt><dd>${ec(z)}</dd><dt>Электрон қабаттары</dt><dd>${sh(z)}</dd></dl>`;}
show(26);


}

function initSim(){
// reactions
const R=[
["Сірке қышқылы + сода","CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑","Алмасу","Көп газ көпіршіктері бөлінеді, сұйықтық түссіз.","#dff1f7",null,1],
["Мыс купоросы + темір","CuSO₄ + Fe → FeSO₄ + Cu","Орынбасу","Көк ерітінді ақшыл жасылға ауысады, түбіне қызыл мыс шөгеді.","#a8d8ae","#b5532e",0],
["Тұз қышқылы + NaOH (фенолфталеин)","HCl + NaOH → NaCl + H₂O","Нейтралдану","Қызғылт түс жоғалады — орта бейтарап болды. Жылу бөлінеді.","#f4fbfb",null,0],
["Күміс нитраты + натрий хлориды","AgNO₃ + NaCl → AgCl↓ + NaNO₃","Алмасу","Ақ ірімшік тәрізді AgCl тұнбасы түзіледі.","#eef5f6","#ffffff",0],
["Мыс сульфаты + натрий гидроксиді","CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄","Алмасу","Ашық көк кисел тәрізді Cu(OH)₂ тұнбасы түседі.","#d4ecf7","#3c8fe0",0],
["Сутек асқын тотығы (MnO₂ катализатор)","2H₂O₂ → 2H₂O + O₂↑","Ыдырау","Оттек көпіршіктері қарқынды бөлінеді, стақан жылынады.","#e8f3f5",null,1],
["Магнийдің жануы (қашықтан қараңыз!)","2Mg + O₂ → 2MgO","Қосылу","Көзді қарықтыратын ақ жалын, ақ ұнтақ (MgO) түзіледі. Жалынға тура қарауға болмайды.","#cfd6d8","#f5f5f5",0],
["Натрий + су","","Қате таңдау","Сілтілік металл суда өте қатты әрекеттеседі: көп жылу мен сутек бөлінеді, сутек тұтанып жарылуы мүмкін.","#ffb35c",null,0,1,"Белсенді металдарды (Na, K) тек мұғалім, қорғаныспен және өте аз мөлшерде көрсетеді."],
["Концентрлі қышқылға су құю","","Қате таңдау","Су тығыз қышқылдың үстінде қатты қызып, бірден қайнайды да, қышқыл жан-жаққа шашырайды.","#ffd34d",null,0,1,"Әрқашан қышқылды суға ақырын құйыңыз, керісінше емес."],
["Сутек + ашық жалын","","Қате таңдау","Сутектің ауамен қоспасы жалыннан қатты «күрс» етіп жарылады.","#ff8a5c",null,0,1,"Тұтанғыш газдардың жанында жалын мен ұшқын болмауы керек, бөлме желдетілуі тиіс."],
["Ағартқыш + аммиак (тұрмыстық тазалағыштар)","","Қате таңдау","Улы газдар түзіледі. Бұл нағыз жарылыс емес, бірақ дем алуға өте қауіпті.","#e9f27a",null,0,1,"Тұрмыстық химиялық заттарды ешқашан араластырмаңыз, ыдыстағы жапсырманы оқыңыз."]];
const rs=document.getElementById("rsel");R.forEach((r,i)=>rs.add(new Option(r[0],i)));
const liq_=document.getElementById("liq"),ppt_=document.getElementById("ppt"),bk=document.getElementById("bk"),res=document.getElementById("res");
let tm;
function reset(){bk.classList.remove("broken");liq_.style.transition="none";liq_.style.setProperty("--c1","#7cc4ff");ppt_.style.transition="none";ppt_.style.height="0";void liq_.offsetWidth;liq_.style.transition="";ppt_.style.transition="";}
document.getElementById("go").onclick=()=>{
 const r=R[rs.value];reset();clearInterval(tm);res.innerHTML="";if(r[7]){bad++;upd();setTimeout(()=>boom(r),60);return;}ok++;upd();
 requestAnimationFrame(()=>{
  liq_.style.setProperty("--c1",r[4]);
  if(r[5]){ppt_.style.setProperty("--pc",r[5]);ppt_.style.height="18%";}
  if(r[6]){let n=0;tm=setInterval(()=>{const b=document.createElement("i");b.className="bub";b.style.left=(8+Math.random()*80)+"%";bk.appendChild(b);setTimeout(()=>b.remove(),2000);if(++n>40)clearInterval(tm);},90);}
  res.innerHTML=`<span class="tag">${r[2]}</span><p><span class="eq">${r[1]}</span></p><p><b>Бақылау:</b> ${r[3]}</p>`;});};
reset();

let ok=0,bad=0;function upd(){document.getElementById("score").textContent="✅ Қауіпсіз: "+ok+" · 💥 Жарылыс: "+bad;}upd();
function boom(r){
 const b=bk.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,add=(el,t)=>{document.body.appendChild(el);setTimeout(()=>el.remove(),t)};
 const f=document.createElement("div");f.className="flash";add(f,700);
 document.body.classList.add("shake");setTimeout(()=>document.body.classList.remove("shake"),600);
 const e=document.createElement("div");e.className="boom";e.textContent="💥";e.style.left=x+"px";e.style.top=y+"px";add(e,1000);
 const cols=["#ff9f1c","#ff4d4d","#ffd23f","#ffffff"];
 for(let i=0;i<30;i++){const p=document.createElement("i");p.className="part";const a=Math.random()*6.28,d=80+Math.random()*190;p.style.cssText="left:"+x+"px;top:"+y+"px;background:"+cols[i%4]+";--dx:"+Math.cos(a)*d+"px;--dy:"+Math.sin(a)*d+"px";add(p,1000);}
 bk.classList.add("broken");liq_.style.setProperty("--c1",r[4]);
 res.innerHTML='<div class="danger card"><span class="tag" style="color:#e5484d">💥 Қате таңдау!</span><p><b>'+r[0]+'</b></p><p>'+r[3]+'</p><p><b>Сабақ:</b> '+r[8]+'</p></div>';}
[["Мырыш + тұз қышқылы","Zn + 2HCl → ZnCl₂ + H₂↑","Орынбасу","Сутек көпіршіктері бөлінеді. Газды ашық отқа жақындатуға болмайды!","#e6f2f4",null,1],["Әк суы + көмірқышқыл газы","Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O","Алмасу","Мөлдір әк суы лайланады: ақ бор тұнбасы түзіледі.","#f2f6f6","#f4f4f0",0],["Темір(III) хлориды + KSCN","FeCl₃ + 3KSCN → Fe(SCN)₃ + 3KCl","Алмасу","Ерітінді қанды-қызыл түске боялады (Fe³⁺ ионына сапалық реакция).","#c62828",null,0]].forEach(r=>{R.push(r);rs.add(new Option(r[0],R.length-1));});

[['Спирт жанып тұрған шамға спирт құю','','Қате таңдау','Жалын спирт буы арқылы ыдысқа өтіп, лезде жанып кетуі мүмкін.','#ffb35c',null,0,1,'Спирт шамын жанып тұрғанда ешқашан толтырмаңыз, алдымен сөндіріңіз.'],['Сода + қышқыл жабық бөтелкеде','','Қате таңдау','Бөлінген CO₂ жабық бөтелкеде қысымды көтеріп, тығын атылып, бөтелке жарылуы мүмкін.','#dff1f7',null,0,1,'Газ бөлінетін реакцияны ешқашан тығыз жаппаңыз.']].forEach(r=>{R.push(r);rs.add(new Option(r[0],R.length-1));});
}

function initBal(){
// balance
const EQ=[[['H₂','O₂'],['H₂O'],[2,1,2]],[['N₂','H₂'],['NH₃'],[1,3,2]],[['Mg','O₂'],['MgO'],[2,1,2]],[['CH₄','O₂'],['CO₂','H₂O'],[1,2,1,2]],[['Na','H₂O'],['NaOH','H₂'],[2,2,2,1]],[['Fe','O₂'],['Fe₂O₃'],[4,3,2]],[['Al','HCl'],['AlCl₃','H₂'],[2,6,2,3]],[['C₃H₈','O₂'],['CO₂','H₂O'],[1,5,3,4]]];
let bi=0,bs=0;
function bq(){const e=EQ[bi%EQ.length],b=document.getElementById('beq'),f=a=>a.map(x=>"<input type='number' class='ci' min='1' max='9' placeholder='?'> "+x).join(' + ');
 b.innerHTML="<p style='font-size:22px;line-height:2.4'>"+f(e[0])+' → '+f(e[1])+"</p><button class='btn' id='bc'>Тексеру</button><div id='br2' style='margin-top:10px'></div><p class='sub'>Дұрыс жауап: "+bs+' · Теңдеу '+(bi%EQ.length+1)+'/'+EQ.length+'</p>';
 document.getElementById('bc').onclick=()=>{const v=[...b.querySelectorAll('.ci')].map(i=>+i.value),r=document.getElementById('br2');
  if(v.every((x,i)=>x==e[2][i])){bs++;const s=(a,o)=>a.map((x,i)=>(e[2][o+i]>1?e[2][o+i]:'')+x).join(' + ');
   r.innerHTML='✅ Дұрыс! <span class="eq">'+s(e[0],0)+' → '+s(e[1],e[0].length)+"</span><br><button class='btn' id='bn'>Келесі →</button>";document.getElementById('bn').onclick=()=>{bi++;bq()};}
  else r.textContent='❌ Әлі дұрыс емес: әр элементтің атом саны екі жақта тең болуы керек.';};}
bq();

}

function initHist(){
// history
[['1774','Лавуазье','Реакцияда заттардың жалпы массасы сақталатынын көрсетті (массаның сақталу заңы).'],['1803','Дальтон','Атомдық теорияны ұсынды: заттар атомдардан тұрады.'],['1869','Менделеев','Периодтық заңды ашып, элементтерді кестеге орналастырды, әлі ашылмаған элементтерді болжады.'],['1898','Мария мен Пьер Кюри','Полоний мен радий элементтерін ашты.'],['1911','Резерфорд','Атомның ядросы бар екенін анықтады.'],['1913','Нильс Бор','Электрондар қабаттарда қозғалатын атом моделін ұсынды.'],['2016','Жаңа элементтер','113, 115, 117 және 118 элементтердің атаулары (Nh, Mc, Ts, Og) бекітіліп, 7-период толды.']].forEach(h=>{const d=document.createElement('div');d.className='card';d.innerHTML='<span class="tag">'+h[0]+'</span><h3>'+h[1]+'</h3><p style="margin:0">'+h[2]+'</p>';document.getElementById('hist').appendChild(d);});

}

function initQuiz(){
// quiz
const QZ=[["Темірдің химиялық символы қандай?",["Fe","Ti","F","Te"],0,"Fe латынша ferrum сөзінен шыққан."],["Су молекуласында (H₂O) неше атом бар?",["2","3","4","1"],1,"2 сутек және 1 оттек атомы."],["Қышқылды қалай сұйылтады?",["Қышқылды суға ақырын құяды","Суды қышқылға құяды","Екеуін бірден құяды","Айырмасы жоқ"],0,"Су қышқылға құйылса, қатты қызып шашырауы мүмкін."],["Оттектің реттік нөмірі қандай?",["6","7","8","16"],2,"Оттек — 8-элемент."],["A + B → AB қандай реакция түрі?",["Ыдырау","Қосылу","Орынбасу","Алмасу"],1,"Екі заттан бір зат түзілсе, ол қосылу реакциясы."],["Қайсысы инертті газ?",["Хлор","Азот","Аргон","Сутек"],2,"Аргон 18-топта орналасқан."],["pH = 7 қандай орта?",["Қышқыл","Бейтарап","Сілтілі","Улы"],1,"Таза судың pH мәні шамамен 7."],["Зертханада өрт шықса не істеу керек?",["Бәрін тастап қашу","Мұғалімге хабарлап, өрт сөндіргішті немесе жабынды қолдану","Сумен сөндіру әрдайым","Ештеңе істемеу"],1,"Үрейленбей, мұғалімге айтып, ауа жетпеуін қамтамасыз ету керек."],["Мыстың символы қандай?",["Mg","Mn","Cu","Ca"],2,"Cu — cuprum."],["Алтынның символы қандай?",["Ag","Au","Al","Ar"],1,"Au — aurum, ал Ag — күміс."]];
let qi=0,qs=0;
function qr(){const b=document.getElementById("qbox");
 if(qi>=QZ.length){saveScore(qs,QZ.length);b.innerHTML=`<h3>Нәтиже: ${qs} / ${QZ.length}</h3><p>${qs>=9?"Керемет! Сіз нағыз химик екенсіз 🏆":qs>=6?"Жақсы! Тағы бір рет көріңіз 👍":"Кесте мен қауіпсіздік бөлімін қайта оқып шығыңыз 📚"}</p><button class="btn" id="qa">Қайта бастау</button>`;document.getElementById("qa").onclick=()=>{qi=0;qs=0;qr()};return;}
 const q=QZ[qi];b.innerHTML=`<span class="tag">Сұрақ ${qi+1} / ${QZ.length}</span><h3>${q[0]}</h3>`;
 q[1].forEach((o,i)=>{const x=document.createElement("button");x.className="btn";x.style.cssText="background:var(--card);color:var(--fg);border:1px solid var(--bd);text-align:left";x.textContent=o;
  x.onclick=()=>{const bs=[...b.querySelectorAll("button")];bs.forEach((y,j)=>{y.disabled=true;if(j==q[2])y.style.background="#1f9d6b66";});if(i==q[2])qs++;else x.style.background="#e5484d66";
   b.insertAdjacentHTML("beforeend",`<p><b>${i==q[2]?"✅ Дұрыс!":"❌ Қате."}</b> ${q[3]}</p><button class="btn" id="qn">Келесі →</button>`);document.getElementById("qn").onclick=()=>{qi++;qr()};};b.appendChild(x);});}
qr();

}

function initCalc(){
// calc
function calc(){const f=document.getElementById("fi").value.trim().replace(/[₀-₉]/g,c=>c.charCodeAt(0)-8320),o=document.getElementById("fo");
 try{const st=[{}];let i=0;const num=()=>{const m=/^\d+/.exec(f.slice(i));if(m){i+=m[0].length;return +m[0]}return 1};
  while(i<f.length){const c=f[i];
   if(c=="("){st.push({});i++}
   else if(c==")"){i++;const n=num(),t=st.pop(),p=st[st.length-1];if(!p)throw 0;for(const k in t)p[k]=(p[k]||0)+t[k]*n}
   else{const m=/^[A-Z][a-z]?/.exec(f.slice(i));if(!m||!S.includes(m[0]))throw 0;i+=m[0].length;const n=num(),t=st[st.length-1];t[m[0]]=(t[m[0]]||0)+n}}
  if(st.length!=1)throw 0;const t=st[0],ks=Object.keys(t);if(!ks.length)throw 0;
  let tot=0;ks.forEach(k=>tot+=t[k]*M[S.indexOf(k)]);
  o.innerHTML=`<p style="font-size:24px;margin:0"><b>M = ${tot.toFixed(2)} г/моль</b></p><table class="cb">`+ks.map(k=>{const z=S.indexOf(k);return `<tr><td><b>${k}</b> ${N[z]}</td><td>×${t[k]}</td><td>${(t[k]*M[z]/tot*100).toFixed(1)} %</td></tr>`}).join("")+"</table>";
 }catch(e){o.innerHTML="Формула дұрыс емес. Мысалы: Ca(OH)2 немесе C6H12O6";}}
document.getElementById("fi").oninput=calc;calc();

}

function initPH(){
// pH
const CB=["#d32f2f","#d32f2f","#e53935","#ec407a","#f06292","#ab47bc","#8e5cc4","#7e57c2","#5c6bc0","#3f7fcf","#26a69a","#43a047","#9ccc3a","#f4d03f","#f9e04b"];
const PH=[[0.5,"Аккумулятор қышқылы"],[1.5,"Асқазан сөлі"],[2.5,"Лимон шырыны"],[3,"Сірке"],[4,"Қызанақ"],[5,"Қара кофе"],[6.5,"Сүт"],[7,"Таза су"],[8,"Теңіз суы"],[9,"Ас содасы ерітіндісі"],[10.5,"Сабын"],[12,"Кір жуу ұнтағы"],[13,"Тұрмыстық сілті"]];
const pr=document.getElementById("pr");document.getElementById("pbar").style.background="var(--c)";
function php(){const v=+pr.value,bar=document.getElementById("pbar");bar.style.background=CB[Math.round(v)];
 const t=v<7?"Қышқыл орта":v>7?"Сілтілі орта":"Бейтарап орта",ex=PH.filter(p=>Math.abs(p[0]-v)<=1.2).map(p=>p[1]).join(", ")||"—";
 document.getElementById("pt2").innerHTML=`<p style="font-size:22px;margin:0"><b>pH = ${v}</b> · ${t}</p><p><b>Мысалдар:</b> ${ex}</p><p class="sub">Түс — қызыл орамжай индикаторының түсі.</p>`;}
pr.oninput=php;php();

}

function initGloss(){
// glossary
[["Атом","Химиялық элементтің ең кіші бөлшегі."],["Молекула","Бірнеше атомнан тұратын бөлшек, мысалы H₂O."],["Ион","Электрон жоғалтқан немесе қосып алған зарядталған атом."],["Катализатор","Реакцияны жылдамдататын, бірақ өзі жұмсалмайтын зат."],["Индикатор","Ортаға байланысты түсін өзгертетін зат."],["Тұнба","Реакция кезінде ерітіндіде түзілетін еритін емес қатты зат."],["Тотығу","Атомның электрон беруі (оттекпен қосылуы)."],["Тотықсыздану","Атомның электрон қосып алуы."],["Қышқыл","Суда H⁺ иондарын беретін зат, мысалы HCl."],["Негіз (сілті)","Суда OH⁻ иондарын беретін зат, мысалы NaOH."],["Тұз","Металл катионы мен қышқыл қалдығынан тұратын зат, мысалы NaCl."],["Моль","Зат мөлшерінің өлшемі: 6,02·10²³ бөлшек."]].forEach(g=>{const d=document.createElement("div");d.className="card";d.innerHTML=`<h3>${g[0]}</h3><p style="margin:0">${g[1]}</p>`;document.getElementById("gl").appendChild(d);});

}

function initSafety(){
// safety
const RU=["Зертханада міндетті түрде халат, қорғаныс көзілдірігі және қолғап киіңіз.","Мұғалімнің рұқсатынсыз ешқандай зат араластырмаңыз.","Зертханада тамақ ішпеңіз, сусын ішпеңіз.","Реактивті дәмін татпаңыз, иіскегенде ауаны қолмен өзіңізге қарай бағыттаңыз.","Пробирканы өзіңізге және басқаларға қаратпаңыз.","Қышқылды суға құйыңыз, керісінше емес.","Ыстық заттарды қысқышпен ұстаңыз, ұзын шашты жиып қойыңыз.","Төгілген затты бірден мұғалімге айтыңыз.","Реактивтерді қайта құтыға құймаңыз, қалдықты арнайы ыдысқа тастаңыз.","Жұмыстан кейін қолды сабынмен жуыңыз, жұмыс орнын тазалаңыз."];
const rl=document.getElementById("rules");
RU.forEach((t,i)=>{const l=document.createElement("label");l.className="rule card";l.innerHTML=`<input type="checkbox"><span><b>${i+1}.</b> ${t}</span>`;
 l.querySelector("input").onchange=e=>{l.classList.toggle("ok",e.target.checked);const n=rl.querySelectorAll("input:checked").length;
  document.getElementById("pct").textContent=n+" / 10"+(n==10?" ✅ Зертханаға кіруге дайынсыз!":"");document.getElementById("pb").style.width=n*10+"%";};rl.appendChild(l);});

}

function saveScore(s,t){const n=(document.getElementById('pname')||{}).value||'Қонақ';
 try{const a=JSON.parse(localStorage.getItem('scores')||'[]');a.push({name:n.slice(0,30),score:s,total:t,at:new Date().toISOString()});localStorage.setItem('scores',JSON.stringify(a.slice(-200)));
  setTimeout(()=>document.getElementById('qbox').insertAdjacentHTML('beforeend','<p class="sub">✅ Нәтиже сақталды (<a href="leaderboard.html">рейтинг</a>)</p>'),0);}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function initLB(){let a=[];try{a=JSON.parse(localStorage.getItem('scores')||'[]')}catch(e){}
 a=a.sort((x,y)=>y.score-x.score).slice(0,10);
 document.getElementById('lb').innerHTML=a.length?a.map((r,i)=>'<tr><td>'+(i+1)+'</td><td><b>'+esc(r.name)+'</b></td><td>'+r.score+' / '+r.total+'</td><td class="sub">'+esc(r.at.slice(0,10))+'</td></tr>').join(''):'<tr><td>Әзірге нәтиже жоқ. <a href="quiz.html">Тестті өтіңіз!</a></td></tr>';}
const PAGES={leaderboard:initLB,'periodic-table':initPT,simulator:initSim,balance:initBal,history:initHist,quiz:initQuiz,calculator:initCalc,'ph-scale':initPH,glossary:initGloss,safety:initSafety};
document.addEventListener('DOMContentLoaded',()=>{
 const t=document.getElementById('theme'),r=document.documentElement;
 try{const s=localStorage.getItem('theme');if(s)r.dataset.theme=s;}catch(e){}
 if(t)t.onclick=()=>{const dark=r.dataset.theme==='dark'||(!r.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches),n=dark?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};
 const f=PAGES[document.body.dataset.page];if(f)f();});
