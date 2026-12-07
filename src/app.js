import {createScene} from './scene.js';

const paths={
 home:'M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10',
 book:'M12 6c-3-3-7-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Zm0 0v15',
 scan:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 7h3v3H7zm7 0h3v3h-3zM7 14h3v3H7zm7 0h1v1h-1zm3 0v3h-3m3-3h2m-2 5h2',
 cube:'M6 2H2v4m16-4h4v4M2 18v4h4m16-4v4h-4M12 5l6 3.5v7L12 19l-6-3.5v-7Zm0 7 6-3.5M6 8.5l6 3.5v7',
 family:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9v-2a6 6 0 0 1 12 0v2m3-9a3 3 0 1 0-2-5m2 9a5 5 0 0 1 5 5',
 arrow:'M4 12h15m-6-6 6 6-6 6',back:'M20 12H5m6-6-6 6 6 6',next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',
 close:'m6 6 12 12M6 18 18 6',check:'m5 12 4 4L19 6',lock:'M6 11h12v10H6zm3 0V7a3 3 0 0 1 6 0v4',
 play:'m8 4 12 8-12 8Z',pause:'M8 5v14m8-14v14',sound:'m11 4-6 5H2v6h3l6 5Zm5 4a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
 stop:'M6 6h12v12H6z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
 eyeoff:'m3 3 18 18M10 5a13 13 0 0 1 12 7 21 21 0 0 1-4 4M6 6a21 21 0 0 0-4 6s4 7 10 7c2 0 3-.5 4-1M10 10a3 3 0 0 0 4 4',
 plus:'M12 5v14M5 12h14',minus:'M5 12h14',reset:'M3 4v6h6M3 10a9 9 0 1 1 1 8',
 target:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M12 8v8m-4-4h8',
 sparkle:'m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z',
 info:'M12 16v-5m0-4v.1M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 trophy:'M7 3h10v7a5 5 0 0 1-10 0Zm10 2h4v3a4 4 0 0 1-4 4M7 5H3v3a4 4 0 0 0 4 4m5 3v6m-4 0h8',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',camera:'M8 5 6 8H2v13h20V8h-4l-2-3Zm8 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 university:'m2 8 10-6 10 6Zm2 3v8m5-8v8m6-8v8m5-8v8M2 22h20',heart:'M12 21 3 12a5 5 0 0 1 9-7 5 5 0 0 1 9 7Z'
};
const icon=(n)=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n]||paths.sparkle}"/></svg>`;
const btn=(action,n,label,classes='',extra='')=>`<button type="button" class="icon-btn ${classes}" data-action="${action}" aria-label="${label}" title="${label}" ${extra}>${icon(n)}</button>`;
export const logo=`<svg class="logo" viewBox="0 0 80 80" role="img" aria-label="Estrella Lectora"><path fill="#ffe4a6" d="m40 7 8.3 15.7 17.5 3-12.4 13 2.5 17.8L40 48.4l-15.9 8.1 2.5-17.8-12.4-13 17.5-3Z"/><path d="M32 30v3m16-3v3" stroke="#65586e" stroke-width="3" stroke-linecap="round"/><path d="M36 38q4 4 8 0" stroke="#65586e" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="28" cy="37" rx="3.5" ry="2" fill="#fac9dc"/><ellipse cx="52" cy="37" rx="3.5" ry="2" fill="#fac9dc"/><path d="M10 48q15-5 30 6 15-11 30-6v22q-15-4-30 5-15-9-30-5Z" fill="#bae9d8" stroke="#887893" stroke-width="2.2" stroke-linejoin="round"/><path d="M40 54v21M17 55q10-1 17 4m12 0q7-5 17-4" stroke="#887893" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
const star=(x,y,s=1,c='#ffe4a6')=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="m0-12 3.6 8 8.4 1-6.2 6 1.7 8.4L0 7.2-7.5 4.4-5.8-3l-6.2-1 8.4-1Z"/>`;
function art(type=0,cls=''){
 const stars=star(65,45,.7)+star(238,70,.55)+star(220,196,.5)+`<circle cx="90" cy="174" r="3" fill="#bbe9db"/><circle cx="251" cy="130" r="3" fill="#f5cbd9"/>`;
 let inner='';
 if(type===0)inner=`<ellipse cx="151" cy="225" rx="85" ry="13" fill="#617c6420"/><g class="floating"><ellipse cx="155" cy="160" rx="75" ry="62" fill="#d6bffa" transform="rotate(-20 155 160)"/><ellipse cx="155" cy="160" rx="105" ry="20" fill="none" stroke="#fbf2d6" stroke-width="13" transform="rotate(-25 155 160)"/><path d="M106 109q24-9 49 7 25-16 49-7v49q-25-8-49 9-25-17-49-9Z" fill="#fff8df" stroke="#8d9e82" stroke-width="2"/><path d="M155 116v51m-39-46q15-3 29 6m20 0q14-9 29-6" fill="none" stroke="#adb99f" stroke-width="2"/><circle cx="167" cy="66" r="22" fill="#ffe4a6"/><path d="M157 65v3m20-3v3m-15 7q5 4 10 0" fill="none" stroke="#77677e" stroke-width="2" stroke-linecap="round"/><path d="m182 52 16-5m-3 34 10 7m-48-47-6-7" fill="none" stroke="#e7c48c" stroke-width="2" stroke-linecap="round"/></g>`;
 if(type===1)inner=`<ellipse cx="151" cy="224" rx="95" ry="11" fill="#98745918"/><g class="floating"><path d="M58 200q1-54 48-68 17-78 75-35 20 14 25 49 32 8 42 54Z" fill="#bce9d9" stroke="#8abcae" stroke-width="2"/><path d="M78 193q23-28 48-25m63-50q-3 30 20 42" fill="none" stroke="#9ed2c1" stroke-width="2"/><circle cx="222" cy="181" r="3" fill="#635469"/><path d="m235 194 14 2" stroke="#635469" stroke-width="2" fill="none" stroke-linecap="round"/><path d="m127 134 9-9 7 8m13-20 8-6 7 11" stroke="#e0eacb" stroke-width="7" stroke-linecap="round"/></g>`;
 if(type===2)inner=`<ellipse cx="151" cy="225" rx="85" ry="12" fill="#84739815"/><g class="floating"><path d="m63 167 71-39 15-65 25 73 65 39-78-16-28 49 2-61Z" fill="#fff7e4" stroke="#c8b9d6" stroke-width="2"/><path d="m149 63 12 96 78 16m-104-28 39-11m-41 72 28-49" stroke="#c8b9d6" stroke-width="2" fill="none"/><path d="m62 85 33-24 54 2 64 24 25 58" stroke="#ac9cc1" stroke-width="2" stroke-dasharray="4 7" fill="none"/><g fill="#f4dfa1"><circle cx="62" cy="85" r="5"/><circle cx="95" cy="61" r="5"/><circle cx="149" cy="63" r="5"/><circle cx="213" cy="87" r="5"/><circle cx="238" cy="145" r="5"/></g></g>`;
 return `<svg class="${cls}" viewBox="0 0 300 270" aria-hidden="true">${stars}${inner}</svg>`;
}
const qr=`<svg class="qr" width="100" height="100" viewBox="0 0 100 100" aria-hidden="true"><path fill="#75637d" d="M4 4h28v28H4zm6 6v16h16V10Zm58-6h28v28H68zm6 6v16h16V10ZM4 68h28v28H4zm6 6v16h16V74ZM41 4h8v13h9v9H41zm0 35h18v9H49v9H39V39Zm28 2h9v9h9V39h9v26H78v-7H67ZM40 69h9v9h10v18H41v-9h9v-9H40Zm28 1h10v9h18v17H86v-9h-9v9h-9ZM4 41h10v9h16v9H4Zm54-10h9v9h-9ZM29 39h9v9h-9ZM58 55h9v10h-9Z"/></svg>`;
const pageTexts=[
 ['Un mundo en el papel','Una tarde, un pequeño lector abrió su cuaderno. En una hoja vacía dibujó un camino, una luna y una pregunta: ¿cuántos mundos caben en una página?'],
 ['Mirar despacio','Alguien vio una simple línea. Él imaginó una montaña. Descubrió que mirar con atención podía transformar lo cotidiano en una aventura.'],
 ['Un dibujo misterioso','El siguiente dibujo parecía un sombrero verde. Tenía una curva muy alta y una punta pequeña. ¿Sería de verdad un sombrero? El lector decidió investigar.'],
 ['Lo que hay dentro','Imaginó una gran serpiente descansando después de comer. Dentro se escondía un elefante de juguete. A veces, para comprender una historia, necesitamos mirar más allá de su forma.'],
 ['Una página de estrellas','Al caer la noche, el lector dibujó puntos luminosos. Unió uno con otro, despacio. Las líneas se convirtieron en alas que parecían moverse sobre la hoja.'],
 ['La aventura continúa','El ave de papel levantó sus alas. El lector cerró el cuaderno y sonrió: las mejores historias no terminan al cerrar un libro. Se quedan volando en nuestra imaginación.']
];
const scenes=['Un pequeño universo','El dibujo secreto','Estrellas de papel'];
const initial=()=>({read:[1,2],explored:[0],last:2,owned:true});
let progress=initial();
try{const saved=JSON.parse(localStorage.getItem('estrella-lectora-v1'));if(saved&&Array.isArray(saved.read)&&Array.isArray(saved.explored)){progress={read:[...new Set(saved.read.filter(x=>Number.isInteger(x)&&x>=1&&x<=6))],explored:[...new Set(saved.explored.filter(x=>Number.isInteger(x)&&x>=0&&x<=2))],last:Math.min(6,Math.max(1,Number(saved.last)||2)),owned:true};}}catch{}
const save=()=>{try{localStorage.setItem('estrella-lectora-v1',JSON.stringify(progress));}catch{}};
let screen='home',page=3,sceneIndex=1,ar=null,toastTimer,returnFocus=null,narrating=false;
const app=document.querySelector('#app'),modal=document.querySelector('#modal');
const pct=()=>Math.round(progress.read.length/6*100);
const nextPage=()=>[1,2,3,4,5,6].find(n=>!progress.read.includes(n))||1;
const nextScene=()=>[0,1,2].find(n=>!progress.explored.includes(n))??0;
const meter=()=>`<div class="meter"><span style="width:${pct()}%"></span></div><div class="meter-caption"><span>${progress.read.length}/6</span></div>`;
const ring=()=>`<div class="progress-ring" style="--progress:${pct()}%"><strong>${pct()}<span style="font-size:.5em">%</span></strong></div>`;
const cover=(big=false)=>big?`<div class="big-cover"><div class="cover-title"></div>${art(0,'cover-art')}</div>`:`<div class="cover">${art(0,'cover-art')}</div>`;
function notify(text){const t=document.querySelector('#toast');t.innerHTML=text.includes('disponible')?'Narración no disponible.':icon('check')+`<span class="sr-only">${text}</span>`;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3300);}
function shell(content){
 const active=screen==='family'?'family':'home';
 app.innerHTML=`<div class="shell"><aside class="rail">${logo}<nav aria-label="Navegación principal">${btn('home','home','Inicio',active==='home'?'active':'',active==='home'?'aria-current="page"':'')}${btn('family','family','Zona familiar',active==='family'?'active':'',active==='family'?'aria-current="page"':'')}</nav></aside><div class="workspace"><header class="topbar"><div class="brand">${logo}<div class="brand-name"><span>estrella</span><span>lectora.</span></div></div></header><main id="main" class="view" tabindex="-1">${content}</main></div></div>`;
}
const subhead=(title,sub='',back='home')=>`<div class="subhead">${back==='home'?'':btn(back,'back','Volver','ghost')}<div><h1>${title}</h1></div></div>`;
function home(){shell(`<div class="page-head"><h1>Biblioteca</h1></div><div class="home-grid minimal-home"><section class="hero"><div class="hero-orbit"></div><p class="eyebrow">Capítulo 1</p><h2>El Principito</h2>${btn('book','book','Abrir El Principito','primary large')}${art(0,'hero-art')}</section><section class="scan-card">${btn('scan','scan','Escanear el QR de mi libro','large')}<svg class="scan-art" viewBox="0 0 230 270" aria-hidden="true"><g transform="rotate(-13 120 140)"><rect x="40" y="35" width="145" height="200" rx="13" fill="#fff5e8"/><path d="M52 35v200" stroke="#e3cfd9" stroke-width="2"/><g transform="translate(74 105) scale(.82)">${qr}</g></g>${star(185,44,.9,'#b8e7d6')}${star(33,206,.6,'#e0c3f5')}</svg></section></div><div class="home-status" aria-label="Avance del capítulo"><div aria-label="${progress.read.length} de 6 páginas leídas">${icon('book')}<span>${progress.read.length}/6</span></div><div aria-label="${progress.explored.length} de 3 escenas exploradas">${icon('cube')}<span>${progress.explored.length}/3</span></div></div>`);}
function book(){shell(`${subhead('El Principito')}<section class="book-overview">${cover(true)}<div class="book-details"><p class="eyebrow">Capítulo 1</p><div class="duo-metrics"><div aria-label="Páginas leídas">${icon('book')} ${progress.read.length}/6</div><div aria-label="Escenas exploradas">${icon('cube')} ${progress.explored.length}/3</div></div></div></section><div class="route">${[0,1,2].map((n)=>{const start=n*2+1,read=progress.read.includes(start)&&progress.read.includes(start+1);return `<section class="stop"><div class="stop-art">${art(n)}<span class="page-number">${start}–${start+1}</span></div><div class="stop-body"><span class="check-dot" aria-label="${read?'Páginas leídas':'Páginas pendientes'}">${icon(read?'check':'book')}</span><div class="action-row">${btn('read:'+start,'book',read?`Releer páginas ${start} y ${start+1}`:`Leer páginas ${start} y ${start+1}`,'mint')}</div></div></section>`;}).join('')}</div>`);}
function reader(){const n=pageTexts[page-1];shell(`<div class="reader">${subhead('El Principito','','book')}<article class="reading-card"><div class="reading-art" style="background:${['var(--mint)','var(--peach)','var(--lavender)'][Math.floor((page-1)/2)]}">${art(Math.floor((page-1)/2))}</div><p class="eyebrow">${page}/6 · Muestra</p><h2>${n[0]}</h2><p class="story">${n[1]}</p><div class="reading-foot">${page>1?btn('prev-page','prev','Página anterior','ghost'):'<span class="control-spacer"></span>'}<div class="page-dots" aria-label="Página ${page} de 6">${[1,2,3,4,5,6].map(i=>`<i class="${i===page?'current':''}"></i>`).join('')}</div>${btn('read-next',page===6?'check':'next',page===6?'Terminar lectura':'Página leída y siguiente','primary large')}</div></article><div class="reader-tools">${btn('narrate','sound','Escuchar esta página','ghost')}${btn('ar:'+Math.floor((page-1)/2),'cube','Explorar la escena de esta página','lavender')}</div></div>`);}
function scan(){shell(`<div class="scanner">${subhead('Escanear')}<div class="scanner-window"><div class="sample-book">${art(0)}${qr}</div><div class="scan-brackets"></div></div><div class="scan-controls">${btn('recognize','scan','Probar con el libro de ejemplo','primary large')}</div><p class="tiny-note">Escaneo de muestra</p></div>`);}
function ready(){shell(`<div class="scanner">${subhead('El Principito')}<section class="ready-card"><span class="found-check" aria-label="Libro encontrado">${icon('check')}</span>${cover()}${btn('book','arrow','Abrir el libro encontrado','primary large')}</section></div>`);}
function arScreen(){shell(`${subhead('AR','','reader')}<div class="ar-view"><div class="ar-stage" id="ar-stage"><span class="ar-label">Demo AR</span><div class="ar-top-actions">${btn('narrate','sound','Escuchar la escena','small')}</div><div class="ar-controls" id="ar-controls"></div></div></div>`);
 try{ar=createScene(document.querySelector('#ar-stage'),sceneIndex);ar.place();arControls();}catch{document.querySelector('#ar-stage').insertAdjacentHTML('beforeend','<p class="empty-webgl">Vista 3D no disponible.</p>');document.querySelector('#ar-controls').innerHTML=btn('book','back','Volver al libro','primary');}
}
function arControls(){document.querySelector('#ar-controls').innerHTML=`${btn('animate','pause','Pausar animación')}${sceneIndex===1?btn('reveal','eye','Revelar el elefante','peach'):''}${btn('finish-ar','check','Terminar experiencia','primary large')}`;}
function family(){shell(`${subhead('Familias')}<div class="family-grid"><section class="report-card">${ring()}<div><p class="eyebrow">Lectura</p><h2>${progress.read.length}/6</h2><p>Última página: ${progress.last}</p></div></section><section class="stats-card"><div class="stat">${icon('cube')}<div><strong>${progress.explored.length}/3</strong><span>Escenas AR</span></div></div><div class="stat">${icon('trophy')}<div><strong>${progress.read.length===6?'1/1':'0/1'}</strong><span>Capítulos</span></div></div></section></div><div class="family-bottom"><div class="action-row">${btn('reset-demo','reset','Reiniciar demostración','peach')}</div></div>`);}
function achievement(){shell(`<div class="celebration">${logo}<h1>¡Capítulo completo!</h1><div class="action-row">${btn('home','home','Volver al inicio','ghost large')}</div></div>`);}
function go(to){stopNarration();ar?.dispose();ar=null;screen=to;({home,book,reader,scan,ready,ar:arScreen,family,achievement}[to]||home)();window.scrollTo({top:0,behavior:'instant'});if(to!=='home')document.querySelector('#main').focus({preventScroll:true});}
function openModal(title,body){returnFocus=document.activeElement;modal.innerHTML=`<div class="modal-head"><h2 id="modal-title">${title}</h2>${btn('close-modal','close','Cerrar','ghost small')}</div><div class="modal-body">${body}</div>`;modal.showModal();}
modal.addEventListener('close',()=>returnFocus?.isConnected&&returnFocus.focus());
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});
function familyGate(){openModal('Familias',`<div class="modal-logo">${logo}</div><form id="family-form"><label for="demo-key">Contraseña demo</label><input id="demo-key" type="password" placeholder="Escribe cualquier palabra" autocomplete="off" required aria-describedby="key-note"><p class="tiny-note" id="key-note">No uses una contraseña real.</p><div class="action-row"><button class="icon-btn primary" type="submit" aria-label="Entrar al reporte familiar" title="Entrar al reporte familiar">${icon('arrow')}</button></div></form>`);setTimeout(()=>document.querySelector('#demo-key')?.focus(),50);}
document.addEventListener('submit',e=>{if(e.target.id==='family-form'){e.preventDefault();if(!document.querySelector('#demo-key').value.trim())return;document.querySelector('#demo-key').value='';modal.close();go('family');}});
function stopNarration(){if('speechSynthesis'in window)window.speechSynthesis.cancel();narrating=false;}
function narrate(){if(!('speechSynthesis'in window)){notify('La narración no está disponible en este navegador.');return;}if(narrating){stopNarration();updateAudioButtons(false);return;}const text=screen==='reader'?pageTexts[page-1].join('. '):['Un libro puede guardar un pequeño universo. Gira tu planeta y deja volar la imaginación.','¿Parece un sombrero? Toca el ojo y descubre el elefante que se esconde dentro de la serpiente.','Une las estrellas con la imaginación. Cada punto puede ser el comienzo de una nueva historia.'][sceneIndex];const utterance=new SpeechSynthesisUtterance(text);utterance.lang='es-MX';utterance.rate=.88;utterance.onend=utterance.onerror=()=>{narrating=false;updateAudioButtons(false);};window.speechSynthesis.speak(utterance);narrating=true;updateAudioButtons(true);}
function updateAudioButtons(playing){document.querySelectorAll('[data-action="narrate"]').forEach(b=>{b.innerHTML=icon(playing?'stop':'sound');b.setAttribute('aria-label',playing?'Detener narración':'Escuchar');b.title=b.getAttribute('aria-label');});}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const a=b.dataset.action;
 if(['home','book','scan'].includes(a)){go(a);return;}
 if(a.startsWith('read:')){page=Number(a.split(':')[1]);go('reader');return;}
 if(a.startsWith('ar:')){sceneIndex=Number(a.split(':')[1]);go('ar');return;}
 if(a==='family'){familyGate();return;}
 if(a==='continue'){page=nextPage();go('reader');return;}
 if(a==='explore'){sceneIndex=nextScene();go('ar');return;}
 if(a==='prev-page'){page=Math.max(1,page-1);go('reader');return;}
 if(a==='read-next'){const newlyRead=!progress.read.includes(page);if(newlyRead){progress.read.push(page);progress.last=page;save();}if(page===6){go(newlyRead&&progress.read.length===6?'achievement':'book');}else{page++;go('reader');}return;}
 if(a==='recognize'){progress.owned=true;save();go('ready');return;}
 if(a==='close-modal'){modal.close();return;}
 if(a==='narrate'){narrate();return;}
 if(a==='animate'){const playing=ar?.toggleAnimation();b.innerHTML=icon(playing?'pause':'play');b.setAttribute('aria-label',playing?'Pausar animación':'Reproducir animación');b.title=b.getAttribute('aria-label');return;}
 if(a==='reveal'){const shown=ar?.toggleReveal();b.innerHTML=icon(shown?'eyeoff':'eye');b.setAttribute('aria-label',shown?'Ocultar elefante':'Revelar el elefante');b.title=b.getAttribute('aria-label');return;}
 if(a==='finish-ar'){const wasSeen=progress.explored.includes(sceneIndex);if(!wasSeen){progress.explored.push(sceneIndex);save();}go('reader');notify(wasSeen?'Siempre puedes volver a imaginar.':'¡Nueva escena explorada!');return;}
 if(a==='reset-demo'){openModal('¿Reiniciar avance?',`<p>Volver a 2/6 páginas y 1/3 escenas.</p><div class="action-row">${btn('confirm-reset','check','Confirmar reinicio','primary')}</div>`);return;}
 if(a==='confirm-reset'){progress=initial();save();modal.close();go('family');notify('Todo listo para una nueva aventura.');return;}
});
go('home');
