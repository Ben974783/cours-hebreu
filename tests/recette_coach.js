/* Page de recette ouverte depuis un fichier, Gemini SIMULÉ, clé fictive. Vérifie le classement et l'absence de la clé dans l'export. */
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process'),{chromium}=require('playwright');
const URL=process.argv[2]||'http://localhost:8123/index.html',F=path.join(os.tmpdir(),'recette_test.html'),CLE='AIza-CLE-DE-TEST-1234567890';
let ko=0;const t=(n,ok,d)=>{if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(!ok&&d!==undefined?' · '+JSON.stringify(d).slice(0,600):''))};
(async()=>{execFileSync('node',[path.join(__dirname,'..','outils','recette.js'),F,URL]);
const b=await chromium.launch(),c=await b.newContext({acceptDownloads:true}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));let n=0,h=null;
await p.route('https://generativelanguage.googleapis.com/**',r=>{n++;h=r.request().headers();const e=JSON.parse(r.request().postData()).contents[0].parts[0].text;
  const co=e.includes('שני אחות')?[{type:'nombre',faux:'shnei akhot',juste:'shtei akhayot',juste_he:'שְׁתֵּי אֲחָיוֹת',phrase_he:'יֵשׁ לִי שְׁתֵּי אֲחָיוֹת',certitude:'sure'}]:[];
  return r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify({prof:[{he:'כֵּן',fr:'oui'}],corrections:co})}]}}],usageMetadata:{totalTokenCount:10}})})});
await p.goto('file://'+F);await p.fill('#k',CLE);await p.selectOption('#n','28');await p.fill('#d','1');await p.click('#go');await p.waitForFunction(()=>/^Terminé|^Arrêt/.test(document.getElementById('st').textContent),null,{timeout:200000});
const x=await p.textContent('#res');t('toutes les requêtes passées, clé envoyée en en-tête seulement',n>=40&&h['x-goog-api-key']===CLE,n);t('classement : exactes, manquées et « aucune correction »',/correction exacte/.test(x)&&/erreur manquée/.test(x)&&/juste : aucune correction/.test(x),x.slice(0,300));t('répétitions affichées',/Répétitions/.test(x)&&/correction exacte · correction exacte/.test(x));
const [d]=await Promise.all([p.waitForEvent('download'),p.click('#dl')]);const s=fs.readFileSync(await d.path(),'utf8');t('export sans la clé',!s.includes(CLE)&&JSON.parse(s).resultats.length===n);
t('rien d’enregistré dans le navigateur',await p.evaluate(()=>{try{return!localStorage.length&&!sessionStorage.length}catch(e){return true}}));t('aucune erreur JavaScript',!er.length,er);
await b.close();fs.unlinkSync(F);process.exit(ko?1:0)})();
