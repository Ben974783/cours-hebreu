/* Vocabulaire : thèmes simples et ludiques.
   Les 126 fiches d'origine sont regroupées en thèmes ; un mot qui apparaît dans plusieurs fiches n'est gardé qu'une fois
   (même hébreu + même sens). Le suivi des mots reste attaché aux identifiants d'origine.
   Chargé avant app.js : aucune référence à app.js au chargement, seulement à l'exécution. */
const THEMES=[
 {id:'saluer',e:'👋',t:'Salutations et politesse',u:'Dire bonjour, se présenter, converser',f:['souhaits','pguisha','vocaconversation','basic']},
 {id:'questions',e:'❓',t:'Questions et petits mots',u:'Qui, où, quand, mots de liaison, argot',f:['cheelote','shote','milote2','vocacomment','vocadifficile','2lettres','vocadelarue']},
 {id:'famille',e:'👨‍👩‍👧',t:'Famille et personnes',u:'Famille, amour, âges, qualités, description',f:['famille','vocamour','vocaguil','defauts','physique']},
 {id:'nombres',e:'🔢',t:'Nombres et calcul',u:'Compter, mathématiques',f:['misparim','maths']},
 {id:'couleurs',e:'🎨',t:'Couleurs',u:'Les couleurs',f:['tseva']},
 {id:'temps',e:'⏰',t:'Temps et météo',u:'Heures, jours, saisons, météo, zodiaque',f:['zmanime','vocayamim','saisons','meteo','vocahoroscope']},
 {id:'maison',e:'🏠',t:'La maison',u:'Pièces, appareils, immobilier',f:['maison','vocahashmal','vocaimmo']},
 {id:'nourriture',e:'🍽️',t:'Nourriture et boissons',u:'Fruits, légumes, café, restaurant, pâtisserie, vin',f:['vocalegumes','perote','legumesfh','vocagateaux','vocapatisserie','vocafe','kit4','vocavin']},
 {id:'vetements',e:'👕',t:'Vêtements et accessoires',u:'Vêtements, lunettes et optique',f:['vocavetements','vocaoptique']},
 {id:'corps',e:'🩺',t:'Corps et santé',u:'Corps, médecin, maladies, hygiène, urgences',f:['vocacorps','vocarofe','vocamaladies','vocahygiene','mada','sakana']},
 {id:'animaux',e:'🐾',t:'Animaux',u:'Animaux, oiseaux, poissons, cris',f:['animaux','vocadaguime','vocaoiseaux','vocacris']},
 {id:'nature',e:'🌿',t:'Nature et jardin',u:'Fleurs, jardin, paysages, astronomie, géographie',f:['vocafleurs','vocajardin','vocateva','astronomie','vocageo']},
 {id:'vehicules',e:'🚗',t:'Véhicules et route',u:'Voiture, route, accidents, assurance',f:['vocaauto','vocaroute','vocateounote','bitouah']},
 {id:'ville',e:'🏙️',t:'Ville et lieux',u:'Lieux de la ville, poste, Jérusalem, tourisme',f:['mekomote','poste','jerusalem','vocatayaroute']},
 {id:'voyage',e:'✈️',t:'Voyage et aéroport',u:'Aéroport, voyage, hôtel, kit de survie',f:['aeroport','arrivee','vocanessia','kitsurvie','vocaformulaire']},
 {id:'plage',e:'🏖️',t:'Vacances et plage',u:'Vacances et loisirs d’été',f:['vocahofesh']},
 {id:'ecole',e:'🎒',t:'École et langues',u:'Fournitures, alphabet, langues',f:['fourniture','abecedaire','formecursive','vocalangues']},
 {id:'synagogue',e:'🕍',t:'Synagogue et Shabbat',u:'Shabbat et vie de la communauté',f:['vocashabat']},
 {id:'fetes',e:'🕎',t:'Fêtes juives',u:'Roch Hachana, Kippour, H’anouka, Pessah’, Pourim…',f:['fetes','vocarhsn','vocakpr','vocahanouka','vocapessah','vocapourim','vocashavouote','voca15shvat']},
 {id:'biblique',e:'📜',t:'Hébreu biblique',u:'Vocabulaire de la Bible et des théories',f:['vocabiblique','vocatorote']},
 {id:'travail',e:'💼',t:'Travail et métiers',u:'Métiers, emploi, bureau, recherche d’emploi',f:['metiers','vocaemploi','vocataasouka','vocabureau']},
 {id:'erp',e:'📦',t:'Mon travail : ERP, commandes, e-commerce',u:'Commandes, livraison, factures, impayés, login, souscription',f:['pro-commandes','pro-facturation','pro-ecommerce','pro-souscription','pro-systeme','pro-exn','pro-marketing']},
 {id:'entreprise',e:'🏢',t:'Entreprise et affaires',u:'Affaires, économie',f:['vocaffaires','kalkala']},
 {id:'argent',e:'🏦',t:'Banque et finance',u:'Banque, comptabilité, finance',f:['banque','habank','vocabank','vocakessef1','vocakessef2']},
 {id:'informatique',e:'💻',t:'Informatique et téléphone',u:'Ordinateur, internet, téléphone, pannes',f:['vocapc','vocainternet','takala','vocaportable','vocatelephone']},
 {id:'sport',e:'⚽',t:'Sport et jeux',u:'Football, basket, équitation, cartes…',f:['vocabasket','vocabasketball','vocafoot','vocatourdefrance','vocaequitation','vocamatch','vocartes']},
 {id:'loisirs',e:'🎬',t:'Loisirs et culture',u:'Cinéma, musique, journal, photo, divertissement',f:['vocabilouye','vocabidour','vocacine','vocagenerik','vocatarboute','vocainstruments','itone','vocaphoto']},
 {id:'admin',e:'🏛️',t:'Administration et citoyenneté',u:'Alya, citoyenneté, gouvernement, élections',f:['alya','vocaezrahoute','memshala','vocaelections','vocaelections2']},
 {id:'droit',e:'⚖️',t:'Police et justice',u:'Police, tribunal, droit',f:['vocapolice','tribunal','vocajuridique','vocajustice']},
 {id:'armee',e:'🪖',t:'Armée',u:'Armée, grades, aviation, guerre',f:['armee','vocagrades','vocavions','vocanord','vocaretrait']}];

let THEME_CACHE=null;
/* construit les thèmes : retire les doublons (même hébreu sans voyelles + même sens), conserve l'ordre des fiches et des sections */
function themesBuild(){
  if(THEME_CACHE)return THEME_CACHE;
  const by=new Map(FICHES.map(f=>[f.id,f]));const seen=new Set();const dups=new Set();const placed=new Set();
  const list=THEMES.map(x=>Object.assign({},x));
  const used=new Set();list.forEach(x=>x.f.forEach(i=>used.add(i)));
  const rest=FICHES.filter(f=>!used.has(f.id)).map(f=>f.id);
  if(rest.length)list.push({id:'divers',e:'🧩',t:'Divers',u:'Autres listes de mots',f:rest});
  let total=0;
  list.forEach(T=>{T.blocks=[];T.ids=[];
    T.f.forEach(fid=>{const F=by.get(fid);if(!F)return;placed.add(fid);
      const secs=[];
      F.sections.forEach((s,si)=>{const ids=[];
        s.items.forEach((it,i)=>{total++;const id=F.id+'-'+si+'-'+i;const k=strip(it.he).replace(/\s+/g,' ').trim()+'|'+nrm(it.fr);
          if(seen.has(k)){dups.add(id);return}seen.add(k);ids.push(id);T.ids.push(id)});
        if(ids.length)secs.push({t:s.t,ids})});
      if(secs.length)T.blocks.push({fid:F.id,title:F.title,secs,n:secs.reduce((a,x)=>a+x.ids.length,0)})})});
  THEME_CACHE={list:list.filter(x=>x.ids.length),dups,total,kept:total-dups.size};
  return THEME_CACHE}
const themeById=id=>themesBuild().list.find(t=>t.id===id);
const themeKnown=T=>T.ids.filter(i=>S.items[i]).length;
function themeStars(T){const f=themeKnown(T)/Math.max(1,T.ids.length);return f>=0.8?3:f>=0.5?2:f>=0.15?1:0}
const starsHtml=n=>`<span class="stars" role="img" aria-label="${n} étoile${n>1?'s':''} sur 3">${'★'.repeat(n)}${'☆'.repeat(3-n)}</span>`;

/* accueil : grille de thèmes */
function themesHome(){
  const B=themesBuild();
  let h=`<div class="tgames"><button class="btn" data-act="tsurprise">🎲 Surprends-moi</button><span class="muted small">${B.kept.toLocaleString('fr-FR')} mots, sans doublon, en ${B.list.length} thèmes</span></div><div class="tgrid">`;
  B.list.forEach(T=>{const k=themeKnown(T),n=T.ids.length,st=themeStars(T);
    h+=`<a class="tile" href="#/vocab/t/${T.id}" style="--p:${Math.round(100*k/n)}%"><span class="te" aria-hidden="true">${T.e}</span><b>${esc(T.t)}</b><span class="muted small">${n} mots</span><span class="tbar" aria-hidden="true"><i></i></span><span class="tfoot">${starsHtml(st)}<span class="muted small">${k}/${n}</span></span></a>`});
  return h+`</div>`}

/* page d'un thème */
function rTheme(id){
  const T=themeById(id);if(!T)return`<div class="top"><a class="back" href="#/vocab">‹ Vocabulaire</a><h1>Thème introuvable</h1></div>`;
  const k=themeKnown(T),n=T.ids.length;
  let h=`<div class="top"><a class="back" href="#/vocab">‹ Vocabulaire</a><h1><span aria-hidden="true">${T.e}</span> ${esc(T.t)}</h1></div><div class="stack">
  <section class="card stack thero"><div class="trow"><span class="te big" aria-hidden="true">${T.e}</span><div class="grow"><b>${n} mots</b> · ${k} déjà vus<div class="tbar" style="--p:${Math.round(100*k/n)}%"><i></i></div></div>${starsHtml(themeStars(T))}</div>
  <p class="muted small">Joue pour apprendre : chaque réponse t’aide à retenir le mot.</p>
  <div class="opts two"><button class="btn" data-tmode="qcm" data-id="${id}">⚡ Défi rapide</button><button class="btn" data-tmode="cards" data-id="${id}">🃏 Cartes</button><button class="btn" data-tmode="pairs" data-id="${id}">🔗 Paires</button><button class="btn" data-tmode="listen" data-id="${id}">🎧 Écoute</button></div></section>
  <section class="stack"><h2>Tous les mots</h2>`;
  T.blocks.forEach((b,bi)=>{h+=`<details class="card tblock" data-tb="${id}:${bi}" ${T.blocks.length===1?'open':''}><summary><b>${esc(b.title)}</b><span class="muted small"> · ${b.n} mots</span></summary><div class="tbody"></div></details>`});
  return h+`</section></div>`}
function tRow(id){const it=ITEMS[id];const st=itemState(id);
  return`<div class="wrow"><div class="grow"><b>${esc(it.fr)}</b><br>${trHtml(it.tr)}</div>${heHtml(it.he)}<span class="pill st-${st}">${STATE_LBL[st]}</span>${spk(it.he)}</div>`}
function themeFill(d){if(d.dataset.done)return;const [tid,bi]=d.dataset.tb.split(':');const T=themeById(tid);if(!T)return;const b=T.blocks[+bi];
  d.querySelector('.tbody').innerHTML=b.secs.map(s=>(b.secs.length>1&&s.t?`<h3 class="tsec">${esc(s.t)}</h3>`:'')+s.ids.map(tRow).join('')).join('');d.dataset.done='1'}
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.matches&&d.matches('details[data-tb]')&&d.open)themeFill(d)},true);

/* jeux */
function tMode(m,id){
  const T=id==='all'?{id:'all',t:'Surprise',ids:themesBuild().list[Math.floor(Math.random()*themesBuild().list.length)].ids}:themeById(id);
  const ids=T.ids;const nm={qcm:'Défi rapide',listen:'Écoute',pairs:'Paires',cards:'Cartes'}[m];
  const ctx={kind:'theme',ref:T.id,label:T.e?T.e+' '+T.t+' · '+nm:T.t+' · '+nm};
  if(m==='qcm'||m==='listen'){const qs=shuffle(ids).slice(0,12).map(i=>{const q=mkQ(ITEMS[i]);if(m==='listen'&&q.t!=='order'&&q.t!=='match')q.t='listen';else if(m==='qcm'&&q.t==='listen')q.t='he2fr';return q});startQuiz(qs,ctx);return}
  if(m==='pairs'){const w=shuffle(ids.filter(i=>ITEMS[i].kind==='word'&&ITEMS[i].he.split(' ').length<3)).map(i=>ITEMS[i]);const g=[];for(let k=0;k+4<=w.length&&g.length<4;k+=5)g.push(mkMatch(w.slice(k,k+5)));startQuiz(g.length?g:[mkMatch(shuffle(ids).slice(0,5).map(i=>ITEMS[i]))],ctx);return}
  if(m==='cards')cards(shuffle(ids).slice(0,20),0,0,{id:T.id,title:T.t,back:'#/vocab/t/'+T.id})}
