/* Non-régression des données : aucun contenu supprimé, identifiants stables, 170 PDF présents, cache hors-ligne complet,
   contrôles orthographiques automatiques de l’hébreu. Usage : node tests/donnees.js [url]  (mettre à jour la référence : --ref) */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const URL=process.argv.find(a=>a.startsWith('http'))||'http://localhost:8123/index.html';const REF=path.join(__dirname,'ref_ids.txt');
const ROOT=path.join(__dirname,'..');let ko=0;const t=(nom,ok,det)=>{if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+nom+(det?' · '+det:''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>packAll());
const d=await p.evaluate(()=>({ids:allIds(),items:allIds().map(i=>ITEMS[i]),lessons:LESSONS.length+DEB.length+interAll().filter(l=>!l.soon).length,fiches:FICHES.length}));
await b.close();
if(process.argv.includes('--ref')){fs.writeFileSync(REF,d.ids.sort().join('\n'));console.log('référence écrite',d.ids.length);return}
const ref=fs.readFileSync(REF,'utf8').split('\n').filter(Boolean);const cur=new Set(d.ids);
const lost=ref.filter(i=>!cur.has(i));
t('aucune entrée supprimée ('+ref.length+' en référence, '+d.ids.length+' actuelles)',lost.length===0,lost.slice(0,5).join(', '));
t('171 leçons présentes',d.lessons===171,String(d.lessons));
t('aucune entrée vide',d.items.every(x=>x.he.trim()&&x.fr.trim()));
const pdfs=fs.readdirSync(path.join(ROOT,'pdf')).filter(f=>f.endsWith('.pdf'));t('170 PDF présents',pdfs.length===170,String(pdfs.length));
const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),sw=fs.readFileSync(path.join(ROOT,'sw.js'),'utf8');
const {FILES}=require('../packs.js');const scripts=[...html.matchAll(/src="([^"?]+)/g)].map(m=>m[1]).concat(Object.values(FILES).flat());const miss=scripts.filter(s=>!sw.includes("'"+s+"'"));
t('chaque script de la page est dans le cache hors-ligne',miss.length===0,miss.join(', '));
const core=[...sw.match(/const CORE=\[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]).filter(f=>f!=='./');
const V=/n:'(\d+)'/.exec(fs.readFileSync(path.join(ROOT,'version.js'),'utf8'))[1],vs=[...html.matchAll(/\?v=(\d+)/g)].map(m=>m[1]).concat(/const V='(\d+)'/.exec(sw)[1]);t('même numéro de version partout ('+V+')',vs.every(v=>v===V),vs.join());
t('en-têtes des leçons à jour',require('child_process').spawnSync('node',[path.join(ROOT,'outils/meta.js'),'--check']).status===0);
const absent=core.filter(f=>!fs.existsSync(path.join(ROOT,f)));t('chaque fichier du cache existe',absent.length===0,absent.join(', '));
t('aucune erreur JavaScript au chargement',errs.length===0,errs.join(' | '));
/* orthographe : lettre finale au milieu d’un mot, dagesh dans une gutturale, deux voyelles sur une lettre */
const FIN=/[ךםןףץ][\u0591-\u05c7]*[\u05d0-\u05ea]/,GUT=/[אחע][\u05b0-\u05bb\u05c1\u05c2]*\u05bc|ה[\u05b0-\u05bb]*\u05bc(?=[\u05b0-\u05bb]*[\u05d0-\u05ea])/,TWO=/[\u05b0-\u05bb\u05c7][\u05bc\u05c1\u05c2\u05bd]*[\u05b0-\u05bb\u05c7]/;
const words=x=>x.he.normalize('NFC').split(/[\s\u05be\/,;:.!?()«»"]+/).filter(Boolean);
const fin=[],gut=[],two=[];d.items.forEach(x=>words(x).forEach(w=>{if(FIN.test(w))fin.push(x.id+' '+w);if(GUT.test(w))gut.push(x.id+' '+w);if(TWO.test(w)&&!/\u05b0\u05b0/.test(w))two.push(x.id+' '+w)}));
t('aucune lettre finale au milieu d’un mot',fin.length===0,fin.slice(0,5).join(', '));
t('aucun dagesh dans א ח ע (ni dans ה hors mappiq final)',gut.length===0,gut.slice(0,5).join(', '));
t('jamais deux voyelles sur une même lettre',two.length===0,two.slice(0,5).join(', '));
console.log(ko?ko+' échec(s)':'tous les tests passent');process.exit(ko?1:0)})()
