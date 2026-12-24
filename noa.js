/* Noa, la professeure virtuelle (chantier 6). Personnage adulte fictif, images générées par IA et fournies par Benjamin.
   Couche d'affichage seulement : elle habille le professeur IA existant, sans le remplacer.
   Rendu 2D (images fixes). Un rendu 3D (NOA.glb) pourra être ajouté dans NOA_RENDUS avec les mêmes fonctions : html, etat, tenue.
   Il n'y a ni modèle 3D, ni synchronisation des lèvres : « Parle » est signalé par un halo, la bouche ne bouge pas. */
const NOA_TENUES={ivoire:['Ivoire','Apprentissage quotidien'],noire:['Robe noire','Conversation libre'],business:['Business chic','Hébreu professionnel'],bordeaux:['Bordeaux','Révisions et immersion']};
const NOA_ETATS={repos:'Au repos',accueil:'Accueil',ecoute:'Je t’écoute',reflexion:'Je réfléchis',parole:'Je parle',coupe:'Micro coupé',erreur:'Problème technique',fin:'Fin de séance'};
/* états du moteur vocal (PF_ST) → états de Noa */
const NOA_VOIX={co:'reflexion',ec:'ecoute',pa:'parole',re:'reflexion',fi:'reflexion',at:'ecoute',mu:'coupe',ho:'erreur'};
const noaOn=()=>S.set.noaOn!==false;
const noaMode=()=>['auto','jour'].includes(S.set.noaMode)?S.set.noaMode:'manuel';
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
function noaEtat(etat){if(!Object.hasOwn(NOA_ETATS,etat))return;noaDernier=etat;document.querySelectorAll('figure.noa:not([data-fixe])').forEach(e=>NOA_RENDUS['2d'].etat(e,etat))}
const noaVoix=st=>{if(NOA_VOIX[st])noaEtat(NOA_VOIX[st])};
/* écran de conversation : Noa à mi-corps, ou rien (l'appelant garde alors son illustration) */
function noaConv(c,etat){noaDernier=etat;return`<div class="noa-scene">${NOA_RENDUS['2d'].html('conv',noaTenue(noaContexte(c)),etat)}<div class="noa-outils"><button type="button" class="btn ghost small" data-noa-plein aria-pressed="false">Plein écran</button><a class="btn ghost small" href="#/noa">Tenue et réglages</a></div></div>`}
function noaCarte(){return noaOn()?`<a class="card noa-carte" href="#/prof">${NOA_RENDUS['2d'].html('compact',noaTenue(''),'accueil')}<span><b>Apprendre avec Noa</b><span class="muted small"><span lang="he" dir="rtl">בּוֹא נִלְמַד יַחַד!</span><br>Apprenons ensemble !</span></span></a>`:''}
/* ---------- dressing ---------- */
let noaVu=null;
function rNoa(){const vu=noaVu||noaChoix(),m=noaMode();
  return`<div class="stack"><div class="top"><a class="back" href="#/reglages">‹ Réglages</a><h1>Noa</h1></div>
  <section class="card stack"><label class="switch"><span>Afficher Noa<br><span class="muted small">Sans elle, le professeur IA fonctionne comme avant</span></span><input type="checkbox" data-noa-set="noaOn" ${noaOn()?'checked':''}></label>
  <label class="switch"><span>Animation d’accueil<br><span class="muted small">Courte boucle muette, tenue ivoire seulement</span></span><input type="checkbox" data-noa-set="noaAnim" ${S.set.noaAnim===true?'checked':''}></label>
  <p class="muted small">Personnage fictif, images générées par IA. Sa bouche ne suit pas la voix.</p></section>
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
  if(q('[data-noa-ok]')&&noaVu){S.set.noaTenue=noaVu;save();noaVu=null;const y=scrollY;route();scrollTo(0,y);toast('Noa porte cette tenue.')}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.noaSet){S.set[t.dataset.noaSet]=t.checked;save()}else if(t.hasAttribute('data-noa-mode')){S.set.noaMode=t.value;save();noaVu=null;const y=scrollY;route();scrollTo(0,y);const n=document.querySelector(`[data-noa-mode][value="${t.value}"]`);if(n)n.focus({preventScroll:true})}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('noa-plein-on'))noaPlein(false)});
addEventListener('hashchange',()=>{document.body.classList.remove('noa-plein-on');noaVu=null});
