/* Conjugaison interactive (V87) : verbes en contexte, changement de personne, changement de temps, infinitif, impératif, binyan.
   Données : conjugaisons du dictionnaire (dico.js, dico_conj.js, verbes_gen.js). Une forme absente du corpus vocalisé et d'UniMorph
   (liste CJ_NV) reste visible dans le dictionnaire, mais n'est jamais posée en question.
   Chargé avant base.js : aucune référence aux autres fichiers au chargement. */
/* formes non attestées, par verbe : p = présent (0-3), a = passé (0-8), f = futur (0-7) */
const CJ_NV={'לטייל':'p3 a1 a2 a5 a7 f5','לקוות':'a2 a6 a7','לחגג':'a0 a1 a2 a5 a6 a7 f0 f1 f4','לפטפט':'a1 a2 a4 a6 a7 f0 f6 f7','להגיש':'a1 a2 a7 f0','להמשיך':'a2','לקרות':'a6 a7','ללכלך':'f0 f2 f5 f6','לפנק':'a0 a1 a2 a3 a4 a5 a6 a7 a8 f0 f1 f2 f3 f4 f5 f6 f7','לשתף':'p1 p3 a1 a2 a5 a6 a7 f0 f1 f2 f4 f6','לעדכן':'p0 p1 p2 p3 a1 a2 a5 a6 a7 f0 f1 f2 f3 f4 f5 f7','לארגן':'p3 a0 a1 a2 a4 a6 a7 f2 f3 f6 f7','לתכנן':'p3 a1 a2 a5 a6 a7 f5','לטלפן':'p0 p1 p2 p3 a1 a2 a3 a4 a5 a6 a7 a8 f0 f2 f3 f5 f6 f7','לאכזב':'a0 a2 a5 a6 a7','לצלצל':'a1 a2 a5 a6 a7 f0 f2 f5 f6','לצמצם':'p1 p3 a0 a1 a2 a5 a7 a8 f0 f2 f5 f6','לפרנס':'p2 p3 a1 a2 a3 a4 a5 a6 a7 a8 f0 f1 f2 f3 f4 f5 f7','לאפשר':'a0 a2 a5 a6 a7 f0 f2 f6','להדביק':'p3 a1 a2 a5 a6 a7 f2 f5 f6 f7','להקריב':'p3 a1 f2 f5','להשקיע':'a0 a1 a5 f5 f6','להפקיד':'p3 a2 a5','להשכיר':'p3 a0 a1 a2 a5 a6 a7 a8 f0 f1 f2 f4 f5 f6 f7','להילחץ':'p3 a1 a2 a6 a7','להירשם':'p1 a0 a1 a2 a5 a6 a7 f1 f2 f4 f5 f6','להתבטל':'p1 p3 a0 a1 a2 a3 a4 a5 a6 a7 f0 f2 f6','להתלהב':'p1 p3 a0 a1 a2 a5 a6 a7 f0 f1 f2 f4 f5 f6','להתלבט':'a1 a2 a5 a6 a7 f0 f2 f3 f5 f6','להסתדר':'a0 a1 a2 a5 a6 a7 f1 f2 f4 f6 f7','לשכור':'f1 f2 f4 f6','לרכוש':'p1 p3 a1 a2 f0 f2 f5 f6 f7','לדחוף':'f1 f3 f4','לסחוב':'p3 a6 a7 f0 f2 f3 f6'};
const cjNv=(k,c)=>(' '+(CJ_NV[k]||'')+' ').includes(' '+c+' ');
const CJ_BIN={paal:['פָּעַל','paal','la forme simple'],piel:['פִּעֵל','piel','souvent une action marquée ou répétée ; 2ᵉ lettre renforcée'],hif:['הִפְעִיל','hif’il','souvent « faire faire » ; passé en הִ־'],hit:['הִתְפַּעֵל','hitpael','souvent réfléchi ; commence par הִתְ־'],nif:['נִפְעַל','nif’al','souvent passif ou réfléchi ; passé en נִ־'],pual:['פֻּעַל','pou’al','passif du pi’el ; voyelle « ou » après la première lettre'],huf:['הֻפְעַל','houf’al','passif du hif’il ; commence par « hou- » au passé']};
/* V88 : passifs. Le pou’al et le houf’al n’ont ni infinitif ni impératif courants : ils restent hors du dictionnaire (classé par infinitif).
   Formes relevées sur les tableaux de Pealim (pages indiquées), consultées le 24/12/2026. Ordre des personnes : celui de CJ_P. */
const CJ_PV=[
 {k:'בוטל',he:'בֻּטַּל',fr:'être annulé',b:'pual',act:'לְבַטֵּל',src:'https://www.pealim.com/dict/214-levatel/',x:['','être annulé'],ex:['הַטִּיסָה בֻּטְּלָה.','Le vol a été annulé.'],
  p:'מְבֻטָּל מְבֻטֶּלֶת מְבֻטָּלִים מְבֻטָּלוֹת',a:'בֻּטַּלְתִּי בֻּטַּלְתָּ בֻּטַּלְתְּ בֻּטַּל בֻּטְּלָה בֻּטַּלְנוּ בֻּטַּלְתֶּם בֻּטַּלְתֶּן בֻּטְּלוּ',f:'אֲבֻטַּל תְּבֻטַּל תְּבֻטְּלִי יְבֻטַּל תְּבֻטַּל נְבֻטַּל תְּבֻטְּלוּ יְבֻטְּלוּ'},
 {k:'צולם',he:'צֻלַּם',fr:'être photographié',b:'pual',act:'לְצַלֵּם',src:'https://www.pealim.com/dict/1802-letzalem/',x:['בַּחֲתוּנָה','être photographié au mariage'],ex:['הֵם צֻלְּמוּ בַּחֲתוּנָה.','Ils ont été photographiés au mariage.'],
  p:'מְצֻלָּם מְצֻלֶּמֶת מְצֻלָּמִים מְצֻלָּמוֹת',a:'צֻלַּמְתִּי צֻלַּמְתָּ צֻלַּמְתְּ צֻלַּם צֻלְּמָה צֻלַּמְנוּ צֻלַּמְתֶּם צֻלַּמְתֶּן צֻלְּמוּ',f:'אֲצֻלַּם תְּצֻלַּם תְּצֻלְּמִי יְצֻלַּם תְּצֻלַּם נְצֻלַּם תְּצֻלְּמוּ יְצֻלְּמוּ'},
 {k:'הוזמן',he:'הֻזְמַן',fr:'être invité',b:'huf',act:'לְהַזְמִין',src:'https://www.pealim.com/dict/509-lehazmin/',x:['לַחֲתוּנָה','être invité au mariage'],ex:['הֻזְמַנּוּ לַחֲתוּנָה.','Nous avons été invités au mariage.'],
  p:'מֻזְמָן מֻזְמֶנֶת מֻזְמָנִים מֻזְמָנוֹת',a:'הֻזְמַנְתִּי הֻזְמַנְתָּ הֻזְמַנְתְּ הֻזְמַן הֻזְמְנָה הֻזְמַנּוּ הֻזְמַנְתֶּם הֻזְמַנְתֶּן הֻזְמְנוּ',f:'אֻזְמַן תֻּזְמַן תֻּזְמְנִי יֻזְמַן תֻּזְמַן נֻזְמַן תֻּזְמְנוּ יֻזְמְנוּ'}
].map(v=>({...v,p:v.p.split(' '),a:v.a.split(' '),f:v.f.split(' '),i:null,lv:'avance'}));
/* exercices sur les passifs : forme juste dans la phrase, et famille à reconnaître */
function cjQsPass(n){const out=[],sig=new Set(),T=['p','a','f'];
  for(let k=0;out.length<n&&k<n*15;k++){const v=CJ_PV[k%CJ_PV.length];let q;
    if(out.length%4===3){const b=cjBin7();q={t:'lire',lab:'À quelle famille (binyan) appartient cette forme ?',big:v.he,item:{id:null,he:v.he,fr:v.fr+' · '+CJ_BIN[v.b][1],tr:''},cj:{k:v.k,t:'b',i:0},optHe:1,opts:b.map(x=>({txt:CJ_BIN[x][0],ok:x===v.b}))}}
    else{const t=pick1(T),i=Math.floor(Math.random()*v[t].length);q=cjMk(v,t,i,T)}
    const s=q.cj.k+q.cj.t+q.cj.i;if(sig.has(s)||q.opts.length<3)continue;sig.add(s);out.push(q)}
  return out}
const cjBin7=()=>Object.keys(CJ_BIN);
const cjVerb=k=>cjVerbs().find(x=>x.k===k)||CJ_PV.find(x=>x.k===k);
/* binyan d'un verbe, d'après la forme de l'infinitif et du passé ; vérifié à la main sur les 164 verbes du dictionnaire (tests/pedagogie.js) */
function cjBin(e){const k=e.k;if(k==='להוציא')return'hif';const h=e.he.normalize('NFC');if(/^לְהִ/.test(h)&&/^להת|^להצט|^להשת|^להזד|^להסת/.test(k))return'hit';
  if(/^לְהִ|^לְהֵ/.test(h)&&!/^לִ/.test(h)&&k!=='להיות')return'nif';if(/^לְהַ|^לְהָ/.test(h))return'hif';if(/^לְ/.test(h)&&e.c&&/^.[\u05bc\u05c1\u05c2]*\u05b4/.test(e.c.p3[0].normalize('NFC')))return'piel';return'paal'}
/* contexte de chaque verbe courant : [complément hébreu, groupe verbal français, 1 = se dit avec « hier » ou « demain »]. L'ordre est celui de la priorité. */
const CJX={
'ללמד':['עִבְרִית','apprendre l’hébreu',1],'לדבר':['עִבְרִית','parler hébreu',1],'לגור':['בִּירוּשָׁלַיִם','habiter à Jérusalem',0],'לעבד':['בְּתֵל אָבִיב','travailler à Tel Aviv',1],
'לרצות':['קָפֶה','vouloir un café',0],'לבוא':['לַמִּשְׂרָד','venir au bureau',1],'ללכת':['לָעֲבוֹדָה','aller au travail',1],'לעשות':['קְנִיּוֹת','faire des courses',1],
'לאכל':['לֶחֶם','manger du pain',1],'לשתות':['מַיִם','boire de l’eau',1],'לכתב':['מִכְתָּב','écrire une lettre',1],'לקרא':['סֵפֶר','lire un livre',1],
'לראות':['סֶרֶט','voir un film',1],'לשמע':['מוּזִיקָה','écouter de la musique',1],'לקנות':['יְרָקוֹת','acheter des légumes',1],'לקחת':['אֶת הָאוֹטוֹבּוּס','prendre le bus',1],
'לתת':['מַתָּנָה','donner un cadeau',1],'יכול':['לָבוֹא','pouvoir venir',0],'לאהוב':['שׁוֹקוֹלָד','aimer le chocolat',0],'לדעת':['אֶת הַתְּשׁוּבָה','connaître la réponse',0],
'להבין':['אֶת הַשְּׁאֵלָה','comprendre la question',0],'לשאול':['שְׁאֵלָה','poser une question',1],'לשלם':['בְּכַרְטִיס אַשְׁרַאי','payer par carte',1],'לצאת':['מֵהַבַּיִת','sortir de la maison',1],
'להגיע':['בַּזְּמַן','arriver à l’heure',1],'לחזור':['הַבַּיְתָה','rentrer à la maison',1],'לקום':['מֻקְדָּם','se lever tôt',1],'לשבת':['בְּבֵית קָפֶה','s’asseoir dans un café',1],
'לנסע':['לְחֵיפָה','aller à Haïfa (en véhicule)',1],'לבשל':['אֲרוּחַת עֶרֶב','préparer le dîner',1],'לשלח':['הוֹדָעָה','envoyer un message',1],'להתחיל':['אֶת הָעֲבוֹדָה','commencer le travail',1],
'לסים':['אֶת הָעֲבוֹדָה','terminer le travail',1],'להמשיך':['לַעֲבֹד','continuer à travailler',1],'להביא':['קָפֶה','apporter du café',1],'לפתח':['אֶת הַדֶּלֶת','ouvrir la porte',1],
'לספר':['סִפּוּר','raconter une histoire',1],'לבקש':['עֶזְרָה','demander de l’aide',1],'לחכות':['לָאוֹטוֹבּוּס','attendre le bus',1],'לעזור':['לְחָבֵר','aider un ami',1],
'להזמין':['שֻׁלְחָן','réserver une table',1],'לשכח':['אֶת הַמַּפְתֵּחַ','oublier la clé',1],'למכר':['אֶת הַמְּכוֹנִית','vendre la voiture',1],'לסדר':['אֶת הַחֶדֶר','ranger la chambre',1],
'לנקות':['אֶת הַבַּיִת','nettoyer la maison',1],'ללבש':['חֻלְצָה לְבָנָה','porter une chemise blanche',1],'לבחור':['מַתָּנָה','choisir un cadeau',1],'להיכנס':['לַמִּשְׂרָד','entrer dans le bureau',1],
'להתקשר':['לַלָּקוֹחַ','appeler le client',1],'להסביר':['אֶת הַבְּעָיָה','expliquer le problème',1],'לבקר':['אֶת הַהוֹרִים','rendre visite aux parents',1],'להצליח':['בַּמִּבְחָן','réussir l’examen',1],
'לתכנן':['אֶת הַפְּרוֹיֶקְט','planifier le projet',1],'לארגן':['פְּגִישָׁה','organiser une réunion',1],'לעדכן':['אֶת הָאֲתָר','mettre à jour le site',1]};
/* impératif : à un homme, à une femme, à plusieurs personnes. Toutes les formes sont attestées (corpus vocalisé ou UniMorph). */
const CJ_IMP={'לבוא':'בּוֹא בּוֹאִי בּוֹאוּ','ללכת':'לֵךְ לְכִי לְכוּ','לשבת':'שֵׁב שְׁבִי שְׁבוּ','לתת':'תֵּן תְּנִי תְּנוּ','לקחת':'קַח קְחִי קְחוּ','לדבר':'דַּבֵּר דַּבְּרִי דַּבְּרוּ','לספר':'סַפֵּר סַפְּרִי סַפְּרוּ','לחכות':'חַכֵּה חַכִּי חַכּוּ','לכתב':'כְּתֹב כִּתְבִי כִּתְבוּ','לקרא':'קְרָא קִרְאִי קִרְאוּ','לשמע':'שְׁמַע שִׁמְעִי שִׁמְעוּ','לפתח':'פְּתַח פִּתְחִי פִּתְחוּ','לשלח':'שְׁלַח שִׁלְחִי שִׁלְחוּ','לקום':'קוּם קוּמִי קוּמוּ','להמשיך':'הַמְשֵׁךְ הַמְשִׁיכִי הַמְשִׁיכוּ','להתחיל':'הַתְחֵל הַתְחִילִי הַתְחִילוּ','להיכנס':'הִכָּנֵס הִכָּנְסִי הִכָּנְסוּ','לשאול':'שְׁאַל שַׁאֲלִי שַׁאֲלוּ','לצאת':'צֵא צְאִי צְאוּ','להביא':'הָבֵא הָבִיאִי הָבִיאוּ','להזמין':'הַזְמֵן הַזְמִינִי הַזְמִינוּ','להסביר':'הַסְבֵּר הַסְבִּירִי הַסְבִּירוּ','לעזור':'עֲזֹר עִזְרִי עִזְרוּ'};
const CJ_T={p:['présent','au présent'],a:['passé','au passé'],f:['futur','au futur'],n:['infinitif','à l’infinitif'],i:['impératif','à l’impératif'],b:['binyan','']};
/* personnes : [pronom, français, genre, nombre] */
const CJ_P={p:[['הוּא','il','m','s'],['הִיא','elle','f','s'],['הֵם','ils','m','p'],['הֵן','elles','f','p']],
 a:[['אֲנִי','je','','s'],['אַתָּה','tu (à un homme)','m','s'],['אַתְּ','tu (à une femme)','f','s'],['הוּא','il','m','s'],['הִיא','elle','f','s'],['אֲנַחְנוּ','nous','','p'],['אַתֶּם','vous (à des hommes)','m','p'],['אַתֶּן','vous (à des femmes)','f','p'],['הֵם','ils','m','p']],
 f:[['אֲנִי','je','','s'],['אַתָּה','tu (à un homme)','m','s'],['אַתְּ','tu (à une femme)','f','s'],['הוּא','il','m','s'],['הִיא','elle','f','s'],['אֲנַחְנוּ','nous','','p'],['אַתֶּם','vous','','p'],['הֵם','ils','','p']],
 i:[['','à un homme','m','s'],['','à une femme','f','s'],['','à plusieurs personnes','','p']]};

let _CJV=null;
/* verbes utilisables : contexte écrit, conjugaison complète, dans l'ordre de priorité */
function cjVerbs(){if(_CJV&&_CJV.d===DICO)return _CJV.l;const D=dicoBuild(),l=Object.keys(CJX).map(k=>D.vmap.get(k)).filter(e=>e&&e.pres&&e.c).map(e=>({k:e.k,he:e.he,fr:e.fr,x:CJX[e.k],b:cjBin(e),lv:e.xlv||'faux',n:e.n||e.xn,
    p:e.pres.map(x=>x[0]),a:conjPast(e.c).map(x=>x[0]).slice(0,9),f:conjFut(e.c).map(x=>x[0]),i:CJ_IMP[e.k]?CJ_IMP[e.k].split(' '):null}));_CJV={d:DICO,l};return l}
/* temps déjà étudiés, d'après le niveau en cours (même règle que le prof) */
function cjTemps(){const lv=levelNow(),n=((LESSONS.filter(l=>S.done[l.id]).pop())||{}).n||0;return!lv||lv==='debutant'||(lv==='faux'&&n<44)?['p']:lv==='faux'||lv==='inter'?['p','a']:['p','a','f']}
/* cible : {k verbe, t temps, i personne}. Propositions : autres personnes du même temps, puis même personne à un autre temps ; toutes différentes à l'écrit vocalisé */
const cjDist=(v,t,i,T)=>{const a=v[t][i],o=[],add=x=>{if(x&&x!==a&&!o.includes(x))o.push(x)};
  if(t==='p')v.p.forEach(add);else{shuffle(v[t]).slice(0,2).forEach(add);const P=CJ_P[t][i][0];T.filter(z=>z!==t&&CJ_P[z]).forEach(z=>{const j=CJ_P[z].findIndex(y=>y[0]===P);if(j>=0)add(v[z][j])});shuffle(v[t]).forEach(add)}return o.slice(0,3)};
const cjPhr=(v,t,p)=>{const w=v.x[2]&&t==='a'?'אֶתְמוֹל ':v.x[2]&&t==='f'?'מָחָר ':'';return w+p+' ___ '+v.x[0]+'.'};
const cjFr=(v,t,p)=>`${CJ_T[t][0][0].toUpperCase()+CJ_T[t][0].slice(1)} · ${p} · « ${v.x[1]} »`;
function cjMk(v,t,i,T,o={}){
  const a=v[t][i],P=CJ_P[t][i],s=cjPhr(v,t,P[0]),q={t:'fill',f:{s,a,fr:cjFr(v,t,P[1])},cj:{k:v.k,t,i},nikf:1};
  if(t==='p'){q.fix='grid';q.opts=v.p.map(x=>({txt:x,ok:x===a}));if(new Set(v.p).size<4){q.fix='order';q.opts=[...new Set(v.p)].map(x=>({txt:x,ok:x===a}))}}
  else{q.fix='order';q.opts=shuffle([a,...cjDist(v,t,i,T)]).map(x=>({txt:x,ok:x===a}))}
  if(o.base){q.base=o.base;q.lab=o.lab}
  return q}
const cjOk=(v,t)=>v[t]?v[t].map((_,i)=>i).filter(i=>!cjNv(v.k,t+i)&&CJ_P[t][i]):[];
const pick1=a=>a[Math.floor(Math.random()*a.length)];
/* une question sur un verbe ; k = forme, personne, temps, infinitif, impératif, binyan */
function cjQ(v,kind,T){
  const t=pick1(T.filter(x=>cjOk(v,x).length))||'p',ok=cjOk(v,t);if(!ok.length)return null;const i=pick1(ok);
  if(kind==='pers'){const j=pick1(ok.filter(x=>x!==i&&v[t][x]!==v[t][i]));if(j==null)return null;return cjMk(v,t,i,T,{base:cjPhr(v,t,CJ_P[t][j][0]).replace('___',v[t][j]),lab:'Change la personne : « '+CJ_P[t][i][1]+' »'})}
  if(kind==='temps'){const z=T.filter(x=>x!==t&&cjOk(v,x).length);if(!z.length)return null;const u=pick1(z),P=CJ_P[t][i][0],j=cjOk(v,u).find(x=>CJ_P[u][x][0]===P);if(j==null)return null;return cjMk(v,t,i,T,{base:cjPhr(v,u,P).replace('___',v[u][j]),lab:'Mets la phrase '+CJ_T[t][1]})}
  if(kind==='inf'){if(v.k==='יכול'||v.k==='לרצות')return null;const o=shuffle([v.p[0],v.a[3],v.p[1]].filter((x,n,a)=>a.indexOf(x)===n&&x!==v.he)),fem=Math.random()<.5;return{t:'fill',f:{s:(fem?'הִיא רוֹצָה':'הוּא רוֹצֶה')+' ___ '+v.x[0]+'.',a:v.he,fr:(fem?'Elle':'Il')+' veut… « '+v.x[1]+' »'},cj:{k:v.k,t:'n',i:0},fix:'order',nikf:1,lab:'Après « vouloir », le verbe est à l’infinitif',opts:shuffle([v.he,...o]).map(x=>({txt:x,ok:x===v.he}))}}
  if(kind==='imp'){if(!v.i)return null;const n=Math.floor(Math.random()*3),a=v.i[n],o=[...v.i.filter(x=>x!==a),v.p[n]].filter(x=>x!==a);return{t:'fill',f:{s:'___ '+v.x[0]+', בְּבַקָּשָׁה.',a,fr:'Impératif · '+CJ_P.i[n][1]+' · « '+v.x[1]+' »'},cj:{k:v.k,t:'i',i:n},fix:'order',nikf:1,lab:'Demande-le '+CJ_P.i[n][1],opts:shuffle([a,...o]).map(x=>({txt:x,ok:x===a}))}}
  if(kind==='bin')return{t:'lire',lab:'À quelle famille (binyan) appartient ce verbe ?',big:v.he,item:{id:null,he:v.he,fr:v.fr+' · '+CJ_BIN[v.b][1],tr:''},cj:{k:v.k,t:'b',i:0},optHe:1,opts:Object.keys(CJ_BIN).map(b=>({txt:CJ_BIN[b][0],ok:b===v.b}))};
  return cjMk(v,t,i,T)}
/* choix des verbes : verbes ratés d'abord, puis verbes des leçons vues, puis verbes courants */
function cjPick(n,only){const L=cjVerbs(),V=ped().vb,vu=v=>v.lv==='faux'&&(!v.n||v.n<=((LESSONS.filter(l=>S.done[l.id]).pop())||{n:6}).n),rec=new Set((ped().rec||[]).filter(x=>x[0]==='c').map(x=>x.split(':')[1]));
  if(only)return L.filter(v=>v.k===only);
  const w=v=>{const x=V[v.k];return(x&&x[0]>x[1]?4:x&&x[0]?2:0)+(vu(v)?1:0)-(rec.has(v.k)?1.5:0)+Math.random()*.9};
  const base=L.filter(vu).length>=8?L:L.slice(0,16);return base.map(v=>[w(v),v]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1])}
function cjQs(n,T,only){
  T=(T&&T.length?T:cjTemps());const TT=T.filter(x=>'paf'.includes(x)),lv=levelNow(),haut=lv==='interplus'||lv==='avance'||lv==='plus',kinds=['forme','forme','pers','pers'];
  if(TT.length>1)kinds.push('temps','temps');if(!T.includes('i')||TT.length)kinds.push('inf');if(T.includes('i')||(haut&&T.length===3))kinds.push('imp');if(haut)kinds.push('bin');
  const V=cjPick(n,only),out=[],sig=new Set();if(!V.length)return out;
  for(let k=0;out.length<n&&k<n*12;k++){const v=V[k%V.length],kd=TT.length?kinds[(k+out.length)%kinds.length]:'imp',q=cjQ(v,kd,TT.length?TT:['p']);if(!q||q.opts.length<3)continue;const s=pedSig(q)+kd;if(sig.has(s))continue;sig.add(s);
    /* à partir de 8 réussites sur 10, une question sur trois s'écrit au clavier */
    if(q.t==='fill'&&pedPctO('cjg')>=80&&out.length%3===2){const w=Object.assign(mkTypeFill(q.f),{cj:q.cj,base:q.base,lab:q.lab});out.push(w)}else out.push(q)}
  return out}
/* explication d'une erreur de conjugaison : la forme choisie, puis la forme attendue */
function cjExpl(q,txt){const c=q.cj,v=cjVerb(c.k);if(!v)return'';
  if(c.t==='b')return`Ce verbe est un ${CJ_BIN[v.b][1]} : ${CJ_BIN[v.b][2]}.`;
  if(c.t==='n')return'Après « vouloir », « pouvoir » ou « devoir », l’hébreu met l’infinitif, qui commence par ל.';
  const P=CJ_P[c.t][c.i],sj=P[0]?`Le sujet est ${P[0]}`:'Tu t’adresses '+P[1];let o=null;
  ['p','a','f','i'].forEach(t=>{if(!v[t])return;v[t].forEach((x,i)=>{if(!o&&CJ_P[t][i]&&x===txt)o=[t,i]});});if(!o&&txt)['p','a','f','i'].forEach(t=>v[t]&&v[t].forEach((x,i)=>{if(!o&&CJ_P[t][i]&&normT(x)===normT(txt)&&x!==v[c.t][c.i])o=[t,i]}));
  if(c.t==='p'){const g=P[2]==='f'?'féminin':'masculin',n=P[3]==='p'?'pluriel':'singulier';return`${sj}, ${g} ${n} : le verbe au présent s’accorde avec le sujet.`}
  const ch=o?(o[0]!==c.t?`Tu as choisi une forme du ${CJ_T[o[0]][0]}. `:`Tu as choisi la forme de « ${CJ_P[o[0]][o[1]][1].replace(/ \(.*/,'')} ». `):'';
  return ch+(c.t==='a'?`${sj} : au passé, la personne se lit à la fin du verbe.`:c.t==='f'?`${sj} : au futur, la personne se lit au début du verbe (et à la fin pour « tu » au féminin et le pluriel).`:`${sj} : l’impératif a trois formes.`)}
/* type d'erreur d'une question de conjugaison */
function cjErr(q,txt){const c=q.cj;if(c.t==='p'){const v=cjVerb(c.k),j=v?v.p.indexOf(txt):-1;if(j>=0){const a=CJ_P.p[c.i],b=CJ_P.p[j];return a[3]!==b[3]?'nombre':'genre'}}return'conj'}

/* ---------- écran ---------- */
let CJ_V='';
function rConj(){const T=S.set.cjT&&S.set.cjT.length?S.set.cjT:cjTemps(),L=cjVerbs(),W=Object.entries(ped().vb).filter(([k,x])=>x[0]>x[1]&&CJX[k]).sort((a,b)=>b[1][0]-a[1][0]).slice(0,6).map(x=>L.find(v=>v.k===x[0])).filter(Boolean);
  return`<div class="stack"><div class="top"><a class="back" href="#/reviser">‹ Réviser</a><h1>Conjuguer en contexte</h1></div>
  <section class="card stack"><p>Des verbes de tous les jours dans une phrase : trouve la forme, change la personne, change le temps.</p>
  <fieldset class="cjt"><legend>Temps à travailler</legend>${['p','a','f','i'].map(t=>`<label class="chk"><input type="checkbox" name="cj-t" value="${t}" ${T.includes(t)?'checked':''}><span>${CJ_T[t][0][0].toUpperCase()+CJ_T[t][0].slice(1)}</span></label>`).join('')}</fieldset>
  <label class="ped-a"><span>Verbe</span><select id="cj-v"><option value="">Plusieurs verbes</option>${L.slice().sort((a,b)=>a.fr.localeCompare(b.fr,'fr')).map(v=>`<option value="${v.k}" ${CJ_V===v.k?'selected':''}>${esc(v.fr)} · ${esc(H(v.he))}</option>`).join('')}</select></label>
  <button type="button" class="btn" data-act="cjgo">Commencer (12 questions)</button>
  <p class="muted small">Conseillé pour ton niveau : ${cjTemps().map(t=>CJ_T[t][0]).join(', ')}. Les formes que nos sources ne confirment pas ne sont pas posées.</p></section>
  ${W.length?`<section class="card stack"><h2>Verbes à reprendre</h2><div class="cj-w">${W.map(v=>`<button type="button" class="chip-l" data-act="cjone" data-k="${v.k}">${heHtml(v.he)}<span>${esc(v.fr)}</span></button>`).join('')}</div></section>`:''}
  <details class="card"><summary>Les sept familles de verbes (binyanim)</summary><div class="stack">${Object.entries(CJ_BIN).map(([b,x])=>{const l=[...L,...CJ_PV].filter(v=>v.b===b).slice(0,3);return`<p><b class="he" lang="he" dir="rtl">${x[0]}</b> <span class="muted">${x[1]}</span> : ${esc(x[2])}.<br><span class="small">Exemples : ${l.map(v=>`<span class="he" lang="he" dir="rtl">${esc(H(v.he))}</span> ${esc(v.fr.split(',')[0])}`).join(' · ')}</span></p>`}).join('')}
    <p class="small">Le pou’al et le houf’al sont des passifs : on les rencontre surtout au présent (מֻזְמָן, « invité »), au passé et au futur. Ils n’ont pas d’infinitif ni d’impératif courants. L’actif dit « qui fait » : הִזְמַנּוּ « nous avons invité » ; le passif dit « à qui cela arrive » : הֻזְמַנּוּ « nous avons été invités ».</p></div></details>
  <details class="card"><summary>Les passifs : pou’al et houf’al</summary><div class="stack">${CJ_PV.map(cjTab).join('')}</div></details>
  <button type="button" class="btn ghost" data-act="cjpass">S’entraîner aux passifs (12 questions)</button>
  <a class="btn ghost" href="#/dico">Voir toutes les conjugaisons dans le dictionnaire</a></div>`}
/* tableau d’un verbe passif */
function cjTab(v){const bloc=(t,n)=>`<p class="small"><b>${n}</b></p><ul class="cj-tab">${v[t].map((x,i)=>`<li><span class="he" lang="he" dir="rtl">${esc(H(x))}</span> <span class="muted small">${esc(CJ_P[t][i][1])}</span></li>`).join('')}</ul>`;
  return`<details><summary><span class="he" lang="he" dir="rtl">${esc(H(v.he))}</span> ${esc(v.fr)} <span class="muted small">(${esc(CJ_BIN[v.b][1])}, passif de <span class="he" lang="he" dir="rtl">${esc(H(v.act))}</span>)</span></summary>
  <p><span class="he" lang="he" dir="rtl">${esc(H(v.ex[0]))}</span><br><span class="small">${esc(v.ex[1])}</span></p>${bloc('p','Présent')}${bloc('a','Passé')}${bloc('f','Futur')}<p class="muted small">Formes : <a href="${v.src}" target="_blank" rel="noopener">Pealim</a>.</p></details>`}
function cjPass(){startQuiz(cjQsPass(12),{kind:'conj',ref:'',label:'Passifs : pou’al et houf’al'})}
function cjStart(only){const T=S.set.cjT&&S.set.cjT.length?S.set.cjT:cjTemps(),qs=cjQs(12,T,only||CJ_V||null);if(qs.length<4){toast('Pas assez de formes confirmées pour ce choix : ajoute un temps ou change de verbe.');return}startQuiz(qs,{kind:'conj',ref:'',label:'Conjuguer en contexte'})}
document.addEventListener('change',e=>{const t=e.target;if(t.name==='cj-t'){S.set.cjT=[...document.querySelectorAll('input[name=cj-t]:checked')].map(x=>x.value);save()}if(t.id==='cj-v')CJ_V=t.value});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act=cjgo],[data-act=cjone],[data-act=cjpass]');if(!b)return;if(b.dataset.act==='cjpass')cjPass();else cjStart(b.dataset.k)});
