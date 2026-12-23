/* « Parler en hébreu » : prépare un message personnalisé (niveau, leçon, mots, mots difficiles) à coller dans l'appli Claude ou ChatGPT,
   puis ouvre l'appli choisie, où la conversation se fait en mode vocal. Rien n'est envoyé par l'application : le message passe par le presse-papiers.
   Chargé avant app.js : aucune référence à app.js au chargement. */
const PAR_AI={claude:['Claude','https://claude.ai/new'],gpt:['ChatGPT','https://chatgpt.com/']};
const PAR_SC=[['lecon','Autour de ma leçon','une conversation qui fait utiliser le thème et le vocabulaire de ma leçon'],['cafe','Au café ou au restaurant','je suis client dans un café ou un restaurant, tu es le serveur'],['marche','Au marché, dans un magasin','je fais des achats, tu es le vendeur'],['rencontre','Faire connaissance','nous venons de nous rencontrer et nous faisons connaissance'],['famille','Famille et vie quotidienne','nous parlons de ma famille et de ma journée'],['voyage','En voyage','je voyage en Israël : hôtel, transport, demander mon chemin'],['travail','Au travail','une conversation entre collègues au bureau'],['libre','Conversation libre','demande-moi de quoi j’ai envie de parler']];
let PAR={sc:'lecon',l:null};
const parLevel=id=>/^ia\d/.test(id)?'avance':/^ip\d/.test(id)?'interplus':/^i\d/.test(id)?'inter':/^d\d/.test(id)?'debutant':'faux';
const parFind=id=>lessonById(id)||debById(id)||interById(id);
function parDefault(){
  const lv=levelNow();
  if(!lv)return(knownIds().length?nextLesson()||LESSONS[0]:DEB[0]).id;
  if(lv==='faux'){const h=(S.hist||[]).slice().reverse().find(e=>e.kind==='lesson'&&lessonById(e.ref));return(lessonInProgress()||(h&&lessonById(h.ref))||nextLesson()||LESSONS[0]).id}
  const h=(S.hist||[]).slice().reverse().find(e=>e.ref&&parFind(e.ref)&&parLevel(e.ref)===lv);if(h)return h.ref;
  const r=levelResume(lv),id=r&&r.href.split('/').pop();return id&&parFind(id)?id:LESSONS[0].id}
/* éléments communs à la consigne (message à copier et prof intégré) */
function parParts(L){
  const lv=parLevel(L.id),fem=S.set.parG==='f',w=x=>x.he+' ('+x.fr+')',clean=t=>String(t).replace(/<[^>]+>/g,'');
  const words=(L.itemIds||[]).map(i=>ITEMS[i]).filter(x=>x&&x.kind==='word'&&!/racine/.test(x.fr)).slice(0,12);
  const hard=hardIds().map(i=>ITEMS[i]).filter(x=>x&&x.kind!=='phrase').slice(0,8);
  return{fem,who:`Je suis francophone et je suis ${fem?'une femme : parle-moi au féminin':'un homme : parle-moi au masculin'}.`,level:`${levelById(lv).name}, leçon ${L.n} « ${clean(L.title)} »`,
  speak:lv==='debutant'?'- Explique en français et fais-moi dire des mots et des phrases très courtes en hébreu.':'- Parle en hébreu simple et courant, avec des phrases courtes.',
  tense:lv==='debutant'||(lv==='faux'&&L.n<45)?'Utilise seulement le présent : je n’ai pas encore étudié le passé ni le futur.':lv==='faux'||lv==='inter'?'Utilise le présent et le passé : je n’ai pas encore étudié le futur.':'Tu peux utiliser le présent, le passé et le futur.',
  words:words.map(w).join(', ')+(words.length?'.':''),hard:hard.map(w).join(', ')+(hard.length?'.':'')}}
function parMessage(){
  const P=parParts(parFind(PAR.l)),sc=PAR_SC.find(x=>x[0]===PAR.sc)||PAR_SC[0],er=pfErrLines(8);
  return[`Tu es mon professeur particulier d’hébreu moderne et nous avons une conversation orale, en mode vocal. ${P.who}`,
  `Mon niveau : ${P.level}.`,`Situation : ${sc[2]}.`,'','Comment me parler :',P.speak,
  '- Écris chaque phrase en hébreu, puis en phonétique latine.',
  '- Pose une seule question à la fois, puis attends ma réponse. Réponds en deux ou trois phrases au maximum, sans liste.','- '+P.tense,
  '- Si je fais une erreur, redis ma phrase correctement, explique l’erreur en une phrase en français, puis fais-moi répéter.',...PF_RULES,'- Change de situation toutes les 4 questions.',
  '- Si je suis bloqué'+(P.fem?'e':'')+' ou si je parle français, donne-moi la phrase en hébreu avec sa traduction.',
  ...(P.words?['','Mots de ma leçon à me faire utiliser : '+P.words]:[]),...(P.hard?['','Mots que je rate souvent, à replacer dans la conversation : '+P.hard]:[]),
  ...(er.length?['','Mes erreurs des séances précédentes, à me faire retravailler : '+er.join(' ; ')+'.']:[]),
  '','Quand je dis « bilan », fais-moi en français la liste de mes erreurs avec leur correction, des mots nouveaux et de trois phrases à retravailler.','','Commence maintenant : salue-moi en hébreu et pose ta première question.'].join('\n')}
function rParler(l){
  PAR.l=l&&parFind(l)?l:PAR.l&&!l?PAR.l:parDefault();
  const grp=(n,a)=>`<optgroup label="${esc(n)}">${a.filter(x=>!x.soon).map(x=>`<option value="${x.id}" ${x.id===PAR.l?'selected':''}>${x.n} · ${esc(String(x.title).replace(/<[^>]+>/g,''))}</option>`).join('')}</optgroup>`;
  return`<div class="top"><a class="back" href="#/scenes" aria-label="Retour aux scènes">‹</a><h1>Avec Claude ou ChatGPT</h1></div><div class="stack parler">
  <section class="card stack"><p>Une vraie conversation orale en hébreu, corrigée au fur et à mesure, avec ton compte Claude ou ChatGPT.</p>
   <label class="par-f"><span>Situation</span><select data-par="sc">${PAR_SC.map(x=>`<option value="${x[0]}" ${x[0]===PAR.sc?'selected':''}>${esc(x[1])}</option>`).join('')}</select></label>
   <label class="par-f"><span>Leçon</span><select data-par="l">${grp('Débutant',DEB)}${grp('Faux débutant',LESSONS)}${grp('Intermédiaire',INTER)}${grp('Intermédiaire plus',INTERP)}${grp('Avancé',INTERA)}</select></label>
   <label class="par-f"><span>L’IA me parle</span><select data-par="g"><option value="m">au masculin</option><option value="f" ${S.set.parG==='f'?'selected':''}>au féminin</option></select></label>
   ${Object.entries(PAR_AI).map(([k,[n,u]])=>`<a class="btn" data-par-go="${k}" href="${u}" target="_blank" rel="noopener noreferrer">Copier et ouvrir ${n}</a>`).join('')}
   <button type="button" class="btn ghost" data-par-copy>Copier seulement</button><p id="par-st" class="muted small" role="status"></p></section>
  <section class="card stack"><h2>Ensuite, dans Claude ou ChatGPT</h2><ol class="par-steps"><li>Colle le message dans une nouvelle discussion et envoie-le.</li><li>Lance le mode vocal (l’icône près de la zone de saisie, à côté du micro) et parle.</li><li>À la fin, dis « bilan » pour revoir tes erreurs.</li></ol>
   <p class="muted small">Si la conversation ne passe pas en hébreu, vérifie la langue dans les réglages vocaux de l’appli. Il faut une connexion internet et un compte ; les limites d’utilisation de ton abonnement s’appliquent.</p></section>
  <details class="card"><summary>Voir ou modifier le message</summary><textarea id="par-msg" rows="16" aria-label="Message à copier" spellcheck="false">${esc(parMessage())}</textarea></details></div>`}
const parCard=(id)=>`<a class="rev-card par-card" href="#/scenes${id?'?l='+id:''}"><span class="rc-ic">${svgI('mic')}</span><span class="grow"><b>Parler avec le prof</b><br><span class="muted small">${id?'Pratiquer cette leçon à l’oral, avec le prof':'Avec le prof, à ton niveau'}</span></span><span class="chev" aria-hidden="true">›</span></a>`;
/* copie immédiate (synchrone) : indispensable sur iPhone, où la page passe en arrière-plan dès que l’autre appli s’ouvre */
function parCopy(){
  const t=document.createElement('textarea');t.value=document.getElementById('par-msg').value;t.readOnly=true;t.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';
  document.body.appendChild(t);t.focus({preventScroll:true});t.select();t.setSelectionRange(0,t.value.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok}
document.addEventListener('click',e=>{
  const go1=e.target.closest('[data-par-go]'),cp=e.target.closest('[data-par-copy]');if(!go1&&!cp)return;
  const st=document.getElementById('par-st'),name=go1?PAR_AI[go1.dataset.parGo][0]:'Claude ou ChatGPT',say=ok=>st.textContent=ok?`Message copié : colle-le dans ${name}.`:'La copie a échoué. Ouvre « Voir ou modifier le message » et copie le texte à la main.';
  if(parCopy()){say(true);(go1||cp).focus({preventScroll:true});return}
  if(go1)e.preventDefault();
  if(navigator.clipboard)navigator.clipboard.writeText(document.getElementById('par-msg').value).then(()=>{say(true);if(go1)location.href=go1.href},()=>say(false));else say(false)});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.par;if(!k)return;
  if(k==='g'){S.set.parG=e.target.value;save()}else PAR[k]=e.target.value;
  document.getElementById('par-msg').value=parMessage();document.getElementById('par-st').textContent=''});
