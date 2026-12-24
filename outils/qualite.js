/* Contrôle linguistique STRUCTUREL de tout le contenu chargé (fiches, leçons, exercices écrits).
   Usage : node outils/qualite.js [url]        échoue si une anomalie NOUVELLE apparaît (par rapport à tests/ref_anomalies.json)
           node outils/qualite.js --rapport    écrit aussi RAPPORT_LINGUISTIQUE.md
           node outils/qualite.js --ref        accepte l’état actuel comme connu (à ne faire qu’après examen)
   Il ne juge ni le sens ni l’usage : un contrôle réussi n’est PAS une validation par un spécialiste de l’hébreu. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..'),REF=path.join(R,'tests/ref_anomalies.json'),args=process.argv.slice(2),URL=args.find(a=>a.startsWith('http'))||'http://localhost:8123/index.html';
(async()=>{const b=await chromium.launch(),c=await b.newContext({serviceWorkers:'block'}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto(URL);await p.waitForTimeout(500);
const D=await p.evaluate(async()=>{await packAll();
  const C={},add=(k,x)=>(C[k]=C[k]||new Set()).add(x),HEB=/[א-ת]/,leçons=[...new Map([...LESSONS,...interAll()].map(l=>[l.id,l])).values()];
  const items=Object.values(ITEMS),textes=[];
  /* toutes les chaînes affichables, avec leur origine */
  const marche=(v,ou)=>{if(typeof v==='string')textes.push([ou,v]);else if(Array.isArray(v))v.forEach(x=>marche(x,ou));else if(v&&typeof v==='object')Object.values(v).forEach(x=>marche(x,ou))};
  items.forEach(x=>marche([x.he,x.fr,x.tr],x.id));leçons.forEach(L=>Object.entries(L).forEach(([k,v])=>{if(k!=='itemIds'&&k!=='id')marche(v,L.id+'.'+k)}));
  /* fiches */
  items.forEach(x=>{if(!String(x.fr||'').trim()||!HEB.test(x.he||''))add('fiche_incomplete',x.id)});
  const vus=new Set();[...leçons.map(l=>l.id),...FICHES.map(f=>f.id)].forEach(i=>{if(vus.has(i))add('identifiant_duplique',i);vus.add(i)});
  leçons.forEach(L=>(L.itemIds||[]).forEach(i=>{if(!ITEMS[i])add('reference_inexistante',L.id+' → '+i)}));
  FICHES.forEach(F=>(F.itemIds||[]).forEach(i=>{if(!ITEMS[i])add('reference_inexistante',F.id+' → '+i)}));
  /* encodage et structure de l'écriture */
  const FINALES='ךםןףץ',NORMALES='כמנפצ';
  textes.forEach(([ou,s])=>{const court=ou+' « '+s.slice(0,60)+' »';
    if(/\ufffd|Ã[©¨ª ]|â€/.test(s))add('encodage_abime',court);
    if(/[\u200b\u200c\u2028\u202a-\u202e\ufeff\ufb1d-\ufb4f]/.test(s))add('caractere_invisible',court);
    if(!HEB.test(s))return;
    if(/[עח][\u05b0-\u05bb\u05c1\u05c2]*\u05bc/.test(s))add('dagesh_impossible',court);
    if(/[A-Za-z0-9][\u05b0-\u05bc\u05c7]/.test(s))add('voyelle_sans_lettre',court);
    if(/[\u05b0-\u05bb\u05c7]\u05bc?[\u05b0-\u05bb\u05c7]/.test(s)&&!/ל[\u05bc]?\u05b4?[\u05b7\u05b8]\u05b4/.test(s))add('deux_voyelles_sur_une_lettre',court);
    if(/[^ש\u05b0-\u05c7][\u05b0-\u05bc]*[\u05c1\u05c2]/.test(s))add('point_shin_hors_shin',court);
    for(const m of s.match(/[א-ת\u0591-\u05bd\u05bf\u05c1\u05c2\u05c7'’׳"״]+/g)||[]){const w=m.replace(/[\u0591-\u05c7]/g,'');
      if(w.length<2||/['’׳"״]/.test(w))continue;
      if(NORMALES.includes(w.slice(-1))&&!(w.slice(-1)==='פ'&&/פ[\u05b0-\u05bb]*\u05bc[\u05b0-\u05bb]*$/.test(m)))add('lettre_finale_manquante',ou+' '+m);
      if([...w.slice(0,-1)].some(l=>FINALES.includes(l)))add('lettre_finale_en_milieu_de_mot',ou+' '+m)}});
  /* exercices écrits à l'avance */
  let nf=0,nq=0;const nv=new Set(items.filter(x=>x.nv).map(x=>x.he.normalize('NFC'))),sur=new Set(items.filter(x=>!x.nv).map(x=>x.he.normalize('NFC')));
  leçons.forEach(L=>{(L.fills||[]).forEach((f,i)=>{nf++;const id=L.id+'.fills.'+i,o=(f.o||[]).map(x=>String(x).normalize('NFC')),a0=String(f.a||'').normalize('NFC'),q=mkFill(f),a=normT(f.a||'');
      if(!a||!String(f.s||'').includes('___'))add('exercice_invalide',id+' '+f.s);
      if(new Set(o).size!==o.length||o.includes(a0)||q.opts.length<2||q.opts.filter(x=>x.ok).length!==1)add('exercice_ambigu',id+' '+f.s+' → '+f.a+' / '+(f.o||[]).join(', '));
      if(nv.has(String(f.a).normalize('NFC'))&&!sur.has(String(f.a).normalize('NFC')))add('entree_non_verifiee_notee',id+' '+f.a)});
    (L.trad||[]).forEach((x,i)=>{nq++;if(!Array.isArray(x)||x.length<2||x.filter(s=>HEB.test(s)).length<1||x.some(s=>!String(s).trim()))add('exercice_invalide',L.id+'.trad.'+i)});
    ['words','phrases'].forEach(k=>(L[k]||[]).forEach((w,i)=>{if(!HEB.test(w[0]||'')||!w.slice(1).some(t=>/[A-Za-zÀ-ÿ0-9]/.test(t||'')))add('fiche_incomplete',L.id+'.'+k+'.'+i)}))});
  /* contradictions à examiner : même hébreu vocalisé, traductions sans aucun mot commun (souvent de vrais homographes) */
  const par={};items.filter(x=>x.kind==='word'&&!x.nv&&/[\u05b0-\u05bb]/.test(x.he)).forEach(x=>(par[x.he.normalize('NFC')]=par[x.he.normalize('NFC')]||[]).push(x.fr));
  Object.entries(par).forEach(([he,L])=>{const mots=L.map(f=>new Set(normTxt(f).split(' ').filter(m=>m.length>2)));
    if(mots.length>1&&mots.every(m=>m.size)&&mots.some((a,i)=>mots.some((b,j)=>j>i&&![...a].some(m=>[...b].some(n=>n.startsWith(m.slice(0,4))||m.startsWith(n.slice(0,4)))))))add('traductions_divergentes',he+' = '+[...new Set(L)].sort().join(' | '))});
  return{n:{entrees:items.length,non_confirmees:items.filter(x=>x.nv).length,lecons:leçons.length,fiches:FICHES.length,chaines:textes.length,phrases_a_trous:nf,traductions:nq},C:Object.fromEntries(Object.entries(C).map(([k,v])=>[k,[...v].sort()]))}});
await b.close();
if(err.length){console.log('ÉCHEC erreurs JavaScript',err.slice(0,3));process.exit(1)}
const NOMS={fiche_incomplete:'Fiches incomplètes',identifiant_duplique:'Identifiants dupliqués',reference_inexistante:'Références vers une fiche inexistante',encodage_abime:'Caractères mal encodés',caractere_invisible:'Caractères invisibles ou de présentation',dagesh_impossible:'Dagesh sur ע ou ח',voyelle_sans_lettre:'Voyelle sans lettre porteuse',deux_voyelles_sur_une_lettre:'Deux voyelles sur une même lettre',point_shin_hors_shin:'Point shin/sin sur une autre lettre',lettre_finale_manquante:'Forme finale manquante en fin de mot',lettre_finale_en_milieu_de_mot:'Forme finale au milieu d’un mot',exercice_invalide:'Exercices sans réponse valide',exercice_ambigu:'Phrases à trous ambiguës (options en double, réponse répétée, ou aucun autre choix)',entree_non_verifiee_notee:'Entrée non confirmée utilisée comme réponse notée',traductions_divergentes:'Traductions divergentes pour le même hébreu (homographes probables)'};
if(args.includes('--ref'))fs.writeFileSync(REF,JSON.stringify(D.C,null,0)+'\n');
const connu=fs.existsSync(REF)?JSON.parse(fs.readFileSync(REF,'utf8')):{};let nouv=0;
for(const k of Object.keys(NOMS)){const l=D.C[k]||[],K=new Set(connu[k]||[]),n=l.filter(x=>!K.has(x));nouv+=n.length;console.log((n.length?'ÉCHEC ':'ok   ')+NOMS[k]+' : '+l.length+(n.length?' dont '+n.length+' nouvelles → '+n.slice(0,5).join(' ; '):''))}
console.log(JSON.stringify(D.n));
if(args.includes('--rapport')){const md=['# Rapport de qualité linguistique (contrôle structurel)','',`Généré par \`node outils/qualite.js --rapport\`. **Ce n'est pas une validation humaine** : il ne juge ni le sens ni l'usage.`,'','## Ce qui a été contrôlé','','| Élément | Nombre |','|---|---|',...Object.entries(D.n).map(([k,v])=>`| ${k.replace(/_/g,' ')} | ${v} |`),'','## Résultat par contrôle','','| Contrôle | Anomalies à examiner |','|---|---|',...Object.keys(NOMS).map(k=>`| ${NOMS[k]} | ${(D.C[k]||[]).length} |`),'',...Object.keys(NOMS).filter(k=>D.C[k]).flatMap(k=>['## '+NOMS[k]+' ('+D.C[k].length+')','',...D.C[k].slice(0,150).map(x=>'- '+x.replace(/[<>|]/g,' ')),D.C[k].length>150?`- … ${D.C[k].length-150} de plus (liste complète : tests/ref_anomalies.json)`:'',''])];
  fs.writeFileSync(path.join(R,'RAPPORT_LINGUISTIQUE.md'),md.join('\n'))}
console.log(nouv?nouv+' anomalie(s) nouvelle(s)':'aucune anomalie nouvelle');process.exit(nouv?1:0)})();
