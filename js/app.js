const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],C=CONFIG,R=(a,b)=>a+Math.random()*(b-a);
const song=$('#song'),voice=$('#voice');
const smallScreen=matchMedia('(max-width: 700px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const lightMode=()=>smallScreen.matches||reduced.matches||Boolean(navigator.connection&&navigator.connection.saveData);
const effectsAllowed=()=>!document.hidden&&!reduced.matches;
const audioVersion='6';
function mediaURL(path){const u=new URL(path,document.baseURI);if(u.protocol==='http:'||u.protocol==='https:')u.searchParams.set('v',audioVersion);return u.href}
const LR='assets/lirios/',EMO='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
const fecha=new Date(C.inicio).toLocaleDateString('es-CO',{day:'numeric',month:'long',year:'numeric'});
$('#bmsg').textContent=C.espera;

/* ---------- efectos ---------- */
const E=['❤️','💗','💙','💖','🌸','✨'];
const part=(lil=.3)=>{const e=document.createElement('i');e.className='fx';
 if(Math.random()<lil){const im=new Image();im.src=LR+(Math.random()<.65?'flor-rojo':'flor-azul')+'.svg';im.style.width=R(30,58)+'px';e.append(im)}
 else{e.textContent=E[R(0,E.length)|0];e.style.fontSize=R(16,32)+'px'}return e};
// brotan del regalo: suben en abanico y caen
function fountain(x,y,n){if(!effectsAllowed())return;n=lightMode()?Math.min(n,14):n;for(let i=0;i<n;i++)setTimeout(()=>{const e=part(.45);e.style.left=x+'px';e.style.top=y+'px';document.body.append(e);
 const dx=R(-.55,.55)*innerWidth,up=R(.18,.55)*innerHeight,r=R(-260,260);
 e.animate([{transform:'translate(-50%,-50%) scale(.2)',easing:'cubic-bezier(.2,.7,.4,1)'},{transform:`translate(calc(-50% + ${dx*.6}px),${-up}px) rotate(${r/2}deg) scale(1)`,offset:.42,easing:'cubic-bezier(.5,0,.8,.5)'},{transform:`translate(calc(-50% + ${dx}px),${innerHeight-y+60}px) rotate(${r}deg)`}],{duration:R(2200,3400),fill:'forwards'}).onfinish=()=>e.remove()},i*28)}
// caen desde arriba
function rain(n,gap){if(!effectsAllowed())return;n=lightMode()?Math.min(n,10):n;for(let i=0;i<n;i++)setTimeout(()=>{const e=part(.35);e.style.left=R(0,95)+'vw';e.style.top='-70px';document.body.append(e);
 e.animate([{transform:'translate(0,0)'},{transform:`translate(${R(-70,70)}px,${innerHeight+140}px) rotate(${R(-300,300)}deg)`}],{duration:R(2600,4600),easing:'ease-in'}).onfinish=()=>e.remove()},i*gap)}
function burst(x,y,n=8,r=90,up=0){if(!effectsAllowed())return;n=lightMode()?Math.min(n,6):n;for(let i=0;i<n;i++){const e=document.createElement('i'),a=R(0,6.28),d=R(30,r);e.className='fx';e.textContent=E[R(0,E.length)|0];e.style.cssText=`left:${x}px;top:${y}px;font-size:${R(12,24)}px`;document.body.append(e);e.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d+60-up}px)) rotate(${R(-200,200)}deg)`,opacity:0}],{duration:R(900,1700),easing:'ease-out'}).onfinish=()=>e.remove()}}
function drop(c,t){if(!effectsAllowed()||document.querySelectorAll('.fx').length>(lightMode()?16:40))return;const e=document.createElement('i'),s=R(.7,1.4);e.className='fx '+c;e.textContent=t||(c=='hrt'?['❤️','💗','💙'][R(0,3)|0]:'');e.style.cssText=`left:${R(0,100)}vw;top:-30px;color:hsl(${R(345,360)},85%,${R(50,72)}%)`;document.body.append(e);e.animate([{transform:`translate(0,0) rotate(0) scale(${s})`},{transform:`translate(${R(-80,80)}px,${innerHeight+40}px) rotate(${R(180,600)}deg) scale(${s})`}],{duration:R(5e3,9e3),easing:'linear'}).onfinish=()=>e.remove()}
addEventListener('pointerdown',e=>{if(!e.target.closest('button,input,canvas,#pl,#vbar'))burst(e.clientX,e.clientY,lightMode()?2:6,70)},{passive:true});

/* ---------- lirios editoriales, a partir del diseno elegido ---------- */
const floral=(cls,side,blue=false)=>`<img class="floral ${cls}" src="${LR}rocio-${side}${blue?'-azul':''}.webp" alt="" aria-hidden="true">`;
$('#gift').insertAdjacentHTML('afterbegin',floral('flower-left','izq')+floral('flower-right','der',true));
$('#bg').insertAdjacentHTML('beforeend',floral('flower-left page-floral','izq')+floral('flower-right page-floral','der',true)+'<b class="shoot"></b><b class="shoot s2"></b>'+Array.from({length:lightMode()?6:18},()=>`<em class="ff" style="left:${R(0,100)}%;top:${R(35,95)}%;animation-delay:${-R(0,8)}s"></em>`).join(''));
for(let i=0;i<(lightMode()?24:70);i++){const s=document.createElement('i');s.style.cssText=`left:${R(0,100)}%;top:${R(0,52)}%;animation-delay:${R(0,3)}s;scale:${R(.6,1.7)}`;$('#stars').append(s)}

/* ---------- fase 1 → fase 2 ---------- */
const amb=setInterval(()=>drop(['pet','pet','hrt','dot'][R(0,4)|0]),lightMode()?1800:740);
$('#giftbtn').onclick=()=>{const g=$('#gift');if(g.classList.contains('open'))return;g.classList.add('open');
 // Start within the real tap, never inside the animation or a timer.
 play();
 const r=$('#giftbtn').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height*.46;
 if(reduced.matches){start();return}
 setTimeout(()=>{fountain(x,y,42);rain(32,70)},lightMode()?650:1050);
 setTimeout(()=>$('#blank').classList.add('on'),lightMode()?1700:3300);
 setTimeout(start,lightMode()?2800:5500)};
let started=false;
function start(){if(started)return;started=true;clearInterval(amb);$('#gift').remove();$('#page').hidden=false;window.scrollTo({top:0,behavior:'instant'});setTimeout(()=>$('#blank').classList.remove('on'),100);setInterval(()=>drop('pet'),lightMode()?2600:1400);tick();setInterval(()=>{if(!document.hidden)tick()},1000);grow();raspa();syncMini();}

/* ---------- secciones ---------- */
const ph=s=>`<div class="ph">${s?`<img src="${s}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}</div>`;
const S=(id,h,b,x='')=>`<section id="${id}" class="rv ${x}">${h?`<h2>${h}</h2>`:''}${b}</section>`;
const cnt=(id,l)=>`<div class="card cnt" id="${id}">${l.map(t=>`<div><b>0</b><span>${t}</span></div>`).join('')}</div>`;
const candles=[62,81,100,119,138].map(x=>`<g class="cd"><rect x="${x-14}" y="40" width="28" height="44" fill="transparent"/><rect x="${x-2}" y="58" width="4" height="22" fill="#f3e3c3"/><ellipse class="fl" cx="${x}" cy="52" rx="4" ry="7" fill="#ffb938"/></g>`).join('');
const cake=`<svg viewBox="0 0 200 170"><ellipse cx="100" cy="158" rx="92" ry="9" fill="#000" opacity=".35"/><rect x="30" y="112" width="140" height="44" rx="8" fill="#7a1230"/><rect x="48" y="80" width="104" height="36" rx="8" fill="#b02049"/><path d="M48 90q13 14 26 0t26 0t26 0t26 0V84H48Z" fill="#fff1e0"/><path d="M30 122q17 14 35 0t35 0t35 0t35 0v-8H30Z" fill="#fff1e0"/>${candles}</svg>`;
const bars='<b></b>'.repeat(7);
const ornament=`<svg class="hero-ornament" viewBox="0 0 280 43" aria-hidden="true"><path d="M8 24C41 0 78 37 119 27M272 24C239 0 202 37 161 27M21 30C55 10 84 39 122 31M259 30C225 10 196 39 158 31" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/><path d="M140 36C128 25 118 18 121 9C124 0 135 3 140 12C145 3 156 0 159 9C162 18 152 25 140 36Z" fill="none" stroke="#fff0d0" stroke-width="1.65"/><circle cx="140" cy="37" r="2.5" fill="#f9d9a0"/></svg>`;
const envelope=`<svg viewBox="0 0 150 100" aria-hidden="true" class="envelope-icon"><defs><linearGradient id="paper" x2=".85" y2="1"><stop stop-color="#f9e0c3"/><stop offset="1" stop-color="#b88a71"/></linearGradient></defs><rect x="6" y="9" width="138" height="82" rx="6" fill="url(#paper)" stroke="#edc796"/><path d="M8 89L66 43Q75 37 84 43L142 89" fill="#e8c3a4" stroke="#b18a70"/><path d="M7 12L67 60Q75 66 83 60L143 12" fill="#f2d5b7" stroke="#bb967a"/><circle cx="75" cy="60" r="12" fill="#8a1831" stroke="#c55b61" stroke-width="1.4"/><path d="M75 65C60 54 72 50 75 57C78 50 90 54 75 65Z" fill="none" stroke="#f5c7b4"/></svg>`;
const IP='<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',IZ='<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
const player=`<div id="pl"><div class="cv"><img class="fallback-cover" src="assets/portada-romantica.webp" alt="" decoding="async"><img id="pcv" alt="Portada de la canción" decoding="async" hidden></div>
<div class="meta"><div><b id="ptt"></b><span id="par"></span></div><button id="like" aria-label="Me gusta">🤍</button></div>
<input id="seek" type="range" min="0" max="1000" value="0" aria-label="Avance de la canción" disabled><div class="tm"><span id="t0">0:00</span><span id="t1">0:00</span></div>
<div class="ctl"><button id="prev" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M5 4h2.5v16H5zM20 4v16L8.5 12z"/></svg></button><button id="pb" aria-label="Reproducir o pausar">${IP}</button><button id="next" aria-label="Siguiente"><svg viewBox="0 0 24 24"><path d="M16.500 4H19v16h-2.500zM4 4l11.500 8L4 20z"/></svg></button></div><div class="audio-feedback"><p id="perr" role="status" aria-live="polite"></p><button type="button" id="retryAudio" hidden>Reintentar canción</button></div></div>`;
const G='assets/jardin/';
const gardenPlants=[ [G+'lavanda.svg',72,70,-12],[G+'rosa-vino.svg',60,105,-7],[LR+'flor-azul.svg',87,120,8],[G+'margarita.svg',55,88,-9],[G+'tulipan-rojo.svg',78,86,5],[G+'cosmos.svg',65,94,-5],[LR+'flor-rojo.svg',98,138,0],[G+'rosa-azul.svg',70,106,9],[G+'girasol.svg',89,103,-5],[G+'tulipan-azul.svg',62,85,9],[G+'lavanda.svg',76,66,-8],[G+'margarita.svg',56,81,12] ];
/* ---------- cierre: corona de flores que florecen alrededor del corazón ---------- */
const F='assets/cierre/';
const finalFlowers=[
 [F+'lirio-rojo-alto.webp',20,35,32,-12,0,3],
 [F+'lirio-azul-alto.webp',80,35,30,12,.12,3],
 [F+'lirio-rojo-bajo.webp',16,64,25,-12,.30,4],
 [F+'lirio-azul-bajo.webp',83,63,29,8,.42,4],
 [G+'rosa-vino.svg',31,73,21,-13,.58,5],
 [G+'rosa-azul.svg',69,73,20,12,.72,5],
 [G+'rosa-vino.svg',42,78,14,-7,.90,6],
 [G+'rosa-azul.svg',58,78,13,9,1.03,6],
 [G+'cosmos.svg',24,85,10,-15,1.16,6],
 [G+'cosmos.svg',76,85,10,13,1.27,6],
 [LR+'flor-rojo.svg',12,49,12,-15,1.06,2],
 [LR+'flor-azul.svg',89,49,12,15,1.17,2]
];
const finalHeart=`<svg class="final-heart-svg" viewBox="0 0 360 330" aria-hidden="true"><defs>
<radialGradient id="heart-fill" cx=".5" cy=".25" r=".8"><stop stop-color="#f5a0a3"/><stop offset=".27" stop-color="#b93660"/><stop offset=".7" stop-color="#731934"/><stop offset="1" stop-color="#400c26"/></radialGradient>
<linearGradient id="heart-edge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff2cb"/><stop offset=".25" stop-color="#f5c887"/><stop offset=".54" stop-color="#aa5d4d"/><stop offset=".77" stop-color="#ffedbf"/><stop offset="1" stop-color="#d68a58"/></linearGradient>
<linearGradient id="heart-light" x1="0" y1="0" x2=".65" y2="1"><stop stop-color="#fff9e6" stop-opacity=".8"/><stop offset="1" stop-color="#fff9e6" stop-opacity="0"/></linearGradient>
<path id="heart-shape" d="M180 305C143 267 37 200 22 119C7 40 89 9 139 43Q164 59 180 88Q196 59 221 43C271 9 353 40 338 119C323 200 217 267 180 305Z"/>
<clipPath id="heart-clip"><use href="#heart-shape"/></clipPath>
</defs><use href="#heart-shape" fill="url(#heart-fill)" stroke="#ffb871" stroke-opacity=".2" stroke-width="13"/><use href="#heart-shape" fill="url(#heart-fill)" stroke="url(#heart-edge)" stroke-width="3.3"/>
<g clip-path="url(#heart-clip)"><path d="M43 91C57 50 103 39 140 72" stroke="url(#heart-light)" fill="none" stroke-width="10" stroke-linecap="round"/><path d="M183 260C231 210 277 185 303 133" stroke="#ffdea1" opacity=".17" fill="none" stroke-width="1.5"/><path d="M65 170Q162 110 291 161" fill="none" stroke="#ffe6b1" opacity=".25" stroke-width="1.4"/>
<g fill="#ffe6b1" opacity=".8"><circle cx="87" cy="159" r="1.9"/><circle cx="139" cy="134" r="1.1"/><circle cx="200" cy="202" r="2"/><circle cx="252" cy="111" r="1.4"/><circle cx="173" cy="184" r="1"/><circle cx="279" cy="172" r="1.5"/><path d="M233 141l2.7 7.3 7.3 2.7-7.3 2.7-2.7 7.3-2.7-7.3-7.3-2.7 7.3-2.7Z"/></g></g></svg>`;
const finale=`<div class="final-ornament">${ornament}</div><h2>Te amo más allá de las palabras</h2><div class="final-goldline" aria-hidden="true"><i></i>✦<i></i></div><div class="finale-garden" role="img" aria-label="Un corazón latiendo rodeado de lirios rojos y azules y rosas que florecen"><div class="final-halo" aria-hidden="true"></div><div class="final-core"><div class="final-heart-pulse">${finalHeart}</div></div>${finalFlowers.map(([src,x,y,w,r,d,z])=>`<span class="final-flower" style="--x:${x}%;--y:${y}%;--w:${w}%;--r:${r}deg;--delay:${d}s;--z:${z}"><img src="${src}" alt="" loading="lazy" decoding="async" draggable="false"></span>`).join('')}${[[37,26],[62,20],[6,33],[94,32],[35,58],[66,57],[50,13],[7,77],[93,78],[52,67]].map(([x,y],i)=>`<span aria-hidden="true" class="final-spark" style="--x:${x}%;--y:${y}%;--delay:${i*.16}s">✦</span>`).join('')}</div><p class="final-sign">Te amo mucho, ${C.nombre}</p><div class="final-ornament final-ornament-bottom">${ornament}</div>`;
$('#wrap').innerHTML='<div id="mainContent" class="content">'+
S('hero',0,`<div class="welcome-ornament">${ornament}</div><h1>Para ti, ${C.nombre}</h1><p class="sub"><span>Tú eres mi todo, mi amor</span></p><div class="msgs">${C.mensajes.map((m,i)=>`<p class="msg-${i+1}">${m}</p>`).join('')}</div><div class="gold-star" aria-hidden="true"><i></i>✦<i></i></div>`,'hero')+
S('carta','Una carta para ti',`<div class="card carta">${C.carta.map(p=>`<p>${p}</p>`).join('')}<div class="letter-end">${ornament}<p class="sig">${C.firma}</p></div></div>`)+
S('voz','Escúchame',`<button id="vb"><span class="pi">▶</span><span class="bars">${bars}</span><span id="vt">Toca para escuchar mi voz</span></button><div id="vbar"><div id="vp"></div></div>`)+
S('porque','Por qué te amo',`<div class="why">${C.porque.map(([e,t])=>`<div class="card"><b>${e}</b>${t}</div>`).join('')}</div>`)+
S('jardin','Un jardín creció solo para ti',`<div class="garden" role="img" aria-label="Jardín animado con lirios, rosas, tulipanes, lavanda, margaritas, cosmos y girasoles"><div class="garden-earth"></div>${gardenPlants.map(([src,h,w,r],i)=>`<div class="gl" style="--d:${i*.16}s;--height:${h}%;--flower-width:${w}px;--lean:${r}deg"><div class="plant-stem"><i></i><i></i></div><img src="${src}" alt="" loading="lazy" decoding="async"></div>`).join('')}</div><p class="garden-note">Cada flor guarda un poquito del amor que siento por ti.</p><button class="btn garden-replay" type="button" id="regrow">Volver a florecer</button>`)+
S('fotos','Mi razón de sonreír',`<div class="card pics">${C.fotos.map(ph).join('')}</div>`)+
S('c1','Desde que te amo',`${cnt('c1b',['Días','Horas','Min','Seg'])}<p class="cap">el tiempo que llevo amándote, desde el ${fecha}</p>`)+
S('c2','Falta poco para tu día',`${cnt('c2b',['Días','Horas','Min','Seg'])}<p id="hoy" hidden>¡Hoy es tu cumpleaños! 🎂</p>`)+
S('cita','Nuestra cita ideal',`<ol class="plan">${C.cita.map(([e,t])=>`<li class="card"><b>${e}</b>${t}</li>`).join('')}</ol>`)+
S('pastel','Pide un deseo',`<div class="cake">${cake}<p>Toca las velas para apagarlas</p><div id="wish">Pide un deseo ✨</div><p><button class="btn" id="relit">Volver a encender</button></p></div>`)+
S('cup','Cupones para ti',`<div class="cp">${C.cupones.map(([e,t])=>`<button class="cpn"><b>${e}</b>${t}<small>Toca para canjear</small></button>`).join('')}</div>`)+
S('viaje','Nuestro viaje soñado',`<div class="tk"><div class="m"><small>BOLETO ✈ DE AMOR</small><h4>Tokio, Japón</h4><small>Pasajeros: ${C.nombre} &amp; Angelo<br>Salida: algún día, muy pronto</small></div><div class="s">東京<br>TYO</div></div>`)+
S('sue','Tus sueños y nuestros planes',`<div class="dr">${C.suenos.map(([e,t])=>`<div class="card"><b>${e}</b>${t}</div>`).join('')}</div>`)+
S('prom','Mis promesas para ti',`<div class="why">${C.promesas.map(t=>`<button class="card prm"><b>🤍</b>${t}</button>`).join('')}</div><p class="cap">Toca cada una para sellarla</p>`)+
S('frasco','Un frasco de te quieros',`<button id="jar" aria-label="Sacar un mensaje del frasco"><i></i><span>💗💙❤️<br>💖❤️💗💙<br>❤️💙💖❤️</span></button><p id="jt">Toca el frasco y saca uno</p>`)+
S('rasp','Raspa y descubre',`<div class="sc"><p>${C.sorpresa}</p><canvas id="scv"></canvas></div><p class="cap">Pasa el dedo por encima</p>`)+
S('sob','Ábreme cuando...',`<p class="mood-intro">Un pequeño refugio para cada uno de tus días. Elige la carta que necesites hoy.</p><div class="dr mood-grid">${C.sobres.map(([t],i)=>`<button type="button" class="env" aria-expanded="false" aria-controls="em">${envelope.replace('id="paper"','id="paper'+i+'"').replace('url(#paper)','url(#paper'+i+')')}<span>Cuando ${t}</span><small>ABRIR CARTA</small></button>`).join('')}</div><p id="em-hint" class="cap">Toca un sobre para descubrir tus palabras.</p><article id="em" class="mood-letter" aria-live="polite" hidden><div class="mood-letter-top"><span>DE ANGELO · PARA ${C.nombre.toUpperCase()}</span><button type="button" id="em-close" aria-label="Cerrar carta">×</button></div><h3 id="em-title"></h3><div class="mood-body" id="em-body"></div><div class="mood-sign">Con todo mi amor, Angelo ${ornament}</div></article>`)+
S('abr','',`<button class="hugb" id="hug">Necesito un abrazo 🤗</button>`)+
S('fin','',finale,'fin')+'</div><aside id="musicPanel" aria-label="Panel de música"><div class="music-sticky"><p class="music-kicker">PARA TI, CON AMOR</p><h2>Nuestra canción</h2>'+player+'<div class="music-letter-art" aria-hidden="true">'+envelope.replace('id="paper"','id="paperMusic"').replace('url(#paper)','url(#paperMusic)')+'</div><p class="music-caption">Una melodía para acompañar cada momento.</p><div class="gold-star" aria-hidden="true"><i></i>✦<i></i></div></div></aside>';

/* ---------- interacción ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});
function grow(){$$('.rv').forEach(e=>io.observe(e))}
$('#regrow').onclick=()=>{const j=$('#jardin');j.classList.add('regrowing');void j.offsetWidth;setTimeout(()=>j.classList.remove('regrowing'),90)};


const set=(s,a)=>$$(s+' b').forEach((b,i)=>b.textContent=a[i]);
function tick(){const n=new Date();let m=n-new Date(C.inicio);set('#c1b',[m/864e5|0,m/36e5%24|0,m/6e4%60|0,m/1e3%60|0]);
 const y=n.getFullYear();let t=new Date(y,C.cumple.mes-1,C.cumple.dia);if(n>=+t+864e5)t=new Date(y+1,C.cumple.mes-1,C.cumple.dia);
 const hoy=n>=t;$('#c2b').hidden=hoy;$('#hoy').hidden=!hoy;m=t-n;if(!hoy)set('#c2b',[m/864e5|0,m/36e5%24|0,m/6e4%60|0,m/1e3%60|0])}

$$('.cd').forEach(c=>c.onclick=()=>{c.classList.add('off');if(!$$('.cd:not(.off)').length){$('#wish').classList.add('on');for(let i=0;i<45;i++)setTimeout(()=>drop('hrt'),i*70)}});
$('#relit').onclick=()=>{$$('.cd').forEach(c=>c.classList.remove('off'));$('#wish').classList.remove('on')};
$$('.cpn').forEach(c=>c.onclick=()=>{c.classList.toggle('used');c.querySelector('small').textContent=c.classList.contains('used')?'Canjeado ✓':'Toca para canjear'});
let activeEnvelope=-1;
function closeEnvelope(){const prev=activeEnvelope;activeEnvelope=-1;$$('.env').forEach(x=>{x.classList.remove('open');x.setAttribute('aria-expanded','false')});$('#em').hidden=true;$('#em-hint').hidden=false;if(prev>=0)$$('.env')[prev].focus({preventScroll:true})}
$$('.env').forEach((b,i)=>b.onclick=()=>{if(activeEnvelope===i){closeEnvelope();return}activeEnvelope=i;$$('.env').forEach(x=>{x.classList.remove('open');x.setAttribute('aria-expanded','false')});b.classList.add('open');b.setAttribute('aria-expanded','true');const m=$('#em'),[,title,text]=C.sobres[i];$('#em-title').textContent=title;const body=$('#em-body');body.replaceChildren(...text.split('\n\n').map(t=>{const p=document.createElement('p');p.textContent=t;return p}));$('#em-hint').hidden=true;m.hidden=false;m.classList.remove('letter-reveal');void m.offsetWidth;m.classList.add('letter-reveal');if(m.getBoundingClientRect().top>innerHeight*.72||innerWidth<700)m.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})});
$('#em-close').onclick=closeEnvelope;

$('#hug').onclick=()=>{$('#ovt').textContent=C.abrazo;$('#ov').hidden=false;burst(innerWidth/2,innerHeight/2,30,200);for(let i=0;i<30;i++)setTimeout(()=>drop('hrt'),i*90)};
$('#ovx').onclick=()=>$('#ov').hidden=true;

/* ---------- audio: compatible con gestos de iOS / Android ---------- */
const pb=$('#pb'),mini=$('#mini'),seek=$('#seek'),retry=$('#retryAudio'),perr=$('#perr');
let k=0, attempt=0, wantsPlay=false, loadedTrack=-1, needsReload=false, timer=0, playerVisible=false, state='idle';
const mmss=s=>Number.isFinite(s)&&s>=0?(s/60|0)+':'+String(s%60|0).padStart(2,'0'):'0:00';
const durationOK=()=>Number.isFinite(song.duration)&&song.duration>0;
function syncMini(){mini.classList.toggle('on',!$('#page').hidden&&!playerVisible);}
function showState(next,msg='',canRetry=false){
 state=next;perr.textContent=msg;retry.hidden=!canRetry;
 const active=next==='playing'||next==='loading';pb.innerHTML=next==='loading'?'<span class="audio-spinner" aria-hidden="true"></span>':active?IZ:IP;
 pb.setAttribute('aria-label',next==='loading'?'Cancelar carga':active?'Pausar canción':'Reproducir canción');
 pb.setAttribute('aria-busy',String(next==='loading'));
 mini.textContent=next==='loading'?'…':active?'⏸':'▶';mini.setAttribute('aria-label',pb.getAttribute('aria-label'));
}
function clearWatch(){clearTimeout(timer);timer=0}
function fail(msg,reload=true){++attempt;wantsPlay=false;needsReload=reload;clearWatch();song.pause();showState('error',msg,true)}
function watch(){if(!wantsPlay||timer)return;timer=setTimeout(()=>{timer=0;if(wantsPlay&&state==='loading')fail('La canción está tardando. Revisa tu conexión y toca Reintentar.',true)},12000)}
function waiting(){if(!wantsPlay)return;showState('loading','Cargando canción…');watch()}
function sourceError(){const e=song.error;if(!e)return 'No se pudo iniciar la canción. Toca Reintentar.';
 if(e.code===2)return 'No se pudo descargar el audio. Revisa tu conexión y toca Reintentar.';
 if(e.code===3)return 'El navegador no pudo leer el audio. Toca Reintentar.';
 if(e.code===4)return 'No se encuentra el audio o el servidor no lo entrega correctamente. Abre la web en Safari o Chrome y toca Reintentar.';
 return 'La carga se interrumpió. Toca Reintentar.';
}
function setSource(){song.src=mediaURL(C.canciones[k].src);loadedTrack=k;needsReload=false;seek.disabled=true;seek.value=0;pintar()}
function play(){
 const id=++attempt;clearWatch();wantsPlay=true;
 if(loadedTrack!==k||needsReload||song.error||!song.getAttribute('src'))setSource();
 if(!voice.paused)voice.pause();
 waiting();
 // Keep play() synchronous to the tap. Do not await fetch, metadata or animations first.
 let result;try{result=song.play()}catch(e){if(id===attempt)fail(sourceError());return}
 if(result&&typeof result.catch==='function')result.catch(e=>{
  if(id!==attempt||!wantsPlay)return;
  if(e.name==='NotAllowedError')fail('Tu navegador necesita otro toque para iniciar la música. Pulsa Reproducir.',false);
  else if(e.name==='AbortError')fail('La reproducción se interrumpió. Toca Reintentar.',false);
  else fail(sourceError());
 });
}
function pauseMusic(){++attempt;wantsPlay=false;clearWatch();song.pause();showState('paused','Música en pausa.');}
function toggleMusic(){if(wantsPlay)pauseMusic();else play()}
function load(i,go=false){
 ++attempt;wantsPlay=false;clearWatch();song.pause();song.removeAttribute('src');song.load();loadedTrack=-1;needsReload=false;
 k=(i+C.canciones.length)%C.canciones.length;const t=C.canciones[k],im=$('#pcv');
 $('#ptt').textContent=t.titulo;$('#par').textContent=t.artista;
 im.hidden=true;im.onload=()=>im.hidden=false;im.onerror=()=>im.hidden=true;im.src=t.portada;
 seek.value=0;seek.disabled=true;pintar();showState('idle','Toca ▶ para escuchar nuestra canción.');
 if(go)play();
}
function pintar(){const d=durationOK()?song.duration:0,c=Number.isFinite(song.currentTime)?song.currentTime:0;
 seek.style.setProperty('--p',(d?Math.min(100,c/d*100):0)+'%');$('#t0').textContent=mmss(c);$('#t1').textContent=mmss(d)}
pb.onclick=mini.onclick=toggleMusic;
retry.onclick=()=>play();
$('#next').onclick=()=>load(k+1,true);
$('#prev').onclick=()=>{if(song.currentTime>3&&durationOK())song.currentTime=0;else load(k-1,true)};
$('#like').onclick=e=>e.target.textContent=e.target.textContent=='🤍'?'❤️':'🤍';
song.addEventListener('playing',()=>{if(!wantsPlay){song.pause();return}clearWatch();showState('playing')});
song.addEventListener('waiting',waiting);song.addEventListener('stalled',()=>{if(wantsPlay&&song.readyState<3)waiting()});
song.addEventListener('pause',()=>{if(!song.paused||song.ended||state==='error'||state==='idle'||state==='loading')return;wantsPlay=false;clearWatch();showState('paused','Música en pausa.')});
song.addEventListener('ended',()=>{if(wantsPlay)load(k+1,true)});
song.addEventListener('error',()=>{if(loadedTrack===k&&song.error&&wantsPlay)fail(sourceError())});
for(const event of ['loadedmetadata','durationchange','timeupdate','seeked'])song.addEventListener(event,()=>{seek.disabled=!durationOK();if(durationOK())seek.value=Math.round(song.currentTime/song.duration*1000);pintar()});
seek.oninput=()=>{if(durationOK()){try{song.currentTime=Number(seek.value)/1000*song.duration;pintar()}catch(e){}}};
// Retry only from the user's tap; no endless automatic loop on slow networks.
new IntersectionObserver(([e])=>{playerVisible=e.isIntersecting;syncMini()},{threshold:.1}).observe($('#pl'));
load(0);

/* ---------- secciones nuevas ---------- */
$$('.prm').forEach(b=>b.onclick=()=>b.querySelector('b').textContent='❤️');
let jn=0;$('#jar').onclick=()=>{$('#jt').textContent=C.frasco[jn++%C.frasco.length];const r=$('#jar').getBoundingClientRect();burst(r.left+r.width/2,r.top,14,110,80)};
function raspa(){const cv=$('#scv'),x=cv.getContext('2d');let on=false,n=0,done=false;
 new ResizeObserver(()=>{if(done||!cv.offsetWidth)return;cv.width=cv.offsetWidth;cv.height=cv.offsetHeight;x.globalCompositeOperation='source-over';
  const g=x.createLinearGradient(0,0,cv.width,cv.height);g.addColorStop(0,'#9c7440');g.addColorStop(.5,'#f4dcae');g.addColorStop(1,'#a67c46');
  x.fillStyle=g;x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#4a0612';x.font='italic 600 22px serif';x.textAlign='center';x.fillText('Raspa aquí ♥',cv.width/2,cv.height/2+7)}).observe(cv);
 const r=e=>{if(!on||done)return;const b=cv.getBoundingClientRect();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(e.clientX-b.left,e.clientY-b.top,24,0,7);x.fill();
  if(++n%8==0){const d=x.getImageData(0,0,cv.width,cv.height).data;let v=0,t=0;for(let i=3;i<d.length;i+=64){t++;if(!d[i])v++}if(v/t>.45){done=true;cv.style.opacity=0;cv.style.pointerEvents='none';rain(25,80)}}};
 cv.onpointerdown=e=>{on=true;cv.setPointerCapture(e.pointerId);r(e)};cv.onpointermove=r;cv.onpointerup=cv.onpointercancel=()=>on=false}

/* El mensaje de voz usa su propio toque y no descarga audio de antemano. */
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let was=false,fi=0;
function duck(t){clearInterval(fi);
 if(ios||smallScreen.matches){if(t<1){was=wantsPlay;if(was)pauseMusic()}else if(was){was=false;if(!wantsPlay)showState('paused','Toca ▶ para continuar la canción.')}return}
 fi=setInterval(()=>{const d=t-song.volume;if(Math.abs(d)<.03){song.volume=t;clearInterval(fi)}else song.volume+=d*.2},60)}
const vb=$('#vb'),vt=$('#vt');
vb.onclick=()=>{if(!voice.paused){voice.pause();return}if(!voice.getAttribute('src')||voice.error)voice.src=mediaURL(C.voz);vt.textContent='Cargando mi voz…';voice.play().catch(()=>{vt.textContent='No se pudo cargar. Toca para reintentar.'})};
voice.onplay=()=>{vb.classList.add('on');vb.firstChild.textContent='⏸';vt.textContent='Pausar';duck(.12)};
voice.onpause=()=>{vb.classList.remove('on');vb.firstChild.textContent='▶';vt.textContent='Toca para escuchar mi voz';duck(1)};
voice.onerror=()=>{vt.textContent='No se pudo cargar. Toca para reintentar.'};
voice.ontimeupdate=()=>$('#vp').style.width=(Number.isFinite(voice.duration)&&voice.duration>0?voice.currentTime/voice.duration*100:0)+'%';
$('#vbar').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();if(Number.isFinite(voice.duration)&&voice.duration>0)voice.currentTime=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*voice.duration};
