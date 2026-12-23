/* Contrôle automatique des exercices générés (non-régression).
   Usage : node tests/qa_exercices.js [url]   (serveur local : python3 -m http.server 8123)
   Génère des questions pour chaque mot/phrase/verbe et vérifie qu’aucune question n’a deux bonnes réponses. */
const {chromium}=require('playwright');
const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForTimeout(900);await p.evaluate(()=>packAll());
const r=await p.evaluate(()=>{
  const ids=allIds();const byHe={},byFr={};ids.forEach(i=>{const x=ITEMS[i];(byHe[x.he]=byHe[x.he]||[]).push(x);(byFr[x.fr]=byFr[x.fr]||[]).push(x)});const bad={doublon_option:[],homographe:[],meme_sens:[],match_ambigu:[],fill_doublon:[],sans_bonne_reponse:[]};
  const gp=fr=>String(fr||'').replace(/\([^)]*\)/g,' ').split(/[,;\/]| ou | – /).map(p=>normTxt(p).replace(/^(le|la|les|l|un|une|des|du|de|se|s|d)\s+/,'').trim()).filter(Boolean);
  const hasSense=(a,b)=>{const A=new Set(gp(a));return gp(b).some(p=>A.has(p))};
  let n=0;
  for(const id of ids){const it=ITEMS[id];
    for(let rep=0;rep<1;rep++){const q=mkQ(it);n++;
      if(!q.opts)continue;
      const good=q.opts.filter(o=>o.ok).length;if(good!==1)bad.sans_bonne_reponse.push(id);
      if(q.vf)continue;
      const k=q.opts.map(o=>q.t==='fr2he'?normT(o.txt):normTxt(o.txt));if(new Set(k).size!==k.length)bad.doublon_option.push(id);
      q.opts.filter(o=>!o.ok).forEach(o=>{const L=(q.t==='fr2he'?byHe[o.txt]:byFr[o.txt])||[];/* o.he : l’hébreu réel de la proposition (deux entrées peuvent avoir la même traduction) */const x=L.find(y=>o.he&&y.he===o.he)||L.find(y=>y.src===it.src)||L[0];if(!x)return;
        if(normT(x.he)===normT(it.he))bad.homographe.push(id+' / '+x.id);
        else if(hasSense(x.fr,it.fr))bad.meme_sens.push(id+' / '+x.id)})}}
  // association : 400 tirages
  for(let k=0;k<400;k++){const w=shuffle(ids).slice(0,5).map(i=>ITEMS[i]).filter(x=>x.kind!=='verb');const m=mkMatch(w);
    const H=m.items.map(x=>normT(x.he)),F=m.items.map(x=>normTxt(x.fr));if(new Set(H).size!==H.length||new Set(F).size!==F.length)bad.match_ambigu.push(m.items.map(x=>x.id).join(','))}
  // phrases à trous : toutes les leçons
  let nf=0;const fills=[];
  try{interAll().forEach(L=>{(L.fill||L.fills||[]).forEach(f=>fills.push(f))})}catch(e){}
  LESSONS.forEach(L=>{(L.fill||[]).forEach(f=>fills.push(f))});
  fills.forEach(f=>{const q=mkFill(f);nf++;const k=q.opts.map(o=>normT(o.txt));if(new Set(k).size!==k.length)bad.fill_doublon.push(f.s)});
  return {questions:n,fills:nf,bad:Object.fromEntries(Object.entries(bad).map(([k,v])=>[k,{n:v.length,ex:v.slice(0,6)}]))}});
console.log(JSON.stringify(r,null,1));console.log('erreurs JS',errs.length,errs.slice(0,3));
const tot=Object.values(r.bad).reduce((s,v)=>s+v.n,0);await b.close();process.exit(tot||errs.length?1:0)})()
