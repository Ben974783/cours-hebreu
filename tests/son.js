/* 1.22 : « à l'oral ça passe » — accepté et signalé ; ce qui change le son reste refusé. Usage : node tests/son.js [url] */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:820,height:1180},serviceWorkers:'block',colorScheme:'dark'}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto(URL);await p.waitForTimeout(800);await p.evaluate(()=>packAll());
const res=await p.evaluate(()=>{const T=[];const t=(nom,ok,d)=>T.push({nom,ok:!!ok,d});
 const V=(you,he,q)=>repVerdict(you,Object.assign({t:'type',target:he,item:{he,fr:'x',kind:'phrase'}},q));
 const PH='אַחֲרֵי חֹדֶשׁ בָּאוּלְפָּן הוּא מְדַבֵּר עִבְרִית טוֹב.';
 let r=V('אחרי חודש באולפן הוא מדבר טוב עברית',PH);t('la phrase de la capture : acceptée',r.ok&&r.adv&&!r.son,r);
 r=V('אחרי חודש באולפן הוא מדבר טוב אברית',PH);t('capture + faute de lettre : acceptée et signalée',r.ok&&r.son&&r.adv,r);
 r=V('אחרי חדש באולפן הוא מדבר עברית תוב',PH);t('ט écrit ת : accepté et signalé',r.ok&&r.son,r);
 const oui=[['ת pour ט','תוב','טוֹב'],['ט pour ת','טודה','תּוֹדָה'],['ק pour כּ','קלב','כֶּלֶב'],['כ pour ק','כול','קוֹל'],['ח pour כ','מיחל','מִיכָל'],['כ pour ח','כלון','חַלּוֹן'],['ס pour שׂ','סמח','שָׂמֵחַ'],['ע pour א','עבא','אַבָּא'],['א pour ע','אברית','עִבְרִית'],['ו pour ב (v)','עורית','עִבְרִית'],['א final pour ה','תודא','תּוֹדָה'],['ה final pour א','אבה','אַבָּא'],['sans la lettre de lecture','שולחנ','שֻׁלְחָן'],['sans la lettre ו','מקומ','מָקוֹם'],['ש (sin) pour ס','שוס','סוּס'],['mot du cours qui sonne pareil','כל','קוֹל'],['phrase : deux fautes','אני לומד אברית באולפאן','אֲנִי לוֹמֵד עִבְרִית בָּאוּלְפָּן']];
 for(const[n,y,h]of oui){r=V(y,h);t('accepté : '+n,r.ok,{y,h,r})}
 const non=[['ק pour כ (kh)','מיקל','מִיכָל'],['ח pour כּ (k)','חלב','כֶּלֶב'],['ס pour שׁ','סלום','שָׁלוֹם'],['ו pour ב (b)','ואולפן','בָּאוּלְפָּן'],['lettre manquante','שלו','שָׁלוֹם'],['lettre en trop','שלומם','שָׁלוֹם'],['autre mot qui sonne autrement (chien pour lait)','כלב','חָלָב'],['même lettres, autre mot (complet pour paix)','שלם','שָׁלוֹם'],['mot oublié','אני עברית','אֲנִי לוֹמֵד עִבְרִית'],['mot en trop','אני לא לומד עברית','אֲנִי לוֹמֵד עִבְרִית'],['féminin au lieu du masculin','את מדבר','אַתָּה מְדַבֵּר'],['pluriel au lieu du singulier','הוא מדברים','הוּא מְדַבֵּר'],['ה au milieu oublié','תודה רבה לכם ונתראות','תּוֹדָה רַבָּה לָכֶם וּלְהִתְרָאוֹת'],['ordre des mots libre refusé','עברית אני לומד','אֲנִי לוֹמֵד עִבְרִית'],['adjectif déplacé refusé','הוא קורא טוב ספר','הוּא קוֹרֵא סֵפֶר טוֹב'],['une seule lettre','ת','ט']];
 for(const[n,y,h]of non){r=V(y,h);t('refusé : '+n,!r.ok,{y,h,r})}
 /* sur tout le cours : la bonne réponse passe toujours, et la version « écrite au son » aussi */
 let n=0,ko=[],son=0,koS=[];for(const x of Object.values(ITEMS)){if(x.nv||!x.he||/[\/(–]/.test(x.he)||normT(x.he).replace(/ /g,'').length<2)continue;n++;const r=V(normT(x.he),x.he);if(!r.ok||r.son)ko.push(x.he);
   const y=normT(x.he).replace(/ט/g,'ת').replace(/א/g,'ע');if(y!==normT(x.he)&&!autreMot(y,x.he)){son++;if(!V(y,x.he).ok)koS.push([y,x.he])}}
 t(n+' mots et phrases du cours : la réponse exacte passe sans remarque',!ko.length,ko.slice(0,5));
 t(son+' variantes ט→ת et א→ע : toutes acceptées',!koS.length,koS.slice(0,5));
 t('ordre de l’adverbe',ordreAdverbe('הוּא מְדַבֵּר עִבְרִית טוֹב.')==='הוּא מְדַבֵּר טוֹב עִבְרִית'&&ordreAdverbe('הוא מדבר טוב מאוד עברית')==='הוא מדבר עברית טוב מאוד'&&ordreAdverbe('יום טוב')===null);
 return T});
let ko=0;const t=(nom,ok,d)=>{if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+nom+(!ok&&d!==undefined?' · '+JSON.stringify(d):''))};res.forEach(x=>t(x.nom,x.ok,x.d));
/* à l'écran : la question de la capture */
const PH='אַחֲרֵי חֹדֶשׁ בָּאוּלְפָּן הוּא מְדַבֵּר עִבְרִית טוֹב.';
for(const[nom,you,titre]of[['capture','אחרי חודש באולפן הוא מדבר טוב עברית','Réponse acceptable'],['faute','אחרי חודש באולפן הוא מדבר עברית תוב','Juste, avec une faute d’orthographe']]){
 await p.evaluate(PH=>{S.resume=null;Q=null;go('#/');startQuiz([{t:'type',item:{he:PH,fr:'Après un mois d’oulpan, il parle bien l’hébreu.',kind:'phrase'},target:PH,prompt:'Après un mois d’oulpan, il parle bien l’hébreu.',label:'Écris la phrase en hébreu'}],{kind:'hard',ref:'',label:'Essai'})},PH);
 await p.waitForSelector('#tin');await p.fill('#tin',you);await p.click('#check');await p.waitForSelector('.feedback');
 const v=await p.evaluate(()=>({txt:document.querySelector('.feedback').innerText,cls:document.querySelector('.feedback').className,ok:Q.ok,ko:Q.ko,redo:Q.redo.length,m:[...document.querySelectorAll('.fb-you mark')].map(x=>x.textContent),refaire:!!document.querySelector('[data-act=refaire]')}));
 t('écran '+nom+' : compté juste, rien à refaire',v.cls.includes(' ok')&&v.ok===1&&v.ko===0&&!v.redo&&!v.refaire&&v.txt.includes(titre),v);
 t('écran '+nom+' : '+(nom==='faute'?'la faute est montrée':'aucun surlignage rouge'),nom==='faute'?v.m.join('').includes('ת')&&/Tu as écrit/.test(v.txt):!v.m.length,v);
 await p.screenshot({path:(process.env.CAPTURES||require('os').tmpdir())+'/son_'+nom+'.png'})}
/* page neuve, rien de préchargé : la séance attend la règle et tous les mots ; même chose après un rechargement */
{const n=await b.newPage({serviceWorkers:'block'});n.on('pageerror',e=>err.push(e.message));await n.goto(URL);await n.waitForTimeout(800);
 const avant=await n.evaluate(()=>typeof verdictSon);
 await n.evaluate(PH=>{startQuiz([{t:'type',item:{he:PH,fr:'x',kind:'phrase'},target:PH,prompt:'x',label:'x'}],{kind:'hard',ref:'',label:'Essai'})},PH);
 await n.waitForSelector('#tin');await n.reload();await n.waitForTimeout(800);await n.evaluate(()=>resumeQuiz());await n.waitForSelector('#tin');
 const tout=await n.evaluate(()=>PACK_ALL.concat('son').every(k=>PACK_OK.has(k)));
 await n.fill('#tin','אחרי חודש באולפן הוא מדבר טוב עברית');await n.click('#check');await n.waitForSelector('.feedback.ok');
 t('page neuve : règle chargée avec la séance, y compris après rechargement',avant==='undefined'&&tout,{avant,tout});await n.close()}
t('aucune erreur JavaScript',!err.length,err);console.log(ko?ko+' ÉCHEC(S)':'TOUT EST BON');await b.close();process.exit(ko?1:0)})();
