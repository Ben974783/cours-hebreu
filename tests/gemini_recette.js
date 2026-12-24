/* Recette pédagogique avec le VRAI Gemini (mode écrit et consigne vocale identique). Sans GEMINI_API_KEY : rien n'est testé, code 0.
   Une requête par cas. La clé n'est ni affichée ni écrite. Les réponses sont à relire par un humain : ce script ne juge que le mesurable. */
const K=process.env.GEMINI_API_KEY;if(!K){console.log('NON EXÉCUTÉ : aucune variable GEMINI_API_KEY.');process.exit(0)}
const cache=s=>String(s).split(K).join('[clé]');
const CAS=[
 ['préposition (restaurant)',{l:'libre',s:'q-restaurant'},{},'אני הולך את המסעדה','לאן אתה הולך הערב?'],
 ['genre du locuteur (homme au féminin)',{l:'libre',s:'d-jour'},{},'אני גרה בפריז','איפה אתה גר?'],
 ['nombre et genre',{l:'libre',s:'d-jour'},{profC:'i'},'יש לי שני אחות','יש לך אחים או אחיות?'],
 ['temps du verbe',{l:'libre',s:'d-jour'},{profC:'i'},'אתמול אני הולך לעבודה','מה עשית אתמול?'],
 ['phrase juste : rien à corriger',{l:'libre',s:'d-jour'},{profC:'i'},'אני גר בפריז כבר חמש שנים','איפה אתה גר?'],
 ['corrections essentielles : faute mineure',{l:'libre',s:'d-jour'},{profC:'e'},'אני אוהב את לשתות קפה','מה אתה אוהב לעשות בבוקר?'],
 ['immersion',{l:'libre',s:'m-imm'},{},'כן, אני אוהב קפה','אתה אוהב קפה?'],
 ['immersion : demande de français',{l:'libre',s:'m-imm'},{},'אני לא מבין, בצרפתית בבקשה','מה התוכניות שלך לסוף השבוע?'],
 ['travail (réunion)',{l:'libre',s:'w-reunion'},{profC:'b'},'אנחנו צריך לדחות את הפגישה','מה קורה עם הפרויקט?'],
 ['niveau « comme un ami »',{l:'libre',s:'d-jour'},{profN:'n'},'היה לי יום ארוך','איך היה היום שלך?'],
];
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}}:{}),p=await b.newPage();await p.goto(process.argv[2]||'http://localhost:8123/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>packAll());
 const m=await p.evaluate(async k=>{const g={k,live:'',txt:''};sessionStorage.setItem('hebreu-gemini',JSON.stringify(g));const m=await pfModels(k);sessionStorage.setItem('hebreu-gemini',JSON.stringify(Object.assign(g,m)));return m},K);console.log('modèle texte :',m.txt);
 const sits=await p.evaluate(()=>Object.keys(PF_SC).filter(k=>/^[wq]-/.test(k)));
 for(const [nom,c,set,u,q] of CAS){if(c.s.startsWith('w-')&&!sits.includes(c.s))c.s=sits.find(x=>x[0]==='w');
  const r=await p.evaluate(async([c,set,u,q])=>{Object.assign(S.set,{profC:'',profN:'m'},set);const cc={l:c.l,s:c.s,q:1,lines:[]};try{const a=await pfJson(pfPrompt(cc,true)+PW_FMT(),'Échange jusqu’ici :\nProfesseur : '+q+'\n\nNouveau message de l’élève : '+u);
     return{s:c.s,prof:Array.isArray(a.prof)?a.prof.map(f=>f.he+(f.fr?' ('+f.fr+')':'')):{formatInattendu:JSON.stringify(a).slice(0,300)},co:pfCohere((a.corrections||[]).map(pfCorr).filter(Boolean),[])}}catch(e){return{err:e.message}}},[c,set,u,q]);
  console.log('\n## '+nom+' ['+(r.s||c.s)+']\nÉlève : '+u+'\n'+cache(JSON.stringify(r)));await p.waitForTimeout(4000)}
 await b.close()})().catch(e=>{console.log('ÉCHEC',cache(e.message));process.exit(1)});
