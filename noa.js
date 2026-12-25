/* Noa, la professeure virtuelle (chantier 6). Personnage adulte fictif, images générées par IA et fournies par Benjamin.
   Couche d'affichage seulement : elle habille le professeur IA existant, sans le remplacer.
   Parties : affichage (NOA_RENDUS, ci-dessous) · animation (NOA_MOTEURS) · voix (audio.js, prof_voix.js) · synchronisation (noaSynchro)
   · états pédagogiques (NOA_PEDA) · préférences (noaPref) · images (NOA_TENUES, NOA_ANIM).
   Animation « V7 » : photographie déformée en 2,5D (tenue ivoire), ce n'est pas un modèle 3D. La voix de l'application ne donne pas
   le minutage des sons. En conversation, la bouche s'ouvre selon le volume de la voix (noaParle) : mouvement approximatif, pas un
   modèle de prononciation. Seule la démonstration, avec sa propre piste, a des poses par son. */
const NOA_TENUES={ivoire:['Ivoire','Apprentissage quotidien'],noire:['Robe noire','Conversation libre'],business:['Business chic','Hébreu professionnel'],bordeaux:['Bordeaux','Révisions et immersion']};
const NOA_ETATS={repos:'Au repos',accueil:'Accueil',ecoute:'Je t’écoute',reflexion:'Je réfléchis',parole:'Je parle',coupe:'Micro coupé',erreur:'Problème technique',fin:'Fin de séance'};
/* états du moteur vocal (PF_ST) → états de Noa */
const NOA_VOIX={co:'reflexion',ec:'ecoute',pa:'parole',re:'reflexion',fi:'reflexion',at:'ecoute',mu:'coupe',ho:'erreur'};
const noaOn=()=>S.set.noaOn!==false;
const noaMode=()=>['auto','jour'].includes(S.set.noaMode)?S.set.noaMode:'manuel';
/* préférences : réglages ordinaires, donc dans les sauvegardes */
const noaPref={anime:()=>S.set.noaVie!==false,eco:()=>S.set.noaEco===true||!!(navigator.connection&&navigator.connection.saveData),
  petit:()=>S.set.noaPetit===true,son:()=>S.set.noaSon!==false,
  force:()=>Number.isFinite(S.set.noaInt)?Math.max(0,Math.min(125,S.set.noaInt)):100,
  bouche:()=>S.set.noaBouche!==false,
  calme:()=>matchMedia('(prefers-reduced-motion: reduce)').matches};
/* la voix de Noa : coupée seulement si elle est affichée et que sa voix est désactivée */
const noaMuette=()=>noaOn()&&!noaPref.son();
const noaChoix=()=>Object.hasOwn(NOA_TENUES,S.set.noaTenue)?S.set.noaTenue:'ivoire';
/* contexte : 'pro', 'libre', 'revision' ou rien */
function noaTenue(ctx){const m=noaMode();
  if(m==='jour'){const d=new Date();return Object.keys(NOA_TENUES)[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%4]}
  if(m==='auto')return ctx==='pro'?'business':ctx==='libre'?'noire':ctx==='revision'?'bordeaux':'ivoire';
  return noaChoix()}
const noaContexte=c=>!c?'':typeof PF_SITU==='object'&&PF_SITU[c.s]&&String(c.s).startsWith('w-')?'pro':parFind(c.l)&&parFind(c.l).kind==='libre'?'libre':'';
const noaSrc=t=>'img/noa/'+t+'.webp?v='+APP_V.n;
let noaDernier='repos';
/* l'animation d'accueil (ivoire seulement) n'est chargée que si elle est demandée, et jamais si les animations sont réduites */
const noaImg=(t,etat)=>S.set.noaAnim===true&&t==='ivoire'&&(etat==='repos'||etat==='accueil')&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'img/noa/accueil.gif?v='+APP_V.n:noaSrc(t);
const NOA_RENDUS={'2d':{
  html(forme,t,etat){/* portrait compact : miniature carrée déjà cadrée (quelques Ko), sans animation */
    return`<figure class="noa noa-${forme}" data-etat="${etat}" data-tenue="${t}"${forme==='compact'?' data-fixe':''}><img src="${forme==='compact'?noaSrc(t+'-mini'):noaImg(t,etat)}" alt="Noa, professeure virtuelle, tenue ${NOA_TENUES[t][0]}" width="${forme==='compact'?160:599}" height="${forme==='compact'?160:656}" decoding="async"><span class="noa-ondes" aria-hidden="true"><i></i><i></i><i></i></span>${forme==='compact'?'':`<figcaption><span class="noa-nom">Noa <span lang="he" dir="rtl">נועה</span></span><span class="noa-et" aria-hidden="true">${NOA_ETATS[etat]}</span></figcaption>`}</figure>`},
  etat(e,etat){if(e.dataset.etat===etat)return;e.dataset.etat=etat;const l=e.querySelector('.noa-et');if(l)l.textContent=NOA_ETATS[etat];const i=e.querySelector('img'),src=noaImg(e.dataset.tenue,etat);if(i.getAttribute('src')!==src)i.src=src},
}};
function noaEtat(etat){if(!Object.hasOwn(NOA_ETATS,etat))return;noaDernier=etat;document.querySelectorAll('figure.noa:not([data-fixe])').forEach(e=>NOA_RENDUS['2d'].etat(e,etat));if(document.querySelector('.noa-conv'))NOA_VIE.pose(etat==='accueil'?'smile80':'rest')}
const noaVoix=st=>{if(NOA_VOIX[st])noaEtat(NOA_VOIX[st])};
/* écran de conversation : Noa à mi-corps, ou rien (l'appelant garde alors son illustration) */
function noaConv(c,etat){noaDernier=etat;return`<div class="noa-scene">${NOA_RENDUS['2d'].html('conv',noaTenue(noaContexte(c)),etat)}<div class="noa-outils"><button type="button" class="btn ghost small" data-noa-plein aria-pressed="false">Plein écran</button><a class="btn ghost small" href="#/noa">Tenue et réglages</a></div></div>`}
function noaCarte(){return noaOn()?`<a class="card noa-carte" href="#/prof">${NOA_RENDUS['2d'].html('compact',noaTenue(''),'accueil')}<span><b>Apprendre avec Noa</b><span class="muted small"><span lang="he" dir="rtl">בּוֹא נִלְמַד יַחַד!</span><br>Apprenons ensemble !</span></span></a>`:''}
/* ---------- états pédagogiques : libellé, expression disponible dans le kit, message ---------- */
const NOA_PEDA={accueil:['Accueil','smile80','Bonjour ! Contente de te voir.'],explication:['Explication','rest','Lisons la leçon ensemble.'],
  mot:['Prononciation','rest','Écoute bien ce mot.'],phrase:['Lecture','rest','Écoute la phrase.'],attente:['À toi','rest','À toi de répondre.'],
  encouragement:['Courage','smile20','Nouvel essai : prends ton temps.'],correction:['Correction','smile20','Pas grave. Regarde la bonne réponse.'],
  reussite:['Bravo','smile90','Bravo, c’est juste !'],repos:['Repos','rest','Je reste là si tu as besoin.']};
let noaPedaEtat='repos';
function noaPeda(etat){const x=NOA_PEDA[etat];if(!x)return;noaPedaEtat=etat;
  document.querySelectorAll('.noa-cote').forEach(e=>{e.dataset.peda=etat;const b=e.querySelector('b'),s=e.querySelector('[data-noa-dit]');if(b.textContent!==x[0])b.textContent=x[0];if(s.textContent!==x[2])s.textContent=x[2]});
  NOA_VIE.pose(x[1])}
/* ---------- moteurs d'animation ----------
   Un moteur : creer(canvas, dossier) → {pret, pose(nom), intensite(0..1,25), jouer(audio, piste, energie), taire(), pause(), reprendre(), detruire()}.
   Un futur moteur (neuronal, 3D) s'ajoute ici avec les mêmes fonctions ; NOA_ANIM choisit le moteur et les images de chaque tenue. */
const noaMoteur=async(M,Classe,canvas,dossier,options)=>{
  const a=new M[Classe](canvas,{assets:new URL(dossier,document.baseURI),auto:false,motionEnabled:true,pixelWidth:400,maxFPS:15,...options});
  await a.ready;let tourne=false;
  return{avatar:a,
    pose:n=>{if(!a.media&&a.states.has(n)&&a.current!==n)a.setPose(n,260)},
    bouche:n=>{if(!a.media&&a.states.has(n)&&a.current!==n)a.setPose(n,70)},
    cadence:n=>{a.maxFPS=n},
    intensite:x=>a.setMotionIntensity(x),
    jouer:(audio,piste,energie)=>{a.setMotionEnvelope(energie);a.attachMedia(audio,M.normalizeTrack(piste,a.states))},
    taire:()=>{a.detachMedia();a.setMotionEnvelope(null);a.setPose('rest')},
    pause:()=>{if(tourne){tourne=false;cancelAnimationFrame(a.frame)}},
    reprendre:()=>{if(!tourne){tourne=true;a.liveFrameTime=null;a.frame=requestAnimationFrame(a.tick)}},
    detruire:()=>{tourne=false;a.destroy()}}};
/* V9 : même photographies que V7, transitions de la bouche lissées (seulement quand une piste anime les lèvres) */
const NOA_MOTEURS={
  v7:{creer:async(c,d)=>noaMoteur(await import('./'+d+'avatar-v7.js'),'NoaAvatarV7',c,d)},
  v9:{async creer(c,d){let M;try{M=await import('./'+d+'avatar-v9.js')}catch(e){return NOA_MOTEURS.v7.creer(c,d)}
    return noaMoteur(M,'NoaAvatarV9',c,d)}},
  /* V12 : option d'essai (mêmes photos, texture de la bouche retravaillée) ; en cas d'échec, moteur habituel */
  v12:{async creer(c,d){try{return await noaMoteur(await import('./noa/v12/avatar-v12.js'),'NoaAvatarV12',c,d)}catch(e){return NOA_MOTEURS.v9.creer(c,d)}}},
  /* V40 : sa liste d'images (noa/v40/) ajoute quatre poses ; les images déjà en place restent lues dans le dossier V7 */
  v40:{async creer(c,d){try{const ici=u=>/\/noa\/v40\/(atlas\.json|atlas-v40\.webp)/.test(u)?u:u.replace('/noa/v40/','/noa/v7/');
    return await noaMoteur(await import('./noa/v40/avatar-v40.js'),'NoaAvatarV40',c,'noa/v40/',{fetcher:u=>fetch(ici(u)),imageLoader:u=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ko(Error('Image indisponible'));i.src=ici(u)})})}catch(e){return NOA_MOTEURS.v9.creer(c,d)}}}};
/* V62 (activé par défaut à la demande de Benjamin) : la bouche suit les échantillons de la voix déjà programmée, image par image, au lieu du volume toutes les 80 ms.
   Toujours une estimation acoustique : Gemini ne donne pas le minutage des sons. Le pont ne joue aucun son. Échec : moteur V40. */
const noaVisible=()=>NOA_VIE.vu&&!document.hidden&&noaOn()&&noaPref.anime()&&!noaPref.eco()&&!noaPref.calme();
NOA_MOTEURS.v62={async creer(c,d){try{
  const ici=u=>/\/noa\/v62\/atlas-fast-v52\./.test(u)?u:u.replace('/noa/v62/',/\/(atlas\.json|atlas-v40\.webp)/.test(u)?'/noa/v40/':'/noa/v7/');
  const [M,P]=await Promise.all([import('./noa/v62/avatar-live-v45.js'),import('./noa/v62/production-bridge-v53.js')]);
  const m=await noaMoteur(M,'NoaAvatarLiveV45',c,'noa/v62/',{fetcher:u=>fetch(ici(u)),imageLoader:u=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ko(Error('Image indisponible'));i.src=ici(u)})});
  const live=new P.ProductionNoa53({avatar:m.avatar,pauseLegacy:m.pause,resumeLegacy:m.reprendre,isVisible:noaVisible}),
    ancien={pose:m.pose,bouche:m.bouche,cadence:m.cadence,jouer:m.jouer,taire:m.taire,detruire:m.detruire};
  return Object.assign(m,{direct:(ctx,buf,at)=>live.schedule(ctx,buf,at),
    directStop:()=>{if(!live.live)return;const x=live.diagnostics().live;if(x&&x.observations>5)noaDiag={fps:Math.round(x.meanActiveFPS||0),compact:m.avatar.liveQuality==='compact'};live.finish()},
    pause:()=>live.visibility(false),reprendre:()=>live.visibility(true),
    pose:n=>{if(!live.live)ancien.pose(n)},bouche:n=>{if(!live.live)ancien.bouche(n)},cadence:n=>{if(!live.live)ancien.cadence(n)},
    jouer:(...a)=>{live.finish();ancien.jouer(...a)},taire:()=>{live.finish();ancien.taire()},detruire:()=>{live.destroy();ancien.detruire()}})}
  catch(e){return NOA_MOTEURS.v40.creer(c,d)}}};
let noaDiag=null,noaTour=''; /* noaTour : mode choisi pour la réponse en cours ('direct' ou 'volume'), jamais changé vers 'direct' en route */
const NOA_ANIM={ivoire:{get moteur(){return S.set.noaHD!==false?(S.set.noaDirect!==false?'v62':'v40'):S.set.noaNet===true?'v12':S.set.noaLisse!==false?'v9':'v7'},dossier:'noa/v7/'}};
/* un seul moteur et un seul dessin à la fois : on déplace le dessin dans l'emplacement affiché, sans tout recharger */
const NOA_VIE={m:null,c:null,enCours:null,ko:false,fin:0,
  possible(){return noaOn()&&noaPref.anime()&&!noaPref.eco()&&!noaPref.calme()&&!this.ko},
  delai:18e4,vu:true,oeil:null,
  /* dessin arrêté quand Noa n'est pas à l'écran ; plus lent quand elle ne parle pas, pour laisser l'appareil au reste */
  regler(h){if(!this.m)return;this.m.cadence(noaBoucheT||noaDemo?24:h.classList.contains('noa-vivant')?12:15);
    if(this.oeil&&this.oeil.h===h){if(this.vu)this.m.reprendre();else this.m.pause();return}
    if(this.oeil)this.oeil.o.disconnect();const o=new IntersectionObserver(l=>{this.vu=l[l.length-1].isIntersecting;if(this.m&&this.c&&this.c.parentNode===h){if(this.vu)this.m.reprendre();else this.m.pause()}});this.oeil={h,o};this.vu=true;o.observe(h);this.m.reprendre()},
  hote(){return document.querySelector('figure.noa[data-tenue=ivoire]:not(.noa-compact)')},
  pose(n){if(this.m)this.m.pose(n)},
  async monter(){const h=this.hote();
    if(!h||!this.possible()||document.hidden){if(this.m){this.m.pause();this.m.taire();if(this.c)this.c.remove();if(!this.possible())this.liberer();else if(!this.fin)this.fin=setTimeout(()=>this.liberer(),this.delai)}return}
    clearTimeout(this.fin);this.fin=0;
    if(!this.m){if(this.enCours)return;const d=NOA_ANIM.ivoire,c=document.createElement('canvas');c.className='noa-toile';c.setAttribute('aria-hidden','true');
      /* l'écran s'affiche d'abord : la préparation des images bloque l'appareil un court instant */
      this.enCours=new Promise(r=>setTimeout(r,300)).then(()=>NOA_MOTEURS[d.moteur].creer(c,d.dossier));
      try{this.m=await this.enCours;this.c=c}catch(e){this.ko=true;return}finally{this.enCours=null}
      this.m.intensite(noaPref.force()/100);return this.monter()}
    if(this.c.parentNode!==h){h.insertBefore(this.c,h.querySelector('figcaption,.noa-ondes'));this.m.pose(h.classList.contains('noa-conv')?(noaDernier==='accueil'?'smile80':'rest'):NOA_PEDA[noaPedaEtat][1])}
    this.m.intensite(noaPref.force()/100);this.regler(h)},
  liberer(){clearTimeout(this.fin);this.fin=0;if(this.m){this.m.detruire();this.m=null}if(this.c){this.c.remove();this.c=null}}};
/* ---------- bouche suivant le volume de la voix (conversation) ----------
   Gemini ne donne pas le minutage des sons : on mesure le volume de chaque morceau reçu et on ouvre plus ou moins la bouche au
   moment où il est joué. Silence : bouche fermée. Les formes ne correspondent pas aux sons prononcés. */
let noaFile=[],noaBoucheT=0,noaHorloge=null,noaPic=.1;
function noaParle(ctx,buf,at){if(!noaOn()||!noaPref.bouche()||noaMuette())return;
  if(noaTour!=='volume'&&NOA_VIE.m&&NOA_VIE.m.direct){if(NOA_VIE.m.direct(ctx,buf,at)){noaTour='direct';return}NOA_VIE.m.directStop()}
  noaTour='volume';
  const d=buf.getChannelData(0),n=Math.max(1,Math.round(buf.sampleRate/25)),v=[];
  for(let i=0;i<d.length;i+=n){let s=0,k=Math.min(n,d.length-i);for(let j=0;j<k;j++)s+=d[i+j]*d[i+j];v.push(Math.sqrt(s/k))}
  noaHorloge=ctx;noaFile.push({at,pas:n/buf.sampleRate,v});if(!noaBoucheT){noaBoucheT=setInterval(noaBouche,80);if(NOA_VIE.m)NOA_VIE.m.cadence(24)}}
function noaBouche(){const t=noaHorloge?noaHorloge.currentTime-(noaHorloge.outputLatency||0):0;
  while(noaFile.length&&noaFile[0].at+noaFile[0].v.length*noaFile[0].pas<t)noaFile.shift();
  if(!noaFile.length){clearInterval(noaBoucheT);noaBoucheT=0;if(NOA_VIE.m){NOA_VIE.m.bouche('rest');NOA_VIE.m.cadence(15)}return}
  const s=noaFile[0],x=t<s.at?0:s.v[Math.min(s.v.length-1,Math.floor((t-s.at)/s.pas))];noaPic=Math.max(x,noaPic*.995,.06);const r=x/noaPic;
  if(NOA_VIE.m)NOA_VIE.m.bouche(r<.1?'rest':r<.28?'A10':r<.48?'A20':r<.72?'A32':'A55')}
function noaTais(){noaTour='';if(NOA_VIE.m&&NOA_VIE.m.directStop)NOA_VIE.m.directStop();if(!noaFile.length&&!noaBoucheT)return;noaFile=[];noaBouche()}
/* ---------- synchronisation : une piste ne vaut que pour l'enregistrement avec lequel elle a été faite ---------- */
let noaDemo=null;
function noaSynchro(audio,piste,energie){if(!NOA_VIE.m||!Array.isArray(piste)||!piste.length)return false;NOA_VIE.m.jouer(audio,piste,energie);return true}
function noaDemoStop(){if(!noaDemo)return;const d=noaDemo;noaDemo=null;d.a.pause();URL.revokeObjectURL(d.a.src);if(NOA_VIE.m)NOA_VIE.m.taire();noaDemoBouton()}
function noaDemoBouton(){const b=document.querySelector('[data-noa-demo]');if(b){b.textContent=noaDemo?'Arrêter la démonstration':'Écouter la démonstration';b.setAttribute('aria-pressed',String(!!noaDemo))}}
async function noaDemoJouer(){if(noaDemo)return noaDemoStop();stopSay();const d=NOA_ANIM.ivoire.dossier,a=new Audio(),x=noaDemo={a};
  /* le son doit démarrer pendant le toucher (iPhone) : on ouvre le lecteur tout de suite, avec un silence, puis on lui donne le fichier */
  a.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';a.play().catch(()=>{});noaDemoBouton();
  try{const [s,p,e]=await Promise.all([fetch(d+'noa-bilingue.mp3').then(r=>{if(!r.ok)throw 0;return r.blob()}),fetch(d+'noa-timeline.json').then(r=>r.json()),fetch(d+'noa-energy.json').then(r=>r.json())]);
    if(noaDemo!==x)return;a.src=URL.createObjectURL(s);a.muted=noaMuette();a.onended=noaDemoStop;noaSynchro(a,p,e);await a.play()}
  catch(e){if(noaDemo===x){noaDemoStop();toast('Démonstration indisponible (réseau nécessaire la première fois).')}}}
/* à côté d'un exercice ou d'une leçon */
const noaCote=etat=>{const x=NOA_PEDA[etat];return`<div class="noa-cote${noaPref.petit()?' petit':''}" data-peda="${etat}"><figure class="noa noa-vivant" data-fixe data-tenue="${noaTenue('')}"><img src="${noaSrc(noaTenue(''))}" alt="" width="599" height="656" decoding="async"></figure><p><b>${x[0]}</b><span data-noa-dit>${x[2]}</span></p></div>`};
function noaPlacer(){const app=document.getElementById('app');if(!app||typeof S==='undefined')return;
  if(noaOn()){const q=app.querySelector('.q-wrap'),l=app.querySelector('.lesson-grid .lbody');
    if(app.dataset.w==='quiz'&&q&&!app.querySelector('.noa-cote')){noaPedaEtat=Q&&Q.fb?(Q.fb.ok?'reussite':'correction'):Q&&Q.qs[Q.i]&&Q.qs[Q.i].redone?'encouragement':'attente';q.insertAdjacentHTML('beforebegin',noaCote(noaPedaEtat))}
    else if(l&&!app.querySelector('.noa-cote')){noaPedaEtat='explication';l.insertAdjacentHTML('afterbegin',noaCote('explication'))}
    const r=app.querySelector('.res');if(r&&!app.querySelector('.noa-cote')){const p=parseInt((r.querySelector('#bilan-h')||{}).textContent,10);noaPedaEtat=p>=70?'reussite':'encouragement';r.insertAdjacentHTML('afterbegin',noaCote(noaPedaEtat))}}
  NOA_VIE.monter()}
let noaAFaire=0;const noaPrevu=()=>{if(!noaAFaire)noaAFaire=requestAnimationFrame(()=>{noaAFaire=0;noaPlacer()})};
new MutationObserver(l=>{if(l.some(m=>[...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&n.className!=='noa-toile')))noaPrevu()}).observe(document.getElementById('app'),{childList:true,subtree:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)noaDemoStop();noaPrevu()});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',noaPrevu);
/* ---------- dressing et réglages ---------- */
let noaVu=null;
function rNoa(){const vu=noaVu||noaChoix(),m=noaMode();
  const sw=(k,titre,aide,on)=>`<label class="switch"><span>${titre}<br><span class="muted small">${aide}</span></span><input type="checkbox" data-noa-set="${k}" ${on?'checked':''}></label>`;
  return`<div class="stack"><div class="top"><a class="back" href="#/reglages">‹ Réglages</a><h1>Noa</h1></div>
  <section class="card stack">${sw('noaOn','Afficher Noa','Sans elle, le professeur IA fonctionne comme avant',noaOn())}
  ${sw('noaPetit','Affichage réduit','Noa plus petite à côté des exercices et des leçons',noaPref.petit())}
  ${sw('noaVie','Animations','Regard, respiration, expressions · tenue ivoire',noaPref.anime())}
  <label class="noa-force"><span>Intensité des mouvements : <output data-noa-val>${noaPref.force()} %</output></span><input type="range" min="0" max="125" step="5" value="${noaPref.force()}" data-noa-force></label>
  ${sw('noaSon','Voix de Noa','Si tu la décoches, la conversation reste lisible à l’écrit',noaPref.son())}
  ${sw('noaEco','Mode économie','Portrait fixe, rien de plus à télécharger',S.set.noaEco===true)}
  ${noaPref.calme()?'<p class="muted small">Ton appareil demande de réduire les animations : Noa reste immobile.</p>':''}
  ${sw('noaAnim','Animation d’accueil','Courte boucle muette, quand les animations sont désactivées',S.set.noaAnim===true)}
  <p class="muted small">Personnage fictif, images générées par IA. Ses lèvres ne reproduisent pas les sons exacts : ce n’est pas un modèle de prononciation.</p></section>
  <section class="card stack" aria-labelledby="noa-demo"><h2 id="noa-demo">Présentation de Noa</h2>
  <figure class="noa noa-present noa-vivant" data-fixe data-tenue="ivoire"><img src="${noaSrc('ivoire')}" alt="Noa, professeure virtuelle" width="599" height="656"></figure>
  <button type="button" class="btn ghost" data-noa-demo aria-pressed="false">Écouter la démonstration</button>
  <details class="noa-av"><summary>Réglages avancés</summary>
  ${sw('noaBouche','Bouche animée par la voix','En conversation, mouvement approximatif selon le volume',noaPref.bouche())}
  ${sw('noaLisse','Bouche lissée','Désactive pour comparer avec la version précédente',S.set.noaLisse!==false)}
  ${sw('noaDirect','Synchronisation précise de la bouche',noaDiag?`Dernière réponse : ${noaDiag.fps} images par seconde${noaDiag.compact?', mode compact':''}`:'Activée : la bouche suit la voix de plus près (estimation d’après le son)',S.set.noaDirect!==false)}
  ${sw('noaHD','Visage haute qualité','Activé. Décoche seulement si Noa rame : les deux réglages de bouche ci-dessous reprennent alors la main',S.set.noaHD!==false)}
  ${sw('noaNet','Dents plus nettes (essai)','Mouvement un peu moins fluide : compare et dis ce que tu préfères',S.set.noaNet===true)}
  </details>
  <p class="muted small">Essai de synchronisation des lèvres sur un enregistrement. La prononciation hébraïque de cet essai n’a pas été validée : ne l’utilise pas comme modèle.</p></section>
  <section class="card stack" aria-labelledby="noa-d"><h2 id="noa-d">Dressing</h2>
  <fieldset class="noa-modes"><legend>Choix de la tenue</legend>${[['manuel','Je choisis'],['auto','Selon l’activité'],['jour','Une par jour']].map(([v,l])=>`<label><input type="radio" name="noa-mode" data-noa-mode value="${v}" ${m===v?'checked':''}> ${l}</label>`).join('')}</fieldset>
  ${m==='manuel'?`${NOA_RENDUS['2d'].html('apercu',vu,'repos').replace('<figure ','<figure data-fixe ')}
  <div class="noa-mini" role="group" aria-label="Tenues">${Object.entries(NOA_TENUES).map(([k,[n,u]])=>`<button type="button" data-noa-voir="${k}" aria-pressed="${k===vu}"><img src="${noaSrc(k)}" alt="" width="599" height="656" loading="lazy"><b>${n}</b><small>${u}</small></button>`).join('')}</div>
  <button type="button" class="btn" data-noa-ok ${vu===noaChoix()?'disabled':''}>${vu===noaChoix()?'Tenue actuelle':'Porter cette tenue'}</button>`
  :`<p class="muted small">${m==='jour'?'Aujourd’hui : '+NOA_TENUES[noaTenue('')][0]+'.':'Ivoire au quotidien, robe noire en conversation libre, business chic en hébreu professionnel.'}</p>`}</section></div>`}
function noaPlein(on){const s=document.querySelector('.noa-scene');if(!s)return;s.classList.toggle('plein',on);document.body.classList.toggle('noa-plein-on',on);const b=s.querySelector('[data-noa-plein]');b.textContent=on?'Quitter le plein écran':'Plein écran';b.setAttribute('aria-pressed',String(on));if(on)b.focus()}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(b=q('[data-noa-plein]'))return noaPlein(b.getAttribute('aria-pressed')!=='true');
  if(b=q('[data-noa-voir]')){noaVu=b.dataset.noaVoir;const y=scrollY;route();scrollTo(0,y);const n=document.querySelector(`[data-noa-voir="${noaVu}"]`);if(n)n.focus({preventScroll:true});return}
  if(q('[data-noa-demo]'))return noaDemoJouer();
  if(q('[data-noa-ok]')&&noaVu){S.set.noaTenue=noaVu;save();noaVu=null;const y=scrollY;route();scrollTo(0,y);toast('Noa porte cette tenue.')}});
document.addEventListener('change',e=>{const t=e.target;if(t.hasAttribute('data-noa-force')){S.set.noaInt=+t.value;save();const o=document.querySelector('[data-noa-val]');if(o)o.textContent=t.value+' %';if(NOA_VIE.m)NOA_VIE.m.intensite(noaPref.force()/100)}else if(t.dataset.noaSet){S.set[t.dataset.noaSet]=t.checked;save();if(t.dataset.noaSet==='noaLisse'||t.dataset.noaSet==='noaNet'||t.dataset.noaSet==='noaHD'||t.dataset.noaSet==='noaDirect'){noaTais();noaDemoStop();NOA_VIE.liberer()}if(t.dataset.noaSet==='noaBouche'||t.dataset.noaSet==='noaSon')noaTais();if(t.dataset.noaSet==='noaSon'&&noaDemo)noaDemo.a.muted=noaMuette();noaPrevu()}else if(t.hasAttribute('data-noa-mode')){S.set.noaMode=t.value;save();noaVu=null;const y=scrollY;route();scrollTo(0,y);const n=document.querySelector(`[data-noa-mode][value="${t.value}"]`);if(n)n.focus({preventScroll:true})}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('noa-plein-on'))noaPlein(false)});
addEventListener('hashchange',()=>{document.body.classList.remove('noa-plein-on');noaVu=null;noaDemoStop()});
