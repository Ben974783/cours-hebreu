/* « Mes premiers mots avec Noa » : parcours, dix jeux, progression (V105). Fonctionne sans clé, sans Gemini et sans Noa.
   Adresses : #/mots · #/mots/<univers> · #/mots/<univers>/<jeu>. Progression : S.prog['mots-<univers>'] (sauvegardée avec le reste). */
const MJ={decouvrir:['Découvrir','Image, mot et son'],motimg:['Mot → image','Choisis l’image'],imgmot:['Image → mot','Choisis le mot'],ecoute:['Écouter','Son → image'],memoire:['Mémoire','Paires image et mot'],
  trou:['Phrase à trou','Le mot manquant'],lettres:['Reconstruire le mot','Lettre par lettre'],phrase:['Construire la phrase','Bloc par bloc'],scene:['La scène','Trouve et nomme'],dialogue:['Dialogue','Demande à table']};
/* dimensions évaluées ; « assisted » (avec aide) ne compte jamais */
const MDIM={v:'Reconnaissance visuelle',e:'Compréhension orale',l:'Lecture sans aide',r:'Rappel sans aide',c:'Construction'};
const MDIM_DE={imgmot:'v',ecoute:'e',motimg:'l',lettres:'r',trou:'c',phrase:'c'};
let MQ=null;/* séance en cours */
/* le son : préférence mémorisée sur cet appareil seulement (le silence d'un téléphone ne concerne pas les autres) */
const MSON='hebreu-mots-son',MREP='hebreu-mots-seance'+PSUF,MDUR='hebreu-mots-duree'+PSUF;
const mLs=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
const mSonOk=()=>mVoix()&&!(MQ&&MQ.muet);
/* Sans son, chaque question d'écoute devient un exercice écrit ou visuel sur le même mot (la séance garde sa longueur) ;
   la compréhension orale n'est alors pas évaluée. Au retour du son, les questions non encore répondues redeviennent orales. */
function mAdapter(){if(!MQ)return;const ok=mSonOk();MQ.qs.forEach((q,i)=>{if(i<MQ.i||(i===MQ.i&&MQ.fb))return;
  if(q.g==='ecoute'&&(!ok||q.muet)){q.audio=1;q.g=mStage(MQ.u,q.w)>=3&&!MQ.test?'lettres':'imgmot';delete q.b;delete q.ask;if(i===MQ.i)MQ.sel=[]}
  else if(q.audio&&ok&&!q.muet&&q.g!=='ecoute'&&!q.aide&&!(i===MQ.i&&MQ.sel.length)){delete q.audio;delete q.b;q.g='ecoute'}})}
function mBandeSon(q){if(!mVoix())return q.audio&&!MQ.qs.slice(0,MQ.i).some(x=>x.audio)?`<p class="mw-son" role="status">Aucune voix hébraïque sur cet appareil : exercices écrits à la place. La compréhension orale n’est pas évaluée.</p>`:'';
  return''}
/* son coupé : annoncé une fois par la personne, plus de message ensuite ; une petite icône dans l'en-tête permet de revenir au son */
const mBoutonSon=q=>mVoix()&&q&&(MQ.muet||q.muet&&q.audio)?`<button type="button" class="mw-muet" data-mw="son" aria-label="Réactiver le son" title="Réactiver le son"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/></svg></button>`:'';
const mPanneau=q=>`<div class="mw-ask" role="group" aria-label="Continuer sans écouter">${q.ask==='echec'?'<p role="alert">La lecture audio a échoué.</p>':''}
  <button type="button" class="btn" data-mw="sans1">Remplacer cette question</button><button type="button" class="btn ghost" data-mw="sanstout">Continuer toute la séance sans audio</button><button type="button" class="btn ghost" data-mw="annule">Annuler</button>
  <label class="mw-mem-son"><input type="checkbox" id="mw-retenir"> Mémoriser « sans audio » sur cet appareil</label></div>`;
/* huit univers sans dessins, faits uniquement de mots repris de l'application */
[['greetings','Salutations et politesse'],['numbers','Nombres, dates et heures'],['clothes','Vêtements'],['shopping','Achats et argent'],['work','Travail et études'],['weather','Météo et saisons'],['emotions','Émotions, besoins et santé'],['words','Pronoms, questions et liaisons']]
  .forEach(([id,t])=>{if(!MOTS_UNIVERS.some(u=>u.id===id)){MOTS_UNIVERS.push({id,t,scene:'',ph:['dit']});MOTS[id]=[]}});
/* même référentiel phonétique que les leçons (docs/phonetique.md) : écriture seule */
Object.values(MOTS).forEach(l=>l.forEach(w=>{w.tr=trStd(w.tr,w.he);Object.values(w).forEach(a=>{if(Array.isArray(a)&&typeof a[1]==='string'&&/[א-ת]/.test(a[0]))a[1]=trStd(a[1],a[0])});
  const i=motsId(w),it=ITEMS[i];if(it&&/^mots-/.test(i))it.tr=w.tr}));
const mPlusCache={};
/* les mots de l'extension : identifiant du vocabulaire, textes repris tels quels */
const mPlus=u=>mPlusCache[u]||(mPlusCache[u]=(MOTS_EXT[u]||'').split(' ').filter(id=>ITEMS[id]).map(id=>({k:id,ref:id,s:1,he:ITEMS[id].he,tr:ITEMS[id].tr,fr:ITEMS[id].fr})));
const mL=u=>(MOTS[u]||[]).concat(mPlus(u));
const mu=id=>MOTS_UNIVERS.find(u=>u.id===id&&!u.bientot);
const mw=(u,k)=>mL(u).find(w=>w.k===k);
/* jeux à phrases : seulement les mots vérifiés pour le parcours */
const MPHR=['trou','phrase','scene','dialogue'];
function mP(u){const key='mots-'+u,p=S.prog[key]||(S.prog[key]={});
  if(!Array.isArray(p.seen))p.seen=[];if(!p.w||typeof p.w!=='object')p.w={};if(!p.t||typeof p.t!=='object')p.t={};['xp','ph','best'].forEach(k=>{if(!Number.isFinite(p[k]))p[k]=0});return p}
const mE=(u,k)=>{const p=mP(u),e=p.w[k]||(p.w[k]={});if(!e.d||typeof e.d!=='object')e.d={};return e};
const mVoix=()=>{if(!heVoice&&typeof pickVoice==='function')pickVoice();return!!heVoice};
const mMel=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* étapes d'un mot : 0 nouveau · 1 découvert · 2 reconnu en image · 3 sans traduction · 4 au son · 5 en phrase · 6 retrouvé un autre jour sans aide */
function mStage(u,k){const p=mP(u),e=p.w[k];if(!p.seen.includes(k))return 0;const d=(e&&e.d)||{};
  if(e&&e.ok6)return 6;if(d.c||(d.r&&(mw(u,k)||{}).s))return 5;if(d.e)return 4;if(d.l)return 3;if(d.v)return 2;return 1}
const mEtoiles=(u,k)=>{const d=mE(u,k).d,s=mStage(u,k);return s===6?3:['v','l','c','r'].filter(x=>d[x]).length>=3?2:d.v||d.l?1:0};
function mStats(u){const l=mL(u),p=mP(u),ids=new Set(due());
  return{dec:l.filter(w=>p.seen.includes(w.k)).length,rec:l.filter(w=>{const d=mE(u,w.k).d;return d.v||d.l}).length,mai:l.filter(w=>mStage(u,w.k)===6).length,
    rev:l.filter(w=>p.seen.includes(w.k)&&ids.has(motsId(w))).length,ph:p.ph,n:l.length}}
/* les mots vérifiés d'abord, puis l'extension · 4 à 6 mots nouveaux par séance, quel que soit le volume de l'univers (dix mots : deux séances de cinq, comme avant) */
const mDecoupe=l=>{if(!l.length)return[];const n=Math.max(1,Math.ceil(l.length/5)),g=[];for(let i=0,d=0;i<n;i++){const t=Math.ceil((l.length-d)/(n-i));g.push(l.slice(d,d+=t))}return g};
const mSeances=u=>mDecoupe(MOTS[u]).concat(mDecoupe(mPlus(u)));
const MDUREES=[5,10,15,20];
const mDuree=()=>{const d=+mLs(MDUR);return MDUREES.includes(d)?d:10};
function mConseil(u){const p=mP(u),s=mStats(u),ss=mSeances(u);
  const i=ss.findIndex(g=>g.some(w=>!p.seen.includes(w.k)));if(i>=0)return{h:'s'+(i+1),t:'Séance '+(i+1)+' · '+ss[i].length+' mots nouveaux',d:'Séance de '+mDuree()+' minutes environ'};
  if(s.rev)return{h:'revoir',t:plural(s.rev,'mot à revoir','mots à revoir'),d:'Pour ne pas oublier'};
  const faible=mL(u).filter(w=>mStage(u,w.k)<(w.s?2:5));if(faible.length)return{h:'renfort',t:'Renforcer '+plural(faible.length,'mot','mots'),d:'Au son, puis en phrase'};
  if(!MOTS[u].length)return{h:'memoire',t:'Jeu de mémoire',d:'Tous les mots sont découverts'};
  if(!p.t.ok1)return{h:'test',t:'Test de maîtrise',d:p.t.part?'Validation partielle : à refaire avec le son':'Seuil : 80 % par compétence'};
  if(!p.t.ok2)return{h:'test',t:'Confirmer les acquis',d:p.t.ok1===dayKey()?'Reviens un autre jour : la mémoire se vérifie à distance':'Le même test, pour confirmer'};
  return{h:'scene',t:'Retourne dans la cuisine',d:'Univers terminé, bravo'}}

/* ---------- écrans d'accueil du parcours ---------- */
function rMotsHub(){const total=MOTS_UNIVERS.reduce((n,u)=>n+mL(u.id).length,0);let h=`<div class="top"><h1>Mes premiers mots avec Noa</h1></div>${vocabTabs('noa')}<div class="stack mw">
  <p>Des images, des sons et de vraies phrases. <b>Aucune lettre à connaître</b> pour commencer.</p>
  <a class="card" href="#/debutant"><span class="q-label">En parallèle</span><br><b>Apprendre à lire l’hébreu</b><br><span class="muted small">Les lettres et les voyelles, leçon par leçon</span></a>
  <h2>${total} mots en ${MOTS_UNIVERS.length} thèmes</h2><div class="mw-univ">`;
  MOTS_UNIVERS.forEach(u=>{if(u.bientot){h+=`<div class="card mw-u off"><b>${esc(u.t)}</b><br><span class="muted small">En préparation</span></div>`;return}
    const s=mStats(u.id);h+=`<a class="card mw-u" href="#/mots/${u.id}"><span class="mw-mini">${mL(u.id).slice(3,6).map(w=>motsImg(w)).join('')}</span><b>${esc(u.t)}</b><br><span class="muted small">${s.dec}/${s.n} découverts · ${s.mai} maîtrisés</span><span class="bar sm" role="img" aria-label="${s.dec} mots découverts sur ${s.n}"><i style="width:${s.n?Math.round(100*s.dec/s.n):0}%"></i></span></a>`});
  return h+'</div></div>'}
/* hors-ligne : ouvrir un thème met ses photos en réserve (par quatre ; rien sans service worker ni en « économiseur de données ») */
function motsGarde(u){if(!navigator.serviceWorker||!navigator.serviceWorker.controller||(navigator.connection&&navigator.connection.saveData))return;
  const l=mL(u).map(w=>MOTS_PHOTOS[w.k]).filter(Boolean);const suite=()=>{const x=l.shift();if(x)fetch(x).then(r=>r.blob()).then(suite,suite)};for(let i=0;i<4;i++)suite()}
function rMotsUnivers(u){const U=mu(u),p=mP(u),s=mStats(u),c=mConseil(u);motsGarde(u);
  const comp=[[s.rec>=5,'Reconnaître 5 mots'],[s.ph>=3,'Construire une phrase (3 fois)'],[!!p.t.ok1,p.t.part&&!p.t.ok1?'Réussir le test de l’univers (validation partielle, sans audio)':'Réussir le test de l’univers'],[!!p.t.ok2,'Confirmé à une autre séance']];
  let h=`<div class="top"><a class="back" href="#/mots">‹ Mes mots</a><h1>${esc(U.t)}</h1></div><div class="stack mw">
  <a class="card cur" href="#/mots/${u}/${c.h}" data-mw="go"><span class="q-label">Conseillé</span><br><b>${esc(c.t)}</b><br><span class="muted small">${esc(c.d)}</span></a>
  <div class="mw-durees" role="group" aria-label="Durée d’une séance">${MDUREES.map(d=>`<button type="button" class="chip" data-mw="duree" data-d="${d}" aria-pressed="${d===mDuree()}">${d} min</button>`).join('')}</div>
  <dl class="mw-stats">${[[s.dec+'/'+s.n,'découverts'],[s.rec,'reconnus'],[s.mai,'maîtrisés'],[s.rev,'à revoir'],[s.ph,'phrases construites'],[p.xp,'points']].map(([v,t])=>`<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <div class="card"><b>Compétences</b><ul class="mw-comp">${comp.slice(0,MOTS[u].length?4:1).map(([ok,t])=>`<li class="${ok?'ok':''}"><span aria-hidden="true">${ok?'✓':'○'}</span> ${esc(t)}<span class="sr-only">${ok?' : acquis':' : à venir'}</span></li>`).join('')}</ul></div>
  <h2>Les mots</h2><div class="mw-grid">${mL(u).filter((w,i)=>!w.s||i<MOTS[u].length+10||p.seen.includes(w.k)).map(w=>{const n=mEtoiles(u,w.k),vu=p.seen.includes(w.k);return`<button type="button" class="mw-tile" data-say="${esc(w.he)}" aria-label="${esc(w.fr)}, écouter">${motsImg(w)}<span class="he" lang="he" dir="rtl">${esc(w.he)}</span><span class="small">${vu?esc(w.fr):'à découvrir'}</span><span class="mw-star" aria-label="${plural(n,'étoile','étoiles')} sur 3">${'★'.repeat(n)}${'☆'.repeat(3-n)}</span></button>`}).join('')}</div>
  ${mPlus(u).length?`<p class="muted small">Seuls les mots découverts sont affichés au-delà des premiers. ${mPlus(u).length} mots de ce thème viennent du vocabulaire de l’application, sans nouvelle vérification linguistique, même illustrés d’une photo : ils ne comptent pas dans le test noté.</p>`:''}
  <h2>Les jeux</h2><div class="mw-jeux">${Object.entries(MJ).filter(([g])=>MOTS[u].length||!MPHR.includes(g)).map(([g,[t,d]])=>g==='scene'?[g,mu(u).scene,d]:[g,t,d]).map(([g,t,d])=>`<a class="card" href="#/mots/${u}/${g}" data-mw="go"><b>${esc(t)}</b><br><span class="muted small">${esc(d)}</span></a>`).join('')}</div>
  ${u==='numbers'?'<a class="btn ghost" href="#/atelier/heure">🕰️ Apprendre à dire l’heure</a>':''}
  ${MOTS[u].length?`<a class="btn ghost" href="#/mots/${u}/test" data-mw="go">Test de maîtrise</a>`:''}`;
  if(p.t.ok1||p.t.part)h+=`<a class="btn ghost" href="#/niveaux/faux">Continuer vers le niveau Faux débutant</a>`;
  return !MOTS[u].length?h+'</div>':h+`<details class="card"><summary>Fiche des mots et sources</summary>${MOTS[u].map(w=>`<p><span class="he" lang="he" dir="rtl">${esc(w.he)}</span> <span class="small">(${esc(sansNik(w.he))})</span> · ${esc(w.tr)} · ${esc(w.fr)} · ${w.g==='adj'||w.g==='v'?`féminin <span class="he" lang="he" dir="rtl">${esc(w.f[0])}</span> ${esc(w.f[1])}`:w.g==='f'?'féminin':'masculin'}${w.plur?' pluriel':''}${w.pl?` · pluriel <span class="he" lang="he" dir="rtl">${esc(w.pl[0])}</span> ${esc(w.pl[1])}`:''}${w.note?' · '+esc(w.note):''} ${w.src?`<a href="${PEALIM+w.src}" target="_blank" rel="noopener">source</a>`:''}${w.doute?` <span class="pill warn">À confirmer : ${esc(w.doute)}</span>`:''}</p>`).join('')}<p class="muted small">Vérifié sur Pealim, sans relecture par un locuteur natif.</p></details></div>`}

/* ---------- fabrication des séances ---------- */
function mAutres(u,w,n){const l=(w.s?mL(u):MOTS[u]).filter(x=>x.k!==w.k&&x.fr!==w.fr),p=mP(u);const vus=mMel(l.filter(x=>p.seen.includes(x.k))),re=mMel(l.filter(x=>!p.seen.includes(x.k)));/* jamais deux choix avec la même traduction */
  const pris=new Set([w.fr.toLowerCase()]);return vus.concat(re).filter(x=>{const f=x.fr.toLowerCase();if(pris.has(f))return false;pris.add(f);return true}).slice(0,n)}
function mQ(u,g,w){const q={g,w:w.k};
  if(g==='motimg'||g==='imgmot'||g==='ecoute')q.o=mMel([w,...mAutres(u,w,3)]).map(x=>x.k);
  if(g==='trou'){const meme=mMel(MOTS[u].filter(x=>x.k!==w.k&&x.g===w.g&&!!x.plur===!!w.plur)),autres=mMel(MOTS[u].filter(x=>x.k!==w.k&&!meme.includes(x)));q.o=mMel([w,...meme.concat(autres).slice(0,2)]).map(x=>x.k)}
  return q}
/* le genre de la personne qui parle : réglage « Je suis » de l'application */
const mFem=()=>S.set.parG==='f';
const mVeux=()=>mFem()?['רוֹצָה','rotsa']:['רוֹצֶה','rotsé'];
const mMaj=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* constructions, introduites une à une ; chaque univers n'en propose que celles qui ont un sens pour ses mots */
const mIsc=u=>['veux','ai','moi'].includes(mu(u).ph[1])?1:0;
function mPhraseDe(u,w,i){const U=mu(u),type=U.ph[i%U.ph.length],fin=(t,fr,tr,aide)=>({blocs:t.split(' '),tr,fr,aide});
  if(type==='dit')return fin(w.dit[0].replace('.',''),w.dit[2],w.dit[1],w.g==='adj'?'L’adjectif suit le nom':w.g==='v'?'הוּא = il':'');
  if(type==='fem')return fin(w.dit2[0].replace('.',''),w.dit2[2],w.dit2[1],'Nom féminin : l’adjectif prend la forme féminine');
  if(type==='elle')return fin(w.dit2[0].replace('.',''),w.dit2[2],w.dit2[1],'הִיא = elle : le verbe prend la forme féminine');
  if(type==='moi'){const f=mFem()?w.f:[w.he,w.tr];return fin('אֲנִי '+f[0],'Je '+w.il.replace('est assis',mFem()?'suis assise':'suis assis')+'.','ani '+f[1],'אֲנִי = je ('+(mFem()?'au féminin':'au masculin')+')')}
  if(type==='veux'){const v=mVeux();return fin('אֲנִי '+v[0]+' '+w.he,'Je veux '+w.un+'.','ani '+v[1]+' '+w.tr,'אֲנִי = je · '+v[0]+' = veux ('+(mFem()?'au féminin':'au masculin')+')')}
  if(type==='ai')return fin('יֵשׁ לִי '+w.he,'J’ai '+w.un+'.','yesh li '+w.tr,'יֵשׁ לִי = j’ai');
  return fin('אֵיפֹה '+w.art[0]+'?','Où est '+w.le+' ?','eyfo '+w.art[1],w.art[0]===w.he?'אֵיפֹה = où est':'אֵיפֹה = où est · הַ collé au mot = le, la')}
/* question de Noa et réponse attendue, selon l'univers */
function mDial(u,w){const d=mu(u).dial,f=mFem(),v=mVeux(),g=w.g==='f';
  const Q_={veux:[f?'מָה אַתְּ רוֹצָה?':'מָה אַתָּה רוֹצֶה?',f?'ma at rotsa':'ma ata rotsé','Que veux-tu ?','À table, Noa te demande'],
    ai:[f?'מָה יֵשׁ לָךְ?':'מָה יֵשׁ לְךָ?',f?'ma yesh lakh':'ma yesh lekha','Qu’as-tu ?','Noa te demande'],
    qui:[g?'מִי זֹאת?':'מִי זֶה?',g?'mi zot':'mi zé','Qui est-ce ?','Noa montre ton arbre de famille'],
    quoi:[g?'מָה זֹאת?':'מָה זֶה?',g?'ma zot':'ma zé','Qu’est-ce que c’est ?','Noa te demande'],
    couleur:['אֵיזֶה צֶבַע?','eyzé tséva','Quelle couleur ?','Noa te demande'],
    fais:[f?'מָה אַתְּ עוֹשָׂה?':'מָה אַתָּה עוֹשֶׂה?',f?'ma at ossa':'ma ata ossé','Que fais-tu ?','Noa te demande']}[d];
  const rep=x=>{if(d==='veux')return['אֲנִי '+v[0]+' '+x.he+', בְּבַקָּשָׁה.','ani '+v[1]+' '+x.tr+', bevakasha'];
    if(d==='ai')return['יֵשׁ לִי '+x.he+'.','yesh li '+x.tr];
    if(d==='couleur')return[x.he+'.',x.tr];
    if(d==='fais'){const y=f?x.f:[x.he,x.tr];return['אֲנִי '+y[0]+'.','ani '+y[1]]}
    return[x.dit[0],x.dit[1]]};
  return{q:Q_,rep}}
function mFaire(u,jeu){const l=mL(u),sur=MOTS[u],p=mP(u),ss=mSeances(u),voix=mVoix();
  const vus=()=>{const v=l.filter(w=>p.seen.includes(w.k));return v.length>=4?v:l.slice(0,5)};
  const vusSurs=()=>{const v=sur.filter(w=>p.seen.includes(w.k));return mMel(v.length>=4?v:sur.slice(0,5))};
  const prio=n=>mMel(vus()).sort((a,b)=>mStage(u,a.k)-mStage(u,b.k)).slice(0,n);
  let qs=[];
  if(/^s\d+$/.test(jeu)&&ss[+jeu.slice(1)-1]){const g=ss[+jeu.slice(1)-1],D=mDuree();
    /* anciens mots, les plus fragiles d'abord (erreurs passées) */
    const erreurs=w=>((S.items[motsId(w)]||{}).k||0);
    const anciens=mMel(l.filter(w=>p.seen.includes(w.k)&&!g.includes(w))).sort((a,b)=>erreurs(b)-erreurs(a)||mStage(u,a.k)-mStage(u,b.k)).slice(0,D<10?1:D<15?2:D<20?3:4);
    qs=g.map(w=>({g:'decouvrir',w:w.k}));
    /* reconnaissance : les deux sens alternés, jamais de longue série identique */
    const a=mMel(g),b=mMel(g);a.forEach((w,i)=>{qs.push(mQ(u,'imgmot',w));if(D>5)qs.push(mQ(u,'motimg',b[i]));if(anciens[i])qs.push(mQ(u,mStage(u,anciens[i].k)>=2&&!anciens[i].s?'trou':'imgmot',anciens[i]))});
    mMel(g).slice(0,D<10?2:3).forEach(w=>qs.push(mQ(u,'ecoute',w)));
    qs.push({g:'memoire',set:g.map(w=>w.k)});
    if(D>=15)mMel(g).slice(0,3).forEach(w=>{qs.push(mQ(u,'lettres',w));if(!w.s)qs.push(mQ(u,'trou',w))});
    if(!g[0].s)mMel(g).slice(0,D<10?1:2).forEach(w=>qs.push({g:'phrase',w:w.k,i:0}));
    /* mission : la scène, puis le dialogue pour les longues séances */
    if(!g[0].s){qs.push({g:'scene',w:mMel(g)[0].k});if(D>=20)mMel(g).slice(0,2).forEach(w=>qs.push({g:'dialogue',w:w.k}))}}
  else if(jeu==='decouvrir'){const n=l.filter(w=>!p.seen.includes(w.k));qs=(n.length?n:l).slice(0,5).map(w=>({g:'decouvrir',w:w.k}))}
  else if(jeu==='revoir'||jeu==='renfort'){const d=new Set(due());const set=(jeu==='revoir'?l.filter(w=>p.seen.includes(w.k)&&d.has(motsId(w))):l.filter(w=>p.seen.includes(w.k)&&mStage(u,w.k)<(w.s?2:5))).sort((a,b)=>jeu==='revoir'?retard(motsId(b))-retard(motsId(a)):mStage(u,a.k)-mStage(u,b.k)).slice(0,6);
    set.forEach(w=>{const s=mStage(u,w.k);qs.push(mQ(u,s<2?'imgmot':s<3?'motimg':s<4&&voix?'ecoute':w.s?'lettres':'trou',w));if(s>=2)qs.push(mQ(u,'lettres',w))})}
  else if(jeu==='memoire')qs=[{g:'memoire',set:prio(5).map(w=>w.k)}];
  else if(jeu==='scene')qs=vusSurs().slice(0,3).map(w=>({g:'scene',w:w.k}));
  else if(jeu==='dialogue')qs=vusSurs().slice(0,3).map(w=>({g:'dialogue',w:w.k}));
  else if(jeu==='phrase')qs=vusSurs().slice(0,5).map((w,i)=>({g:'phrase',w:w.k,i}));
  else if(jeu==='test'){const d=Object.keys(MDIM);d.forEach(x=>{const g={v:'imgmot',e:'ecoute',l:'motimg',r:'lettres',c:'trou'}[x];mMel(sur).slice(0,5).forEach(w=>qs.push(mQ(u,g,w)))})}
  else if(MJ[jeu])qs=(MPHR.includes(jeu)?vusSurs().slice(0,5):prio(5)).map(w=>mQ(u,jeu,w));
  return{u,jeu,qs,i:0,ok:0,ko:0,serie:0,sc:{},fb:null,sel:[],rate:[],muet:mLs(MSON)==='0'?1:0,test:jeu==='test'}}
/* reprise après fermeture : séances et test seulement, sur cet appareil, pendant une semaine */
const mReprenable=j=>/^(s\d+|test)$/.test(j);
function mGarde(){if(!MQ||!mReprenable(MQ.jeu))return;if(MQ.i>=MQ.qs.length){mLs(MREP,null);return}
  if(MQ.i||MQ.fb)mLs(MREP,JSON.stringify({t:Date.now(),m:Object.assign({},MQ,{fb:null,sel:[],i:MQ.i+(MQ.fb?1:0)})}))}
function mReprise(u,jeu){if(!mReprenable(jeu))return null;try{const r=JSON.parse(mLs(MREP)),m=r&&r.m;
  if(!m||m.u!==u||m.jeu!==jeu||Date.now()-r.t>7*DAY||!Array.isArray(m.qs)||!(m.i>0&&m.i<m.qs.length))return null;
  const connu=k=>mL(u).some(w=>w.k===k);if(!m.qs.every(q=>q&&(q.g==='memoire'?q.set.every(connu):connu(q.w))))return null;
  m.qs.forEach(q=>{if(q.g==='memoire')q.v=q.v&&[]});m.muet=mLs(MSON)==='0'?1:m.muet;m.repris=1;return m}catch(e){return null}}

/* ---------- jeux ---------- */
const mHe=(t,cls)=>`<span class="he ${cls||''}" lang="he" dir="rtl">${esc(t)}</span>`;
/* phonétique et traduction : affichées pour les mots jeunes, puis derrière « Indice » (l'indice reste toujours possible, il ne compte pas comme réussite autonome) */
const mTr=t=>S.set.tr&&t?`<span class="tr">${esc(t)}</span>`:'';
function mAide(u,w){const q=MQ.qs[MQ.i];if(MQ.test)return'';if(mStage(u,w.k)<2&&S.set.tr)return mTr(w.tr);
  return q.aide?mTr(w.tr)+`<span class="small">${esc(w.fr)}</span>`:`<button type="button" class="btn ghost small" data-mw="indice">Indice</button>`}
const mSon=(u,w,t)=>MQ.test||(mStage(u,w.k)>=2&&!MQ.qs[MQ.i].aide)?'':`<div>${spk(t)}</div>`;
const mOpt=(i,cls,contenu,label)=>`<button type="button" class="opt ${cls}" data-mw="opt" data-i="${i}"${label?` aria-label="${label}"`:''}>${contenu}</button>`;
function mCorps(){const q=MQ.qs[MQ.i],u=MQ.u,w=q.w&&mw(u,q.w);
  switch(q.g){
    case'decouvrir':if(w.s)return`<div class="q-card mw-dec"><div class="q-label">Nouveau mot</div>${motsImg(w,1)}${mHe(w.he,'bigq')}${mTr(w.tr)}<div>${spk(w.he)}</div></div><button type="button" class="btn" data-mw="vu">J’ai compris</button>`;
      return`<div class="q-card mw-dec"><div class="q-label">${w.g==='adj'?'Nouvelle couleur':w.g==='v'?'Nouvelle action':'Nouveau mot · '+(w.g==='f'?'féminin':'masculin')}${w.plur?' pluriel':''}</div>${motsImg(w,1)}${mHe(w.he,'bigq')}${mTr(w.tr)}<b>${esc(w.fr)}</b>${w.pl?`<span class="small">Pluriel : ${mHe(w.pl[0])} ${S.set.tr?esc(w.pl[1]):''}</span>`:''}${w.f?`<span class="small">Féminin : ${mHe(w.f[0])} ${S.set.tr?esc(w.f[1]):''}</span>`:''}${u==='family'&&!/tinok|yeled/.test(w.k)?'<span class="muted small">Sur l’arbre : toi en bleu, la personne en orange.</span>':''}${w.note?`<span class="muted small">${esc(w.note)}</span>`:''}<div>${spk(w.he)}</div><div class="mw-ex">${mHe(w.dit[0])}${mTr(w.dit[1])}<span class="small">${esc(w.dit[2])}</span></div></div><button type="button" class="btn" data-mw="vu">J’ai compris</button>`;
    case'motimg':return`<div class="q-card"><div class="q-label">Quelle image ?</div>${mHe(w.he,'bigq')}${mAide(u,w)}${mSon(u,w,w.he)}</div><div class="mw-opts" role="group" aria-label="Images proposées">${q.o.map((k,i)=>mOpt(i,'mw-oi',motsImg(mw(u,k),1))).join('')}</div>`;
    case'imgmot':return`<div class="q-card"><div class="q-label">Comment dit-on ?</div>${motsImg(w,1)}</div><div class="opts two" role="group" aria-label="Mots proposés">${q.o.map((k,i)=>{const x=mw(u,k);return mOpt(i,'he',`<span lang="he" dir="rtl">${esc(x.he)}</span>${mStage(u,x.k)<2&&S.set.tr&&!MQ.test?`<span class="tr">${esc(x.tr)}</span>`:''}`)}).join('')}</div>`;
    case'ecoute':return`<div class="q-card"><div class="q-label">Écoute, puis touche la bonne image</div><div>${spk(w.he)}</div>${q.ask?mPanneau(q):'<button type="button" class="btn ghost small" data-mw="passe">Je ne peux pas écouter</button>'}</div><div class="mw-opts" role="group" aria-label="Images proposées">${q.o.map((k,i)=>mOpt(i,'mw-oi',motsImg(mw(u,k),1))).join('')}</div>`;
    case'trou':{const b=w.dit[0].replace('.','').split(' ');return`<div class="q-card"><div class="q-label">Complète la phrase</div>${motsImg(w,1)}<p class="mw-ph" lang="he" dir="rtl">${b.map(x=>x===w.he?'<span class="mw-blank">___</span>':esc(x)).join(' ')}.</p>${MQ.test?'':`<span class="small">${esc(w.dit[2])}</span>`}</div><div class="opts two" role="group" aria-label="Mots proposés">${q.o.map((k,i)=>mOpt(i,'he',`<span lang="he" dir="rtl">${esc(mw(u,k).he)}</span>`)).join('')}</div>`}
    case'lettres':case'phrase':{const ph=q.g==='phrase'?mPhraseDe(u,w,q.i):null,juste=ph?ph.blocs:w.he.match(/[\u05d0-\u05ea][\u0591-\u05c7]*/g);
      if(!q.b){q.b=mMel(juste);for(let n=0;n<8&&q.b.join('|')===juste.join('|')&&new Set(juste).size>1;n++)q.b=mMel(juste)}
      return`<div class="q-card"><div class="q-label">${ph?'Construis la phrase, de droite à gauche':'Reconstruis le mot, de droite à gauche'}</div>${motsImg(w,1)}${ph?`<b>${esc(ph.fr)}</b>${ph.aide&&!MQ.test?`<span class="muted small">${esc(ph.aide)}</span>`:''}${MQ.test?'':mTr(ph.tr)}`:mAide(u,w)}${mSon(u,w,ph?ph.blocs.join(' '):w.he)}</div>
      <div class="mw-ans" dir="rtl" lang="he" role="group" aria-label="Ta réponse" aria-live="polite">${MQ.sel.map((n,i)=>`<button type="button" class="chip" data-mw="retire" data-i="${i}" aria-label="Retirer ${esc(q.b[n])}">${esc(q.b[n])}</button>`).join('')}</div>
      <div class="mw-bank" dir="rtl" lang="he">${q.b.map((x,n)=>`<button type="button" class="chip" data-mw="bloc" data-i="${n}" ${MQ.sel.includes(n)?'disabled':''}>${esc(x)}</button>`).join('')}</div><button type="button" class="btn" data-mw="valide" ${MQ.sel.length===q.b.length?'':'disabled'}>Vérifier</button>`}
    case'memoire':{if(!q.c){q.c=mMel(q.set.flatMap(k=>[[k,'i'],[k,'h']]));q.f=[];q.v=[]}
      return`<div class="q-card"><div class="q-label">Retrouve les paires : une image et son mot</div></div><div class="mw-mem">${q.c.map(([k,t],n)=>{const x=mw(u,k),vu=q.f.includes(k)||q.v.includes(n);return`<button type="button" class="mw-card ${vu?'vu':''} ${q.f.includes(k)?'fait':''}" data-mw="carte" data-i="${n}" ${q.f.includes(k)?'disabled':''} aria-label="${vu?esc(t==='i'?x.fr:x.he):'Carte '+(n+1)+' cachée'}">${vu?(t==='i'?motsImg(x):mHe(x.he)):'<span aria-hidden="true">?</span>'}</button>`}).join('')}</div>`}
    case'scene':case'dialogue':{const sc=q.g==='scene',etape=q.e||0;
      if(!q.o)q.o=mMel([w,...mAutres(u,w,sc?5:3)]).map(x=>x.k);
      if(sc&&etape)return mScenePhrase(q,w);
      if(sc)return`<div class="q-card"><div class="q-label">Noa demande : trouve</div>${mHe(w.he,'bigq')}${mAide(u,w)}<div>${spk(w.he)}</div></div>
        <div class="mw-vue" role="tablist"><button type="button" class="chip" role="tab" data-mw="vue" data-v="img" aria-selected="${MQ.liste?'false':'true'}">Scène</button><button type="button" class="chip" role="tab" data-mw="vue" data-v="liste" aria-selected="${MQ.liste?'true':'false'}">Liste</button></div>
        ${MQ.liste?`<div class="opts">${q.o.map((k,i)=>mOpt(i,'',esc('Objet : '+mw(u,k).fr))).join('')}</div>`:`<div class="mw-scene f-${mu(u).fond}" role="group" aria-label="${esc(mu(u).scene)} : ${q.o.length} choix">${q.o.map((k,i)=>`<button type="button" class="mw-obj p${i}" data-mw="opt" data-i="${i}" aria-label="${esc(mw(u,k).fr)}">${motsImg(mw(u,k))}</button>`).join('')}</div>`}`;
      const d=mDial(u,w);
      return`<div class="q-card"><div class="q-label">${esc(d.q[3])}</div>${mHe(d.q[0],'bigq')}${mTr(d.q[1])}<span class="small">${esc(d.q[2])}</span><div>${spk(d.q[0])}</div>${mu(u).dial==='veux'?`<p>Demande : <b>${esc(w.un)}</b></p>`:motsImg(w,1)}</div>
        <div class="opts" role="group" aria-label="Réponses proposées">${q.o.map((k,i)=>{const x=mw(u,k),r=d.rep(x);return mOpt(i,'he',`<span lang="he" dir="rtl">${esc(r[0])}</span>${S.set.tr&&mStage(u,x.k)<2?`<span class="tr">${esc(r[1])}</span>`:''}`)}).join('')}</div>`}
  }return''}
/* après avoir trouvé l'objet dans la scène : dire qu'on le veut */
function mScenePhrase(q,w){const ph=mPhraseDe(MQ.u,w,mIsc(MQ.u));if(!q.b){q.b=mMel(ph.blocs);if(q.b.join()===ph.blocs.join())q.b.reverse()}
  return`<div class="q-card"><div class="q-label">Tu l’as trouvé. Maintenant, la phrase</div>${motsImg(w,1)}<b>${esc(ph.fr)}</b><span class="muted small">${esc(ph.aide||'')}</span></div><div class="mw-ans" dir="rtl" lang="he" aria-live="polite">${MQ.sel.map((n,i)=>`<button type="button" class="chip" data-mw="retire" data-i="${i}" aria-label="Retirer ${esc(q.b[n])}">${esc(q.b[n])}</button>`).join('')}</div><div class="mw-bank" dir="rtl" lang="he">${q.b.map((x,n)=>`<button type="button" class="chip" data-mw="bloc" data-i="${n}" ${MQ.sel.includes(n)?'disabled':''}>${esc(x)}</button>`).join('')}</div><button type="button" class="btn" data-mw="valide" ${MQ.sel.length===q.b.length?'':'disabled'}>Vérifier</button>`}

/* ---------- réponses ---------- */
function mRepondu(ok,q,detail){const u=MQ.u,p=mP(u),w=mw(u,q.w),dim=MDIM_DE[q.g],aide=!!q.aide||(!MQ.test&&(dim==='l'||dim==='r')&&mStage(u,w.k)<2&&S.set.tr);
  if(!p.seen.includes(w.k))p.seen.push(w.k);
  const e=mE(u,w.k),today=dayKey();
  if(!MQ.fb){
    if(ok){MQ.ok++;MQ.serie++;p.best=Math.max(p.best,MQ.serie);
      if(!aide){p.xp+=q.redo?1:2;
        if(dim&&!q.redo){if(e.d[dim]&&e.d[dim]!==today&&mStage(u,w.k)>=5)e.ok6=today;if(!e.d[dim])e.d[dim]=today}}
      if(q.g==='phrase'||q.g==='scene'||q.g==='dialogue')p.ph++}
    else{MQ.ko++;MQ.serie=0;if(!(MQ.rate||(MQ.rate=[])).includes(q.w))MQ.rate.push(q.w);if(ok===false){delete e.ok6;if(!q.redo&&!MQ.test)MQ.qs.push({g:q.g,w:q.w,o:q.o&&mMel(q.o),i:q.i,redo:1})}}
    if(MQ.test&&dim){const s=MQ.sc[dim]||(MQ.sc[dim]=[0,0]);s[1]++;if(ok)s[0]++}
    /* révision espacée commune à toute l'application : un seul identifiant par mot */
    if(!q.redo)touch(motsId(w),ok,aide);else save()}
  MQ.fb={ok,detail};mDessine()}
function mChoix(i){const q=MQ.qs[MQ.i];if(MQ.fb||!q.o)return;const k=q.o[i],u=MQ.u,w=mw(u,q.w),x=mw(u,k),ok=k===q.w;
  if(q.g==='scene'){say(x.he);if(!ok){MQ.note=`Ça, c’est ${x.un}. Cherche encore.`;if(!q.rate)touch(motsId(w),false);q.rate=1;mDessine();return}
    q.e=1;MQ.note=`Oui : ${x.un}.`;MQ.sel=[];mDessine();return}
  mRepondu(ok,q,ok?'':q.g==='trou'?`La phrase montre ${w.un} : on attend ${w.he}, pas ${x.he} (${x.fr}).`:`Tu as choisi « ${x.fr} ». La bonne réponse est ${w.he}, ${w.tr} : ${w.fr}.`)}
function mValide(){const q=MQ.qs[MQ.i];if(MQ.fb)return;const w=mw(MQ.u,q.w);
  const juste=q.g==='phrase'?mPhraseDe(MQ.u,w,q.i).blocs:q.g==='scene'?mPhraseDe(MQ.u,w,mIsc(MQ.u)).blocs:w.he.match(/[\u05d0-\u05ea][\u0591-\u05c7]*/g);
  const ok=MQ.sel.map(n=>q.b[n]).join('|')===juste.join('|');
  if(q.rate)q.aide=1;
  mRepondu(ok,q,ok?'':`Dans l’ordre : ${juste.join(q.g==='lettres'?'':' ')}. L’hébreu se lit de droite à gauche.`)}
function mCarte(n){const q=MQ.qs[MQ.i];if(q.v.length>1||q.v.includes(n))return;q.v.push(n);
  const[k,t]=q.c[n];if(t==='h')say(mw(MQ.u,k).he);
  if(q.v.length===2){const a=q.c[q.v[0]],b=q.c[q.v[1]];
    if(a[0]===b[0]){q.f.push(a[0]);q.v=[];mP(MQ.u).xp++;save()}
    else{q.essais=(q.essais||0)+1;const moi=MQ;setTimeout(()=>{if(MQ===moi&&MQ.qs[MQ.i]===q){q.v=[];mDessine()}},1100)}}
  if(q.f.length===q.set.length){MQ.ok++;MQ.fb={ok:true,detail:''}}
  mDessine()}
function mSuite(){MQ.i++;MQ.repris=0;MQ.fb=null;MQ.sel=[];MQ.note='';mDessine(1)}

/* ---------- affichage ---------- */
function mFin(){const u=MQ.u,p=mP(u),total=MQ.ok+MQ.ko;let h='';
  if(MQ.test){const rs=Object.entries(MDIM).map(([d,t])=>{const s=MQ.sc[d];return{t,v:s?Math.round(100*s[0]/s[1]):null}});
    const seuil=rs.every(r=>r.v===null||r.v>=80)&&rs.some(r=>r.v!==null),partiel=seuil&&rs.some(r=>r.v===null),reussi=seuil&&!partiel,today=dayKey();
    if(!MQ.note2){MQ.note2=1;if(reussi){if(!p.t.ok1)p.t.ok1=today;else if(p.t.ok1!==today)p.t.ok2=today;delete p.t.part}else if(partiel)p.t.part=today;p.t.sc=MQ.sc;p.t.d=today;save()}
    h=`<div class="card"><h2 tabindex="-1">${reussi?'Seuil atteint':partiel?'Validation partielle':'Pas encore le seuil'}</h2><ul class="mw-comp">${rs.map(r=>`<li class="${r.v>=80?'ok':''}">${esc(r.t)} : <b>${r.v===null?'non évaluée (sans audio)':r.v+' %'}</b></li>`).join('')}</ul>
      <p>${reussi?(p.t.ok2?'Confirmé à une autre séance : univers terminé.':'À confirmer un autre jour : la mémoire se vérifie à distance.'):partiel?'La compréhension orale reste à évaluer : refais le test avec le son pour valider l’univers.':'Les mots manqués reviennent dans « Renforcer ».'}</p></div>`}
  else h=`<div class="card"><h2 tabindex="-1">Mission terminée</h2>${total?`<p>${plural(MQ.ok,'réussite','réussites')} sur ${total} · meilleure série : ${p.best}</p>`:''}<p>${mStats(u).dec} mots découverts sur ${mStats(u).n}.</p>${(MQ.rate||[]).length?`<p><b>À retravailler :</b> ${MQ.rate.map(k=>`${mHe(mw(u,k).he)} (${esc(mw(u,k).fr)})`).join(', ')}</p>`:total?'<p>Aucune erreur sur cette mission.</p>':''}</div>`;
  const c=mConseil(u);return h+`<a class="btn" href="#/mots/${u}/${c.h}" data-mw="go">${esc(c.t)}</a><a class="btn ghost" href="#/mots/${u}">Retour à l’univers</a>`}
function mDessine(focus){const app=document.getElementById('app');if(!MQ||!/^#\/mots\/[a-z]+\/[a-z0-9]+$/.test(location.hash))return;
  mAdapter();
  const u=MQ.u,fini=MQ.i>=MQ.qs.length,q=MQ.qs[MQ.i],titre=MQ.test?'Test de maîtrise':(MJ[MQ.jeu]||[/^s\d+$/.test(MQ.jeu)?'Séance '+MQ.jeu.slice(1):{revoir:'Révision',renfort:'Renforcement'}[MQ.jeu]||'Mission'])[0];
  const pct=Math.round(100*MQ.i/Math.max(1,MQ.qs.length));
  let h=`<div class="top"><a class="back" href="#/mots/${u}">‹ Quitter</a><div class="grow"><h1 class="mw-h">${esc(titre)}</h1></div>${fini?'':mBoutonSon(q)}</div><div class="bar" role="progressbar" aria-label="Avancement" aria-valuemin="0" aria-valuemax="${MQ.qs.length}" aria-valuenow="${MQ.i}"><i style="width:${pct}%"></i></div><div class="stack mw q-wrap">`;
  if(!MQ.qs.length)h+=`<div class="card"><p>Rien à faire ici pour le moment.</p></div><a class="btn" href="#/mots/${u}">Retour à l’univers</a>`;
  else if(fini)h+=mFin();
  else{if(MQ.repris)h+=`<div class="mw-son" role="status"><span>Séance reprise où tu l’avais laissée.</span> <button type="button" class="btn ghost small" data-mw="recommence">Recommencer</button></div>`;h+=mBandeSon(q)+mCorps();if(MQ.note)h+=`<p class="mw-note" role="status">${esc(MQ.note)}</p>`;
    if(MQ.fb){const ok=MQ.fb.ok,w=q.w&&mw(u,q.w);h+=`<div class="mw-fb ${ok?'ok':'ko'}" role="status"><b>${ok?'Bravo !':'Pas tout à fait.'}</b>${MQ.fb.detail?`<p>${esc(MQ.fb.detail)}</p>`:ok&&w?`<p>${mHe(w.he)} · ${esc(w.fr)}</p>`:''}${q.g==='dialogue'&&ok&&mu(u).dial==='veux'?`<p>${mHe('הִנֵּה '+w.art[0]+'.')} ${S.set.tr?'<span class="tr">hiné '+esc(w.art[1])+'</span>':''} <span class="small">Voici ${esc(w.un)}.</span></p>`:''}<button type="button" class="btn" data-mw="suite">Continuer</button></div>`}}
  app.innerHTML=h+'</div>';
  if(noaOn()&&!fini&&MQ.qs.length){const c=app.querySelector('.q-wrap');c.insertAdjacentHTML('beforebegin',noaCote(MQ.fb?(MQ.fb.ok?'reussite':'correction'):q.g==='decouvrir'?'mot':q.redo?'encouragement':'attente'))}
  mGarde();
  if(focus){window.scrollTo(0,0);const t=app.querySelector('h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}
  else if(MQ.fb){const b=app.querySelector('[data-mw=suite]');if(b)b.focus({preventScroll:false})}}
function motsRoute(p){const app=document.getElementById('app'),u=p[1]&&mu(p[1])?p[1]:null;
  if(u&&p[2]){if(!MQ||MQ.u!==u||MQ.jeu!==p[2]||MQ.i>=MQ.qs.length)MQ=mReprise(u,p[2])||mFaire(u,p[2]);mDessine(1);return}
  MQ=null;app.innerHTML=u?rMotsUnivers(u):rMotsHub();window.scrollTo(0,0);const t=app.querySelector('h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mw]');if(!b)return;const a=b.dataset.mw,i=+b.dataset.i;
  if(a==='go'){MQ=null;if(b.getAttribute('href')===location.hash)route();return}
  if(a==='duree'){mLs(MDUR,b.dataset.d);route();return}
  if(!MQ)return;if(a==='recommence'){mLs(MREP,null);MQ=mFaire(MQ.u,MQ.jeu);mDessine(1);return}
  const q=MQ.qs[MQ.i];if(!q)return;
  if(a==='opt')mChoix(i);
  else if(a==='vu'){const p=mP(MQ.u);if(!p.seen.includes(q.w)){p.seen.push(q.w);p.xp++;seedItems([motsId(mw(MQ.u,q.w))])}else save();mSuite()}
  else if(a==='suite')mSuite();
  else if(a==='indice'){q.aide=1;mDessine()}
  else if(a==='passe'){q.ask=1;mDessine();const x=document.querySelector('[data-mw=sans1]');if(x)x.focus()}
  else if(a==='annule'){delete q.ask;mDessine()}
  else if(a==='sans1'||a==='sanstout'){const r=document.getElementById('mw-retenir');if(typeof stopSay==='function')stopSay();
    if(r&&r.checked){mLs(MSON,'0');MQ.muet=1}if(a==='sanstout')MQ.muet=1;else q.muet=1;mDessine(1)}
  else if(a==='son'){mLs(MSON,null);MQ.muet=0;MQ.qs.forEach((x,i)=>{if(i>=MQ.i)delete x.muet});mDessine()}
  else if(a==='bloc'&&!MQ.fb){MQ.sel.push(i);mDessine()}
  else if(a==='retire'&&!MQ.fb){MQ.sel.splice(i,1);mDessine()}
  else if(a==='valide')mValide();
  else if(a==='carte')mCarte(i);
  else if(a==='vue'){MQ.liste=b.dataset.v==='liste';mDessine()}});

/* échec de lecture pendant une question d'écoute : proposer l'alternative */
document.addEventListener('voix-echec',()=>{const q=MQ&&MQ.qs[MQ.i];if(q&&q.g==='ecoute'&&!MQ.fb&&!q.ask){q.ask='echec';mDessine()}});
/* voix détectée tardivement (ou retirée) : la question affichée s'adapte */
try{speechSynthesis.addEventListener('voiceschanged',()=>{if(typeof pickVoice==='function')pickVoice();const q=MQ&&MQ.qs[MQ.i];if(q&&!MQ.fb&&!MQ.sel.length&&(q.audio||q.g==='ecoute'))mDessine()})}catch(e){}
