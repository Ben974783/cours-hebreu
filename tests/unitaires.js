/* Règles de base, hors écrans : échéances de révision, normalisation et niqqud, évaluation des réponses, conjugaisons,
   données abîmées ou hostiles, fusion et aller-retour d'une sauvegarde. Usage : node tests/unitaires.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{const b=await chromium.launch(),c=await b.newContext({serviceWorkers:'block'}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto(URL);await p.waitForTimeout(500);
const R=await p.evaluate(async()=>{await packAll();const R=[],t=(n,ok,d)=>R.push([n,!!ok,ok?'':JSON.stringify(d===undefined?'':d).slice(0,200)]);
  const jours=ms=>Math.round((startOfDay(ms)-startOfDay(Date.now()))/DAY),[a,b2,c2]=Object.keys(ITEMS).filter(sure),du=id=>{S.items[id].d=Date.now()-1000};
  /* échéances */
  S=fresh();touch(a,true);t('mot nouveau réussi : boîte 1, revient demain',S.items[a].b===1&&jours(S.items[a].d)===1,S.items[a]);
  const d0=S.items[a].d;touch(a,true);t('refaire le même jour n’avance pas le calendrier',S.items[a].b===1&&S.items[a].d===d0);
  const suite=[];for(let i=0;i<3;i++){du(a);touch(a,true);suite.push([S.items[a].b,jours(S.items[a].d)])}
  t('progression des intervalles 3, 7, 21 jours',JSON.stringify(suite)==='[[2,3],[3,7],[4,21]]',suite);
  const longs=[];for(let i=0;i<4;i++){du(a);touch(a,true);longs.push(jours(S.items[a].d))}t('mot consolidé : 45, 90, 180 jours, puis plafond',JSON.stringify(longs)==='[45,90,180,180]',longs);
  touch(a,false);t('une erreur remet en boîte 0, à revoir tout de suite, et la compte',S.items[a].b===0&&S.items[a].d<=Date.now()&&S.items[a].k===1&&S.items[a].r===undefined,S.items[a]);
  S=fresh();S.items[a]={b:2,d:Date.now()-DAY,seen:1};S.items[b2]={b:1,d:Date.now()+9*DAY,seen:1};S.items.inconnu_x={b:1,d:0,seen:1};
  t('à revoir : seuls les mots connus et échus',JSON.stringify(due())===JSON.stringify([a]),due());
  /* normalisation et niqqud */
  const N=Object.values(ITEMS).map(x=>x.he);
  t('normalisation idempotente sur les '+N.length+' entrées',N.every(h=>normT(normT(h))===normT(h)),N.find(h=>normT(normT(h))!==normT(h)));
  t('niqqud, ordre Unicode et marques de direction sans effet',N.every(h=>normT(sansNik(h))===normT(h)&&normT(h.replace(/[\u0590-\u05ff]+/g,m=>m.normalize('NFD')))===normT(h)&&normT('\u200f'+h+'\u200e')===normT(h)),N.find(h=>normT(sansNik(h))!==normT(h)));
  t('strip ôte toutes les voyelles',N.every(h=>!/[\u0591-\u05c7]/.test(strip(h))));
  t('saisies vides ou étrangères normalisées sans erreur',[null,undefined,'',0,'abc','🙂','<b>'].every(x=>typeof normT(String(x))==='string'));
  const mq=N.filter(h=>h.includes('\u05be'));S.set.nik=false;t('sans voyelles à l’écran, le maqaf reste ('+mq.length+' entrées concernées)',mq.length>0&&mq.every(h=>H(h).split('\u05be').length===h.split('\u05be').length),mq.find(h=>!H(h).includes('\u05be')));S.set.nik=true;
  /* évaluation des réponses */
  const mots=Object.values(ITEMS).filter(x=>sure(x.id)&&x.kind!=='verb');
  const refus=mots.filter(x=>!repVerdict(x.he,{target:x.he,item:x}).ok);t('la réponse attendue est acceptée pour les '+mots.length+' mots et phrases',!refus.length,refus.slice(0,4).map(x=>x.id));
  const sansV=mots.filter(x=>!repVerdict(sansNik(x.he),{target:x.he,item:x}).ok);t('la réponse sans voyelles est acceptée',!sansV.length,sansV.slice(0,4).map(x=>x.id));
  t('réponse vide, latine ou hostile refusée',['','abc','<img src=x onerror=1>','א'.repeat(5000)].every(v=>!repVerdict(v,{target:mots[0].he,item:mots[0]}).ok));
  /* conjugaisons */
  const V=cjVerbs(),mauvais=V.filter(v=>!(v.p&&v.p.length===4&&v.a&&v.a.length===9&&v.f&&v.f.length===8&&[...v.p,...v.a,...v.f].every(x=>/[א-ת]/.test(x))));
  t(V.length+' verbes de l’atelier : 4 présents, 9 passés, 8 futurs, tous en hébreu',V.length>0&&!mauvais.length,mauvais.map(v=>v.k));
  t('une forme conjuguée d’une autre personne n’est pas acceptée',V.every(v=>{const cible=v.a[0];return v.a.filter(x=>normT(x)!==normT(cible)).every(x=>!repVerdict(x,{target:cible,cj:{k:v.k}}).ok)}));
  /* données abîmées */
  const laid=[null,undefined,0,'x',[],[1],{items:1},{items:{'<x>':{b:1,d:1},ok:{b:9,d:1},n:{b:1,d:'z'}}},{done:null,days:{'hier':1},streak:-5,set:{rate:99,'a b':1,x:{}},fav:'a',hist:[1,null,{pct:'x'}]},{prof:'x',ped:7,resume:{qs:'x'},placement:{mod:'x'}},JSON.parse('{"__proto__":{"pollue":1},"items":{}}')];
  let casse=null;for(const v of laid)try{const o=normalise(v);if(!o.items||!o.set||o.streak<0||o.set.rate>2)casse=v}catch(e){casse=String(e)}
  t('données abîmées : jamais de plantage, valeurs hors bornes écartées',!casse&&({}).pollue===undefined,casse);
  t('clés dangereuses retirées à la lecture',!Object.keys(jsonSur('{"__proto__":1,"constructor":2,"a":3}')).some(k=>k!=='a'));
  /* fusion et sauvegarde */
  const A=fresh(),B=fresh();A.items={[a]:{b:3,d:5000,seen:1},[b2]:{b:1,d:10,seen:1}};B.items={[a]:{b:2,d:9000,seen:1},[c2]:{b:4,d:20,seen:1,r:2}};A.done={l1:1};B.done={l2:1};A.days={'2026-01-01':3};B.days={'2026-01-01':1,'2026-01-02':2};A.fav=['x'];B.fav=['y'];
  const M=mergeProg(A,B);t('fusion : réunion sans perte, le meilleur des deux',M.items[a].b===3&&M.items[b2]&&M.items[c2].r===2&&M.done.l1&&M.done.l2&&M.days['2026-01-01']===3&&M.days['2026-01-02']===2&&M.fav.length===2,M);
  t('fusion répétée : rien ne change',JSON.stringify(mergeProg(M,M).items)===JSON.stringify(M.items)&&mergeProg(mergeProg(A,B),B).hist.length===M.hist.length);
  t('fusion : les appareils d’origine ne sont pas modifiés',Object.keys(A.items).length===2&&Object.keys(B.items).length===2);
  S=normalise(M);const f=await faitSauvegarde(S),fich=o=>new File([JSON.stringify(o)],'s.json');
  let L=await litSauvegarde(fich(f));t('sauvegarde : aller-retour identique, sans avertissement',!L.err&&!L.avis.length&&JSON.stringify(L.n.items)===JSON.stringify(S.items),L.err||L.avis);
  L=await litSauvegarde(fich({items:{[a]:{b:1,d:1,seen:1}},done:{l1:1}}));t('ancien fichier sans enveloppe toujours lisible',!L.err&&L.n.items[a]&&L.n.done.l1,L.err);
  const g=JSON.parse(JSON.stringify(f));g.data.streak=99;L=await litSauvegarde(fich(g));t('fichier modifié à la main : refusé',/intégrité/.test(L.err||''),L.err||L.avis);
  const v3=JSON.parse(JSON.stringify(f));delete v3.controle;L=await litSauvegarde(fich(v3));t('sauvegarde actuelle sans empreinte : refusée',/absent/.test(L.err||''),L.err||L.avis);
  v3.version=2;L=await litSauvegarde(fich(v3));t('ancienne sauvegarde sans empreinte : signalée, jamais restaurée sans confirmation',!L.err&&L.avis.some(x=>/sans empreinte/.test(x)),L.err||L.avis);
  const h=JSON.parse(JSON.stringify(f));h.version=99;delete h.controle;L=await litSauvegarde(fich(h));t('sauvegarde d’une version future : signalée',L.avis&&L.avis.some(x=>/plus récente/.test(x)),L.avis);
  for(const[nom,txt]of[['vide',''],['tronquée',JSON.stringify(f).slice(0,80)],['tableau','[1]'],['autre chose','{"x":1}']]){L=await litSauvegarde(new File([txt],'s.json'));t('sauvegarde '+nom+' : refusée avec un message',typeof L.err==='string'&&L.err.length>5,L)}
  localStorage.setItem('hebreu-gemini','CLE-FICTIVE-DE-TEST-0000');t('la clé n’entre pas dans la sauvegarde',!JSON.stringify(await faitSauvegarde(S)).includes('CLE-FICTIVE'));localStorage.removeItem('hebreu-gemini');
  /* réponses du professeur IA inattendues */
  let pb=null;for(const v of [null,undefined,1,'x',[],[{}],{prof:'x'},{prof:[null,{he:3}]},{corrections:'x'}])try{pfForme(v);pfPh(v&&v.prof);pfCorr(v)}catch(e){pb=[v,String(e)]}
  t('réponses IA mal formées : aucune exception',!pb,pb);
  /* recherche : doublons regroupés, rien n'est fusionné */
  const avant=Object.keys(ITEMS).length,G=lexGroupes(Object.keys(ITEMS));t('recherche : chaque entrée reste dans un groupe',G.reduce((n,g)=>n+g.length,0)===avant&&Object.keys(ITEMS).length===avant);
  t('recherche : un groupe n’a qu’une traduction et un hébreu (au vav près)',G.every(g=>g.every(i=>lexCle(ITEMS[i])===lexCle(ITEMS[g[0]]))));
  t('recherche : orthographe pleine et défective groupées, genres séparés',lexCle({he:'אָדוֹם',fr:'rouge'})===lexCle({he:'אָדֹם',fr:'rouge'})&&lexCle({he:'אַתָּה',fr:'tu'})!==lexCle({he:'אַתְּ',fr:'tu'}));
  return R});
R.forEach(([n,ok,d])=>console.log((ok?'ok   ':'ÉCHEC ')+n+(ok?'':' → '+d)));
const ko=R.filter(x=>!x[1]).length;console.log(R.length-ko+'/'+R.length+' contrôles réussis','erreurs JS',err.length,err.slice(0,3));await b.close();process.exit(ko||err.length?1:0)})();
