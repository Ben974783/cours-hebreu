/* Vocabulaire : « Vie quotidienne ». Les fiches existantes sont regroupées par situation (aucune entrée n'est dupliquée ni recréée :
   le suivi des mots reste attaché aux mêmes identifiants). Les situations spécifiques arrivent en fin de liste. */
const VIE=[
 {id:'saluer',t:'Saluer et se présenter',u:'Bonjour, se présenter, parler de soi',f:['souhaits','pguisha','vocaconversation','physique','defauts']},
 {id:'comprendre',t:'Comprendre et se faire comprendre',u:'Questions, mots de liaison, difficultés de langage',f:['basic','cheelote','shote','milote2','vocadifficile','vocalangues','vocadelarue','2lettres','vocacomment','abecedaire','formecursive']},
 {id:'nombres',t:'Nombres, heure et prix',u:'Compter, dire l’heure, les jours et les saisons',f:['misparim','zmanime','vocayamim','saisons','meteo']},
 {id:'deplacer',t:'Se repérer et se déplacer',u:'Aéroport, route, lieux de la ville, taxi, voiture',f:['kitsurvie','aeroport','arrivee','mekomote','vocaroute','vocanessia','vocatayaroute','jerusalem','vocaauto','vocateounote']},
 {id:'courses',t:'Courses et paiement',u:'Fruits et légumes, vêtements, fournitures',f:['vocalegumes','perote','legumesfh','vocavetements','fourniture']},
 {id:'cafe',t:'Au café et au restaurant',u:'Commander, cuisine, boulangerie et pâtisserie',f:['vocafe','kit4','vocagateaux','vocapatisserie']},
 {id:'maison',t:'Famille, maison et routine',u:'Famille, maison, appareils, téléphone, ordinateur',f:['famille','maison','vocahashmal','vocamour','vocaportable','vocatelephone','vocainternet','vocapc','takala','tseva']},
 {id:'sante',t:'Santé et besoins immédiats',u:'Corps, médecin, maladies, urgences, hygiène',f:['vocacorps','vocarofe','vocamaladies','mada','sakana','vocahygiene']},
 {id:'travail',t:'Travail et argent',u:'Banque, métiers, bureau, emploi, assurance',f:['banque','habank','vocabank','vocabureau','metiers','vocaemploi','vocataasouka','vocaffaires','kalkala','vocakessef1','vocakessef2','bitouah']},
 {id:'fetes',t:'Fêtes et traditions',u:'Shabbat, fêtes juives, hébreu biblique',f:['vocashabat','fetes','vocarhsn','vocakpr','vocahanouka','vocapessah','vocapourim','vocashavouote','voca15shvat','vocabiblique']},
 {id:'loisirs',t:'Loisirs, nature et culture',u:'Animaux, plantes, sport, cinéma, musique, journal',f:['vocahofesh','vocabilouye','vocabidour','vocacine','vocagenerik','vocatarboute','vocainstruments','vocaphoto','vocahoroscope','vocartes','itone','vocaguil','animaux','vocaoiseaux','vocadaguime','vocafleurs','vocajardin','vocacris','vocateva','vocageo','vocabasket','vocabasketball','vocafoot','vocamatch','vocaequitation','vocatourdefrance']},
 {id:'specifique',t:'Situations spécifiques',u:'Poste, passeports, administration, justice, armée et domaines spécialisés',f:['poste','alya','vocaezrahoute','memshala','vocaformulaire','vocapolice','tribunal','vocajustice','vocajuridique','vocaimmo','vocaelections','vocaelections2','armee','vocagrades','vocavions','vocanord','vocaretrait','astronomie','maths','vocaoptique','vocatorote','vocavin']}
];
function vieGroups(){
  const by=new Map(FICHES.map(f=>[f.id,f]));const used=new Set();
  const g=VIE.map(x=>({id:x.id,t:x.t,u:x.u,list:x.f.map(i=>by.get(i)).filter(Boolean)}));
  g.forEach(x=>x.list.forEach(f=>used.add(f.id)));
  const rest=FICHES.filter(f=>!used.has(f.id));
  if(rest.length)g[g.length-1].list.push(...rest);
  return g}
function vieUsage(f){const n=f.itemIds?f.itemIds.length:f.sections.reduce((a,s)=>a+s.items.length,0);
  const s=f.sections.slice(0,2).map(x=>x.t).filter(Boolean).join(' · ');
  return n+' expressions'+(s?' · '+s:'')}
