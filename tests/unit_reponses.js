/* Tests unitaires : normalisation des réponses écrites (nikud, lettres finales, ponctuation, orthographe pleine). */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto(URL);await p.waitForTimeout(800);await p.evaluate(()=>packAll());
const res=await p.evaluate(()=>{const T=[];const t=(nom,got,exp)=>T.push({nom,ok:got===exp,got});
 t('nikud ignoré',normT('שָׁלוֹם')===normT('שלום'),true);
 t('lettre finale au milieu tolérée',normT('שלומ')===normT('שָׁלוֹם'),true);
 t('ponctuation ignorée',normT('מָה שְׁלוֹמְךָ?')===normT('מה שלומך'),true);
 t('maqaf = espace',normT('בֵּית־סֵפֶר')===normT('בית ספר'),true);
 t('marques bidi ignorées',normT('\u200fשלום\u200e')===normT('שלום'),true);
 t('plein : מאוחר pour מְאֻחָר',plene(normT('מאוחר'),'מְאֻחָר'),true);
 t('plein : שימוש pour שִׁמּוּשׁ',plene(normT('שימוש'),'שִׁמּוּשׁ'),true);
 t('plein : תיק pour תִּיק (déjà plein)',normT('תיק')===normT('תִּיק'),true);
 t('plein : ספרייה pour סִפְרִיָּה',plene(normT('ספרייה'),'סִפְרִיָּה'),true);
 t('plein : תוכנית pour תָּכְנִית ? (qamats qatan non toléré)',plene(normT('תוכנית'),'תָּכְנִית'),false);
 t('refus : שר pour שִׁיר',plene(normT('שר'),'שִׁיר'),false);
 t('refus : שיר pour שָׁר',plene(normT('שיר'),'שָׁר'),false);
 t('refus : mot différent',plene(normT('כלב'),'כֶּלֶב')===false&&normT('כלב')===normT('כֶּלֶב'),true);
 t('refus : lettre en trop non mater',plene(normT('מאוחרה'),'מְאֻחָר'),false);
 t('sens identique détecté',sameSense('voiture, auto','auto'),true);
 t('sens différent',sameSense('frère','sœur'),false);
 t('note entre parenthèses ignorée',sameSense('tu (masc.)','tu (fém.)'),true);
 return T});
let ko=0;res.forEach(r=>{if(!r.ok)ko++;console.log((r.ok?'OK  ':'ÉCHEC')+' '+r.nom+(r.ok?'':' → obtenu '+r.got))});
console.log(ko?ko+' échec(s)':'tous les tests passent');await b.close();process.exit(ko?1:0)})()
