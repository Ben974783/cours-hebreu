/* Niveau Intermédiaire : contenu des leçons (d'après les PDF « À cours d'hébreu · Intermédiaires »).
   Hébreu et vocabulaire : repris des PDF. Traductions françaises des textes et des consignes : rédigées pour l'app, à valider.
   Format d'une leçon :
   {id,n,title,he,text:[[he,fr]],dialogue:[[qui,he,fr]],words:[[he,fr,formes?]],phrases:[[he,fr]],grammar:{t,html,table?},
    verbs:{pres:[[inf,fr,ms,fs,mp,fp]],past:[[inf,fr,[9 formes]]],note?},fills:[{s,a,o:[3],fr}],qs:[[he,fr]],roots:[…]} */
const INTER_MODULES=[
 {n:1,t:'Premières leçons',sub:'À l’hôtel, il s’en moque, vers toi, rendez-vous, les racines',lessons:['i1','i2','i3','i4','i5']},
 {n:2,t:'Leçons 6 à 10',sub:'En préparation',lessons:['i6','i7','i8','i9','i10']},
 {n:3,t:'Leçons 11 à 15',sub:'En préparation',lessons:['i11','i12','i13','i14','i15']},
 {n:4,t:'Leçons 16 à 20',sub:'En préparation',lessons:['i16','i17','i18','i19','i20']}];
const INTER_PAST_LAB=['je','tu (m.)','tu (f.)','il','elle','nous','vous (m.)','vous (f.)','ils / elles'];
const INTER_PRES_LAB=['m. sing.','f. sing.','m. plur.','f. plur.'];

const INTER=[
{id:'i1',n:1,title:'À l’hôtel',he:'בַּמָּלוֹן',
 text:[
  ['אֱיָּיל מַזְמִין חֶדֶר בְּמָלוֹן בְּתֵל אָבִיב. הוּא מִתְקַשֵּׁר לַמָּלוֹן וּמְדַבֵּר עִם הַפָּקִיד בַּקַּבָּלָה וּמְבַקֵּשׁ מִמֶּנּוּ לְהַזְמִין חֶדֶר שֶׁפּוֹנֶה לַיָּם. הַפָּקִיד עוֹנֶה בַּטֶּלֶפוֹן וְאוֹמֵר לוֹ שֶׁהַמָּלוֹן בִּתְפוּסָה מְלֵאָה, זֹאת אוֹמֶרֶת שֶׁכָּל הַחֲדָרִים בַּמָּלוֹן תְּפוּסִים. ״אוֹי כַּמָּה חֲבָל!״ אוֹמֵר אֱיָּיל וּמְנַסֶּה לְהִתְקַשֵּׁר לְמָלוֹן אַחֵר בְּתֵל אָבִיב. הַפָּקִיד שָׁם עוֹנֶה וְאוֹמֵר לוֹ שֶׁיֵּשׁ חֲדָרִים פְּנוּיִים בַּמָּלוֹן. הוּא שָׂמֵחַ וּמַזְמִין מִיָּיד חֶדֶר שֶׁפּוֹנֶה לַיָּם.',
   'Eyal réserve une chambre dans un hôtel à Tel-Aviv. Il téléphone à l’hôtel, parle avec l’employé de la réception et lui demande de réserver une chambre qui donne sur la mer. L’employé répond au téléphone et lui dit que l’hôtel est complet, c’est-à-dire que toutes les chambres de l’hôtel sont occupées. « Oh, comme c’est dommage ! » dit Eyal, et il essaie d’appeler un autre hôtel à Tel-Aviv. L’employé de là-bas répond et lui dit qu’il y a des chambres libres dans l’hôtel. Il est content et réserve aussitôt une chambre qui donne sur la mer.'],
  ['אֱיָּיל מַגִּיעַ לַקַּבָּלָה בַּמָּלוֹן וְרוֹצֶה לְקַבֵּל אֶת הַמַּפְתְּחוֹת שֶׁל הַחֶדֶר. הוּא מְחַכֶּה וּמְחַכֶּה וְהוּא לֹא יָכוֹל לְדַבֵּר עִם הַפָּקִיד כִּי הַפָּקִיד עָסוּק עִם אוֹרֵחַ אַחֵר. סוֹף סוֹף הַפָּקִיד פָּנוּי וְהוּא יָכוֹל לַעֲזוֹר לְאֱיָּיל.',
   'Eyal arrive à la réception de l’hôtel et veut récupérer les clés de la chambre. Il attend et attend, et il ne peut pas parler à l’employé parce que celui-ci est occupé avec un autre client. Enfin, l’employé est libre et peut aider Eyal.']],
 dialogue:[
  ['אֱיָּיל','שָׁלוֹם! אֶפְשָׁר בְּבַקָּשָׁה לְקַבֵּל אֶת הַמַּפְתְּחוֹת שֶׁל הַחֶדֶר שֶׁלִּי?','Bonjour ! Puis-je avoir les clés de ma chambre, s’il vous plaît ?'],
  ['הַפָּקִיד','בְּוַדַּאי, עַל שֵׁם מִי הַהַזְמָנָה?','Bien sûr, la réservation est à quel nom ?'],
  ['אֱיָּיל','עַל שֵׁם אֱיָּיל כֹּהֵן.','Au nom d’Eyal Cohen.'],
  ['הַפָּקִיד','הִנֵּה הַמַּפְתְּחוֹת.','Voici les clés.'],
  ['אֱיָּיל','אֶפְשָׁר לְעַשֵּׁן בַּחֶדֶר?','Peut-on fumer dans la chambre ?'],
  ['הַפָּקִיד','לֹא, אִי אֶפְשָׁר לְעַשֵּׁן בַּחֶדֶר.','Non, il est impossible de fumer dans la chambre.'],
  ['אֱיָּיל','בְּסֵדֶר, תּוֹדָה רַבָּה!','D’accord, merci beaucoup !']],
 after:[['בְּתֵל אָבִיב אֱיָּיל אָכַל בְּמִסְעָדוֹת טוֹבוֹת, פָּגַשׁ אֶת כָּל הַחֲבֵרִים שֶׁלּוֹ שָׁם וַאֲפִילּוּ הָלַךְ לִלְמוֹד עִבְרִית.','À Tel-Aviv, Eyal a mangé dans de bons restaurants, a retrouvé tous ses amis là-bas et est même allé apprendre l’hébreu.']],
 words:[
  ['פָּנוּי','Libre','פָּנוּי, פְּנוּיָה, פְּנוּיִים, פְּנוּיוֹת'],['מָלוֹן','Hôtel','מָלוֹן, מְלוֹנוֹת'],['מַפְתֵּחַ','Clé','מַפְתֵּחַ, מַפְתְּחוֹת'],
  ['פָּקִיד','Employé(e)','פָּקִיד, פְּקִידָה, פְּקִידִים, פְּקִידוֹת'],['כִּי','Parce que'],['קַבָּלָה','Réception'],
  ['עָסוּק','Occupé','עָסוּק, עֲסוּקָה, עֲסוּקִים, עֲסוּקוֹת'],['חֶדֶר','Chambre','חֶדֶר, חֲדָרִים'],
  ['אוֹרֵחַ','Invité, client d’hôtel','אוֹרֵחַ, אוֹרַחַת, אוֹרְחִים, אוֹרְחוֹת'],['יָם','Mer'],['שֵׁם','Nom'],
  ['מָלֵא','Plein','מָלֵא, מְלֵאָה, מְלֵאִים, מְלֵאוֹת'],['בְּוַדַּאי','Évidemment'],['תָּפוּס','Pris, occupé','תָּפוּס, תְּפוּסָה, תְּפוּסִים, תְּפוּסוֹת'],
  ['הַזְמָנָה','Réservation'],['אוֹי','Oh ! Mince !'],['הִנֵּה','Voici'],['אַחֵר','Autre','אַחֵר, אַחֶרֶת, אֲחֵרִים, אֲחֵרוֹת'],
  ['אֲפִילּוּ','Même'],['שָׁם','Là-bas']],
 phrases:[
  ['כַּמָּה חֲבָל','Comme c’est dommage'],['בִּתְפוּסָה מְלֵאָה','Au complet'],['עַל שֵׁם מִי הַהַזְמָנָה','À quel nom est la réservation ?'],['זֹאת אוֹמֶרֶת ש','Cela veut dire que…'],
  ['הַכִּיסֵּא הַזֶּה תָּפוּס','Cette chaise est prise.'],
  ['אֲנִי לֹא יְכוֹלָה לִפְגּוֹשׁ אוֹתְךָ כִּי אֲנִי תְּפוּסָה','Je ne peux pas te voir car je suis prise.'],
  ['אֲנִי לֹא יָכוֹל לְדַבֵּר אִיתְּךָ עַכְשָׁיו אֲנִי מְאוֹד עָסוּק','Je ne peux pas te parler maintenant, je suis très occupé.'],
  ['אַתְּ פְּנוּיָה הָעֶרֶב אֲנִי רוֹצֶה לְהַזְמִין אוֹתָךְ לְקוֹלְנוֹעַ','Tu es libre ce soir ? Je veux t’inviter au cinéma.']],
 grammar:{t:'Occupé, libre, pris : quand utilise-t-on פָּנוּי, תָּפוּס, עָסוּק ?',html:'<ul class="plain"><li><b>תָּפוּס</b> : un objet, une place, une personne qui n’est pas disponible (chaise, chambre, ligne).</li><li><b>עָסוּק</b> : une personne occupée par une activité (au travail, avec quelqu’un).</li><li><b>פָּנוּי</b> : libre, disponible (chambre, personne).</li></ul>'},
 verbs:{pres:[['לִפְנוֹת','s’adresser à, se tourner vers','פּוֹנֶה','פּוֹנָה','פּוֹנִים','פּוֹנוֹת'],['לְעַשֵּׁן','fumer','מְעַשֵּׁן','מְעַשֶּׁנֶת','מְעַשְּׁנִים','מְעַשְּׁנוֹת'],['לְנַסּוֹת','essayer','מְנַסֶּה','מְנַסָּה','מְנַסִּים','מְנַסּוֹת'],['לְהַזְמִין','inviter, commander, réserver','מַזְמִין','מַזְמִינָה','מַזְמִינִים','מַזְמִינוֹת']],
  past:[['לֶאֱכוֹל','manger',['אָכַלְתִּי','אָכַלְתָּ','אָכַלְתְּ','אָכַל','אָכְלָה','אָכַלְנוּ','אֲכַלְתֶּם','אֲכַלְתֶּן','אָכְלוּ']],
   ['לִפְגּוֹשׁ','rencontrer',['פָּגַשְׁתִּי','פָּגַשְׁתָּ','פָּגַשְׁתְּ','פָּגַשׁ','פָּגְשָׁה','פָּגַשְׁנוּ','פְּגַשְׁתֶּם','פְּגַשְׁתֶּן','פָּגְשׁוּ']],
   ['לָלֶכֶת','aller',['הָלַכְתִּי','הָלַכְתָּ','הָלַכְתְּ','הָלַךְ','הָלְכָה','הָלַכְנוּ','הֲלַכְתֶּם','הֲלַכְתֶּן','הָלְכוּ']]]},
 fills:[
  {s:'הֵם אַף פַּעַם לֹא ___ בַּחֶדֶר.',a:'מְעַשְּׁנִים',o:['מְעַשֵּׁן','מְעַשֶּׁנֶת','מְעַשְּׁנוֹת'],fr:'Ils ne fument jamais dans la chambre. (fumer)'},
  {s:'הֵם עֲסוּקִים הֵם לֹא ___ לְדַבֵּר אִיתְּךָ.',a:'יְכוֹלִים',o:['יָכוֹל','יְכוֹלָה','יְכוֹלוֹת'],fr:'Ils sont occupés, ils ne peuvent pas te parler. (pouvoir)'},
  {s:'לָמָּה אַתְּ לֹא ___ לְהִתְקַשֵּׁר לְמָלוֹן אַחֵר?',a:'מְנַסָּה',o:['מְנַסֶּה','מְנַסִּים','מְנַסּוֹת'],fr:'Pourquoi n’essaies-tu pas d’appeler un autre hôtel ? (essayer, féminin)'},
  {s:'כְּשֶׁהַפָּקִיד ___ לֶאֱיָיל שֶׁיֵּשׁ חֶדֶר פָּנוּי הוּא מְאוֹד שָׂמַח.',a:'אָמַר',o:['אָמְרָה','אָמַרְתִּי','אָמְרוּ'],fr:'Quand l’employé a dit à Eyal qu’il y avait une chambre libre, il a été très content. (dire)'},
  {s:'כְּשֶׁהִיא הָלְכָה לַקַּבָּלָה, הַפְּקִידָה ___ לָהּ.',a:'עָזְרָה',o:['עָזַר','עָזַרְתִּי','עָזְרוּ'],fr:'Quand elle est allée à la réception, l’employée l’a aidée. (aider)'},
  {s:'הַכִּיסֵּא הַזֶּה ___.',a:'תָּפוּס',o:['פָּנוּי','עָסוּק','פָּתוּחַ'],fr:'Cette chaise est prise.'}],
 qs:[['בְּאֵיזוֹ עִיר אֱיָּיל מַזְמִין חֶדֶר?','Dans quelle ville Eyal réserve-t-il une chambre ?'],['מָה הוּא מְבַקֵּשׁ מֵהַפָּקִיד בַּטֶּלֶפוֹן?','Que demande-t-il à l’employé au téléphone ?'],['לָמָּה הוּא מִתְקַשֵּׁר לְמָלוֹן אַחֵר?','Pourquoi appelle-t-il un autre hôtel ?'],['מָה אֱיָּיל רוֹצֶה לְקַבֵּל בַּקַּבָּלָה?','Que veut recevoir Eyal à la réception ?'],['לָמָּה אֱיָּיל מְחַכֶּה בַּקַּבָּלָה?','Pourquoi Eyal attend-il à la réception ?'],['עַל שֵׁם מִי הַהַזְמָנָה?','À quel nom est la réservation ?'],['אֶפְשָׁר לְעַשֵּׁן בַּחֶדֶר?','Peut-on fumer dans la chambre ?'],['מָה אֱיָּיל לָמַד בְּתֵל אָבִיב?','Qu’a appris Eyal à Tel-Aviv ?'],['אֶת מִי אֱיָּיל פָּגַשׁ בְּתֵל אָבִיב?','Qui Eyal a-t-il rencontré à Tel-Aviv ?']]},

{id:'i2',n:2,title:'Il s’en moque',he:'לֹא אִכְפַּת לוֹ',
 text:[
  ['דָּוִד גָּר עַכְשָׁיו בְּיִשְׂרָאֵל. הוּא מִפָּרִיז בְּצָרְפַת. בְּצָרְפַת הוּא לָמַד קְצָת לִקְרוֹא, לִכְתּוֹב וְגַם לְדַבֵּר עִבְרִית. כָּל בּוֹקֶר הוּא יָצָא מוּקְדָּם מֵהַבַּיִת שֶׁלּוֹ וְהָלַךְ לָאוּלְפָּן לִלְמוֹד. עַכְשָׁיו שֶׁהוּא גָּר בְּיִשְׂרָאֵל, לִפְעָמִים הוּא שׁוֹכֵחַ שֶׁהַחֲנוּיּוֹת בְּיִשְׂרָאֵל סְגוּרוֹת בְּשַׁבָּת אֲבָל הֵן פְּתוּחוֹת בְּיוֹם רִאשׁוֹן. הוּא לֹא רָגִיל, וְהוּא לְאַט לְאַט מִתְרַגֵּל לַחַיִּים הַחֲדָשִׁים שֶׁלּוֹ בָּאָרֶץ.',
   'David vit maintenant en Israël. Il est de Paris, en France. En France, il a appris un peu à lire, à écrire et aussi à parler hébreu. Chaque matin, il sortait tôt de chez lui et allait étudier à l’oulpan. Maintenant qu’il habite en Israël, il oublie parfois que les magasins en Israël sont fermés le shabbat mais ouverts le dimanche. Il n’est pas habitué, et petit à petit il s’habitue à sa nouvelle vie dans le pays.'],
  ['בְּיִשְׂרָאֵל, תָּמִיד כְּשֶׁיֵּשׁ לוֹ הִזְדַּמְּנוּת לְדַבֵּר הוּא מְדַבֵּר. הוּא תָּמִיד מְנַסֶּה כִּי הוּא יוֹדֵעַ שֶׁזֶּה חָשׁוּב. הוּא מַכִּיר הַרְבֵּה חֲבֵרִים יִשְׂרְאֵלִים וְגַם אִיתָּם הוּא מְדַבֵּר בְּעִבְרִית כַּמּוּבָן. הוּא קוֹנֶה כָּל בּוֹקֶר עִיתּוֹן וּמְנַסֶּה לִקְרוֹא וּלְהָבִין אֶת מָה שֶׁכָּתוּב. הוּא לֹא קוֹנֶה מְכוֹנִית כִּי הוּא לֹא מַמָּשׁ צָרִיךְ וְלֹא אִכְפַּת לוֹ. כְּשֶׁהוּא צָרִיךְ רֶכֶב הוּא שׂוֹכֵר וְנוֹהֵג בִּמְכוֹנִית שְׂכוּרָה.',
   'En Israël, dès qu’il a l’occasion de parler, il parle. Il essaie toujours car il sait que c’est important. Il connaît beaucoup d’amis israéliens et avec eux aussi il parle en hébreu, bien sûr. Chaque matin, il achète un journal et essaie de lire et de comprendre ce qui est écrit. Il n’achète pas de voiture car il n’en a pas vraiment besoin et ça lui est égal. Quand il a besoin d’un véhicule, il loue une voiture et la conduit.']],
 words:[
  ['לְאַט לְאַט','Petit à petit'],['אֶרֶץ','Israël, pays (la terre)','אֶרֶץ, אָרֶץ'],['הִזְדַּמְּנוּת','Opportunité'],['חָשׁוּב','Important'],['כָּתוּב','Écrit'],['שָׂכוּר','Loué'],
  ['לִפְעָמִים','Parfois'],['סָגוּר','Fermé'],['פָּתוּחַ','Ouvert'],['חֲנוּת','Magasin','חֲנוּת, חֲנוּיוֹת'],['רָגִיל','Normal, habitué','רָגִיל, רְגִילָה, רְגִילִים, רְגִילוֹת'],['מוּקְדָּם','Tôt (≠ tard : מְאוּחָר)']],
 phrases:[
  ['הַחַלּוֹן פָּתוּחַ','La fenêtre est ouverte.'],['הוּא פּוֹתֵחַ אֶת הַחַלּוֹן','Il ouvre la fenêtre.'],
  ['הַשֵּׁם שֶׁלָּהּ כָּתוּב בַּמַּחְבֶּרֶת','Son nom est écrit dans le cahier.'],['חַנָּה כּוֹתֶבֶת אֶת הַשֵּׁם שֶׁלָּהּ בַּמַּחְבֶּרֶת','Hanna écrit son nom dans le cahier.'],
  ['עַכְשָׁיו הוּא לָבוּשׁ','Maintenant il est habillé.'],['הוּא לוֹבֵשׁ בְּגָדִים','Il porte (met) des vêtements.'],
  ['דָּוִד נוֹהֵג בִּמְכוֹנִית שְׂכוּרָה','David conduit une voiture louée.'],['דָּוִד שׂוֹכֵר מְכוֹנִית','David loue une voiture.'],
  ['לֹא אִכְפַּת לִי','Je m’en moque.'],['לֹא אִכְפַּת לִי מִמָּה שֶׁאַתָּה אוֹמֵר','Je me fiche de ce que tu dis.'],['לֹא אִכְפַּת לוֹ מֵאִיתָּנוּ','Il se fiche de nous.'],
  ['מָה אִכְפַּת לִי','Qu’est-ce que j’en ai à faire ?!'],['אִכְפַּת לְךָ לְהָבִיא לִי אֶת הַבַּקְבּוּק','Ça t’embête de me passer la bouteille ?'],
  ['אִכְפַּת לִי מִמָּה שֶׁאַתְּ חוֹשֶׁבֶת','Ce que tu penses m’importe beaucoup.'],['אִכְפַּת לָנוּ מִמֶּנָּה','Elle compte pour nous.']],
 grammar:{t:'Le participe passé פָּעוּל',html:'<p>La forme <b>פָּעוּל</b> sert à exprimer l’état d’une action achevée (« est écrit », « est fermé », « est ouvert »). Elle se forme à partir de la racine, dans le moule פָּעוּל, et s’accorde en genre et en nombre.</p><p><b>Comment dit-on « Je m’en moque » ?</b> <span class="he" lang="he" dir="rtl">לֹא אִכְפַּת לִי</span> ; sans négation, <span class="he" lang="he" dir="rtl">אִכְפַּת לִי</span> veut dire « ça m’importe ».</p>',
  table:{head:['Féminin pluriel','Masculin pluriel','Féminin singulier','Masculin singulier','Participe présent','Infinitif'],rows:[['כְּתוּבוֹת','כְּתוּבִים','כְּתוּבָה','כָּתוּב','כּוֹתֵב','לִכְתּוֹב'],['סְגוּרוֹת','סְגוּרִים','סְגוּרָה','סָגוּר','סוֹגֵר','לִסְגּוֹר'],['פְּתוּחוֹת','פְּתוּחִים','פְּתוּחָה','פָּתוּחַ','פּוֹתֵחַ','לִפְתּוֹחַ']]}},
 verbs:{pres:[['לִנְהוֹג','conduire','נוֹהֵג','נוֹהֶגֶת','נוֹהֲגִים','נוֹהֲגוֹת'],['לִשְׂכּוֹר','louer','שׂוֹכֵר','שׂוֹכֶרֶת','שׂוֹכְרִים','שׂוֹכְרוֹת']],
  past:[['לָצֵאת','sortir',['יָצָאתִי','יָצָאתָ','יָצָאת','יָצָא','יָצְאָה','יָצָאנוּ','יְצָאתֶם','יְצָאתֶן','יָצְאוּ']],
   ['לִנְהוֹג','conduire',['נָהַגְתִּי','נָהַגְתָּ','נָהַגְתְּ','נָהַג','נָהֲגָה','נָהַגְנוּ','נְהַגְתֶּם','נְהַגְתֶּן','נָהֲגוּ']],
   ['לִשְׂכּוֹר','louer',['שָׂכַרְתִּי','שָׂכַרְתָּ','שָׂכַרְתְּ','שָׂכַר','שָׂכְרָה','שָׂכַרְנוּ','שְׂכַרְתֶּם','שְׂכַרְתֶּן','שָׂכְרוּ']]]},
 fills:[
  {s:'לִפְעָמִים אֲנַחְנוּ ___ בִּמְכוֹנִית שְׂכוּרָה.',a:'נוֹהֲגִים',o:['נוֹהֵג','נוֹהֶגֶת','נוֹהֲגוֹת'],fr:'Parfois nous conduisons une voiture de location. (conduire)'},
  {s:'הֵם ___ דִּירָה בְּתֵל אָבִיב.',a:'שׂוֹכְרִים',o:['שׂוֹכֵר','שׂוֹכֶרֶת','שׂוֹכְרוֹת'],fr:'Ils louent un appartement à Tel-Aviv. (louer)'},
  {s:'אֶתְמוֹל הֵם ___ מוּקְדָּם מֵהַבַּיִת.',a:'יָצְאוּ',o:['יָצָא','יָצְאָה','יָצָאנוּ'],fr:'Hier ils sont sortis tôt de la maison. (sortir)'},
  {s:'שִׁלְשׁוֹם הִיא ___ לִקְנוֹת חָלָב.',a:'שָׁכְחָה',o:['שָׁכַח','שָׁכַחְתִּי','שָׁכְחוּ'],fr:'Avant-hier elle a oublié d’acheter du lait. (oublier)'},
  {s:'הֵם ___ מְכוֹנִית.',a:'שָׂכְרוּ',o:['שָׂכַר','שָׂכְרָה','שָׂכַרְנוּ'],fr:'Ils ont loué une voiture. (louer)'},
  {s:'הַחֲנוּת ___ בְּשַׁבָּת.',a:'סְגוּרָה',o:['סָגוּר','סְגוּרִים','סוֹגֶרֶת'],fr:'Le magasin est fermé le shabbat. (participe passé)'},
  {s:'הַדְּלָתוֹת ___.',a:'פְּתוּחוֹת',o:['פָּתוּחַ','פְּתוּחָה','פְּתוּחִים'],fr:'Les portes sont ouvertes. (participe passé)'}],
 qs:[]},

{id:'i3',n:3,title:'Vers toi, vers moi',he:'אֵלַיי, אֵלֶיךָ',
 text:[],words:[],
 grammar:{t:'La préposition אֶל déclinée',html:'<p>Vous commencez à connaître pas mal de déclinaisons : en hébreu, là où le français utilise plusieurs mots, un seul mot se décline à toutes les personnes.</p><p>Pour dire « vers moi, vers toi… », on utilise la préposition <b>אֶל</b> déclinée. Elle traduit aussi très souvent le « chez » français.</p><p><b>Attention :</b> la sonorité change par rapport aux déclinaisons déjà vues. Retiens-la bien : elle servira pour beaucoup d’autres prépositions.</p><ul class="plain"><li><b>ל-</b> devient <b>אֶל</b> avec les verbes de mouvement (לִנְסוֹעַ, לָלֶכֶת, לְהַגִּיעַ, לָטוּס, לָבוֹא) dès qu’il faut la décliner.</li><li>Même chose avec les verbes pronominaux de réciprocité (לְהִתְקַשֵּׁר, לְהִצְטָרֵף, לִפְנוֹת).</li><li>Même chose avec certains adjectifs de direction (קָרוֹב).</li></ul>',
  table:{head:['Personne','Forme'],rows:[['אֲנִי (je)','אֵלַיי'],['אַתָּה (tu, m.)','אֵלֶיךָ'],['אַתְּ (tu, f.)','אֵלַיִךְ'],['הוּא (il)','אֵלָיו'],['הִיא (elle)','אֵלֶיהָ'],['אֲנַחְנוּ (nous)','אֵלֵינוּ'],['אַתֶּם (vous, m.)','אֵלֵיכֶם'],['אַתֶּן (vous, f.)','אֵלֵיכֶן'],['הֵם (ils)','אֵלֵיהֶם'],['הֵן (elles)','אֵלֵיהֶן']]}},
 phrases:[
  ['הוּא הוֹלֵךְ לְטַלְיָה הוּא צָרִיךְ לְהַגִּיעַ אֵלֶיהָ בָּעֶרֶב','Il va chez Talia. Il doit arriver chez elle dans la soirée.'],
  ['הִיא לֹא יוֹדַעַת אֵיךְ לְהַגִּיעַ אֵלַיי','Elle ne sait pas comment arriver chez moi.'],
  ['אֲנִי נוֹסַעַת לְיִשְׂרָאֵל לַהוֹרִים שֶׁלִּי אֲנִי נוֹסַעַת אֵלֵיהֶם','Je vais en Israël chez mes parents. Je vais chez eux.'],
  ['אֲנִי מִיָּד חוֹזֵר אֵלַיִךְ','Je reviens tout de suite vers toi.'],
  ['אֲנִי מִתְקַשֵּׁר אֵלֵיהֶם בַּצּוֹהֳרַיִים','Je les appelle dans l’après-midi.'],
  ['אַתָּה מִצְטָרֵף אֵלֵינוּ לְיוֹם הַהוּלֶּדֶת שֶׁל לִיהִי','Tu te joins à nous pour l’anniversaire de Lihi ?'],
  ['הֵם פּוֹנִים לַפְּקִידָה הֵם פּוֹנִים אֵלֶיהָ','Ils s’adressent à l’employée. Ils s’adressent à elle.'],
  ['דָּוִד מְאוֹד אוֹהֵב אֶת גַּלְיָה הוּא קָרוֹב אֵלֶיהָ','David aime beaucoup Galia. Il est proche d’elle.'],
  ['הֵם גָּרִים קָרוֹב אֵלַיי','Ils habitent près de chez moi.']],
 fills:[
  {s:'אֲנַחְנוּ הוֹלְכִים לֶאֱכוֹל. אַתָּה רוֹצֶה לְהִצְטָרֵף ___?',a:'אֵלֵינוּ',o:['אֵלַיי','אֵלֶיךָ','אֵלֵיהֶם'],fr:'Nous allons manger. Tu veux te joindre à nous ?'},
  {s:'רוֹן, אֲנִי יָכוֹל לָבוֹא ___ הַיּוֹם בְּצוֹהֳרַיִים לִלְמוֹד?',a:'אֵלֶיךָ',o:['אֵלַיי','אֵלָיו','אֵלֵינוּ'],fr:'Ron, je peux venir chez toi aujourd’hui à midi pour étudier ?'},
  {s:'כֵּן בְּוַדַּאי, אַתָּה יָכוֹל לָבוֹא ___ בְּצוֹהֳרַיִים.',a:'אֵלַיי',o:['אֵלֶיךָ','אֵלֶיהָ','אֵלֵיהֶם'],fr:'Oui bien sûr, tu peux venir chez moi à midi.'},
  {s:'אֲנִי אוֹהֵב לָלֶכֶת לְחַנָּה וּלְדַבֵּר אִיתָּהּ. אֲנִי הוֹלֵךְ ___ כָּל יוֹם רִאשׁוֹן.',a:'אֵלֶיהָ',o:['אֵלָיו','אֵלֶיךָ','אֵלֵינוּ'],fr:'J’aime aller chez Hanna et parler avec elle. Je vais chez elle chaque dimanche.'},
  {s:'דָּוִד פּוֹנֶה לָרוֹפֵא שֶׁלּוֹ. דָּוִד פּוֹנֶה ___.',a:'אֵלָיו',o:['אֵלֶיהָ','אֵלַיִךְ','אֵלֵיהֶם'],fr:'David s’adresse à son médecin. David s’adresse à lui.'},
  {s:'דָּוִד, בְּאֵיזֶה יוֹם אַתָּה יָכוֹל לָבוֹא אֵלַיי? אֲנִי יָכוֹל לָבוֹא ___ הַיּוֹם בָּעֶרֶב.',a:'אֵלֶיךָ',o:['אֵלַיי','אֵלָיו','אֵלֵינוּ'],fr:'David, quel jour peux-tu venir chez moi ? Je peux venir chez toi ce soir.'},
  {s:'רוֹנִי וְנַעֲמָה מַזְמִינִים אֶת הַחֲבֵרִים שֶׁלָּהֶם. כָּל הַחֲבֵרִים בָּאִים ___ בְּיוֹם חֲמִישִׁי בָּעֶרֶב.',a:'אֵלֵיהֶם',o:['אֵלַיי','אֵלֶיךָ','אֵלֵינוּ'],fr:'Roni et Naama invitent leurs amis. Tous les amis viennent chez eux jeudi soir.'},
  {s:'הֵן גָּרוֹת בְּמֶרְכַּז הָעִיר, אַתְּ גָּרָה קָרוֹב ___.',a:'אֵלֵיהֶן',o:['אֵלָיו','אֵלַיִךְ','אֵלֵינוּ'],fr:'Elles habitent au centre-ville, tu habites près d’elles.'},
  {s:'אֲנַחְנוּ הוֹלְכִים לְדוֹדָה חַנָּה. הַיְּלָדִים מִצְטָרְפִים ___ יוֹתֵר מְאוּחָר.',a:'אֵלֵינוּ',o:['אֵלֶיהָ','אֵלֵיהֶם','אֵלַיי'],fr:'Nous allons chez tante Hanna. Les enfants se joignent à nous plus tard.'},
  {s:'הֵם מְאוֹד אוֹהֲבִים אוֹתוֹ. הֵם מְאוֹד קְרוֹבִים ___.',a:'אֵלָיו',o:['אֵלֶיהָ','אֵלֶיךָ','אֵלַיִךְ'],fr:'Ils l’aiment beaucoup. Ils sont très proches de lui.'},
  {s:'אֲנִי לֹא יְכוֹלָה לְדַבֵּר אִיתָּךְ. אֲנִי מִיָּד חוֹזֶרֶת ___.',a:'אֵלַיִךְ',o:['אֵלָיו','אֵלֶיהָ','אֵלַיי'],fr:'Je ne peux pas te parler. Je reviens vers toi tout de suite.'}],
 qs:[]},

{id:'i4',n:4,title:'Elle arrive quand chez toi ?',he:'מָתַי הִיא מַגִּיעָה אֵלֶיךָ?',
 text:[],
 dialogue:[
  ['דּוֹר','הַיי נוֹעָה, אֲנִי מִתְקַשֵּׁר אֵלַיִיךְ כָּל הַזְּמַן אֲבָל אַתְּ לֹא עוֹנָה לִי.','Salut Noa, je t’appelle tout le temps mais tu ne me réponds pas.'],
  ['נוֹעָה','אַתָּה תָּמִיד מִתְקַשֵּׁר אֵלַיי כְּשֶׁאֲנִי עֲסוּקָה. גַּם דָּן אָמַר לִי שֶׁאַתָּה מִתְקַשֵּׁר אֵלָיו תָּמִיד כְּשֶׁהוּא עָסוּק בָּעֲבוֹדָה.','Tu m’appelles toujours quand je suis occupée. Dan m’a dit aussi que tu l’appelles toujours quand il est occupé au travail.'],
  ['דּוֹר','לֹא יָדַעְתִּי שֶׁאַתְּ עֲסוּקָה, סְלִיחָה.','Je ne savais pas que tu étais occupée, pardon.'],
  ['נוֹעָה','מָה קָרָה?','Que s’est-il passé ?'],
  ['דּוֹר','לֹא קָרָה כְּלוּם, רַק לוֹמַר לָךְ שֶׁאַתְּ צְרִיכָה לְהִתְקַשֵּׁר לְגַלְיָה. הִיא צְרִיכָה לָבוֹא אֵלַיי לְהַחְזִיר לִי אֶת הַסֵּפֶר שֶׁנָּתַתִּי לָהּ. אַתְּ יְכוֹלָה בְּבַקָּשָׁה לְהִתְקַשֵּׁר אֵלֶיהָ וּלְבַקֵּשׁ מִמֶּנָּה לֹא לְצַלְצֵל בַּדֶּלֶת כְּשֶׁהִיא מַגִּיעָה אֵלַיי? כִּי הִיא עֲלוּלָה לְהָעִיר אֶת הַתִּינוֹק. הוּא מִתְעוֹרֵר מַהֵר מִכָּל רַעַשׁ קָטָן. גַּם אוֹתָהּ אֲנִי לֹא מַצְלִיחַ לְהַשִּׂיג. גַּם הִיא כַּנִּרְאֶה עֲסוּקָה כָּל הַזְּמַן. כּוּלָּם עֲסוּקִים.','Rien, juste pour te dire que tu dois appeler Galia. Elle doit venir chez moi me rendre le livre que je lui ai donné. Peux-tu l’appeler, s’il te plaît, et lui demander de ne pas sonner à la porte quand elle arrive chez moi ? Elle risque de réveiller le bébé : il se réveille vite au moindre petit bruit. Elle non plus, je n’arrive pas à la joindre. Elle est apparemment occupée tout le temps. Tout le monde est occupé.'],
  ['נוֹעָה','מָתַי הִיא אֲמוּרָה לְהַגִּיעַ אֵלֶיךָ?','Quand est-elle censée arriver chez toi ?'],
  ['דּוֹר','הִיא אֲמוּרָה לְהַגִּיעַ אֵלַיי עוֹד מְעַט.','Elle est censée arriver chez moi bientôt.'],
  ['נוֹעָה','אוֹקֵיי. אַתָּה רוֹצֶה לָבוֹא אֵלַיי עִם שָׂרִית הָעֶרֶב לָאֲרוּחָה? גַּם רַן בָּא אֵלַיי הָעֶרֶב.','OK. Tu veux venir chez moi avec Sarit ce soir pour dîner ? Ran vient aussi chez moi ce soir.'],
  ['דּוֹר','תּוֹדָה עַל הַהַזְמָנָה. אוֹקֵיי גַּם אֲנַחְנוּ בָּאִים אֵלַיִיךְ. אַתְּ שׁוֹמַעַת, רַן בָּא אֵלֵינוּ מָחָר עִם אַיֶּילֶת לָאֲרוּחָה. אַתְּ גַּם יְכוֹלָה לָבוֹא אֵלֵינוּ.','Merci pour l’invitation. OK, nous venons aussi chez toi. Tu sais, Ran vient chez nous demain avec Ayelet pour dîner. Tu peux aussi venir chez nous.'],
  ['נוֹעָה','בְּשִׂמְחָה.','Avec plaisir.'],
  ['דּוֹר','נוֹעָה, מָה לְהָבִיא לָךְ הָעֶרֶב לָאֲרוּחָה?','Noa, que dois-je t’apporter ce soir pour le dîner ?'],
  ['נוֹעָה','בַּקְבּוּק יַיִן יָכוֹל לִהְיוֹת נֶחְמָד. אַתֶּם רַק צְרִיכִים לְהַגִּיעַ אֵלַיי הָעֶרֶב בַּזְּמַן. כָּל פַּעַם כְּשֶׁאַתֶּם בָּאִים אֵלַיי אַתֶּם מְאַחֲרִים.','Une bouteille de vin serait sympa. Vous devez juste arriver chez moi à l’heure ce soir. Chaque fois que vous venez chez moi, vous êtes en retard.'],
  ['דּוֹר','אוֹקֵיי, אֲנִי מְטַלְפֵּן עַכְשָׁיו לַבֶּיְיבִּיסִיטֶר וַאֲנִי מַבְטִיחַ לְהַגִּיעַ אֵלַיִיךְ בַּזְּמַן וְלֹא לְאַחֵר.','OK, j’appelle la baby-sitter maintenant et je promets d’arriver chez toi à l’heure, sans être en retard.']],
 words:[
  ['סְלִיחָה','Pardon'],['הַזְמָנָה','Invitation'],['מָחָר','Demain'],['בְּשִׂמְחָה','Avec plaisir'],['יַיִן','Vin','יַיִן, יֵינוֹת'],
  ['נֶחְמָד','Sympa, gentil','נֶחְמָד, נֶחְמָדָה, נֶחְמָדִים, נֶחְמָדוֹת'],['בֶּיְיבִּיסִיטֶר','Baby-sitter'],['בַּקְבּוּק','Bouteille'],
  ['דֶּלֶת','Porte','דֶּלֶת, דְּלָתוֹת'],['תִּינוֹק','Bébé','תִּינוֹק, תִּינוֹקֶת, תִּינוֹקוֹת'],['מַהֵר','Vite (≠ lentement : לְאַט)'],['רַעַשׁ','Bruit'],
  ['כַּנִּרְאֶה','On dirait, il semble'],['כּוּלָּם','Tout le monde'],['עוֹד מְעַט','Bientôt, tout à l’heure']],
 phrases:[
  ['מָתַי אַתְּ אֲמוּרָה לְהַגִּיעַ אֵלֵינוּ','Quand es-tu censée arriver chez nous ?'],
  ['הוּא אָמוּר לְהִתְקַשֵּׁר אֵלַיי הָעֶרֶב','Il est supposé m’appeler ce soir.'],
  ['זֶה לֹא אָמוּר לִהְיוֹת קָשֶׁה','Ce n’est pas censé être difficile.'],
  ['זֶה עָלוּל לַעֲלוֹת הַרְבֵּה','Ça risque de coûter cher.'],
  ['יֵשׁ לִי עוֹד הַרְבֵּה עֲבוֹדָה אֲנִי עָלוּל לְאַחֵר','J’ai encore beaucoup de travail. Je risque d’être en retard.'],
  ['אֲנִי אַף פַּעַם לֹא מַצְלִיחַ לְהַגִּיעַ בַּזְּמַן','Je n’arrive jamais à arriver à l’heure.'],
  ['סְלִיחָה אֲנִי מְאַחֵר אֲנִי לֹא יָכוֹל לְהַגִּיעַ בַּזְּמַן','Pardon, je suis en retard. Je ne peux pas arriver à l’heure.'],
  ['מָה קוֹרֶה','Que se passe-t-il ?'],['מָה קָרָה','Que s’est-il passé ?'],['מָתַי זֶה קָרָה','Quand ça s’est passé ?'],['אֵיךְ זֶה קָרָה','Comment c’est arrivé ?']],
 grammar:{t:'Expressions : « censé » (אָמוּר), « risquer de » (עָלוּל), « ne pas y arriver »',html:'<ul class="plain"><li><b>אָמוּר</b> + infinitif : « être censé, être supposé ».</li><li><b>עָלוּל</b> + infinitif : « risquer de ».</li><li><b>מַצְלִיחַ</b> / <b>לֹא מַצְלִיחַ</b> + infinitif : « réussir à / ne pas arriver à ».</li><li><b>לְהַגִּיעַ בַּזְּמַן</b> : arriver à l’heure.</li></ul>'},
 verbs:{pres:[['לְהַחְזִיר','rendre','מַחְזִיר','מַחְזִירָה','מַחְזִירִים','מַחְזִירוֹת'],['לְצַלְצֵל','sonner','מְצַלְצֵל','מְצַלְצֶלֶת','מְצַלְצְלִים','מְצַלְצְלוֹת'],['לְהָעִיר','réveiller','מֵעִיר','מְעִירָה','מְעִירִים','מְעִירוֹת'],['לְטַלְפֵּן','téléphoner','מְטַלְפֵּן','מְטַלְפֶּנֶת','מְטַלְפְּנִים','מְטַלְפְּנוֹת'],['לְהַשִּׂיג','se procurer, joindre','מַשִּׂיג','מַשִּׂיגָה','מַשִּׂיגִים','מַשִּׂיגוֹת'],['לְהַצְלִיחַ','réussir','מַצְלִיחַ','מַצְלִיחָה','מַצְלִיחִים','מַצְלִיחוֹת'],['לְהַבְטִיחַ','promettre','מַבְטִיחַ','מַבְטִיחָה','מַבְטִיחִים','מַבְטִיחוֹת'],['לְאַחֵר','être en retard','מְאַחֵר','מְאַחֶרֶת','מְאַחֲרִים','מְאַחֲרוֹת']],
  past:[['לָדַעַת','savoir',['יָדַעְתִּי','יָדַעְתָּ','יָדַעְתְּ','יָדַע','יָדְעָה','יָדַעְנוּ','יְדַעְתֶּם','יְדַעְתֶּן','יָדְעוּ']],
   ['לָתֵת','donner',['נָתַתִּי','נָתַתָּ','נָתַתְּ','נָתַן','נָתְנָה','נָתַנּוּ','נְתַתֶּם','נְתַתֶּן','נָתְנוּ']]],
  note:'Remarque : au passé, le verbe לָתֵת est légèrement irrégulier : il perd la troisième lettre de la racine pour la plupart des personnes.'},
 fills:[
  {s:'מָתַי אַתָּה ___ לִי אֶת הַסֵּפֶר?',a:'מַחְזִיר',o:['מַחְזִירָה','מַחְזִירִים','מַחְזִירוֹת'],fr:'Quand me rends-tu le livre ? (rendre)'},
  {s:'אֲנִי כָּל הַזְּמַן ___.',a:'מְאַחֵר',o:['מְאַחֶרֶת','מְאַחֲרִים','מְאַחֲרוֹת'],fr:'Je suis tout le temps en retard. (être en retard)'},
  {s:'דָּוִד מָה ___ לַדּוֹד שֶׁלְּךָ?',a:'נָתַן',o:['נָתְנָה','נָתַתִּי','נָתְנוּ'],fr:'David, qu’a-t-il donné à ton oncle ? (donner)'},
  {s:'אֲנַחְנוּ לֹא ___ שֶׁהֵם עָבְרוּ לְצָרְפַת.',a:'יָדַעְנוּ',o:['יָדַע','יָדְעָה','יָדְעוּ'],fr:'Nous ne savions pas qu’ils avaient déménagé en France. (savoir)'},
  {s:'הִיא ___ לְהַגִּיעַ אֵלַיי עוֹד מְעַט.',a:'אֲמוּרָה',o:['אָמוּר','אֲמוּרִים','עֲסוּקָה'],fr:'Elle est censée arriver chez moi bientôt.'},
  {s:'הִיא ___ לְהָעִיר אֶת הַתִּינוֹק.',a:'עֲלוּלָה',o:['אֲמוּרָה','עָלוּל','עֲלוּלִים'],fr:'Elle risque de réveiller le bébé.'}],
 qs:[['לָמָּה נוֹעָה לֹא עוֹנָה כְּשֶׁדּוֹר מִתְקַשֵּׁר אֵלֶיהָ?','Pourquoi Noa ne répond-elle pas quand Dor l’appelle ?'],['לְמִי נוֹעָה צְרִיכָה לְהִתְקַשֵּׁר?','Qui Noa doit-elle appeler ?'],['מָה גַּלְיָה צְרִיכָה לְהַחְזִיר לְדוֹר?','Que doit rendre Galia à Dor ?'],['לָמָּה גַּלְיָה לֹא צְרִיכָה לְצַלְצֵל בַּדֶּלֶת?','Pourquoi Galia ne doit-elle pas sonner à la porte ?'],['מָתַי גַּלְיָה אֲמוּרָה לְהַגִּיעַ לַבַּיִת שֶׁל דּוֹר?','Quand Galia est-elle censée arriver chez Dor ?'],['מָה נוֹעָה מְבַקֶּשֶׁת מִדּוֹר לְהָבִיא לָאֲרוּחָה?','Que demande Noa à Dor d’apporter au dîner ?']]},

{id:'i5',n:5,title:'Retour aux racines',he:'חֲזָרָה לַשָּׁרָשִׁים',
 text:[],words:[],
 grammar:{t:'Qu’est-ce qu’une racine ?',html:'<p>L’hébreu fonctionne à partir de <b>racines</b> (<span class="he" lang="he" dir="rtl">שׁוֹרֶשׁ</span>) de 3 lettres. Penser en racines sert à :</p><ul class="plain"><li>comprendre le fonctionnement de l’hébreu ;</li><li>apprendre plus vite et mieux retenir ;</li><li>savoir lire sans voyelles et écrire sans fautes ;</li><li>deviner le sens d’un mot nouveau ;</li><li>savoir conjuguer.</li></ul><p><b>Le concept :</b></p><ul class="plain"><li>une racine est porteuse d’une idée ;</li><li>elle s’écrit avec trois lettres et n’est pas un mot ;</li><li>les lettres sont dans un ordre précis et ne sont pas interchangeables ;</li><li>la racine est « coulée » dans des moules et donne des mots : noms communs, verbes, adjectifs.</li></ul><p><b>Attention :</b> la racine n’est pas toujours visible dans un mot. Quatre lettres peuvent disparaître selon le moule : <span class="he" lang="he" dir="rtl">ה ו י נ</span> (le נ est un peu plus rare que les trois autres).</p>'},
 roots:[
  {r:'כ.ת.ב',idea:'l’écriture',w:[['לִכְתּוֹב','Écrire'],['מִכְתָּב','Lettre'],['כְּתוּבָּה','Acte de mariage'],['כְּתָב','Écriture'],['כְּתוֹבֶת','Adresse'],['הַכְתָּבָה','Dictée'],['לְהִתְכַּתֵּב','Correspondre'],['כַּתָּב','Reporter'],['כָּתַבְתִּי','J’ai écrit']]},
  {r:'פ.ת.ח',idea:'l’ouverture',w:[['פֶּתַח','Entrée, issue, voie d’accès'],['לִפְתּוֹחַ','Ouvrir'],['לְהִתְפַּתֵּחַ','Se développer'],['מַפְתֵּחַ','Clé'],['פּוֹתְחָן','Ouvre-bouteille'],['לְפַתֵּחַ','Développer'],['פְּתִיחָה','Ouverture']]},
  {r:'ח.ש.ב',idea:'penser',w:[['מַחְשָׁבָה','Une pensée'],['חֶשְׁבּוֹן','Addition, compte'],['לַחְשׁוֹב','Penser'],['מַחְשֵׁב','Ordinateur'],['חָשׁוּב','Important'],['לְחַשֵּׁב','Calculer'],['מַחְשְׁבוֹן','Calculatrice'],['חִשּׁוּב','Calcul']]},
  {r:'ח.ז.ר',idea:'le retour',w:[['חֲזָרָה','Retour, répétition'],['לְהַחְזִיר','Rendre'],['מַחְזוֹר','Cycle'],['לַחֲזוֹר','Retourner'],['הֶחְזֵר','Remboursement'],['לְחַזֵּר','Séduire']]},
  {r:'ל.מ.ד',idea:'l’enseignement',w:[['תַּלְמִיד','Élève'],['לְלַמֵּד','Enseigner'],['תַּלְמוּד','Talmud'],['לִמּוּד','Enseignement'],['מְלֻמָּד','Érudit, instruit'],['לְמִידָה','Apprentissage'],['לִלְמוֹד','Apprendre']]},
  {r:'ס.פ.ר',idea:'raconter, compter',w:[['סוֹפֵר','Écrivain'],['סֵפֶר','Livre'],['לְסַפֵּר','Raconter'],['מִסְפָּר','Chiffre'],['לִסְפּוֹר','Compter'],['סִפּוּר','Histoire']]}],
 rootEx:[['תְּפוּסָה','ת.פ.ס'],['רָגִיל','ר.ג.ל'],['עִבְרִית','ע.ב.ר'],['הָלְכָה','ה.ל.כ'],['חָשׁוּב','ח.ש.ב'],['נָתַתִּי','נ.ת.ן'],['בְּבַקָּשָׁה','ב.ק.ש'],['נֶחְמָדוֹת','ח.מ.ד'],['לִרְאוֹת','ר.א.ה'],['מְדַבֵּר','ד.ב.ר'],['חוֹדָשִׁים','ח.ד.ש'],['יְרָקוֹת','י.ר.ק'],['מְשַׁלְּמִים','ש.ל.מ'],['אַחֲרוֹן','א.ח.ר']],
 rootPairs:[['הִיא רוֹחֶצֶת','הוּא מִתְרַחֵץ','ר.ח.צ'],['מִסְפָּרִים','הִיא סוֹפֶרֶת','ס.פ.ר'],['יְרוּקָּה','יְרָקוֹת','י.ר.ק'],['זְמַן','הֵם מַזְמִינִים','ז.מ.נ'],['פְּגִישָׁה','פְּגַשְׁתֶּם','פ.ג.ש'],['אֲנִי מְאַחֵר','אַחֲרוֹנָה','א.ח.ר']],
 fills:[],qs:[]}
];
/* leçons 6 à 20 : en préparation */
for(let n=6;n<=20;n++)INTER.push({id:'i'+n,n,title:n===8?'Leçon 8 · PDF à venir':'Leçon '+n+' · en préparation',he:'',soon:true,text:[],words:[],fills:[],qs:[]});
/* PDF originaux (leçons déjà publiées) : clés 101+ pour ne pas se mélanger aux 50 PDF Faux débutant */
for(let n=1;n<=5;n++)PDFS[100+n]='pdf/inter-0'+n+'.pdf';
const INTER_PDF_N=n=>100+n;
INTER.forEach(L=>{L.text=L.text||[];L.words=L.words||[];L.phrases=L.phrases||[];L.fills=L.fills||[];L.qs=L.qs||[]});
