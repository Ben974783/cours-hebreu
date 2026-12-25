/* Le prof : mode écrit, sans micro ni son. Même scène, mêmes consignes, mêmes corrections et même bilan que la conversation orale,
   mais par le modèle texte (une requête par message). La séance orale et la séance écrite d'une même scène partagent S.prof.cur. */
/* PW : {c, who, log, users, q, busy, err}, déclaré dans prof_scenes.js */
const PW_FMT=()=>`

Nous échangeons PAR ÉCRIT, dans une messagerie : écris, ne parle pas. L’élève peut écrire en hébreu (avec ou sans voyelles), en phonétique latine, ou en français s’il bloque.
Réponds uniquement en JSON :
{"eleve":{"he":"…","phon":"…"},"corrections":[{"type":"…","faux":"…","juste":"…","juste_he":"…","phrase_he":"…","phrase_phon":"…","phrase_fr":"…","pourquoi":"…"}],"prof":[{"he":"…","phon":"…","fr":"…"}],"nouvelle_question":true,"theme":"…"}
- "eleve" : ce que l’élève vient d’écrire, vocalisé et en phonétique, SANS le corriger ; vide s’il a écrit en français.
- "corrections" : seulement les vraies erreurs de son dernier message (genre, nombre, verbe, préposition, ordre, mot faux). L’absence de voyelles, une orthographe pleine ou défective, une phonétique approximative et une variante correcte ne sont PAS des erreurs. En cas de doute, []. "type" : genre, nombre, verbe, preposition, ordre, vocabulaire ou autre ; "faux" et "juste" en phonétique ; "pourquoi" : la règle en français, 12 mots au maximum.
- "prof" : ta réponse, une à trois phrases courtes ; "he" en hébreu avec toutes les voyelles, "phon" en phonétique à la française, "fr" la traduction. Une phrase dite en français a "he" et "phon" vides.
- "nouvelle_question" : true si tu poses une nouvelle question, false si tu fais reformuler.
- "theme" : le sujet précis de cet échange, en français, 2 à 6 mots.
-${PF_FIAB_JSON}${S.set.profDif==='f'?'\n- Correction différée : ne signale rien dans "prof", mais remplis quand même "corrections".':''}`;
function rEcrire(l,s){
  const P=pfStore(),L=(l&&parFind(l))||parFind(pfCurDef().l);s=PF_SC[s]&&pfScenes(L).includes(s)?s:pfScenes(L)[0];
  pfOuvre(L.id,s);
  if(!PW||PW.c!==P.cur)PW={c:P.cur,who:pfWho(L.id,s),log:PF_OLD&&PF_OLD.c===P.cur?PF_OLD.log:[],users:PF_OLD&&PF_OLD.c===P.cur?PF_OLD.users:0,act:PF_OLD&&PF_OLD.c===P.cur?pfActif(PF_OLD):0,q:Promise.resolve(),busy:false,err:'',t0:Date.now()};
  return'<div class="pf pf-conv pw" id="pw-c"></div>'}
function pwDraw(){
  const r=document.getElementById('pw-c');if(!r||!PW)return;const c=PW.c,L=parFind(c.l),g=pfCfg();
  r.innerHTML=`<div class="pf-top"><a class="back" href="${pfRet(c.l)}" aria-label="Retour aux scènes">‹</a><div class="pf-tt"><h1>${esc(pfTitre(c))}</h1><p>${pfAvec(c.l,c.s)}, par écrit</p></div><button type="button" class="pf-bil" data-pw-bilan ${PW.log.length?'':'disabled'}>Bilan</button></div><div id="pf-bar"></div>
  <div id="pf-artw">${noaOn()?noaConv(c,'accueil'):pfArt(c.s,true,PW.who.g)}</div>${pfHors()}
  ${!g?pfKeyForm():!g.txt?'<p class="card">Cette clé ne donne pas accès à un modèle texte Gemini : le mode écrit n’est pas disponible.</p>':`<div id="pw-log" class="pf-log" aria-live="polite"></div>
  <form class="pw-f" data-pw-form><label class="sr-only" for="pw-in">Ton message</label><div class="pw-r"><input class="hin" id="pw-in" dir="auto" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="כתוב כאן…"><button class="btn" id="pw-go">Envoyer</button></div>
  <div class="row"><button type="button" class="kbt" data-act="kbtoggle">⌨ Clavier hébreu</button><button type="button" class="kbt" data-pw-aide>Je bloque</button><a class="kbt" href="#/prof?l=${c.l}&s=${c.s}">Parler</a></div>${kbHtml()}</form>`}`;
  pfHead();pwLog();if(g&&g.txt&&!PW.log.length&&!PW.busy)pwSend('')}
function pwLog(){const e=document.getElementById('pw-log');if(!e||!PW)return;
  noaEtat(PW.busy?'reflexion':PW.err?'erreur':PW.fini?'fin':'repos');
  e.innerHTML=PW.log.map(pfBub).join('')+(PW.busy?'<p class="pw-w" role="status">Le prof écrit…</p>':'')+(PW.err?`<div class="pf-err" role="alert"><p>${esc(PW.err)}</p><button type="button" class="btn small" data-pw-re>Réessayer</button></div>`:'')+(PW.log.length?'<p class="muted small">Réponses et corrections proposées par l’IA, non vérifiées.</p>':'')+(PW.fini?'<button type="button" class="btn" data-pw-bilan>Séance terminée : voir mon bilan</button>':'');
  const b=document.querySelector('.pf-bil');if(b)b.disabled=!PW.log.length;const g=document.getElementById('pw-go');if(g)g.disabled=PW.busy;
  if(PW.log.length){const f=document.querySelector('.pw-f');if(f)f.scrollIntoView({block:'end',behavior:'auto'})}}
async function pwSend(txt){
  const w=PW;if(!w||w.busy)return;w.act=(w.act||0)+Math.min(18e4,Date.now()-(w.tl||w.t0));w.tl=Date.now();w.closed=1;w.busy=true;w.err='';w.last=txt;pwLog();
  const hist=w.log.slice(-10).map(x=>(x.u?'Élève : '+x.u.raw+'\n':'')+(x.p?'Professeur : '+(x.p.ph||[]).map(f=>f.he||f.fr).join(' '):'')).join('\n');
  try{const a=await pfJson(pfPrompt(w.c,true)+PW_FMT(),(hist?'Échange jusqu’ici :\n'+hist+'\n\n':'')+(txt?'Nouveau message de l’élève : '+txt.slice(0,500):w.c.q?'Reprends la conversation : pose la question suivante.':'Commence : salue-moi, dis ton prénom et pose ta première question.'));
    const ph=(Array.isArray(a&&a.prof)?a.prof:[]).slice(0,6).map(f=>({he:pfS(f&&f.he),phon:pfS(f&&f.phon),fr:pfS(f&&f.fr)})).filter(f=>f.he||f.fr);if(!ph.length)throw pfErr('Réponse illisible.');
    const x={id:++PF_TID,u:txt?{w:'e',raw:txt.slice(0,500)}:null,p:{w:'p',raw:ph.map(f=>f.he||f.fr).join(' '),ph},co:txt&&Array.isArray(a.corrections)?pfCohere(a.corrections.map(pfCorr).map(c=>pfControle(c,txt,true)).filter(Boolean).slice(0,3),w.log):[]};
    if(x.u&&a.eleve&&/[א-ת]/.test(a.eleve.he||'')){x.u.he=pfS(a.eleve.he);x.u.phon=pfS(a.eleve.phon)}
    w.log.push(x);pfMemo(a.theme,ph.map(f=>f.he));if(txt)w.users++;const fin=w.c.q>=PF_Q&&!!txt;if(a.nouvelle_question!==false&&w.c.q<pfMaxQ(w.c))w.c.q++;if(fin)w.fini=true;
    w.c.lines=w.log.flatMap(y=>[y.u,y.p]).filter(Boolean).slice(pfType(w.c.l)==='libre'?-12:-6).map(y=>({w:y.w,raw:y.raw.slice(0,200),he:y.he||y.raw.slice(0,200)}));PF_OLD=w;save()
  }catch(e){w.err=e instanceof SyntaxError?'Réponse illisible.':e.message||'Le prof n’a pas répondu.'}
  w.busy=false;if(PW!==w)return;pfHead();pwLog();const i=document.getElementById('pw-in');if(i){if(!w.err&&i.value===txt)i.value='';if(matchMedia('(pointer:fine)').matches)i.focus({preventScroll:true})}}
document.addEventListener('submit',e=>{if(!e.target.closest('[data-pw-form]'))return;e.preventDefault();const t=document.getElementById('pw-in').value.trim();if(t)pwSend(t)});
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);
  if(q('[data-pw-aide]'))return void pwSend('Je bloque : traduis ta question en français et donne-moi deux mots pour répondre.');
  if(q('[data-pw-re]'))return void pwSend(PW&&PW.last||'');
  if(q('[data-pw-bilan]')){if(PW){PF_OLD=PW;PW=null}return void pfBilan()}});
