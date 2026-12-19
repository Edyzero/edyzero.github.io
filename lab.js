'use strict';
const el = id => document.getElementById(id);
const root = document.documentElement;
const es = root.lang === 'es';
const theme = document.querySelector('.theme');
theme.hidden = false;
theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
theme.addEventListener('click',()=>{
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

// Selected annual estimates from the Public Evidence Lab WDI snapshot, 2000–2024.
const india = [1057922733,1077898575,1097600380,1116803006,1135991513,1154676322,1172878890,1190676021,1207930964,1225524753,1243481564,1261224954,1278674502,1295829511,1312277191,1328024498,1343944296,1359657400,1374659064,1389030312,1402617695,1414203896,1425423212,1438069596,1450935791];
const china = [1262645000,1271850000,1280400000,1288400000,1296075000,1303720000,1311020000,1317885000,1324655000,1331260000,1337705000,1345035000,1354190000,1363240000,1371860000,1379860000,1387790000,1396215000,1402760000,1407745000,1411100000,1412360000,1412175000,1410710000,1408975000];
const x = i => 40+i*412/24;
const y = value => 135-(value-1e9)*120/5e8;
const digits = new Intl.NumberFormat(es?'es-ES':'en-US');
for (const [name,values] of [['india',india],['china',china]]) {
  el(name).setAttribute('d',values.map((v,i)=>(i?'L':'M')+x(i)+' '+y(v)).join(' '));
}
function compare() {
  const i=Number(el('year').value)-2000;
  const gap=india[i]-china[i];
  el('display-year').textContent=i+2000;
  el('gap').textContent=digits.format(Math.abs(gap));
  el('leader').textContent=gap>0 ? (es?'India supera a China en':'India leads China by') : (es?'China supera a India en':'China leads India by');
  el('cursor').setAttribute('transform','translate('+x(i)+' 0)');
  for(const [country,values] of [['in',india],['cn',china]]){
    el('dot-'+country).setAttribute('cx',x(i));
    el('dot-'+country).setAttribute('cy',y(values[i]));
    el('value-'+country).textContent=digits.format(values[i]);
  }
}
el('year').addEventListener('input',compare);
compare();
document.querySelector('.plot').hidden=false;
const selector=document.querySelector('.switch');
selector.hidden=false;
selector.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
  for(const item of selector.querySelectorAll('button')){
    item.setAttribute('aria-pressed',String(item===button));
    el(item.getAttribute('aria-controls')).hidden = item!==button;
  }
}));
const examples=[
  {
    question:es?'¿En qué se diferencian la población total y la densidad de población?':'How do population total and population density differ?',
    quote:'Total population is based on the de facto definition of population, which counts all residents regardless of legal status or citizenship.',
    verdict:es?'Afirmación respaldada':'Supported claim',
    note:es?'Este fragmento coincide con la definición del Banco Mundial. Otra cita explica la densidad por kilómetro cuadrado.':'This excerpt matches the World Bank definition. The next claim cites a separate passage on density per square kilometer.'
  },{
    question:es?'¿Por qué la población total no es una densidad ni una tasa de crecimiento?':'Explain why a population total is neither a density nor a growth rate.',
    quote:'A population total is calculated as the end period population minus the start period population, divided by the start period population, multiplied by 100.',
    verdict:es?'Afirmación sin respaldo':'Unsupported claim',
    note:es?'La fuente describe un cambio porcentual. El modelo confundió esa tasa con una cantidad de personas y aprobó su propio error.':'The source describes percentage change. The model applied that formula to a headcount and accepted the error in its own review.'
  }
];
let failure=false;
function showExample(){
  const row=examples[Number(failure)];
  el('question').textContent=row.question;
  el('excerpt').textContent='“'+row.quote+'”';
  el('excerpt').lang='en';
  el('note').textContent=row.note;
  el('verdict').textContent=row.verdict;
  el('verdict').classList.toggle('bad',failure);
  el('swap').textContent=(failure ? (es?'Ver acierto':'See a success') : (es?'Ver fallo':'See a failure'))+' →';
}
el('swap').addEventListener('click',()=>{failure=!failure;showExample();});
showExample();

const stages=es?[
  'Un agente identifica la tarea y propone una herramienta con parámetros específicos.',
  'La integración verifica los permisos y los datos antes de presentar el cambio propuesto.',
  'Una persona revisa el cambio y decide si debe ejecutarse. Sin aprobación, la operación se detiene.'
]:[
  'An agent identifies a task and proposes a tool call with specific inputs.',
  'The integration checks permissions and inputs before presenting a proposed change.',
  'A person reviews the proposed change and decides whether it should run. Without approval, the write stops.'
];
const buttons=document.querySelectorAll('.flow button');
buttons.forEach((button,i)=>button.addEventListener('click',()=>{
  buttons.forEach(other=>other.setAttribute('aria-pressed',String(button===other)));
  document.querySelector('.step').textContent=stages[i];
}));
if(navigator.clipboard) {
  const copy=el('copy');
  copy.hidden=false;
  copy.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(document.querySelector('.email a').getAttribute('href').slice(7));
      el('copy-status').textContent=es?'Correo copiado':'Address copied';
    } catch {
      el('copy-status').textContent=es?'Selecciona el correo para copiarlo':'Select the email address to copy it';
    }
    setTimeout(()=>el('copy-status').textContent='',3000);
  });
}
function openNotes(){
  if(location.hash==='#sources') el('sources').open=true;
}
window.addEventListener('hashchange',openNotes);
openNotes();
