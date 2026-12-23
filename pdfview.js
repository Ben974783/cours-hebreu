/* Lecteur PDF intégré : titre, « Fermer » toujours visible, pages continues, zoom (boutons + pincement),
   recours « Ouvrir le PDF dans Safari ». Fermer revient à la même section et à la même position. */
const PDFV={ret:null,open:false,pushed:false,doc:null,zoom:1,cur:1,obs:null,token:0};
let pdfjsPromise=null;
function loadPdfjs(){return pdfjsPromise||(pdfjsPromise=new Promise((ok,ko)=>{
  if(window.pdfjsLib)return ok(window.pdfjsLib);
  const s=document.createElement('script');s.src='lib/pdf.min.js';
  s.onload=()=>{try{pdfjsLib.GlobalWorkerOptions.workerSrc='lib/pdf.worker.min.js';ok(pdfjsLib)}catch(e){ko(e)}};
  s.onerror=()=>{pdfjsPromise=null;ko(new Error('chargement'))};document.head.appendChild(s)}))}
/* mémorise l'endroit d'où l'on ouvre le PDF (liens #/pdf/…) */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#/pdf/"]');if(!a)return;
  PDFV.ret={hash:curHash||'#/',y:window.scrollY,id:a.dataset.pid||'',tab:null};PDFV.pushed=true},true);
function pdfTitle(n){if(n>300&&typeof INTERA!=='undefined'){const L=INTERA.find(l=>l.n===n-300);return 'Avancé · leçon '+(n-300)+(L&&!L.soon?' · '+L.title:'')}if(n>200&&n<=300&&typeof INTERP!=='undefined'){const L=INTERP.find(l=>l.n===n-200);return 'Intermédiaire plus · leçon '+(n-200)+(L&&!L.soon?' · '+L.title:'')}if(n>100&&n<=200&&typeof INTER!=='undefined'){const L=INTER.find(l=>l.n===n-100);return 'Intermédiaire · leçon '+(n-100)+(L&&!L.soon?' · '+L.title:'')}return (typeof PDF_TITLES!=='undefined'&&PDF_TITLES[n])||('Leçon '+n)}
function rPdf(n){
  const url=PDFS[n];
  if(!url)return`<div class="pdfv"><header class="pdfbar"><button class="btn small" data-act="pdfclose">‹ Fermer</button><h1>PDF introuvable</h1></header><div class="pdfmsg card stack"><p>Ce document n’existe pas.</p><button class="btn" data-act="pdfclose">Retour</button></div></div>`;
  return`<div class="pdfv" id="pdfv" role="region" aria-label="Lecteur PDF">
  <header class="pdfbar"><button class="btn small close" data-act="pdfclose" aria-label="Fermer le PDF et revenir au cours">‹ Fermer</button><h1 id="pdft" tabindex="-1">${esc(pdfTitle(n))}</h1>
   <a class="btn ghost small safari" href="${url}" target="_blank" rel="noopener" aria-label="Ouvrir le PDF dans Safari"><span class="long">Ouvrir le PDF dans Safari</span><span class="short">Safari ↗</span></a></header>
  <div class="pdftools" role="toolbar" aria-label="Zoom et pages"><button class="btn ghost small" data-act="pdfz" data-d="-1" aria-label="Réduire le zoom">−</button><span id="pdfzl" class="zl" aria-live="polite">100 %</span><button class="btn ghost small" data-act="pdfz" data-d="1" aria-label="Agrandir le zoom">+</button>
   <button class="btn ghost small" data-act="pdfz" data-d="0">Ajuster</button><span class="grow"></span><button class="btn ghost small" data-act="pdfp" data-d="-1" aria-label="Page précédente">‹</button><span id="pdfpl" class="zl">1</span><button class="btn ghost small" data-act="pdfp" data-d="1" aria-label="Page suivante">›</button></div>
  <div class="pdfscroll" id="pdfscroll" tabindex="0" aria-label="Pages du document"><p id="pdfload" class="muted pdfmsg" role="status">Chargement du document…</p></div></div>`}
function pdfFail(n){const b=$('#pdfscroll');if(!b)return;
  b.innerHTML=`<div class="pdfmsg card stack" role="alert"><h2>Le lecteur intégré n’a pas pu ouvrir ce document.</h2><p class="muted">Tu peux l’ouvrir dans Safari, puis revenir ici avec le bouton Retour.</p><a class="btn" href="${PDFS[n]}" target="_blank" rel="noopener">Ouvrir le PDF dans Safari</a><button class="btn ghost" data-act="pdfclose">Retour à l’écran précédent</button></div>`}
async function pdfMount(n){
  const my=++PDFV.token;PDFV.open=true;PDFV.zoom=1;PDFV.cur=1;if(PDFV.obs){PDFV.obs.disconnect();PDFV.obs=null}
  const box=$('#pdfscroll');if(!box)return;const t=$('#pdft');if(t)t.focus({preventScroll:true});
  let lib;try{lib=await Promise.race([loadPdfjs(),new Promise((_,r)=>setTimeout(()=>r(new Error('délai')),12000))])}catch(e){if(my===PDFV.token)pdfFail(n);return}
  if(my!==PDFV.token)return;
  try{
    const doc=await Promise.race([lib.getDocument({url:PDFS[n],disableRange:true,disableStream:true,isEvalSupported:false}).promise,new Promise((_,r)=>setTimeout(()=>r(new Error('délai')),25000))]);
    if(my!==PDFV.token)return;PDFV.doc=doc;
    const p1=await doc.getPage(1);const v1=p1.getViewport({scale:1});PDFV.ratio=v1.height/v1.width;
    box.innerHTML='';
    for(let i=1;i<=doc.numPages;i++){const d=document.createElement('div');d.className='pg';d.dataset.i=i;d.setAttribute('role','img');d.setAttribute('aria-label','Page '+i+' sur '+doc.numPages);box.appendChild(d)}
    pdfLayout();pdfObserve();pdfPageLabel();
  }catch(e){if(my===PDFV.token)pdfFail(n)}}
function pdfWidth(){const b=$('#pdfscroll');return Math.max(240,(b?b.clientWidth:360)-24)*PDFV.zoom}
function pdfLayout(){const w=pdfWidth();document.querySelectorAll('#pdfscroll .pg').forEach(d=>{d.style.width=w+'px';d.style.height=Math.round(w*(PDFV.ratio||1.41))+'px';d.dataset.r='';const c=d.querySelector('canvas');if(c)c.remove()});
  const z=$('#pdfzl');if(z)z.textContent=Math.round(PDFV.zoom*100)+' %'}
function pdfCurPage(){const b=$('#pdfscroll');if(!b)return;let best=null,br=0;const bb=b.getBoundingClientRect();
  document.querySelectorAll('#pdfscroll .pg').forEach(d=>{const r=d.getBoundingClientRect();const vis=Math.max(0,Math.min(r.bottom,bb.bottom)-Math.max(r.top,bb.top));if(vis>br){br=vis;best=d}});
  if(best){PDFV.cur=+best.dataset.i;pdfPageLabel()}}
function pdfObserve(){const b=$('#pdfscroll');if(!b)return;if(PDFV.obs)PDFV.obs.disconnect();
  PDFV.obs=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting)pdfRender(en.target)});pdfCurPage()},{root:b,rootMargin:'700px 0px'});
  document.querySelectorAll('#pdfscroll .pg').forEach(d=>PDFV.obs.observe(d));let t=null;b.onscroll=()=>{if(t)return;t=setTimeout(()=>{t=null;pdfCurPage()},100)}}
function pdfPageLabel(){const l=$('#pdfpl');if(l&&PDFV.doc)l.textContent=PDFV.cur+' / '+PDFV.doc.numPages;l.setAttribute('aria-label','Page '+PDFV.cur+' sur '+PDFV.doc.numPages)}
async function pdfRender(d){const key=PDFV.zoom+'|'+d.clientWidth;if(d.dataset.r===key||d.dataset.busy)return;d.dataset.busy='1';
  try{const p=await PDFV.doc.getPage(+d.dataset.i);const w=d.clientWidth||pdfWidth();const v1=p.getViewport({scale:1});
    let dpr=Math.min(window.devicePixelRatio||1,2);while(dpr>1&&(w*dpr)*(w*dpr*v1.height/v1.width)>12e6)dpr-=.5;
    const vp=p.getViewport({scale:w*dpr/v1.width});const c=document.createElement('canvas');c.width=Math.floor(vp.width);c.height=Math.floor(vp.height);c.style.width='100%';c.style.height='100%';c.setAttribute('aria-hidden','true');
    await p.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;
    if(!d.isConnected)return;const old=d.querySelector('canvas');if(old)old.remove();d.appendChild(c);d.dataset.r=key;
    d.style.height=Math.round(w*v1.height/v1.width)+'px'}catch(e){}finally{delete d.dataset.busy}}
function pdfZoom(dir){const b=$('#pdfscroll');if(!b||!PDFV.doc)return;
  const steps=[.75,1,1.25,1.5,2,2.5,3];let z=dir===0?1:steps[Math.max(0,Math.min(steps.length-1,steps.findIndex(s=>Math.abs(s-PDFV.zoom)<.01)+(dir>0?1:-1)))];if(z===undefined||isNaN(z))z=1;
  pdfSetZoom(z)}
function pdfSetZoom(z){const b=$('#pdfscroll');if(!b)return;z=Math.max(.75,Math.min(3,z));const fy=b.scrollTop/Math.max(1,b.scrollHeight),cx=(b.scrollLeft+b.clientWidth/2)/Math.max(1,b.scrollWidth);
  PDFV.zoom=z;pdfLayout();b.scrollTop=fy*b.scrollHeight;b.scrollLeft=Math.max(0,cx*b.scrollWidth-b.clientWidth/2);pdfObserve();announce('Zoom '+Math.round(z*100)+' %')}
function pdfPage(dir){const t=document.querySelector(`#pdfscroll .pg[data-i="${Math.max(1,Math.min(PDFV.doc?PDFV.doc.numPages:1,PDFV.cur+dir))}"]`);if(t){t.scrollIntoView({block:'start'});}}
function pdfClose(){
  if(PDFV.pushed&&history.length>1){PDFV.pushed=false;history.back();return}
  location.replace((PDFV.ret&&PDFV.ret.hash)||'#/cours');route()}
/* au retour : même section, même position, focus sur le contrôle d'ouverture */
function pdfRestore(){if(!PDFV.open||!view||view.pdf)return;PDFV.open=false;PDFV.token++;PDFV.doc=null;if(PDFV.obs){PDFV.obs.disconnect();PDFV.obs=null}
  const r=PDFV.ret;if(!r)return;
  if(r.hash===curHash){window.scrollTo(0,r.y||0);const e=r.id&&document.querySelector(`[data-pid="${r.id}"]`);if(e){const dt=e.closest('details');if(dt)dt.open=true;e.focus({preventScroll:true})}}PDFV.ret=null}
/* pincement à deux doigts */
(function(){let d0=0,z0=1,active=false;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  document.addEventListener('touchstart',e=>{if(e.touches.length===2&&e.target.closest&&e.target.closest('#pdfscroll')){d0=dist(e.touches);z0=PDFV.zoom;active=true}},{passive:true});
  document.addEventListener('touchmove',e=>{if(active&&e.touches.length===2){e.preventDefault()}},{passive:false});
  document.addEventListener('touchend',e=>{if(active&&e.touches.length<2){active=false;const t=e.changedTouches;/* ratio mémorisé par touchmove */}},{passive:true});
  document.addEventListener('touchmove',e=>{if(active&&e.touches.length===2){const r=dist(e.touches)/d0;clearTimeout(pdfz.t);pdfz.v=z0*r;pdfz.t=setTimeout(()=>pdfSetZoom(pdfz.v),120)}},{passive:true});
  function pdfz(){} window.pdfz=pdfz})();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&view&&view.pdf)pdfClose()});
