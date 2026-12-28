/* Niveaux, programmes, leçon Débutant en aperçu, ateliers et test de placement « Trouver mon niveau ».
   Chargé avant app.js : aucune référence à app.js au chargement, seulement à l'exécution. */

/* ---------- Données : les cinq parcours ---------- */
const LEVELS=[
 {id:'debutant',name:'Débutant',sub:'À partir de zéro',color:'#C26A1F',status:'open',
  help:'Pour toi si tu ne connais pas encore les lettres : on apprend à lire, puis à dire quelques mots.',
  program:{pre:['Aucun : tu n’as pas besoin de connaître l’alphabet.'],
   goals:['Reconnaître les 22 lettres et leurs formes finales.','Lire de droite à gauche et lire les voyelles (nikoud).','Lire de premiers mots : politesse, famille, maison.','Comprendre une trentaine de mots de base.'],
   modules:[['Les premiers sons','Sens de lecture, premières lettres et voyelles (3 leçons).'],['Toutes les lettres','Le reste de l’alphabet, avec des mots à lire (4 leçons).'],['Mes premiers mots','Politesse, famille, maison : lire et comprendre (3 leçons).']],
   ex:{q:'Quelle lettre se lit « m » ?',opts:['מ','ל','נ','ר'],he:true,a:0,why:'Le « mem » (מ) fait le son « m ». ל = « l », נ = « n », ר = « r ».'}}},
 {id:'faux',name:'Faux débutant',sub:'Reprendre les bases, les appliquer',color:'#303D91',status:'open',
  help:'Pour toi si tu connais déjà les lettres : on reprend les bases et on les applique à des situations concrètes.',
  program:{pre:['Reconnaître les lettres et lire des mots avec les voyelles.'],
   goals:['Utiliser les pronoms et les verbes courants au présent.','Se présenter, demander et donner une direction, faire ses courses.','Raconter un événement simple au passé (module 12).'],
   modules:null,ex:null}},
 {id:'inter',name:'Intermédiaire',sub:'Lire des textes, élargir, conjuguer au passé',color:'#176346',status:'open',
  help:'Pour toi si tu lis déjà avec les voyelles : textes et dialogues plus longs, vocabulaire, verbes au présent et au passé, racines.',
  program:{pre:['Avoir terminé Faux débutant, ou obtenir ce résultat au test de niveau.','Savoir utiliser les pronoms, le présent et un premier passé.'],
   goals:['Lire des textes et des dialogues de quelques lignes, avec voyelles.','Conjuguer des verbes courants au présent et au passé.','Utiliser les prépositions déclinées (אֵלַיי, אֵלֶיךָ…) et le participe passé.','Reconnaître les racines pour comprendre un mot nouveau.'],
   modules:[['Leçons 1 à 5','À l’hôtel, il s’en moque, vers toi / vers moi, rendez-vous, les racines. Disponibles.'],['Leçons 6 à 10','Le passé : être, avoir, se souvenir, meubler, révision. Disponibles.'],['Leçons 11 à 15','Meubler, chez moi, New York, sur toi, baisser le prix. Disponibles.'],['Leçons 16 à 20','En préparation.'],['Leçons 21 à 25','En préparation.'],['Leçons 26 à 30','En préparation.'],['Leçons 31 à 35','En préparation.'],['Leçons 36 à 40','En préparation.'],['Leçons 41 à 45','En préparation.'],['Leçons 46 à 50','En préparation.']],
   ex:{q:'Complète : אֲנִי מִיָּד חוֹזֶרֶת ___.',opts:['אֵלַיִךְ','אֵלָיו','אֵלֵינוּ','אֵלֶיהָ'],he:true,a:0,why:'Je reviens vers toi (féminin) : « אֵלַיִךְ ». אֵלָיו = vers lui, אֵלֵינוּ = vers nous, אֵלֶיהָ = vers elle.'}}},
 {id:'interplus',name:'Intermédiaire plus',sub:'Textes plus longs, futur, vie quotidienne',color:'#6B4A9A',status:'open',
  help:'Pour parler de tes projets, travailler le futur, expliquer tes choix et suivre des conversations plus développées.',
  program:{pre:['Avoir terminé le niveau Intermédiaire.','Être à l’aise avec le présent et le passé.'],
   goals:['Parler de ses projets au futur.','Expliquer ses choix (parce que, mais, pour que).','Comprendre des conversations plus développées.'],
   modules:[['Le futur des verbes courants','Dire ce que l’on fera.'],['Expliquer un choix','Cause, but et opposition.'],['Projets de vacances et de travail','Parler d’avenir dans des situations réelles.'],['Suivre une conversation','Comprendre un échange à rythme naturel.']],
   ex:{q:'Complète : מָחָר ___ עִבְרִית.',opts:['אֶלְמַד','לָמַדְתִּי','לוֹמֵד'],he:true,a:0,why:'« מָחָר » veut dire « demain » : il faut le futur, première personne. « אֶלְמַד » = j’étudierai. « לָמַדְתִּי » est le passé et « לוֹמֵד » le présent.'}}},
 {id:'avance',name:'Avancé',sub:'Textes de société, verbes, traduction',color:'#8C3A2D',status:'open',
  help:'Pour lire des textes de société et d’actualité, enrichir ton vocabulaire (verbes de tous les binyanim, noms, expressions) et t’entraîner à traduire.',
  program:{pre:['Avoir terminé le niveau Intermédiaire plus.'],
   goals:['Lire des textes de société et d’actualité (travail, réseaux sociaux, histoire d’Israël).','Enrichir son vocabulaire : verbes, noms, expressions.','Traduire du français vers l’hébreu des phrases complètes.'],
   modules:[['Leçons 1 à 5','Licenciement, hypocrite, réseaux sociaux, collaboration, l’État d’Israël. Disponibles.'],['Leçons 6 à 10','Société israélienne, travail, ascenseur, femme de courage, conscription. Disponibles.'],['Leçons 11 à 15','Une action / un verbe, fils aîné, voleurs, violence, irresponsable. Disponibles.'],['Leçons 16 à 20','Affronter les problèmes, pluie torrentielle, jugement, douleurs, Crèm-Bo. Disponibles.']],
   ex:{q:'Laquelle de ces phrases exprime une opinion nuancée ?',opts:['C’est faux.','Je n’en suis pas certain, mais il me semble que…','Tout le monde le sait.'],he:false,a:1,why:'Une opinion nuancée marque le doute ou la prudence. (Dans le niveau publié, cet exercice sera en hébreu.)'}}}
];
const ATELIERS=[
 {id:'verbes',t:'Les verbes en pratique',lv:'Faux débutant à Avancé',d:'Choisir la bonne forme d’un verbe (présent, passé, futur) selon le sujet.',status:'open',
  note:'Tu choisis le ou les temps, et un verbe ou tous. L’atelier suit ton niveau : seuls les verbes et les temps déjà étudiés (ou en cours d’étude) sont proposés.'},
 {id:'oral',t:'Compréhension orale',lv:'Dès Faux débutant',d:'Écouter de courtes scènes et répondre à des questions.',status:'open'},
 {id:'medias',t:'Les médias',lv:'Intermédiaire plus et Avancé',d:'Brèves d’actualité, vocabulaire des médias.',status:'open'},
 {id:'heure',t:'Apprendre à dire l’heure',lv:'Dès Faux débutant',d:'Horloge interactive, huit étapes, exercices et test final avec badge.',status:'open'},
 {id:'culture',t:'Culture et traditions',lv:'Tous niveaux',d:'Fêtes, usages et repères culturels.',status:'open'}];
const levelById=id=>LEVELS.find(l=>l.id===id);

/* Leçon 1 Débutant : aperçu (contenu original, en attente de validation) */
const PREVIEW={title:'Lire de droite à gauche',goal:'Lire de droite à gauche et reconnaître quatre lettres : מ (m), ל (l), נ (n), ר (r).',
 read:[['נֵר','ner','une bougie'],['רָם','ram','haut, élevé'],['מַר','mar','amer']],
 ex1:{he:'נֵר',steps:[['נ','n','La première lettre est à droite.'],['ֵ','é','La voyelle est sous la lettre.'],['ר','r','On finit à gauche.']],read:'ner'},
 quiz:{q:'Quel mot se lit « ram » ?',opts:['רָם','מָר','נָר'],a:0,fb:['Bravo : de droite à gauche, ר (r), ָ (a), ם (m) donnent « ram ».','Tu as lu de gauche à droite : מָר se lit « mar ». Relis en partant de la lettre de droite.','נָר commence par נ (n) : il se lit « nar ».']}};

/* ---------- Placement : état ---------- */
const placementOf=()=>S.placement&&S.placement.level==='faux'?S.placement:null;
const modOfLesson=id=>MODULES.find(m=>m.lessons&&m.lessons.includes(id));
const fauxModules=()=>MODULES.filter(m=>m.lessons);
function startLessonOf(n){const m=MODULES.find(x=>x.n===n);return m&&m.lessons?(m.lessons.map(lessonById).find(l=>!S.done[l.id])||lessonById(m.lessons[0])):null}
function placementNext(){const pl=placementOf();if(!pl)return null;
  const mods=fauxModules().filter(m=>m.n>=pl.mod);for(const m of mods){const l=m.lessons.map(lessonById).find(x=>!S.done[x.id]);if(l)return l}return null}
const isSkipped=id=>{const pl=placementOf();const m=modOfLesson(id);return !!(pl&&m&&m.n<pl.mod&&!S.done[id])};

/* ---------- Écran « Les niveaux » ---------- */
function lvStats(l){
  if(l.id==='faux'){const ms=fauxModules();const tests=MODULES.filter(m=>m.test).length;const done=LESSONS.filter(x=>S.done[x.id]).length;
    return{line:`${ms.length} modules · ${LESSONS.length} leçons · ${tests} tests`,done,total:LESSONS.length}}
  if(l.id==='inter'){const r=interReady();return{line:`10 modules · ${r.length} leçons disponibles sur 50`,done:interDoneN(),total:r.length}}
  if(l.id==='interplus'){const r=interReady(INTERP);return{line:`10 modules · ${r.length} leçons disponibles sur 50`,done:interDoneN(INTERP),total:r.length}}
  if(l.id==='avance'){const r=interReady(INTERA);return{line:`4 modules · ${r.length} leçons disponibles sur 20`,done:interDoneN(INTERA),total:r.length}}
  if(l.id==='debutant'){return{line:`${DEB_MODULES.length} modules · ${DEB.length} leçons · ${DEB_MODULES.length} tests`,done:debDoneN(),total:DEB.length}}
  const n=l.program&&l.program.modules?l.program.modules.length:0;
  return{line:n?`Programme prévu : ${n} modules`:'Programme en préparation',done:0,total:0}}
function exBlock(ex,id){const op=ex.opts.map((o,i)=>`<button class="opt" data-act="lvex" data-ex="${id}" data-i="${i}">${ex.he?`<span class="he" lang="he" dir="rtl">${esc(o)}</span>`:esc(o)}</button>`).join('');
  return`<div class="card stack ex" id="ex-${id}"><p class="eyebrow">Exemple d’exercice</p><p><b>${ex.he&&/[א-ת]/.test(ex.q)?esc(ex.q).replace(/([֐-׿]+(?:[ ֐-׿]*[֐-׿])?)/g,'<span class="he" lang="he" dir="rtl">$1</span>'):esc(ex.q)}</b></p><div class="opts">${op}</div><p class="exfb muted small" role="status" aria-live="polite"></p></div>`}
const crsTabs=a=>`<div class="tabs seg2" role="tablist" aria-label="Cours"><a class="tab" role="tab" href="#/niveaux" aria-selected="${a==='p'}">Parcours</a><a class="tab" role="tab" href="#/ateliers" aria-selected="${a==='a'}">Ateliers</a></div>`;
const lvGo=id=>id==='debutant'?'#/debutant':id==='inter'?'#/inter':id==='interplus'?'#/plus':id==='avance'?'#/avance':'#/cours/faux';
/* niveau en cours = celui de la dernière séance de leçon, sinon celui qui a de la progression */
function levelNow(){
  for(const e of (S.hist||[]).slice().reverse()){
    if(e.kind==='lesson'||e.kind==='test')return'faux';
    if(e.kind==='deb'||e.kind==='debtest')return'debutant';
    if(e.kind==='int'){const L=interById(e.ref);if(L)return L.lv==='avance'?'avance':L.lv==='plus'?'interplus':'inter'}}
  if(lessonInProgress())return'faux';
  if(interDoneN(INTERA))return'avance';if(interDoneN(INTERP))return'interplus';if(interDoneN())return'inter';if(debDoneN())return'debutant';
  if(Object.keys(S.done).length)return'faux';
  return null}
/* ---------- suivi des leçons et des tests d'un niveau (affichage seulement : aucun critère de validation n'est changé) ---------- */
const lvNiv=id=>id==='debutant'?{mods:DEB_MODULES,by:debById,tk:'debtest',R:'debutant'}:id==='faux'?{mods:MODULES,by:lessonById,tk:'test',R:'cours'}:{mods:id==='inter'?INTER_MODULES:id==='interplus'?PLUS_MODULES:AVANCE_MODULES,by:interById,tk:'',R:id==='inter'?'inter':id==='interplus'?'plus':'avance'};
/* leçons et tests dans l'ordre pédagogique */
function lvPas(id){const N=lvNiv(id),out=[];N.mods.forEach(m=>{if(m.soon)return;const ls=(m.lessons||[]).map(N.by).filter(Boolean);
  ls.forEach(L=>out.push({k:L.id,type:'l',L,m,soon:!!L.soon,href:'#/'+N.R+'/'+L.id}));
  if(N.tk&&(id!=='faux'||m.test))out.push({k:N.tk+m.n,type:'t',m,tk:N.tk,ready:ls.every(l=>S.done[l.id])})});return out}
/* dernière leçon ouverte (date de consultation, sinon dernière séance) */
function lvDernier(id){const l=lvPas(id).filter(x=>x.type==='l'&&!x.soon);let d=null,t=0;l.forEach(x=>{const p=S.prog[x.k];if(p&&p.t>t){t=p.t;d=x}});
  if(!d)for(const h of S.hist.slice().reverse()){d=l.find(x=>x.k===h.ref)||null;if(d)break}return d}
function lvSt(it,dern){if(S.done[it.k])return'ok';if(it.soon||it.type==='t'&&!it.ready)return'ver';const c=S.resume&&S.resume.ctx;
  if(it.type==='t')return c&&c.kind===it.tk&&c.ref==it.m.n?'cours':S.hist.some(h=>h.kind===it.tk&&h.ref==it.m.n)?'finir':'non';
  return c&&c.ref===it.k||dern&&dern.k===it.k?'cours':S.prog[it.k]||S.hist.some(h=>h.ref===it.k)?'finir':'non'}
const LV_ST={ok:['good','✓ Validé'],cours:['warn','En cours'],finir:['warn','À terminer'],non:['','Non commencé'],ver:['soon','🔒 Verrouillé']};
const lvEtiq=s=>`<span class="pill st-${s} ${LV_ST[s][0]}">${LV_ST[s][1]}</span>`;
/* statut d'un module : seule une activité réelle le dit « En cours » ; le sélectionner ou le recommander ne suffit pas */
function lvModule(id,n,d){const s=lvPas(id).filter(x=>x.m.n===n&&!x.soon).map(x=>lvSt(x,d));return!s.length?'':' '+lvEtiq(s.every(x=>x==='ok')?'ok':s.every(x=>x==='non'||x==='ver')?'non':'cours')}
/* prochaine étape : la première leçon non validée dans l'ordre (à partir du point de départ choisi, s'il existe), puis le premier test prêt */
function lvNext(id){const p=lvPas(id);if(id==='faux'){const L=nextLesson();if(L)return p.find(x=>x.k===L.id)||null}
  return p.find(x=>x.type==='l'&&!x.soon&&!S.done[x.k])||p.find(x=>x.type==='t'&&x.ready&&!S.done[x.k])||null}
const LVF={};
const LV_FILTRES=[['all','Toutes les leçons'],['manque','Manquantes'],['finir','À terminer'],['non','Non commencées'],['ok','Validées'],['tests','Tests de module']];
const lvNom=x=>x.type==='l'?'Leçon '+x.L.n+' · '+x.L.title:'Test du module '+x.m.n+' · '+x.m.t;
function lvReste(id){const p=lvPas(id).filter(x=>!x.soon&&!S.done[x.k]),l=p.filter(x=>x.type==='l').length,t=p.length-l;
  return{l,t,txt:p.length?'Il te reste '+[l?plural(l,'leçon','leçons'):'',t?plural(t,'test','tests'):''].filter(Boolean).join(' et ')+' à valider.':'Tout est validé ✓'}}
/* première étape non validée dans l'ordre du programme, sans tenir compte du point de départ ni sauter un prérequis */
function lvManque(id){const p=lvPas(id).filter(x=>!x.soon&&!S.done[x.k]);return p.find(x=>x.type==='l')||p.find(x=>x.ready)||null}
const lvFiltre=(f,x,s)=>f==='all'||(f==='tests'?x.type==='t':f==='manque'?s!=='ok':f==='finir'?s==='cours'||s==='finir':f==='non'?s==='non':s==='ok');
function lvSuivi(id){const nx=lvNext(id),m=lvManque(id),d=lvDernier(id),f=LVF[id]||'all',r=lvReste(id);
  const pas=lvPas(id).filter(x=>!x.soon).map(x=>[x,lvSt(x,d)]);
  const bt=(x,cls,titre)=>{const c=`${titre}<span>${esc(lvNom(x))}</span>`;return x.type==='l'?`<a class="btn ${cls}" href="${x.href}">${c}</a>`:`<button type="button" class="btn ${cls}" data-act="${x.tk}" data-n="${x.m.n}">${c}</button>`};
  let h=`<section class="card stack lv-suivi" aria-label="Suivi du niveau"><p><b>${r.txt}</b></p>`;
  if(d||m)h+=`<div class="lv-duo">${d?bt({type:'l',L:d.L,href:d.href},'lv-dern','Reprendre ma dernière leçon'):''}${m?bt(m,'ghost lv-nx',m.type==='l'?'Reprendre ma première leçon manquante':'Passer mon premier test manquant'):''}</div>`;
  if(nx&&m&&nx.k!==m.k)h+=nx.type==='l'?`<a class="linkbtn lv-pl" href="${nx.href}">Depuis mon point de départ : ${esc(lvNom(nx))}</a>`:'';
  return h+`<div class="chips lv-f" role="group" aria-label="Filtrer les leçons">${LV_FILTRES.map(x=>`<button type="button" class="fchip" data-act="lvf" data-lv="${id}" data-f="${x[0]}" aria-pressed="${f===x[0]}">${x[1]} (${pas.filter(([p,s])=>x[0]==='all'?p.type==='l':lvFiltre(x[0],p,s)).length})</button>`).join('')}</div></section>`}
/* liste filtrée, à plat ; '' quand le filtre est « Toutes les leçons » */
function lvListe(id){const f=LVF[id]||'all';if(f==='all')return'';const d=lvDernier(id);
  const l=lvPas(id).filter(x=>!x.soon).map(x=>[x,lvSt(x,d)]).filter(([x,s])=>lvFiltre(f,x,s));
  if(!l.length)return`<p class="card muted lv-vide" role="status">${f==='tests'&&!lvNiv(id).tk?'Ce niveau n’a pas de test de module.':'Aucune leçon ni aucun test dans cette liste.'}</p>`;
  return`<p class="muted small" role="status">${plural(l.length,'élément','éléments')}, dans l’ordre du programme.</p><div class="card list lv-liste">${l.map(([x,s])=>{
    const c=`<span class="num ${s==='ok'?'done':''}">${x.type==='l'?x.L.n:'✎'}</span><span class="grow"><b>${esc(x.type==='l'?x.L.title:'Test du module '+x.m.n)}</b><br><span class="muted small">Module ${x.m.n} · ${esc(x.m.t)}</span></span>${lvEtiq(s)}`;
    return x.type==='l'?`<a class="item" href="${x.href}" data-lid="${x.k}">${c}</a>`:s==='ver'?`<div class="item locked">${c}</div>`:`<button type="button" class="item" data-act="${x.tk}" data-n="${x.m.n}">${c}</button>`}).join('')}</div>`}
/* bouton permanent au bas de chaque leçon */
const lvTout=id=>`<div class="lv-tout"><a class="btn ghost" href="${lvGo(id)}" data-lvtout="${id}">Voir toutes les leçons du niveau</a></div>`;
document.addEventListener('click',e=>{const a=e.target.closest('[data-lvtout]');if(a)LVF[a.dataset.lvtout]='all';const f=e.target.closest('[data-lvf]');if(f&&f.tagName==='A')LVF[f.dataset.lv||levelNow()||'faux']=f.dataset.lvf});
/* consultation d'une leçon : sert seulement à « En cours » et « Reprendre ma dernière leçon » */
function lvVu(id){const p=S.prog[id]||(S.prog[id]={seen:[]});p.t=Date.now();save()}
function lvRetour(){if(!retId)return;const e=document.querySelector(`[data-lid="${retId}"]`);retId=null;if(!e)return;const d=e.closest('details');if(d)d.open=true;e.scrollIntoView({block:'center'});e.focus({preventScroll:true})}

/* ---------- Mes premiers mots avec Noa : mise en avant (sans charger les mots) ---------- */
const MOTS_TOTAL=613,MOTS_THEMES=16; /* vérifiés par tests/suivi.js */
function noaVedette(){let d=0,m=0;for(const k in S.prog)if(/^mots-/.test(k)){const p=S.prog[k];d+=(p.seen||[]).length;m+=Object.values(p.w||{}).filter(e=>e&&e.ok6).length}
  d=Math.min(d,MOTS_TOTAL);
  return`<a class="card nv-card noa-carte" href="#/mots">${noaOn()?NOA_RENDUS['2d'].html('compact',noaTenue(''),'accueil'):''}<span class="grow"><b>Mes premiers mots avec Noa</b><span class="muted small">${MOTS_TOTAL} mots · ${MOTS_THEMES} thèmes · pour tous les niveaux</span><span class="muted small"><span lang="he" dir="rtl">בּוֹא נִלְמַד יַחַד!</span> Apprenons ensemble !</span><span class="bar sm good" role="img" aria-label="${d} mots découverts sur ${MOTS_TOTAL}"><i style="width:${Math.round(100*d/MOTS_TOTAL)}%"></i></span><span class="small nv-n">${d} découvert${d===1?'':'s'} · ${m} maîtrisé${m===1?'':'s'}</span><span class="nv-go">Ouvrir le parcours <span aria-hidden="true">›</span></span></span></a>`}

function levelResume(id){const x=lvNext(id);if(!x)return null;
  if(x.type==='t')return{href:lvGo(id),lbl:'Continuer',line:'Test du module '+x.m.n+' à passer'};
  return{href:x.href,lbl:S.prog[x.k]?'Reprendre':'Continuer',line:(id==='faux'?'Module '+x.m.n+' · ':'')+'Leçon '+x.L.n+' · '+x.L.title}}
/* Niveau validé : toutes ses leçons validées et tous ses tests de module réussis (critères existants, 70 %). Une leçon consultée ne compte pas.
   S.trophees {niveau : date, ou 0 si inconnue} : un trophée obtenu reste, même si du contenu est ajouté ensuite. */
const lvContenu=id=>id==='debutant'?{l:DEB,t:DEB_MODULES.map(m=>'debtest'+m.n)}:id==='faux'?{l:LESSONS,t:MODULES.filter(m=>m.test).map(m=>'test'+m.n)}:{l:id==='inter'?INTER:id==='interplus'?INTERP:INTERA,t:[]};
function lvEtat(id){const{l,t}=lvContenu(id),nl=l.filter(x=>S.done[x.id]).length,nt=t.filter(k=>S.done[k]).length,done=nl+nt,total=l.length+t.length;
  const complet=total>0&&done===total&&!l.some(x=>x.soon),date=S.trophees[id],r=S.resume&&S.resume.ctx;
  const etat=date!==undefined||complet?'ok':done||l.some(x=>S.prog[x.id]||(r&&r.ref===x.id))?'cours':'non';
  return{etat,nl,l:l.length,nt,t:t.length,done,total,complet,date,pct:total?Math.round(100*done/total):0}}
/* attribue les trophées manquants et rend la liste des nouveaux */
const lvSync=quand=>LEVELS.map(l=>l.id).filter(id=>S.trophees[id]===undefined&&lvEtat(id).complet&&(S.trophees[id]=quand,true));
/* niveau recommandé : celui en cours ; s'il est validé, le premier non validé après lui */
function lvRec(){const c=levelNow();if(!c)return null;const o=LEVELS.map(l=>l.id),i=o.indexOf(c);return o.slice(i).concat(o.slice(0,i)).find(id=>lvEtat(id).etat!=='ok')||null}
function lvReprise(id){const e=lvEtat(id),r=levelResume(id);
  if(e.etat==='non')return{href:lvGo(id),lbl:'Commencer',line:levelById(id).sub};
  return r||{href:lvGo(id),lbl:'Continuer',line:'Test de module à passer'}}
const lvCoupe='<span aria-hidden="true">🏆 </span>';
const lvPill=e=>e.etat==='ok'?`<span class="pill gold">${lvCoupe}Niveau validé</span>`:e.etat==='cours'?'<span class="pill st-cours">En cours</span>':'<span class="pill soon st-non">Non commencé</span>';
const lvDate=e=>e.date?'Validé le '+new Date(e.date).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}):'Date de validation non disponible';
const lvDetail=e=>`${e.etat==='ok'?100:e.pct} % acquis · ${e.nl} / ${e.l} leçons validées${e.t?` · ${e.nt} / ${e.t} tests réussis`:''}${e.etat==='ok'?' · '+lvDate(e)+(e.done<e.total?' · nouveautés à découvrir':''):''}`;
const lvBarre=(l,e)=>`<span class="bar sm${e.etat==='ok'?' good':''}" role="img" aria-label="${esc(l.name)} : ${e.done} étapes réussies sur ${e.total}"><i style="width:${e.etat==='ok'?100:e.pct}%"></i></span>`;
const LV_IC={debutant:'book',faux:'course',inter:'sprout',interplus:'chart',avance:'peak'};
const lvIc=(l,e)=>`<span class="lv-ic">${svgI(e.etat==='ok'?'trophy':LV_IC[l.id]||'course')}</span>`;
const lvLigne=l=>{const e=lvEtat(l.id);return`<a class="item lvrow lv-${e.etat}" href="${lvGo(l.id)}" data-lv="${l.id}">${lvIc(l,e)}<span class="grow"><span class="lv-h"><b>${esc(l.name)}</b> ${lvPill(e)}</span>${lvBarre(l,e)}<span class="muted small lv-d">${lvDetail(e)}</span></span><span class="chev" aria-hidden="true">›</span></a>`};
function lvTableau(){lvSync(0);const n=LEVELS.filter(l=>lvEtat(l.id).etat==='ok').length;
  return`<section class="card home-lv" aria-labelledby="lvs-t"><h2 id="lvs-t">Mes niveaux et trophées</h2>${lvRestantes()}<div class="list">${LEVELS.map(lvLigne).join('')}</div><p class="muted small">${n} sur ${LEVELS.length} ${n>1?'validés':'validé'}. Un niveau est validé quand toutes ses leçons et tous ses tests de module sont réussis.</p><a class="btn ghost" href="#/niveaux">Voir mon parcours complet</a></section>`}
function lvRestantes(){const id=lvRec()||levelNow()||'faux',r=lvReste(id);
  return`<a class="item lv-rest" href="${lvGo(id)}" data-lv="${id}" data-lvf="manque"><span class="grow"><b>Mes leçons restantes</b><br><span class="muted small">${esc(levelById(id).name)} · ${r.txt}</span></span><span class="chev" aria-hidden="true">›</span></a>`}
const lvBandeau=id=>{lvSync(0);const e=lvEtat(id);return e.etat!=='ok'?'':`<section class="card lv-ok"><p><b>${lvCoupe}Niveau validé</b></p><p class="muted small">${lvDate(e)}. Tu peux revoir toutes les leçons : ta validation reste acquise.</p></section>`};
function lvFete(id){const l=levelById(id),s=levelById(lvRec());
  return`<section class="card lv-fete" aria-labelledby="fete-${id}"><div class="lv-conf" aria-hidden="true">${'<i></i>'.repeat(12)}</div><div class="lv-grande" aria-hidden="true">🏆</div><h2 id="fete-${id}">Félicitations ! Niveau ${esc(l.name)} validé</h2><p class="small">Ton trophée est conservé dans « Mes niveaux ».</p>${s?`<a class="btn" href="${lvGo(s.id)}">Passer au niveau suivant : ${esc(s.name)}</a>`:'<p class="small">Tu as validé les cinq niveaux.</p>'}</section>`}
function rLevels(){
  const pl=placementOf();
  lvSync(0);const rec=lvRec(),now=rec||levelNow(),nowL=now&&levelById(now),rs=rec&&lvReprise(rec);
  const full=l=>{const st=lvStats(l),e=lvEtat(l.id);
    return`<article class="card lvl lv-${e.etat}" data-lv="${l.id}" aria-labelledby="lv-${l.id}"><div class="lvl-body stack"><div class="lvl-head">${lvIc(l,e)}<div class="grow"><h2 id="lv-${l.id}">${esc(l.name)}</h2><p class="muted small">${esc(l.sub)}</p></div>${lvPill(e)}</div>
     <div class="lv-pc">${lvBarre(l,e)}<b>${e.etat==='ok'?100:e.pct} %</b></div><p class="muted small">${esc(st.line)} · ${lvDetail(e)}</p>
     <div class="lvl-act"><a class="btn${l.id===now?'':' ghost'}" href="${lvGo(l.id)}">Voir le programme</a><a class="linkbtn" href="#/niveaux/${l.id}">Objectifs et prérequis</a></div></div></article>`};
  let h=`<div class="top"><h1>Apprendre</h1></div>${crsTabs('p')}<div class="stack">${noaVedette()}`;
  if(rs)h+=`<a class="card cur resume" href="${rs.href}"><span class="q-label">Prochaine étape recommandée · ${esc(rs.lbl)} · ${esc(nowL.name)}</span><br><b>${esc(rs.line)}</b></a>`;
  const findCard=`<section class="card2 find stack" aria-labelledby="find-t"><h2 id="find-t">Trouver mon niveau</h2><p>Un test facultatif de quelques minutes te propose un point de départ. Tu peux aussi choisir ton parcours directement.</p><a class="btn ghost" href="#/niveaux/test">${pl?'Refaire le test':'Faire le test'}</a>
   ${pl?`<p class="muted small">Point de départ actuel : <b>Faux débutant · module ${pl.mod}</b>. Tes leçons, mots et révisions ne changent pas si tu refais le test.</p><button class="linkbtn" data-act="plclear">Retirer mon point de départ</button>`:''}</section>`;
  if(!nowL)h+=findCard;
  h+=`<h2 class="sec-t">Mes parcours</h2><div class="stack levels">${LEVELS.map(full).join('')}</div>`;
  if(nowL)h+=findCard;
  h+=`<a class="item lvrow" href="#/pro"><span class="grow"><b>Hébreu professionnel</b><br><span class="muted small">12 situations de travail, à tout niveau</span></span><span class="chev" aria-hidden="true">›</span></a>`;
  return h+`</div>`}
function rAteliers(){
  let h=`<div class="top"><h1>Apprendre</h1></div>${crsTabs('a')}<div class="stack"><p class="muted small">Des séances à thème, à côté des parcours.</p><div class="list ateliers">`;
  h+=ATELIERS.map(a=>{const n=(S.hist||[]).filter(e=>e.kind==='atelier'&&e.ref===a.id).length,paused=S.resume&&S.resume.ctx&&S.resume.ctx.kind==='atelier'&&S.resume.ctx.ref===a.id;
    const pill=a.status==='open'?(paused?'<span class="pill warn">En cours</span>':`<span class="pill good">Disponible</span>`):'<span class="pill soon">À venir</span>';
    return`<a class="item atl" href="#/atelier/${a.id}"><span class="grow"><b>${esc(a.t)}</b> ${pill}<br><span class="muted small">Niveau conseillé : ${esc(a.lv)}</span><br><span class="small">${esc(a.d)}</span>${a.status==='open'&&n?`<br><span class="muted small">${plural(n,'séance terminée','séances terminées')}</span>`:''}</span><span class="chev" aria-hidden="true">›</span></a>`}).join('')+`</div></div>`;
  return h}
function rAtelier(id){
  const a=ATELIERS.find(x=>x.id===id);
  if(!a)return`<div class="top"><a class="back" href="#/ateliers">‹ Ateliers</a><h1>Atelier introuvable</h1></div>`;
  if(a.status==='open'&&a.id!=='verbes'&&typeof rAtelierX==='function')return rAtelierX(a);
  const paused=S.resume&&S.resume.ctx&&S.resume.ctx.kind==='atelier'&&S.resume.ctx.ref===a.id;
  let h=`<div class="top"><a class="back" href="#/ateliers">‹ Ateliers</a><h1>${esc(a.t)}</h1></div><div class="stack">
  <section class="card stack"><p class="muted small">Niveau conseillé : ${esc(a.lv)}</p><p><b>${esc(a.d)}</b></p>`;
  if(a.status==='open'){
    const U=atAvail(),sel=atSel(U),vk=atVk(U);
    h+=`${a.note?`<p class="muted small">${esc(a.note)}</p>`:''}`;
    h+=`<fieldset class="switch atf"><legend>Temps à travailler<br><span class="muted small">Un ou plusieurs. Un temps grisé n’est pas encore étudié dans ton parcours.</span></legend><div class="seg" role="group">${AT_TENSES.map(([k,l])=>`<label class="segi"><input type="checkbox" name="at-t" value="${k}" ${U.tenses[k]?'':'disabled'} ${sel.includes(k)?'checked':''}><span>${l}</span></label>`).join('')}</div></fieldset>`;
    if(!U.tenses.past)h+=`<p class="muted small">Le passé s’ouvre avec la leçon 45 du niveau Faux débutant (« Passons au passé »).</p>`;
    if(!U.tenses.fut)h+=`<p class="muted small">Le futur s’ouvre avec le niveau Intermédiaire plus.</p>`;
    h+=`<p><label for="at-v"><b>Verbes</b></label></p><select id="at-v" class="atsel" name="at-v"><option value="all" ${vk==='all'?'selected':''}>Tous mes verbes (${U.verbs.length})</option>`+
      AT_GROUPS.map(g=>{const vs=U.verbs.filter(e=>atGroup(e)===g[0]);return vs.length?`<optgroup label="${esc(g[1])}">${vs.map(e=>`<option value="${esc(e.k)}" ${vk===e.k?'selected':''}>${esc(e.fr.split(',')[0])} · ${esc(e.he)}</option>`).join('')}</optgroup>`:''}).join('')+`</select>`;
    if(U.preview)h+=`<p class="muted small">Tu n’as pas encore commencé de leçon avec des verbes : voici les premiers verbes du cours.</p>`;
    h+=`<label class="atall"><input type="checkbox" name="at-all" ${S.set.atAll?'checked':''}><span>Afficher aussi les temps et les verbes pas encore étudiés</span></label>`;
    h+=paused?`<button class="btn" data-act="atresume">Reprendre</button><button class="btn ghost" data-act="atstart">Recommencer avec ce choix</button>`:`<button class="btn" data-act="atstart">Commencer</button>`}
  else{
    h+=`<p><span class="pill soon">À venir</span></p>${a.prog?`<h2 class="sub-h2">Programme prévu</h2><ul class="plain">${a.prog.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${a.note?`<p class="muted small">${esc(a.note)}</p>`:''}`}
  return h+`</section></div>`}
function rProgram(id){
  const l=levelById(id);if(!l)return`<div class="top"><a class="back" href="#/niveaux">‹ Niveaux</a><h1>Niveau introuvable</h1></div>`;
  const p=l.program;const mods=l.id==='inter'?INTER_MODULES.map(m=>[m.t,m.sub+'.']):l.id==='interplus'?PLUS_MODULES.map(m=>[m.t,m.sub+'.']):l.id==='avance'?AVANCE_MODULES.map(m=>[m.t,m.sub+'.']):p.modules||fauxModules().map(m=>[m.t,m.lessons.length+' leçon'+(m.lessons.length>1?'s':'')+(m.test?' et un test':'')]);
  let h=`<div class="top"><a class="back" href="#/niveaux">‹ Niveaux</a><h1>${esc(l.name)} · programme</h1></div><div class="stack" style="--lv:${l.color}">
   ${l.status==='soon'?`<p class="note-gen"><b>Programme en préparation.</b> Les contenus de ce niveau ne sont pas encore publiés ; ce programme est en attente de validation.</p>`:''}
   <section class="card stack"><h2>Prérequis</h2><ul class="plain">${p.pre.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
   <section class="card stack"><h2>À la fin du parcours</h2><ul class="plain">${p.goals.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
   <section class="card stack"><h2>${p.modules?'Modules proposés':'Modules'}</h2><ol class="plain steps">${mods.map(m=>`<li><b>${esc(m[0])}</b><br><span class="muted small">${esc(m[1])}</span></li>`).join('')}</ol></section>
   ${p.ex?exBlock(p.ex,l.id):''}
   <div class="stack">${l.status==='open'?`<a class="btn" href="${l.id==='debutant'?'#/debutant':l.id==='inter'?'#/inter':l.id==='interplus'?'#/plus':l.id==='avance'?'#/avance':'#/cours/faux'}">Ouvrir les modules</a>`:''}<a class="btn ghost" href="#/niveaux/test">Trouver mon niveau</a></div></div>`;
  return h}
function rPreview(){
  const P=PREVIEW;
  const hs=(s)=>`<span class="he" lang="he" dir="rtl">${esc(s)}</span>`;
  return`<div class="top"><a class="back" href="#/niveaux/debutant">‹ Programme</a><h1>Débutant · Leçon 1 · ${esc(P.title)}</h1></div><div class="stack">
  <p class="note-gen"><b>Aperçu.</b> Cette leçon est en attente de validation (hébreu, phonétique et consignes). Elle n’est pas comptée dans ta progression.</p>
  <section class="card stack"><h2>Objectif</h2><p>${esc(P.goal).replace(/([֐-׿])/,'$1')}</p></section>
  <section class="card stack"><h2>À lire</h2><p class="muted small">En hébreu, on lit de droite à gauche. Commence par la lettre de droite.</p>${P.read.map(r=>`<div class="wrow">${hs(r[0])}<div class="grow"><b>${esc(r[2])}</b><br>${trHtml(r[1])}</div>${spk(r[0])}</div>`).join('')}</section>
  <section class="card stack"><h2>Exemple expliqué : ${hs(P.ex1.he)}</h2><ol class="plain steps">${P.ex1.steps.map(s=>`<li>${hs(s[0])} se lit « ${esc(s[1])} ». ${esc(s[2])}</li>`).join('')}</ol><p><b>On lit : « ${esc(P.ex1.read)} »</b> (une bougie).</p></section>
  <section class="card stack ex" id="ex-prev"><h2>Exercice corrigé</h2><p><b>${esc(P.quiz.q)}</b></p><div class="opts">${P.quiz.opts.map((o,i)=>`<button class="opt" data-act="prevex" data-i="${i}">${hs(o)}</button>`).join('')}</div><p class="exfb" role="status" aria-live="polite"></p></section>
  <a class="btn ghost" href="#/niveaux/debutant">Retour au programme</a></div>`}

/* ---------- Test de placement ---------- */
let PT=null;
const PT_LETTERS=[
 {comp:'Sens de lecture',p:'Dans quel sens lit-on l’hébreu ?',o:['De droite à gauche','De gauche à droite','De haut en bas'],a:0},
 {comp:'Reconnaître une lettre',p:'Quelle lettre se lit « m » ?',o:['מ','ל','נ','ר'],a:0,he:true},
 {comp:'Lire un mot avec voyelles',p:'Comment se lit ce mot ?',big:'נֵר',o:['ner','ren','mar','lar'],a:0},
 {comp:'Lire un mot avec voyelles',p:'Comment se lit ce mot ?',big:'רָם',o:['ram','mar','nar','lam'],a:0}];
const PT_MODS=[1,2,4,8,12];
const heTxt=s=>`<span class="he" lang="he" dir="rtl">${esc(s)}</span>`;
function ptUniq(a){const k=new Set();return a.filter(x=>{const n=normTxt(x);if(k.has(n))return false;k.add(n);return true})}
/* questions tirées des leçons publiées (contenu déjà validé dans l'application) */
function ptPool(mn){const m=MODULES.find(x=>x.n===mn);const Ls=m.lessons.map(lessonById);const lab=m.t;const out={fill:[],phrase:[],word:[]};
  Ls.forEach(L=>{
    (L.fills||[]).forEach(f=>out.fill.push({comp:'Conjuguer et accorder en contexte · '+lab,p:'Complète la phrase.',big:f.s,bigHe:true,o:[f.a,...f.o],a:0,he:true,shuffle:true,fr:f.fr}));
    const lines=L.dialogue.filter(d=>d[3]&&d[1].length>8);
    lines.forEach(d=>{const others=ptUniq(Ls.flatMap(x=>x.dialogue).map(x=>x[3]).filter(x=>x&&normTxt(x)!==normTxt(d[3])));
      if(others.length>=3)out.phrase.push({comp:'Comprendre une phrase · '+lab,p:'Que veut dire cette phrase ?',big:d[1],bigHe:true,o:[d[3],...shuffle(others).slice(0,3)],a:0,shuffle:true})});
    L.words.filter(w=>strip(w[0]).length>2).forEach(w=>{const others=ptUniq(Ls.flatMap(x=>x.words).map(x=>x[2]).filter(x=>x&&normTxt(x)!==normTxt(w[2])));
      if(others.length>=3)out.word.push({comp:'Vocabulaire · '+lab,p:'Que veut dire ce mot ?',big:w[0],bigHe:true,o:[w[2],...shuffle(others).slice(0,3)],a:0,shuffle:true,say:w[0]})})});
  return out}
function ptProbeQs(mn){const pl=ptPool(mn);const seq=[];const kinds=['phrase','fill','word','fill','phrase','word'];const used=new Set();
  const P={fill:shuffle(pl.fill),phrase:shuffle(pl.phrase),word:shuffle(pl.word)};
  kinds.forEach(k=>{const q=P[k].shift();if(q&&!used.has(q.big)){used.add(q.big);seq.push(q)}});
  if(mn===2&&PT&&PT.audio){const L=lessonById('l4');const w=shuffle(L.words.filter(x=>strip(x[0]).length>2))[0];const oth=shuffle(ptUniq(L.words.map(x=>x[2]).filter(x=>x!==w[2]))).slice(0,3);
    seq.splice(1,0,{comp:'Écoute · '+MODULES[1].t,p:'Écoute le mot, puis choisis son sens.',audio:w[0],o:[w[2],...oth],a:0,shuffle:true})}
  return seq}
function audioOK(){return typeof voiceState!=='undefined'&&voiceState==='ok'}
function ptStart(){
  PT={step:'q',audio:audioOK(),phase:'A',aIdx:0,aLog:[],probes:[],mods:PT_MODS.slice(),pi:0,cur:null,qn:0,done:false,failed:null,contrast:false,log:[]};
  ptNextQ()}
function ptMk(q){const o=q.o.map((t,i)=>({t,ok:i===q.a}));return Object.assign({},q,{opts:q.shuffle||q.he===undefined?shuffle(o):shuffle(o)})}
function ptNextQ(){
  if(PT.phase==='A'){
    const ok=PT.aLog.filter(x=>x.ok===true).length,n=PT.aLog.length;
    if(n>=2&&ok===n&&n===2){PT.aPass=true;PT.phase='B'}
    else if(n>=4){PT.aPass=ok>=3;if(!PT.aPass){PT.done=true;PT.step='res';return}PT.phase='B'}
    else{PT.cur=ptMk(PT_LETTERS[n]);PT.qn++;return}}
  if(PT.phase==='B'){
    for(;;){
      let pr=PT.probes[PT.pi];
      if(!pr){if(PT.pi>=PT.mods.length){PT.done=true;PT.step='res';return}pr={mod:PT.mods[PT.pi],qs:ptProbeQs(PT.mods[PT.pi]),log:[],status:null};PT.probes.push(pr)}
      const ok=pr.log.filter(x=>x.ok===true).length,ev=pr.log.filter(x=>x.ok!==null).length,n=pr.log.length;
      if(pr.status===null&&n>=2&&ev===n&&ok===n){pr.status='pass'}
      else if(pr.status===null&&(n>=3||n>=pr.qs.length)){pr.status=ev<2?'unknown':(ok>=2?'pass':'fail')}
      if(pr.status){
        if(pr.status==='fail'){if(PT.failed===null)PT.failed=pr.mod;else PT.contrast=true}
        if(PT.failed!==null&&pr.status==='pass'&&PT.failed!==pr.mod)PT.contrast=true;
        if(PT.failed!==null&&pr.mod!==PT.failed&&!PT.extra){PT.extra=true}
        PT.pi++;
        if(PT.failed!==null&&(PT.extra||PT.pi>=PT.mods.length)){PT.done=true;PT.step='res';return}
        continue}
      PT.curProbe=pr;PT.cur=ptMk(pr.qs[n]);PT.qn++;return}}}
function ptAnswer(i,kind){const q=PT.cur;let ok=null;if(kind==='ans')ok=!!q.opts[i].ok;else if(kind==='dk')ok=false;
  const rec={ok,dk:kind==='dk',comp:q.comp};
  if(PT.phase==='A')PT.aLog.push(rec);else PT.curProbe.log.push(rec);PT.log.push(rec);ptNextQ()}
/* résultat */
function ptResult(){
  const answered=PT.log.filter(x=>x.ok!==null&&!x.dk).length;
  const unassessed=[...new Set(PT.log.filter(x=>x.ok===null||x.dk).map(x=>x.comp.split(' · ')[0]))].filter(c=>!PT.log.some(y=>y.ok!==null&&!y.dk&&y.comp.split(' · ')[0]===c));
  if(answered<2)return{none:true,answered,skips:PT.log.filter(x=>x.ok===null).length,dk:PT.log.filter(x=>x.dk).length,unassessed,audioNote:''};
  const r0=ptResult2();r0.unassessed=unassessed;return r0}
function ptResult2(){
  const aud=PT.audio;const r={audioNote:!aud||!PT.log.some(x=>/^Écoute/.test(x.comp))?'L’écoute n’a pas été évaluée : l’audio n’est pas disponible sur cet appareil.':''};
  if(PT.phase==='A'||PT.aPass===false){r.level='debutant';r.mod=null;r.strong=[];r.weak=[...new Set(PT.aLog.filter(x=>!x.ok).map(x=>x.comp))];r.skips=PT.log.filter(x=>x.ok===null).length;return r}
  const ps=PT.probes;const passed=ps.filter(p=>p.status==='pass'),unk=ps.filter(p=>p.status==='unknown');
  let lastPass=0;for(const p of ps){if(p.status==='pass')lastPass=p.mod;else break}
  r.level='faux';r.strong=passed.map(p=>MODULES.find(m=>m.n===p.mod).t);r.unknown=unk.map(p=>MODULES.find(m=>m.n===p.mod).t);
  if(passed.length<2&&PT.failed===null){r.insufficient=true;r.mod=1;r.weak=[]}
  else if(PT.failed===null&&ps.length&&ps.every(p=>p.status!=='fail')){r.beyond=true;r.mod=13;r.weak=[]}
  else{const nxt=PT_MODS[PT_MODS.indexOf(lastPass)+1];const next=lastPass===0?1:(lastPass===12?13:lastPass+1);r.mod=next;const failMod=PT.failed;
    r.weak=failMod?[MODULES.find(m=>m.n===failMod).t]:[];r.contrast=!!PT.contrast}
  return r}
function ptHtml(){
  if(!PT)return'';
  if(PT.step==='q'){const q=PT.cur;
    const bigEl=q.audio?`<div class="ptq-big"><button class="btn small" data-say="${esc(q.audio)}">🔊 Écouter le mot</button></div>`:q.big?`<div class="ptq-big">${q.bigHe===undefined&&!/[א-ת]/.test(q.big)?esc(q.big):heTxt(H(q.big))}</div>`:'';
    return`<div class="ptq card read stack"><p class="eyebrow">Question ${PT.qn}</p><h2 id="ptq-h" tabindex="-1">${esc(q.p)}</h2>${bigEl}
     <div class="opts" role="group" aria-label="Réponses">${q.opts.map((o,i)=>`<button class="opt" data-act="ptans" data-i="${i}">${q.he?heTxt(o.t):esc(o.t)}</button>`).join('')}</div>
     <div class="pt-alt"><button class="btn ghost" data-act="ptdk" data-i="0">Je ne sais pas</button><button class="btn ghost" data-act="ptskip">Passer cette question</button></div></div>
     <p class="muted small ptnote">Le test s’adapte à tes réponses : il n’a pas de nombre de questions fixé. Aucune réponse n’est notée en rouge ni ne compte dans ta progression.</p>`}
  const r=ptResult();PT.res=r;
  if(r.none){const parts=[];if(r.skips)parts.push(r.skips+' question'+(r.skips>1?'s passée'+(r.skips>1?'s':''):' passée'));if(r.dk)parts.push(r.dk+' « Je ne sais pas »');
    return`<div class="card read stack ptres"><p class="eyebrow">Résultat</p><h2 id="ptr-h" tabindex="-1">Pas assez de réponses pour estimer ton niveau</h2>
     <p>${parts.length?esc(parts.join(' et '))+' : ':''}${r.answered?'une seule réponse':'aucune réponse'} exploitable. Je préfère ne pas te recommander un niveau sans réponses : une recommandation serait trompeuse.</p>
     ${r.unassessed.length?`<p class="muted small">Compétences non évaluées : ${esc(r.unassessed.join(' ; '))}.</p>`:''}
     <div class="stack"><button class="btn" data-act="ptstart">Refaire le test</button><a class="btn ghost" href="#/niveaux">Choisir un parcours</a></div></div>`}
  const lvl=r.level==='debutant'?levelById('debutant'):levelById('faux');
  let title,expl='',avail=true,mod=r.mod;
  if(r.level==='debutant'){title='Débutant · À partir de zéro';expl='Les premières lettres et le sens de lecture demandent encore de la pratique : le niveau Débutant est fait pour toi. Il commence par les lettres et les sons, puis les premiers mots.';avail=false}
  else if(r.insufficient){title='Résultat incertain';expl='Trop peu de réponses exploitables pour recommander un niveau. Tu peux commencer au module 1 de Faux débutant, choisir un autre niveau ou refaire le test plus tard.'}
  else if(r.beyond){title='Faux débutant : compétences évaluées maîtrisées';expl='Tu réussis les questions de tous les modules évalués. Le niveau Intermédiaire est disponible : tu peux le commencer à la leçon 1. La banque de questions ne couvre pas assez ce niveau pour recommander une leçon précise : ce résultat se limite aux compétences évaluées.'}
  else{title='Faux débutant · Module '+r.mod+' conseillé';
    expl=(r.strong.length?'Tu réussis : '+r.strong.join(' ; ')+'. ':'')+(r.weak.length?'À consolider : '+r.weak.join(' ; ')+'. ':'')+(r.contrast?'Tes résultats sont contrastés : je te propose de commencer au premier module où une compétence reste à consolider. ':'')+(r.unknown&&r.unknown.length?'Peu de réponses exploitables pour : '+r.unknown.join(' ; ')+'. ':'')+'Ce module fait partie du parcours publié.'}
  const startMod=r.level==='debutant'?1:r.mod;
  return`<div class="card read stack ptres"><p class="eyebrow">Résultat · niveau recommandé</p><h2 id="ptr-h" tabindex="-1">${esc(title)}</h2><p>${esc(expl)}</p>
   ${r.audioNote?`<p class="muted small">${esc(r.audioNote)}</p>`:''}
   ${r.unassessed&&r.unassessed.length?`<p class="muted small">Compétences non évaluées : ${esc(r.unassessed.join(' ; '))}.</p>`:''}
   <p class="muted small">Ce résultat est une suggestion, pas un jugement. ${r.skips?'Tu as passé '+r.skips+' question'+(r.skips>1?'s':'')+' : elles ne comptent pas.':''}</p>
   <div class="stack">${avail?`<button class="btn" data-act="ptaccept" data-m="${startMod}">Commencer au module recommandé</button>`:`<a class="btn" href="#/debutant">Commencer le niveau Débutant</a>`}
   ${avail&&startMod>1?`<button class="btn ghost" data-act="ptreview" data-m="${startMod}">Revoir les modules précédents</button>`:''}
   ${!avail?`<a class="btn ghost" href="#/niveaux/debutant">Voir le programme Débutant</a>`:''}
   ${r.beyond?`<a class="btn ghost" href="#/niveaux/inter">Voir le programme Intermédiaire</a>`:''}
   <a class="btn ghost" href="#/niveaux">Choisir un autre niveau</a>${placementOf()?`<button class="linkbtn" data-act="ptkeep">Garder mon point de départ actuel</button>`:''}</div></div>`}
function rTest(){
  if(!PT)return`<div class="top"><a class="back" href="#/niveaux">‹ Niveaux</a><h1>Trouver mon niveau</h1></div><div class="stack"><section class="card read stack"><p>Ce test est <b>facultatif</b>. Il pose une question à la fois, plus précise si tu réponds juste, et te propose un point de départ.</p>
   <ul class="plain"><li>Tu peux répondre « Je ne sais pas » ou passer une question.</li><li>${audioOK()?'L’écoute fait partie du test.':'L’audio n’est pas disponible ici : l’écoute ne sera pas évaluée.'}</li><li>Faire le test ne marque aucune leçon comme terminée et ne crée ni mot acquis ni révision.</li></ul>
   <button class="btn" data-act="ptstart">Commencer le test</button><a class="btn ghost" href="#/niveaux">Choisir un parcours directement</a></section></div>`;
  return`<div class="top"><button class="back" data-act="ptquit">‹ Quitter le test</button><h1>Trouver mon niveau</h1></div><div class="stack" id="ptbox">${ptHtml()}</div>`}
function ptRedraw(){const b=$('#ptbox');if(!b)return;b.innerHTML=ptHtml();const h=$('#ptq-h')||$('#ptr-h');if(h)h.focus({preventScroll:true});window.scrollTo(0,0);if(PT&&PT.step==='q')announce('Question '+PT.qn);else announce('Résultat du test')}

/* ---------- Actions (appelées depuis app.js) ---------- */
function lvAct(a,b){
  switch(a){
   case'lvf':{LVF[b.dataset.lv]=b.dataset.f;route();const x=document.querySelector(`[data-f="${b.dataset.f}"]`);if(x){x.scrollIntoView({block:'start'});x.focus({preventScroll:true})}return true}
   case'ptstart':ptStart();$('#app').innerHTML=rTest();{const h=$('#ptq-h');if(h)h.focus({preventScroll:true})}return true;
   case'ptans':ptAnswer(+b.dataset.i,'ans');ptRedraw();return true;
   case'ptdk':ptAnswer(0,'dk');ptRedraw();return true;
   case'ptskip':ptAnswer(0,'skip');ptRedraw();return true;
   case'ptquit':PT=null;go('#/niveaux');return true;
   case'ptkeep':PT=null;toast('Ton point de départ actuel est conservé.');go('#/niveaux');return true;
   case'ptreview':{PT=null;openMods.clear();fauxModules().filter(m=>m.n<+b.dataset.m).forEach(m=>openMods.add(m.n));go('#/cours/faux');return true}
   case'ptaccept':{const m=+b.dataset.m;
     ask({title:'Enregistrer ce point de départ ?',body:`<p>Faux débutant · module ${m} deviendra ta prochaine leçon suggérée.</p><p>Rien n’est marqué comme terminé : les modules précédents restent consultables, et tes mots, révisions et séances en pause ne changent pas.</p>`,actions:[{l:'Enregistrer',v:'yes',primary:true},{l:'Annuler',v:'no'}]}).then(v=>{
       if(v!=='yes')return;S.placement={level:'faux',mod:m,t:Date.now()};save();PT=null;toast('Point de départ enregistré.');go('#/')})
     return true}
   case'plclear':S.placement=null;save();toast('Point de départ retiré.');route();return true;
   case'lvex':{const id=b.dataset.ex;const l=levelById(id);const ex=l&&l.program.ex;if(!ex)return true;const i=+b.dataset.i;const box=document.getElementById('ex-'+id);
     box.querySelectorAll('.opt').forEach((x,k)=>{x.disabled=true;if(k===ex.a)x.classList.add('right');else if(k===i)x.classList.add('wrong')});
     box.querySelector('.exfb').textContent=(i===ex.a?'Bonne réponse. ':'Pas tout à fait. La bonne réponse est « '+ex.opts[ex.a]+' ». ')+ex.why;return true}
   case'prevex':{const q=PREVIEW.quiz;const i=+b.dataset.i;const box=document.getElementById('ex-prev');
     box.querySelectorAll('.opt').forEach((x,k)=>{x.disabled=true;if(k===q.a)x.classList.add('right');else if(k===i)x.classList.add('wrong')});
     box.querySelector('.exfb').textContent=q.fb[i];return true}}
  return false}

/* Atelier « Les verbes en pratique » : verbes et temps alignés sur le niveau étudié, au choix de la personne */
const AT_TENSES=[['pres','Présent'],['past','Passé'],['fut','Futur']];
const AT_GROUPS=[['faux','Faux débutant'],['inter','Intermédiaire'],['plus','Intermédiaire plus'],['avance','Avancé']];
const atGroup=e=>e.xlv||'faux';
const atSeen=id=>!!id&&(!!S.done[id]||!!(S.prog[id]&&S.prog[id].seen&&S.prog[id].seen.length)||!!(S.resume&&S.resume.ctx&&S.resume.ctx.ref===id)||(S.hist||[]).some(e=>e.ref===id)||isSkipped(id));
function atProg(){const mx=a=>a.reduce((m,l)=>atSeen(l.id)&&l.n>m?l.n:m,0);return{faux:mx(LESSONS),inter:mx(INTER),plus:mx(INTERP),avance:mx(INTERA)}}
/* ce qui est ouvert : le passé s’ouvre à la leçon 45 (Faux débutant), le futur au niveau Intermédiaire plus */
function atAvail(){
  const p=atProg(),all=!!S.set.atAll,hi=p.inter>0||p.plus>0||p.avance>0,D=dicoBuild();
  const tenses={pres:true,past:all||p.faux>=45||hi,fut:all||p.plus>0||p.avance>0};
  const unl=e=>{if(all)return true;
    if(e.xlv)return e.xlv==='inter'?(p.inter>=e.xn||p.plus>0||p.avance>0):e.xlv==='plus'?(p.plus>=e.xn||p.avance>0):p.avance>=e.xn;
    return p.faux>=e.n||hi};
  const ok=e=>(e.lesson||e.xlv)&&((e.pres&&e.pres.length===4)||e.c);
  const rank=e=>AT_GROUPS.findIndex(g=>g[0]===atGroup(e))*1000+(e.xn||e.n||0);
  let verbs=D.verbs.filter(e=>ok(e)&&unl(e)),preview=false;
  if(verbs.length<4){preview=true;verbs=D.verbs.filter(e=>e.lesson&&ok(e)).sort((a,b)=>a.n-b.n).slice(0,4)}
  verbs.sort((a,b)=>rank(a)-rank(b));
  return{tenses,verbs,preview}}
const atSel=U=>{const s=(S.set.atT||['pres','past','fut']).filter(k=>U.tenses[k]);return s.length?s:['pres']};
const atVk=U=>{const v=S.set.atV||'all';return v==='all'||U.verbs.some(e=>e.k===v)?v:'all'};
/* Ateliers : ce qui a été travaillé récemment passe après le reste. Mémoire propre au profil, sur cet appareil. */
const atVusCle=()=>'hebreu-atelier-vus'+PSUF;
const atVus=()=>{try{const v=JSON.parse(localStorage.getItem(atVusCle()));return v&&typeof v==='object'?v:{}}catch(e){return{}}};
/* jamais vus d'abord (au hasard), puis les plus anciens */
function atFrais(kind,list,cle){const v=atVus()[kind],l=Array.isArray(v)?v:[];return shuffle(list).sort((a,b)=>l.lastIndexOf(cle(a))-l.lastIndexOf(cle(b)))}
function atNote(kind,cles){const v=atVus(),k=[...new Set(cles)];v[kind]=(Array.isArray(v[kind])?v[kind]:[]).filter(x=>!k.includes(x)).concat(k).slice(-600);try{localStorage.setItem(atVusCle(),JSON.stringify(v))}catch(e){}}
function verbQs(){
  const U=atAvail(),ts=atSel(U),vk=atVk(U),list=vk==='all'?U.verbs:U.verbs.filter(e=>e.k===vk),pool=[];
  atFrais('verbes',list,e=>e.k).forEach(e=>{if(pool.length>=10)return;const name=e.fr.split(',')[0],base=[];
    const add=(tense,forms,pr,lab)=>{const uniq=[];const seen=new Set();forms.forEach((x,j)=>{if(!seen.has(x)){seen.add(x);uniq.push(j)}});
      const pf={'présent':'p','passé':'a','futur':'f'}[tense];
      forms.forEach((a,i)=>{if(cjNv(e.k,pf+i))return;const oth=uniq.filter(j=>forms[j]!==a);if(oth.length<3)return;
        const grid=tense==='présent'&&forms.length===4,ch=(grid?[0,1,2,3]:[...shuffle(oth).slice(0,3),i]).sort((x,y)=>x-y);
        base.push({t:'fill',f:{s:pr[i]+' ___',a,o:ch.filter(j=>j!==i).map(j=>forms[j]),fr:name+' · '+tense+' · '+lab[i]},fix:grid?'grid':'order',opts:ch.map(j=>({txt:forms[j],ok:j===i})),vk:e.k})})};
    if(ts.includes('pres')&&e.pres&&e.pres.length===4)add('présent',e.pres.map(x=>x[0]),['הוּא','הִיא','הֵם','הֵן'],['il','elle','ils','elles']);
    if(e.c){if(ts.includes('past'))add('passé',conjPast(e.c).map(x=>x[0]),PR_PAST.map(x=>x[0]),PR_PAST.map(x=>x[2]));
      if(ts.includes('fut'))add('futur',conjFut(e.c).map(x=>x[0]),PR_FUT.map(x=>x[0]),PR_FUT.map(x=>x[2]))}
    shuffle(base).slice(0,list.length>3?3:10).forEach(q=>pool.push(q))});
  const q=pool.slice(0,10);atNote('verbes',q.map(x=>x.vk));return shuffle(q)}
