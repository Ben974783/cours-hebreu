/* Prononciation (V87) : écouter un modèle, s'enregistrer, se réécouter à côté du modèle.
   - Aucun score : aucun moteur d'évaluation phonétique fiable n'est disponible ici.
   - L'enregistrement reste en mémoire vive. Il est effacé quand tu changes de phrase ou quittes l'écran. Il n'est envoyé à Google que si tu demandes un avis.
   - L'avis de Gemini est une estimation qualitative, présentée comme telle. */
/* PN : {l:[phrases], i, wav, avis} ; PN_REC : enregistrement en cours. Déclarés dans prof_scenes.js */
const PN_CIBLE=[[/ח/,'ח','raclé, au fond de la gorge, plus fort que le « r » français'],[/ר/,'ר','comme le « r » français, un peu plus doux'],[/ע/,'ע','presque muet aujourd’hui : une petite attaque de voyelle'],[/צ|ץ/,'צ','« ts » en un seul son'],[/כ(?!\u05bc)|ך/,'כ','sans point : raclé, comme ח'],[/ה/,'ה','un souffle léger, souvent à peine audible']];
function pnListe(){const f=i=>ITEMS[i]&&ITEMS[i].kind==='phrase'&&sure(i)&&ITEMS[i].he.split(' ').length<=6,L=parFind(parDefault()),a=(L&&L.itemIds||[]).filter(f),k=knownIds().filter(f),o=[...new Set([...a,...shuffle(k)])];
  return(o.length?o:LESSONS[0].itemIds.filter(f)).slice(0,20)}
function rPron(){if(!PN||!PN.l.every(i=>ITEMS[i]))PN={l:pnListe(),i:0,wav:null,avis:''};
  const it=ITEMS[PN.l[PN.i]],son=PN_CIBLE.filter(x=>x[0].test(it.he.normalize('NFC'))).slice(0,2),nat=PF_NATIF[pfPlain(it.he)],g=pfCfg();
  return`<div class="stack"><div class="top"><a class="back" href="#/libre">‹ Parler</a><h1>Prononciation</h1></div>
  <section class="card pn-c"><p class="muted small">Phrase ${PN.i+1} sur ${PN.l.length}</p>${heHtml(it.he)}${trHtml(it.tr)}<p>${esc(it.fr)}</p>
  <div class="pn-3"><button type="button" class="btn ghost" ${nat?`data-pf-nat="${nat}"`:`data-say="${esc(it.he)}"`} ${!nat&&voiceState!=='ok'?'disabled':''}>Écouter le modèle</button><button type="button" class="btn pn-rec" data-pn="rec" aria-pressed="false">M’enregistrer</button>
  <button type="button" class="btn ghost" data-pn="moi" ${PN.wav?'':'disabled'}>M’écouter</button><button type="button" class="btn ghost" data-pn="cmp" ${PN.wav&&voiceState==='ok'?'':'disabled'}>Comparer</button></div>
  <p id="pn-st" class="muted small" role="status">${nat?'Modèle : voix d’un locuteur natif.':voiceState==='ok'?'Modèle : voix de ton appareil, pas un locuteur natif.':'Aucune voix hébraïque sur cet appareil : sers-toi de la phonétique.'}</p></section>
  ${son.length?`<section class="card"><h2>À surveiller</h2><ul class="errs">${son.map(x=>`<li><span class="he" lang="he" dir="rtl">${x[1]}</span> <span>${x[2]}</span></li>`).join('')}</ul></section>`:''}
  ${PN.wav&&g&&g.txt?`<button type="button" class="btn ghost" data-pn="avis">Demander un avis au prof</button><p class="muted small">Ton enregistrement est alors envoyé une fois à Google (Gemini).</p>`:''}
  ${PN.avis?`<section class="card" aria-live="polite"><h2>Avis du prof</h2><p>${esc(PN.avis)}</p><p class="muted small">Estimation d’une IA, non vérifiée. Ce n’est pas une note.</p></section>`:''}
  <div class="pf-2"><button type="button" class="btn pf-w" data-pn="prec" ${PN.i?'':'disabled'}>Précédente</button><button type="button" class="btn pf-dark" data-pn="suiv">${PN.i+1<PN.l.length?'Phrase suivante':'Recommencer'}</button></div>
  <p class="muted small">Rien n’est gardé : ton enregistrement s’efface à la phrase suivante.</p></div>`}
const pnRe=()=>{if(location.hash==='#/prononcer'){const y=scrollY;$('#app').innerHTML=rPron();window.scrollTo(0,y)}};
const pnSt=t=>{const e=document.getElementById('pn-st');if(e)e.textContent=t};
async function pnStart(b){if(PN_REC)return pnStop();stopSay();if(PN_JOUE)PN_JOUE.pause();if(!navigator.mediaDevices||!window.AudioWorkletNode)return pnSt('Ce navigateur ne donne pas accès au micro.');
  const r=PN_REC={buf:[],t:Date.now()};
  try{r.ctx=new(window.AudioContext||window.webkitAudioContext)();r.ctx.resume().catch(()=>{});const st=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:true}});r.st=st;if(PN_REC!==r){st.getTracks().forEach(t=>t.stop());r.ctx.close().catch(()=>{});return}
    await r.ctx.audioWorklet.addModule('prof-micro.js');if(PN_REC!==r)return pnLibere(r);r.src=r.ctx.createMediaStreamSource(st);r.node=new AudioWorkletNode(r.ctx,'micro',{numberOfInputs:1,numberOfOutputs:0});r.node.port.onmessage=e=>{r.buf.push(new Int16Array(e.data.b));if(r.buf.length>=120)pnStop()};r.src.connect(r.node);
    if(b.isConnected){b.setAttribute('aria-pressed','true');b.textContent='Arrêter'}pnSt('Enregistrement en cours (12 secondes au plus).')}
  catch(e){pnLibere(r);PN_REC=null;pnSt(/NotAllowed|Security/.test(e.name)?'Le micro est bloqué pour ce site. Autorise-le dans les réglages du navigateur.':/NotFound/.test(e.name)?'Aucun micro trouvé sur cet appareil.':'Le micro n’a pas démarré.')}}
function pnLibere(r){try{r.st&&r.st.getTracks().forEach(t=>t.stop())}catch(e){}try{r.node&&(r.node.port.onmessage=null,r.node.disconnect());r.src&&r.src.disconnect()}catch(e){}try{r.ctx&&r.ctx.state!=='closed'&&r.ctx.close()}catch(e){}}
function pnStop(jeter){const r=PN_REC;if(!r)return;PN_REC=null;pnLibere(r);if(jeter||!PN)return;if(r.buf.length<4){pnSt('Trop court : réessaie.');pnRe();return}PN.wav=pfWav(r.buf);PN.avis='';pnRe();pnSt('Enregistré. Réécoute-toi, puis compare avec le modèle.')}
function pnJoue(){return new Promise(ok=>{if(PN_JOUE)PN_JOUE.pause();const a=PN_JOUE=new Audio('data:audio/wav;base64,'+PN.wav);a.onended=a.onerror=ok;a.play().catch(ok)})}
async function pnAvis(){const it=ITEMS[PN.l[PN.i]],P=PN;pnSt('Le prof écoute…');
  try{const a=await pfAnnot('Tu aides un francophone à prononcer l’hébreu moderne. Tu reçois une phrase et son enregistrement. Réponds en JSON : {"avis":"…"}. Deux phrases en français, 45 mots au maximum : ce qui s’entend bien, puis UN point à travailler, avec le geste à faire. Aucun score, aucune note, aucun pourcentage. Si l’enregistrement est vide, coupé ou inaudible, dis seulement de recommencer.',[{text:'Phrase : '+it.he+' ('+it.tr+')'},{inlineData:{mimeType:'audio/wav',data:P.wav}}],()=>{});if(PN===P){P.avis=pfNet(pfTxt(a&&a.avis)).slice(0,400)||'Avis indisponible.';pnRe()}}
  catch(e){pnSt(e.message||'Avis indisponible pour le moment.')}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pn]');if(!b||!PN)return;const k=b.dataset.pn;
  if(k==='rec')return void pnStart(b);if(k==='moi')return void(stopSay(),pnJoue());
  if(k==='cmp'){const it=ITEMS[PN.l[PN.i]];stopSay();say(it.he);const t0=Date.now(),w=PN.wav,f=()=>{if(!PN||PN.wav!==w)return;if(speechSynthesis.speaking&&Date.now()-t0<15000)return setTimeout(f,150);pnJoue()};setTimeout(f,500);return}
  if(k==='avis')return void pnAvis();
  pnStop(true);PN.wav=null;PN.avis='';PN.i=k==='prec'?Math.max(0,PN.i-1):(PN.i+1)%PN.l.length;pnRe()});
window.addEventListener('hashchange',()=>{if(location.hash!=='#/prononcer'&&PN){pnStop(true);if(PN_JOUE)PN_JOUE.pause();PN=null}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pnStop(true)});window.addEventListener('pagehide',()=>pnStop(true));
