/* V87, chantier 1 : non-régression des corrections linguistiques et des règles d'exclusion.
   Ne remplace pas une relecture par un spécialiste : ce test vérifie que ce qui a été corrigé le reste. Usage : node tests/linguistique.js [url] */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const URL=process.argv[2]||'http://localhost:8123/index.html',R=path.join(__dirname,'..');
let ko=0;const t=(n,ok,d)=>{if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(!ok&&d!==undefined?' · '+JSON.stringify(d).slice(0,400):''))};
(async()=>{const b=await chromium.launch(),p=await b.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(400);await p.evaluate(()=>packAll());
const I=await p.evaluate(()=>Object.fromEntries(Object.keys(ITEMS).map(i=>[i,{he:ITEMS[i].he.normalize('NFC'),fr:ITEMS[i].fr,nv:ITEMS[i].nv||0,kind:ITEMS[i].kind}])));
const L=Object.entries(I),N=s=>s.normalize('NFC'),nu=s=>N(s).replace(/[֑-ׇ]/g,'');
const est=(id,he,fr)=>t(`${id} : ${he} = ${fr}`,I[id]&&I[id].he.includes(N(he))&&new RegExp(fr,'i').test(I[id].fr),I[id]);
est('vocacorps-0-11','גֻּלְגֹּלֶת','^crâne');est('vocacorps-0-52','שַׁלְפּוּחִית הַשֶּׁתֶן','vessie');est('l4-w3','יָפֶה','beau');est('l4-w4','יָפָה','belle');est('kitsurvie-11-17','יָפֶה','beau');
t('כָּבַשׁ : jamais « a conquit »',!L.some(([,x])=>/a conquit/.test(x.fr)));
t('crâne et squelette ne sont pas confondus',!L.some(([,x])=>/גולגולת|גלגלת/.test(nu(x.he))&&/squelette/i.test(x.fr))&&!L.some(([,x])=>/^ה?שלד$/.test(nu(x.he))&&/crâne/i.test(x.fr)));
t('vessie et vésicule biliaire ne sont pas confondues',!L.some(([,x])=>/שלפוחית השתן/.test(nu(x.he))&&/biliaire/i.test(x.fr)));
t('fichier et dossier informatiques',I['vocapc-0-29']&&L.some(([,x])=>/^קובץ$|^קבץ$/.test(nu(x.he))&&/fichier/i.test(x.fr))&&!L.some(([,x])=>/^תקי?יה$/.test(nu(x.he))&&/fichier/i.test(x.fr)),I['vocapc-0-29']);
t('וֶרֶד = la fleur, וָרֹד = la couleur',!L.some(([,x])=>N(x.he)===N('וֶרֶד')&&/couleur/i.test(x.fr))&&!L.some(([,x])=>/^וָרֹ?ו?ֹ?ד/.test(N(x.he))&&/fleur/i.test(x.fr)));
t('יָפֶה jamais « belle », יָפָה jamais « beau » seul',!L.some(([,x])=>N(x.he)===N('יָפֶה')&&/^belle/i.test(x.fr))&&!L.some(([,x])=>N(x.he)===N('יָפָה')&&/^beau\b/i.test(x.fr)));
/* corrections antérieures à préserver */
const src=['data.js','fiches1.js','fiches2.js','fiches3.js','inter_data.js','inter_data2.js','inter_data3.js','inter_data4.js','inter_data5.js','inter_data6.js','inter_data7.js','inter_data8.js','inter_data9.js','inter_data10.js','inter_data11.js',...fs.readdirSync(R).filter(f=>/^(plus|avance)_data\d*\.js$/.test(f))].map(f=>N(fs.readFileSync(path.join(R,f),'utf8'))).join('\n');
const dans=(id,re,fr)=>L.some(([,x])=>re.test(N(x.he))&&fr.test(x.fr));
t('עֶשֶׂר שָׁנִים = dix ans',src.includes(N('עֶשֶׂר שָׁנִים'))||!/עשר שנים/.test(nu(src))||!L.some(([,x])=>/עשר שנים/.test(nu(x.he))&&!/ans|années/.test(x.fr)));
t('יַלְדוּת = enfance',L.filter(([,x])=>nu(x.he)==='ילדות'&&/enfance/i.test(x.fr)).every(([,x])=>x.he===N('יַלְדוּת')));
t('מְבֻגָּר = adulte',L.filter(([,x])=>/^מבו?גר$/.test(nu(x.he))).every(([,x])=>/adulte|âgé|mûr|majeur/i.test(x.fr)),L.filter(([,x])=>/^מבו?גר$/.test(nu(x.he))));
t('טִפֵּשׁ עֶשְׂרֵה : adolescence',L.filter(([,x])=>/טיפש ?עשרה|טפש ?עשרה/.test(nu(x.he))).every(([,x])=>/adolescen|bête/i.test(x.fr)));
/* conjugaison */
const c=await p.evaluate(()=>({y:conjPast(CJ()['יכול']).map(x=>x[0].normalize('NFC')),h:LESSONS.flatMap(l=>l.verbs||[]).find(v=>dkey(v.inf)==='לחגג').inf.normalize('NFC')}));
t('יְכָלְתֶּם / יְכָלְתֶּן',c.y[6]===N('יְכָלְתֶּם')&&c.y[7]===N('יְכָלְתֶּן'),c.y);t('לַחְגֹּג',c.h===N('לַחְגֹּג'),c.h);
/* entrées non confirmées : visibles, jamais notées */
const nv=await p.evaluate(()=>{const ids=Object.keys(ITEMS).filter(i=>ITEMS[i].nv);ids.slice(0,60).forEach(i=>S.items[i]={b:0,d:0,seen:1,k:5});const s=new Set(ids),d=due().some(i=>s.has(i)),h=hardIds().some(i=>s.has(i)),pk=pedPick(40).some(i=>s.has(i));
  const F=FICHES.find(f=>f.itemIds.filter(i=>ITEMS[i].nv).length>3),q=[];for(let i=0;i<40;i++)buildSession(F.itemIds,30).forEach(x=>(x.items||[x.item]).forEach(y=>q.push(y.id)));
  let ds=0;for(let i=0;i<200;i++){const it=ITEMS[F.itemIds.filter(sure)[0]];mkQ(it).opts?.forEach(()=>{});distract(it,F.itemIds.map(x=>ITEMS[x]),'fr').forEach(x=>{if(x.nv)ds++})}
  const kept=Object.keys(S.items).length;return{n:ids.length,d,h,pk,q:q.some(i=>s.has(i)),ds,kept}});
t('non confirmés : hors révision, exercices et propositions, progression gardée',nv.n>800&&!nv.d&&!nv.h&&!nv.pk&&!nv.q&&!nv.ds&&nv.kept>=60,nv);
/* registres */
const tx=f=>fs.readFileSync(path.join(R,'docs',f),'utf8'),lig=f=>tx(f).trim().split('\n').length-1;
t('registres présents et non vides',lig('V87_registre_linguistique.csv')>796&&lig('V87_elements_non_verifies.csv')>800&&lig('V87_statuts_corpus.csv')>7000,[lig('V87_registre_linguistique.csv'),lig('V87_elements_non_verifies.csv'),lig('V87_statuts_corpus.csv')]);
const man=L.filter(([i,x])=>x.nv&&!tx('V87_elements_non_verifies.csv').includes('"'+i+'"')).map(x=>x[0]);t('chaque entrée signalée dans l’application figure au registre',!man.length,man.slice(0,10));
t('aucune erreur JavaScript',!errs.length,errs);
await b.close();console.log(ko?`${ko} ÉCHEC(S)`:'TOUT EST BON');process.exit(ko?1:0)})();
