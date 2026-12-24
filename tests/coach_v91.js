/* V91 : coach. Exécution réelle dans Chromium ; Gemini SIMULÉ (réponses fabriquées, clé fictive) : ceci ne mesure PAS la qualité linguistique de Gemini.
   Usage : node tests/coach_v91.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
let ko=0,nb=0;const t=(n,ok,d)=>{nb++;if(!ok)ko++;console.log((ok?'OK   ':'ÉCHEC ')+n+(!ok&&d!==undefined?' · '+JSON.stringify(d).slice(0,700):''))};
const E=(p,f,a)=>p.evaluate(f,a),w=(p,ms)=>p.waitForTimeout(ms);
const CLE='AIza-CLE-DE-TEST-1234567890';
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:393,height:852},serviceWorkers:'block'}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
let rep={},vu=[],code=200;
await p.route('https://generativelanguage.googleapis.com/**',r=>{vu.push(r.request().postData()||'');return r.fulfill({status:code,contentType:'application/json',body:JSON.stringify(code===200?{candidates:[{content:{parts:[{text:JSON.stringify(rep)}]}}],usageMetadata:{totalTokenCount:120}}:{error:{message:'quota'}})})});
await p.goto(URL);await w(p,500);await E(p,()=>packLoad(['fiches','inter','voix']));

console.log('— contrôle local des nombres');
const bons=['יש לי שתי אחיות','יש לי שני אחים','שלושה ילדים','שלוש בנות','שלוש שנים','שלושה שולחנות','שתי נשים','שני הילדים','יום שני','בשעה שתיים','עשרה שקלים','חמש ערים','שתי הבנות','שמונה ימים'];
const faux=['יש לי שני אחות','יש לי שני אחיות','שתי אחים','שלוש ילדים','שלושה בנות','שלושה שנים','שתי אחות','שלושה נשים'];
const n=await E(p,([a,f])=>({a:a.filter(x=>pfNombres(x).length),f:f.filter(x=>!pfNombres(x).length)}),[bons,faux]);
t(`${bons.length} phrases correctes : aucune signalée`,!n.a.length,n.a);t(`${faux.length} accords faux : tous signalés`,!n.f.length,n.f);
const corpus=await E(p,()=>Object.values(ITEMS).filter(x=>pfNombres(x.he).length).map(x=>x.he+' | '+x.fr));
t('aucune phrase ni expression du cours chargé n’est signalée à tort',!corpus.length,corpus);

console.log('— tri des corrections');
const x=await E(p,()=>{const C=o=>pfCorr(Object.assign({type:'nombre',faux:'shnei akhot',juste:'shtei akhayot',juste_he:'שְׁתֵּי אֲחָיוֹת',phrase_he:'יֵשׁ לִי שְׁתֵּי אֲחָיוֹת.',phrase_fr:'J’ai deux sœurs.'},o));
  return{bon:pfControle(C({}),'יש לי שני אחות',true),mauvais:pfControle(C({juste:'shnei akhot',faux:'x',juste_he:'שְׁנֵי אֲחָיוֹת',phrase_he:'יֵשׁ לִי שְׁנֵי אֲחָיוֹת'}),'',true),doute:pfControle(C({certitude:'doute'}),'יש לי שני אחות',true),
   deja:pfControle(C({}),'יש לי שתי אחיות',true),oral:pfControle(C({type:'genre',faux:'lekha',juste:'lakh',juste_he:'לָךְ',phrase_he:'מַה שְּׁלוֹמֵךְ'}),'מה שלומך',false),ex:C({certitude:'sure',ex_he:'שְׁתֵּי בָּנוֹת',ex_fr:'deux filles'}),temps:C({type:'temps'}).te}});
t('« יש לי שני אחות » : la correction « שתי אחיות » est gardée et comptée',x.bon&&!x.bon.dout,x.bon);
t('une correction qui accorde mal est signalée, pas comptée',x.mauvais&&x.mauvais.dout&&/accorde mal/.test(x.mauvais.note),x.mauvais);
t('« doute » annoncé par le prof : signalé',x.doute&&x.doute.dout,x.doute);
t('à l’écrit, une phrase déjà juste n’est pas « corrigée »',x.deja===null,x.deja);
t('à l’oral, une erreur de voyelles seules (genre) n’est pas écartée',x.oral&&!x.oral.dout,x.oral);
t('exemple, certitude et type « temps » conservés',x.ex.sur==='sure'&&x.ex.ex_he&&x.temps==='temps',x);

const tous=await E(p,async()=>{await packLoad(PACK_ALL.concat('conj','ateliers'));return{n:Object.keys(ITEMS).length,f:Object.values(ITEMS).filter(x=>pfNombres(x.he).length).map(x=>x.he+' | '+x.fr)}});
t(`corpus complet du cours (${tous.n} entrées) : rien signalé à tort`,!tous.f.length,tous.f);
console.log('— arrêt automatique du micro (moteur vocal simulé)');
const a=await E(p,()=>{const faux=extra=>Object.assign({c:{l:'libre',s:'d-tout',q:0},log:[],src:new Set(),st:'ec',mute:false,ok:true,ws:{readyState:1,send(){},close(){}},ctx:{currentTime:0,close(){}},at:0,rec:[],inT:'',outT:'',t0:Date.now()},extra),son=()=>({niv:0,b:new ArrayBuffer(10)});
  PV=faux({actif:Date.now()-13e4});pfMic(PV,son());const silence=!PV&&/deux minutes/.test(PF_MSG);PV=faux({actif:Date.now(),act:6e5});S.set.profDur='5';pfMic(PV,son());const duree=!PV&&/5 minutes/.test(PF_MSG);S.set.profDur='0';PV=faux({actif:Date.now(),act:6e5});pfMic(PV,son());const libre=!!PV;PV=null;PF_OLD=null;PF_MSG='';return{silence,duree,libre}});
t('deux minutes sans parole : pause',a.silence,a);t('durée choisie écoulée : pause avec invitation au bilan',a.duree,a);t('durée libre : pas de coupure',a.libre,a);

console.log('— consigne et réglages');
const s=await E(p,()=>{const a=pfPrompt({l:'libre',s:'d-tout',q:0,lines:[]});Object.assign(S.set,{profDiff:'f',profFr:'b',profDif:'f',profObj:'préparer <b>une réunion</b>'});const b=pfPrompt({l:'libre',s:'d-tout',q:0,lines:[]});
  return{base:PF_FIAB.every(l=>a.includes(l))&&!/DIFFICULTÉ|DIFFÉRÉE|OBJECTIF/.test(a),reg:['plus facile','après chaque phrase','CORRECTION DIFFÉRÉE','préparer une réunion'].every(k=>b.includes(k))&&!b.includes('<b>'),
   modes:['m-cours','w-ia','w-cyber','q-admin','w-entretien','w-management','w-direction','w-equipe'].every(k=>PF_SC[k]&&pfPrompt({l:'libre',s:k,q:0,lines:[]}).length>800),
   sauve:(()=>{const o=normalise(JSON.parse(JSON.stringify(S)));return o&&o.set.profDiff==='f'&&o.set.profObj===S.set.profObj})()}});
t('consignes de correction présentes, réglages par défaut muets',s.base);t('difficulté, français, correction différée et objectif transmis, sans balise',s.reg);t('cours et nouvelles situations : consigne complète',s.modes);t('préférences conservées à la relecture des données',s.sauve);

console.log('— mode écrit, correction, carnet');
await E(p,k=>{Object.assign(S.set,{profDiff:'a',profFr:'n',profDif:'i',profObj:'',profM:'e'});localStorage.setItem('hebreu-gemini',JSON.stringify({k,live:'a',txt:'gemini-test'}));save()},CLE);
rep={prof:[{he:'שָׁלוֹם',phon:'shalom',fr:'Bonjour'}],corrections:[],nouvelle_question:true};await E(p,()=>go('#/ecrire?l=libre&s=d-proches'));await w(p,900);
rep={eleve:{he:'יֵשׁ לִי שְׁנֵי אָחוֹת',phon:'yesh li shnei akhot'},corrections:[{type:'nombre',faux:'shnei akhot',juste:'shtei akhayot',juste_he:'שְׁתֵּי אֲחָיוֹת',phrase_he:'יֵשׁ לִי שְׁתֵּי אֲחָיוֹת',phrase_phon:'yesh li shtei akhayot',phrase_fr:'J’ai deux sœurs',pourquoi:'אָחוֹת est féminin',certitude:'sure',ex_he:'שְׁתֵּי בָּנוֹת',ex_fr:'deux filles'}],prof:[{he:'יָפֶה',phon:'yafé',fr:'Bien'}],nouvelle_question:true};
const avant=await E(p,()=>JSON.stringify([ped().te,ped().sk]));await p.fill('#pw-in','יש לי שני אחות');await p.click('#pw-go');await w(p,900);
let h=await p.textContent('#pw-log');t('correction affichée avec autre exemple et mention « non validée » ou « présente dans ton cours »',/shtei akhayot/.test(h)&&/Autre exemple/.test(h)&&/(non validée|dans ton cours)/.test(h),h);
t('la consigne envoyée demande la certitude',/certitude/.test(vu.at(-1))&&/AVANT DE CORRIGER/.test(vu.at(-1)));t('la clé n’est pas dans le corps envoyé',vu.every(v=>!v.includes(CLE)));
t('consommation du jour comptée',await E(p,()=>pfConso().req>=2&&pfConso().tok>=240));
t('rien n’entre au carnet sans mon geste',await E(p,()=>!ped().ec.length));
rep={mots:[],phrases:[]};await p.click('[data-pw-bilan]');await w(p,1500);h=await p.textContent('#app');t('bilan : thème, erreur, bouton carnet',/Thème/.test(h)&&/shtei/.test(h)&&(await p.locator('[data-pf-carnet=last]').count())===1,h.slice(0,300));
await p.click('[data-pf-carnet=last]');await w(p,300);
const k=await E(p,()=>({n:ped().ec.length,t:ped().ec[0]&&ped().ec[0].t,garde:(()=>{const o=normalise(JSON.parse(JSON.stringify(S)));return o.ped.ec.length===1&&o.ped.ec[0].q.ia===1})()}));t('ajoutée au carnet, catégorie « nombre », conservée à la relecture',k.n===1&&k.t==='nombre'&&k.garde,k);
await p.click('[data-pf-carnet=last]');await w(p,200);t('pas de doublon',await E(p,()=>ped().ec.length===1));
await E(p,()=>{ped().ec[0].d=0;adRefaireEc()});await w(p,300);await E(p,()=>{const q=Q.qs[0],pris=new Set();Q.sel=q.item.he.split(' ').map(m=>{const i=q.toks.findIndex((v,j)=>v===m&&!pris.has(j));pris.add(i);return i}).reverse();orderCheck()});
t('ratée : elle reste au carnet et les scores de maîtrise ne bougent pas',await E(p,a=>ped().ec.length===1&&ped().ec[0].st===0&&JSON.stringify([ped().te,ped().sk])===a,avant));

console.log('— limite atteinte, effacement');
code=429;await E(p,()=>{pauseQuiz();go('#/ecrire?l=libre&s=d-jour')});await w(p,900);h=await p.textContent('#app');t('429 : message clair, réessai possible',/Limite gratuite/.test(h)&&(await p.locator('[data-pw-re]').count())===1,h.slice(0,200));
t('refus compté',await E(p,()=>pfConso().refus>0));
await E(p,()=>go('#/cle'));await E(p,()=>go('#/reglages'));await w(p,600);h=await p.textContent('#app');t('réglages : nouveaux choix et compteur',/Moment des corrections/.test(h)&&/Aujourd’hui sur cet appareil/.test(h)&&/Mon objectif/.test(h));
t('effacer les conversations efface le compteur, pas le carnet ni la clé',await E(p,async()=>{const pr=pfOubli();await new Promise(r=>setTimeout(r,300));[...document.querySelectorAll('button')].find(b=>b.textContent==='Effacer').click();await pr;return!localStorage.getItem('hebreu-conso')&&ped().ec.length===1&&!!pfCfg()}));
t('aucune erreur JavaScript',!er.length,er);
console.log(`\n${nb-ko}/${nb} vérifications réussies.`);await b.close();process.exit(ko?1:0)})();
