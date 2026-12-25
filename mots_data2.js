/* Univers 2 à 8 (V1.05). Voyelles, genre, pluriel et féminin vérifiés sur Pealim le 25/12/2026 ; phrases construites par les règles de base,
   non relues par un locuteur natif. `ref` : entrée déjà présente dans l'application. */
const PEALIM_N=(n,a)=>n+'-'+a+'/';
/* [clé, ref, hébreu, phonétique, français, « un X », « le X », genre, article+mot, phon. avec article, pluriel, phon., fiche] */
const mN=(k,ref,he,tr,fr,un,le,g,art,atr,pl,ptr,src,o)=>Object.assign({k,ref,he,tr,fr,un,le,g,art:[art,atr],pl:pl?[pl,ptr]:null,dit:[(g==='f'?'זֹאת ':'זֶה ')+he+'.',(g==='f'?'zot ':'zé ')+tr,'C’est '+un+'.'],src},o);
MOTS.home=[
 mN('shulhan','l5-w13','שֻׁלְחָן','shoulh’an','table','une table','la table','m','הַשֻּׁלְחָן','ha-shoulh’an','שֻׁלְחָנוֹת','shoulh’anot','4939-shulchan/'),
 mN('kise','d10-w2','כִּסֵּא','kissé','chaise','une chaise','la chaise','m','הַכִּסֵּא','ha-kissé','כִּסְּאוֹת','kis’ot','3684-kise/'),
 mN('mita','l5-w15','מִטָּה','mita','lit','un lit','le lit','f','הַמִּטָּה','ha-mita','מִטּוֹת','mitot','4728-mita/'),
 mN('delet','d4-w3','דֶּלֶת','dèlèt','porte','une porte','la porte','f','הַדֶּלֶת','ha-dèlèt','דְּלָתוֹת','dlatot','5310-delet/'),
 mN('halon','l5-w5','חַלּוֹן','h’alon','fenêtre','une fenêtre','la fenêtre','m','הַחַלּוֹן','ha-h’alon','חַלּוֹנוֹת','h’alonot','5260-chalon/'),
 mN('menora','kitsurvie-3-20','מְנוֹרָה','menora','lampe','une lampe','la lampe','f','הַמְּנוֹרָה','ha-menora','מְנוֹרוֹת','menorot','5796-menora/'),
 mN('mafteah','maison-0-16','מַפְתֵּחַ','maftéah’','clé','une clé','la clé','m','הַמַּפְתֵּחַ','ha-maftéah’','מַפְתְּחוֹת','maftéh’ot','3521-mafteach/'),
 mN('sefer','l5-w12','סֵפֶר','séfèr','livre','un livre','le livre','m','הַסֵּפֶר','ha-séfèr','סְפָרִים','sfarim','6104-sefer/'),
 mN('kos','kitsurvie-1-2','כּוֹס','kos','verre','un verre','le verre','f','הַכּוֹס','ha-kos','כּוֹסוֹת','kossot','6141-kos/'),
 mN('tsalahat','kitsurvie-1-4','צַלַּחַת','tsalah’at','assiette','une assiette','l’assiette','f','הַצַּלַּחַת','ha-tsalah’at','צַלָּחוֹת','tsalah’ot','5957-tzalachat/')];
const ART={k:'',note:'Comme un prénom, ce mot se dit souvent sans « le, la ».'};
MOTS.family=[
 mN('aba','d9-w0','אַבָּא','aba','papa','papa','papa','m','אַבָּא','aba','','','4845-aba/',{note:ART.note}),
 mN('ima','d9-w1','אִמָּא','ima','maman','maman','maman','f','אִמָּא','ima','','','4844-ima/',{note:ART.note}),
 mN('ah','d9-w4','אָח','ah’','frère','un frère','le frère','m','הָאָח','ha-ah’','אַחִים','ah’im','4113-ach/'),
 mN('ahot','d9-w5','אָחוֹת','ah’ot','sœur','une sœur','la sœur','f','הָאָחוֹת','ha-ah’ot','אֲחָיוֹת','ah’ayot','4120-achot/'),
 mN('ben','d9-w2','בֵּן','bén','fils','un fils','le fils','m','הַבֵּן','ha-bén','בָּנִים','banim','2665-ben/'),
 mN('bat','d9-w3','בַּת','bat','fille (de quelqu’un)','une fille','la fille','f','הַבַּת','ha-bat','בָּנוֹת','banot','2666-bat/'),
 mN('saba','d9-w6','סַבָּא','saba','grand-père','papi','papi','m','סַבָּא','saba','','','5720-saba/',{note:ART.note}),
 mN('savta','d9-w7','סַבְתָּא','savta','grand-mère','mamie','mamie','f','סַבְתָּא','savta','','','5721-savta/',{note:ART.note}),
 mN('tinok','vocaguil-0-24','תִּינוֹק','tinok','bébé','un bébé','le bébé','m','הַתִּינוֹק','ha-tinok','תִּינוֹקוֹת','tinokot','6170-tinok/'),
 mN('yeled','d9-w8','יֶלֶד','yèlèd','garçon, enfant','un garçon','le garçon','m','הַיֶּלֶד','ha-yèlèd','יְלָדִים','yeladim','2650-yeled/')];
MOTS.animals=[
 mN('kelev','d6-w4','כֶּלֶב','kèlèv','chien','un chien','le chien','m','הַכֶּלֶב','ha-kèlèv','כְּלָבִים','klavim','3483-kelev/'),
 mN('hatul','l42-w12','חָתוּל','h’atoul','chat','un chat','le chat','m','הֶחָתוּל','hè-h’atoul','חֲתוּלִים','h’atoulim','4673-chatul/'),
 mN('sus','d5-w3','סוּס','sous','cheval','un cheval','le cheval','m','הַסּוּס','ha-sous','סוּסִים','soussim','5041-sus/'),
 mN('para','animaux-0-55','פָּרָה','para','vache','une vache','la vache','f','הַפָּרָה','ha-para','פָּרוֹת','parot','5799-para/'),
 mN('dag','d4-w1','דָּג','dag','poisson','un poisson','le poisson','m','הַדָּג','ha-dag','דָּגִים','dagim','4787-dag/'),
 mN('tsipor','animaux-0-39','צִפּוֹר','tsipor','oiseau','un oiseau','l’oiseau','f','הַצִּפּוֹר','ha-tsipor','צִפֳּרִים','tsiporim','4199-tzipor/',{note:'Féminin en hébreu, et pluriel en ־ִים.'}),
 mN('arye','animaux-0-34','אַרְיֵה','aryé','lion','un lion','le lion','m','הָאַרְיֵה','ha-aryé','אֲרָיוֹת','arayot','6231-arye/'),
 mN('pil','animaux-0-29','פִּיל','pil','éléphant','un éléphant','l’éléphant','m','הַפִּיל','ha-pil','פִּילִים','pilim','5506-pil/'),
 mN('kivsa','animaux-0-12','כִּבְשָׂה','kivsa','brebis','une brebis','la brebis','f','הַכִּבְשָׂה','ha-kivsa','כְּבָשִׂים','kvassim','5193-kivsa/'),
 mN('arnav','','אַרְנָב','arnav','lapin','un lapin','le lapin','m','הָאַרְנָב','ha-arnav','אַרְנָבִים','arnavim','5311-arnav/')];
MOTS.body=[
 mN('rosh','vocacorps-0-46','רֹאשׁ','rosh','tête','une tête','la tête','m','הָרֹאשׁ','ha-rosh','רָאשִׁים','rashim','3327-rosh/'),
 mN('yad','l33-w17','יָד','yad','main','une main','la main','f','הַיָּד','ha-yad','יָדַיִם','yadayim','4085-yad/'),
 mN('regel','i20-w18','רֶגֶל','règèl','jambe, pied','une jambe','la jambe','f','הָרֶגֶל','ha-règèl','רַגְלַיִם','raglayim','3168-regel/'),
 mN('ayin','vocaoptique-0-125','עַיִן','ayin','œil','un œil','l’œil','f','הָעַיִן','ha-ayin','עֵינַיִם','einayim','5022-ayin/'),
 mN('ozen','i20-w4','אוֹזֶן','ozèn','oreille','une oreille','l’oreille','f','הָאוֹזֶן','ha-ozèn','אָזְנַיִם','oznayim','3203-ozen/'),
 mN('af','vocacorps-0-4','אַף','af','nez','un nez','le nez','m','הָאַף','ha-af','אַפִּים','apim','5868-af/'),
 mN('pe','vocacorps-0-40','פֶּה','pè','bouche','une bouche','la bouche','m','הַפֶּה','ha-pè','פִּיּוֹת','piyot','6010-pe/'),
 mN('shen','2lettres-0-91','שֵׁן','shén','dent','une dent','la dent','f','הַשֵּׁן','ha-shén','שִׁנַּיִם','shinayim','5719-shen/'),
 mN('etsba','vocacorps-0-5','אֶצְבַּע','ètsba','doigt','un doigt','le doigt','f','הָאֶצְבַּע','ha-ètsba','אֶצְבָּעוֹת','ètsbaot','4871-etzba/'),
 mN('lev','vocacorps-0-27','לֵב','lév','cœur','un cœur','le cœur','m','הַלֵּב','ha-lév','לְבָבוֹת','levavot','4353-lev/')];
MOTS.places=[
 mN('bayit','l11-w4','בַּיִת','bayit','maison','une maison','la maison','m','הַבַּיִת','ha-bayit','בָּתִּים','batim','4444-bayit/'),
 mN('rehov','vocaroute-0-53','רְחוֹב','reh’ov','rue','une rue','la rue','m','הָרְחוֹב','ha-reh’ov','רְחוֹבוֹת','reh’ovot','3653-rechov/'),
 mN('hanut','l9-w10','חֲנוּת','h’anout','magasin','un magasin','le magasin','f','הַחֲנוּת','ha-h’anout','חֲנֻיּוֹת','h’anouyot','4786-chanut/'),
 mN('gan','d4-w0','גַּן','gan','jardin','un jardin','le jardin','m','הַגַּן','ha-gan','גַּנִּים','ganim','2656-gan/'),
 mN('yam','d2-w3','יָם','yam','mer','la mer','la mer','m','הַיָּם','ha-yam','יַמִּים','yamim','4137-yam/'),
 mN('ir','d7-w1','עִיר','ir','ville','une ville','la ville','f','הָעִיר','ha-ir','עָרִים','arim','3819-ir/'),
 mN('tahana','mekomote-0-42','תַּחֲנָה','tah’ana','station, arrêt','une station','la station','f','הַתַּחֲנָה','ha-tah’ana','תַּחֲנוֹת','tah’anot','5127-tachana/'),
 mN('otobus','l5-w7','אוֹטוֹבּוּס','otobous','bus','un bus','le bus','m','הָאוֹטוֹבּוּס','ha-otobous','אוֹטוֹבּוּסִים','otobousim','6854-otobus/'),
 mN('mekhonit','l5-w6','מְכוֹנִית','mekhonit','voiture','une voiture','la voiture','f','הַמְּכוֹנִית','ha-mekhonit','מְכוֹנִיּוֹת','mekhoniyot','4661-mechonit/'),
 mN('rakevet','l4-w12','רַכֶּבֶת','rakévèt','train','un train','le train','f','הָרַכֶּבֶת','ha-rakévèt','רַכָּבוֹת','rakavot','3300-rakevet/')];
/* couleurs : accord au masculin et au féminin sur des noms déjà vus */
const mC=(k,ref,he,tr,fr,fhe,ftr,nm,nmtr,nmfr,nf,nftr,nffr,src,teinte)=>({k,ref,he,tr,fr,un:fr,le:fr,g:'adj',f:[fhe,ftr],teinte,src,dit:[nm+' '+he+'.',nmtr+' '+tr,nmfr+'.'],dit2:[nf+' '+fhe+'.',nftr+' '+ftr,nffr+'.']});
MOTS.colors=[
 mC('adom','l35-w3','אָדוֹם','adom','rouge','אֲדֻמָּה','adouma','הַתַּפּוּחַ','ha-tapouah’','La pomme est rouge','הָעַגְבָנִיָּה','ha-agvaniya','La tomate est rouge','3487-adom/','#D8363A'),
 mC('kahol','l35-w0','כָּחוֹל','kah’ol','bleu','כְּחֻלָּה','kh’oula','הַיָּם','ha-yam','La mer est bleue','הַדֶּלֶת','ha-dèlèt','La porte est bleue','3477-kachol/','#2F6FD6'),
 mC('yarok','l35-w6','יָרוֹק','yarok','vert','יְרֻקָּה','yerouka','הַגַּן','ha-gan','Le jardin est vert','הַכּוֹס','ha-kos','Le verre est vert','3479-yarok/','#3E9B4F'),
 mC('tsahov','l35-w5','צָהוֹב','tsahov','jaune','צְהֻבָּה','tsehouba','הַתַּפּוּחַ','ha-tapouah’','La pomme est jaune','הַבָּנָנָה','ha-banana','La banane est jaune','3476-tzahov/','#F4C91F'),
 mC('lavan','l35-w2','לָבָן','lavan','blanc','לְבָנָה','levana','הֶחָלָב','hè-h’alav','Le lait est blanc','הַגְּבִינָה','ha-guevina','Le fromage est blanc','3333-lavan/','#FFFFFF'),
 mC('shahor','l35-w1','שָׁחוֹר','shah’or','noir','שְׁחֹרָה','sheh’ora','הַקָּפֶה','ha-kafé','Le café est noir','הַצִּפּוֹר','ha-tsipor','L’oiseau est noir','3481-shachor/','#1C1C22'),
 mC('katom','l35-w8','כָּתוֹם','katom','orange','כְּתֻמָּה','ktouma','הֶחָתוּל','hè-h’atoul','Le chat est orange','הַדֶּלֶת','ha-dèlèt','La porte est orange','4322-katom/','#EF7D1A'),
 mC('varod','l35-w4','וָרוֹד','varod','rose','וְרֻדָּה','vrouda','הַדָּג','ha-dag','Le poisson est rose','הַכִּבְשָׂה','ha-kivsa','La brebis est rose','3603-varod/','#EE8FB5'),
 mC('hum','tseva-0-4','חוּם','h’oum','marron','חוּמָה','h’ouma','הַכֶּלֶב','ha-kèlèv','Le chien est marron','הַפָּרָה','ha-para','La vache est marron','4321-chum/','#7B4A2A'),
 mC('afor','tseva-0-6','אָפוֹר','afor','gris','אֲפֹרָה','afora','הַפִּיל','ha-pil','L’éléphant est gris','הַמְּכוֹנִית','ha-mekhonit','La voiture est grise','3482-afor/','#8D939C')];
/* actions : présent, masculin et féminin */
const mV=(k,ref,he,tr,fr,fhe,ftr,il,src)=>({k,ref,he,tr,fr,un:fr,le:fr,g:'v',f:[fhe,ftr],src,il,dit:['הוּא '+he+'.','hou '+tr,'Il '+il+'.'],dit2:['הִיא '+fhe+'.','hi '+ftr,'Elle '+il+'.']});
MOTS.actions=[
 mV('okhel','l7-v2-0','אוֹכֵל','okhel','manger','אוֹכֶלֶת','okhèlèt','mange','30-leechol/'),
 mV('shote','l7-v3-0','שׁוֹתֶה','shoté','boire','שׁוֹתָה','shota','boit','31-lishtot/'),
 mV('yashen','','יָשֵׁן','yashén','dormir','יְשֵׁנָה','yeshéna','dort','860-lishon/'),
 mV('kore','l2-v0-0','קוֹרֵא','koré','lire','קוֹרֵאת','korét','lit','13-likro/'),
 mV('kotev','l2-v1-0','כּוֹתֵב','kotév','écrire','כּוֹתֶבֶת','kotévèt','écrit','1-lichtov/'),
 mV('holekh','l7-v4-0','הוֹלֵךְ','holékh','marcher, aller','הוֹלֶכֶת','holékhèt','marche','7-lalechet/'),
 mV('rats','','רָץ','rats','courir','רָצָה','ratsa','court','11-larutz/'),
 mV('yoshev','l2-v2-0','יוֹשֵׁב','yoshév','être assis','יוֹשֶׁבֶת','yoshèvèt','est assis','9-lashevet/'),
 mV('medaber','l7-v7-0','מְדַבֵּר','medabér','parler','מְדַבֶּרֶת','medabérèt','parle','2-ledaber/'),
 mV('shar','l30-v0-0','שָׁר','shar','chanter','שָׁרָה','shara','chante','5-lashir/')];
MOTS.actions[7].dit2[2]='Elle est assise.';
/* seuls les mots absents de l'application sont ajoutés au vocabulaire */
Object.values(MOTS).forEach(l=>l.forEach(w=>{if(!w.ref&&!ITEMS[motsId(w)])reg(motsId(w),w.he,w.fr,w.tr,'word','mots')}));
