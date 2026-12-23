/* Hors-ligne : état du cache et téléchargement des PDF des leçons. Chargé avant app.js. */
const poids=o=>o==null?'taille inconnue':!o?'0 Ko':o<1e6?Math.max(1,Math.round(o/1e3))+' Ko':o>=1e9?(o/1e9).toFixed(1).replace('.',',')+' Go':(o/1e6).toFixed(o<1e7?1:0).replace('.',',')+' Mo';
const OFF={busy:false,done:0,total:0,err:0};
const offUrls=()=>Object.values(PDFS);
async function offState(){
  if(!('caches' in window))return{ok:false,msg:'Ce navigateur ne permet pas le mode hors-ligne.'};
  try{const core=!!(await caches.match('app.js',{ignoreSearch:true}));const c=await caches.open('pdf-hebreu');const ks=await c.keys();
    const have=new Set(ks.map(k=>new URL(k.url).pathname.replace(/^.*\//,'')));const n=offUrls().filter(u=>have.has(u.replace(/^.*\//,''))).length;
    return{ok:true,core,pdf:n,total:offUrls().length,sw:!!(navigator.serviceWorker&&navigator.serviceWorker.controller)}}catch(e){return{ok:false,msg:'État du cache indisponible.'}}}
async function offDownload(onProgress){
  if(OFF.busy)return;OFF.busy=true;OFF.err=0;
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
    const c=await caches.open('pdf-hebreu');const urls=offUrls();OFF.total=urls.length;OFF.done=0;
    for(const u of urls){const key=new URL(u,location.href).pathname;
      try{if(!(await c.match(key,{ignoreSearch:true}))){const r=await fetch(u);if(r.status===200)await c.put(key,r);else OFF.err++}}catch(e){OFF.err++}
      OFF.done++;onProgress&&onProgress()}
  }finally{OFF.busy=false;onProgress&&onProgress()}}
async function rOffline(){
  const st=await offState();
  if(!st.ok)return`<section class="card" aria-labelledby="g5"><h2 id="g5">Hors-ligne</h2><p class="muted small">${esc(st.msg)}</p></section>`;
  const all=st.pdf>=st.total;
  return`<section class="card" aria-labelledby="g5"><h2 id="g5">Hors-ligne</h2>
  <p class="small" id="off-st" role="status">${st.core&&st.sw?'✓ L’application fonctionne sans connexion.':st.core?'✓ Application enregistrée. Relance-la une fois pour activer le mode hors-ligne.':'Ouvre l’application une fois avec une connexion pour l’enregistrer.'}<br>PDF des leçons : <b>${st.pdf}/${st.total}</b> disponibles hors-ligne${all?' ✓':''}.</p>
  <div class="bar" ${OFF.busy?'':'hidden'} id="off-bar"><i style="width:${OFF.total?Math.round(100*OFF.done/OFF.total):0}%"></i></div>
  ${all?'':`<button class="btn" data-act="offdl" id="off-btn" ${OFF.busy?'disabled':''}>${OFF.busy?'Téléchargement…':'Télécharger les PDF ('+(typeof PDF_KO!=='undefined'?poids(Object.values(PDF_KO).reduce((a,b)=>a+b,0)*1000):'environ 165 Mo')+')'}</button><a class="btn ghost" href="#/telechargements">Choisir par niveau ou par leçon</a><p class="muted small">À faire une fois, de préférence en Wi-Fi. Les leçons, le vocabulaire et le dictionnaire marchent déjà sans connexion.</p>`}</section>`}
function offAct(a){if(a!=='offdl')return false;
  const draw=async()=>{const s=document.getElementById('app').querySelector('#g5');if(!s)return;const box=s.closest('section');const h=await rOffline();const t=document.createElement('div');t.innerHTML=h;box.replaceWith(t.firstElementChild)};
  offDownload(draw).then(draw);draw();return true}
