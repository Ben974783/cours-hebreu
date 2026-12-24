/* Fabrique la page de recette du coach : un seul fichier HTML, à ouvrir soi-même, avec sa propre clé de test.
   La consigne, la mise en forme et le tri des corrections sont ceux de l'application (extraits en l'exécutant).
   La clé reste en mémoire de la page : ni enregistrée, ni écrite dans le fichier de résultats.
   Usage : node outils/recette.js sortie.html [url] */
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const OUT=process.argv[2]||'recette_coach_v91.html',URL=process.argv[3]||'http://localhost:8123/index.html';
(async()=>{const b=await chromium.launch(),c=await b.newContext({serviceWorkers:'block'}),p=await c.newPage();await p.goto(URL);await p.waitForTimeout(500);
const A=await p.evaluate(async()=>{await packLoad(['fiches','voix']);S.set.parG='m';S.set.profV='f';
  const src=(n,v)=>typeof v==='function'?(String(v).startsWith('function')?String(v):`const ${n}=${v};`):`const ${n}=${v instanceof RegExp?v:JSON.stringify(v)};`;
  return{version:APP_V.n,fiab:PF_FIAB_V,sys:pfPrompt({l:'libre',s:'d-proches',q:1,lines:[]},true)+PW_FMT(),
    code:[src('pfPlain',pfPlain),src('pfTxt',pfTxt),src('pfNet',pfNet),src('pfS',pfS),src('PF_TYP',PF_TYP),src('pfCorr',pfCorr),src('PF_NOMS',PF_NOMS),src('PF_NB',PF_NB),src('pfNombres',pfNombres),src('pfControle',pfControle),src('pfForme',pfForme)].join('\n')}});
await b.close();
const corpus=JSON.parse(fs.readFileSync(path.join(__dirname,'..','tests','corpus_prof.json'),'utf8'));
const J=x=>JSON.stringify(x).replace(/</g,'\\u003c');
const page=fs.readFileSync(path.join(__dirname,'recette_modele.html'),'utf8')
  .replace('/*CODE*/',()=>A.code).replace('/*DONNEES*/',()=>`const VERSION=${J(A.version+' · consignes '+A.fiab)},SYS=${J(A.sys)},CORPUS=${J(corpus)};`);
fs.writeFileSync(OUT,page);console.log(OUT,corpus.length,'cas',Math.round(page.length/1024),'Ko')})();
