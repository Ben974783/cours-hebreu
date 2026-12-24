/* ========== DONNÉES ========== */
const VL=['masc. sing.','fém. sing.','masc. plur.','fém. plur.'];
const LESSONS=[
{id:'l1',n:1,title:'Les pronoms personnels',sub:'Qui parle ? Se présenter, dire où l’on habite',
 rule:`<p>L’hébreu a <b>10 pronoms</b>. Le verbe au présent s’accorde avec le sujet en <b>genre</b> et en <b>nombre</b> : « tu » et « vous » ont une forme <span class="m">masculine</span> et une forme <span class="f">féminine</span>.</p>
 <div class="pron" style="margin:12px 0">
 <div><span class="he">אֲנִי</span><br><span class="tr">ani · je (m/f)</span></div>
 <div><span class="he">אֲנַחְנוּ</span><br><span class="tr">anakhnou · nous</span></div>
 <div><span class="he m">אַתָּה</span><br><span class="tr">ata · tu (m)</span></div>
 <div><span class="he f">אַתְּ</span><br><span class="tr">at · tu (f)</span></div>
 <div><span class="he m">אַתֶּם</span><br><span class="tr">atem · vous (m)</span></div>
 <div><span class="he f">אַתֶּן</span><br><span class="tr">aten · vous (f)</span></div>
 <div><span class="he m">הוּא</span><br><span class="tr">hou · il</span></div>
 <div><span class="he f">הִיא</span><br><span class="tr">hi · elle</span></div>
 <div><span class="he m">הֵם</span><br><span class="tr">hem · ils</span></div>
 <div><span class="he f">הֵן</span><br><span class="tr">hen · elles</span></div></div>
 <p><b>À retenir :</b> il n’y a pas de verbe « être » au présent. <span class="he">אֲנִי תַּלְמִיד</span> se lit « moi, élève » et veut dire « je suis élève ».</p>`,
 dialogue:[
 ['נָדָב','אֲנִי נָדָב, מִי אַתָּה? אַתָּה יוֹנָתָן?','ani Nadav, mi ata ? ata Yonatan ?','Je suis Nadav, qui es-tu ? Tu es Yonatan ?'],
 ['תָּמִיר','לֹא, אֲנִי לֹא יוֹנָתָן, אֲנִי תָּמִיר.','lo, ani lo Yonatan, ani Tamir.','Non, je ne suis pas Yonatan, je suis Tamir.'],
 ['נָדָב','זֶה אָבִי, זֹאת נוֹעָה. הוּא תַּלְמִיד, הִיא תַּלְמִידָה.','zé Avi, zot Noa. hou talmid, hi talmida.','Voici Avi, voici Noa. Lui est élève, elle est élève.'],
 ['תָּמִיר','מָה הֵם לוֹמְדִים?','ma hem lomdim ?','Qu’apprennent-ils ?'],
 ['נָדָב','הֵם לוֹמְדִים עִבְרִית.','hem lomdim ivrit.','Ils apprennent l’hébreu.'],
 ['תָּמִיר','נוֹעָה וְאָבִי, אֵיפֹה אַתֶּם לוֹמְדִים עִבְרִית?','Noa ve-Avi, eyfo atem lomdim ivrit ?','Noa et Avi, où apprenez-vous l’hébreu ?'],
 ['נוֹעָה וְאָבִי','אֲנַחְנוּ לוֹמְדִים עִבְרִית בְּתֵל אָבִיב.','anakhnou lomdim ivrit be-Tel Aviv.','Nous apprenons l’hébreu à Tel Aviv.'],
 ['נָדָב','נוֹעָה, אֵיפֹה אַתְּ גָּרָה?','Noa, eyfo at gara ?','Noa, où habites-tu ?'],
 ['נוֹעָה','אֲנִי גָּרָה בְּתֵל אָבִיב. אָבִי, אֵיפֹה אַתָּה גָּר?','ani gara be-Tel Aviv. Avi, eyfo ata gar ?','J’habite à Tel Aviv. Avi, où habites-tu ?'],
 ['אָבִי','גַּם אֲנִי גָּר בְּתֵל אָבִיב.','gam ani gar be-Tel Aviv.','Moi aussi j’habite à Tel Aviv.']],
 words:[
 ['אֲנִי','ani','je'],['אַתָּה','ata','tu (masc.)'],['אַתְּ','at','tu (fém.)'],['הוּא','hou','il'],['הִיא','hi','elle'],
 ['אֲנַחְנוּ','anakhnou','nous'],['אַתֶּם','atem','vous (masc.)'],['אַתֶּן','aten','vous (fém.)'],['הֵם','hem','ils'],['הֵן','hen','elles'],
 ['גַּם','gam','aussi'],['אֵיפֹה','eyfo','où ?'],['בְּ','be-','dans, à, en'],['לֹא','lo','non, ne… pas'],['כֵּן','kén','oui'],
 ['עִבְרִית','ivrit','l’hébreu (langue)'],['תֵּל אָבִיב','Tel Aviv','Tel Aviv'],['תַּלְמִיד','talmid','élève (masc.)'],['תַּלְמִידָה','talmida','élève (fém.)'],
 ['זֶה','zé','c’est (masc.)'],['זֹאת','zot','c’est (fém.)'],['מִי','mi','qui ?'],['מָה','ma','quoi ?']],
 verbs:[
 {inf:'לִלְמֹד',itr:'lilmod',fr:'apprendre, étudier',f:[['לוֹמֵד','lomed'],['לוֹמֶדֶת','lomédet'],['לוֹמְדִים','lomdim'],['לוֹמְדוֹת','lomdot']]},
 {inf:'לָגוּר',itr:'lagour',fr:'habiter',f:[['גָּר','gar'],['גָּרָה','gara'],['גָּרִים','garim'],['גָּרוֹת','garot']]}],
 phrases:[
 ['אֵיפֹה אַתָּה גָּר?','eyfo ata gar ?','Tu habites où ? (à un homme)'],
 ['אֵיפֹה אַתְּ גָּרָה?','eyfo at gara ?','Tu habites où ? (à une femme)'],
 ['אֲנִי גָּר בְּפָּרִיז.','ani gar be-Paris.','J’habite à Paris. (homme)'],
 ['אֲנִי גָּרָה בְּפָּרִיז.','ani gara be-Paris.','J’habite à Paris. (femme)'],
 ['אַתָּה לוֹמֵד עִבְרִית?','ata lomed ivrit ?','Tu apprends l’hébreu ?'],
 ['כֵּן, אֲנִי לוֹמֵד עִבְרִית.','kén, ani lomed ivrit.','Oui, j’apprends l’hébreu.'],
 ['מִי זֶה?','mi zé ?','Qui est-ce ?'],
 ['גַּם אֲנִי.','gam ani.','Moi aussi.']],
 fills:[
 {s:'הֵן ___ בְּתֵל אָבִיב.',a:'גָּרוֹת',o:['גָּר','גָּרָה','גָּרִים'],fr:'Elles habitent à Tel Aviv.'},
 {s:'אוֹרִי ___ בִּירוּשָׁלַיִם.',a:'גָּר',o:['גָּרָה','גָּרִים','גָּרוֹת'],fr:'Ori habite à Jérusalem.'},
 {s:'מַיָּה, אֵיפֹה אַתְּ ___?',a:'גָּרָה',o:['גָּר','גָּרִים','גָּרוֹת'],fr:'Maya, où habites-tu ?'},
 {s:'רוּתִי וְדָנָה ___ עִבְרִית.',a:'לוֹמְדוֹת',o:['לוֹמֵד','לוֹמֶדֶת','לוֹמְדִים'],fr:'Ruti et Dana apprennent l’hébreu.'},
 {s:'אֲנַחְנוּ ___ עִבְרִית בְּתֵל אָבִיב.',a:'לוֹמְדִים',o:['לוֹמֵד','לוֹמֶדֶת','לוֹמְדוֹת'],fr:'Nous apprenons l’hébreu à Tel Aviv.'},
 {s:'גִּלְעָד תַּלְמִיד? כֵּן, ___ תַּלְמִיד.',a:'הוּא',o:['הִיא','הֵם','אַתָּה'],fr:'Gilad est élève ? Oui, il est élève.'}]},
{id:'l2',n:2,title:'Ceci, cela, ces…',sub:'זֶה, זֹאת, אֵלֶּה · lire, écrire, s’asseoir · de, dans, à',
 rule:`<p><b>Les démonstratifs</b> : <span class="he m">זֶה</span> (zé) c’est, masculin · <span class="he f">זֹאת</span> (zot) c’est, féminin · <span class="he">אֵלֶּה</span> (élé) ce sont, pluriel.</p>
 <p><b>L’article défini</b> <span class="he">הַ</span> (le, la, les) ne change jamais et se colle au nom : <span class="he">כִּתָּה</span> une classe, <span class="he">הַכִּתָּה</span> la classe.</p>
 <p><b>Les petits mots collés</b> :<br>
 <span class="he">בְּ</span> = dans, à, en → <span class="he">בְּכִתָּה</span> dans une classe<br>
 <span class="he">בְּ</span> + <span class="he">הַ</span> = <span class="he">בַּ</span> → <span class="he">בַּכִּתָּה</span> dans la classe<br>
 <span class="he">מִ</span> = de (provenance) → <span class="he">מִיִּשְׂרָאֵל</span> d’Israël<br>
 <span class="he">לְ</span> = à, pour → <span class="he">לְתָמָר</span> pour Tamar</p>`,
 dialogue:[
 ['עִידוֹ','שָׁלוֹם אָסָף, מָה אַתָּה קוֹרֵא?','shalom Assaf, ma ata kore ?','Bonjour Assaf, que lis-tu ?'],
 ['אָסָף','אֲנִי קוֹרֵא עִתּוֹן, וְאַתָּה עִידוֹ, מָה אַתָּה כּוֹתֵב?','ani kore iton, ve-ata Ido, ma ata kotev ?','Je lis un journal, et toi Ido, qu’écris-tu ?'],
 ['עִידוֹ','אֲנִי כּוֹתֵב מִכְתָּב. הַמִּכְתָּב לְתָמָר, הִיא גָּרָה בְּיִשְׂרָאֵל.','ani kotev mikhtav. ha-mikhtav le-Tamar, hi gara be-Israël.','J’écris une lettre. La lettre est pour Tamar, elle habite en Israël.'],
 ['אָסָף','תָּמָר מִיִּשְׂרָאֵל?','Tamar mi-Israël ?','Tamar est d’Israël ?'],
 ['עִידוֹ','כֵּן, הִיא מִיִּשְׂרָאֵל. וְאַתָּה אָסָף, מֵאֵיפֹה אַתָּה?','kén, hi mi-Israël. ve-ata Assaf, me-eyfo ata ?','Oui, elle est d’Israël. Et toi Assaf, d’où es-tu ?'],
 ['אָסָף','גַּם אֲנִי מִיִּשְׂרָאֵל.','gam ani mi-Israël.','Moi aussi je suis d’Israël.'],
 ['עִידוֹ','אָסָף, מִי אֵלֶּה?','Assaf, mi élé ?','Assaf, qui sont-ils ?'],
 ['אָסָף','זֶה עוֹפֶר וְזֹאת מִיכַל. הֵם גַּם גָּרִים בְּיִשְׂרָאֵל. הֵם לוֹמְדִים עִבְרִית בְּכִתָּה.','zé Ofer ve-zot Michal. hem gam garim be-Israël. hem lomdim ivrit be-kita.','Voici Ofer et voici Michal. Eux aussi habitent en Israël. Ils apprennent l’hébreu dans une classe.'],
 ['אָסָף','בַּכִּתָּה הֵם יוֹשְׁבִים, כּוֹתְבִים וְקוֹרְאִים. הַכִּתָּה בְּתֵל אָבִיב.','ba-kita hem yoshvim, kotvim ve-korim. ha-kita be-Tel Aviv.','Dans la classe ils sont assis, écrivent et lisent. La classe est à Tel Aviv.']],
 words:[
 ['מֵאֵיפֹה','me-eyfo','d’où ?'],['בַּ','ba-','dans le / la / les'],['עִתּוֹן','iton','journal'],['לְ','le-','à, pour'],['כִּתָּה','kita','classe'],
 ['מִכְתָּב','mikhtav','lettre'],['מִ','mi-','de (provenance)'],['אֵלֶּה','élé','ce sont'],['מִיִּשְׂרָאֵל','mi-Israël','d’Israël']],
 verbs:[
 {inf:'לִקְרֹא',itr:'likro',fr:'lire',f:[['קוֹרֵא','kore'],['קוֹרֵאת','korét'],['קוֹרְאִים','korim'],['קוֹרְאוֹת','korot']]},
 {inf:'לִכְתֹּב',itr:'likhtov',fr:'écrire',f:[['כּוֹתֵב','kotev'],['כּוֹתֶבֶת','kotévet'],['כּוֹתְבִים','kotvim'],['כּוֹתְבוֹת','kotvot']]},
 {inf:'לָשֶׁבֶת',itr:'lashévet',fr:'s’asseoir',f:[['יוֹשֵׁב','yoshev'],['יוֹשֶׁבֶת','yoshévet'],['יוֹשְׁבִים','yoshvim'],['יוֹשְׁבוֹת','yoshvot']]}],
 phrases:[
 ['מָה אַתָּה קוֹרֵא?','ma ata kore ?','Qu’est-ce que tu lis ?'],
 ['אֲנִי קוֹרֵא עִתּוֹן.','ani kore iton.','Je lis un journal.'],
 ['מֵאֵיפֹה אַתָּה?','me-eyfo ata ?','Tu es d’où ?'],
 ['אֲנִי מִצָּרְפַת.','ani mi-Tsarfat.','Je suis de France.'],
 ['מִי זֶה? זֶה עוֹפֶר.','mi zé ? zé Ofer.','Qui est-ce ? C’est Ofer.'],
 ['מָה זֹאת? זֹאת כִּתָּה.','ma zot ? zot kita.','Qu’est-ce que c’est ? C’est une classe.'],
 ['אֲנִי כּוֹתֵב מִכְתָּב.','ani kotev mikhtav.','J’écris une lettre.'],
 ['אֲנִי יוֹשֵׁב בַּכִּתָּה.','ani yoshev ba-kita.','Je suis assis dans la classe.']],
 fills:[
 {s:'הוּא ___ סֵפֶר בַּכִּתָּה.',a:'קוֹרֵא',o:['קוֹרֵאת','קוֹרְאִים','קוֹרְאוֹת'],fr:'Il lit un livre dans la classe.'},
 {s:'שִׁירָה וְרוֹנִית ___ עִתּוֹן.',a:'קוֹרְאוֹת',o:['קוֹרֵא','קוֹרֵאת','קוֹרְאִים'],fr:'Shira et Ronit lisent un journal.'},
 {s:'יוֹאָב ___ בַּכִּתָּה.',a:'יוֹשֵׁב',o:['יוֹשֶׁבֶת','יוֹשְׁבִים','יוֹשְׁבוֹת'],fr:'Yoav est assis dans la classe.'},
 {s:'הֵם לֹא ___ בְּתֵל אָבִיב.',a:'גָּרִים',o:['גָּר','גָּרָה','גָּרוֹת'],fr:'Ils n’habitent pas à Tel Aviv.'},
 {s:'אַתְּ ___ עִבְרִית בְּתֵל אָבִיב?',a:'לוֹמֶדֶת',o:['לוֹמֵד','לוֹמְדִים','לוֹמְדוֹת'],fr:'Tu apprends l’hébreu à Tel Aviv ? (femme)'},
 {s:'___ סֵפֶר.',a:'זֶה',o:['זֹאת','אֵלֶּה','מִי'],fr:'C’est un livre.'},
 {s:'___ כִּתָּה.',a:'זֹאת',o:['זֶה','אֵלֶּה','הוּא'],fr:'C’est une classe.'},
 {s:'___ תַּלְמִידִים.',a:'אֵלֶּה',o:['זֶה','זֹאת','הִיא'],fr:'Ce sont des élèves.'}]},
{id:'l4',n:4,title:'L’adjectif et « où » ',sub:'Grand, petit, beau · איפה ou לאן · voler, voyager, faire, se promener',
 rule:`<p><b>L’adjectif</b> s’accorde en genre et en nombre avec le nom, et se place <b>après</b> lui : <span class="he">תַּלְמִידָה טוֹבָה</span> (une bonne élève), <span class="he">תַּלְמִידִים קְטַנִּים</span> (de petits élèves), <span class="he">כִּתָּה גְּדוֹלָה</span> (une grande classe).</p>
 <p><b>Deux façons de dire « où »</b> :<br><span class="he">אֵיפֹה</span> = où, quand on est quelque part (<span class="he">אֵיפֹה אַתָּה לוֹמֵד?</span> où étudies-tu ?)<br><span class="he">לְאָן</span> = vers où, quand on se déplace (<span class="he">לְאָן אַתָּה נוֹסֵעַ?</span> où vas-tu ?)</p>`,
 dialogue:[
 ['אַלּוֹן','שָׁלוֹם אִיתַי, לְאָן אַתָּה טָס?','shalom Itay, le-an ata tas ?','Bonjour Itay, où vas-tu en avion ?'],
 ['אִיתַי','אֲנִי טָס לְיִשְׂרָאֵל בְּמָטוֹס, וְאַתָּה אַלּוֹן לְאָן אַתָּה נוֹסֵעַ?','ani tas le-Israël be-matos, ve-ata Alon le-an ata nosea ?','Je vais en Israël en avion, et toi Alon, où voyages-tu ?'],
 ['אַלּוֹן','אֲנִי נוֹסֵעַ בְּרַכֶּבֶת לְפָּרִיז.','ani nosea be-rakévet le-Paris.','Je voyage en train à Paris.'],
 ['אִיתַי','עִם מִי אַתָּה נוֹסֵעַ?','im mi ata nosea ?','Avec qui voyages-tu ?'],
 ['אַלּוֹן','אֲנִי נוֹסֵעַ עִם יַעֲרָה. פָּרִיז זֹאת עִיר גְּדוֹלָה וְיָפָה.','ani nosea im Yaara. Paris zot ir gdola ve-yafa.','Je voyage avec Yaara. Paris est une grande et belle ville.'],
 ['אִיתַי','גַּם יְרוּשָׁלַיִם זֹאת עִיר גְּדוֹלָה וְיָפָה.','gam Yerouchalayim zot ir gdola ve-yafa.','Jérusalem aussi est une grande et belle ville.'],
 ['אַלּוֹן','אִיתַי, מָה אַתָּה עוֹשֶׂה בְּיִשְׂרָאֵל?','Itay, ma ata ossé be-Israël ?','Itay, que fais-tu en Israël ?'],
 ['אִיתַי','בְּיִשְׂרָאֵל אֲנִי מְטַיֵּיל בִּירוּשָׁלַיִם וּבְתֵל אָבִיב.','be-Israël ani metayel be-Yerouchalayim ou-be-Tel Aviv.','En Israël je me promène à Jérusalem et à Tel Aviv.']],
 words:[['עִיר','ir','ville'],['גָּדוֹל','gadol','grand (masc.)'],['גְּדוֹלָה','gdola','grande (fém.)'],['יָפֶה','yafé','beau'],['יָפָה','yafa','belle'],['טוֹב','tov','bon'],['טוֹבָה','tova','bonne'],['קָטָן','katan','petit'],['קְטַנָּה','ktana','petite'],
 ['יְרוּשָׁלַיִם','Yerouchalayim','Jérusalem'],['לְאָן','le-an','(vers) où ?'],['מָטוֹס','matos','avion'],['רַכֶּבֶת','rakévet','train'],['פָּרִיז','Paris','Paris'],['עִם','im','avec']],
 verbs:[
 {inf:'לָטוּס',itr:'latous',fr:'voler (en avion)',f:[['טָס','tas'],['טָסָה','tasa'],['טָסִים','tasim'],['טָסוֹת','tasot']]},
 {inf:'לִנְסֹעַ',itr:'linsoa',fr:'voyager, partir',f:[['נוֹסֵעַ','nosea'],['נוֹסַעַת','nossaat'],['נוֹסְעִים','nosim'],['נוֹסְעוֹת','nosot']]},
 {inf:'לַעֲשׂוֹת',itr:'laassot',fr:'faire',f:[['עוֹשֶׂה','ossé'],['עוֹשָׂה','ossa'],['עוֹשִׂים','ossim'],['עוֹשׂוֹת','ossot']]},
 {inf:'לְטַיֵּיל',itr:'letayel',fr:'se promener',f:[['מְטַיֵּיל','metayel'],['מְטַיֶּלֶת','metayélet'],['מְטַיְּלִים','metaylim'],['מְטַיְּלוֹת','metaylot']]}],
 phrases:[['לְאָן אַתָּה נוֹסֵעַ?','le-an ata nosea ?','Tu vas où ? (voyage, à un homme)'],['לְאָן אַתְּ נוֹסַעַת?','le-an at nossaat ?','Tu vas où ? (à une femme)'],['אֲנִי נוֹסֵעַ לְתֵל אָבִיב.','ani nosea le-Tel Aviv.','Je vais à Tel Aviv.'],['אֲנִי נוֹסֵעַ בְּרַכֶּבֶת.','ani nosea be-rakévet.','Je voyage en train.'],['עִם מִי אַתָּה נוֹסֵעַ?','im mi ata nosea ?','Avec qui voyages-tu ?'],['זֹאת עִיר גְּדוֹלָה וְיָפָה.','zot ir gdola ve-yafa.','C’est une grande et belle ville.'],['מָה אַתָּה עוֹשֶׂה?','ma ata ossé ?','Qu’est-ce que tu fais ?'],['אֲנִי מְטַיֵּיל בִּירוּשָׁלַיִם.','ani metayel be-Yerouchalayim.','Je me promène à Jérusalem.']],
 fills:[
 {s:'לְאָן אַתֶּם ___?',a:'טָסִים',o:['טָס','טָסָה','טָסוֹת'],fr:'Où allez-vous en avion ?'},
 {s:'הֵן ___ לְפָּרִיז.',a:'נוֹסְעוֹת',o:['נוֹסֵעַ','נוֹסַעַת','נוֹסְעִים'],fr:'Elles voyagent à Paris.'},
 {s:'יַעֲרָה ___ בְּפָּרִיז עִם אִיתַי.',a:'מְטַיֶּלֶת',o:['מְטַיֵּיל','מְטַיְּלִים','מְטַיְּלוֹת'],fr:'Yaara se promène à Paris avec Itay.'},
 {s:'מָה אַתָּה ___ בְּיִשְׂרָאֵל?',a:'עוֹשֶׂה',o:['עוֹשָׂה','עוֹשִׂים','עוֹשׂוֹת'],fr:'Que fais-tu en Israël ?'},
 {s:'תַּלְמִידָה ___',a:'טוֹבָה',o:['טוֹב','טוֹבִים','טוֹבוֹת'],fr:'Une bonne élève.'},
 {s:'עִיר ___',a:'גְּדוֹלָה',o:['גָּדוֹל','גְּדוֹלִים','גְּדוֹלוֹת'],fr:'Une grande ville.'},
 {s:'תַּלְמִידִים ___',a:'קְטַנִּים',o:['קָטָן','קְטַנָּה','קְטַנּוֹת'],fr:'De petits élèves.'}]},
{id:'l5',n:5,title:'Il y a, il n’y a pas',sub:'יֵשׁ et אֵין · l’appartement · voir, entendre, travailler, se reposer',
 rule:`<p>En français « il y a » est une locution impersonnelle. En hébreu, il y a <b>un mot pour l’existence</b> et <b>un mot pour l’absence</b> :</p>
 <p><span class="he">יֵשׁ</span> (yesh) = il y a · <span class="he">אֵין</span> (ein) = il n’y a pas</p>
 <p><span class="he">יֵשׁ סֵפֶר</span> il y a un livre · <span class="he">אֵין סֵפֶר</span> il n’y a pas de livre<br><span class="he">יֵשׁ תַּלְמִידִים בַּכִּתָּה</span> il y a des élèves dans la classe</p>
 <p>Le <b>pluriel irrégulier</b> de certains mots est à apprendre par cœur : <span class="he">שֻׁלְחָן / שֻׁלְחָנוֹת</span>, <span class="he">חַלּוֹן / חַלּוֹנוֹת</span>.</p>`,
 dialogue:[
 ['','אֶלְעָד גָּר בְּתֵל אָבִיב. הוּא לוֹמֵד עִבְרִית בְּאוּלְפָּן בְּתֵל אָבִיב.','Elad gar be-Tel Aviv. hou lomed ivrit be-oulpan be-Tel Aviv.','Elad habite à Tel Aviv. Il apprend l’hébreu dans un oulpan à Tel Aviv.'],
 ['','הוּא גָּר עַל יַד תֵּל אָבִיב בְּדִירָה קְטַנָּה. בַּדִּירָה יֵשׁ שֻׁלְחָן גָּדוֹל, כִּיסֵּא וּמִטָּה קְטַנָּה.','hou gar al yad Tel Aviv be-dira ktana. ba-dira yesh choulhan gadol, kissé ou-mita ktana.','Il habite à côté de Tel Aviv dans un petit appartement. Dans l’appartement il y a une grande table, une chaise et un petit lit.'],
 ['','בַּדִּירָה יֵשׁ סְפָרִים אֲבָל אֵין טֶלֶוִיזְיָה. אֶלְעָד לוֹמֵד בַּדִּירָה, קוֹרֵא סֵפֶר וְשׁוֹמֵעַ מוּסִיקָה.','ba-dira yesh sfarim aval ein televizya. Elad lomed ba-dira, kore séfer ve-shomea mousika.','Dans l’appartement il y a des livres mais pas de télévision. Elad étudie à la maison, lit un livre et écoute de la musique.'],
 ['','מֵהַחַלּוֹן בַּדִּירָה הוּא רוֹאֶה מְכוֹנִיּוֹת, אוֹטוֹבּוּסִים וְגַם גִּנָּה גְּדוֹלָה.','me-ha-halon ba-dira hou roé mekhoniyot, otobousim ve-gam guina gdola.','De la fenêtre de l’appartement il voit des voitures, des bus et aussi un grand jardin.'],
 ['','בְּשַׁבָּת, אֶלְעָד לֹא עוֹבֵד וְלֹא לוֹמֵד הוּא נָח.','be-Shabbat, Elad lo oved ve-lo lomed hou nah.','Le Shabbat, Elad ne travaille pas et n’étudie pas : il se repose.']],
 words:[['יֵשׁ','yesh','il y a'],['אֵין','ein','il n’y a pas'],['אֲבָל','aval','mais'],['טֶלֶוִיזְיָה','televizya','télévision'],['מוּסִיקָה','mousika','musique'],['חַלּוֹן','halon','fenêtre'],['מְכוֹנִית','mekhonit','voiture'],['אוֹטוֹבּוּס','otobous','bus'],['גִּנָּה','guina','jardin'],
 ['אוּלְפָּן','oulpan','école d’hébreu'],['עַל יַד','al yad','à côté de'],['דִּירָה','dira','appartement'],['סֵפֶר','séfer','livre'],['שֻׁלְחָן','choulhan','table'],['כִּיסֵּא','kissé','chaise'],['מִטָּה','mita','lit'],['שַׁבָּת','Shabbat','Shabbat, samedi']],
 verbs:[
 {inf:'לִשְׁמֹעַ',itr:'lishmoa',fr:'entendre, écouter',f:[['שׁוֹמֵעַ','shomea'],['שׁוֹמַעַת','shoma\'at'],['שׁוֹמְעִים','shomim'],['שׁוֹמְעוֹת','shomot']]},
 {inf:'לִרְאוֹת',itr:'lirot',fr:'voir',f:[['רוֹאֶה','roé'],['רוֹאָה','roa'],['רוֹאִים','roim'],['רוֹאוֹת','ro-ot']]},
 {inf:'לַעֲבֹד',itr:'laavod',fr:'travailler',f:[['עוֹבֵד','oved'],['עוֹבֶדֶת','ovédet'],['עוֹבְדִים','ovdim'],['עוֹבְדוֹת','ovdot']]},
 {inf:'לָנוּחַ',itr:'lanoua',fr:'se reposer',f:[['נָח','nah'],['נָחָה','naha'],['נָחִים','nahim'],['נָחוֹת','nahot']]}],
 phrases:[['יֵשׁ אוֹטוֹבּוּס?','yesh otobous ?','Il y a un bus ?'],['אֵין אוֹטוֹבּוּס.','ein otobous.','Il n’y a pas de bus.'],['בַּדִּירָה יֵשׁ טֶלֶוִיזְיָה.','ba-dira yesh televizya.','Dans l’appartement il y a une télévision.'],['אֵין שֻׁלְחָן בַּכִּתָּה.','ein choulhan ba-kita.','Il n’y a pas de table dans la classe.'],['אֲנִי שׁוֹמֵעַ מוּסִיקָה.','ani shomea mousika.','J’écoute de la musique.'],['בְּשַׁבָּת אֲנִי נָח.','be-Shabbat ani nah.','Le Shabbat je me repose. (homme)'],['אֲנִי רוֹאֶה גִּנָּה גְּדוֹלָה.','ani roé guina gdola.','Je vois un grand jardin.'],['אֲנִי לֹא עוֹבֵד בְּשַׁבָּת.','ani lo oved be-Shabbat.','Je ne travaille pas le Shabbat.']],
 fills:[
 {s:'___ טֶלֶוִיזְיָה בַּדִּירָה.',a:'אֵין',o:['יֵשׁ','לֹא','אֲבָל'],fr:'Il n’y a pas de télévision dans l’appartement.'},
 {s:'בַּכִּתָּה ___ תַּלְמִידִים.',a:'יֵשׁ',o:['אֵין','לֹא','גַּם'],fr:'Dans la classe il y a des élèves.'},
 {s:'הִיא ___ מוּסִיקָה.',a:'שׁוֹמַעַת',o:['שׁוֹמֵעַ','שׁוֹמְעִים','שׁוֹמְעוֹת'],fr:'Elle écoute de la musique.'},
 {s:'הֵם ___ מְכוֹנִיּוֹת.',a:'רוֹאִים',o:['רוֹאֶה','רוֹאָה','רוֹאוֹת'],fr:'Ils voient des voitures.'},
 {s:'אַתֶּן ___ בָּאוּלְפָּן?',a:'עוֹבְדוֹת',o:['עוֹבֵד','עוֹבֶדֶת','עוֹבְדִים'],fr:'Vous (femmes) travaillez à l’oulpan ?'},
 {s:'הֵם ___ בְּשַׁבָּת.',a:'נָחִים',o:['נָח','נָחָה','נָחוֹת'],fr:'Ils se reposent le Shabbat.'}]},
{id:'l7',n:7,title:'Ceci, cela, cette…',sub:'הַזֶּה, הַזֹּאת, הָאֵלֶּה · la journée · manger, boire, aller, venir, vouloir',
 rule:`<p>Pour dire <b>« ce / cette / ces »</b>, on met l’article <span class="he">הַ</span> sur le nom, puis le démonstratif <b>après</b>, avec l’article aussi :</p>
 <p><span class="he m">הַשֻּׁלְחָן הַזֶּה</span> cette table · <span class="he f">הַמִּטָּה הַזֹּאת</span> ce lit · <span class="he">הַתַּלְמִידִים הָאֵלֶּה</span> ces élèves</p>
 <p>Avec un adjectif : <span class="he">הַמִּטָּה הַקְּטַנָּה הַזֹּאת</span> (ce petit lit). L’ordre : nom, adjectif, démonstratif.</p>
 <p><b>« À » / « vers »</b> : <span class="he">לְ</span> = à un, à une, à des · <span class="he">לְ + הַ = לַ</span> = au, à la, aux (<span class="he">לַקּוֹלְנוֹעַ</span> au cinéma).</p>`,
 dialogue:[
 ['','אֲרִיאֵל לוֹמֵד עִבְרִית בְּכִתָּה בִּירוּשָׁלַיִם. בַּבֹּקֶר הוּא קָם מוּקְדָּם, מִתְרַחֵץ וְאוֹכֵל אֲרוּחַת בֹּקֶר: עוּגָה, פֵּרוֹת, וְשׁוֹתֶה קָפֶה.','Ariel lomed ivrit be-kita be-Yerouchalayim. ba-boker hou kam moukdam, mitrahets ve-okhel arouhat boker : ouga, perot, ve-shoté kafé.','Ariel apprend l’hébreu dans une classe à Jérusalem. Le matin il se lève tôt, se lave et prend le petit-déjeuner : gâteau, fruits, et boit un café.'],
 ['','הוּא נוֹסֵעַ בְּאוֹטוֹבּוּס לָאוּלְפָּן.','hou nosea be-otobous la-oulpan.','Il va à l’oulpan en bus.'],
 ['','בַּכִּתָּה יֵשׁ הַרְבֵּה תַּלְמִידִים. סִיגָל בָּאָה גַּם לִלְמֹד. אֲרִיאֵל יוֹשֵׁב עַל יַד סִיגָל.','ba-kita yesh harbé talmidim. Sigal baa gam lilmod. Ariel yoshev al yad Sigal.','Dans la classe il y a beaucoup d’élèves. Sigal vient aussi apprendre. Ariel est assis à côté de Sigal.'],
 ['','בַּצָּהֳרַיִם הוּא הוֹלֵךְ לֶאֱכֹל בְּמִסְעָדָה אֲרוּחַת צָהֳרַיִם עִם הַחֲבֵרִים. הֵם יוֹשְׁבִים, אוֹכְלִים וּמְדַבְּרִים.','ba-tsohoraïm hou holekh leékhol be-misada arouhat tsohoraïm im ha-havérim. hem yoshvim, okhlim ou-medabrim.','À midi il va manger dans un restaurant, un déjeuner avec les amis. Ils sont assis, mangent et parlent.'],
 ['','בָּעֶרֶב הוּא הוֹלֵךְ לַקּוֹלְנוֹעַ עִם סִיגָל. הֵם רוֹצִים לִרְאוֹת סֶרֶט טוֹב בַּקּוֹלְנוֹעַ.','ba-érev hou holekh la-kolnoa im Sigal. hem rotsim lirot séret tov ba-kolnoa.','Le soir il va au cinéma avec Sigal. Ils veulent voir un bon film au cinéma.']],
 words:[['בֹּקֶר','boker','matin'],['מוּקְדָּם','moukdam','tôt'],['אֲרוּחַת בֹּקֶר','arouhat boker','petit-déjeuner'],['עוּגָה','ouga','gâteau'],['פְּרִי','pri','fruit'],['פֵּרוֹת','perot','fruits'],['קָפֶה','kafé','café'],
 ['צָהֳרַיִם','tsohoraïm','midi, après-midi'],['מִסְעָדָה','misada','restaurant'],['אֲרוּחַת צָהֳרַיִם','arouhat tsohoraïm','déjeuner'],['חָבֵר','havér','ami'],['חֲבֵרָה','havéra','amie'],['חֲבֵרִים','havérim','amis'],['עֶרֶב','érev','soir'],['קוֹלְנוֹעַ','kolnoa','cinéma'],['סֶרֶט','séret','film'],['הַרְבֵּה','harbé','beaucoup'],['הַזֶּה','ha-zé','ce (masc.)'],['הַזֹּאת','ha-zot','cette (fém.)'],['הָאֵלֶּה','ha-élé','ces']],
 verbs:[
 {inf:'לָקוּם',itr:'lakoum',fr:'se lever',f:[['קָם','kam'],['קָמָה','kama'],['קָמִים','kamim'],['קָמוֹת','kamot']]},
 {inf:'לְהִתְרַחֵץ',itr:'lehitrahets',fr:'se laver',f:[['מִתְרַחֵץ','mitrahets'],['מִתְרַחֶצֶת','mitrahétsét'],['מִתְרַחֲצִים','mitrahatsim'],['מִתְרַחֲצוֹת','mitrahatsot']]},
 {inf:'לֶאֱכֹל',itr:'leékhol',fr:'manger',f:[['אוֹכֵל','okhel'],['אוֹכֶלֶת','okhélet'],['אוֹכְלִים','okhlim'],['אוֹכְלוֹת','okhlot']]},
 {inf:'לִשְׁתּוֹת',itr:'lishtot',fr:'boire',f:[['שׁוֹתֶה','shoté'],['שׁוֹתָה','shota'],['שׁוֹתִים','shotim'],['שׁוֹתוֹת','shotot']]},
 {inf:'לָלֶכֶת',itr:'lalékhét',fr:'aller (à pied)',f:[['הוֹלֵךְ','holekh'],['הוֹלֶכֶת','holékhét'],['הוֹלְכִים','holkhim'],['הוֹלְכוֹת','holkhot']]},
 {inf:'לִרְצוֹת',itr:'lirtsot',fr:'vouloir',f:[['רוֹצֶה','rotsé'],['רוֹצָה','rotsa'],['רוֹצִים','rotsim'],['רוֹצוֹת','rotsot']]},
 {inf:'לָבוֹא',itr:'lavo',fr:'venir',f:[['בָּא','ba'],['בָּאָה','baa'],['בָּאִים','baim'],['בָּאוֹת','baot']]},
 {inf:'לְדַבֵּר',itr:'ledaber',fr:'parler',f:[['מְדַבֵּר','medaber'],['מְדַבֶּרֶת','medabéret'],['מְדַבְּרִים','medabrim'],['מְדַבְּרוֹת','medabrot']]}],
 phrases:[['מָה אַתָּה רוֹצֶה לִשְׁתּוֹת?','ma ata rotsé lishtot ?','Que veux-tu boire ?'],['אֲנִי רוֹצֶה קָפֶה.','ani rotsé kafé.','Je veux un café. (homme)'],['אֲנִי רוֹצָה עוּגָה.','ani rotsa ouga.','Je veux un gâteau. (femme)'],['אֲנִי הוֹלֵךְ לַמִּסְעָדָה.','ani holekh la-misada.','Je vais au restaurant.'],['אַתָּה בָּא לַקּוֹלְנוֹעַ?','ata ba la-kolnoa ?','Tu viens au cinéma ?'],['הַסֶּרֶט הַזֶּה טוֹב.','ha-séret ha-zé tov.','Ce film est bon.'],['אֲנִי אוֹכֵל אֲרוּחַת בֹּקֶר.','ani okhel arouhat boker.','Je prends mon petit-déjeuner.'],['אֲנִי קָם מוּקְדָּם.','ani kam moukdam.','Je me lève tôt.']],
 fills:[
 {s:'הַמִּטָּה ___',a:'הַזֹּאת',o:['הַזֶּה','הָאֵלֶּה','זֹאת'],fr:'Ce lit.'},
 {s:'הַסֶּרֶט ___',a:'הַזֶּה',o:['הַזֹּאת','הָאֵלֶּה','זֶה'],fr:'Ce film.'},
 {s:'הַתַּלְמִידִים ___ טוֹבִים.',a:'הָאֵלֶּה',o:['הַזֶּה','הַזֹּאת','אֵלֶּה'],fr:'Ces élèves sont bons.'},
 {s:'הִיא ___ מוּקְדָּם.',a:'קָמָה',o:['קָם','קָמִים','קָמוֹת'],fr:'Elle se lève tôt.'},
 {s:'הֵם ___ קָפֶה.',a:'שׁוֹתִים',o:['שׁוֹתֶה','שׁוֹתָה','שׁוֹתוֹת'],fr:'Ils boivent du café.'},
 {s:'הֵם ___ לַקּוֹלְנוֹעַ.',a:'הוֹלְכִים',o:['הוֹלֵךְ','הוֹלֶכֶת','הוֹלְכוֹת'],fr:'Ils vont au cinéma.'},
 {s:'אֲנִי הוֹלֵךְ ___ מִסְעָדָה.',a:'לְ',o:['לַ','בַּ','מִ'],fr:'Je vais dans un restaurant. (à un restaurant)'}]},
{id:'l8',n:8,title:'Avoir au présent',sub:'יֵשׁ לִי · אֵין לִי · il n’y a pas de verbe « avoir »',
 rule:`<p>L’hébreu n’a <b>pas de verbe « avoir »</b>. On utilise <span class="he">יֵשׁ</span> (il y a) ou <span class="he">אֵין</span> (il n’y a pas) avec la préposition <span class="he">לְ</span> (à) qui se décline selon le possesseur.</p>
 <p><span class="he">יֵשׁ לִי סֵפֶר</span> = j’ai un livre (littéralement : il y a à moi un livre)<br><span class="he">אֵין לִי סֵפֶר</span> = je n’ai pas de livre</p>
 <p><b>Avec un nom</b> : <span class="he">יֵשׁ לְאִילָן סֵפֶר</span> ou <span class="he">לְאִילָן יֵשׁ סֵפֶר</span> : l’ordre peut changer, le sens reste le même.</p>
 <p>Les formes ressemblent aux pronoms : <span class="he m">לְךָ</span> (à toi, masc.) · <span class="he f">לָךְ</span> (à toi, fém.) · <span class="he m">לוֹ</span> (à lui) · <span class="he f">לָהּ</span> (à elle).</p>`,
 dialogue:[
 ['עֹמֶר','מוֹרָן, יֵשׁ לָךְ סֵפֶר?','Moran, yesh lakh séfer ?','Moran, tu as un livre ?'],
 ['מוֹרָן','כֵּן, יֵשׁ לִי סֵפֶר.','kén, yesh li séfer.','Oui, j’ai un livre.'],
 ['עֹמֶר','וּלְאִילָן וְנִמְרוֹד, יֵשׁ סֵפֶר?','ou-le-Ilan ve-Nimrod, yesh séfer ?','Et Ilan et Nimrod, ils ont un livre ?'],
 ['מוֹרָן','לֹא, אֵין לָהֶם סֵפֶר. וּלְךָ עֹמֶר יֵשׁ סֵפֶר?','lo, ein lahem séfer. ou-lekha Omer yesh séfer ?','Non, ils n’ont pas de livre. Et toi Omer, as-tu un livre ?'],
 ['עֹמֶר','כֵּן, יֵשׁ לִי סֵפֶר.','kén, yesh li séfer.','Oui, j’ai un livre.']],
 words:[['לִי','li','à moi (j’ai)'],['לְךָ','lekha','à toi, masc. (tu as)'],['לָךְ','lakh','à toi, fém. (tu as)'],['לוֹ','lo','à lui (il a)'],['לָהּ','la','à elle (elle a)'],['לָנוּ','lanou','à nous (nous avons)'],['לָכֶם','lakhem','à vous, masc. (vous avez)'],['לָכֶן','lakhen','à vous, fém. (vous avez)'],['לָהֶם','lahem','à eux (ils ont)'],['לָהֶן','lahen','à elles (elles ont)'],['יֵשׁ לִי','yesh li','j’ai'],['אֵין לִי','ein li','je n’ai pas']],
 verbs:[],
 phrases:[['יֵשׁ לִי סֵפֶר.','yesh li séfer.','J’ai un livre.'],['אֵין לִי מְכוֹנִית.','ein li mekhonit.','Je n’ai pas de voiture.'],['יֵשׁ לְךָ חָבֵר?','yesh lekha havér ?','Tu as un ami ? (à un homme)'],['יֵשׁ לָךְ חֲבֵרָה?','yesh lakh havéra ?','Tu as une amie ? (à une femme)'],['יֵשׁ לָנוּ דִּירָה קְטַנָּה.','yesh lanou dira ktana.','Nous avons un petit appartement.'],['לְאִילָן יֵשׁ גִּנָּה.','le-Ilan yesh guina.','Ilan a un jardin.'],['יֵשׁ לָהֶם הַרְבֵּה חֲבֵרִים.','yesh lahem harbé havérim.','Ils ont beaucoup d’amis.'],['אֵין לָהּ טֶלֶוִיזְיָה.','ein la televizya.','Elle n’a pas de télévision.']],
 fills:[
 {s:'יֵשׁ ___ סֵפֶר. (אֲנִי)',a:'לִי',o:['לְךָ','לוֹ','לָהּ'],fr:'J’ai un livre.'},
 {s:'יֵשׁ ___ מִטָּה. (הִיא)',a:'לָהּ',o:['לוֹ','לִי','לָנוּ'],fr:'Elle a un lit.'},
 {s:'אֵין ___ מְכוֹנִית. (אֲנַחְנוּ)',a:'לָנוּ',o:['לָהֶם','לִי','לָכֶם'],fr:'Nous n’avons pas de voiture.'},
 {s:'יֵשׁ ___ חֲבֵרִים? (אַתֶּם)',a:'לָכֶם',o:['לָהֶם','לָנוּ','לְךָ'],fr:'Vous avez des amis ?'},
 {s:'אֵין ___ סֵפֶר. (הֵם)',a:'לָהֶם',o:['לָכֶם','לָהֶן','לוֹ'],fr:'Ils n’ont pas de livre.'},
 {s:'יֵשׁ ___ שֻׁלְחָן. (אַתָּה)',a:'לְךָ',o:['לָךְ','לוֹ','לִי'],fr:'Tu as une table. (à un homme)'},
 {s:'לְאִילָן ___ מְכוֹנִית.',a:'יֵשׁ',o:['אֵין','לוֹ','לִי'],fr:'Ilan a une voiture.'}]},
{id:'l9',n:9,title:'Patience !',sub:'Le cours, la ville, le bruit · aimer, raconter, enseigner',
 rule:`<p>Pas de règle nouvelle dans cette leçon : c’est une leçon de <b>pratique</b>. Tu y retrouves <span class="he">יֵשׁ לוֹ</span> (il a), <span class="he">אֵין לוֹ</span> (il n’a pas), <span class="he">יֵשׁ לָהּ</span> (elle a) et l’accord de l’adjectif après le nom.</p>
 <p>Nouveauté de vocabulaire : <span class="he">כַּמּוּבָן</span> (évidemment) et trois verbes courants : <span class="he">לֶאֱהוֹב</span> (aimer), <span class="he">לְסַפֵּר</span> (raconter), <span class="he">לְלַמֵּד</span> (enseigner).</p>`,
 dialogue:[
 ['','לְאוֹרֵן יֵשׁ שִׁיעוּר. בַּשִּׁיעוּר הוּא עוֹשֶׂה הַרְבֵּה דְּבָרִים, הוּא לוֹמֵד לִקְרֹא, לִכְתֹּב וְגַם כַּמּוּבָן לְדַבֵּר.','le-Oren yesh shiour. ba-shiour hou ossé harbé dvarim, hou lomed likro, likhtov ve-gam kamouvan ledaber.','Oren a un cours. Pendant le cours il fait beaucoup de choses : il apprend à lire, à écrire et aussi, évidemment, à parler.'],
 ['','בַּכִּתָּה הוּא מְסַפֵּר לַתַּלְמִידִים מֵאֵיפֹה הוּא בָּא. לְאוֹרֵן יֵשׁ מוֹרָה טוֹבָה. הוּא אוֹהֵב לִלְמֹד עִם הַמּוֹרָה וְהַתַּלְמִידִים.','ba-kita hou mesaper la-talmidim me-eyfo hou ba. le-Oren yesh mora tova. hou ohev lilmod im ha-mora ve-ha-talmidim.','En classe il raconte aux élèves d’où il vient. Oren a une bonne enseignante. Il aime apprendre avec l’enseignante et les élèves.'],
 ['','יֵשׁ לוֹ גַּם חֲבֵרִים טוֹבִים בַּכִּתָּה. הַמּוֹרָה מְלַמֶּדֶת טוֹב וְיֵשׁ לָהּ הַרְבֵּה סַבְלָנוּת.','yesh lo gam havérim tovim ba-kita. ha-mora melamédet tov ve-yesh la harbé savlanout.','Il a aussi de bons amis dans la classe. L’enseignante enseigne bien et elle a beaucoup de patience.'],
 ['','בְּשַׁבָּת אוֹרֵן לֹא לוֹמֵד, אֵין לוֹ שִׁיעוּר, יֵשׁ לוֹ זְמַן לְטַיֵּיל בְּמֶרְכַּז הָעִיר. בְּמֶרְכַּז הָעִיר יֵשׁ הַרְבֵּה חֲנוּיּוֹת וְהַרְבֵּה מְכוֹנִיּוֹת וְרַעַשׁ. אֲבָל אֵין הַרְבֵּה מִסְעָדוֹת.','be-Shabbat Oren lo lomed, ein lo shiour, yesh lo zman letayel be-merkaz ha-ir. be-merkaz ha-ir yesh harbé hanouyot ve-harbé mekhoniyot ve-raash. aval ein harbé misadot.','Le Shabbat Oren n’étudie pas, il n’a pas de cours, il a le temps de se promener au centre-ville. Au centre-ville il y a beaucoup de magasins, beaucoup de voitures et du bruit. Mais il n’y a pas beaucoup de restaurants.']],
 words:[['שִׁיעוּר','shiour','cours, leçon'],['דָּבָר','davar','chose'],['דְּבָרִים','dvarim','choses'],['כַּמּוּבָן','kamouvan','évidemment'],['מוֹרֶה','moré','enseignant'],['מוֹרָה','mora','enseignante'],['סַבְלָנוּת','savlanout','patience'],['זְמַן','zman','temps'],['מֶרְכָּז','merkaz','centre'],['מֶרְכַּז הָעִיר','merkaz ha-ir','centre-ville'],['חֲנוּת','hanout','magasin'],['חֲנוּיּוֹת','hanouyot','magasins'],['רַעַשׁ','raash','bruit']],
 verbs:[
 {inf:'לֶאֱהוֹב',itr:'léehov',fr:'aimer',f:[['אוֹהֵב','ohev'],['אוֹהֶבֶת','ohévet'],['אוֹהֲבִים','ohavim'],['אוֹהֲבוֹת','ohavot']]},
 {inf:'לְסַפֵּר',itr:'lesaper',fr:'raconter',f:[['מְסַפֵּר','mesaper'],['מְסַפֶּרֶת','mesapéret'],['מְסַפְּרִים','mesaprim'],['מְסַפְּרוֹת','mesaprot']]},
 {inf:'לְלַמֵּד',itr:'lelamed',fr:'enseigner',f:[['מְלַמֵּד','melamed'],['מְלַמֶּדֶת','melamédet'],['מְלַמְּדִים','melamdim'],['מְלַמְּדוֹת','melamdot']]}],
 phrases:[['אֲנִי אוֹהֵב לִלְמֹד עִבְרִית.','ani ohev lilmod ivrit.','J’aime apprendre l’hébreu. (homme)'],['אֲנִי אוֹהֶבֶת לְטַיֵּיל.','ani ohévet letayel.','J’aime me promener. (femme)'],['הַמּוֹרָה טוֹבָה.','ha-mora tova.','L’enseignante est bonne.'],['יֵשׁ לִי שִׁיעוּר.','yesh li shiour.','J’ai un cours.'],['אֵין לִי זְמַן.','ein li zman.','Je n’ai pas le temps.'],['יֵשׁ הַרְבֵּה חֲנוּיּוֹת בְּמֶרְכַּז הָעִיר.','yesh harbé hanouyot be-merkaz ha-ir.','Il y a beaucoup de magasins au centre-ville.'],['יֵשׁ רַעַשׁ.','yesh raash.','Il y a du bruit.'],['כַּמּוּבָן!','kamouvan !','Évidemment !']],
 fills:[
 {s:'הַמּוֹרִים ___ טוֹב.',a:'מְלַמְּדִים',o:['מְלַמֵּד','מְלַמֶּדֶת','מְלַמְּדוֹת'],fr:'Les enseignants enseignent bien.'},
 {s:'שִׁירָה ___ לִלְמֹד עִם אוֹרֵן.',a:'אוֹהֶבֶת',o:['אוֹהֵב','אוֹהֲבִים','אוֹהֲבוֹת'],fr:'Shira aime étudier avec Oren.'},
 {s:'הֵן ___ בְּמֶרְכַּז הָעִיר.',a:'מְטַיְּלוֹת',o:['מְטַיֵּיל','מְטַיֶּלֶת','מְטַיְּלִים'],fr:'Elles se promènent au centre-ville.'},
 {s:'אֲנַחְנוּ ___ הַרְבֵּה דְּבָרִים. (גְּבָרִים)',a:'עוֹשִׂים',o:['עוֹשֶׂה','עוֹשָׂה','עוֹשׂוֹת'],fr:'Nous faisons beaucoup de choses.'},
 {s:'הַמּוֹרָה ___ לַתַּלְמִידִים.',a:'מְסַפֶּרֶת',o:['מְסַפֵּר','מְסַפְּרִים','מְסַפְּרוֹת'],fr:'L’enseignante raconte aux élèves.'},
 {s:'יֵשׁ ___ זְמַן. (הוּא)',a:'לוֹ',o:['לָהּ','לִי','לָנוּ'],fr:'Il a le temps.'}]},
{id:'l10',n:10,title:'J’aime Maya : le complément d’objet',sub:'אֶת devant un complément défini',
 rule:`<p>Le <b>complément d’objet direct (COD)</b> répond à la question « quoi ? » : <i>Je mange quoi ? → une pomme.</i></p>
 <p><b>COD indéfini</b> (une pomme) : rien de spécial.<br><span class="he">אֲנִי אוֹכֵל תַּפּוּחַ</span> = je mange une pomme.</p>
 <p><b>COD défini</b> (la pomme) : le verbe est suivi de <span class="he">אֶת</span>, et le nom porte l’article <span class="he">הַ</span>.<br><span class="he">אֲנִי אוֹכֵל אֶת הַתַּפּוּחַ</span> = je mange la pomme.</p>
 <p>🔑 <b>Quand il y a <span class="he">הַ</span> sur un COD, il y a <span class="he">אֶת</span> avant.</b></p>
 <p><b>Les prénoms</b> sont toujours définis : <span class="he">אֶת</span> sans <span class="he">הַ</span>.<br><span class="he">אֲנִי אוֹהֵב אֶת מָיָה</span> = j’aime Maya.</p>`,
 dialogue:[
 ['','יוֹאָב רוֹאֶה סֶרֶט. הוּא רוֹאֶה אֶת הַסֶּרֶט עִם מָיָה.','Yoav roé séret. hou roé et ha-séret im Maya.','Yoav regarde un film. Il regarde le film avec Maya.'],
 ['','הַמּוֹרָה מְלַמֶּדֶת תַּלְמִידִים. הַמּוֹרָה מְלַמֶּדֶת אֶת הַתַּלְמִידִים בַּכִּתָּה.','ha-mora melamédet talmidim. ha-mora melamédet et ha-talmidim ba-kita.','L’enseignante enseigne à des élèves. Elle enseigne aux élèves dans la classe.'],
 ['','אֲנִי אוֹהֵב לְטַיֵּיל בְּתֵל אָבִיב. אֲנִי אוֹהֵב אֶת תֵּל אָבִיב.','ani ohev letayel be-Tel Aviv. ani ohev et Tel Aviv.','J’aime me promener à Tel Aviv. J’aime Tel Aviv.']],
 words:[['תַּפּוּחַ','tapouah','pomme'],['מִכְתָּב','mikhtav','lettre'],['עוּגָה','ouga','gâteau'],['סֶרֶט','séret','film'],['הַזֶּה','ha-zé','ce (masc.)'],['הַזֹּאת','ha-zot','cette (fém.)'],['אֶת','et','(marque le COD défini)'],['שִׁיעוּר','shiour','leçon']],
 verbs:[],
 phrases:[['אֲנִי קוֹרֵא אֶת הַסֵּפֶר.','ani koré et ha-séfer.','Je lis le livre.'],['אֲנִי כּוֹתֵב אֶת הַמִּכְתָּב.','ani kotev et ha-mikhtav.','J’écris la lettre.'],['אֲנִי רוֹצֶה אֶת הָעוּגָה הַזֹּאת.','ani rotsé et ha-ouga ha-zot.','Je veux ce gâteau.'],['אֲנִי אוֹהֵב אֶת מָיָה.','ani ohev et Maya.','J’aime Maya.'],['אֲנִי לוֹמֵד אֶת הַשִּׁיעוּר.','ani lomed et ha-shiour.','J’apprends la leçon.'],['הֵם רוֹצִים לִרְאוֹת אֶת הַסֶּרֶט הַזֶּה.','hem rotsim lirot et ha-séret ha-zé.','Ils veulent voir ce film.']],
 fills:[
 {s:'אֲנִי קוֹרֵא ___ הַסֵּפֶר.',a:'אֶת',o:['עִם','לְ','בְּ'],fr:'Je lis le livre.'},
 {s:'אֲנִי אוֹהֵב ___ מָיָה.',a:'אֶת',o:['עִם','לְ','שֶׁל'],fr:'J’aime Maya. (un prénom → אֶת)'},
 {s:'הַמּוֹרָה מְלַמֶּדֶת ___ הַתַּלְמִידִים.',a:'אֶת',o:['עִם','אֶל','מִן'],fr:'L’enseignante enseigne aux élèves.'},
 {s:'אֲנִי כּוֹתֵב ___ הַמִּכְתָּב.',a:'אֶת',o:['לְ','עִם','בְּ'],fr:'J’écris la lettre.'}]},
{id:'l11',n:11,title:'Affamé et assoiffé',sub:'après · ensuite · la relative שֶׁ',
 rule:`<p><b>Le relatif <span class="he">שֶׁ</span></b> (que, qui) : <span class="he">הַסֵּפֶר שֶׁאֲנִי קוֹרֵא</span> = le livre que je lis. En hébreu, un mot d’une seule lettre est <b>toujours collé</b> au mot suivant.</p>
 <p>Trois façons de dire « après », à ne pas confondre :</p>
 <p>• <span class="he">אַחַר כָּךְ</span> = ensuite (relie deux phrases)<br>• <span class="he">אַחֲרֵי</span> + nom = après (jamais suivi d’un verbe)<br>• <span class="he">אַחֲרֵי שֶׁ</span> + pronom + verbe conjugué = après que (jamais un infinitif)</p>
 <p><span class="he">אַחֲרֵי הַשִּׁיעוּר הוּא נָח</span> · <span class="he">אַחֲרֵי שֶׁהֵם שׁוֹתִים קָפֶה הֵם הוֹלְכִים</span></p>`,
 dialogue:[
 ['','לְאָסָף יֵשׁ הַרְבֵּה חֲבֵרִים. הַחֲבֵרִים שֶׁל אָסָף לוֹמְדִים גַּם בָּאוּלְפָּן.','le-Assaf yesh harbé havérim. ha-havérim shel Assaf lomdim gam ba-oulpan.','Assaf a beaucoup d’amis. Les amis d’Assaf étudient aussi à l’oulpan.'],
 ['','הֵם רוֹאִים אֶת אָסָף כִּמְעַט כָּל יוֹם. אָסָף לוֹמֵד, פּוֹתֵחַ אֶת הַסֵּפֶר וְקוֹרֵא. עַכְשָׁיו, אַחֲרֵי חֹדֶשׁ, הוּא קוֹרֵא יוֹתֵר טוֹב.','hem roim et Assaf kimat kol yom. Assaf lomed, potéah et ha-séfer ve-koré. akhshav, aharei hodesh, hou koré yoter tov.','Ils voient Assaf presque tous les jours. Assaf étudie, ouvre le livre et lit. Maintenant, après un mois, il lit mieux.'],
 ['','אַחֲרֵי הַשִּׁיעוּר הוּא עָיֵף, צָמֵא וְרָעֵב. אַחַר כָּךְ הוּא אוֹכֵל בַּבַּיִת וְנָח.','aharei ha-shiour hou ayéf, tsamé ve-raév. ahar kakh hou okhel ba-bayit ve-nah.','Après le cours il est fatigué, assoiffé et affamé. Ensuite il mange à la maison et se repose.'],
 ['','הֵם שׁוֹתִים קָפֶה בְּבֵית קָפֶה וְאוֹכְלִים עוּגָה טְעִימָה. אַחֲרֵי שֶׁהֵם שׁוֹתִים קָפֶה, הֵם הוֹלְכִים לְטַיֵּיל בְּמֶרְכַּז הָעִיר.','hem shotim kafé be-vet kafé ve-okhlim ouga téima. aharei shehem shotim kafé, hem holkhim letayel be-merkaz ha-ir.','Ils boivent un café dans un café et mangent un gâteau délicieux. Après avoir bu un café, ils vont se promener au centre-ville.']],
 words:[['שֶׁל','shel','de (appartenance)'],['גַּם','gam','aussi, même'],['כִּמְעַט','kimat','presque'],['כָּל','kol','tout, chaque'],['בַּיִת','bayit','maison'],['בָּתִּים','batim','maisons'],['יוֹם','yom','jour'],['יָמִים','yamim','jours'],['עַכְשָׁיו','akhshav','maintenant'],['אַחֲרֵי','aharei','après'],['חֹדֶשׁ','hodesh','mois'],['חֳדָשִׁים','hodashim','mois (pl.)'],['יוֹתֵר טוֹב','yoter tov','mieux'],['עָיֵף','ayéf','fatigué'],['עֲיֵפָה','ayéfa','fatiguée'],['צָמֵא','tsamé','assoiffé'],['צְמֵאָה','tsmeʼa','assoiffée'],['רָעֵב','raév','affamé'],['רְעֵבָה','reʼéva','affamée'],['אַחַר כָּךְ','ahar kakh','ensuite'],['בֵּית קָפֶה','bét kafé','café (lieu)'],['טָעִים','taʼim','délicieux'],['טְעִימָה','teʼima','délicieuse'],['בְּיַחַד','be-yahad','ensemble']],
 verbs:[],
 phrases:[['אֲנִי עָיֵף.','ani ayéf.','Je suis fatigué. (homme)'],['אֲנִי רְעֵבָה וּצְמֵאָה.','ani reʼéva outsmeʼa.','J’ai faim et soif. (femme)'],['אַחֲרֵי הַשִּׁיעוּר אֲנִי נָח.','aharei ha-shiour ani nah.','Après le cours, je me repose.'],['אֲנִי אוֹכֵל וְאַחַר כָּךְ אֲנִי שׁוֹתֶה קָפֶה.','ani okhel ve-ahar kakh ani shoté kafé.','Je mange et ensuite je bois un café.'],['הָעוּגָה טְעִימָה!','ha-ouga téima !','Le gâteau est délicieux !'],['הַסֵּפֶר שֶׁאֲנִי קוֹרֵא טוֹב.','ha-séfer sheʼani koré tov.','Le livre que je lis est bon.'],['אֲנִי קוֹרֵא יוֹתֵר טוֹב עַכְשָׁיו.','ani koré yoter tov akhshav.','Je lis mieux maintenant.']],
 fills:[
 {s:'הוּא אוֹכֵל אֲרוּחַת בֹּקֶר, ___ הוּא קוֹרֵא עִיתּוֹן.',a:'אַחַר כָּךְ',o:['אַחֲרֵי','כָּל','גַּם'],fr:'Il prend son petit-déjeuner, ensuite il lit un journal.'},
 {s:'אַחֲרֵי ___ הוּא נָח.',a:'הַשִּׁיעוּר',o:['אַחַר כָּךְ','לִלְמֹד','כִּמְעַט'],fr:'Après le cours, il se repose. (אַחֲרֵי + nom)'},
 {s:'אַחֲרֵי ___ קָפֶה הֵם הוֹלְכִים לְטַיֵּיל.',a:'שֶׁהֵם שׁוֹתִים',o:['שׁוֹתִים','לִשְׁתּוֹת','אַחַר כָּךְ'],fr:'Après avoir bu un café, ils vont se promener.'},
 {s:'הַסֵּפֶר ___ אֲנִי קוֹרֵא טוֹב.',a:'שֶׁ',o:['אֶת','כָּל','גַּם'],fr:'Le livre que je lis est bon.'},
 {s:'אֲנִי ___ וְצָמֵא. (גָּבֶר)',a:'רָעֵב',o:['רְעֵבָה','רְעֵבִים','רְעֵבוֹת'],fr:'J’ai faim et soif.'}]},
{id:'l12',n:12,title:'Récap des verbes',sub:'les familles de verbes au présent',
 rule:`<p>Les verbes se conjuguent <b>par familles</b>. Si tu connais un verbe d’une famille, tu connais les autres.</p>
 <p>• comme <span class="he">לִלְמֹד</span> : לוֹמֵד, לוֹמֶדֶת, לוֹמְדִים, לוֹמְדוֹת → aussi <span class="he">לֶאֱכֹל</span> (אוֹכֵל…)<br>• comme <span class="he">לִשְׁתּוֹת</span> : שׁוֹתֶה, שׁוֹתָה, שׁוֹתִים, שׁוֹתוֹת → aussi <span class="he">לִרְצוֹת</span> (רוֹצֶה…)<br>• comme <span class="he">לִנְסֹעַ</span> : נוֹסֵעַ, נוֹסַעַת, נוֹסְעִים, נוֹסְעוֹת → aussi <span class="he">לִפְתֹּחַ</span> (פּוֹתֵחַ…)<br>• comme <span class="he">לָגוּר</span> : גָּר, גָּרָה, גָּרִים, גָּרוֹת → aussi <span class="he">לָקוּם</span> (קָם…)<br>• comme <span class="he">לְדַבֵּר</span> : מְדַבֵּר, מְדַבֶּרֶת… → aussi <span class="he">לְסַפֵּר</span>, <span class="he">לְטַיֵּיל</span>, <span class="he">לְלַמֵּד</span></p>
 <p>Un verbe à part : <span class="he">לְהִתְרַחֵץ</span> (se laver).</p>`,
 dialogue:[],
 words:[],
 verbs:[
 {inf:'לָגוּר',itr:'lagour',fr:'habiter',f:[['גָּר','gar'],['גָּרָה','gara'],['גָּרִים','garim'],['גָּרוֹת','garot']]},
 {inf:'לִפְתֹּחַ',itr:'liftoah',fr:'ouvrir',f:[['פּוֹתֵחַ','potéah'],['פּוֹתַחַת','potahat'],['פּוֹתְחִים','potehim'],['פּוֹתְחוֹת','potehot']]}],
 phrases:[['אֲנִי גָּר בְּתֵל אָבִיב.','ani gar be-Tel Aviv.','J’habite à Tel Aviv. (homme)'],['הִיא גָּרָה בְּפָּרִיז.','hi gara be-Paris.','Elle habite à Paris.'],['הַמּוֹרָה פּוֹתַחַת אֶת הַסֵּפֶר.','ha-mora potahat et ha-séfer.','L’enseignante ouvre le livre.'],['כָּל בֹּקֶר אֲנִי קָם וּמִתְרַחֵץ.','kol bóker ani kam ou-mitrahéts.','Chaque matin je me lève et je me lave.']],
 fills:[
 {s:'הִיא ___ לַתַּלְמִידִים מֵאֵיפֹה הִיא.',a:'מְסַפֶּרֶת',o:['מְסַפֵּר','מְסַפְּרִים','מְסַפְּרוֹת'],fr:'Elle raconte aux élèves d’où elle vient.'},
 {s:'הֵם ___ לֶאֱכֹל בְּמִסְעָדָה.',a:'רוֹצִים',o:['רוֹצֶה','רוֹצָה','רוֹצוֹת'],fr:'Ils veulent manger au restaurant.'},
 {s:'הַמּוֹרוֹת ___ אֶת הַסְּפָרִים.',a:'פּוֹתְחוֹת',o:['פּוֹתֵחַ','פּוֹתַחַת','פּוֹתְחִים'],fr:'Les enseignantes ouvrent les livres.'},
 {s:'אַתֶּם ___ כָּל יוֹם?',a:'עוֹבְדִים',o:['עוֹבֵד','עוֹבֶדֶת','עוֹבְדוֹת'],fr:'Vous travaillez tous les jours ?'},
 {s:'הִיא ___ לְיִשְׂרָאֵל בְּמָטוֹס.',a:'טָסָה',o:['טָס','טָסִים','טָסוֹת'],fr:'Elle va en Israël en avion.'}]},
{id:'l15',n:15,title:'Poser des questions',sub:'Les mots interrogatifs : comment, quand, pourquoi, combien…',
 rule:`<p>Les <b>mots interrogatifs</b> se placent en général au début de la phrase.</p>
 <p>• <span class="he">אֵיךְ</span> comment · <span class="he">מָתַי</span> quand · <span class="he">לָמָּה</span> pourquoi · <span class="he">כַּמָּה</span> combien<br>• <span class="he">מָה</span> quoi, que · <span class="he">מִי</span> qui · <span class="he">בְּמָה</span> dans quoi<br>• <span class="he">אֵיפֹה</span> où · <span class="he">מֵאֵיפֹה</span> d’où · <span class="he">לְאָן</span> vers où<br>• <span class="he">אֵיזֶה / אֵיזוֹ / אֵיזֶה</span> quel (masc.) / quelle (fém.) / quels (masc. pl.)<br>• <span class="he">נָכוֹן?</span> n’est-ce pas ?</p>
 <p>Pour répondre : <span class="he">כִּי</span> = parce que · <span class="he">כְּשֶׁ</span> = lorsque · <span class="he">נָכוֹן</span> = exact.</p>`,
 dialogue:[
 ['נִיר','אֵיךְ אַתָּה עוֹשֶׂה אֶת זֶה?','eikh ata ossé et zé ?','Comment fais-tu ça ?'],
 ['נִיר','מָתַי אַתְּ בָּאָה לְיִשְׂרָאֵל?','matai at baa le-Israël ?','Quand viens-tu en Israël ?'],
 ['נִיר','לָמָּה אַתְּ לֹא כּוֹתֶבֶת מִכְתָּב?','lama at lo kotévet mikhtav ?','Pourquoi tu n’écris pas une lettre ?'],
 ['נִיר','כַּמָּה יְלָדִים יֵשׁ לָךְ?','kama yeladim yesh lakh ?','Combien d’enfants as-tu ?'],
 ['נִיר','מִי אוֹכֵל בַּבַּיִת? אֶת מִי אַתָּה רוֹאֶה?','mi okhel ba-bayit ? et mi ata roé ?','Qui mange à la maison ? Qui vois-tu ?'],
 ['נִיר','מֵאֵיפֹה אַתֶּם בָּאִים? לְאָן אֲנַחְנוּ נוֹסְעִים?','me-eifo atem baim ? le-an anahnou nossim ?','D’où venez-vous ? Où allons-nous ?'],
 ['נִיר','אֵיזֶה סֵפֶר אַתְּ קוֹרֵאת? אַתָּה הוֹלֵךְ לַבַּנְק, נָכוֹן?','eizé séfer at koéret ? ata holekh la-bank, nakhon ?','Quel livre lis-tu ? Tu vas à la banque, n’est-ce pas ?']],
 words:[['אֵיךְ','eikh','comment'],['מָתַי','matai','quand'],['לָמָּה','lama','pourquoi'],['כַּמָּה','kama','combien'],['מָה','ma','quoi, que'],['מִי','mi','qui'],['בְּמָה','be-ma','dans quoi'],['אֵיפֹה','eifo','où'],['מֵאֵיפֹה','me-eifo','d’où'],['לְאָן','le-an','vers où'],['אֵיזֶה','eizé','quel (masc.)'],['אֵיזוֹ','eizo','quelle (fém.)'],['נָכוֹן','nakhon','exact, n’est-ce pas'],['כִּי','ki','parce que'],['כְּשֶׁ','kshe','lorsque']],
 verbs:[],
 phrases:[['מָה זֶה?','ma zé ?','C’est quoi ?'],['מִי זֶה?','mi zé ?','C’est qui ?'],['לָמָּה אַתָּה לֹא בָּא?','lama ata lo ba ?','Pourquoi tu ne viens pas ?'],['כִּי אֲנִי עָיֵף.','ki ani ayéf.','Parce que je suis fatigué.'],['אֵיפֹה אַתָּה יוֹשֵׁב?','eifo ata yoshev ?','Où es-tu assis ?'],['מֵאֵיפֹה אַתֶּם?','me-eifo atem ?','D’où êtes-vous ?'],['כַּמָּה זֶה?','kama zé ?','Combien ça coûte ?'],['נָכוֹן, אֲנִי מִצָּרְפַת.','nakhon, ani mi-Tsarfat.','Exact, je suis de France.']],
 fills:[
 {s:'___ מִיכַל גָּרָה? – הִיא גָּרָה בְּתֵל אָבִיב.',a:'אֵיפֹה',o:['מָתַי','כַּמָּה','לָמָּה'],fr:'Où habite Michal ? – Elle habite à Tel Aviv.'},
 {s:'___ אַתָּה טָס? – אֲנִי טָס לְיִשְׂרָאֵל.',a:'לְאָן',o:['מֵאֵיפֹה','מִי','אֵיךְ'],fr:'Où vas-tu (en avion) ? – Je vais en Israël.'},
 {s:'___ הֵם לֹא אוֹכְלִים? – כִּי הֵם לֹא רְעֵבִים.',a:'לָמָּה',o:['מָתַי','כַּמָּה','אֵיפֹה'],fr:'Pourquoi ne mangent-ils pas ? – Parce qu’ils n’ont pas faim.'},
 {s:'___ אַתָּה נוֹסֵעַ לָאוּלְפָּן? – בְּאוֹטוֹבּוּס.',a:'אֵיךְ',o:['מָתַי','מִי','לָמָּה'],fr:'Comment vas-tu à l’oulpan ? – En bus.'},
 {s:'אֶת ___ אַתָּה רוֹאֶה הַיּוֹם? – אֶת דָּנָה.',a:'מִי',o:['מָה','אֵיפֹה','לְאָן'],fr:'Qui vois-tu aujourd’hui ? – Dana.'},
 {s:'___ הֵם בָּאִים? – מֵהָאוּלְפָּן.',a:'מֵאֵיפֹה',o:['לְאָן','אֵיפֹה','מָתַי'],fr:'D’où viennent-ils ? – De l’oulpan.'},
 {s:'אַתָּה מִצָּרְפַת, ___? – נָכוֹן, אֲנִי מִצָּרְפַת.',a:'נָכוֹן',o:['כִּי','מָה','אֵיךְ'],fr:'Tu es de France, n’est-ce pas ?'}]},
{id:'l16',n:16,title:'Se présenter',sub:'Comment t’appelles-tu ? · le superlatif הֲכִי · les mois',
 rule:`<p><b>Le superlatif</b> : on place <span class="he">הֲכִי</span> (le plus, la plus, les plus) avant l’adjectif. Il est <b>invariable</b>.</p>
 <p><span class="he">הַפְּרִי הֲכִי טָעִים</span> = le fruit le plus délicieux · <span class="he">הִיא הֲכִי גְּדוֹלָה</span> = c’est la plus grande.</p>
 <p><b>Les mois</b> sont les mois internationaux, prononcés à l’hébraïque : janvier <span class="he">יָנוּאָר</span>, février <span class="he">פֶבְּרוּאָר</span>, mars <span class="he">מֶרְץ</span>, avril <span class="he">אַפְּרִיל</span>, mai <span class="he">מַאי</span>, juin <span class="he">יוּנִי</span>, juillet <span class="he">יוּלִי</span>, août <span class="he">אוֹגוּסְט</span>, septembre <span class="he">סֶפְּטֶמְבֶּר</span>, octobre <span class="he">אוֹקְטוֹבֶּר</span>, novembre <span class="he">נוֹבֶמְבֶּר</span>, décembre <span class="he">דֶּצֶמְבֶּר</span>.</p>`,
 dialogue:[
 ['תָּמָר','שָׁלוֹם, קוֹרְאִים לִי תָּמָר. אֵיךְ קוֹרְאִים לְךָ?','shalom, korim li Tamar. eikh korim lekha ?','Bonjour, je m’appelle Tamar. Comment tu t’appelles ?'],
 ['לִיאוֹר','קוֹרְאִים לִי לִיאוֹר. נָעִים מְאוֹד.','korim li Lior. naïm meod.','Je m’appelle Lior. Enchanté.'],
 ['תָּמָר','מֵאֵיפֹה אַתָּה? אֲנִי מִצָּרְפַת.','me-eifo ata ? ani mi-Tsarfat.','D’où es-tu ? Moi, je suis de France.'],
 ['לִיאוֹר','אֲנִי מִיִּשְׂרָאֵל. אֲנִי רוֹפֵא וְגָר בְּחֵיפָה.','ani mi-Israël. ani rofé ve-gar be-Haïfa.','Je suis d’Israël. Je suis médecin et j’habite à Haïfa.'],
 ['תָּמָר','אֵיךְ אַתָּה נוֹסֵעַ לַעֲבוֹדָה? בְּרַכֶּבֶת?','eikh ata nossea la-avoda ? be-rakévet ?','Comment vas-tu au travail ? En train ?'],
 ['לִיאוֹר','לֹא, יֵשׁ לִי רֶכֶב. אַתְּ נְשׂוּאָה?','lo, yesh li rékhev. at nesoua ?','Non, j’ai une voiture. Tu es mariée ?'],
 ['תָּמָר','כֵּן, יֵשׁ לִי מִשְׁפָּחָה גְּדוֹלָה. יֵשׁ לָנוּ שְׁלוֹשָׁה יְלָדִים חֲמוּדִים.','kén, yesh li mishpaha guedola. yesh lanou shlosha yeladim hamoudim.','Oui, j’ai une grande famille. Nous avons trois enfants adorables.'],
 ['לִיאוֹר','אֵיזוֹ עִיר אַתְּ הֲכִי אוֹהֶבֶת בְּיִשְׂרָאֵל?','eizo ir at hakhi ohévet be-Israël ?','Quelle ville aimes-tu le plus en Israël ?'],
 ['תָּמָר','אֲנִי הֲכִי אוֹהֶבֶת אֶת יְרוּשָׁלַיִם. הִיא יָפָה וּמְיוּחֶדֶת.','ani hakhi ohévet et Yerouchalayim. hi yafa ou-meyouhédet.','C’est Jérusalem que j’aime le plus. Elle est belle et spéciale.']],
 words:[['נָעִים מְאוֹד','naïm meod','enchanté'],['רוֹפֵא','rofé','médecin (masc.)'],['רוֹפְאָה','rofa','médecin (fém.)'],['רֶכֶב','rékhev','véhicule'],['מִשְׁפָּחָה','mishpaha','famille'],['חוּפְשָׁה','houfsha','vacances, congé'],['הֲכִי','hakhi','le plus'],['מְיוּחָד','meyouhad','spécial'],['מְעַנְיֵין','meanyen','intéressant'],['חָמוּד','hamoud','mignon'],['רָווּק','ravouk','célibataire'],['נָשׂוּי','nasouï','marié'],['יֶלֶד','yéled','enfant (garçon)'],['יַלְדָּה','yalda','fille'],['יְלָדִים','yeladim','enfants'],['רָחוֹק','rahok','loin']],
 verbs:[],
 phrases:[['קוֹרְאִים לִי לִיאוֹר.','korim li Lior.','Je m’appelle Lior.'],['אֵיךְ קוֹרְאִים לְךָ?','eikh korim lekha ?','Comment tu t’appelles ? (à un homme)'],['אֵיךְ קוֹרְאִים לָךְ?','eikh korim lakh ?','Comment tu t’appelles ? (à une femme)'],['נָעִים מְאוֹד!','naïm meod !','Enchanté !'],['אֲנִי מִצָּרְפַת.','ani mi-Tsarfat.','Je suis de France.'],['יֵשׁ לִי מִשְׁפָּחָה גְּדוֹלָה.','yesh li mishpaha guedola.','J’ai une grande famille.'],['הוּא הֲכִי חָמוּד.','hou hakhi hamoud.','C’est le plus mignon.'],['זֶה הֲכִי טָעִים!','zé hakhi taïm !','C’est le plus délicieux !']],
 fills:[
 {s:'___ לִי תָּמָר.',a:'קוֹרְאִים',o:['קוֹרֵא','קוֹרֵאת','קוֹרְאוֹת'],fr:'Je m’appelle Tamar.'},
 {s:'הִיא ___ גְּדוֹלָה בַּכִּתָּה.',a:'הֲכִי',o:['כִּי','גַּם','כָּל'],fr:'C’est la plus grande de la classe.'},
 {s:'הַיְלָדִים הֲכִי ___.',a:'חֲמוּדִים',o:['חָמוּד','חֲמוּדָה','חֲמוּדוֹת'],fr:'Ce sont les enfants les plus mignons.'},
 {s:'אֲנִי ___ בְּחֵיפָה. (גָּבֶר)',a:'גָּר',o:['גָּרָה','גָּרִים','גָּרוֹת'],fr:'J’habite à Haïfa.'},
 {s:'אֵיזוֹ ___ אַתְּ אוֹהֶבֶת?',a:'עִיר',o:['סֵפֶר','בַּיִת','שִׁיעוּר'],fr:'Quelle ville aimes-tu ?'}]},
{id:'l17',n:17,title:'Je peux ou je dois ?',sub:'יָכוֹל · צָרִיךְ',
 rule:`<p><span class="he">יָכוֹל</span> = pouvoir. <span class="he">צָרִיךְ</span> = devoir, falloir, avoir besoin. Ils s’accordent comme un adjectif.</p>
 <p>• <span class="he">צָרִיךְ + infinitif</span> : <span class="he">אֲנִי צָרִיךְ לִלְמֹד עִבְרִית</span> = je dois apprendre l’hébreu.<br>• <span class="he">צָרִיךְ + nom</span> : <span class="he">אֲנִי צָרִיךְ זְמַן</span> = j’ai besoin de temps.<br>• <span class="he">יָכוֹל + infinitif</span> : <span class="he">אַתֶּם יְכוֹלִים לָשֶׁבֶת</span> = vous pouvez vous asseoir.</p>
 <p><b>Impersonnel</b> : <span class="he">צָרִיךְ</span> seul (invariable) = « il faut » : <span class="he">צָרִיךְ לִשְׁתּוֹת</span> = il faut boire.</p>`,
 dialogue:[
 ['רוֹנִית','אַתָּה עָיֵף, אַתָּה צָרִיךְ לָנוּחַ.','ata ayéf, ata tsarikh lanouah.','Tu es fatigué, tu dois te reposer.'],
 ['אֲבִיגַיִל','אֲנִי לֹא יְכוֹלָה לָבוֹא כִּי אֲנִי עוֹבֶדֶת.','ani lo yekhola lavo ki ani ovédet.','Je ne peux pas venir car je travaille.'],
 ['רוֹנִית','כְּשֶׁצְּמֵאִים צָרִיךְ לִשְׁתּוֹת.','kshetsmeim tsarikh lishtot.','Quand on a soif, il faut boire.'],
 ['אֲבִיגַיִל','כְּשֶׁרוֹצִים לִלְמֹד עִבְרִית, צָרִיךְ זְמַן.','ksherotsim lilmod ivrit, tsarikh zman.','Quand on veut apprendre l’hébreu, il faut du temps.'],
 ['רוֹנִית','אַתֶּם יְכוֹלִים לָשֶׁבֶת כָּאן.','atem yekholim lashévet kan.','Vous pouvez vous asseoir ici.']],
 words:[['לָשֶׁבֶת','lashévet','s’asseoir'],['כָּאן','kan','ici']],
 verbs:[
 {inf:'צָרִיךְ',itr:'tsarikh',fr:'devoir, avoir besoin',f:[['צָרִיךְ','tsarikh'],['צְרִיכָה','tsrikha'],['צְרִיכִים','tsrikhim'],['צְרִיכוֹת','tsrikhot']]},
 {inf:'יָכוֹל',itr:'yakhol',fr:'pouvoir',f:[['יָכוֹל','yakhol'],['יְכוֹלָה','yekhola'],['יְכוֹלִים','yekholim'],['יְכוֹלוֹת','yekholot']]}],
 phrases:[['אֲנִי צָרִיךְ לִלְמֹד עִבְרִית.','ani tsarikh lilmod ivrit.','Je dois apprendre l’hébreu.'],['אֲנִי צָרִיךְ זְמַן.','ani tsarikh zman.','J’ai besoin de temps.'],['אֲנִי לֹא יָכוֹל לָבוֹא.','ani lo yakhol lavo.','Je ne peux pas venir. (homme)'],['אַתֶּם יְכוֹלִים לָשֶׁבֶת.','atem yekholim lashévet.','Vous pouvez vous asseoir.'],['אַתָּה יָכוֹל לָבוֹא בְּשַׁבָּת?','ata yakhol lavo be-Shabbat ?','Tu peux venir samedi ?'],['צָרִיךְ לִקְנוֹת תַּפּוּחִים.','tsarikh liknot tapouhim.','Il faut acheter des pommes.'],['אֲנַחְנוּ צְרִיכִים לָנוּחַ.','anahnou tsrikhim lanouah.','Nous avons besoin de nous reposer.'],['הוּא לֹא יָכוֹל לָבוֹא, הוּא צָרִיךְ לַעֲבֹד.','hou lo yakhol lavo, hou tsarikh laavod.','Il ne peut pas venir, il doit travailler.']],
 fills:[
 {s:'הִיא ___ לָבוֹא כִּי הִיא עוֹבֶדֶת.',a:'לֹא יְכוֹלָה',o:['לֹא צְרִיכָה','לֹא יָכוֹל','לֹא יְכוֹלִים'],fr:'Elle ne peut pas venir car elle travaille.'},
 {s:'הַתַּלְמִידִים ___ לִקְרֹא וְלִכְתֹּב.',a:'צְרִיכִים',o:['צָרִיךְ','צְרִיכָה','צְרִיכוֹת'],fr:'Les élèves doivent lire et écrire.'},
 {s:'אַתֶּם ___ לָשֶׁבֶת.',a:'יְכוֹלִים',o:['יָכוֹל','יְכוֹלָה','יְכוֹלוֹת'],fr:'Vous pouvez vous asseoir.'},
 {s:'כְּשֶׁצְּמֵאִים, ___ לִשְׁתּוֹת.',a:'צָרִיךְ',o:['יְכוֹלִים','צְרִיכָה','אוֹכֵל'],fr:'Quand on a soif, il faut boire.'},
 {s:'הֵן ___ לַעֲבֹד בַּבֹּקֶר. (devoir)',a:'צְרִיכוֹת',o:['צְרִיכִים','צְרִיכָה','צָרִיךְ'],fr:'Elles doivent travailler le matin.'}]},
{id:'l18',n:18,title:'L’invitation',sub:'les jours de la semaine · j’ai chaud / froid · 7 verbes du quotidien',
 rule:`<p><b>J’ai chaud, j’ai froid</b> : on utilise <span class="he">חַם / קַר</span> + <span class="he">לְ</span> (à moi, à toi…). Même principe que <span class="he">יֵשׁ לִי</span>.<br><span class="he">חַם לִי</span> = j’ai chaud · <span class="he">קַר לָךְ?</span> = tu as froid ? · <span class="he">חַם לָנוּ</span> = nous avons chaud.</p>
 <p><b>Rentrer à la maison</b> : <span class="he">לַחֲזוֹר הַבַּיְתָה</span>. Le <span class="he">ה</span> final de <span class="he">הַבַּיְתָה</span> est un <span class="he">ה</span> de <b>direction</b> (vers la maison).</p>
 <p><b>Les jours</b> : dimanche <span class="he">יוֹם רִאשׁוֹן</span> · lundi <span class="he">יוֹם שֵׁנִי</span> · mardi <span class="he">יוֹם שְׁלִישִׁי</span> · mercredi <span class="he">יוֹם רְבִיעִי</span> · jeudi <span class="he">יוֹם חֲמִישִׁי</span> · vendredi <span class="he">יוֹם שִׁשִּׁי</span> · samedi <span class="he">יוֹם שַׁבָּת</span>.</p>`,
 dialogue:[
 ['','גִּיל מַזְמִין חֲבֵרִים לְשַׁבָּת. הוּא צָרִיךְ לִקְנוֹת בָּשָׂר, דָּגִים וִירָקוֹת וְאַחַר כָּךְ הוּא צָרִיךְ לַחֲזוֹר הַבַּיְתָה, לְסַדֵּר וּלְבַשֵּׁל.','Gil mazmin havérim le-Shabbat. hou tsarikh liknot basar, dagim ve-yérakot ve-ahar kakh hou tsarikh lahazor ha-bayta, lesader ou-levashel.','Gil invite des amis pour Shabbat. Il doit acheter de la viande, du poisson et des légumes, et ensuite rentrer à la maison, ranger et cuisiner.'],
 ['','גִּיל מְמַהֵר כִּי אֵין לוֹ הַרְבֵּה זְמַן. הוּא גַּם צָרִיךְ לִפְגֹּשׁ אֶת רוּת בְּבֵית קָפֶה בְּמֶרְכַּז הָעִיר.','Gil memahér ki ein lo harbé zman. hou gam tsarikh lifgosh et Rout be-vet kafé be-merkaz ha-ir.','Gil est pressé car il n’a pas beaucoup de temps. Il doit aussi retrouver Routh dans un café du centre-ville.'],
 ['','הַחֲבֵרִים בָּאִים בָּעֶרֶב. הֵם יוֹשְׁבִים, אוֹכְלִים אֲרוּחָה חַמָּה, שׁוֹתִים מַשְׁקֶה קַר וּמְדַבְּרִים.','ha-havérim baim ba-érev. hem yoshvim, okhlim aroukha hama, shotim mashké kar ou-medabrim.','Les amis viennent le soir. Ils s’assoient, mangent un repas chaud, boivent une boisson froide et discutent.']],
 words:[['בָּשָׂר','basar','viande'],['דָּג','dag','poisson'],['דָּגִים','dagim','poissons'],['יָרָק','yarak','légume'],['יְרָקוֹת','yérakot','légumes'],['חַם','ham','chaud'],['קַר','kar','froid'],['מַשְׁקֶה','mashké','boisson'],['אֲרוּחָה','aroukha','repas'],['הַבַּיְתָה','ha-bayta','à la maison (direction)'],['יוֹם רִאשׁוֹן','yom rishon','dimanche'],['יוֹם שֵׁנִי','yom shéni','lundi'],['יוֹם שְׁלִישִׁי','yom shlishi','mardi'],['יוֹם רְבִיעִי','yom revii','mercredi'],['יוֹם חֲמִישִׁי','yom hamishi','jeudi'],['יוֹם שִׁשִּׁי','yom shishi','vendredi'],['יוֹם שַׁבָּת','yom Shabbat','samedi'],['חַם לִי','ham li','j’ai chaud'],['קַר לִי','kar li','j’ai froid']],
 verbs:[
 {inf:'לִקְנוֹת',itr:'liknot',fr:'acheter',f:[['קוֹנֶה','koné'],['קוֹנָה','kona'],['קוֹנִים','konim'],['קוֹנוֹת','konot']]},
 {inf:'לִפְגֹּשׁ',itr:'lifgosh',fr:'rencontrer',f:[['פּוֹגֵשׁ','pogésh'],['פּוֹגֶשֶׁת','pogéshet'],['פּוֹגְשִׁים','pogshim'],['פּוֹגְשׁוֹת','pogshot']]},
 {inf:'לַחֲזוֹר',itr:'lahazor',fr:'retourner, répéter',f:[['חוֹזֵר','hozér'],['חוֹזֶרֶת','hozéret'],['חוֹזְרִים','hozrim'],['חוֹזְרוֹת','hozrot']]},
 {inf:'לְהַזְמִין',itr:'lehazmin',fr:'inviter, commander',f:[['מַזְמִין','mazmin'],['מַזְמִינָה','mazmina'],['מַזְמִינִים','mazminim'],['מַזְמִינוֹת','mazminot']]},
 {inf:'לְמַהֵר',itr:'lemaher',fr:'se dépêcher',f:[['מְמַהֵר','memahér'],['מְמַהֶרֶת','memahéret'],['מְמַהֲרִים','memaharim'],['מְמַהֲרוֹת','memaharot']]},
 {inf:'לְסַדֵּר',itr:'lesadér',fr:'ranger',f:[['מְסַדֵּר','mesadér'],['מְסַדֶּרֶת','mesadéret'],['מְסַדְּרִים','mesadrim'],['מְסַדְּרוֹת','mesadrot']]},
 {inf:'לְבַשֵּׁל',itr:'levashel',fr:'cuisiner',f:[['מְבַשֵּׁל','mevashel'],['מְבַשֶּׁלֶת','mevashélet'],['מְבַשְּׁלִים','mevashlim'],['מְבַשְּׁלוֹת','mevashlot']]}],
 phrases:[['חַם לִי!','ham li !','J’ai chaud !'],['קַר לְךָ?','kar lekha ?','Tu as froid ? (à un homme)'],['לֹא, לֹא קַר לִי. חַם לִי!','lo, lo kar li. ham li !','Non, je n’ai pas froid. J’ai chaud !'],['חַם לָכֶם?','ham lakhem ?','Vous avez chaud ?'],['אֲנִי חוֹזֵר הַבַּיְתָה.','ani hozér ha-bayta.','Je rentre à la maison. (homme)'],['אֲנִי מַזְמִינָה חֲבֵרִים לְשַׁבָּת.','ani mazmina havérim le-Shabbat.','J’invite des amis pour Shabbat. (femme)'],['אֲנִי צָרִיךְ לִקְנוֹת יְרָקוֹת.','ani tsarikh liknot yérakot.','Je dois acheter des légumes.'],['אֲנִי מְמַהֵר!','ani memahér !','Je suis pressé !']],
 fills:[
 {s:'___ לִי! אֲנִי צָמֵא.',a:'חַם',o:['קַר','חֲמִישִׁי','בָּשָׂר'],fr:'J’ai chaud ! J’ai soif.'},
 {s:'אֲנַחְנוּ ___ הַבַּיְתָה. (גְּבָרִים)',a:'חוֹזְרִים',o:['חוֹזֵר','חוֹזֶרֶת','חוֹזְרוֹת'],fr:'Nous rentrons à la maison.'},
 {s:'הִיא ___ חֲבֵרִים לְשַׁבָּת.',a:'מַזְמִינָה',o:['מַזְמִין','מַזְמִינִים','מַזְמִינוֹת'],fr:'Elle invite des amis pour Shabbat.'},
 {s:'הֵם ___ בָּשָׂר וְדָגִים.',a:'קוֹנִים',o:['קוֹנֶה','קוֹנָה','קוֹנוֹת'],fr:'Ils achètent de la viande et du poisson.'},
 {s:'יוֹם רִאשׁוֹן, יוֹם שֵׁנִי, יוֹם ___.',a:'שְׁלִישִׁי',o:['שִׁשִּׁי','חֲמִישִׁי','רְבִיעִי'],fr:'Dimanche, lundi, mardi.'},
 {s:'הַמּוֹרוֹת ___ אֶת הַכִּתָּה.',a:'מְסַדְּרוֹת',o:['מְסַדֵּר','מְסַדֶּרֶת','מְסַדְּרִים'],fr:'Les enseignantes rangent la classe.'}]},
{id:'l19',n:19,title:'Les chiffres',sub:'masculin / féminin · la date · compter',
 rule:`<p>En hébreu les nombres ont un <b>masculin et un féminin</b>. Le nombre s’accorde avec le nom compté. Le plus simple : on compte « dans le vide » au <b>féminin</b>.</p>
 <p>Le nombre se place <b>devant</b> le nom, sauf « un/une » qui se place <b>après</b> : <span class="he">עוּגָה אַחַת</span> = un gâteau (une pâtisserie), <span class="he">שְׁנֵי סְפָרִים</span> = deux livres, <span class="he">שְׁתֵּי עוּגוֹת</span> = deux gâteaux.</p>
 <p><b>11 à 19</b> : on ajoute <span class="he">עֶשְׂרֵה</span> (fém.) ou <span class="he">עָשָׂר</span> (masc.) : <span class="he">שְׁלוֹשׁ עֶשְׂרֵה / שְׁלוֹשָׁה עָשָׂר</span> = 13. <b>20</b> : <span class="he">עֶשְׂרִים</span>.</p>
 <p><b>La date</b> est toujours au masculin, avec <span class="he">בְּ</span> devant le mois : <span class="he">אֶחָד בְּאַפְּרִיל</span> = 1er avril · <span class="he">חֲמִישָׁה בְּמֶרְץ</span> = 5 mars.</p>`,
 dialogue:[
 ['','— כַּמָּה עוּגוֹת יֵשׁ לָךְ? — יֵשׁ לִי עוּגָה אַחַת.','kama ougot yesh lakh ? yesh li ouga ahat.','— Combien de gâteaux as-tu ? — J’ai un gâteau.'],
 ['','— כַּמָּה סְפָרִים יֵשׁ לְךָ? — יֵשׁ לִי שְׁנֵי סְפָרִים.','kama sfarim yesh lekha ? yesh li shnei sfarim.','— Combien de livres as-tu ? — J’ai deux livres.'],
 ['','— כַּמָּה עוּגוֹת יֵשׁ לָךְ? — יֵשׁ לִי שְׁתֵּי עוּגוֹת.','kama ougot yesh lakh ? yesh li shtei ougot.','— Combien de gâteaux as-tu ? — J’ai deux gâteaux.']],
 words:[['אֶחָד','ehad','un (masc.)'],['אַחַת','ahat','une (fém.)'],['שְׁנַיִם','shnayim','deux (masc.)'],['שְׁתַּיִם','shtayim','deux (fém.)'],['שְׁלוֹשָׁה','shlosha','trois (masc.)'],['שָׁלוֹשׁ','shalosh','trois (fém.)'],['אַרְבָּעָה','arbaa','quatre (masc.)'],['אַרְבַּע','arba','quatre (fém.)'],['חֲמִישָּׁה','hamisha','cinq (masc.)'],['חָמֵשׁ','hamésh','cinq (fém.)'],['שִׁשָּׁה','shisha','six (masc.)'],['שֵׁשׁ','shésh','six (fém.)'],['שִׁבְעָה','shivaa','sept (masc.)'],['שֶׁבַע','shéva','sept (fém.)'],['שְׁמוֹנָה','shmona','huit (masc.)'],['שְׁמוֹנֶה','shmoné','huit (fém.)'],['תִּשְׁעָה','tishaa','neuf (masc.)'],['תֵּשַׁע','téisha','neuf (fém.)'],['עֲשָׂרָה','asara','dix (masc.)'],['עֶשֶׂר','éser','dix (fém.)'],['עֶשְׂרִים','esrim','vingt']],
 verbs:[{inf:'לִסְפֹּר',itr:'lispor',fr:'compter',f:[['סוֹפֵר','sofér'],['סוֹפֶרֶת','soféret'],['סוֹפְרִים','sofrim'],['סוֹפְרוֹת','sofrot']]}],
 phrases:[['אֶחָד, שְׁתַּיִם, שָׁלוֹשׁ…','ehad, shtayim, shalosh…','Un, deux, trois…'],['יֵשׁ לִי עוּגָה אַחַת.','yesh li ouga ahat.','J’ai un gâteau.'],['יֵשׁ לִי שְׁנֵי סְפָרִים.','yesh li shnei sfarim.','J’ai deux livres.'],['יֵשׁ לָנוּ שְׁלוֹשָׁה יְלָדִים.','yesh lanou shlosha yeladim.','Nous avons trois enfants.'],['יֵשׁ בַּדִּירָה אַרְבַּע מִטּוֹת.','yesh ba-dira arba mitot.','Il y a quatre lits dans l’appartement.'],['הַיּוֹם אֶחָד בְּאַפְּרִיל.','ha-yom ehad be-april.','Aujourd’hui, c’est le 1er avril.'],['חֲמִישָּׁה בְּמֶרְץ.','hamisha be-mérts.','Le 5 mars.']],
 fills:[
 {s:'יֵשׁ לִי עוּגָה ___.',a:'אַחַת',o:['אֶחָד','שְׁתַּיִם','שָׁלוֹשׁ'],fr:'J’ai un gâteau. (un/une après le nom)'},
 {s:'יֵשׁ לִי ___ סְפָרִים.',a:'שְׁלוֹשָׁה',o:['שָׁלוֹשׁ','שְׁנֵי','אַרְבַּע'],fr:'J’ai trois livres. (sefer = masc.)'},
 {s:'בַּדִּירָה ___ מִטּוֹת.',a:'אַרְבַּע',o:['אַרְבָּעָה','שָׁלוֹשׁ','חָמֵשׁ'],fr:'Dans l’appartement il y a quatre lits. (mita = fém.)'},
 {s:'אֲנִי רוֹאֶה ___ אוֹטוֹבּוּסִים.',a:'שְׁנֵי',o:['שְׁתֵּי','שְׁנַיִם','שְׁלוֹשָׁה'],fr:'Je vois deux bus.'},
 {s:'הַיּוֹם ___ בְּאַפְּרִיל. (1er)',a:'אֶחָד',o:['אַחַת','שֵׁנִי','שְׁתַּיִם'],fr:'Aujourd’hui c’est le 1er avril. (la date est au masculin)'}]},
{id:'l20',n:20,title:'Malade',sub:'בְּבַקָּשָׁה · תּוֹדָה · donner · garçon / fille',
 rule:`<p><span class="he">בְּבַקָּשָׁה</span> a <b>deux sens</b> : « s’il te plaît » (en demandant) et « de rien / voilà » (en répondant ou en servant).</p>
 <p>— <span class="he">אַתָּה יָכוֹל לָתֵת לִי סֵפֶר, בְּבַקָּשָׁה?</span> (s’il te plaît)<br>— <span class="he">כַּמּוּבָן.</span> (bien sûr)<br>— <span class="he">תּוֹדָה רַבָּה!</span> (merci beaucoup)<br>— <span class="he">בְּבַקָּשָׁה.</span> (de rien)</p>
 <p>Au restaurant, le serveur dit aussi <span class="he">בְּבַקָּשָׁה</span> en posant ton plat.</p>
 <p>Nouveau verbe : <span class="he">לָתֵת</span> (donner).</p>`,
 dialogue:[
 ['עוֹפֶר','שָׁלוֹם דִּינָה, כַּמָּה סְפָרִים יֵשׁ לָךְ?','shalom Dina, kama sfarim yesh lakh ?','Bonjour Dina, combien de livres as-tu ?'],
 ['דִּינָה','יֵשׁ לִי שְׁנֵי סְפָרִים.','yesh li shnei sfarim.','J’ai deux livres.'],
 ['עוֹפֶר','אֲנִי צָרִיךְ סֵפֶר. אֵין לִי סֵפֶר. אַתְּ יְכוֹלָה לָתֵת לִי סֵפֶר אֶחָד, בְּבַקָּשָׁה?','ani tsarikh séfer. ein li séfer. at yekhola latét li séfer ehad, bevakasha ?','J’ai besoin d’un livre. Je n’en ai pas. Peux-tu me donner un livre, s’il te plaît ?'],
 ['דִּינָה','כַּמּוּבָן עוֹפֶר, אֲנִי יְכוֹלָה לָתֵת לְךָ סֵפֶר אֶחָד.','kamouvan Ofer, ani yekhola latét lekha séfer ehad.','Bien sûr Ofer, je peux te donner un livre.'],
 ['עוֹפֶר','תּוֹדָה רַבָּה.','toda raba.','Merci beaucoup.'],
 ['דִּינָה','בְּבַקָּשָׁה. כַּמָּה תַּלְמִידִים בָּאִים הַיּוֹם לַכִּתָּה?','bevakasha. kama talmidim baim ha-yom la-kita ?','De rien. Combien d’élèves viennent aujourd’hui en classe ?'],
 ['עוֹפֶר','הַיּוֹם בָּאִים רַק חֲמִשָּׁה תַּלְמִידִים וּשְׁתֵּי תַּלְמִידוֹת. שְׁלוֹשָׁה תַּלְמִידִים חוֹלִים וְשָׁלוֹשׁ תַּלְמִידוֹת לֹא יְכוֹלוֹת לָבוֹא.','ha-yom baim rak hamisha talmidim ou-shtei talmidot. shlosha talmidim holim ve-shalosh talmidot lo yekholot lavo.','Aujourd’hui seulement cinq élèves et deux élèves (filles) viennent. Trois élèves sont malades et trois élèves (filles) ne peuvent pas venir.']],
 words:[['כַּמּוּבָן','kamouvan','bien entendu'],['בְּבַקָּשָׁה','bevakasha','s’il te plaît, de rien'],['תּוֹדָה רַבָּה','toda raba','merci beaucoup'],['כֻּלָּם','koulam','tout le monde, tous'],['רַק','rak','seulement'],['חוֹלֶה','holé','malade (masc.)'],['חוֹלָה','hola','malade (fém.)'],['חוֹלִים','holim','malades'],['בֵּן','bén','garçon, fils'],['בָּנִים','banim','garçons, fils'],['בַּת','bat','fille'],['בָּנוֹת','banot','filles']],
 verbs:[{inf:'לָתֵת',itr:'latét',fr:'donner',f:[['נוֹתֵן','notén'],['נוֹתֶנֶת','noténét'],['נוֹתְנִים','notnim'],['נוֹתְנוֹת','notnot']]}],
 phrases:[['בְּבַקָּשָׁה','bevakasha','S’il vous plaît / de rien'],['תּוֹדָה רַבָּה!','toda raba !','Merci beaucoup !'],['כַּמּוּבָן!','kamouvan !','Bien sûr !'],['אַתָּה יָכוֹל לָתֵת לִי מַיִם, בְּבַקָּשָׁה?','ata yakhol latét li mayim, bevakasha ?','Peux-tu me donner de l’eau, s’il te plaît ?'],['אֲנִי חוֹלֶה.','ani holé.','Je suis malade. (homme)'],['יֵשׁ לִי שְׁלוֹשָׁה בָּנִים וּבַת אַחַת.','yesh li shlosha banim ou-bat ahat.','J’ai trois fils et une fille.'],['כֻּלָּם בָּאִים.','koulam baim.','Tout le monde vient.']],
 fills:[
 {s:'הִיא ___ לְעוֹפֶר סֵפֶר.',a:'נוֹתֶנֶת',o:['נוֹתֵן','נוֹתְנִים','נוֹתְנוֹת'],fr:'Elle donne un livre à Ofer.'},
 {s:'— תּוֹדָה רַבָּה! — ___.',a:'בְּבַקָּשָׁה',o:['כַּמּוּבָן','רַק','כֻּלָּם'],fr:'— Merci beaucoup ! — De rien.'},
 {s:'הַתַּלְמִידִים לֹא ___ לָבוֹא הַיּוֹם. (גְּבָרִים)',a:'יְכוֹלִים',o:['יָכוֹל','יְכוֹלָה','יְכוֹלוֹת'],fr:'Les élèves ne peuvent pas venir aujourd’hui.'},
 {s:'הַיְלָדִים שֶׁל דִּינָה ___ עִבְרִית.',a:'לוֹמְדִים',o:['לוֹמֵד','לוֹמֶדֶת','לוֹמְדוֹת'],fr:'Les enfants de Dina apprennent l’hébreu.'},
 {s:'הַיּוֹם בָּאִים ___ חֲמִשָּׁה תַּלְמִידִים.',a:'רַק',o:['כֻּלָּם','כַּמּוּבָן','כִּי'],fr:'Aujourd’hui, seulement cinq élèves viennent.'}]},
{id:'l23',n:23,title:'Les nombres, suite',sub:'de 20 à 100 · dire son âge',
 rule:`<p><b>20 à 29</b> : <span class="he">עֶשְׂרִים</span> + <span class="he">וְ</span> + unité : <span class="he">עֶשְׂרִים וְאַחַת</span> = 21 (fém.), <span class="he">עֶשְׂרִים וְאֶחָד</span> = 21 (masc.).</p>
 <p><b>Dizaines</b> (identiques au masculin et au féminin) : 30 <span class="he">שְׁלוֹשִׁים</span> · 40 <span class="he">אַרְבָּעִים</span> · 50 <span class="he">חֲמִשִּׁים</span> · 60 <span class="he">שִׁשִּׁים</span> · 70 <span class="he">שִׁבְעִים</span> · 80 <span class="he">שְׁמוֹנִים</span> · 90 <span class="he">תִּשְׁעִים</span> · 100 <span class="he">מֵאָה</span>. 0 = <span class="he">אֶפֶס</span>.</p>
 <p><b>L’âge</b> : « tu es un garçon / une fille de combien (d’années) ? » Les chiffres sont au <b>féminin</b> (car <span class="he">שָׁנָה</span> est féminin).<br><span class="he">בֶּן כַּמָּה אַתָּה?</span> (à un homme) · <span class="he">בַּת כַּמָּה אַתְּ?</span> (à une femme)<br><span class="he">אֲנִי בֶּן חָמֵשׁ עֶשְׂרֵה</span> = j’ai 15 ans (homme) · <span class="he">אֲנִי בַּת חָמֵשׁ עֶשְׂרֵה</span> (femme)<br>Pluriel : <span class="he">בְּנֵי</span> (hommes) / <span class="he">בְּנוֹת</span> (femmes).</p>`,
 dialogue:[
 ['','— בַּת כַּמָּה לִילָךְ? — הִיא בַּת עֶשְׂרִים וְאַחַת.','bat kama Lilakh ? hi bat esrim ve-ahat.','— Quel âge a Lilakh ? — Elle a 21 ans.'],
 ['','— בֶּן כַּמָּה הוּא? — הוּא בֶּן עֶשְׂרִים וּשְׁמוֹנֶה.','ben kama hou ? hou ben esrim ou-shmoné.','— Quel âge a-t-il ? — Il a 28 ans.'],
 ['','— בְּנֵי כַּמָּה הֵם? — הֵם בְּנֵי חֲמִשִּׁים וְחָמֵשׁ.','benei kama hem ? hem benei hamishim ve-hamésh.','— Quel âge ont-ils ? — Ils ont 55 ans.']],
 words:[['אֶפֶס','éfes','zéro'],['עֶשְׂרִים','esrim','vingt'],['שְׁלוֹשִׁים','shloshim','trente'],['אַרְבָּעִים','arbaim','quarante'],['חֲמִשִּׁים','hamishim','cinquante'],['שִׁשִּׁים','shishim','soixante'],['שִׁבְעִים','shivim','soixante-dix'],['שְׁמוֹנִים','shmonim','quatre-vingts'],['תִּשְׁעִים','tishim','quatre-vingt-dix'],['מֵאָה','méa','cent'],['שָׁנָה','shana','année'],['שָׁנִים','shanim','années'],['בֶּן כַּמָּה אַתָּה?','ben kama ata ?','Quel âge as-tu ? (homme)'],['בַּת כַּמָּה אַתְּ?','bat kama at ?','Quel âge as-tu ? (femme)']],
 verbs:[],
 phrases:[['בֶּן כַּמָּה אַתָּה?','ben kama ata ?','Quel âge as-tu ? (à un homme)'],['בַּת כַּמָּה אַתְּ?','bat kama at ?','Quel âge as-tu ? (à une femme)'],['אֲנִי בֶּן שְׁלוֹשִׁים.','ani ben shloshim.','J’ai 30 ans. (homme)'],['אֲנִי בַּת אַרְבָּעִים וְחָמֵשׁ.','ani bat arbaim ve-hamésh.','J’ai 45 ans. (femme)'],['הִיא בַּת עֶשְׂרִים וְאַחַת.','hi bat esrim ve-ahat.','Elle a 21 ans.'],['בְּנֵי כַּמָּה אַתֶּם?','benei kama atem ?','Quel âge avez-vous ? (hommes)'],['יֵשׁ לָנוּ מֵאָה סְפָרִים.','yesh lanou méa sfarim.','Nous avons cent livres.']],
 fills:[
 {s:'בַּת כַּמָּה אַתְּ? – אֲנִי בַּת ___.',a:'עֶשְׂרִים וְאַחַת',o:['עֶשְׂרִים וְאֶחָד','שְׁלוֹשִׁים וְאַחַת','אַחַת'],fr:'J’ai 21 ans.'},
 {s:'___ כַּמָּה אַתָּה?',a:'בֶּן',o:['בַּת','בְּנוֹת','בָּנוֹת'],fr:'Quel âge as-tu ? (à un homme)'},
 {s:'___ כַּמָּה אַתְּ?',a:'בַּת',o:['בֶּן','בְּנֵי','בָּנִים'],fr:'Quel âge as-tu ? (à une femme)'},
 {s:'יֵשׁ לָנוּ ___ סְפָרִים!',a:'מֵאָה',o:['עֶשְׂרִים','תִּשְׁעִים','אֶפֶס'],fr:'Nous avons cent livres !'},
 {s:'הוּא בֶּן ___. (15)',a:'חָמֵשׁ עֶשְׂרֵה',o:['חֲמִשָּׁה עָשָׂר','חֲמִשִּׁים','חָמֵשׁ'],fr:'Il a 15 ans. (les nombres de l’âge sont féminins)'}]},
{id:'l24',n:24,title:'Combien ça coûte ?',sub:'au marché · fruits, légumes, courses · payer',
 rule:`<p><b>Demander un prix</b> : <span class="he">כַּמָּה זֶה עוֹלֶה?</span> = combien ça coûte ? (littéralement : combien ça monte ?)</p>
 <p>Les prix se disent en <b>shekels</b> : <span class="he">שֶׁקֶל</span> (pl. <span class="he">שְׁקָלִים</span>), abrégé <span class="he">ש״ח</span> ou ₪. <span class="he">בְּמְזוּמָן</span> = en espèces.</p>
 <p><span class="he">לִפְנֵי</span> = avant ≠ <span class="he">אַחֲרֵי</span> = après. <span class="he">סַבָּא</span> = papi, <span class="he">סַבְתָּא</span> = mamie.</p>`,
 dialogue:[
 ['','בַּשּׁוּק הֵם שׁוֹאֲלִים אֶת הַמּוֹכֵר: כַּמָּה עוֹלֶה? שְׁנֵי קִילוֹ עַגְבָנִיּוֹת?','ba-shouk hem shoalim et ha-mokher : kama olé ? shnei kilo agvaniyot ?','Au marché, ils demandent au vendeur : combien ça coûte ? Deux kilos de tomates ?'],
 ['','הַמּוֹכֵר עוֹנֶה: שְׁנֵים עָשָׂר שְׁקָלִים. וְכַמָּה זֶה שְׁנֵי קִילוֹ תַּפּוּחִים?','ha-mokher oné : shnaim asar shkalim. ve-kama zé shnei kilo tapouhim ?','Le vendeur répond : douze shekels. Et combien coûtent deux kilos de pommes ?'],
 ['','הֵם מְבַקְשִׁים מֵהַמּוֹכֵר גַּם אֲבַטִּיחַ, בַּנָּנוֹת, מְלָפְפוֹנִים, פִּלְפֵּל וְתַפּוּחֵי אֲדָמָה. הֵם צְרִיכִים לְשַׁלֵּם.','hem mevakshim me-ha-mokher gam avatiah, bananot, melafefonim, pilpél ve-tapouhei adama. hem tsrikhim leshalém.','Ils demandent aussi au vendeur une pastèque, des bananes, des concombres, des poivrons et des pommes de terre. Ils doivent payer.'],
 ['','הֵם שׁוֹאֲלִים: כַּמָּה סַךְ הַכֹּל? הַמּוֹכֵר עוֹנֶה: תִּשְׁעִים וּשְׁנַיִם ש״ח. הֵם מְבַקְשִׁים לְשַׁלֵּם בִּמְזוּמָן.','hem shoalim : kama sakh ha-kol ? ha-mokher oné : tishim ou-shnayim shékel. hem mevakshim leshalém bi-mezoumán.','Ils demandent : combien en tout ? Le vendeur répond : quatre-vingt-douze shekels. Ils demandent à payer en espèces.']],
 words:[['שׁוּק','shouk','marché'],['קְנִיּוֹת','kniyot','courses'],['מוֹכֵר','mokher','vendeur'],['מוֹכֶרֶת','mokhéret','vendeuse'],['כַּמָּה זֶה עוֹלֶה?','kama zé olé ?','combien ça coûte ?'],['סַךְ הַכֹּל','sakh ha-kol','en tout'],['מְזוּמָּן','mezouman','espèces'],['שֶׁקֶל','shékel','shekel'],['עַגְבָנִיָּה','agvaniya','tomate'],['עַגְבָנִיּוֹת','agvaniyot','tomates'],['מְלָפְפוֹן','melafefon','concombre'],['אֲבַטִּיחַ','avatiah','pastèque'],['בָּנָנָה','banana','banane'],['פִּלְפֵּל','pilpél','poivron'],['תַּפּוּחַ אֲדָמָה','tapouah adama','pomme de terre'],['לֶחֶם','léhem','pain'],['חָלָב','halav','lait'],['מַיִם','mayim','eau'],['בֵּיצִים','beitsim','œufs'],['גְּבִינָה','guevina','fromage'],['עוֹף','of','poulet'],['אֹרֶז','orez','riz'],['פַּסְטָה','pasta','pâtes'],['חֶמְאָה','hémea','beurre'],['יוֹגוּרְט','yogourt','yaourt'],['קֶמַח','kémah','farine'],['רִיבָּה','riba','confiture'],['עוּגִיּוֹת','ougiyot','biscuits'],['שְׁתִיָּה','shtiya','boisson'],['סַבָּא','saba','papi'],['סַבְתָּא','savta','mamie'],['לִפְנֵי','lifnei','avant']],
 verbs:[
 {inf:'לִשְׁאוֹל',itr:'lishol',fr:'demander (une question)',f:[['שׁוֹאֵל','shoél'],['שׁוֹאֶלֶת','shoélet'],['שׁוֹאֲלִים','shoalim'],['שׁוֹאֲלוֹת','shoalot']]},
 {inf:'לִמְכֹּר',itr:'limkor',fr:'vendre',f:[['מוֹכֵר','mokher'],['מוֹכֶרֶת','mokhéret'],['מוֹכְרִים','mokhrim'],['מוֹכְרוֹת','mokhrot']]},
 {inf:'לַעֲנוֹת',itr:'laanot',fr:'répondre',f:[['עוֹנֶה','oné'],['עוֹנָה','ona'],['עוֹנִים','onim'],['עוֹנוֹת','onot']]},
 {inf:'לַעֲלוֹת',itr:'laalot',fr:'monter, coûter',f:[['עוֹלֶה','olé'],['עוֹלָה','ola'],['עוֹלִים','olim'],['עוֹלוֹת','olot']]},
 {inf:'לְבַקֵּשׁ',itr:'levakésh',fr:'demander (quelque chose)',f:[['מְבַקֵּשׁ','mevakésh'],['מְבַקֶּשֶׁת','mevakéshet'],['מְבַקְשִׁים','mevakshim'],['מְבַקְשׁוֹת','mevakshot']]},
 {inf:'לְשַׁלֵּם',itr:'leshalém',fr:'payer',f:[['מְשַׁלֵּם','meshalém'],['מְשַׁלֶּמֶת','meshalémet'],['מְשַׁלְּמִים','meshalmim'],['מְשַׁלְּמוֹת','meshalmot']]},
 {inf:'לְנַקּוֹת',itr:'lenakot',fr:'nettoyer',f:[['מְנַקֶּה','menaké'],['מְנַקָּה','mnaka'],['מְנַקִּים','menakim'],['מְנַקּוֹת','menakot']]}],
 phrases:[['כַּמָּה זֶה עוֹלֶה?','kama zé olé ?','Combien ça coûte ?'],['כַּמָּה סַךְ הַכֹּל?','kama sakh ha-kol ?','Combien en tout ?'],['אֲנִי רוֹצֶה לְשַׁלֵּם.','ani rotsé leshalém.','Je veux payer. (homme)'],['אֲנִי מְשַׁלֵּם בִּמְזוּמָן.','ani meshalém bi-mezouman.','Je paie en espèces. (homme)'],['אֲנִי רוֹצָה חָלָב וְלֶחֶם, בְּבַקָּשָׁה.','ani rotsa halav ve-léhem, bevakasha.','Je voudrais du lait et du pain, s’il vous plaît. (femme)'],['יֵשׁ לָכֶם בֵּיצִים?','yesh lakhem beitsim ?','Vous avez des œufs ?'],['אֲנִי הוֹלֵךְ לַשּׁוּק.','ani holekh la-shouk.','Je vais au marché. (homme)'],['שְׁנֵי קִילוֹ תַּפּוּחִים, בְּבַקָּשָׁה.','shnei kilo tapouhim, bevakasha.','Deux kilos de pommes, s’il vous plaît.']],
 fills:[
 {s:'___ זֶה עוֹלֶה? – עֶשֶׂר שְׁקָלִים.',a:'כַּמָּה',o:['אֵיפֹה','לָמָּה','מָתַי'],fr:'Combien ça coûte ? – Dix shekels.'},
 {s:'הַמּוֹכֵר ___ יְרָקוֹת בַּשּׁוּק.',a:'מוֹכֵר',o:['מוֹכֶרֶת','מוֹכְרִים','מוֹכְרוֹת'],fr:'Le vendeur vend des légumes au marché.'},
 {s:'הֵם ___ בִּמְזוּמָן.',a:'מְשַׁלְּמִים',o:['מְשַׁלֵּם','מְשַׁלֶּמֶת','מְשַׁלְּמוֹת'],fr:'Ils paient en espèces.'},
 {s:'הַמּוֹכֶרֶת ___ לַלָּקוֹחַ.',a:'עוֹנָה',o:['עוֹנֶה','עוֹנִים','עוֹנוֹת'],fr:'La vendeuse répond au client.'},
 {s:'כַּמָּה סַךְ ___?',a:'הַכֹּל',o:['הַבַּיִת','הַשּׁוּק','הַיּוֹם'],fr:'Combien en tout ?'},
 {s:'אֲנִי רוֹצֶה חָלָב וְ___, בְּבַקָּשָׁה.',a:'לֶחֶם',o:['שׁוּק','מְזוּמָּן','סַבָּא'],fr:'Je voudrais du lait et du pain, s’il vous plaît.'}]},
{id:'l26',n:26,title:'C’est à moi !',sub:'שֶׁלִּי · שֶׁלְּךָ · שֶׁלּוֹ… (mon, ton, son)',
 rule:`<p>Depuis la leçon 8 tu sais dire <span class="he">לְאִילָן יֵשׁ סֵפֶר</span> (Ilan a un livre). Pour l’<b>appartenance</b> on utilise <span class="he">שֶׁל</span> (de) : <span class="he">הַסֵּפֶר שֶׁל אִילָן</span> = le livre d’Ilan.</p>
 <p>Pour « mon, ton, son… », <span class="he">שֶׁל</span> se décline :</p>
 <p><span class="he">שֶׁלִּי</span> mon, ma, mes · <span class="he m">שֶׁלְּךָ</span> ton (masc.) · <span class="he f">שֶׁלָּךְ</span> ton (fém.) · <span class="he m">שֶׁלּוֹ</span> son (à lui) · <span class="he f">שֶׁלָּהּ</span> son (à elle) · <span class="he">שֶׁלָּנוּ</span> notre, nos · <span class="he m">שֶׁלָּכֶם</span> votre (masc.) · <span class="he f">שֶׁלָּכֶן</span> votre (fém.) · <span class="he m">שֶׁלָּהֶם</span> leur (masc.) · <span class="he f">שֶׁלָּהֶן</span> leur (fém.)</p>
 <p>⚠️ Une seule forme pour le singulier et le pluriel : <span class="he">הַסֵּפֶר שֶׁלּוֹ</span> = son livre, <span class="he">הַיְלָדִים שֶׁלּוֹ</span> = ses enfants.<br>⚠️ L’objet est <b>toujours défini</b> : on met toujours <span class="he">הַ</span> devant le nom.</p>`,
 dialogue:[
 ['','הַסֵּפֶר שֶׁלּוֹ. הַבַּת שֶׁלּוֹ. הַיְלָדִים שֶׁלּוֹ.','ha-séfer shelo. ha-bat shelo. ha-yeladim shelo.','Son livre. Sa fille. Ses enfants. (à lui)'],
 ['נֹעָם','מִיכַל, הַמִּשְׁפָּחָה שֶׁלָּךְ גָּרָה בְּצָרְפַת?','Mikhal, ha-mishpaha shelakh gara be-Tsarfat ?','Michal, ta famille habite en France ?'],
 ['מִיכַל','כֵּן, וְהַדִּירָה שֶׁלִּי בְּתֵל אָבִיב.','kén, ve-ha-dira sheli be-Tel Aviv.','Oui, et mon appartement est à Tel Aviv.']],
 words:[['שֶׁלִּי','sheli','mon, ma, mes'],['שֶׁלְּךָ','shelkha','ton, ta, tes (masc.)'],['שֶׁלָּךְ','shelakh','ton, ta, tes (fém.)'],['שֶׁלּוֹ','shelo','son, sa, ses (à lui)'],['שֶׁלָּהּ','shela','son, sa, ses (à elle)'],['שֶׁלָּנוּ','shelanou','notre, nos'],['שֶׁלָּכֶם','shelakhem','votre, vos (masc.)'],['שֶׁלָּכֶן','shelakhen','votre, vos (fém.)'],['שֶׁלָּהֶם','shelahem','leur, leurs (masc.)'],['שֶׁלָּהֶן','shelahen','leur, leurs (fém.)']],
 verbs:[],
 phrases:[['הַסֵּפֶר שֶׁלִּי.','ha-séfer sheli.','C’est mon livre.'],['הַמְּכוֹנִית שֶׁלְּךָ אֵיפֹה?','ha-mekhonit shelkha eifo ?','Où est ta voiture ? (à un homme)'],['הַדִּירָה שֶׁלָּהּ גְּדוֹלָה.','ha-dira shela gdola.','Son appartement est grand. (à elle)'],['הַיְלָדִים שֶׁלָּנוּ בָּאוּלְפָּן.','ha-yeladim shelanou ba-oulpan.','Nos enfants sont à l’oulpan.'],['הַבַּיִת שֶׁלָּהֶם יָפֶה.','ha-bayit shelahem yafé.','Leur maison est belle.'],['זֶה הַטֶּלֶפוֹן שֶׁלִּי.','zé ha-téléfon sheli.','C’est mon téléphone.'],['הַמִּשְׁפָּחָה שֶׁלּוֹ גְּדוֹלָה.','ha-mishpaha shelo guedola.','Sa famille est grande. (à lui)']],
 fills:[
 {s:'הַמִּשְׁפָּחָה ___ גָּרָה בְּצָרְפַת? (שֶׁל מִיכַל, à toi)',a:'שֶׁלָּךְ',o:['שֶׁלִּי','שֶׁלָּהּ','שֶׁלּוֹ'],fr:'Ta famille habite en France ?'},
 {s:'הַדִּירָה ___ בְּתֵל אָבִיב. (אֲנִי)',a:'שֶׁלִּי',o:['שֶׁלְּךָ','שֶׁלּוֹ','שֶׁלָּנוּ'],fr:'Mon appartement est à Tel Aviv.'},
 {s:'הַיְלָדִים ___ גָּרִים בְּתֵל אָבִיב. (הֵם)',a:'שֶׁלָּהֶם',o:['שֶׁלָּהֶן','שֶׁלָּכֶם','שֶׁלָּנוּ'],fr:'Leurs enfants habitent à Tel Aviv.'},
 {s:'הָרוֹפֵא ___ טוֹב. (אַתֶּם)',a:'שֶׁלָּכֶם',o:['שֶׁלָּהֶם','שֶׁלָּכֶן','שֶׁלִּי'],fr:'Votre médecin est bon.'},
 {s:'הַסֵּפֶר ___ עַל הַשֻּׁלְחָן. (הִיא)',a:'שֶׁלָּהּ',o:['שֶׁלּוֹ','שֶׁלָּךְ','שֶׁלָּנוּ'],fr:'Son livre est sur la table.'}]},
{id:'l27',n:27,title:'Où est votre livre ?',sub:'pays, langues, nationalités · שֶׁלָּכֶם, שֶׁלָּהֶם',
 rule:`<p><b>Pays, langue, nationalité</b> : trois mots différents.</p>
 <p>• France <span class="he">צָרְפַת</span> → langue <span class="he">צָרְפָתִית</span> → <span class="he">צָרְפָתִי / צָרְפָתִיָּה</span><br>• Israël <span class="he">יִשְׂרָאֵל</span> → <span class="he">עִבְרִית</span> → <span class="he">יִשְׂרְאֵלִי / יִשְׂרְאֵלִית</span><br>• Angleterre <span class="he">אַנְגְּלִיָּה</span> → <span class="he">אַנְגְּלִית</span> → <span class="he">אַנְגְּלִי / אַנְגְּלִיָּה</span><br>• États-Unis <span class="he">אַרְצוֹת הַבְּרִית</span> → <span class="he">אַנְגְּלִית</span> → <span class="he">אֲמֶרִיקָאִי / אֲמֶרִיקָאִית</span><br>• Russie <span class="he">רוּסְיָה</span> → <span class="he">רוּסִית</span> → <span class="he">רוּסִי / רוּסִית</span></p>
 <p><span class="he">הוּא מִצָּרְפַת</span> = il est de France · <span class="he">הוּא מְדַבֵּר צָרְפָתִית</span> = il parle français · <span class="he">הִיא יִשְׂרְאֵלִית</span> = elle est israélienne.</p>`,
 dialogue:[
 ['','עֲדִי גָּרָה בְּתֵל אָבִיב וְלוֹמֶדֶת עִבְרִית בָּאוּלְפָּן. יֵשׁ לָהּ הַרְבֵּה חֲבֵרִים.','Adi gara be-Tel Aviv ve-lomédet ivrit ba-oulpan. yesh la harbé havérim.','Adi habite à Tel Aviv et apprend l’hébreu à l’oulpan. Elle a beaucoup d’amis.'],
 ['','בַּכִּתָּה שֶׁלָּהֶם יֵשׁ תַּלְמִידִים מֵהַרְבֵּה מְדִינוֹת: צָרְפַת, אַנְגְּלִיָּה, אַרְצוֹת הַבְּרִית וְרוּסְיָה.','ba-kita shelahem yesh talmidim me-harbé medinot : Tsarfat, Anglia, Artsot ha-Brit ve-Rousya.','Dans leur classe il y a des élèves de nombreux pays : France, Angleterre, États-Unis et Russie.'],
 ['','לְנֹעָם וְלִיעָד אֵין סֵפֶר. הַמּוֹרָה שׁוֹאֶלֶת אֶת נֹעָם וְלִיעָד: “אֵיפֹה הַסֵּפֶר שֶׁלָּכֶם?”','le-Noam ve-Liad ein séfer. ha-mora shoélet et Noam ve-Liad : eifo ha-séfer shelakhem ?','Noam et Liad n’ont pas de livre. L’enseignante leur demande : « Où est votre livre ? »'],
 ['','הֵם עוֹנִים: “הַסֵּפֶר שֶׁלָּנוּ בַּבַּיִת.” הַמּוֹרָה נוֹתֶנֶת לָהֶם אֶת הַסֵּפֶר שֶׁלָּהּ. עַכְשָׁיו כֻּלָּם יְכוֹלִים לִקְרֹא בַּסֵּפֶר.','hem onim : ha-séfer shelanou ba-bayit. ha-mora noténet lahem et ha-séfer shela. akhshav koulam yekholim likro ba-séfer.','Ils répondent : « Notre livre est à la maison. » L’enseignante leur donne son livre. Maintenant tout le monde peut lire dans le livre.']],
 words:[['מְדִינָה','medina','pays, État'],['מְדִינוֹת','medinot','pays (pl.)'],['צָרְפַת','Tsarfat','France'],['אַנְגְּלִיָּה','Anglia','Angleterre'],['אַרְצוֹת הַבְּרִית','Artsot ha-Brit','États-Unis'],['רוּסְיָה','Roussia','Russie'],['צָרְפָתִית','tsarfatit','français (langue)'],['אַנְגְּלִית','anglit','anglais (langue)'],['רוּסִית','rousit','russe (langue)'],['עִבְרִית','ivrit','hébreu (langue)'],['יִשְׂרְאֵלִי','israéli','israélien'],['יִשְׂרְאֵלִית','israélit','israélienne'],['צָרְפָתִי','tsarfati','français (nationalité)'],['צָרְפָתִיָּה','tsarfatiya','française']],
 verbs:[],
 phrases:[['אֲנִי מִצָּרְפַת.','ani mi-Tsarfat.','Je suis de France.'],['אֲנִי צָרְפָתִי.','ani tsarfati.','Je suis français.'],['אֲנִי צָרְפָתִיָּה.','ani tsarfatiya.','Je suis française.'],['אֲנִי מְדַבֵּר צָרְפָתִית וְקְצָת עִבְרִית.','ani medaber tsarfatit ve-ktsat ivrit.','Je parle français et un peu hébreu.'],['הִיא יִשְׂרְאֵלִית.','hi israélit.','Elle est israélienne.'],['אֵיפֹה הַסֵּפֶר שֶׁלָּכֶם?','eifo ha-séfer shelakhem ?','Où est votre livre ?'],['הַסֵּפֶר שֶׁלָּנוּ בַּבַּיִת.','ha-séfer shelanou ba-bayit.','Notre livre est à la maison.']],
 fills:[
 {s:'הוּא ___ צָרְפָתִית.',a:'מְדַבֵּר',o:['מְדַבֶּרֶת','מְדַבְּרִים','מְדַבְּרוֹת'],fr:'Il parle français.'},
 {s:'הִיא ___ יִשְׂרְאֵלִית.',a:'מְדַבֶּרֶת',o:['מְדַבֵּר','מְדַבְּרִים','מְדַבְּרוֹת'],fr:'Elle parle (l’)hébreu.'},
 {s:'אֵיפֹה הַסֵּפֶר ___? (אַתֶּם)',a:'שֶׁלָּכֶם',o:['שֶׁלָּהֶם','שֶׁלָּנוּ','שֶׁלִּי'],fr:'Où est votre livre ?'},
 {s:'הַסֵּפֶר ___ בַּבַּיִת. (אֲנַחְנוּ)',a:'שֶׁלָּנוּ',o:['שֶׁלָּכֶם','שֶׁלָּהֶם','שֶׁלּוֹ'],fr:'Notre livre est à la maison.'},
 {s:'הוּא מִצָּרְפַת, הוּא ___.',a:'צָרְפָתִי',o:['צָרְפָתִית','צָרְפָתִיָּה','צָרְפָתִים'],fr:'Il est de France, il est français.'}]},
{id:'l28',n:28,title:'L’été israélien',sub:'les saisons · כָּל · difficile / facile pour moi',
 rule:`<p><b>Les saisons</b> : printemps <span class="he">אָבִיב</span> · été <span class="he">קַיִץ</span> · automne <span class="he">סְתָו</span> · hiver <span class="he">חֹרֶף</span>.</p>
 <p><b>C’est difficile / facile pour moi</b> : <span class="he">קָשֶׁה</span> / <span class="he">קַל</span> + <span class="he">לְ</span> décliné : <span class="he">קָשֶׁה לִי</span>, <span class="he">קַל לְךָ</span>, <span class="he">קָשֶׁה לָנוּ</span>…</p>
 <p><b>כָּל</b> signifie « tous les » devant un nom avec <span class="he">הַ</span> : <span class="he">כָּל הַתַּלְמִידִים</span> = tous les élèves. Il signifie « chaque » sans article : <span class="he">כָּל פַּעַם</span> = chaque fois · <span class="he">בְּכָל כִּתָּה</span> = dans chaque classe.</p>`,
 dialogue:[
 ['','לְרוֹנֵן יֵשׁ מִשְׁפָּחָה בְּיִשְׂרָאֵל. הַהוֹרִים שֶׁלּוֹ גָּרִים בְּדִירָה בְּתֵל אָבִיב. הַדִּירָה שֶׁלָּהֶם נִמְצֵאת עַל יַד הַיָּם.','le-Ronen yesh mishpaha be-Israël. ha-horim shelo garim be-dira be-Tel Aviv. ha-dira shelahem nimtsét al yad ha-yam.','Ronen a de la famille en Israël. Ses parents habitent dans un appartement à Tel Aviv. Leur appartement se trouve près de la mer.'],
 ['','רוֹנֵן רָגִיל לְבַקֵּר אֶת הַמִּשְׁפָּחָה כַּמָּה פְּעָמִים בַּשָּׁנָה. בַּקַּיִץ קָשֶׁה לוֹ כִּי חַם וְהוּא לֹא מִתְרַגֵּל לַחֹם וְלַלַּחוּת.','Ronen ragil levaker et ha-mishpaha kama peamim ba-shana. ba-kayits kashé lo ki ham ve-hou lo mitragél la-hom ve-la-lahout.','Ronen a l’habitude de rendre visite à la famille plusieurs fois par an. En été c’est difficile pour lui car il fait chaud et il ne s’habitue pas à la chaleur et à l’humidité.'],
 ['','כְּשֶׁהוּא בִּירוּשָׁלַיִם הוּא אוֹהֵב לְטַיֵּיל בָּעִיר וּלְגַלּוֹת כָּל פַּעַם מְקוֹמוֹת חֲדָשִׁים. בְּתֵל אָבִיב הוּא אוֹהֵב לְבַלּוֹת עִם הַחֲבֵרִים וְלָלֶכֶת לְחוֹף הַיָּם.','ksheou bi-Yerouchalayim hou ohev letayel ba-ir ou-legalot kol paam mekomot hadashim. be-Tel Aviv hou ohev levalot im ha-havérim ve-lalékhet le-hof ha-yam.','Quand il est à Jérusalem, il aime se promener en ville et découvrir chaque fois de nouveaux endroits. À Tel Aviv, il aime passer du temps avec ses amis et aller à la plage.'],
 ['','בְּכָל בִּיקּוּר רוֹנֵן מִתְרַגֵּשׁ וְתָמִיד קָשֶׁה לוֹ לַחֲזוֹר לְפָּרִיז. יוֹם אֶחָד הוּא מְקַוֶּה לַעֲלוֹת לְיִשְׂרָאֵל.','be-khol bikour Ronen mitragésh ve-tamid kashé lo lahazor le-Paris. yom ehad hou mekavé laalot le-Israël.','À chaque visite Ronen est ému et il lui est toujours difficile de rentrer à Paris. Un jour, il espère s’installer en Israël.']],
 words:[['אָבִיב','aviv','printemps'],['קַיִץ','kayits','été'],['סְתָו','stav','automne'],['חֹרֶף','horef','hiver'],['הוֹרֶה','horé','parent'],['הוֹרִים','horim','parents'],['יָם','yam','mer'],['חוֹף','hof','plage'],['דּוֹד','dod','oncle'],['דּוֹדָה','doda','tante'],['רָגִיל','ragil','habitué'],['פַּעַם','paam','une fois'],['פְּעָמִים','peamim','fois'],['חֹם','hom','chaleur'],['קוֹר','kor','froid (substantif)'],['לַחוּת','lahout','humidité'],['מָקוֹם','makom','endroit'],['מְקוֹמוֹת','mekomot','endroits'],['עַד','ad','jusqu’à'],['מְאוּחָר','meouhar','tard'],['מוּקְדָּם','moukdam','tôt'],['שָׁם','sham','là-bas'],['פֹּה','po','ici'],['חָדָשׁ','hadash','nouveau'],['חֲדָשָׁה','hadasha','nouvelle'],['קָשֶׁה','kashé','difficile'],['קַל','kal','facile'],['בִּיקּוּר','bikour','visite']],
 verbs:[
 {inf:'לְגַלּוֹת',itr:'legalot',fr:'découvrir',f:[['מְגַלֶּה','megalé'],['מְגַלָּה','megala'],['מְגַלִּים','megalim'],['מְגַלּוֹת','megalot']]},
 {inf:'לְקַוּוֹת',itr:'lekavot',fr:'espérer',f:[['מְקַוֶּה','mekavé'],['מְקַוָּה','mekava'],['מְקַוִּים','mekavim'],['מְקַוּוֹת','mekavot']]},
 {inf:'לְבַלּוֹת',itr:'levalot',fr:'passer du temps, s’amuser',f:[['מְבַלֶּה','mevalé'],['מְבַלָּה','mevala'],['מְבַלִּים','mevalim'],['מְבַלּוֹת','mevalot']]},
 {inf:'לְהִימָּצֵא',itr:'lehimatsé',fr:'se trouver',f:[['נִמְצָא','nimtsa'],['נִמְצֵאת','nimtséet'],['נִמְצָאִים','nimtsaim'],['נִמְצָאוֹת','nimtsaot']]},
 {inf:'לְהִתְרַגֵּל',itr:'lehitragél',fr:'s’habituer',f:[['מִתְרַגֵּל','mitragél'],['מִתְרַגֶּלֶת','mitragélet'],['מִתְרַגְּלִים','mitragelim'],['מִתְרַגְּלוֹת','mitragelot']]},
 {inf:'לְהִשְׁתַּזֵּף',itr:'lehishtazef',fr:'bronzer',f:[['מִשְׁתַּזֵּף','mishtazéf'],['מִשְׁתַּזֶּפֶת','mishtazéfet'],['מִשְׁתַּזְּפִים','mishtazfim'],['מִשְׁתַּזְּפוֹת','mishtazfot']]},
 {inf:'לְהִתְרַגֵּשׁ',itr:'lehitragésh',fr:'s’émouvoir',f:[['מִתְרַגֵּשׁ','mitragésh'],['מִתְרַגֶּשֶׁת','mitragéshet'],['מִתְרַגְּשִׁים','mitragshim'],['מִתְרַגְּשׁוֹת','mitragshot']]}],
 phrases:[['חַם לִי בַּקַּיִץ.','ham li ba-kayits.','J’ai chaud en été.'],['קַר לִי בַּחֹרֶף.','kar li ba-horef.','J’ai froid en hiver.'],['קָשֶׁה לִי.','kashé li.','C’est difficile pour moi.'],['קַל לָנוּ.','kal lanou.','C’est facile pour nous.'],['כָּל הַתַּלְמִידִים נֶחְמָדִים.','kol ha-talmidim nehmadim.','Tous les élèves sont sympas.'],['כָּל פַּעַם אֲנִי שָׂמֵחַ.','kol paam ani saméah.','Chaque fois je suis content.'],['אֲנִי אוֹהֵב אֶת הַיָּם.','ani ohev et ha-yam.','J’aime la mer.'],['אֲנִי מְקַוֶּה לָבוֹא.','ani mekavé lavo.','J’espère venir.']],
 fills:[
 {s:'בַּקַּיִץ ___ לִי כִּי חַם. (קָשֶׁה / קַל)',a:'קָשֶׁה',o:['קַל','חֹרֶף','אָבִיב'],fr:'En été c’est difficile pour moi car il fait chaud.'},
 {s:'כָּל ___ הוּא מְבַקֵּר אֶת הַמִּשְׁפָּחָה. (chaque fois)',a:'פַּעַם',o:['חוֹף','בַּיִת','הוֹרִים'],fr:'Chaque fois il rend visite à la famille.'},
 {s:'הֵם ___ בַּיָּם עִם הַחֲבֵרִים.',a:'מְבַלִּים',o:['מְבַלֶּה','מְבַלָּה','מְבַלּוֹת'],fr:'Ils passent du temps à la mer avec les amis.'},
 {s:'הַדִּירָה ___ עַל יַד הַיָּם.',a:'נִמְצֵאת',o:['נִמְצָא','נִמְצָאִים','נִמְצָאוֹת'],fr:'L’appartement se trouve près de la mer.'},
 {s:'אָבִיב, קַיִץ, סְתָו, ___.',a:'חֹרֶף',o:['חוֹף','חֹם','קוֹר'],fr:'Printemps, été, automne, hiver.'}]},
{id:'l29',n:29,title:'Deux noms collés',sub:'l’état construit (סְמִיכוּת)',
 rule:`<p>L’<b>état construit</b> (<span class="he">סְמִיכוּת</span> = « rapprochement ») colle deux noms pour former une idée nouvelle. Au lieu de « maison <i>de</i> livre », on dit directement :</p>
 <p><span class="he">בַּיִת + סֵפֶר = בֵּית סֵפֶר</span> (école)<br>Le premier mot peut changer un peu : <span class="he">בַּיִת → בֵּית</span>. Le <span class="he">הַ</span> va sur le <b>2ᵉ mot</b> : <span class="he">בֵּית הַסֵּפֶר</span> = l’école.</p>
 <p>Ce qui change au <b>premier mot</b> :<br>• masc. sing. : presque rien · <span class="he">גַּן יְלָדִים</span> (jardin d’enfants)<br>• fém. sing. : <span class="he">ה</span> final → <span class="he">ת</span> · <span class="he">אֲרוּחָה → אֲרוּחַת בֹּקֶר</span><br>• masc. pluriel : <span class="he">ים</span> → <span class="he">י</span> · <span class="he">סְפָרִים → סִפְרֵי יְלָדִים</span><br>• fém. pluriel : pas de changement · <span class="he">עוּגוֹת שׁוֹקוֹלָד</span></p>
 <p>Si on ajoute un adjectif, il s’accorde avec le <b>premier</b> mot : <span class="he">אֲרוּחַת בֹּקֶר טְעִימָה</span>.</p>`,
 dialogue:[
 ['','בֵּית קָפֶה · בֵּית סֵפֶר · גַּן יְלָדִים · מֶרְכַּז הָעִיר','bét kafé · bét séfer · gan yeladim · merkaz ha-ir','café · école · jardin d’enfants · centre-ville'],
 ['','אֲרוּחַת בֹּקֶר · רִיבַּת חָלָב · עוּגַת שׁוֹקוֹלָד','aroukhat bóker · ribat halav · ougat shokolad','petit-déjeuner · confiture de lait · gâteau au chocolat'],
 ['','תַּפּוּחֵי אֲדָמָה · סִפְרֵי יְלָדִים · בְּנֵי יִשְׂרָאֵל','tapouhei adama · sifrei yeladim · benei Israël','pommes de terre · livres d’enfants · fils d’Israël'],
 ['','רֹאשׁ הַשָּׁנָה · בֵּית כְּנֶסֶת · יוֹם הָעַצְמָאוּת · אֶרֶץ יִשְׂרָאֵל · תֵּל אָבִיב · סֵפֶר תּוֹרָה','rosh ha-shana · bét knésset · yom ha-atsmaout · érets Israël · Tel Aviv · séfer Tora','Nouvel An · synagogue · Jour de l’Indépendance · Terre d’Israël · Tel Aviv · rouleau de la Torah']],
 words:[['בֵּית סֵפֶר','bét séfer','école'],['גַּן יְלָדִים','gan yeladim','jardin d’enfants'],['בֵּית קָפֶה','bét kafé','café'],['מֶרְכַּז הָעִיר','merkaz ha-ir','centre-ville'],['אֲרוּחַת בֹּקֶר','arouhat bóker','petit-déjeuner'],['רִיבַּת חָלָב','ribat halav','confiture de lait'],['עוּגַת שׁוֹקוֹלָד','ougat shokolad','gâteau au chocolat'],['תַּפּוּחֵי אֲדָמָה','tapouhei adama','pommes de terre'],['סִפְרֵי יְלָדִים','sifrei yeladim','livres d’enfants'],['בְּנֵי יִשְׂרָאֵל','benei Israël','fils d’Israël'],['מִטּוֹת יְלָדִים','mitot yeladim','lits d’enfants'],['שִׁיעוּרֵי בַּיִת','shiourei bayit','devoirs'],['רֹאשׁ הַשָּׁנָה','rosh ha-shana','Nouvel An'],['בֵּית כְּנֶסֶת','bét knésset','synagogue'],['יוֹם הָעַצְמָאוּת','yom ha-atsmaout','Jour de l’Indépendance'],['אֶרֶץ יִשְׂרָאֵל','érets Israël','Terre d’Israël'],['סֵפֶר תּוֹרָה','séfer Tora','livre de la Torah'],['נְטִילַת יָדַיִם','netilat yadayim','ablution des mains']],
 verbs:[],
 phrases:[['אֲנִי בְּבֵית קָפֶה.','ani be-vét kafé.','Je suis au café.'],['הַיְלָדִים בְּבֵית סֵפֶר.','ha-yeladim be-vét séfer.','Les enfants sont à l’école.'],['אֲרוּחַת בֹּקֶר טְעִימָה!','arouhat bóker téima !','Un bon petit-déjeuner !'],['יֵשׁ לִי עוּגַת שׁוֹקוֹלָד.','yesh li ougat shokolad.','J’ai un gâteau au chocolat.'],['אֲנִי אוֹכֵל תַּפּוּחֵי אֲדָמָה.','ani okhel tapouhei adama.','Je mange des pommes de terre.'],['שִׁיעוּרֵי בַּיִת קָשִׁים.','shiourei bayit kashim.','Les devoirs sont difficiles.'],['אֲנִי הוֹלֵךְ לְבֵית הַכְּנֶסֶת.','ani holekh le-vét ha-knésset.','Je vais à la synagogue.']],
 fills:[
 {s:'אֲנִי אוֹכֵל ___ בֹּקֶר.',a:'אֲרוּחַת',o:['אֲרוּחָה','אֲרוּחוֹת','אֲרוּחֵי'],fr:'Je prends le petit-déjeuner. (fém. : ה → ת)'},
 {s:'הַיְלָדִים בְּ___ הַסֵּפֶר.',a:'בֵּית',o:['בַּיִת','בָּתִּים','בֵּיתָה'],fr:'Les enfants sont à l’école.'},
 {s:'יֵשׁ לִי ___ שׁוֹקוֹלָד.',a:'עוּגַת',o:['עוּגָה','עוּגוֹת','עוּגֵי'],fr:'J’ai un gâteau au chocolat.'},
 {s:'אֲנִי קוֹנֶה ___ יְלָדִים.',a:'סִפְרֵי',o:['סְפָרִים','סֵפֶר','סִפְרַת'],fr:'J’achète des livres d’enfants. (ים → י)'},
 {s:'אֲרוּחַת בֹּקֶר ___.',a:'טְעִימָה',o:['טָעִים','טְעִימִים','טְעִימוֹת'],fr:'Un bon petit-déjeuner. (l’adjectif s’accorde avec le 1er mot)'}]},
{id:'l30',n:30,title:'Quel programme !',sub:'כְּדֵי (pour) · réveil, rendez-vous, bureau',
 rule:`<p><span class="he">כְּדֵי</span> = « pour, afin de ». On l’emploie <b>uniquement devant un verbe à l’infinitif</b>, jamais devant un nom.</p>
 <p><span class="he">הוּא נוֹסֵעַ בָּאוֹטוֹבּוּס כְּדֵי לַחֲזוֹר הַבַּיְתָה</span> = il prend le bus pour rentrer à la maison.<br><span class="he">הוּא בָּא כְּדֵי לִפְגֹּשׁ אֶת שָׂרָה</span> = il vient pour rencontrer Sarah.</p>`,
 dialogue:[
 ['','בַּבֹּקֶר הָדָס קָמָה מוּקְדָּם. הִיא מִתְרַחֶצֶת וּמְעִירָה אֶת הַבֵּן הַקָּטָן שֶׁלָּהּ. קָשֶׁה לוֹ לְהִתְעוֹרֵר, הוּא עָיֵף.','ba-bóker Hadas kama mouktam. hi mitrahétset ou-meira et ha-ben ha-katan shelah. kashé lo lehitorér, hou ayéf.','Le matin, Hadas se lève tôt. Elle se lave et réveille son petit garçon. C’est difficile pour lui de se réveiller, il est fatigué.'],
 ['','אַחַר כָּךְ הֵם אוֹכְלִים אֲרוּחַת בֹּקֶר טוֹבָה: עוּגַת שׁוֹקוֹלָד קְטַנָּה, מִיץ תַּפּוּזִים, פְּרוּסַת לֶחֶם עִם רִיבַּת שְׁזִיפִים וַחֲבִיתַת יָרָק.','ahar kakh hem okhlim aroukhat bóker tova : ougat shokolad ktana, mits tapouzim, proussat léhem im ribat shezifim ve-havitat yarak.','Ensuite ils prennent un bon petit-déjeuner : un petit gâteau au chocolat, du jus d’orange, une tranche de pain avec de la confiture de prunes et une omelette aux légumes.'],
 ['','הִיא צְרִיכָה לְהִזְדָּרֵז כְּדֵי לְהַגִּיעַ לָעֲבוֹדָה בַּזְּמַן וְלִפְגֹּשׁ אֶת הַמְּנַהֵל שֶׁלָּהּ. הֵם צְרִיכִים לְהִפָּגֵשׁ בַּמִּשְׂרָד שֶׁלּוֹ.','hi tsrikha lehizdarez kdei lehagia la-avoda ba-zman ve-lifgosh et ha-menahel shela. hem tsrikhim lehipagesh ba-misrad shelo.','Elle doit se dépêcher pour arriver à l’heure au travail et rencontrer son directeur. Ils doivent se retrouver dans son bureau.'],
 ['','הִיא נוֹסַעַת לָעֲבוֹדָה בָּאוֹטוֹבּוּס, מְשַׁלֶּמֶת לַנֶּהָג וְיוֹשֶׁבֶת. בְּאַחַת הִיא הוֹלֶכֶת לֶאֱכֹל אֲרוּחַת צָהֳרַיִם עִם חֲבֵרִים בְּבֵית קָפֶה.','hi nossaat la-avoda ba-otobous, meshalémet la-nehag ve-yoshévet. be-ahat hi holékhet léekhol aroukhat tsohorayim im havérim be-vet kafé.','Elle va au travail en bus, paie le chauffeur et s’assoit. À une heure, elle va déjeuner avec des amis dans un café.'],
 ['','בָּעֶרֶב הִיא חוֹזֶרֶת הַבַּיְתָה, נִכְנֶסֶת לַחֲדַר הַיְלָדִים וְשָׁרָה לַבֵּן שֶׁלָּהּ שִׁיר יְלָדִים שֶׁהוּא אוֹהֵב.','ba-érev hi hozéret ha-bayta, nikhnéset la-hadar ha-yeladim ve-shara la-ben shela shir yeladim shehou ohev.','Le soir elle rentre à la maison, entre dans la chambre des enfants et chante à son fils une chanson pour enfants qu’il aime.']],
 words:[['כְּדֵי','kdei','pour, afin de'],['עָיֵף','ayéf','fatigué'],['מִיץ','mits','jus'],['תַּפּוּז','tapouz','orange'],['פְּרוּסָה','proussa','tranche'],['רִיבָּה','riba','confiture'],['לֶחֶם','léhem','pain'],['שְׁזִיף','shazif','prune'],['חֲבִיתָה','havita','omelette'],['מְנַהֵל','menahel','directeur'],['מִשְׂרָד','misrad','bureau'],['נֶהָג','nehag','chauffeur'],['פְּגִישָׁה','pguisha','rendez-vous'],['חֶדֶר','héder','chambre, pièce'],['שִׁיר','shir','chanson, poème']],
 verbs:[
 {inf:'לָשִׁיר',itr:'lashir',fr:'chanter',f:[['שָׁר','shar'],['שָׁרָה','shara'],['שָׁרִים','sharim'],['שָׁרוֹת','sharot']]},
 {inf:'לְהָעִיר',itr:'lehair',fr:'réveiller',f:[['מֵעִיר','méir'],['מְעִירָה','meira'],['מְעִירִים','meirim'],['מְעִירוֹת','meirot']]},
 {inf:'לְהַגִּיעַ',itr:'lehaguia',fr:'arriver',f:[['מַגִּיעַ','maguia'],['מַגִּיעָה','maguia'],['מַגִּיעִים','magui-im'],['מַגִּיעוֹת','maguiot']]},
 {inf:'לְהִתְעוֹרֵר',itr:'lehitorér',fr:'se réveiller',f:[['מִתְעוֹרֵר','mitorér'],['מִתְעוֹרֶרֶת','mitorérét'],['מִתְעוֹרְרִים','mitorerim'],['מִתְעוֹרְרוֹת','mitorerot']]},
 {inf:'לְהִזְדָּרֵז',itr:'lehizdarez',fr:'se dépêcher',f:[['מִזְדָּרֵז','mizdarez'],['מִזְדָּרֶזֶת','mizdarézet'],['מִזְדָּרְזִים','mizdarzim'],['מִזְדָּרְזוֹת','mizdarzot']]},
 {inf:'לְהִפָּגֵשׁ',itr:'lehipagésh',fr:'se retrouver (rendez-vous)',f:[['נִפְגָּשׁ','nifgash'],['נִפְגֶּשֶׁת','nifgéshet'],['נִפְגָּשִׁים','nifgashim'],['נִפְגָּשׁוֹת','nifgashot']]},
 {inf:'לְהִיכָּנֵס',itr:'lehikanés',fr:'entrer',f:[['נִכְנָס','nikhnas'],['נִכְנֶסֶת','nikhnéset'],['נִכְנָסִים','nikhnasim'],['נִכְנָסוֹת','nikhnasot']]}],
 phrases:[['הוּא נוֹסֵעַ כְּדֵי לַחֲזוֹר הַבַּיְתָה.','hou nossea kdei lahazor ha-bayta.','Il voyage pour rentrer à la maison.'],['אֲנִי בָּא כְּדֵי לִפְגֹּשׁ אֶת דָּנָה.','ani ba kdei lifgosh et Dana.','Je viens pour rencontrer Dana.'],['אֲנִי צָרִיךְ לְהִזְדָּרֵז!','ani tsarikh lehizdarez !','Je dois me dépêcher !'],['יֵשׁ לִי פְּגִישָׁה בַּמִּשְׂרָד.','yesh li pguisha ba-misrad.','J’ai un rendez-vous au bureau.'],['אֲנִי מַגִּיעַ בְּאַחַת.','ani maguia be-ahat.','J’arrive à une heure.'],['אֲנִי שָׁר שִׁיר.','ani shar shir.','Je chante une chanson.'],['הוּא נִכְנָס לַחֶדֶר.','hou nikhnas la-héder.','Il entre dans la chambre.'],['הִיא מִתְעוֹרֶרֶת מוּקְדָּם.','hi mitorérét moukdam.','Elle se réveille tôt.']],
 fills:[
 {s:'הוּא בָּא ___ לִפְגֹּשׁ אֶת הַמְּנַהֵל.',a:'כְּדֵי',o:['כִּי','עַד','אַחֲרֵי'],fr:'Il vient pour rencontrer le directeur.'},
 {s:'הִיא ___ לָעֲבוֹדָה בַּזְּמַן.',a:'מַגִּיעָה',o:['מַגִּיעַ','מַגִּיעִים','מַגִּיעוֹת'],fr:'Elle arrive à l’heure au travail.'},
 {s:'הֵם ___ לַחֶדֶר.',a:'נִכְנָסִים',o:['נִכְנָס','נִכְנֶסֶת','נִכְנָסוֹת'],fr:'Ils entrent dans la chambre.'},
 {s:'הִיא ___ שִׁיר יְלָדִים.',a:'שָׁרָה',o:['שָׁר','שָׁרִים','שָׁרוֹת'],fr:'Elle chante une chanson pour enfants.'},
 {s:'אֲנִי ___ מוּקְדָּם. (גָּבֶר)',a:'מִתְעוֹרֵר',o:['מִתְעוֹרֶרֶת','מִתְעוֹרְרִים','מִתְעוֹרְרוֹת'],fr:'Je me réveille tôt.'}]},
{id:'l31',n:31,title:'Premier, deuxième, troisième',sub:'les nombres ordinaux · le dernier',
 rule:`<p>Les <b>ordinaux</b> (premier, deuxième…) sont de vrais <b>adjectifs</b> : ils se placent <b>après</b> le nom et s’accordent avec lui en genre et en nombre. C’est ce qui sert à former les jours de la semaine : <span class="he">יוֹם רִאשׁוֹן</span> = « jour premier » = dimanche.</p>
 <p>1er <span class="he m">רִאשׁוֹן</span> / <span class="he f">רִאשׁוֹנָה</span> · 2e <span class="he m">שֵׁנִי</span> / <span class="he f">שְׁנִיָּה</span> · 3e <span class="he m">שְׁלִישִׁי</span> / <span class="he f">שְׁלִישִׁית</span> · 4e <span class="he m">רְבִיעִי</span> / <span class="he f">רְבִיעִית</span> · 5e <span class="he m">חֲמִישִׁי</span> / <span class="he f">חֲמִישִׁית</span></p>
 <p>6e <span class="he m">שִׁשִּׁי</span> / <span class="he f">שִׁשִּׁית</span> · 7e <span class="he m">שְׁבִיעִי</span> / <span class="he f">שְׁבִיעִית</span> · 8e <span class="he m">שְׁמִינִי</span> / <span class="he f">שְׁמִינִית</span> · 9e <span class="he m">תְּשִׁיעִי</span> / <span class="he f">תְּשִׁיעִית</span> · 10e <span class="he m">עֲשִׂירִי</span> / <span class="he f">עֲשִׂירִית</span></p>
 <p>Au-delà de 10, on reprend le nombre avec l’article : <span class="he">הָאַחַד עָשָׂר</span> (masc.) / <span class="he">הָאַחַת עֶשְׂרֵה</span> (fém.) = le 11e.</p>
 <p>Le contraire de « premier » : <span class="he m">הָאַחֲרוֹן</span> / <span class="he f">הָאַחֲרוֹנָה</span> (le/la dernier·ère).</p>`,
 dialogue:[
 ['','זֹאת הַפַּעַם הָרִאשׁוֹנָה שֶׁאֲנִי טָס.','zot ha-paam ha-rishona sheani tas.','C’est la première fois que je prends l’avion.'],
 ['','אַפְּרִיל זֶה הַחֹדֶשׁ הָרְבִיעִי בַּשָּׁנָה.','april zé ha-hodesh ha-revii ba-shana.','Avril est le quatrième mois de l’année.'],
 ['','יוֹם רִאשׁוֹן זֶה יוֹם הָעֲבוֹדָה הָרִאשׁוֹן בַּשָּׁבוּעַ.','yom rishon zé yom ha-avoda ha-rishon ba-shavoua.','Dimanche est le premier jour de travail de la semaine.']],
 words:[['רִאשׁוֹן','rishon','premier'],['רִאשׁוֹנָה','rishona','première'],['שֵׁנִי','shéni','deuxième (masc.)'],['שְׁנִיָּה','shniya','deuxième (fém.)'],['שְׁלִישִׁי','shlishi','troisième (masc.)'],['שְׁלִישִׁית','shlishit','troisième (fém.)'],['רְבִיעִי','revii','quatrième (masc.)'],['רְבִיעִית','revi\'it','quatrième (fém.)'],['חֲמִישִׁי','hamishi','cinquième (masc.)'],['חֲמִישִׁית','hamishit','cinquième (fém.)'],['שִׁשִּׁי','shishi','sixième (masc.)'],['שְׁבִיעִי','shvii','septième (masc.)'],['שְׁמִינִי','shmini','huitième (masc.)'],['תְּשִׁיעִי','tshii','neuvième (masc.)'],['עֲשִׂירִי','asiri','dixième (masc.)'],['הָאַחֲרוֹן','ha-aharon','le dernier'],['הָאַחֲרוֹנָה','ha-aharona','la dernière'],['יָד שְׁנִיָּה','yad shniya','d’occasion (seconde main)'],['הָעוֹלָם הַשְּׁלִישִׁי','ha-olam ha-shlishi','le tiers-monde'],['שָׁבוּעַ','shavoua','semaine']],
 verbs:[],
 phrases:[['זֹאת הַפַּעַם הָרִאשׁוֹנָה.','zot ha-paam ha-rishona.','C’est la première fois.'],['זֹאת הַפַּעַם הָאַחֲרוֹנָה!','zot ha-paam ha-aharona !','C’est la dernière fois !'],['הַיּוֹם יוֹם שְׁלִישִׁי.','ha-yom yom shlishi.','Aujourd’hui c’est mardi.'],['זֶה הַחֹדֶשׁ הָרְבִיעִי בַּשָּׁנָה.','zé ha-hodesh ha-revii ba-shana.','C’est le quatrième mois de l’année.'],['יֵשׁ לִי מְכוֹנִית יָד שְׁנִיָּה.','yesh li mekhonit yad shniya.','J’ai une voiture d’occasion.'],['אַחֲרוֹן אַחֲרוֹן חָבִיב.','aharon aharon haviv.','Le dernier mais non le moindre.']],
 fills:[
 {s:'אַפְּרִיל זֶה הַחֹדֶשׁ ___ בַּשָּׁנָה. (4e)',a:'הָרְבִיעִי',o:['הָרְבִיעִית','אַרְבַּע','אַרְבָּעָה'],fr:'Avril est le 4e mois de l’année. (חֹדֶשׁ masc.)'},
 {s:'זֹאת הַמְּכוֹנִית ___. (2e)',a:'הַשְּׁנִיָּה',o:['הַשֵּׁנִי','שְׁתַּיִם','שְׁנֵי'],fr:'C’est la deuxième voiture. (fém.)'},
 {s:'זֹאת הַפַּעַם ___. (1ère)',a:'הָרִאשׁוֹנָה',o:['הָרִאשׁוֹן','אַחַת','אֶחָד'],fr:'C’est la première fois.'},
 {s:'זֶה הַפְּרִי ___ שֶׁחַנָּה אוֹכֶלֶת. (3e)',a:'הַשְּׁלִישִׁי',o:['הַשְּׁלִישִׁית','שָׁלוֹשׁ','שְׁלוֹשָׁה'],fr:'C’est le troisième fruit que Hanna mange.'},
 {s:'זֹאת הַפַּעַם ___!',a:'הָאַחֲרוֹנָה',o:['הָאַחֲרוֹן','הָרִאשׁוֹנָה','חָבִיב'],fr:'C’est la dernière fois !'}]},
{id:'l32',n:32,title:'Bonnes vacances !',sub:'le duel (שְׁנָתַיִם…) · commencer, terminer, photographier',
 rule:`<p><b>Le duel</b> : pour la <b>paire</b>, l’hébreu a une terminaison spéciale <span class="he">־ַיִם</span> (<i>-ayim</i>). « Deux fois » n’est pas un nombre + pluriel, c’est un seul mot.</p>
 <p><span class="he">פַּעַם</span> → <span class="he">פַּעֲמַיִם</span> (2 fois) · <span class="he">יוֹם</span> → <span class="he">יוֹמַיִם</span> (2 jours) · <span class="he">שָׁבוּעַ</span> → <span class="he">שְׁבוּעַיִם</span> (2 semaines) · <span class="he">חֹדֶשׁ</span> → <span class="he">חָדְשַׁיִם</span> (2 mois) · <span class="he">שָׁנָה</span> → <span class="he">שְׁנָתַיִם</span> (2 ans) · <span class="he">שָׁעָה</span> → <span class="he">שְׁעָתַיִם</span> (2 heures)</p>
 <p>À partir de 3, on revient au pluriel normal : <span class="he">שָׁלוֹשׁ פְּעָמִים</span> (3 fois), <span class="he">שְׁלוֹשָׁה יָמִים</span> (3 jours).</p>
 <p>Nouveaux verbes : <span class="he">לְהַתְחִיל</span> (commencer), <span class="he">לְסַיֵּם</span> (terminer), <span class="he">לְצַלֵּם</span> (photographier), <span class="he">לְהִצְטַלֵּם</span> (se faire photographier).</p>`,
 dialogue:[
 ['','בְּיוֹם רִאשׁוֹן יָנִיב מַתְחִיל אֶת הַשָּׁבוּעַ. הוּא קָם בַּבֹּקֶר, אוֹכֵל אֲרוּחַת בֹּקֶר וְעוֹבֵד בְּתֵל אָבִיב.','be-yom rishon Yaniv matkhil et ha-shavoua. hou kam ba-bóker, okhel aroukhat bóker ve-oved be-Tel Aviv.','Dimanche, Yaniv commence sa semaine. Il se lève le matin, prend son petit-déjeuner et travaille à Tel Aviv.'],
 ['','הוּא עוֹבֵד בַּקּוֹמָה הַתְּשִׁיעִית בְּבִנְיָן חָדָשׁ בְּמֶרְכַּז הָעִיר. כָּל יוֹם הוּא מְסַיֵּם לַעֲבוֹד בְּשָׁעָה שֶׁבַע בָּעֶרֶב, אֲבָל בְּיוֹם שִׁשִּׁי הוּא מְסַיֵּם מוּקְדָּם יוֹתֵר.','hou oved ba-kouma ha-tshiit be-binyan hadash be-merkaz ha-ir. kol yom hou mesayem laavod be-shaa sheva ba-érev, aval be-yom shishi hou mesayem mouktam yoter.','Il travaille au neuvième étage d’un nouvel immeuble au centre-ville. Chaque jour il finit à sept heures du soir, mais le vendredi il finit plus tôt.'],
 ['','לְיָנִיב יֵשׁ חוּפְשָׁה בְּאוֹגוּסְט וְהוּא רוֹצֶה לְבַקֵּר שׁוּב בְּרוֹמָא. הוּא מַזְמִין חֶדֶר בְּבֵית מָלוֹן, בַּקּוֹמָה הָעֲשִׂירִית. מֵהַמָּלוֹן הוּא יָכוֹל לִרְאוֹת אֶת הָעִיר וְלָצֵאת לְצַלֵּם אֲתָרִים מְעַנְיְינִים.','le-Yaniv yesh houfsha be-august ve-hou rotsé levaker shouv be-Roma. hou mazmin héder be-vet malon, ba-kouma ha-asirit. me-ha-malon hou yakhol lirot et ha-ir ve-latset letsalém atarim meanyenim.','Yaniv a des vacances en août et veut visiter de nouveau Rome. Il réserve une chambre dans un hôtel, au dixième étage. De l’hôtel il peut voir la ville et sortir photographier des sites intéressants.']],
 words:[['שָׁבוּעַ','shavoua','semaine'],['שְׁבוּעוֹת','shavouot','semaines'],['קוֹמָה','koma','étage'],['קוֹמוֹת','komot','étages'],['בִּנְיָן','binyan','bâtiment'],['בִּנְיָנִים','binyanim','bâtiments'],['רוֹמָא','Roma','Rome'],['בִּיקּוּר','bikour','visite'],['מָלוֹן','malon','hôtel'],['בֵּית מָלוֹן','bét malon','hôtel'],['גָּבוֹהַּ','gavoha','haut (masc.)'],['גְּבוֹהָה','gvoha','haute (fém.)'],['אֲתָר','atar','site'],['אֲתָרִים','atarim','sites'],['מְעַנְיֵין','meanyen','intéressant'],['מְעַנְיֶנֶת','meanyénet','intéressante'],['שָׁעָה','shaa','heure'],['שָׁעוֹת','shaot','heures'],['יוֹתֵר','yoter','plus'],['חוּפְשָׁה','houfsha','vacances'],['שׁוּב','shouv','de nouveau'],['פַּעֲמַיִם','paamayim','deux fois'],['יוֹמַיִם','yomayim','deux jours'],['שְׁבוּעַיִם','shvouayim','deux semaines'],['חָדְשַׁיִם','hodashayim','deux mois'],['שְׁנָתַיִם','shnatayim','deux ans'],['שְׁעָתַיִם','shaatayim','deux heures']],
 verbs:[
 {inf:'לְהַתְחִיל',itr:'lehatkhil',fr:'commencer',f:[['מַתְחִיל','matkhil'],['מַתְחִילָה','matkhila'],['מַתְחִילִים','matkhilim'],['מַתְחִילוֹת','matkhilot']]},
 {inf:'לְסַיֵּם',itr:'lesayem',fr:'terminer',f:[['מְסַיֵּם','mesayem'],['מְסַיֶּמֶת','mesayémet'],['מְסַיְּמִים','mesaymim'],['מְסַיְּמוֹת','mesaymot']]},
 {inf:'לְצַלֵּם',itr:'letsalém',fr:'photographier',f:[['מְצַלֵּם','metsalém'],['מְצַלֶּמֶת','metsalémet'],['מְצַלְּמִים','metsalmim'],['מְצַלְּמוֹת','metsalmot']]},
 {inf:'לְהִצְטַלֵּם',itr:'lehitstalém',fr:'se faire photographier',f:[['מִצְטַלֵּם','mitstalém'],['מִצְטַלֶּמֶת','mitstalémet'],['מִצְטַלְּמִים','mitstalmim'],['מִצְטַלְּמוֹת','mitstalmot']]}],
 phrases:[['חוּפְשָׁה נְעִימָה!','houfsha neima !','Bonnes vacances !'],['אֲנִי לוֹמֵד עִבְרִית פַּעֲמַיִם בַּשָּׁבוּעַ.','ani lomed ivrit paamayim ba-shavoua.','J’apprends l’hébreu deux fois par semaine.'],['אֲנִי בְּחוּפְשָׁה שְׁבוּעַיִם.','ani be-houfsha shvouayim.','Je suis en vacances deux semaines.'],['הַבַּת שֶׁלִּי בַּת שְׁנָתַיִם.','ha-bat sheli bat shnatayim.','Ma fille a deux ans.'],['אֲנִי רוֹצֶה לְצַלֵּם אֶת הָעִיר.','ani rotsé letsalém et ha-ir.','Je veux photographier la ville.'],['אֲנִי מַזְמִין חֶדֶר בְּבֵית מָלוֹן.','ani mazmin héder be-vét malon.','Je réserve une chambre d’hôtel.'],['הַחֶדֶר בַּקּוֹמָה הָעֲשִׂירִית.','ha-héder ba-koma ha-asirit.','La chambre est au dixième étage.']],
 fills:[
 {s:'הֵם ___ לַעֲבוֹד בְּתֵשַׁע בַּבֹּקֶר.',a:'מַתְחִילִים',o:['מַתְחִיל','מַתְחִילָה','מַתְחִילוֹת'],fr:'Ils commencent à travailler à neuf heures du matin.'},
 {s:'הוּא קוֹרֵא ___ בְּיוֹם. (2 heures)',a:'שְׁעָתַיִם',o:['שָׁעָה','שָׁעוֹת','שְׁנֵי'],fr:'Il lit deux heures par jour.'},
 {s:'הִיא ___ לַעֲבוֹד מוּקְדָּם בְּיוֹם שִׁשִּׁי.',a:'מְסַיֶּמֶת',o:['מְסַיֵּם','מְסַיְּמִים','מְסַיְּמוֹת'],fr:'Elle finit de travailler tôt le vendredi.'},
 {s:'הֵן ___ חֶדֶר בְּבֵית מָלוֹן.',a:'מַזְמִינוֹת',o:['מַזְמִין','מַזְמִינָה','מַזְמִינִים'],fr:'Elles réservent une chambre d’hôtel.'},
 {s:'הַבֵּן שֶׁלִּי בֶּן ___. (2 ans)',a:'שְׁנָתַיִם',o:['שָׁנָה','שָׁנִים','שְׁתַּיִם'],fr:'Mon fils a deux ans.'},
 {s:'אֲנַחְנוּ לוֹמְדִים עִבְרִית ___ בַּשָּׁבוּעַ. (2 fois)',a:'פַּעֲמַיִם',o:['פַּעַם','פְּעָמִים','שְׁתַּיִם'],fr:'Nous apprenons l’hébreu deux fois par semaine.'}]},
{id:'l33',n:33,title:'Tu dois m’aider !',sub:'les vêtements · dire · quelqu’un / quelque chose · c’est possible',
 rule:`<p><b>« Dire »</b> : deux verbes. <span class="he">לוֹמַר</span> s’utilise <b>au présent</b> (<span class="he">אוֹמֵר, אוֹמֶרֶת…</span>), <span class="he">לְהַגִּיד</span> <b>seulement à l’infinitif</b>.<br><span class="he">אֲנִי אוֹמֵר לְחַנָּה שֶׁהִיא יָפָה</span> · <span class="he">אֲנִי רוֹצֶה לְהַגִּיד לָךְ מַשֶּׁהוּ</span></p>
 <p><b>Quelque chose / quelqu’un</b> : <span class="he">מַשֶּׁהוּ</span> (quelque chose) · <span class="he m">מִישֶׁהוּ</span> (quelqu’un) · <span class="he f">מִישֶׁהִי</span> (quelqu’une).</p>
 <p><b>Possible / impossible</b> : <span class="he">אֶפְשָׁר</span> et <span class="he">אִי אֶפְשָׁר</span> sont <b>invariables</b>, suivis d’un infinitif. En question, c’est une formule de politesse.<br><span class="he">אֶפְשָׁר לָשֶׁבֶת פֹּה?</span> = on peut s’asseoir ici ? · <span class="he">אִי אֶפְשָׁר</span> = ce n’est pas possible.</p>
 <p><b>Comme ça</b> : <span class="he">כָּזֶה</span> (masc.), <span class="he">כָּזֹאת</span> (fém.), <span class="he">כָּאֵלֶּה</span> (pl.).</p>`,
 dialogue:[
 ['לֵאָה','דּוֹרִית, אֲנִי רוֹצָה לוֹמַר לָךְ מַשֶּׁהוּ: אַתְּ לוֹבֶשֶׁת שִׂמְלָה מְאוֹד יָפָה. גַּם אֲנִי רוֹצָה כָּזֹאת! אֲנִי רוֹצָה לִקְנוֹת בְּגָדִים חֲדָשִׁים, אַתְּ צְרִיכָה לַעֲזוֹר לִי.','Dorit, ani rotsa lomar lakh mashehou : at lovéshet simla meod yafa. gam ani rotsa kazot ! ani rotsa liknot bgadim hadashim, at tsrikha laazor li.','Dorit, je veux te dire quelque chose : tu portes une très belle robe. Moi aussi j’en veux une comme ça ! Je veux acheter de nouveaux vêtements, tu dois m’aider.'],
 ['דּוֹרִית','בְּשִׂמְחָה לֵאָה, אֲנִי יְכוֹלָה לְהַגִּיד לָךְ שֶׁאֶת כָּל הַבְּגָדִים שֶׁלִּי אֲנִי קוֹנָה בַּקַּנְיוֹן. יֵשׁ שָׁם שִׂמְלוֹת, חֻלְצוֹת, מִכְנָסַיִם, חֲצָאִיּוֹת וּנְעָלַיִם בְּכָל הַצְּבָעִים.','be-simha Léa, ani yekhola lehaguid lakh she-et kol ha-bgadim sheli ani kona ba-kanyon. yesh sham simlot, houltsot, mikhnasayim, hatsaiyot ou-neʼalayim be-khol ha-tsvaʼim.','Avec joie Léa, je peux te dire que j’achète tous mes vêtements au centre commercial. Il y a là-bas des robes, des chemises, des pantalons, des jupes et des chaussures dans toutes les couleurs.'],
 ['לֵאָה','אַתְּ יְכוֹלָה לִקְנוֹת גַּם בָּאִינְטֶרְנֶט?','at yekhola liknot gam ba-internet ?','Tu peux aussi acheter sur Internet ?'],
 ['דּוֹרִית','כֵּן, יֵשׁ שָׁם אֲתָרִים טוֹבִים. הֵם שׁוֹלְחִים אֶת הַבְּגָדִים הַבַּיְתָה. תָּמִיד אֶפְשָׁר לִבְדֹּק אֶת הַמִּידָה.','kén, yesh sham atarim tovim. hem sholhim et ha-bgadim ha-bayta. tamid efshar livdok et ha-mida.','Oui, il y a de bons sites. Ils envoient les vêtements à la maison. On peut toujours vérifier la taille.'],
 ['לֵאָה','תּוֹדָה דּוֹרִית, אַתְּ חֲבֵרָה מַמָּשׁ טוֹבָה! בְּתֵיאָבוֹן!','toda Dorit, at havéra mamash tova ! be-teavon !','Merci Dorit, tu es vraiment une bonne amie ! Bon appétit !']],
 words:[['שִׂמְלָה','simla','robe'],['שִׂמְלוֹת','simlot','robes'],['חֲצָאִית','hatsaʼit','jupe'],['חֲצָאִיּוֹת','hatsaʼiyot','jupes'],['חֻלְצָה','houltsa','chemise, haut'],['חֻלְצוֹת','houltsot','chemises'],['מִכְנָסַיִם','mikhnasayim','pantalon'],['נַעַל','naʼal','chaussure'],['נַעֲלַיִם','naʼalayim','chaussures'],['בֶּגֶד','béged','vêtement'],['בְּגָדִים','bgadim','vêtements'],['צֶבַע','tsévaʼ','couleur'],['צְבָעִים','tsvaʼim','couleurs'],['קַנְיוֹן','kanyone','centre commercial'],['מִידָּה','mida','taille'],['אִינְטֶרְנֶט','internet','Internet'],['תָּמִיד','tamid','toujours'],['יָד','yad','main'],['יָדַיִם','yadayim','mains'],['שֵׁירוּתִים','shéroutim','toilettes'],['שֵׁירוּת','shérout','service'],['מִיָּד','miyad','tout de suite'],['כָּל אֶחָד','kol ehad','chacun'],['עוֹף','of','poulet'],['אֹרֶז','orez','riz'],['בְּתֵיאָבוֹן','be-teavon','bon appétit'],['חַיִּים','hayim','vie'],['מַמָּשׁ','mamash','vraiment'],['כָּזֶה','kazé','comme celui-ci'],['כָּזֹאת','kazot','comme celle-ci'],['בְּשִׂמְחָה','be-simha','avec joie'],['עַל','al','sur'],['שָׁם','sham','là-bas'],['מַשֶּׁהוּ','mashehou','quelque chose'],['מִישֶׁהוּ','mishehou','quelqu’un'],['אֶפְשָׁר','efshar','il est possible'],['אִי אֶפְשָׁר','i efshar','il n’est pas possible']],
 verbs:[
 {inf:'לוֹמַר',itr:'lomar',fr:'dire',f:[['אוֹמֵר','omér'],['אוֹמֶרֶת','omérét'],['אוֹמְרִים','omrim'],['אוֹמְרוֹת','omrot']]},
 {inf:'לִלְבֹּשׁ',itr:'lilbosh',fr:'porter (un vêtement)',f:[['לוֹבֵשׁ','lovésh'],['לוֹבֶשֶׁת','lovéshet'],['לוֹבְשִׁים','lovshim'],['לוֹבְשׁוֹת','lovshot']]},
 {inf:'לַעֲזוֹר',itr:'laazor',fr:'aider (à quelqu’un : לְ)',f:[['עוֹזֵר','ozér'],['עוֹזֶרֶת','ozéret'],['עוֹזְרִים','ozrim'],['עוֹזְרוֹת','ozrot']]},
 {inf:'לִשְׁלֹחַ',itr:'lishloah',fr:'envoyer',f:[['שׁוֹלֵחַ','sholéah'],['שׁוֹלַחַת','sholahat'],['שׁוֹלְחִים','sholhim'],['שׁוֹלְחוֹת','sholhot']]},
 {inf:'לִרְחוֹץ',itr:'lirhots',fr:'laver',f:[['רוֹחֵץ','rohéts'],['רוֹחֶצֶת','rohétset'],['רוֹחֲצִים','rohatsim'],['רוֹחֲצוֹת','rohatsot']]},
 {inf:'לָדַעַת',itr:'ladaat',fr:'savoir',f:[['יוֹדֵעַ','yodéa'],['יוֹדַעַת','yodaat'],['יוֹדְעִים','yodim'],['יוֹדְעוֹת','yodot']]}],
 phrases:[['יֵשׁ לְךָ מַשֶּׁהוּ לְהַגִּיד?','yesh lekha mashehou lehaguid ?','Tu as quelque chose à dire ?'],['אֲנִי רוֹצָה שִׂמְלָה כָּזֹאת.','ani rotsa simla kazot.','Je veux une robe comme celle-ci.'],['מָה הַמִּידָה שֶׁלְּךָ?','ma ha-mida shelkha ?','Quelle est ta taille ?'],['אֲנִי קוֹנֶה בְּגָדִים בַּקַּנְיוֹן.','ani koné bgadim ba-kanyon.','J’achète des vêtements au centre commercial.'],['אֶפְשָׁר לָשֶׁבֶת פֹּה?','efshar lashévet po ?','On peut s’asseoir ici ?'],['לֹא, אִי אֶפְשָׁר.','lo, i efshar.','Non, ce n’est pas possible.'],['אֵיפֹה הַשֵּׁירוּתִים?','eifo ha-shéroutim ?','Où sont les toilettes ?'],['אֲנִי יוֹדֵעַ.','ani yodéa.','Je sais. (homme)'],['אֲנִי לֹא יוֹדַעַת.','ani lo yodaat.','Je ne sais pas. (femme)'],['בְּתֵיאָבוֹן!','be-teavon !','Bon appétit !']],
 fills:[
 {s:'הִיא ___ שִׂמְלָה יָפָה.',a:'לוֹבֶשֶׁת',o:['לוֹבֵשׁ','לוֹבְשִׁים','לוֹבְשׁוֹת'],fr:'Elle porte une belle robe.'},
 {s:'הֵם ___ אֶת הַבְּגָדִים הַבַּיְתָה.',a:'שׁוֹלְחִים',o:['שׁוֹלֵחַ','שׁוֹלַחַת','שׁוֹלְחוֹת'],fr:'Ils envoient les vêtements à la maison.'},
 {s:'אֲנִי רוֹצֶה ___ לָךְ מַשֶּׁהוּ. (infinitif)',a:'לְהַגִּיד',o:['אוֹמֵר','אוֹמֶרֶת','אוֹמְרִים'],fr:'Je veux te dire quelque chose. (לְהַגִּיד = infinitif)'},
 {s:'אֲנִי ___ לְחַנָּה שֶׁהִיא יָפָה. (au présent)',a:'אוֹמֵר',o:['לְהַגִּיד','אוֹמֶרֶת','אוֹמְרוֹת'],fr:'Je dis à Hanna qu’elle est belle.'},
 {s:'___ לָשֶׁבֶת פֹּה?',a:'אֶפְשָׁר',o:['אִי','אֶפְשָׁרוּת','מַשֶּׁהוּ'],fr:'On peut s’asseoir ici ?'},
 {s:'אֲנַחְנוּ ___ אֶת הָעִבְרִית. (hommes)',a:'יוֹדְעִים',o:['יוֹדֵעַ','יוֹדַעַת','יוֹדְעוֹת'],fr:'Nous connaissons l’hébreu.'},
 {s:'הַיְלָדוֹת ___ יָדַיִם.',a:'רוֹחֲצוֹת',o:['רוֹחֵץ','רוֹחֶצֶת','רוֹחֲצִים'],fr:'Les filles se lavent les mains.'}]},
{id:'l35',n:35,title:'Que choisir ?',sub:'les couleurs · choisir, préférer, apporter, prendre',
 rule:`<p><b>Les couleurs</b> sont des adjectifs : elles se placent après le nom et s’accordent. Certaines suivent le modèle habituel (<span class="he m">כָּחוֹל</span> / <span class="he f">כְּחוּלָה</span>), d’autres ont des formes propres.</p>
 <p>• bleu <span class="he">כָּחוֹל</span> · noir <span class="he">שָׁחוֹר</span> · blanc <span class="he">לָבָן</span> · rouge <span class="he">אָדוֹם</span><br>• rose <span class="he">וָרוֹד</span> · jaune <span class="he">צָהוֹב</span> · vert <span class="he">יָרוֹק</span> · violet <span class="he">סָגוֹל</span> · orange <span class="he">כָּתוֹם</span></p>
 <p><b>Seul</b> : <span class="he">לְבַד</span> est <b>invariable</b> : <span class="he">אֲנִי לֹא רוֹצָה לָלֶכֶת לְבַד</span>. <b>Ensemble</b> : <span class="he">בְּיַחַד</span>.</p>
 <p><b>« Avoir envie / attendre »</b> : <span class="he">לְחַכּוֹת לְ</span> (attendre quelqu’un). <span class="he">נוֹרָא</span> = grave, terrible ; <span class="he">לֹא נוֹרָא</span> = ce n’est pas grave.</p>`,
 dialogue:[
 ['אִילָנָה','שִׁירָה, אֲנִי רוֹצָה לָלֶכֶת הַיּוֹם לַחֲנוּת הַבְּגָדִים. לַבֵּן שֶׁלִּי יֵשׁ יוֹם הוּלֶדֶת וַאֲנִי רוֹצָה לִקְנוֹת בְּגָדִים חֲדָשִׁים. אֲנִי לֹא רוֹצָה לָלֶכֶת לְבַד.','Shira, ani rotsa lalékhet ha-yom la-hanout ha-bgadim. la-ben sheli yesh yom houlédet va-ani rotsa liknot bgadim hadashim. ani lo rotsa lalékhet levad.','Shira, je veux aller aujourd’hui à la boutique de vêtements. Mon fils a son anniversaire et je veux lui acheter de nouveaux vêtements. Je ne veux pas y aller seule.'],
 ['שִׁירָה','אַתְּ לֹא הוֹלֶכֶת לְבַד. אֲנַחְנוּ יְכוֹלוֹת לָלֶכֶת בְּיַחַד. אַתְּ יְכוֹלָה לְחַכּוֹת לִי? אֲנִי לֹא יְכוֹלָה עַכְשָׁיו.','at lo holékhet levad. anahnou yekholot lalékhet be-yahad. at yekhola lehakot li ? ani lo yekhola akhshav.','Tu n’y vas pas seule. Nous pouvons y aller ensemble. Tu peux m’attendre ? Je ne peux pas maintenant.'],
 ['אִילָנָה','לֹא נוֹרָא, בְּוַדַּאי שֶׁאֲנִי יְכוֹלָה לְחַכּוֹת לָךְ.','lo nora, bevadai sheani yekhola lehakot lakh.','Ce n’est pas grave, bien sûr que je peux t’attendre.'],
 ['שִׁירָה','יֵשׁ פֹּה הַרְבֵּה בְּגָדִים וְהַרְבֵּה צְבָעִים. אֲנִי לֹא יוֹדַעַת מָה לִבְחוֹר.','yesh po harbé bgadim ve-harbé tsvaʼim. ani lo yodaat ma livhor.','Il y a ici beaucoup de vêtements et de couleurs. Je ne sais pas quoi choisir.'],
 ['אִילָנָה','יֵשׁ פֹּה שִׂמְלוֹת כָּל כָּךְ יָפוֹת בְּצֶבַע כָּחוֹל, שָׁחוֹר, כָּתוֹם, וָרוֹד, צָהוֹב, יָרוֹק וְסָגוֹל. אֲנִי מַעֲדִיפָה אֶת הַשִּׂמְלָה הַשְּׁחוֹרָה הַזֹּאת, הִיא יָפָה לַפָּנִים שֶׁלָּךְ.','yesh po simlot kol kakh yafot be-tsévaʼ kahol, shahor, katom, varod, tsahov, yarok ve-sagol. ani maadifa et ha-simla ha-shehora ha-zot, hi yafa la-panim shelakh.','Il y a ici des robes si belles en bleu, noir, orange, rose, jaune, vert et violet. Je préfère cette robe noire, elle va bien à ton visage.'],
 ['שִׁירָה','מְצוּיָּן! הִיא יָפָה, אֲנִי לוֹקַחַת אוֹתָהּ. אֲנִי הוֹלֶכֶת לַקּוּפָּה. הַמּוֹכֶרֶת מְבִיאָה אֶת הַשִּׂמְלָה בַּמִּידָה שֶׁלִּי. אֲנִי מְרוּצָה!','mitsouyan ! hi yafa, ani lokahat otah. ani holékhet la-koupa. ha-mokhéret mevia et ha-simla ba-mida sheli. ani merouTsa !','Excellent ! Elle est belle, je la prends. Je vais à la caisse. La vendeuse apporte la robe dans ma taille. Je suis contente !']],
 words:[['כָּחוֹל','kahol','bleu'],['שָׁחוֹר','shahor','noir'],['לָבָן','lavan','blanc'],['אָדוֹם','adom','rouge'],['וָרוֹד','varod','rose'],['צָהוֹב','tsahov','jaune'],['יָרוֹק','yarok','vert'],['סָגוֹל','sagol','violet'],['כָּתוֹם','katom','orange'],['צֶבַע','tsévaʼ','couleur'],['לְבַד','levad','seul (invariable)'],['בְּיַחַד','be-yahad','ensemble'],['יוֹם הוּלֶדֶת','yom houlédet','anniversaire'],['נוֹרָא','nora','grave, terrible'],['לֹא נוֹרָא','lo nora','pas grave'],['בְּוַדַּאי','bevadai','évidemment'],['כָּל כָּךְ','kol kakh','tellement'],['פָּנִים','panim','visage'],['מְצוּיָּן','metsouyan','super'],['מוֹכֵר','mokhér','vendeur'],['מוֹכֶרֶת','mokhéret','vendeuse'],['קוּפָּה','koupa','caisse'],['מְרוּצֶּה','meroutsé','satisfait'],['מְרוּצָה','meroutsa','satisfaite']],
 verbs:[
 {inf:'לְחַכּוֹת',itr:'lehakot',fr:'attendre (לְ + quelqu’un)',f:[['מְחַכֶּה','mehaké'],['מְחַכָּה','mehaka'],['מְחַכִּים','mehakim'],['מְחַכּוֹת','mehakot']]},
 {inf:'לִבְחוֹר',itr:'livhor',fr:'choisir',f:[['בּוֹחֵר','bohér'],['בּוֹחֶרֶת','bohéret'],['בּוֹחֲרִים','bohharim'],['בּוֹחֲרוֹת','bohharot']]},
 {inf:'לְהַעֲדִיף',itr:'lehaadif',fr:'préférer',f:[['מַעֲדִיף','maadif'],['מַעֲדִיפָה','maadifa'],['מַעֲדִיפִים','maadifim'],['מַעֲדִיפוֹת','maadifot']]},
 {inf:'לְהָבִיא',itr:'lehavi',fr:'apporter',f:[['מֵבִיא','mévi'],['מְבִיאָה','mevia'],['מְבִיאִים','mevi-im'],['מְבִיאוֹת','mevi-ot']]},
 {inf:'לָקַחַת',itr:'lakahat',fr:'prendre',f:[['לוֹקֵחַ','lokéah'],['לוֹקַחַת','lokahat'],['לוֹקְחִים','lok-h\'im'],['לוֹקְחוֹת','lok-h\'ot']]}],
 phrases:[['מָה לִבְחוֹר?','ma livhor ?','Que choisir ?'],['אֲנִי מַעֲדִיף אֶת הַכָּחוֹל.','ani maadif et ha-kahol.','Je préfère le bleu.'],['אֲנִי לוֹקֵחַ אֶת זֶה.','ani lokéah et zé.','Je prends celui-ci.'],['הַשִּׂמְלָה הַשְּׁחוֹרָה יָפָה.','ha-simla ha-shehora yafa.','La robe noire est belle.'],['לֹא נוֹרָא!','lo nora !','Ce n’est pas grave !'],['אֲנִי מְרוּצֶּה.','ani meroutsé.','Je suis satisfait.'],['אֲנִי לֹא רוֹצֶה לָלֶכֶת לְבַד.','ani lo rotsé lalékhet levad.','Je ne veux pas y aller seul.'],['אֲנִי מְחַכֶּה לְךָ.','ani mehaké lekha.','Je t’attends.'],['אֵיפֹה הַקּוּפָּה?','eifo ha-koupa ?','Où est la caisse ?']],
 fills:[
 {s:'הִיא ___ אֶת הַשִּׂמְלָה הַשְּׁחוֹרָה.',a:'לוֹקַחַת',o:['לוֹקֵחַ','לוֹקְחִים','לוֹקְחוֹת'],fr:'Elle prend la robe noire.'},
 {s:'אֲנִי ___ לָךְ. (attendre, homme)',a:'מְחַכֶּה',o:['מְחַכָּה','מְחַכִּים','מְחַכּוֹת'],fr:'Je t’attends.'},
 {s:'הֵם ___ אֶת הַצֶּבַע הַכָּחוֹל.',a:'מַעֲדִיפִים',o:['מַעֲדִיף','מַעֲדִיפָה','מַעֲדִיפוֹת'],fr:'Ils préfèrent la couleur bleue.'},
 {s:'הַמּוֹכֶרֶת ___ אֶת הַשִּׂמְלָה.',a:'מְבִיאָה',o:['מֵבִיא','מְבִיאִים','מְבִיאוֹת'],fr:'La vendeuse apporte la robe.'},
 {s:'הַשִּׂמְלָה הַ___ יָפָה. (noir, fém.)',a:'שְּׁחוֹרָה',o:['שָּׁחוֹר','שְּׁחוֹרִים','שְּׁחוֹרוֹת'],fr:'La robe noire est belle.'},
 {s:'אֲנִי לֹא רוֹצֶה לָלֶכֶת ___.',a:'לְבַד',o:['בְּיַחַד','כָּל כָּךְ','נוֹרָא'],fr:'Je ne veux pas y aller seul.'}]},
{id:'l36',n:36,title:'Quand אֶת se décline…',sub:'אוֹתִי, אוֹתְךָ, אוֹתוֹ… (le, la, les)',
 rule:`<p>Tu connais déjà la déclinaison de <span class="he">לְ</span> (<span class="he">לִי, לְךָ…</span>) et de <span class="he">שֶׁל</span> (<span class="he">שֶׁלִּי, שֶׁלְּךָ…</span>). <span class="he">אֶת</span> se décline aussi : il remplace un COD défini par <b>le, la, les, l’, me, te…</b></p>
 <p><span class="he">אֲנִי אוֹכֵל אֶת הַתַּפּוּחַ</span> → <span class="he">אֲנִי אוֹכֵל אוֹתוֹ</span> = je le mange.</p>
 <p><span class="he">אוֹתִי</span> me · <span class="he m">אוֹתְךָ</span> te (masc.) · <span class="he f">אוֹתָךְ</span> te (fém.) · <span class="he m">אוֹתוֹ</span> le · <span class="he f">אוֹתָהּ</span> la · <span class="he">אוֹתָנוּ</span> nous · <span class="he m">אֶתְכֶם</span> vous (masc.) · <span class="he f">אֶתְכֶן</span> vous (fém.) · <span class="he m">אוֹתָם</span> les (masc.) · <span class="he f">אוֹתָן</span> les (fém.)</p>
 <p>⚠️ Au pluriel « vous » : <b>אֶתְכֶם / אֶתְכֶן</b> (pas אוֹ…). Le pronom prend le genre du nom remplacé.</p>`,
 dialogue:[
 ['','הַמּוֹרֶה אוֹמֵר שָׁלוֹם לַתַּלְמִידִים. הוּא מְלַמֵּד אוֹתָם דְּבָרִים חֲדָשִׁים.','ha-moré omér shalom la-talmidim. hou melamed otam dvarim hadashim.','Le professeur dit bonjour aux élèves. Il leur apprend de nouvelles choses.'],
 ['','אֶפְשָׁר לָקַחַת אֶת הַחֻלְצָה הַזֹּאת? כֵּן, אַתָּה יָכוֹל לָקַחַת אוֹתָהּ.','efshar lakahat et ha-houltsa ha-zot ? kén, ata yakhol lakahat otah.','Est-il possible de prendre cette chemise ? Oui, tu peux la prendre.'],
 ['','לֵאָה פּוֹגֶשֶׁת אֶת רוֹנִי מָחָר. הִיא פּוֹגֶשֶׁת אוֹתוֹ בְּמֶרְכַּז הָעִיר.','Léa pogéshet et Roni mahar. hi pogéshet oto be-merkaz ha-ir.','Léa rencontre Roni demain. Elle le rencontre au centre-ville.'],
 ['','הַמְּנַהֵל קוֹנֶה עוּגוֹת. הוּא מֵבִיא אוֹתָן לַמִּשְׂרָד.','ha-menahel koné ougot. hou mévi otan la-misrad.','Le directeur achète des gâteaux. Il les apporte au bureau.']],
 words:[['אוֹתִי','oti','me'],['אוֹתְךָ','otkha','te (masc.)'],['אוֹתָךְ','otakh','te (fém.)'],['אוֹתוֹ','oto','le'],['אוֹתָהּ','ota','la'],['אוֹתָנוּ','otanou','nous'],['אֶתְכֶם','etkhem','vous (masc.)'],['אֶתְכֶן','etkhen','vous (fém.)'],['אוֹתָם','otam','les (masc.)'],['אוֹתָן','otan','les (fém.)'],['חַלּוֹן','halon','fenêtre'],['דּוֹד','dod','oncle'],['מָחָר','mahar','demain']],
 verbs:[],
 phrases:[['אֲנִי אוֹהֵב אוֹתָךְ.','ani ohev otakh.','Je t’aime. (à une femme)'],['אֲנִי אוֹהֶבֶת אוֹתְךָ.','ani ohévet otkha.','Je t’aime. (femme à un homme)'],['אֲנִי רוֹאֶה אוֹתְךָ מָחָר.','ani roé otkha mahar.','Je te vois demain.'],['אֲנִי לוֹקֵחַ אוֹתוֹ.','ani lokéah oto.','Je le prends.'],['אֲנִי לוֹקֵחַ אוֹתָהּ.','ani lokéah ota.','Je la prends.'],['אַתָּה רוֹאֶה אוֹתִי?','ata roé oti ?','Tu me vois ?'],['הֵם מַזְמִינִים אוֹתָנוּ לְשַׁבָּת.','hem mazminim otanou le-Shabbat.','Ils nous invitent pour Shabbat.'],['הַמּוֹרֶה מְלַמֵּד אוֹתָם.','ha-moré melamed otam.','Le professeur leur enseigne.']],
 fills:[
 {s:'אֲנִי אוֹכֵל אֶת הַתַּפּוּחַ → אֲנִי אוֹכֵל ___.',a:'אוֹתוֹ',o:['אוֹתָהּ','אוֹתָם','אוֹתִי'],fr:'Je le mange. (תַּפּוּחַ masc.)'},
 {s:'אֲנִי רוֹאֶה אֶת הַשִּׂמְלָה → אֲנִי רוֹאֶה ___.',a:'אוֹתָהּ',o:['אוֹתוֹ','אוֹתָן','אוֹתָךְ'],fr:'Je la vois. (שִׂמְלָה fém.)'},
 {s:'הוּא מְלַמֵּד אֶת הַתַּלְמִידִים → הוּא מְלַמֵּד ___.',a:'אוֹתָם',o:['אוֹתָן','אוֹתוֹ','אֶתְכֶם'],fr:'Il leur enseigne.'},
 {s:'הִיא קוֹנָה עוּגוֹת → הִיא קוֹנָה ___.',a:'אוֹתָן',o:['אוֹתָם','אוֹתָהּ','אוֹתוֹ'],fr:'Elle les achète. (עוּגוֹת fém. pl.)'},
 {s:'אֲנִי אוֹהֵב ___. (אַתֶּם)',a:'אֶתְכֶם',o:['אוֹתָם','אוֹתָנוּ','אוֹתְכֶם'],fr:'Je vous aime.'},
 {s:'הוּא רוֹאֶה ___ בַּבֹּקֶר. (אֲנִי)',a:'אוֹתִי',o:['אוֹתוֹ','אוֹתָךְ','אוֹתָנוּ'],fr:'Il me voit le matin.'}]},
{id:'l37',n:37,title:'Ravi de te voir',sub:'מָה שְׁלוֹמְךָ ? · téléphoner · sortir · être content / désolé',
 rule:`<p><b>« Comment vas-tu ? »</b> se dit <span class="he">מָה שְׁלוֹמְךָ?</span> : le mot <span class="he">שָׁלוֹם</span> se décline selon la personne.</p>
 <p><span class="he m">מָה שְׁלוֹמְךָ?</span> (toi, masc.) · <span class="he f">מָה שְׁלוֹמֵךְ?</span> (toi, fém.) · <span class="he m">מָה שְׁלוֹמוֹ?</span> (lui) · <span class="he f">מָה שְׁלוֹמָהּ?</span> (elle) · <span class="he m">מָה שְׁלוֹמְכֶם?</span> (vous) · <span class="he m">מָה שְׁלוֹמָם?</span> (eux)</p>
 <p>Réponse courante : <span class="he">טוֹב תּוֹדָה, וּמָה שְׁלוֹמְךָ?</span> (bien merci, et toi ?)</p>
 <p><b>D’accord</b> : <span class="he">בְּסֵדֶר</span> · <b>Si</b> : <span class="he">אִם</span> · <b>Pause</b> : <span class="he">הַפְסָקָה</span> · <b>Évidemment</b> : <span class="he">בְּוַדַּאי</span>.</p>`,
 dialogue:[
 ['עִידוֹ','שָׁלוֹם אוֹרִי, מָה שְׁלוֹמְךָ?','shalom Ori, ma shlomkha ?','Salut Ori, comment vas-tu ?'],
 ['אוֹרִי','טוֹב תּוֹדָה, וּמָה שְׁלוֹמְךָ?','tov toda, ou-ma shlomkha ?','Bien merci, et toi ?'],
 ['עִידוֹ','גַּם טוֹב תּוֹדָה. אֲנִי רוֹצֶה לָדַעַת אִם אֲנִי יָכוֹל לִפְגֹּשׁ אוֹתְךָ בְּיוֹם חֲמִישִׁי בָּעֶרֶב לַאֲרוּחָה?','gam tov toda. ani rotsé ladaat im ani yakhol lifgosh otkha be-yom hamishi ba-érev la-aroukha ?','Bien aussi, merci. Je voudrais savoir si je peux te retrouver jeudi soir pour dîner ?'],
 ['אוֹרִי','אֲנִי מִצְטַעֵר עִידוֹ, אֲנִי לֹא יָכוֹל לִרְאוֹת אוֹתְךָ בְּיוֹם חֲמִישִׁי. אֲנִי רוֹאֶה אֶת מָיָה עִם אָסָף וְשָׁרוֹן.','ani mitstaér Ido, ani lo yakhol lirot otkha be-yom hamishi. ani roé et Maya im Assaf ve-Sharon.','Je suis désolé Ido, je ne peux pas te voir jeudi. Je vois Maya avec Assaf et Sharon.'],
 ['עִידוֹ','בְּסֵדֶר, אֲנִי יָכוֹל לִרְאוֹת אֶתְכֶם אַחֲרֵי הָאֲרוּחָה?','be-séder, ani yakhol lirot etkhem aharei ha-aroukha ?','D’accord, je peux vous voir après le dîner ?'],
 ['אוֹרִי','בְּוַדַּאי! אַתָּה יָכוֹל לִרְאוֹת אוֹתָנוּ. אֲנַחְנוּ יְכוֹלִים לְחַכּוֹת לְךָ וְלִשְׁתּוֹת קָפֶה בְּיַחַד.','bevadai ! ata yakhol lirot otanou. anahnou yekholim lehakot lekha ve-lishtot kafé be-yahad.','Bien sûr ! Tu peux nous voir. Nous pouvons t’attendre et boire un café ensemble.'],
 ['עִידוֹ','אֲנִי שָׂמֵחַ מְאוֹד לִרְאוֹת אֶתְכֶם.','ani saméah meod lirot etkhem.','Je suis très content de vous voir.']],
 words:[['הַפְסָקָה','hafsaka','pause'],['אִם','im','si'],['בְּסֵדֶר','be-séder','d’accord'],['מָה שְׁלוֹמְךָ?','ma shlomkha ?','comment vas-tu ? (masc.)'],['מָה שְׁלוֹמֵךְ?','ma shlomékh ?','comment vas-tu ? (fém.)'],['מָה שְׁלוֹמְכֶם?','ma shlomkhem ?','comment allez-vous ?'],['שָׂמֵחַ','saméah','content'],['שְׂמֵחָה','smeha','contente'],['מִצְטַעֵר','mitstaér','désolé'],['מִצְטַעֶרֶת','mitstaéret','désolée'],['אֲרוּחַת צָהֳרַיִם','aroukhat tsohorayim','déjeuner']],
 verbs:[
 {inf:'לָצֵאת',itr:'latsét',fr:'sortir',f:[['יוֹצֵא','yotsé'],['יוֹצֵאת','yotsét'],['יוֹצְאִים','yotsim'],['יוֹצְאוֹת','yotsot']]},
 {inf:'לְהִתְקַשֵּׁר',itr:'lehitkasher',fr:'téléphoner (לְ + quelqu’un)',f:[['מִתְקַשֵּׁר','mitkashér'],['מִתְקַשֶּׁרֶת','mitkashéret'],['מִתְקַשְּׁרִים','mitkashrim'],['מִתְקַשְּׁרוֹת','mitkashrot']]},
 {inf:'לְהִצְטַעֵר',itr:'lehitstaér',fr:'être désolé',f:[['מִצְטַעֵר','mitstaér'],['מִצְטַעֶרֶת','mitstaéret'],['מִצְטַעֲרִים','mitstaarim'],['מִצְטַעֲרוֹת','mitstaarot']]},
 {inf:'לִשְׂמוֹחַ',itr:'lismoah',fr:'être content',f:[['שָׂמֵחַ','saméah'],['שְׂמֵחָה','smeha'],['שְׂמֵחִים','smehim'],['שְׂמֵחוֹת','smehot']]}],
 phrases:[['מָה שְׁלוֹמְךָ?','ma shlomkha ?','Comment vas-tu ? (à un homme)'],['מָה שְׁלוֹמֵךְ?','ma shlomékh ?','Comment vas-tu ? (à une femme)'],['טוֹב תּוֹדָה, וּמָה שְׁלוֹמְךָ?','tov toda, ou-ma shlomkha ?','Bien merci, et toi ?'],['אֲנִי שָׂמֵחַ לִרְאוֹת אוֹתְךָ.','ani saméah lirot otkha.','Je suis content de te voir.'],['אֲנִי מִצְטַעֵר, אֲנִי לֹא יָכוֹל.','ani mitstaér, ani lo yakhol.','Je suis désolé, je ne peux pas.'],['בְּסֵדֶר, אֵין בְּעָיָה.','be-séder, ein baaya.','D’accord, pas de problème.'],['אֲנִי יוֹצֵא מֵהָעֲבוֹדָה בְּשֵׁשׁ.','ani yotsé me-ha-avoda be-shésh.','Je sors du travail à six heures.'],['אֲנִי מִתְקַשֵּׁר אֵלֶיךָ מָחָר.','ani mitkashér élékha mahar.','Je t’appelle demain.'],['אֶפְשָׁר לִפְגֹּשׁ אוֹתְךָ אַחֲרֵי הָאֲרוּחָה?','efshar lifgosh otkha aharei ha-aroukha ?','On peut te retrouver après le dîner ?']],
 fills:[
 {s:'מָה ___? – טוֹב תּוֹדָה. (à un homme)',a:'שְׁלוֹמְךָ',o:['שְׁלוֹמֵךְ','שְׁלוֹמוֹ','שְׁלוֹמָם'],fr:'Comment vas-tu ? – Bien merci.'},
 {s:'מָה ___? (à une femme)',a:'שְׁלוֹמֵךְ',o:['שְׁלוֹמְךָ','שְׁלוֹמוֹ','שְׁלוֹמָהּ'],fr:'Comment vas-tu ? (à une femme)'},
 {s:'אֲנִי ___ מְאוֹד לִרְאוֹת אֶתְכֶם. (homme)',a:'שָׂמֵחַ',o:['שְׂמֵחָה','שְׂמֵחִים','שְׂמֵחוֹת'],fr:'Je suis très content de vous voir.'},
 {s:'אֲנִי ___, אֲנִי לֹא יְכוֹלָה לָבוֹא. (femme)',a:'מִצְטַעֶרֶת',o:['מִצְטַעֵר','מִצְטַעֲרִים','מִצְטַעֲרוֹת'],fr:'Je suis désolée, je ne peux pas venir.'},
 {s:'הֵם ___ מֵהָעֲבוֹדָה בְּשֵׁשׁ.',a:'יוֹצְאִים',o:['יוֹצֵא','יוֹצֵאת','יוֹצְאוֹת'],fr:'Ils sortent du travail à six heures.'},
 {s:'אֲנִי רוֹצֶה לָדַעַת ___ אַתָּה בָּא.',a:'אִם',o:['כִּי','עִם','גַּם'],fr:'Je veux savoir si tu viens.'}]},
{id:'l38',n:38,title:'Plus ou moins',sub:'יוֹתֵר · פָּחוֹת · הֲכִי · מִדַּי',
 rule:`<p><b>Plus</b> : <span class="he">יוֹתֵר</span> · <b>moins</b> : <span class="he">פָּחוֹת</span> · <b>que</b> : <span class="he">מִן</span> (<span class="he">מִ…</span>).</p>
 <p><span class="he">דָּנָה יוֹתֵר גְּדוֹלָה מִמִּיכַל.</span> Dana est plus grande que Mikhal.</p>
 <p><b>Superlatif</b> : <span class="he">הֲכִי</span> (le plus) · <span class="he">הֲכִי פָּחוֹת</span> (le moins).</p>
 <p><span class="he">יְרוּשָׁלַיִם הִיא הָעִיר הֲכִי מְעַנְיֶּנֶת בָּעוֹלָם.</span></p>
 <p>Ces mots sont <b>invariables</b> : seul l’adjectif s’accorde. <b>Trop</b> : <span class="he">מִדַּי</span> (après l’adjectif) ou <span class="he">יוֹתֵר מִדַּי</span>.</p>
 <p><span class="he">קַר מִדַּי בְּפָּרִיז!</span> Il fait trop froid à Paris !</p>`,
 dialogue:[],
 words:[['יוֹתֵר','yotér','plus'],['פָּחוֹת','pahot','moins'],['הֲכִי','hakhi','le plus'],['מִדַּי','miday','trop'],['יוֹתֵר מִדַּי','yotér miday','beaucoup trop'],['גָּדוֹל','gadol','grand'],['יָפֶה','yafé','beau'],['מְעַנְיֵן','meanyén','intéressant'],['מוּקְדָּם','mukdam','tôt'],['חַם','ham','chaud'],['קַר','kar','froid'],['הֲכִי טוֹב','hakhi tov','le meilleur']],
 verbs:[],
 phrases:[['דָּנָה יוֹתֵר גְּדוֹלָה מִמִּיכַל.','dana yotér gdola mi-Mikhal.','Dana est plus grande que Mikhal.'],['הַמְּכוֹנִית שֶׁלִּי פָּחוֹת יָפָה.','ha-mekhonit sheli pahot yafa.','Ma voiture est moins belle.'],['יְרוּשָׁלַיִם הִיא הָעִיר הֲכִי מְעַנְיֶּנֶת.','Yerushalayim hi ha-ir haki meanyénet.','Jérusalem est la ville la plus intéressante.'],['הֵם עוֹבְדִים יוֹתֵר מִדַּי.','hem ovdim yotér miday.','Ils travaillent trop.'],['קַר מִדַּי בְּפָּרִיז!','kar miday be-Paris !','Il fait trop froid à Paris !'],['יֵשׁ לִי פָּחוֹת סְפָרִים.','yesh li pahot sfarim.','J’ai moins de livres.'],['הַיּוֹם יֵשׁ לִי יוֹתֵר זְמַן.','ha-yom yesh li yotér zman.','Aujourd’hui j’ai plus de temps.'],['הָאֲרוּחָה חַמָּה מִדַּי.','ha-aroukha hama miday.','Le repas est trop chaud.']],
 fills:[
 {s:'דָּנָה ___ גְּדוֹלָה מִמִּיכַל.',a:'יוֹתֵר',o:['הֲכִי','מִדַּי','אִם'],fr:'Dana est plus grande que Mikhal.'},
 {s:'יֵשׁ לִי ___ סְפָרִים. (moins)',a:'פָּחוֹת',o:['יוֹתֵר','הֲכִי','מִדַּי'],fr:'J’ai moins de livres.'},
 {s:'פָּרִיז הִיא הָעִיר ___ יָפָה בָּעוֹלָם.',a:'הֲכִי',o:['יוֹתֵר','פָּחוֹת','מִדַּי'],fr:'Paris est la plus belle ville du monde.'},
 {s:'קַר ___ בְּפָּרִיז!',a:'מִדַּי',o:['הֲכִי','יוֹתֵר','אִם'],fr:'Il fait trop froid à Paris !'},
 {s:'הֵם אוֹכְלִים יוֹתֵר ___.',a:'מִדַּי',o:['הֲכִי','פָּחוֹת','גַּם'],fr:'Ils mangent beaucoup trop.'},
 {s:'הָאֲרוּחָה חַמָּה ___.',a:'מִדַּי',o:['הֲכִי','פָּחוֹת','אִם'],fr:'Le repas est trop chaud.'}]},
{id:'l39',n:39,title:'Meilleures amies',sub:'proche / loin · fêter · chanter · connaître · papoter',
 rule:`<p>Contrairement au français, <b>proche</b> et <b>loin</b> ne prennent pas la même préposition :</p>
 <p><span class="he">רָחוֹק מִ…</span> loin <b>de</b> · <span class="he">קָרוֹב לְ…</span> proche <b>de</b> (vers).</p>
 <p><span class="he">הַדִּירָה שֶׁלָּהֶם רְחוֹקָה מִמֶּרְכַּז הָעִיר.</span></p>
 <p><span class="he">הִיא גָּרָה קָרוֹב לָעֲבוֹדָה.</span></p>
 <p><b>Comme</b> : <span class="he">כְּמוֹ</span> · <b>Musée</b> : <span class="he">מוּזֵיאוֹן</span> · <b>Habitant</b> : <span class="he">תּוֹשָׁב / תּוֹשֶׁבֶת</span> (pl. <span class="he">תּוֹשָׁבִים</span>).</p>`,
 dialogue:[
 ['','נוֹעָה לוֹמֶדֶת עִבְרִית בְּכִתָּה בְּחֵיפָה.','Noa lomédet ivrit be-kita be-Haifa.','Noa apprend l’hébreu dans une classe à Haïfa.'],
 ['','הִיא גָּרָה בְּגִבְעָתַיִם, זֹאת עִיר קְטַנָּה יוֹתֵר מֵחֵיפָה.','hi gara be-Givatayim, zot ir ktana yotér mi-Haifa.','Elle habite à Givatayim, une ville plus petite que Haïfa.'],
 ['','בְּתֵל אָבִיב יֵשׁ יוֹתֵר תּוֹשָׁבִים מִבְּגִבְעָתַיִם.','be-Tel Aviv yesh yotér toshavim mi-Givatayim.','À Tel Aviv il y a plus d’habitants qu’à Givatayim.'],
 ['','לְנוֹעָה יֵשׁ הַרְבֵּה חֲבֵרִים, אֲבָל הִיא הֲכִי אוֹהֶבֶת אֶת דָּלִיָּה.','le-Noa yesh harbé haverim, aval hi haki ohévet et Dalia.','Noa a beaucoup d’amis, mais c’est Dalia qu’elle aime le plus.'],
 ['','דָּלִיָּה הַחֲבֵרָה הֲכִי טוֹבָה שֶׁלָּהּ. הִיא כְּמוֹ אָחוֹת.','Dalia ha-havéra haki tova shela. hi kmo ahot.','Dalia est sa meilleure amie. Elle est comme une sœur.'],
 ['','הֵן אוֹהֲבוֹת לָשִׁיר, לְטַיֵּל וְלָלֶכֶת לְמוּזֵיאוֹן יַחַד.','hen ohavot lashir, letayél ve-lalékhet le-muzéon yahad.','Elles aiment chanter, se promener et aller au musée ensemble.']],
 words:[['גִּבְעָתַיִם','Givatayim','Givatayim (ville)'],['תּוֹשָׁב','toshav','habitant'],['תּוֹשֶׁבֶת','toshévet','habitante'],['תּוֹשָׁבִים','toshavim','habitants'],['מוּזֵיאוֹן','muzéon','musée'],['כְּמוֹ','kmo','comme'],['רָחוֹק','rahok','loin'],['קָרוֹב','karov','proche'],['חֲבֵרָה','havéra','amie'],['אָחוֹת','ahot','sœur']],
 verbs:[
 {inf:'לַחְגֹּג',itr:'lahgog',fr:'fêter',f:[['חוֹגֵג','hogég'],['חוֹגֶגֶת','hogéget'],['חוֹגְגִים','hogguim'],['חוֹגְגוֹת','hogguot']]},
 {inf:'לָשִׁיר',itr:'lashir',fr:'chanter',f:[['שָׁר','shar'],['שָׁרָה','shara'],['שָׁרִים','sharim'],['שָׁרוֹת','sharot']]},
 {inf:'לְהַכִּיר',itr:'lehakir',fr:'connaître',f:[['מַכִּיר','makir'],['מַכִּירָה','makira'],['מַכִּירִים','makirim'],['מַכִּירוֹת','makirot']]},
 {inf:'לְפַטְפֵּט',itr:'lefatpét',fr:'papoter',f:[['מְפַטְפֵּט','mefatpét'],['מְפַטְפֶּטֶת','mefatpétet'],['מְפַטְפְּטִים','mefatpetim'],['מְפַטְפְּטוֹת','mefatpetot']]}],
 phrases:[['הַדִּירָה שֶׁלָּהֶם רְחוֹקָה מֵהַמֶּרְכָּז.','ha-dira shelahem rehoka me-ha-merkaz.','Leur appartement est loin du centre.'],['אֲנִי גָּר קָרוֹב לָעֲבוֹדָה.','ani gar karov la-avoda.','J’habite près du travail.'],['הִיא כְּמוֹ אָחוֹת בִּשְׁבִילִי.','hi kmo ahot bishvili.','Elle est comme une sœur pour moi.'],['אֲנִי מַכִּיר אֶת הַמּוּזֵיאוֹן הַזֶּה.','ani makir et ha-muzéon ha-zé.','Je connais ce musée.'],['מָתַי אַתָּה חוֹגֵג אֶת יוֹם הַהוּלֶדֶת?','matai ata hogég et yom ha-huledet ?','Quand fêtes-tu ton anniversaire ?'],['אֲנַחְנוּ אוֹהֲבִים לָשִׁיר יַחַד.','anahnu ohavim lashir yahad.','Nous aimons chanter ensemble.']],
 fills:[
 {s:'הַמּוּזֵיאוֹן ___ מֵהַבַּיִת. (loin)',a:'רָחוֹק',o:['קָרוֹב','כְּמוֹ','יוֹתֵר'],fr:'Le musée est loin de la maison.'},
 {s:'הִיא גָּרָה ___ לָעֲבוֹדָה. (près)',a:'קָרוֹב',o:['רָחוֹק','כְּמוֹ','פָּחוֹת'],fr:'Elle habite près du travail.'},
 {s:'הִיא ___ אָחוֹת בִּשְׁבִילִי.',a:'כְּמוֹ',o:['אִם','מִדַּי','הֲכִי'],fr:'Elle est comme une sœur pour moi.'},
 {s:'הֵן ___ לָשִׁיר יַחַד.',a:'אוֹהֲבוֹת',o:['אוֹהֵב','אוֹהֶבֶת','אוֹהֲבִים'],fr:'Elles aiment chanter ensemble.'},
 {s:'הַתַּלְמִידִים ___ כָּל הַזְּמַן.',a:'מְפַטְפְּטִים',o:['מְפַטְפֵּט','מְפַטְפֶּטֶת','מְפַטְפְּטוֹת'],fr:'Les élèves papotent tout le temps.'},
 {s:'בְּתֵל אָבִיב יֵשׁ יוֹתֵר ___ מִבְּגִבְעָתַיִם.',a:'תּוֹשָׁבִים',o:['תּוֹשָׁב','תּוֹשֶׁבֶת','מוּזֵיאוֹן'],fr:'À Tel Aviv il y a plus d’habitants qu’à Givatayim.'}]},
{id:'l40',n:40,title:'De toi, de moi…',sub:'מִמֶּנִּי · מִמְּךָ · מִמֶּנּוּ · לִשְׁאוֹל / לְבַקֵּשׁ',
 rule:`<p>La préposition <span class="he">מִ</span> (de) se décline :</p>
 <p><span class="he m">מִמֶּנִּי</span> de moi · <span class="he m">מִמְּךָ</span> de toi (m.) · <span class="he f">מִמֵּךְ</span> de toi (f.) · <span class="he m">מִמֶּנּוּ</span> de lui · <span class="he f">מִמֶּנָּה</span> d’elle</p>
 <p><span class="he m">מֵאִתָּנוּ</span> de nous (exception) · <span class="he m">מִכֶּם</span> de vous (m.) · <span class="he f">מִכֶּן</span> de vous (f.) · <span class="he m">מֵהֶם</span> d’eux · <span class="he f">מֵהֶן</span> d’elles</p>
 <p><span class="he">דָּוִד יוֹתֵר גָּדוֹל מִמֶּנּוּ.</span> Utile pour comparer : plus grand <b>que lui</b>.</p>
 <p><b>Demander</b> : <span class="he">לִשְׁאוֹל אֶת</span> = poser une question · <span class="he">לְבַקֵּשׁ מִ…</span> = demander une faveur, un objet.</p>
 <p><span class="he">הוּא שׁוֹאֵל אוֹתָהּ אֵיךְ קוֹרְאִים לָהּ.</span> · <span class="he">הֵם מְבַקְּשִׁים מֵחַנָּה סֵפֶר.</span></p>
 <p>Oral : <span class="he">מָה אַתָּה רוֹצֶה מִמֶּנִּי?</span> Que veux-tu de moi ?</p>`,
 dialogue:[],
 words:[['מִמֶּנִּי','mimeni','de moi'],['מִמְּךָ','mimkha','de toi (m.)'],['מִמֵּךְ','mimékh','de toi (f.)'],['מִמֶּנּוּ','mimenou','de lui'],['מִמֶּנָּה','mimena','d’elle'],['מֵאִתָּנוּ','méitanou','de nous'],['מִכֶּם','mikem','de vous (m.)'],['מֵהֶם','méhem','d’eux'],['מֵהֶן','méhen','d’elles'],['מוֹכֵר','mokhér','vendeur'],['דּוֹד','dod','oncle'],['מִידָּה','mida','taille']],
 verbs:[
 {inf:'לִשְׁאוֹל',itr:'lish’ol',fr:'poser une question (אֶת)',f:[['שׁוֹאֵל','shoél'],['שׁוֹאֶלֶת','shoélet'],['שׁוֹאֲלִים','shoalim'],['שׁוֹאֲלוֹת','shoalot']]},
 {inf:'לְבַקֵּשׁ',itr:'levakésh',fr:'demander (une faveur, מִ)',f:[['מְבַקֵּשׁ','mevakésh'],['מְבַקֶּשֶׁת','mevakéshet'],['מְבַקְּשִׁים','mevakshim'],['מְבַקְּשׁוֹת','mevakshot']]}],
 phrases:[['מָה אַתָּה רוֹצֶה מִמֶּנִּי?','ma ata rotsé mimeni ?','Que veux-tu de moi ?'],['אֲנִי לֹא רוֹאֶה אוֹתְךָ, אַתָּה רָחוֹק מִמֶּנִּי.','ani lo roé otkha, ata rahok mimeni.','Je ne te vois pas, tu es loin de moi.'],['דָּוִד יוֹתֵר גָּדוֹל מִמֶּנּוּ.','David yotér gadol mimenou.','David est plus grand que lui.'],['אֶפְשָׁר לְבַקֵּשׁ מִמְּךָ מַיִם?','efshar levakésh mimkha mayim ?','Je peux te demander de l’eau ?'],['הַמּוֹכֵר שׁוֹאֵל אוֹתִי מָה הַמִּידָּה שֶׁלִּי.','ha-mokhér shoél oti ma ha-mida sheli.','Le vendeur me demande quelle est ma taille.'],['הַמּוֹרָה מְבַקֶּשֶׁת מֵהֶם לָשֶׁבֶת.','ha-mora mevakéshet méhem lashévet.','La prof leur demande de s’asseoir.']],
 fills:[
 {s:'דָּוִד עִם אִמָּא שֶׁלּוֹ. הוּא מְבַקֵּשׁ ___ לִקְרֹא לוֹ סֵפֶר.',a:'מִמֶּנָּה',o:['מִמֶּנּוּ','מִמְּךָ','מֵהֶם'],fr:'Il lui demande de lui lire un livre.'},
 {s:'תּוֹמֶר פָּחוֹת גָּבוֹהַּ ___. (de lui = David)',a:'מִמֶּנּוּ',o:['מִמֶּנָּה','מִמֶּנִּי','מִכֶּם'],fr:'Tomer est moins grand que lui.'},
 {s:'אֲנִי רָחוֹק ___, אַתָּה לֹא רוֹאֶה אוֹתִי. (de toi, m.)',a:'מִמְּךָ',o:['מִמֶּנִּי','מִמֵּךְ','מֵהֶם'],fr:'Je suis loin de toi.'},
 {s:'הַמּוֹרָה מְבַקֶּשֶׁת ___ לָשֶׁבֶת. (d’eux)',a:'מֵהֶם',o:['מֵהֶן','מִמֶּנּוּ','מִמֶּנָּה'],fr:'La prof leur demande de s’asseoir.'},
 {s:'הַמּוֹכֵר ___ אוֹתִי מָה הַמִּידָּה שֶׁלִּי.',a:'שׁוֹאֵל',o:['מְבַקֵּשׁ','שׁוֹאֶלֶת','מְבַקֶּשֶׁת'],fr:'Le vendeur me demande ma taille.'},
 {s:'אֶפְשָׁר ___ מִמְּךָ מַיִם?',a:'לְבַקֵּשׁ',o:['לִשְׁאוֹל','לָשֶׁבֶת','לָשִׁיר'],fr:'Je peux te demander de l’eau ?'}]},
{id:'l41',n:41,title:'Au restaurant',sub:'לְקַבֵּל · commander · servir · patienter · répondre',
 rule:`<p>En français on dit « Est-il possible d’avoir… ? » ; en hébreu on utilise le verbe <span class="he">לְקַבֵּל</span> (recevoir) :</p>
 <p><span class="he">אֶפְשָׁר לְקַבֵּל תַּפְרִיט?</span> Est-il possible d’avoir la carte ?</p>
 <p><span class="he">אֲנִי יָכוֹל לְקַבֵּל בַּקְבּוּק מַיִם?</span> Pourrais-je avoir une bouteille d’eau ?</p>
 <p><b>Pour réchauffer</b> : <span class="he">לְחַמֵּם</span> · <b>pour répondre</b> : <span class="he">לַעֲנוֹת</span> · <b>servir</b> : <span class="he">לְהַגִּישׁ</span>.</p>`,
 dialogue:[
 ['יוֹאָב','אֲנִי מַחְלִיט לְהַזְמִין אֶת תָּמָר לְמִסְעָדָה אִיטַלְקִית. אֲנִי שׁוֹאֵל אוֹתָהּ אִם הִיא רוֹצָה לֶאֱכֹל בְּיוֹם חֲמִישִׁי בָּעֶרֶב.','yoav : ani mahlit lehazmin et Tamar le-misada italkit. ani shoél otah im hi rotsa léekhol be-yom hamishi ba-érev.','Je décide d’inviter Tamar dans un restaurant italien. Je lui demande si elle veut manger jeudi soir.'],
 ['תָּמָר','כֵּן, אֲנִי מְרוּצָה לָבוֹא!','ken, ani merutsa lavo !','Oui, je suis ravie de venir !'],
 ['יוֹאָב','שָׁלוֹם, אֶפְשָׁר לְקַבֵּל תַּפְרִיט?','shalom, efshar lekabél tafrit ?','Bonjour, on peut avoir la carte ?'],
 ['מֶלְצָרִית','בְּוַדַּאי, בְּבַקָּשָׁה.','bevadai, bevakasha.','Bien sûr, voilà.'],
 ['תָּמָר','אֲנִי יְכוֹלָה לְקַבֵּל מָרָק וְקְצִיצוֹת עוֹף?','ani yekhola lekabél marak ve-ketsitsot of ?','Je peux avoir une soupe et des boulettes de poulet ?'],
 ['מֶלְצָרִית','כַּמָּה דַּקּוֹת אֲנִי מַגִּישָׁה אֶת הָאוֹכֶל. אֶפְשָׁר לְהַמְתִּין?','kama dakot ani magisha et ha-okhel. efshar lehamtin ?','Je sers le repas dans quelques minutes. Vous pouvez patienter ?'],
 ['תָּמָר','הַמָּרָק קַר. אֲנִי מְבַקֶּשֶׁת מִמֵּךְ לְחַמֵּם אוֹתוֹ.','ha-marak kar. ani mevakéshet mimékh lehamém oto.','La soupe est froide. Je vous demande de la réchauffer.']],
 words:[['מָנָה','mana','plat'],['מָרָק','marak','soupe'],['עִקָּרִי','ikari','principal'],['קְצִיצָה','ketsitsa','boulette'],['עוֹף','of','poulet'],['קִישּׁוּא','kishou','courgette'],['דַּקָּה','daka','minute'],['אוֹכֶל','okhél','nourriture'],['אִיטַלְקִי','italki','italien'],['מְרוּצֶּה','merutsé','satisfait'],['רֶכֶב','rékhev','véhicule'],['מֶלְצַר','meltsar','serveur'],['מֶלְצָרִית','meltsarit','serveuse'],['בַּקְבּוּק','bakbouk','bouteille'],['יַיִן','yayin','vin'],['תַּפְרִיט','tafrit','menu, carte'],['מַיִם','mayim','eau']],
 verbs:[
 {inf:'לְהַחְלִיט',itr:'lehahlit',fr:'décider',f:[['מַחְלִיט','mahlit'],['מַחְלִיטָה','mahlita'],['מַחְלִיטִים','mahlitim'],['מַחְלִיטוֹת','mahlitot']]},
 {inf:'לְהַגִּישׁ',itr:'lehaguish',fr:'servir',f:[['מַגִּישׁ','maguish'],['מַגִּישָׁה','maguisha'],['מַגִּישִׁים','maguishim'],['מַגִּישׁוֹת','maguishot']]},
 {inf:'לְהַמְתִּין',itr:'lehamtin',fr:'patienter',f:[['מַמְתִּין','mamtin'],['מַמְתִּינָה','mamtina'],['מַמְתִּינִים','mamtinim'],['מַמְתִּינוֹת','mamtinot']]},
 {inf:'לְהַגִּיעַ',itr:'lehaguia',fr:'arriver',f:[['מַגִּיעַ','maguia'],['מַגִּיעָה','maguia’a'],['מַגִּיעִים','magui-im'],['מַגִּיעוֹת','maguiot']]},
 {inf:'לְחַמֵּם',itr:'lehamém',fr:'réchauffer',f:[['מְחַמֵּם','mehamém'],['מְחַמֶּמֶת','mehamémet'],['מְחַמְּמִים','mehamemim'],['מְחַמְּמוֹת','mehamemot']]},
 {inf:'לַעֲנוֹת',itr:'laanot',fr:'répondre',f:[['עוֹנֶה','oné'],['עוֹנָה','ona'],['עוֹנִים','onim'],['עוֹנוֹת','onot']]},
 {inf:'לֶאֱסֹף',itr:'léésof',fr:'ramasser',f:[['אוֹסֵף','osef'],['אוֹסֶפֶת','osefet'],['אוֹסְפִים','osfim'],['אוֹסְפוֹת','osfot']]},
 {inf:'לְקַבֵּל',itr:'lekabél',fr:'recevoir, avoir',f:[['מְקַבֵּל','mekabél'],['מְקַבֶּלֶת','mekabélet'],['מְקַבְּלִים','mekablim'],['מְקַבְּלוֹת','mekablot']]}],
 phrases:[['אֶפְשָׁר לְקַבֵּל תַּפְרִיט?','efshar lekabél tafrit ?','On peut avoir la carte ?'],['אֲנִי יָכוֹל לְקַבֵּל בַּקְבּוּק מַיִם?','ani yakhol lekabél bakbouk mayim ?','Je peux avoir une bouteille d’eau ?'],['הַמָּרָק קַר, אֶפְשָׁר לְחַמֵּם אוֹתוֹ?','ha-marak kar, efshar lehamém oto ?','La soupe est froide, on peut la réchauffer ?'],['כַּמָּה דַּקּוֹת צָרִיךְ לְהַמְתִּין?','kama dakot tsarikh lehamtin ?','Combien de minutes faut-il patienter ?'],['אֲנִי מַחְלִיט לְהַזְמִין מָרָק.','ani mahlit lehazmin marak.','Je décide de commander une soupe.'],['הַמֶּלְצָרִית מַגִּישָׁה אֶת הָאוֹכֶל.','ha-meltsarit maguisha et ha-okhel.','La serveuse sert le repas.']],
 fills:[
 {s:'אֶפְשָׁר ___ תַּפְרִיט? (avoir)',a:'לְקַבֵּל',o:['לְחַמֵּם','לַעֲנוֹת','לֶאֱסֹף'],fr:'On peut avoir la carte ?'},
 {s:'הֵם ___ לִנְסוֹעַ לִטְבֶרְיָה. (décider)',a:'מַחְלִיטִים',o:['מַחְלִיט','מַחְלִיטָה','מַחְלִיטוֹת'],fr:'Ils décident d’aller à Tibériade.'},
 {s:'הַמֶּלְצָרִית ___ אֶת הָאוֹכֶל.',a:'מַגִּישָׁה',o:['מַגִּישׁ','מַגִּישִׁים','מַגִּישׁוֹת'],fr:'La serveuse sert le repas.'},
 {s:'הַמָּרָק קַר. אֲנִי מְבַקֵּשׁ לְ___ אוֹתוֹ.',a:'חַמֵּם',o:['הַמְתִּין','עֲנוֹת','קַבֵּל'],fr:'La soupe est froide. Je demande de la réchauffer.'},
 {s:'לָמָּה אַתָּה לֹא ___ לִי? (répondre)',a:'עוֹנֶה',o:['אוֹסֵף','מַגִּישׁ','מַחְלִיט'],fr:'Pourquoi tu ne me réponds pas ?'},
 {s:'הִיא ___ בְּסַבְלָנוּת. (patienter)',a:'מַמְתִּינָה',o:['מַמְתִּין','מַמְתִּינִים','מַמְתִּינוֹת'],fr:'Elle patiente avec patience.'}]},
{id:'l42',n:42,title:'Chien ou chat ?',sub:'עֲדַיִין / עוֹד / תָּמִיד · כְּדַאי · comprendre · continuer · rester',
 rule:`<p><b>Encore</b> : <span class="he">עֲדַיִין</span> ou <span class="he">עוֹד</span> (synonymes pour le temps). Mais <span class="he">עוֹד</span> indique aussi un <b>ajout</b> : <span class="he">אַתָּה רוֹצֶה עוֹד מַיִם?</span></p>
 <p><span class="he">עֲדַיִין לֹא</span> / <span class="he">עוֹד לֹא</span> = pas encore.</p>
 <p><b>Toujours</b> : <span class="he">עֲדַיִין</span> (= encore) <i>ou</i> <span class="he">תָּמִיד</span> (= tout le temps).</p>
 <p><span class="he">אַתָּה עֲדַיִין גָּר בְּתֵל אָבִיב?</span> · <span class="he">הוּא תָּמִיד מַגִּיעַ מוּקְדָּם.</span></p>
 <p><b>Ça vaut la peine</b> : <span class="he">כְּדַאי</span> + infinitif. <span class="he">כְּדַאי לָלֶכֶת לַמִּסְעָדָה.</span> · <span class="he">לֹא כְּדַאי.</span></p>`,
 dialogue:[
 ['גִּיל','מָה קוֹרֶה? מָה שְׁלוֹמְכֶם?','ma kore ? ma shlomkhem ?','Que se passe-t-il ? Comment allez-vous ?'],
 ['נֹעָה וְיָעֵל','טוֹב, מָה אִתְּךָ?','tov, ma itkha ?','Bien, et toi ?'],
 ['גִּיל','אֲנִי בְּסֵדֶר גָּמוּר. סוֹף סוֹף יֵשׁ לִי חוּפְשָׁה, אֲנִי רוֹצֶה לִקְנוֹת חָתוּל אוֹ כֶּלֶב. מָה אַתֶּן חוֹשְׁבוֹת?','ani be-séder gamour. sof sof yesh li hufsha, ani rotsé liknot hatoul o kélev. ma atén hoshvot ?','Je vais très bien. Enfin j’ai des vacances, je veux acheter un chat ou un chien. Qu’en pensez-vous ?'],
 ['נֹעָה','אֲנִי מַעֲדִיפָה חָתוּל.','ani maadifa hatoul.','Je préfère un chat.'],
 ['יָעֵל','אֲנִי דַּוְקָא מַעֲדִיפָה כֶּלֶב.','ani davka maadifa kélev.','Moi, justement, je préfère un chien.'],
 ['גִּיל','אֲנִי עֲדַיִין לֹא יוֹדֵעַ.','ani adayin lo yodéa.','Je ne sais pas encore.'],
 ['נֹעָה','כֶּלֶב צָרִיךְ לְהוֹצִיא לְטִיּוּל. חָתוּל נָקִי וְלֹא צָרִיךְ.','kélev tsarikh lehotsi letiyoul. hatoul naki ve-lo tsarikh.','Un chien, il faut le sortir. Un chat est propre et pas besoin.'],
 ['גִּיל','אֲנִי צָרִיךְ עוֹד לַחֲשֹׁב.','ani tsarikh od lahashov.','Je dois encore réfléchir.']],
 words:[['אָרוֹךְ','arokh','long'],['עֲדַיִין','adayin','encore, toujours'],['עוֹד','od','encore, de plus'],['תָּמִיד','tamid','toujours'],['לִפְעָמִים','lifamim','parfois'],['סְתָם','stam','juste, simplement'],['כְּדַאי','kdai','ça vaut la peine'],['אָז','az','alors'],['דַּוְקָא','davka','justement'],['בֶּאֱמֶת','beémet','vraiment'],['סוֹף סוֹף','sof sof','enfin'],['בְּסֵדֶר גָּמוּר','be-séder gamour','parfaitement bien'],['חָתוּל','hatoul','chat'],['כֶּלֶב','kélev','chien'],['חַיָּה','haya','animal'],['נָקִי','naki','propre'],['מְלוּכְלָךְ','melukhlakh','sale'],['תֵּאַטְרוֹן','téatron','théâtre'],['טִיסָה','tisa','vol'],['קָפֶה הָפוּךְ','kafé hafoukh','café crème'],['תֵּה','té','thé'],['כּוֹחַ','koah','force']],
 verbs:[
 {inf:'לְהָבִין',itr:'lehavin',fr:'comprendre',f:[['מֵבִין','mévin'],['מְבִינָה','mevina'],['מְבִינִים','mevinim'],['מְבִינוֹת','mevinot']]},
 {inf:'לְהוֹצִיא',itr:'lehotsi',fr:'sortir (qqch)',f:[['מוֹצִיא','motsi'],['מוֹצִיאָה','motsia'],['מוֹצִיאִים','motsiim'],['מוֹצִיאוֹת','motsiot']]},
 {inf:'לְהַמְשִׁיךְ',itr:'lehamshikh',fr:'continuer',f:[['מַמְשִׁיךְ','mamshikh'],['מַמְשִׁיכָה','mamshikha'],['מַמְשִׁיכִים','mamshikhim'],['מַמְשִׁיכוֹת','mamshikhot']]},
 {inf:'לְהִשָּׁאֵר',itr:'lehisha’ér',fr:'rester',f:[['נִשְׁאָר','nish’ar'],['נִשְׁאֶרֶת','nish’éret'],['נִשְׁאָרִים','nish’arim'],['נִשְׁאָרוֹת','nish’arot']]},
 {inf:'לַחֲשֹׁב',itr:'lahashov',fr:'penser',f:[['חוֹשֵׁב','hoshév'],['חוֹשֶׁבֶת','hoshévet'],['חוֹשְׁבִים','hoshvim'],['חוֹשְׁבוֹת','hoshvot']]},
 {inf:'לִקְרוֹת',itr:'likrot',fr:'se passer',f:[['קוֹרֶה','koré'],['קוֹרָה','kora'],['קוֹרִים','korim'],['קוֹרוֹת','korot']]},
 {inf:'לְלַכְלֵךְ',itr:'lelakhlékh',fr:'salir',f:[['מְלַכְלֵךְ','melakhlékh'],['מְלַכְלֶכֶת','melakhlékhet'],['מְלַכְלְכִים','melakhlekhim'],['מְלַכְלְכוֹת','melakhlekhot']]}],
 phrases:[['מָה קוֹרֶה? מָה שְׁלוֹמְךָ?','ma koré ? ma shlomkha ?','Que se passe-t-il ? Comment vas-tu ?'],['אֲנִי בְּסֵדֶר גָּמוּר.','ani be-séder gamour.','Je vais parfaitement bien.'],['אֲנִי מַעֲדִיף חָתוּל.','ani maadif hatoul.','Je préfère un chat.'],['אֲנִי עֲדַיִין לֹא יוֹדֵעַ.','ani adayin lo yodéa.','Je ne sais pas encore.'],['אַתָּה רוֹצֶה עוֹד מַיִם?','ata rotsé od mayim ?','Tu veux encore de l’eau ?'],['כְּדַאי לָלֶכֶת לַמִּסְעָדָה הַזֹּאת.','kdai lalékhet la-misada ha-zot.','Ça vaut la peine d’aller dans ce restaurant.'],['לֹא כְּדַאי לִרְאוֹת אֶת הַסֶּרֶט הַזֶּה.','lo kdai lirot et ha-séret ha-zé.','Ça ne vaut pas la peine de voir ce film.'],['הוּא תָּמִיד מַגִּיעַ מוּקְדָּם לָעֲבוֹדָה.','hou tamid maguia mukdam la-avoda.','Il arrive toujours tôt au travail.']],
 fills:[
 {s:'אַתָּה ___ גָּר בְּתֵל אָבִיב? (toujours = encore)',a:'עֲדַיִין',o:['תָּמִיד','כְּדַאי','סְתָם'],fr:'Tu habites toujours à Tel Aviv ?'},
 {s:'הוּא ___ מַגִּיעַ מוּקְדָּם. (tout le temps)',a:'תָּמִיד',o:['עֲדַיִין','כְּדַאי','אָז'],fr:'Il arrive toujours tôt.'},
 {s:'___ לָלֶכֶת לַמִּסְעָדָה הַזֹּאת. הָאוֹכֶל טוֹב.',a:'כְּדַאי',o:['תָּמִיד','עוֹד','דַּוְקָא'],fr:'Ça vaut la peine d’aller dans ce restaurant.'},
 {s:'הַיְּלָדִים ___ אֶת הַכֶּלֶב שֶׁלָּהֶם לְטִיּוּל.',a:'מוֹצִיאִים',o:['מוֹצִיא','מוֹצִיאָה','מוֹצִיאוֹת'],fr:'Les enfants sortent leur chien en promenade.'},
 {s:'אַתְּ ___ לִלְמוֹד עִבְרִית הַשָּׁנָה? (continuer)',a:'מַמְשִׁיכָה',o:['מַמְשִׁיךְ','מַמְשִׁיכִים','מַמְשִׁיכוֹת'],fr:'Tu continues à étudier l’hébreu cette année ?'},
 {s:'מָה אַתָּה ___ עַל זֶה? (penser)',a:'חוֹשֵׁב',o:['מֵבִין','קוֹרֶה','נִשְׁאָר'],fr:'Qu’en penses-tu ?'}]},
{id:'l43',n:43,title:'Avec toi, avec moi',sub:'אִתִּי · אִתְּךָ · אִתּוֹ · אִתָּנוּ… (עִם décliné)',
 rule:`<p><b>Avec</b> se dit <span class="he">עִם</span> : <span class="he">עִם חַנָּה</span>. Pour dire « avec moi, avec toi… », <span class="he">עִם</span> se décline sur le son « i » :</p>
 <p><span class="he m">אִתִּי</span> avec moi · <span class="he m">אִתְּךָ</span> avec toi (m.) · <span class="he f">אִתָּךְ</span> avec toi (f.) · <span class="he m">אִתּוֹ</span> avec lui · <span class="he f">אִתָּהּ</span> avec elle</p>
 <p><span class="he m">אִתָּנוּ</span> avec nous · <span class="he m">אִתְּכֶם</span> avec vous (m.) · <span class="he f">אִתְּכֶן</span> avec vous (f.) · <span class="he m">אִתָּם</span> avec eux · <span class="he f">אִתָּן</span> avec elles</p>
 <p><span class="he">אֲנִי רוֹצֶה לָלֶכֶת לָיָם עִם חַנָּה.</span> → <span class="he">אֲנִי רוֹצֶה לָלֶכֶת לָיָם אִתָּהּ.</span></p>`,
 dialogue:[
 ['','דָּן, חַנָּה נִפְגֶּשֶׁת אִתְּךָ מָחָר נָכוֹן?','Dan, Hana nifgéshet itkha mahar, nakhon ?','Dan, Hana te rencontre demain, n’est-ce pas ?'],
 ['','נָכוֹן, הִיא נִפְגֶּשֶׁת אִתִּי מָחָר.','nakhon, hi nifgéshet iti mahar.','Exact, elle me rencontre demain.'],
 ['','אַתֶּם רוֹצִים לְהִשָּׁאֵר אִתָּנוּ הַיּוֹם?','atem rotsim lehisha’ér itanou ha-yom ?','Voulez-vous rester avec nous aujourd’hui ?'],
 ['','כֵּן, אֲנַחְנוּ רוֹצִים לְהִשָּׁאֵר אִתְּכֶם.','ken, anahnou rotsim lehisha’ér itkhem.','Oui, nous voulons rester avec vous.'],
 ['','אֲנִי נוֹסֵעַ לְחֵיפָה עִם אֲחוֹתִי.','ani nosea le-Haifa im ahoti.','Je pars à Haïfa avec ma sœur.'],
 ['','גַּם אֲנִי רוֹצָה לִנְסוֹעַ אִתָּהּ.','gam ani rotsa linsoa itah.','Moi aussi je veux partir avec elle.']],
 words:[['עִם','im','avec'],['אִתִּי','iti','avec moi'],['אִתְּךָ','itkha','avec toi (m.)'],['אִתָּךְ','itakh','avec toi (f.)'],['אִתּוֹ','ito','avec lui'],['אִתָּהּ','ita','avec elle'],['אִתָּנוּ','itanou','avec nous'],['אִתְּכֶם','itkhem','avec vous (m.)'],['אִתְּכֶן','itkhen','avec vous (f.)'],['אִתָּם','itam','avec eux'],['אִתָּן','itan','avec elles'],['לְבַד','levad','seul']],
 verbs:[],
 phrases:[['אֲנִי רוֹצֶה לָלֶכֶת אִתְּךָ.','ani rotsé lalékhet itkha.','Je veux aller avec toi.'],['הִיא נִפְגֶּשֶׁת אִתִּי מָחָר.','hi nifgéshet iti mahar.','Elle me rencontre demain.'],['אַתֶּם רוֹצִים לְהִשָּׁאֵר אִתָּנוּ?','atem rotsim lehisha’ér itanou ?','Vous voulez rester avec nous ?'],['אֲנִי גָּר עֲדַיִין אִתָּם.','ani gar adayin itam.','J’habite encore avec eux.'],['הוּא מַחְלִיט לְהִשָּׁאֵר אִתָּן.','hou mahlit lehisha’ér itan.','Il décide de rester avec elles.'],['מִי רוֹצֶה לָבוֹא אִתִּי לַתֵּאַטְרוֹן?','mi rotsé lavo iti la-téatron ?','Qui veut venir avec moi au théâtre ?']],
 fills:[
 {s:'אֲנִי רוֹצֶה לָלֶכֶת לָיָם עִם חַנָּה. אֲנִי רוֹצֶה לָלֶכֶת ___.',a:'אִתָּהּ',o:['אִתּוֹ','אִתִּי','אִתָּם'],fr:'Je veux aller à la mer avec elle.'},
 {s:'אַתֶּם רוֹצִים לְהִשָּׁאֵר ___? (avec nous)',a:'אִתָּנוּ',o:['אִתְּכֶם','אִתִּי','אִתָּם'],fr:'Vous voulez rester avec nous ?'},
 {s:'דָּן, חַנָּה נִפְגֶּשֶׁת ___ מָחָר. (avec toi)',a:'אִתְּךָ',o:['אִתִּי','אִתּוֹ','אִתָּהּ'],fr:'Dan, Hana te rencontre demain.'},
 {s:'אֲנִי גָּר עֲדַיִין עִם הַהוֹרִים. אֲנִי גָּר עֲדַיִין ___.',a:'אִתָּם',o:['אִתָּן','אִתּוֹ','אִתְּכֶם'],fr:'J’habite encore avec eux.'},
 {s:'אֲנַחְנוּ רוֹצִים לְהִשָּׁאֵר ___. (avec vous, m.)',a:'אִתְּכֶם',o:['אִתָּנוּ','אִתָּם','אִתִּי'],fr:'Nous voulons rester avec vous.'}]},
{id:'l44',n:44,title:'L’examen',sub:'verbes de perception · נוֹחַ לִי · se préparer · rejoindre · être d’accord',
 rule:`<p><b>Verbes de perception</b> (<span class="he">לִשְׁמוֹעַ, לִרְאוֹת</span>) : suivis d’un autre verbe, celui-ci n’est <b>pas à l’infinitif</b> mais <b>conjugué au présent</b>.</p>
 <p><span class="he">אֲנִי רוֹאֶה אוֹתָהּ מַגִּיעָה.</span> Je la vois arriver.</p>
 <p><span class="he">אֲנַחְנוּ שׁוֹמְעִים אוֹתָם מְדַבְּרִים.</span> Nous les entendons parler.</p>
 <p><b>Ça me convient</b> : <span class="he">נוֹחַ לִי / לְךָ / לוֹ / לָנוּ…</span></p>
 <p><span class="he">נוֹחַ לְךָ לְהִפָּגֵשׁ הָעֶרֶב?</span> – <span class="he">כֵּן, נוֹחַ לִי.</span></p>
 <p><b>C’est pourquoi</b> : <span class="he">לָכֵן</span> · <b>sans</b> : <span class="he">בְּלִי</span> · <b>examen</b> : <span class="he">מִבְחָן</span></p>`,
 dialogue:[
 ['','לְאֵיתָן יֵשׁ מִבְחָן בְּיוֹם שְׁלִישִׁי, לָכֵן הוּא צָרִיךְ לִלְמוֹד.','le-Eitan yesh mivhan be-yom shlishi, lakhén hou tsarikh lilmod.','Eitan a un examen mardi, c’est pourquoi il doit étudier.'],
 ['','הוּא מְבַקֵּשׁ מִתָּמָר לִלְמוֹד אִתּוֹ.','hou mevakésh mi-Tamar lilmod ito.','Il demande à Tamar d’étudier avec lui.'],
 ['','הוּא שׁוֹאֵל אוֹתָהּ בְּאֵיזֶה יוֹם נוֹחַ לָהּ לְהִפָּגֵשׁ.','hou shoél otah be-éize yom noah la lehipagésh.','Il lui demande quel jour lui convient pour se retrouver.'],
 ['תָּמָר','נוֹחַ לִי בְּיוֹם חֲמִישִׁי.','noah li be-yom hamishi.','Ça me convient jeudi.'],
 ['אֵיתָן','מְצֻיָּן! אֲנִי מַעֲדִיף לִלְמוֹד אִתָּךְ כִּי אַתְּ הַתַּלְמִידָה הֲכִי טוֹבָה בַּכִּתָּה.','metsuyan ! ani maadif lilmod itakh ki at ha-talmida haki tova ba-kita.','Excellent ! Je préfère étudier avec toi car tu es la meilleure élève de la classe.'],
 ['','הֵם שׁוֹמְעִים אֶת הַחֲבֵרִים מְדַבְּרִים וְרוֹאִים אוֹתָם מִצְטָרְפִים.','hem shomim et ha-haverim medabrim ve-roim otam mitstarfim.','Ils entendent leurs amis parler et les voient les rejoindre.'],
 ['','כֻּלָּם מִתְכּוֹנְנִים לַמִּבְחָן יַחַד.','kulam mitkonenim la-mivhan yahad.','Tout le monde se prépare à l’examen ensemble.']],
 words:[['מִבְחָן','mivhan','examen'],['מִבְחָנִים','mivhanim','examens'],['בְּלִי','bli','sans'],['לָכֵן','lakhén','c’est pourquoi'],['נוֹחַ','noah','confortable'],['נוֹחָה','noha','confortable (f.)'],['נוֹחִים','nohim','confortables (m. pl.)'],['מְצֻיָּן','metsuyan','excellent']],
 verbs:[
 {inf:'לְהַסְכִּים',itr:'lehaskim',fr:'être d’accord (עִם)',f:[['מַסְכִּים','maskim'],['מַסְכִּימָה','maskima'],['מַסְכִּימִים','maskimim'],['מַסְכִּימוֹת','maskimot']]},
 {inf:'לְהִתְכּוֹנֵן',itr:'lehitkonén',fr:'se préparer (לְ)',f:[['מִתְכּוֹנֵן','mitkonén'],['מִתְכּוֹנֶנֶת','mitkonénet'],['מִתְכּוֹנְנִים','mitkonenim'],['מִתְכּוֹנְנוֹת','mitkonenot']]},
 {inf:'לְהִצְטָרֵף',itr:'lehitstarèf',fr:'rejoindre (לְ)',f:[['מִצְטָרֵף','mitstaref'],['מִצְטָרֶפֶת','mitstarefet'],['מִצְטָרְפִים','mitstarfim'],['מִצְטָרְפוֹת','mitstarfot']]},
 {inf:'לִשְׁמוֹעַ',itr:'lishmoa',fr:'entendre, écouter',f:[['שׁוֹמֵעַ','shoméa'],['שׁוֹמַעַת','shoma\'at'],['שׁוֹמְעִים','shomim'],['שׁוֹמְעוֹת','shomot']]}],
 phrases:[['אֲנִי רוֹאֶה אוֹתָהּ מַגִּיעָה.','ani roé otah maguia.','Je la vois arriver.'],['אֲנַחְנוּ שׁוֹמְעִים אוֹתָם מְדַבְּרִים.','anahnou shomim otam medabrim.','Nous les entendons parler.'],['נוֹחַ לְךָ לְהִפָּגֵשׁ הָעֶרֶב?','noah lekha lehipagésh ha-érev ?','Ça te convient de se voir ce soir ?'],['כֵּן, נוֹחַ לִי.','ken, noah li.','Oui, ça me va.'],['הַכִּסֵּא נוֹחַ לִי.','ha-kise noah li.','La chaise m’est confortable.'],['אֲנִי מַסְכִּים אִתְּךָ.','ani maskim itkha.','Je suis d’accord avec toi.'],['אֲנִי מִתְכּוֹנֵן לַמִּבְחָן.','ani mitkonén la-mivhan.','Je me prépare à l’examen.'],['אֲנִי לֹא יָכוֹל לִלְמוֹד בְּלִי קָפֶה.','ani lo yakhol lilmod bli kafé.','Je ne peux pas étudier sans café.']],
 fills:[
 {s:'אֲנִי שׁוֹמֵעַ אוֹתָהּ ___. (chanter)',a:'שָׁרָה',o:['לָשִׁיר','שָׁר','שָׁרִים'],fr:'Je l’entends chanter.'},
 {s:'נוֹחַ ___ לְהִפָּגֵשׁ הָעֶרֶב? (à toi, m.)',a:'לְךָ',o:['אִתְּךָ','מִמְּךָ','אוֹתְךָ'],fr:'Ça te convient de se voir ce soir ?'},
 {s:'אֲנִי ___ אִתְּךָ. (être d’accord)',a:'מַסְכִּים',o:['מִתְכּוֹנֵן','מִצְטָרֵף','שׁוֹמֵעַ'],fr:'Je suis d’accord avec toi.'},
 {s:'רוֹנִי ___ לַמִּבְחָן. (se préparer)',a:'מִתְכּוֹנֵן',o:['מַסְכִּים','מִצְטָרֵף','שׁוֹאֵל'],fr:'Roni se prépare à l’examen.'},
 {s:'הֵם ___ אֵלֵינוּ לַמִּסְעָדָה. (rejoindre)',a:'מִצְטָרְפִים',o:['מִצְטָרֵף','מַסְכִּימִים','מִתְכּוֹנְנִים'],fr:'Ils nous rejoignent au restaurant.'},
 {s:'אֲנִי לֹא יָכוֹל לַעֲבוֹד ___ קָפֶה.',a:'בְּלִי',o:['לָכֵן','עִם','כְּמוֹ'],fr:'Je ne peux pas travailler sans café.'}]},
{id:'l45',n:45,title:'Passons au passé',sub:'זְמַן עָבָר · le passé de כָּתַב, לָמַד, הָלַךְ…',
 rule:`<p>L’hébreu n’a <b>qu’un seul temps du passé</b> (<span class="he">זְמַן עָבָר</span>). On ajoute des <b>suffixes</b> à la racine (3 lettres) :</p>
 <p>אֲנִי <span class="he">-תִּי</span> · אַתָּה <span class="he">-תָּ</span> · אַתְּ <span class="he">-תְּ</span> · הוּא <span class="he">(rien)</span> · הִיא <span class="he">-ָה</span> · אֲנַחְנוּ <span class="he">-נוּ</span> · אַתֶּם <span class="he">-תֶּם</span> · אַתֶּן <span class="he">-תֶּן</span> · הֵם/הֵן <span class="he">-וּ</span></p>
 <p><b>Exemple : לִכְתֹּב (écrire)</b><br>
 <span class="he">כָּתַבְתִּי</span> j’ai écrit · <span class="he">כָּתַבְתָּ</span> tu as écrit (m.) · <span class="he">כָּתַבְתְּ</span> (f.) · <span class="he">כָּתַב</span> il a écrit · <span class="he">כָּתְבָה</span> elle a écrit · <span class="he">כָּתַבְנוּ</span> nous avons écrit · <span class="he">כְּתַבְתֶּם</span> · <span class="he">כְּתַבְתֶּן</span> · <span class="he">כָּתְבוּ</span> ils ont écrit</p>
 <p><b>לָלֶכֶת (aller)</b> : <span class="he">הָלַכְתִּי · הָלַכְתָּ · הָלַכְתְּ · הָלַךְ · הָלְכָה · הָלַכְנוּ · הֲלַכְתֶּם · הֲלַכְתֶּן · הָלְכוּ</span></p>
 <p><b>Repères</b> : <span class="he">אֶתְמוֹל</span> hier · <span class="he">שִׁלְשׁוֹם</span> avant-hier · <span class="he">לִפְנֵי שָׁנָה</span> il y a un an · <span class="he">בַּשָּׁבוּעַ שֶׁעָבַר</span> la semaine dernière · <span class="he">בַּחֹדֶשׁ שֶׁעָבַר</span> le mois dernier · <span class="he">בַּשָּׁנָה שֶׁעָבְרָה</span> l’année dernière · <span class="he">לִפְנֵי</span> avant.</p>`,
 dialogue:[
 ['דָּוִד','דָּנָה, מָתַי לָמַדְתְּ עִבְרִית?','Dana, matai lamadt ivrit ?','Dana, quand as-tu appris l’hébreu ?'],
 ['דָּנָה','אֲנִי לָמַדְתִּי עִבְרִית לִפְנֵי שָׁנָה. וְאַתָּה דָּוִד מָתַי לָמַדְתָּ?','ani lamadti ivrit lifnei shana. ve-ata David matai lamadta ?','J’ai appris l’hébreu il y a un an. Et toi David, quand ?'],
 ['דָּוִד','גַּם אֲנִי לָמַדְתִּי לִפְנֵי שָׁנָה. חַנָּה לָמְדָה אִתִּי.','gam ani lamadti lifnei shana. Hana lamda iti.','Moi aussi il y a un an. Hana a étudié avec moi.'],
 ['דָּנָה','אַתֶּם הָלַכְתֶּם לַשִּׁעוּר בְּיַחַד?','atem halakhtem la-shiur beyahad ?','Vous êtes allés au cours ensemble ?'],
 ['דָּוִד','כֵּן, הָלַכְנוּ בְּיַחַד.','ken, halakhnou beyahad.','Oui, nous y sommes allés ensemble.'],
 ['דָּנָה','וְגַם הֶחָבֵר שֶׁלְּךָ הָלַךְ אִתְּכֶם?','ve-gam ha-haver shelkha halakh itkhem ?','Et ton ami y est allé avec vous aussi ?'],
 ['דָּוִד','לֹא, הוּא לֹא הָלַךְ אִתָּנוּ.','lo, hou lo halakh itanou.','Non, il n’est pas allé avec nous.']],
 words:[['לִפְנֵי','lifnei','avant'],['לִפְנֵי שֶׁ','lifnei shé','avant que'],['לִפְנֵי שָׁנָה','lifnei shana','il y a un an'],['אֶתְמוֹל','étmol','hier'],['שִׁלְשׁוֹם','shilshom','avant-hier'],['בַּחֹדֶשׁ שֶׁעָבַר','ba-hodesh shéavar','le mois dernier'],['בַּשָּׁנָה שֶׁעָבְרָה','ba-shana shéavra','l’année dernière'],['בַּשָּׁבוּעַ שֶׁעָבַר','ba-shavoua shéavar','la semaine dernière'],['עִבְרִית','ivrit','hébreu'],['לַעֲבוֹר','laavor','passer'],['לַעֲבוֹר דִּירָה','laavor dira','déménager'],['לַעֲבוֹר כְּבִישׁ','laavor kvish','traverser la route']],
 verbs:[],
 phrases:[['אֶתְמוֹל הָלַכְתִּי לַיָּם.','étmol halakhti la-yam.','Hier je suis allé à la mer.'],['לָמַדְתִּי עִבְרִית לִפְנֵי שָׁנָה.','lamadti ivrit lifnei shana.','J’ai appris l’hébreu il y a un an.'],['הוּא נָסַע לְיִשְׂרָאֵל לִפְנֵי חֹדֶשׁ.','hou nasa le-Israël lifnei hodesh.','Il est parti en Israël il y a un mois.'],['קָרָאתִי סֵפֶר אֶתְמוֹל.','karati séfer étmol.','J’ai lu un livre hier.'],['הֵם יָשְׁבוּ בְּבֵית קָפֶה.','hem yashvou be-beit kafé.','Ils se sont assis dans un café.'],['אֲנַחְנוּ עָבַרְנוּ דִּירָה.','anahnou avarnou dira.','Nous avons déménagé.'],['מָתַי כְּתַבְתֶּם אֶת הַמִּכְתָּב?','matai ktavtem et ha-mikhtav ?','Quand avez-vous écrit la lettre ?']],
 fills:[
 {s:'אֶתְמוֹל אֲנִי ___ סֵפֶר. (לִקְרֹא)',a:'קָרָאתִי',o:['קוֹרֵא','קָרָא','קָרָאנוּ'],fr:'Hier j’ai lu un livre.'},
 {s:'לִפְנֵי שָׁנָה הוּא ___ לְיִשְׂרָאֵל. (לִנְסוֹעַ)',a:'נָסַע',o:['נָסַעְתִּי','נוֹסֵעַ','נָסְעוּ'],fr:'Il y a un an il est parti en Israël.'},
 {s:'הֵם ___ בְּבֵית קָפֶה. (לָשֶׁבֶת)',a:'יָשְׁבוּ',o:['יָשַׁב','יָשַׁבְתִּי','יוֹשְׁבִים'],fr:'Ils se sont assis dans un café.'},
 {s:'אֲנַחְנוּ ___ בְּיַחַד לַשִּׁעוּר. (לָלֶכֶת)',a:'הָלַכְנוּ',o:['הָלְכוּ','הָלַכְתִּי','הָלַךְ'],fr:'Nous sommes allés ensemble au cours.'},
 {s:'אַתֶּם ___ אֶת הַמִּכְתָּב? (לִכְתֹּב)',a:'כְּתַבְתֶּם',o:['כָּתְבוּ','כָּתַבְנוּ','כּוֹתְבִים'],fr:'Vous avez écrit la lettre ?'},
 {s:'___ שָׁנָה הִיא לָמְדָה עִבְרִית. (il y a)',a:'לִפְנֵי',o:['אֶתְמוֹל','שִׁלְשׁוֹם','עֲדַיִין'],fr:'Il y a un an elle a appris l’hébreu.'}]},
{id:'l46',n:46,title:'Satisfaits',sub:'le passé en action · לִפְתֹּחַ · לַחֲזֹר · לִרְקֹד',
 rule:`<p>Le passé de trois verbes réguliers (<b>Paal</b>) :</p>
 <p><b>לִפְתֹּחַ</b> (ouvrir) : <span class="he">פָּתַחְתִּי · פָּתַחְתָּ · פָּתַחְתְּ · פָּתַח · פָּתְחָה · פָּתַחְנוּ · פְּתַחְתֶּם · פְּתַחְתֶּן · פָּתְחוּ</span></p>
 <p><b>לַחֲזֹר</b> (retourner) : <span class="he">חָזַרְתִּי · חָזַרְתָּ · חָזַרְתְּ · חָזַר · חָזְרָה · חָזַרְנוּ · חֲזַרְתֶּם · חֲזַרְתֶּן · חָזְרוּ</span></p>
 <p><b>לִרְקֹד</b> (danser) : <span class="he">רָקַדְתִּי · רָקַדְתָּ · רָקַדְתְּ · רָקַד · רָקְדָה · רָקַדְנוּ · רְקַדְתֶּם · רְקַדְתֶּן · רָקְדוּ</span></p>
 <p><b>Mots utiles</b> : <span class="he">מוּל</span> en face de · <span class="he">אֲפִילּוּ</span> même · <span class="he">קְצָת</span> un peu · <span class="he">כָּל כָּךְ</span> tellement.</p>`,
 dialogue:[
 ['','בַּשָּׁבוּעַ שֶׁעָבַר רוֹנִי הָלַךְ לְאוּלְפָּן וְלָמַד עִם נָעָה.','ba-shavoua shéavar Roni halakh le-oulpan ve-lamad im Naama.','La semaine dernière, Roni est allé à l’oulpan et a étudié avec Naama.'],
 ['','בַּשִּׁעוּר הֵם פָּתְחוּ אֶת הַסֵּפֶר, קָרְאוּ, כָּתְבוּ בַּמַּחְבֶּרֶת, וַאֲפִילוּ שָׁמְעוּ קְצָת מוּזִיקָה יִשְׂרְאֵלִית.','ba-shiur hem patkhou et ha-séfer, kar’ou, katvou ba-makhbéret, va-afilou sham’ou ktsat muzika israélit.','En cours ils ont ouvert le livre, lu, écrit dans le cahier, et même écouté un peu de musique israélienne.'],
 ['','בַּמִּסְעָדָה רוֹנִי יָשַׁב עַל יַד הַחַלּוֹן וְנָעָה יָשְׁבָה מוּלוֹ.','ba-misada Roni yashav al yad ha-halon ve-Naama yashva mulo.','Au restaurant, Roni s’est assis près de la fenêtre et Naama en face de lui.'],
 ['','הוּא אָכַל פִּיצָה וְהִיא אָכְלָה סְפָּגֶטִי בְּרוֹטֶב עַגְבָנִיּוֹת.','hou akhal pitsa ve-hi akhla spagéti be-rotév agvaniot.','Il a mangé une pizza et elle des spaghettis sauce tomate.'],
 ['','אַחֲרֵי הָאֲרוּחָה הֵם נָסְעוּ בָּאוֹטוֹבּוּס לַקּוֹלְנוֹעַ לִרְאוֹת סֶרֶט.','aharei ha-aroukha hem nas’ou ba-otobus la-kolnoa lirot séret.','Après le repas ils ont pris le bus pour aller au cinéma voir un film.'],
 ['','הֵם חָזְרוּ הַבַּיְתָה עֲיֵפִים אֲבָל מְרוּצִים.','hem hazrou ha-bayta ayéfim aval merutsim.','Ils sont rentrés fatigués mais satisfaits.']],
 words:[['מַחְבֶּרֶת','makhbéret','cahier'],['מַחְבָּרוֹת','makhbarot','cahiers'],['אֲפִילּוּ','afilou','même'],['קְצָת','ktsat','un peu'],['חַלּוֹן','halon','fenêtre'],['חַלּוֹנוֹת','halonot','fenêtres'],['מוּל','moul','en face de'],['פִּיצָה','pitsa','pizza'],['סְפָּגֶטִי','spagéti','spaghetti'],['רוֹטֶב','rotév','sauce'],['סֶרֶט','séret','film'],['כָּל כָּךְ','kol kakh','tellement']],
 verbs:[
 {inf:'לִרְקֹד',itr:'lirkod',fr:'danser (présent)',f:[['רוֹקֵד','rokéd'],['רוֹקֶדֶת','rokédet'],['רוֹקְדִים','rokdim'],['רוֹקְדוֹת','rokdot']]}],
 phrases:[['אֶתְמוֹל הֵם הָלְכוּ לְסֶרֶט בַּקּוֹלְנוֹעַ.','étmol hem halkhou le-séret ba-kolnoa.','Hier ils sont allés voir un film au cinéma.'],['פָּתַחְתִּי אֶת הַחַלּוֹן.','patahti et ha-halon.','J’ai ouvert la fenêtre.'],['חָזַרְנוּ הַבַּיְתָה עֲיֵפִים.','hazarnou ha-bayta ayéfim.','Nous sommes rentrés fatigués.'],['הִיא רָקְדָה כָּל הָעֶרֶב.','hi rakda kol ha-érev.','Elle a dansé toute la soirée.'],['הוּא יָשַׁב מוּל הַחַלּוֹן.','hou yashav moul ha-halon.','Il s’est assis en face de la fenêtre.'],['הִיא לֹא אָהֲבָה אֶת הַסֶּרֶט כָּל כָּךְ.','hi lo ahava et ha-séret kol kakh.','Elle n’a pas tellement aimé le film.'],['מָה אָהַבְתָּ הֲכִי הַרְבֵּה בְּיִשְׂרָאֵל?','ma ahavta haki harbé be-Israël ?','Qu’est-ce que tu as le plus aimé en Israël ?']],
 fills:[
 {s:'אֶתְמוֹל הֵם ___ לִרְאוֹת סֶרֶט. (לָלֶכֶת)',a:'הָלְכוּ',o:['הָלַךְ','הָלְכָה','הוֹלְכִים'],fr:'Hier ils sont allés voir un film.'},
 {s:'אֲנִי ___ אֶת הַחַלּוֹן. (לִפְתֹּחַ)',a:'פָּתַחְתִּי',o:['פָּתַח','פָּתְחוּ','פּוֹתֵחַ'],fr:'J’ai ouvert la fenêtre.'},
 {s:'הִיא ___ כָּל הָעֶרֶב. (לִרְקֹד)',a:'רָקְדָה',o:['רָקַד','רָקְדוּ','רוֹקֶדֶת'],fr:'Elle a dansé toute la soirée.'},
 {s:'אֲנַחְנוּ ___ הַבַּיְתָה. (לַחֲזֹר)',a:'חָזַרְנוּ',o:['חָזַרְתָּ','חָזְרוּ','חָזַר'],fr:'Nous sommes rentrés à la maison.'},
 {s:'הוּא יָשַׁב ___ הַחַלּוֹן. (en face)',a:'מוּל',o:['לִפְנֵי','אֲפִילּוּ','קְצָת'],fr:'Il s’est assis en face de la fenêtre.'},
 {s:'הִיא מְרוּצָה, אֲבָל הִיא עֲיֵפָה ___ כָּךְ. (tellement)',a:'כָּל',o:['מוּל','קְצָת','אֲפִילּוּ'],fr:'Elle est satisfaite mais tellement fatiguée.'}]},
{id:'l48',n:48,title:'J’ai oublié, ça arrive !',sub:'quitter · oublier · se rappeler · jamais / rien (négation)',
 rule:`<p><b>N’oubliez pas la négation !</b> En hébreu : <span class="he">אַף פַּעַם לֹא</span> (ne… jamais) · <span class="he">שׁוּם דָּבָר</span> / <span class="he">כְּלוּם</span> (rien).</p>
 <p><span class="he">אַף פַּעַם לֹא שָׁמַעְתִּי אוֹתָהּ מְדַבֶּרֶת עִבְרִית.</span> Je ne l’ai jamais entendue parler hébreu.</p>
 <p><span class="he">אֵין שָׁם שׁוּם דָּבָר.</span> Il n’y a rien là-bas.</p>
 <p><span class="he">לֹא אָכַלְתִּי כְּלוּם כָּל הַיּוֹם.</span> Je n’ai rien mangé de la journée.</p>
 <p><b>Passé</b> de <span class="he">לַעֲזֹב</span> : <span class="he">עָזַבְתִּי · עָזַבְתָּ · עָזַבְתְּ · עָזַב · עָזְבָה · עָזַבְנוּ · עֲזַבְתֶּם · עֲזַבְתֶּן · עָזְבוּ</span></p>
 <p><b>לִשְׁכֹּחַ</b> : <span class="he">שָׁכַחְתִּי · שָׁכַחְתָּ · שָׁכַחְתְּ · שָׁכַח · שָׁכְחָה · שָׁכַחְנוּ · שְׁכַחְתֶּם · שְׁכַחְתֶּן · שָׁכְחוּ</span></p>
 <p><b>לִזְכֹּר</b> : <span class="he">זָכַרְתִּי · זָכַרְתָּ · זָכַרְתְּ · זָכַר · זָכְרָה · זָכַרְנוּ · זְכַרְתֶּם · זְכַרְתֶּן · זָכְרוּ</span></p>`,
 dialogue:[
 ['לִיאוֹר','הַיי מִיכָל, אַתְּ יְכוֹלָה לָבוֹא לֶאֱסֹף אוֹתִי הַיּוֹם מֵהָעֲבוֹדָה?','hai Mikhal, at yekhola lavo léésof oti ha-yom me-ha-avoda ?','Salut Mikhal, tu peux venir me chercher au travail aujourd’hui ?'],
 ['מִיכָל','אָסַפְתִּי אוֹתְךָ אֶתְמוֹל. יָצָאתִי מוּקְדָּם מֵהַבַּיִת וַאֲנִי עֲסוּקָה כָּל הַיּוֹם. אַתָּה יָכוֹל לָקַחַת מוֹנִית?','asafti otkha étmol. yatsati mukdam me-ha-bayit va-ani asuka kol ha-yom. ata yakhol lakahat monit ?','Je t’ai récupéré hier. Je suis sortie tôt de la maison et je suis occupée toute la journée. Tu peux prendre un taxi ?'],
 ['לִיאוֹר','בְּסֵדֶר. שָׁכַחְתִּי, זֶה קוֹרֶה!','be-séder. shakhahti, zé koré !','D’accord. J’ai oublié, ça arrive !'],
 ['מִיכָל','אַתָּה תָּמִיד שׁוֹכֵחַ.','ata tamid shokhéakh.','Tu oublies toujours.'],
 ['לִיאוֹר','אַף פַּעַם לֹא שָׁכַחְתִּי יוֹם הוּלֶדֶת שֶׁלָּךְ.','af paam lo shakhahti yom huledet shelakh.','Je n’ai jamais oublié ton anniversaire.'],
 ['מִיכָל','נָכוֹן. אֲנִי זוֹכֶרֶת.','nakhon. ani zokhéret.','C’est vrai. Je m’en souviens.']],
 words:[['מוֹנִית','monit','taxi'],['מוֹנִיּוֹת','moniot','taxis'],['כְּלוּם','klum','rien'],['שׁוּם דָּבָר','shum davar','rien'],['אַף פַּעַם','af paam','jamais'],['נְסִיעָה','nesia','voyage'],['עָסוּק','asouk','occupé'],['עֲסוּקָה','asouka','occupée'],['יוֹם הוּלֶדֶת','yom huledet','anniversaire']],
 verbs:[
 {inf:'לַעֲזֹב',itr:'laazov',fr:'quitter, laisser',f:[['עוֹזֵב','ozév'],['עוֹזֶבֶת','ozévet'],['עוֹזְבִים','ozvim'],['עוֹזְבוֹת','ozvot']]},
 {inf:'לִשְׁכֹּחַ',itr:'lishkoah',fr:'oublier',f:[['שׁוֹכֵחַ','shokhéakh'],['שׁוֹכַחַת','shokhahat'],['שׁוֹכְחִים','shokhhim'],['שׁוֹכְחוֹת','shokhhot']]},
 {inf:'לִזְכֹּר',itr:'lizkor',fr:'se rappeler',f:[['זוֹכֵר','zokhér'],['זוֹכֶרֶת','zokhéret'],['זוֹכְרִים','zokhrim'],['זוֹכְרוֹת','zokhrot']]}],
 phrases:[['שָׁכַחְתִּי, זֶה קוֹרֶה!','shakhahti, zé koré !','J’ai oublié, ça arrive !'],['אַף פַּעַם לֹא שָׁכַחְתִּי.','af paam lo shakhahti.','Je n’ai jamais oublié.'],['לֹא אָכַלְתִּי כְּלוּם כָּל הַיּוֹם.','lo akhalti klum kol ha-yom.','Je n’ai rien mangé de la journée.'],['אֵין שָׁם שׁוּם דָּבָר.','ein sham shum davar.','Il n’y a rien là-bas.'],['עָזַבְנוּ אֶת תֵּל אָבִיב.','azavnou et Tel Aviv.','Nous avons quitté Tel Aviv.'],['אֲנִי זוֹכֵר אוֹתָךְ.','ani zokhér otakh.','Je me souviens de toi.'],['אֶפְשָׁר לָקַחַת מוֹנִית.','efshar lakahat monit.','On peut prendre un taxi.']],
 fills:[
 {s:'אַף פַּעַם ___ שָׁכַחְתִּי. (ne… jamais)',a:'לֹא',o:['אֵין','כְּלוּם','גַּם'],fr:'Je n’ai jamais oublié.'},
 {s:'לֹא אָכַלְתִּי ___ כָּל הַיּוֹם. (rien)',a:'כְּלוּם',o:['תָּמִיד','אֶתְמוֹל','מוּל'],fr:'Je n’ai rien mangé de la journée.'},
 {s:'אֲנִי ___ אֶת תֵּל אָבִיב אֶתְמוֹל. (לַעֲזֹב)',a:'עָזַבְתִּי',o:['עוֹזֵב','עָזַב','עָזְבוּ'],fr:'J’ai quitté Tel Aviv hier.'},
 {s:'הִיא ___ אֶת הַמַּפְתֵּחַ. (לִשְׁכֹּחַ)',a:'שָׁכְחָה',o:['שָׁכַח','שָׁכַחְתִּי','שָׁכְחוּ'],fr:'Elle a oublié la clé.'},
 {s:'אֲנִי ___ אוֹתָךְ מֵהַשָּׁנָה שֶׁעָבְרָה. (se rappeler)',a:'זוֹכֵר',o:['שׁוֹכֵחַ','עוֹזֵב','זוֹכֶרֶת'],fr:'Je me souviens de toi depuis l’année dernière.'},
 {s:'אֵין שָׁם שׁוּם ___.',a:'דָּבָר',o:['פַּעַם','כְּלוּם','מוֹנִית'],fr:'Il n’y a rien là-bas.'}]},
{id:'l49',n:49,title:'Soirée de gala (1)',sub:'récapitulatif des leçons 1 à 24',
 rule:`<p><b>Récap rapide</b> (leçons 1 à 24) :</p>
 <p><b>Pronoms</b> : <span class="he">אֲנִי, אַתָּה, אַתְּ, הוּא, הִיא, אֲנַחְנוּ, אַתֶּם, אַתֶּן, הֵם, הֵן</span></p>
 <p><b>L’article</b> : <span class="he">הַ</span> · dans le/la : <span class="he">בַּ</span> (<span class="he">בְּ + הַ</span>) · <b>c’est / ce sont</b> : <span class="he">זֶה, זֹאת, אֵלֶּה</span></p>
 <p><b>Il y a / il n’y a pas</b> : <span class="he">יֵשׁ / אֵין</span> · <b>avoir</b> : <span class="he">יֵשׁ לִי / אֵין לִי</span></p>
 <p><b>Interrogatifs</b> : <span class="he">מָה, מִי, אֵיפֹה, מָתַי, לָמָּה, כַּמָּה, אֵיךְ, אֵיזֶה</span></p>
 <p><b>Mouvement ou non</b> : <span class="he">אֵיפֹה</span> + verbe statique · <span class="he">לְאָן</span> + verbe de mouvement (<span class="he">הוּא נוֹסֵעַ לְתֵל אָבִיב</span>)</p>
 <p><b>Devoir / pouvoir</b> : <span class="he">צָרִיךְ</span> · <span class="he">יָכוֹל</span> · <b>après</b> : <span class="he">אַחַר כָּךְ, אַחֲרֵי הַ, אַחֲרֵי שֶׁ</span> · <b>que (relatif)</b> : <span class="he">שֶׁ</span></p>
 <p><b>Les jours</b> : <span class="he">יוֹם רִאשׁוֹן, שֵׁנִי, שְׁלִישִׁי, רְבִיעִי, חֲמִישִׁי, שִׁשִּׁי, שַׁבָּת</span></p>
 <p><b>Les mois</b> : <span class="he">יָנוּאָר, פֶבְּרוּאָר, מֶרְץ, אַפְּרִיל, מַאי, יוּנִי, יוּלִי, אוֹגוּסְט, סֶפְּטֶמְבֶּר, אוֹקְטוֹבֶּר, נוֹבֶמְבֶּר, דֶּצֶמְבֶּר</span></p>
 <p><b>Date</b> : <span class="he">אֶחָד בְּאַפְּרִיל</span> · <b>âge</b> : <span class="he">בֶּן / בַּת + כַּמָּה</span> · <b>COD défini</b> : <span class="he">אֶת</span></p>`,
 dialogue:[],
 words:[['רִאשׁוֹן','rishon','premier'],['מַאי','mai','mai'],['מִיָּד','miyad','tout de suite'],['סַבְלָנוּת','savlanout','patience'],['רַעַשׁ','raash','bruit'],['הַרְבֵּה','harbé','beaucoup'],['מְזֻמָּן','mezoumán','espèces'],['מוֹכֵר','mokhér','vendeur'],['קְנִיּוֹת','kniyot','courses'],['דָּג','dag','poisson'],['בָּשָׂר','basar','viande'],['לַחֲזֹר הַבַּיְתָה','lahazor habayta','rentrer à la maison']],
 verbs:[],
 phrases:[['אֲנִי לוֹמֵד עִבְרִית כָּל שָׁבוּעַ.','ani lomed ivrit kol shavoua.','J’apprends l’hébreu toutes les semaines.'],['אֲנַחְנוּ גָּרִים בִּירוּשָׁלַיִם.','anahnou garim bi-Yerushalayim.','Nous habitons à Jérusalem.'],['אֲנִי יָכוֹל לִבְחֹר מוֹנִית.','ani yakhol livhor monit.','Je peux choisir un taxi.'],['אֵיפֹה אַתָּה לוֹמֵד?','éifo ata lomed ?','Où étudies-tu ?'],['לְאָן אַתָּה נוֹסֵעַ?','le-an ata nosea ?','Où vas-tu (en voyage) ?'],['יֵשׁ הַרְבֵּה רַעַשׁ בְּתֵל אָבִיב.','yesh harbé raash be-Tel Aviv.','Il y a beaucoup de bruit à Tel Aviv.'],['אֲנִי צָרִיךְ לָלֶכֶת.','ani tsarikh lalékhet.','Je dois y aller.'],['אֲנִי לֹא יָכוֹל לָבוֹא כִּי יֵשׁ לִי מִבְחָן.','ani lo yakhol lavo ki yesh li mivhan.','Je ne peux pas venir car j’ai un examen.'],['אֶחָד בְּאַפְּרִיל.','ehad be-april.','Le premier avril.'],['הוּא בֶּן עֶשְׂרִים וְאֶחָד.','hou ben esrim ve-ehad.','Il a vingt et un ans.']],
 fills:[
 {s:'הִיא ___ לְתֵל אָבִיב.',a:'נוֹסַעַת',o:['נוֹסֵעַ','נוֹסְעִים','נוֹסְעוֹת'],fr:'Elle part à Tel Aviv.'},
 {s:'יֵשׁ ___ תַּלְמִידִים בַּכִּתָּה. (beaucoup)',a:'הַרְבֵּה',o:['אֶתְמוֹל','מוּל','אֶחָד'],fr:'Il y a beaucoup d’élèves dans la classe.'},
 {s:'___ הַשִּׁעוּר, הֵם שׁוֹתִים קָפֶה.',a:'אַחֲרֵי',o:['אַחַר כָּךְ','אַחֲרֵי שֶׁ','לִפְנֵי שֶׁ'],fr:'Après le cours, ils boivent un café.'},
 {s:'הַמּוֹרָה ___ אֶת הַתַּלְמִידִים עִבְרִית.',a:'מְלַמֶּדֶת',o:['מְלַמֵּד','לוֹמֶדֶת','לוֹמֵד'],fr:'La prof enseigne l’hébreu aux élèves.'},
 {s:'אֲנִי אוֹהֵב ___ חַנָּה.',a:'אֶת',o:['לְ','עִם','מִן'],fr:'J’aime Hana.'},
 {s:'כַּמָּה ___ יֵשׁ בְּתֵל אָבִיב? (habitants)',a:'תּוֹשָׁבִים',o:['דְּבָרִים','חֲלוֹנוֹת','מְכוֹנִיּוֹת'],fr:'Combien d’habitants y a-t-il à Tel Aviv ?'},
 {s:'הַמּוֹכֵר שׁוֹאֵל ___ הֵם רוֹצִים. (combien)',a:'כַּמָּה',o:['לָמָּה','אֵיפֹה','מִי'],fr:'Le vendeur demande combien ils en veulent.'},
 {s:'אֲנִי רוֹאֶה אוֹתָהּ ___ כָּל יוֹם. (presque)',a:'כִּמְעַט',o:['יוֹתֵר','אֲפִילּוּ','בְּלִי'],fr:'Je la vois presque tous les jours.'}]},
{id:'l50',n:50,title:'Soirée de gala (2)',sub:'récapitulatif des leçons 26 à 48',
 rule:`<p><b>Récap rapide</b> (leçons 26 à 48) :</p>
 <p><b>Possession</b> : <span class="he">שֶׁלִּי, שֶׁלְּךָ, שֶׁלּוֹ, שֶׁלָּהּ…</span> · <b>pays/langues</b> : <span class="he">צָרְפַת, צָרְפָתִית, צָרְפָתִי / צָרְפָתִיָּה</span></p>
 <p><b>Saisons</b> : <span class="he">אָבִיב, קַיִץ, סְתָיו, חוֹרֶף</span> · <b>tout / chaque</b> : <span class="he">כָּל</span></p>
 <p><b>État construit (סְמִיכוּת)</b> : <span class="he">גַּן יְלָדִים · אֲרוּחַת בֹּקֶר · תַּפּוּחֵי אֲדָמָה · עוּגוֹת שׁוֹקוֹלָד</span></p>
 <p><b>Ordinaux</b> : <span class="he">רִאשׁוֹן / רִאשׁוֹנָה · שֵׁנִי / שְׁנִיָּה · שְׁלִישִׁי / שְׁלִישִׁית</span> · <b>fois</b> : <span class="he">פַּעֲמַיִם</span></p>
 <p><b>Vêtements/couleurs</b> : <span class="he">בְּגָדִים · נַעֲלַיִם · מִכְנָסַיִם</span> · <span class="he">כָּחוֹל, שָׁחוֹר, כָּתוֹם, וָרוֹד, צָהוֹב, יָרוֹק, סָגוֹל, אָדוֹם</span></p>
 <p><b>אֶת décliné</b> : <span class="he">אוֹתִי, אוֹתְךָ, אוֹתָךְ, אוֹתוֹ, אוֹתָהּ, אוֹתָנוּ, אֶתְכֶם, אֶתְכֶן, אוֹתָם, אוֹתָן</span></p>
 <p><b>Comparatif</b> : <span class="he">יוֹתֵר · פָּחוֹת · הֲכִי · מִדַּי</span> · <b>מִ décliné</b> : <span class="he">מִמֶּנִּי, מִמְּךָ…</span> · <b>עִם décliné</b> : <span class="he">אִתִּי, אִתְּךָ…</span></p>
 <p><b>Passé</b> : racine + <span class="he">-תִּי, -תָּ, -תְּ, —, -ָה, -נוּ, -תֶּם, -תֶּן, -וּ</span> (<span class="he">כָּתַבְתִּי, כָּתַב, כָּתְבָה…</span>)</p>`,
 dialogue:[],
 words:[['אָבִיב','aviv','printemps'],['קַיִץ','kayits','été'],['סְתָיו','stav','automne'],['חוֹרֶף','horef','hiver'],['מְדִינָה','medina','pays, État'],['מָקוֹם','makom','endroit'],['כָּל','kol','tout, chaque'],['פַּעֲמַיִם','paamayim','deux fois'],['חֲמִישִׁי','hamishi','jeudi / cinquième'],['צָרְפָתִית','tsarfatit','français (langue)']],
 verbs:[],
 phrases:[['הַסֵּפֶר שֶׁלִּי, הַדִּירָה שֶׁלּוֹ.','ha-séfer sheli, ha-dira shelo.','Mon livre, son appartement.'],['הִיא מְדַבֶּרֶת עִבְרִית וְצָרְפָתִית.','hi medabéret ivrit ve-tsarfatit.','Elle parle hébreu et français.'],['הַדִּירָה שֶׁלָּהֶם נִמְצֵאת עַל יַד הַיָּם.','ha-dira shelahem nimtsét al yad ha-yam.','Leur appartement se trouve près de la mer.'],['אֲנַחְנוּ לוֹמְדִים אַנְגְּלִית פַּעֲמַיִם בְּשָׁבוּעַ.','anahnou lomdim anglit paamayim be-shavoua.','Nous apprenons l’anglais deux fois par semaine.'],['הִיא אוֹהֶבֶת אֶת הַחֲצָאִית וְקוֹנָה אוֹתָהּ.','hi ohévet et ha-hatsait ve-kona otah.','Elle aime cette jupe et l’achète.'],['מָה שְׁלוֹמְךָ?','ma shlomkha ?','Comment vas-tu ?'],['הוּא יוֹתֵר גָּדוֹל מִמֶּנִּי.','hou yotér gadol mimeni.','Il est plus grand que moi.'],['אֲנִי רוֹצֶה לָלֶכֶת אִתְּךָ.','ani rotsé lalékhet itkha.','Je veux aller avec toi.'],['אֶתְמוֹל הָלַכְתִּי לַיָּם.','étmol halakhti la-yam.','Hier je suis allé à la mer.'],['אַף פַּעַם לֹא שָׁכַחְתִּי.','af paam lo shakhahti.','Je n’ai jamais oublié.']],
 fills:[
 {s:'אֲנִי רוֹצֶה לָלֶכֶת ___ חַנָּה. (avec elle)',a:'אִתָּהּ',o:['אִתּוֹ','אוֹתָהּ','מִמֶּנָּה'],fr:'Je veux aller avec elle.'},
 {s:'הוּא ___ גָּדוֹל מִמֶּנִּי. (plus)',a:'יוֹתֵר',o:['הֲכִי','פָּחוֹת','מִדַּי'],fr:'Il est plus grand que moi.'},
 {s:'אֶתְמוֹל ___ סֵפֶר.',a:'קָרָאתִי',o:['קוֹרֵא','אֶקְרָא','קָרָא'],fr:'Hier j’ai lu un livre.'},
 {s:'הוּא ___ מְאוֹד לִרְאוֹת אֶתְכֶם. (content)',a:'שָׂמֵחַ',o:['שְׂמֵחָה','מִצְטַעֵר','עָסוּק'],fr:'Il est très content de vous voir.'},
 {s:'הִיא מְדַבֶּרֶת עִבְרִית ___. (et français)',a:'וְצָרְפָתִית',o:['וְצָרְפָתִי','וְצָרְפַת','אֶת צָרְפָתִית'],fr:'Elle parle hébreu et français.'},
 {s:'בַּשָּׁנָה ___ הוּא עָזַב אֶת הָעֲבוֹדָה. (dernière)',a:'שֶׁעָבְרָה',o:['שֶׁעָבַר','שֶׁבָּא','שֶׁבָּאָה'],fr:'L’année dernière il a quitté son travail.'},
 {s:'הֵם ___ לַשֻּׁלְחָן. (se sont assis)',a:'יָשְׁבוּ',o:['יָשַׁב','יוֹשְׁבִים','יָשְׁבָה'],fr:'Ils se sont assis à la table.'},
 {s:'הַדִּירָה ___ עַל יַד הַיָּם. (se trouve)',a:'נִמְצֵאת',o:['נִמְצָא','מִתְכּוֹנֶנֶת','נִשְׁאָרִים'],fr:'L’appartement se trouve près de la mer.'}]},
];
const TEST1=[
['Où habites-tu ?','אֵיפֹה אַתָּה גָּר?'],
['Je lis un livre !','אֲנִי קוֹרֵא סֵפֶר!'],
['C’est un livre, c’est un journal, c’est une lettre.','זֶה סֵפֶר, זֶה עִתּוֹן, זֶה מִכְתָּב.'],
['Oui c’est Esther, c’est une élève.','כֵּן, זֹאת אֶסְתֵּר, הִיא תַּלְמִידָה.'],
['Elle étudie l’hébreu dans une classe, elle n’est pas d’Israël.','הִיא לוֹמֶדֶת עִבְרִית בְּכִתָּה, הִיא לֹא מִיִּשְׂרָאֵל.'],
['Les élèves apprennent l’hébreu, ils sont de Tel Aviv.','הַתַּלְמִידִים לוֹמְדִים עִבְרִית, הֵם מִתֵּל אָבִיב.'],
['Yossi, qui sont-ils ? Et qu’est-ce qu’ils écrivent ?','יוֹסִי, מִי הֵם? וּמָה הֵם כּוֹתְבִים?'],
['À Tel Aviv les élèves s’asseyent et lisent un journal.','בְּתֵל אָבִיב הַתַּלְמִידִים יוֹשְׁבִים וְקוֹרְאִים עִתּוֹן.'],
['J’apprends l’hébreu, je suis de Tel Aviv.','אֲנִי לוֹמֵד עִבְרִית, אֲנִי מִתֵּל אָבִיב.'],
['Moi je lis un livre et toi tu écris une lettre à Ruti.','אֲנִי קוֹרֵא סֵפֶר וְאַתָּה כּוֹתֵב מִכְתָּב לְרוּתִי.'],
['D’où es-tu ? Je suis d’Israël.','מֵאֵיפֹה אַתָּה? אֲנִי מִיִּשְׂרָאֵל.'],
['Eux aussi habitent Tel Aviv et apprennent l’hébreu.','גַּם הֵם גָּרִים בְּתֵל אָבִיב וְלוֹמְדִים עִבְרִית.'],
['Où t’assois-tu ?','אֵיפֹה אַתָּה יוֹשֵׁב?'],
['Vous aussi vous écrivez des lettres ?','גַּם אַתֶּם כּוֹתְבִים מִכְתָּבִים?']];
const TEST2=[
['Où es-tu ?','אֵיפֹה אַתָּה?'],
['Tu pars où ? (en avion)','לְאָן אַתָּה טָס?'],
['Je prends le train pour Tel Aviv.','אֲנִי נוֹסֵעַ בְּרַכֶּבֶת לְתֵל אָבִיב.'],
['Jérusalem, c’est une petite ville ?','יְרוּשָׁלַיִם, זֹאת עִיר קְטַנָּה?'],
['Dans l’appartement à Tel Aviv, il y a une table, des chaises et une télé.','בַּדִּירָה בְּתֵל אָבִיב יֵשׁ שֻׁלְחָן, כִּסְאוֹת וְטֶלֶוִיזְיָה.'],
['Le samedi ils ne travaillent pas, ils se reposent.','בְּשַׁבָּת הֵם לֹא עוֹבְדִים, הֵם נָחִים.'],
['Tu écoutes de la musique et elle étudie.','אַתָּה שׁוֹמֵעַ מוּזִיקָה וְהִיא לוֹמֶדֶת.'],
['Dans le jardin il n’y a pas de voitures.','בַּגִּנָּה אֵין מְכוֹנִיּוֹת.'],
['À côté de la table il y a un grand et beau lit.','לְיַד הַשֻּׁלְחָן יֵשׁ מִטָּה גְּדוֹלָה וִיפָה.'],
['De la fenêtre de l’appartement, il voit un beau jardin.','מֵהַחַלּוֹן שֶׁבַּדִּירָה הוּא רוֹאֶה גִּנָּה יָפָה.']];
const TEST4=[
['Nous apprenons l’hébreu à l’oulpan, à Tel Aviv.','אֲנַחְנוּ לוֹמְדִים עִבְרִית בָּאוּלְפָּן בְּתֵל אָבִיב.'],
['Elles se promènent au centre-ville avec des amis.','הֵן מְטַיְּלוֹת בְּמֶרְכַּז הָעִיר עִם חֲבֵרִים.'],
['Où habitez-vous ?','אֵיפֹה אַתֶּם גָּרִים?'],
['Où allez-vous ?','לְאָן אַתֶּם הוֹלְכִים?'],
['Je veux voyager à Paris, mais en train, pas en avion.','אֲנִי רוֹצֶה לִנְסֹעַ לְפָּרִיז, אֲבָל בְּרַכֶּבֶת, לֹא בְּמָטוֹס.'],
['Tu vas au cinéma en voiture ?','אַתָּה נוֹסֵעַ לַקּוֹלְנוֹעַ בִּמְכוֹנִית?'],
['Tu prends le bus aujourd’hui ?','אַתָּה נוֹסֵעַ בָּאוֹטוֹבּוּס הַיּוֹם?'],
['Il n’a pas beaucoup de temps, il travaille ce matin.','אֵין לוֹ הַרְבֵּה זְמַן, הוּא עוֹבֵד הַבֹּקֶר.'],
['Où y a-t-il un café ?','אֵיפֹה יֵשׁ בֵּית קָפֶה?'],
['Elle n’a pas de patience et évidemment elle n’a pas d’amis.','אֵין לָהּ סַבְלָנוּת וְכַמּוּבָן אֵין לָהּ חֲבֵרִים.'],
['Après un mois d’oulpan, il parle bien l’hébreu.','אַחֲרֵי חֹדֶשׁ בָּאוּלְפָּן הוּא מְדַבֵּר עִבְרִית טוֹב.'],
['J’ouvre le livre, je lis le texte, j’écris la leçon.','אֲנִי פּוֹתֵחַ אֶת הַסֵּפֶר, קוֹרֵא אֶת הַטֶּקְסְט וְכוֹתֵב אֶת הַשִּׁיעוּר.']];
const TEST6=[
['Après le cours, je me repose et je déjeune.','אַחֲרֵי הַשִּׁיעוּר אֲנִי נָח וְאוֹכֵל אֲרוּחַת צָהֳרַיִם.'],
['Combien d’élèves dans la classe apprennent l’hébreu ?','כַּמָּה תַּלְמִידִים בַּכִּתָּה לוֹמְדִים עִבְרִית?'],
['Tu vas en voiture au travail ?','אַתָּה נוֹסֵעַ לָעֲבוֹדָה בִּמְכוֹנִית?'],
['Nous avons trois filles et cinq garçons.','יֵשׁ לָנוּ שָׁלוֹשׁ בָּנוֹת וַחֲמִשָּׁה בָּנִים.'],
['Elle ne peut pas venir aujourd’hui, elle est malade.','הִיא לֹא יְכוֹלָה לָבוֹא הַיּוֹם, הִיא חוֹלָה.'],
['Il faut cuisiner ! J’invite dix amis.','צָרִיךְ לְבַשֵּׁל! אֲנִי מַזְמִין עֲשָׂרָה חֲבֵרִים.'],
['Dans mon appartement, j’ai seulement une table mais 4 chaises et 2 lits.','בַּדִּירָה שֶׁלִּי יֵשׁ רַק שֻׁלְחָן אֶחָד אֲבָל יֵשׁ אַרְבָּעָה כִּסְאוֹת וּשְׁתֵּי מִטּוֹת.'],
['Elles doivent rentrer à la maison, ranger et cuisiner.','הֵן צְרִיכוֹת לַחֲזוֹר הַבַּיְתָה, לְסַדֵּר וּלְבַשֵּׁל.'],
['Elle doit se dépêcher d’acheter du poisson, des légumes et de la viande.','הִיא צְרִיכָה לְהִזְדָּרֵז לִקְנוֹת דָּגִים, יְרָקוֹת וּבָשָׂר.'],
['Quelle ville aimes-tu le plus ?','אֵיזוֹ עִיר אַתָּה הֲכִי אוֹהֵב?']];
const TEST8=[
['J’ai 28 ans mais elle en a 25.','אֲנִי בֶּן עֶשְׂרִים וּשְׁמוֹנֶה וְהִיא בַּת עֶשְׂרִים וְחָמֵשׁ.'],
['Cinq élèves ne peuvent pas venir aujourd’hui en classe.','חֲמִשָּׁה תַּלְמִידִים לֹא יְכוֹלִים לָבוֹא הַיּוֹם לַכִּתָּה.'],
['Dans le jardin, il y a 15 filles et 14 garçons.','בַּגִּנָּה יֵשׁ חָמֵשׁ עֶשְׂרֵה בָּנוֹת וְאַרְבָּעָה עָשָׂר בָּנִים.'],
['Je n’ai que 52 shekels.','יֵשׁ לִי רַק חֲמִשִּׁים וּשְׁנַיִם שְׁקָלִים.'],
['Au marché, mamie achète 3 kg de tomates.','בַּשּׁוּק סַבְתָּא קוֹנָה שְׁלוֹשָׁה קִילוֹ עַגְבָנִיּוֹת.'],
['La pastèque ne coûte que 5 shekels.','הָאֲבַטִּיחַ עוֹלֶה רַק חֲמִשָּׁה שְׁקָלִים.'],
['Ils doivent payer 76 shekels en tout.','הֵם צְרִיכִים לְשַׁלֵּם שִׁבְעִים וְשִׁשָּׁה שְׁקָלִים סַךְ הַכֹּל.'],
['Ils ne peuvent pas payer, ils n’ont pas d’espèces.','הֵם לֹא יְכוֹלִים לְשַׁלֵּם, אֵין לָהֶם מְזוּמָּן.']];
const TEST9=[
['Ils rentrent à l’hôtel et montent au 7ᵉ étage.','הֵם חוֹזְרִים לְבֵית הַמָּלוֹן וְעוֹלִים לַקּוֹמָה הַשְּׁבִיעִית.'],
['C’est la deuxième fois que je rencontre Daniel.','זֹאת הַפַּעַם הַשְּׁנִיָּה שֶׁאֲנִי פּוֹגֵשׁ אֶת דָּנִיאֵל.'],
['Elle chante tous les dimanches matin.','הִיא שָׁרָה כָּל יוֹם רִאשׁוֹן בַּבֹּקֶר.'],
['Je veux photographier la ville deux fois par semaine.','אֲנִי רוֹצֶה לְצַלֵּם אֶת הָעִיר פַּעֲמַיִם בַּשָּׁבוּעַ.'],
['Elle me dit que la robe est belle.','הִיא אוֹמֶרֶת לִי שֶׁהַשִּׂמְלָה יָפָה.'],
['On peut s’asseoir ici ?','אֶפְשָׁר לָשֶׁבֶת כָּאן?'],
['Non, ce n’est pas possible de s’asseoir ici.','לֹא, אִי אֶפְשָׁר לָשֶׁבֶת פֹּה.'],
['Les enfants veulent dire quelque chose à leurs parents.','הַיְלָדִים רוֹצִים לְהַגִּיד מַשֶּׁהוּ לַהוֹרִים שֶׁלָּהֶם.'],
['Ils commencent à travailler au neuvième étage.','הֵם מַתְחִילִים לַעֲבוֹד בַּקּוֹמָה הַתְּשִׁיעִית.'],
['Quelqu’un veut apprendre le français.','מִישֶׁהוּ רוֹצֶה לִלְמֹד צָרְפָתִית.']];

const TEST12=[
['Hier, je me suis assis près de la fenêtre.','אֶתְמוֹל יָשַׁבְתִּי עַל יַד הַחַלּוֹן.'],
['Avez-vous ouvert vos cahiers ?','פְּתַחְתֶּם אֶת הַמַּחְבָּרוֹת שֶׁלָּכֶם?'],
['Nous avons aimé la soupe.','אָהַבְנוּ אֶת הַמָּרָק.'],
['Avec qui es-tu allé danser avant-hier ?','עִם מִי הָלַכְתָּ לִרְקֹד שִׁלְשׁוֹם?'],
['Elle m’a aidé à déménager.','הִיא עָזְרָה לִי לַעֲבוֹר דִּירָה.'],
['J’ai été heureuse de vous voir.','שָׂמַחְתִּי לִרְאוֹת אֶתְכֶם.'],
['Ils sont rentrés tard à la maison.','הֵם חָזְרוּ הַבַּיְתָה מְאוּחָר.'],
['Il a envoyé une lettre hier.','הוּא שָׁלַח מִכְתָּב אֶתְמוֹל.'],
['Elle a vendu sa voiture.','הִיא מָכְרָה אֶת הָרֶכֶב שֶׁלָּהּ.'],
['Nous avons étudié ensemble.','לָמַדְנוּ בְּיַחַד.']];

const TEST13=[
['Nous habitons à Jérusalem.','אֲנַחְנוּ גָּרִים בִּירוּשָׁלַיִם.'],
['J’apprends l’hébreu toutes les semaines.','אֲנִי לוֹמֵד עִבְרִית כָּל שָׁבוּעַ.'],
['Où étudies-tu ?','אֵיפֹה אַתָּה לוֹמֵד?'],
['Il n’y a pas de livres dans la classe.','אֵין סְפָרִים בַּכִּתָּה.'],
['Il y a beaucoup de bruit à Tel Aviv.','יֵשׁ הַרְבֵּה רַעַשׁ בְּתֵל אָבִיב.'],
['Je dois y aller.','אֲנִי צָרִיךְ לָלֶכֶת.'],
['Il a vingt et un ans.','הוּא בֶּן עֶשְׂרִים וְאֶחָד.'],
['Le premier avril.','אֶחָד בְּאַפְּרִיל.'],
['Il achète de la viande pour Chabbat.','הוּא קוֹנֶה בָּשָׂר לְשַׁבָּת.'],
['La prof enseigne l’hébreu aux élèves.','הַמּוֹרָה מְלַמֶּדֶת אֶת הַתַּלְמִידִים עִבְרִית.']];
const TEST14=[
['Mon livre, ton appartement.','הַסֵּפֶר שֶׁלִּי, הַדִּירָה שֶׁלְּךָ.'],
['Elle parle hébreu et français.','הִיא מְדַבֶּרֶת עִבְרִית וְצָרְפָתִית.'],
['Leur appartement se trouve près de la mer.','הַדִּירָה שֶׁלָּהֶם נִמְצֵאת עַל יַד הַיָּם.'],
['Je veux aller avec toi.','אֲנִי רוֹצֶה לָלֶכֶת אִתְּךָ.'],
['Il est plus grand que moi.','הוּא יוֹתֵר גָּדוֹל מִמֶּנִּי.'],
['Hier, je suis allé à la mer.','אֶתְמוֹל הָלַכְתִּי לַיָּם.'],
['Je n’ai jamais oublié.','אַף פַּעַם לֹא שָׁכַחְתִּי.'],
['Comment vas-tu ?','מָה שְׁלוֹמְךָ?'],
['Est-il possible d’avoir la carte ?','אֶפְשָׁר לְקַבֵּל תַּפְרִיט?'],
['Ça vaut la peine d’aller à ce restaurant.','כְּדַאי לָלֶכֶת לַמִּסְעָדָה הַזֹּאת.']];

const TESTS={1:TEST1,2:TEST2,4:TEST4,6:TEST6,8:TEST8,9:TEST9,12:TEST12,13:TEST13,14:TEST14};
const MODULES=[
 {n:1,t:'Se présenter',lessons:['l1','l2'],test:true},
 {n:2,t:'Habiter et se déplacer',lessons:['l4','l5'],test:true},
 {n:3,t:'Sortir en ville',lessons:['l7','l8','l9']},
 {n:4,t:'Ma journée',lessons:['l10','l11','l12'],test:true},
 {n:5,t:'Poser des questions, parler de soi',lessons:['l15','l16','l17']},
 {n:6,t:'Inviter, compter, être malade',lessons:['l18','l19','l20'],test:true},
 {n:7,t:'Âge, famille, appartenance',lessons:['l23','l26','l27']},
 {n:8,t:'Au marché et au quotidien',lessons:['l24','l28','l29','l30'],test:true},
 {n:9,t:'Vêtements, couleurs, verbes utiles',lessons:['l31','l32','l33','l35'],test:true},
 {n:10,t:'Se retrouver, comparer, demander',lessons:['l36','l37','l38','l39','l40']},
 {n:11,t:'Restaurant, animaux, examen',lessons:['l41','l42','l43','l44']},
 {n:12,t:'Passons au passé',lessons:['l45','l46','l48'],test:true},
 {n:13,t:'Soirée de gala (1)',lessons:['l49'],test:true},
 {n:14,t:'Soirée de gala (2)',lessons:['l50'],test:true}];
const FICHES=[{"id": "aeroport", "cat": "Voyage et démarches", "title": "L'arrivée à l'aéroport", "he": "בִּנְמַל הַתְּעוּפָה", "sections": [{"t": "Contrôle des passeports", "tr": "b'dikate darkonime", "items": [{"fr": "voici mon passeport", "tr": "hiné hadarkone shéli", "he": "הִנֵּה הַדַּרְכּוֹן שֶׁלִּי"}, {"fr": "je resterai", "tr": "ésha'ère", "he": "אֶשָּׁאֵר"}, {"fr": "quelques jours", "tr": "kama yamime", "he": "כַּמָּה יָמִים"}, {"fr": "une semaine", "tr": "shavouâ", "he": "שָׁבוּעַ"}, {"fr": "deux semaines", "tr": "sh'vouâyime", "he": "שְׁבוּעַיִם"}, {"fr": "un mois", "tr": "h'odèshe", "he": "חֹדֶשׁ"}, {"fr": "je ne sais pas encore", "tr": "ani ôde lo yodéâ", "he": "אֲנִי עוֹד לֹא יוֹדֵעַ"}, {"fr": "je suis ici en vacances", "tr": "ani kane béh'ouf'sha", "he": "אֲנִי כָּאן בְּחֻפְשָׁה"}, {"fr": "je suis ici pour affaires", "tr": "ani po lé'âssakime", "he": "אֲנִי פֹּה לַעֲסָקִים"}]}, {"t": "Douane", "tr": "mékhèsse", "items": [{"fr": "je n'ai rien à déclarer", "tr": "eyne li ma léhatsire", "he": "אֵין לִי מָה לְהַצְהִיר"}, {"fr": "j'ai…", "tr": "yeshe li", "he": "יֵשׁ לִי…"}, {"fr": "un paquet de cigarettes", "tr": "h'avilate sigaryote", "he": "חֲבִילַת סִיגַרְיּוֹת"}, {"fr": "une bouteille de vin", "tr": "bak'bouk yayine", "he": "בַּקְבּוּק יַיִן"}, {"fr": "une bouteille de whisky", "tr": "bak'bouk viski", "he": "בַּקְבּוּק וִיסְקִי"}, {"fr": "c'est pour un usage privé", "tr": "zé lèshimoushe ishi", "he": "זֶה לְשִׁמּוּשׁ אִישִׁי"}, {"fr": "c'est un cadeau", "tr": "zo matana", "he": "זוֹ מַתָּנָה"}]}, {"t": "Valise", "tr": "miz'vada", "items": [{"fr": "voici ma valise", "tr": "hiné hamiz'vada shéli", "he": "הִנֵּה הַמִּזְוָדָה שֶׁלִּי"}, {"fr": "mon sac !", "tr": "hatike shéli", "he": "הַתִּיק שֶׁלִּי"}, {"fr": "prenez mes bagages", "tr": "k'h'ou ète hamiz'vadote shéli", "he": "קְחוּ אֶת הַמִּזְוָדוֹת שֶׁלִּי"}, {"fr": "au bus", "tr": "la'otobousse", "he": "לָאוֹטוֹבּוּס"}, {"fr": "au vestiaire", "tr": "lamèl'tah'a", "he": "לַמֶּלְתָּחָה"}, {"fr": "jusqu'au taxi", "tr": "lamonite", "he": "לַמּוֹנִית"}]}, {"t": "Change", "tr": "hamara", "items": [{"fr": "Où est l'agence bancaire ?", "tr": "eyfo snife haban'k ?", "he": "אֵיפֹה סְנִיף הַבַּנְק?"}, {"fr": "je veux changer", "tr": "ani rotsé lifrote", "he": "אֲנִי רוֹצֶה לִפְרֹט"}, {"fr": "des euros", "tr": "eyro", "he": "אֵירוֹ"}, {"fr": "des dollars", "tr": "dolarime", "he": "דּוֹלָרִים"}, {"fr": "des shekels", "tr": "sh'kalime", "he": "שְׁקָלִים"}, {"fr": "des devises étrangères", "tr": "mat'béâ h'outs", "he": "מַטְבֵּעַ חוּץ"}]}, {"t": "Où est… ?", "tr": "eyfo ?", "items": [{"fr": "où se trouve… ?", "tr": "eyfo nim'tsa ?", "he": "אֵיפֹה נִמְצָא?"}, {"fr": "les renseignements", "tr": "hamodiîne", "he": "הַמּוֹדִיעִין"}, {"fr": "le kiosque à journaux", "tr": "doukhane haîtonime", "he": "דּוּכַן הָעִתּוֹנִים"}, {"fr": "le magasin hors-taxe", "tr": "h'anoute p'toura mimasse", "he": "חֲנוּת פְּטוּרָה מִמַּס"}, {"fr": "le duty free", "tr": "hadiouty fri", "he": "הַדְּיוּטִי פְרִי"}, {"fr": "la cafétéria", "tr": "hakafitérya", "he": "הַקָּפִטֶרְיָה"}, {"fr": "le restaurant", "tr": "hamiss'âda", "he": "הַמִּסְעָדָה"}, {"fr": "la pharmacie", "tr": "bète hamirkah'ate", "he": "בֵּית הַמִּרְקַחַת"}, {"fr": "comment arriver ?", "tr": "ekhe léhaguiya", "he": "אֵיךְ לְהַגִּיעַ?"}, {"fr": "au centre-ville", "tr": "lémerkaze haîre", "he": "לִמְרְכַּז הָעִיר"}, {"fr": "il y a un bus pour la ville", "tr": "yèshe otobousse laïre", "he": "יֵשׁ אוֹטוֹבּוּס לָעִיר"}, {"fr": "où y a-t-il un taxi ?", "tr": "eyfo yèshe monite ?", "he": "אֵיפֹה יֵשׁ מוֹנִית?"}, {"fr": "où louer une voiture ?", "tr": "eyfo léhas'kire mékhonite ?", "he": "אֵיפֹה לְהַשְׂכִּיר מְכוֹנִית?"}]}, {"t": "Réservation d'hôtel", "tr": "haz'manate batey malone", "items": [{"fr": "pouvez-vous me réserver une chambre ?", "tr": "toukhal léhazmine li h'édère ?", "he": "תּוּכַל לְהַזְמִין לִי חֶדֶר?"}, {"fr": "au centre-ville", "tr": "bémerkaze haîre", "he": "בְּמֶרְכַּז הָעִיר"}, {"fr": "près de la gare", "tr": "karove latah'ana", "he": "קָרוֹב לַתַּחֲנָה"}, {"fr": "une chambre à un lit", "tr": "h'édère lèyah'ide", "he": "חֶדֶר לְיָחִיד"}, {"fr": "une chambre pour deux", "tr": "h'édère zougui", "he": "חֶדֶר זוּגִי"}, {"fr": "où se trouve l'hôtel ?", "tr": "eyfo nim'tsa hamalone ?", "he": "אֵיפֹה נִמְצָא הַמָּלוֹן?"}, {"fr": "Avez-vous un plan ?", "tr": "yèshe lekha mapa ?", "he": "יֵשׁ לְךָ מַפָּה?"}]}]}, {"id": "poste", "cat": "Voyage et démarches", "title": "La poste", "he": "הַדּוֹאַר", "sections": [{"t": "Le courrier", "items": [{"fr": "l'aérogramme", "he": "אִגֶּרֶת אֲוִיר", "tr": "igeret avir"}, {"fr": "Les messages de félicitation", "he": "אִגְּרוֹת בְּרָכָה", "tr": "igrote brakha"}, {"fr": "Le timbre", "he": "בּוּל", "tr": "bul"}, {"fr": "Le bureau de poste", "he": "בֵּית דּוֹאַר", "tr": "beth doar"}, {"fr": "La carte postale", "he": "גְּלוּיָה", "tr": "gluya"}, {"fr": "La poste aérienne", "he": "דּוֹאַר אֲוִיר", "tr": "doar avir"}, {"fr": "Le service des colis", "he": "דּוֹאַר חֲבִילוֹת", "tr": "doar h'avilot"}, {"fr": "Le bureau des postes central", "he": "דּוֹאַר מֶרְכָּזִי", "tr": "doar merkazi"}, {"fr": "La poste ambulante", "he": "דּוֹאַר נָע", "tr": "doar na"}, {"fr": "La poste militaire", "he": "דּוֹאַר צְבָאִי", "tr": "doar tsvaï"}, {"fr": "La poste ordinaire", "he": "דּוֹאַר רָגִיל", "tr": "doar ragil"}, {"fr": "Le courrier recommandé", "he": "דּוֹאַר רָשׁוּם", "tr": "doar rashum"}, {"fr": "Le facteur", "he": "דַּוָּר", "tr": "davar"}, {"fr": "L'invitation", "he": "הַזְמָנָה", "tr": "hazmana"}, {"fr": "Le colis, le paquet", "he": "חֲבִילָה", "tr": "h'avila"}, {"fr": "Le tampon (cachet)", "he": "חוֹתֶמֶת", "tr": "h'otemet"}, {"fr": "Le formulaire", "he": "טוֹפֶס", "tr": "tofes"}, {"fr": "L'adresse", "he": "כְּתוֹבֶת", "tr": "ktovet"}, {"fr": "Le télégramme", "he": "מִבְרָק", "tr": "mivrak"}, {"fr": "Le télégramme de félicitation", "he": "מִבְרַק בְּרָכָה", "tr": "mivrak brakha"}, {"fr": "L'expéditeur", "he": "שׁוֹלֵחַ", "tr": "shole'ah"}, {"fr": "La lettre", "he": "מִכְתָּב", "tr": "mikhtav"}, {"fr": "La lettre urgente", "he": "מִכְתָּב דָּחוּף", "tr": "mikhtav dah'uf"}, {"fr": "La lettre de retour", "he": "מִכְתָּב חוֹזֵר", "tr": "mikhtav h'ozer"}, {"fr": "La lettre officielle", "he": "מִכְתָּב רִשְׁמִי", "tr": "mikhtav rishmi"}, {"fr": "L'enveloppe", "he": "מַעֲטָפָה", "tr": "maâtafa"}, {"fr": "L'adresse (officielle)", "he": "מַעַן", "tr": "ma'ân"}, {"fr": "Le poids", "he": "מִשְׁקָל", "tr": "mishkal"}, {"fr": "Le ministère de la télécommunication", "he": "מִשְׂרַד הַתִּקְשׁוֹרֶת", "tr": "misrad hatikshoret"}, {"fr": "Boîte postale (BP)", "he": "תֵּבַת דּוֹאַר (ת\"ד)", "tr": "tevat doar"}]}, {"t": "Expressions courantes", "items": [{"fr": "Cordialement", "he": "בִּבְרָכָה", "tr": "bivrakha"}, {"fr": "Respectueusement", "he": "בְּכָבוֹד רַב", "tr": "b'kavod rav"}, {"fr": "L'objet", "he": "הַנִּדּוֹן", "tr": "hanidone"}, {"fr": "La signature", "he": "חֲתִימָה", "tr": "h'atima"}, {"fr": "À l'attention de", "he": "לִכְבוֹד", "tr": "likhvod"}, {"fr": "De (expéditeur)", "he": "מֵאֵת", "tr": "m'ete"}, {"fr": "Bien à vous", "he": "שֶׁלְּךָ בִּידִידוּת", "tr": "shelkha b'yedidut"}, {"fr": "Bonjour (courrier formel)", "he": "שָׁלוֹם רַב", "tr": "shalom rav"}]}, {"t": "Verbes", "items": [{"fr": "Correspondre", "he": "לְהִתְכַּתֵּב", "tr": "lehitkatev"}, {"fr": "Écrire", "he": "לִכְתּוֹב", "tr": "likhtov"}, {"fr": "Remplir", "he": "לְמַלֵּא", "tr": "lemale"}, {"fr": "Remettre", "he": "לִמְסוֹר", "tr": "limsor"}, {"fr": "Recevoir", "he": "לְקַבֵּל", "tr": "lekabel"}, {"fr": "Envoyer", "he": "לִשְׁלוֹחַ", "tr": "lishlo'ah"}]}]}];
const PDFS={1:'pdf/lecon-01.pdf',2:'pdf/lecon-02.pdf',3:'pdf/lecon-03.pdf',4:'pdf/lecon-04.pdf',5:'pdf/lecon-05.pdf',6:'pdf/lecon-06.pdf',7:'pdf/lecon-07.pdf',8:'pdf/lecon-08.pdf',9:'pdf/lecon-09.pdf',10:'pdf/lecon-10.pdf',11:'pdf/lecon-11.pdf',12:'pdf/lecon-12.pdf',13:'pdf/lecon-13.pdf',14:'pdf/lecon-14.pdf',15:'pdf/lecon-15.pdf',16:'pdf/lecon-16.pdf',17:'pdf/lecon-17.pdf',18:'pdf/lecon-18.pdf',19:'pdf/lecon-19.pdf',20:'pdf/lecon-20.pdf',21:'pdf/lecon-21.pdf',22:'pdf/lecon-22.pdf',23:'pdf/lecon-23.pdf',24:'pdf/lecon-24.pdf',25:'pdf/lecon-25.pdf',26:'pdf/lecon-26.pdf',27:'pdf/lecon-27.pdf',28:'pdf/lecon-28.pdf',29:'pdf/lecon-29.pdf',30:'pdf/lecon-30.pdf',31:'pdf/lecon-31.pdf',32:'pdf/lecon-32.pdf',33:'pdf/lecon-33.pdf',34:'pdf/lecon-34.pdf',35:'pdf/lecon-35.pdf',36:'pdf/lecon-36.pdf',37:'pdf/lecon-37.pdf',38:'pdf/lecon-38.pdf',39:'pdf/lecon-39.pdf',40:'pdf/lecon-40.pdf',41:'pdf/lecon-41.pdf',42:'pdf/lecon-42.pdf',43:'pdf/lecon-43.pdf',44:'pdf/lecon-44.pdf',45:'pdf/lecon-45.pdf',46:'pdf/lecon-46.pdf',47:'pdf/lecon-47.pdf',48:'pdf/lecon-48.pdf',49:'pdf/lecon-49.pdf',50:'pdf/lecon-50.pdf'};
const pdfUrl=n=>PDFS[n]||'';
const PDF_TITLES=new Proxy({34:'Petit test',47:'Petit examen au passé'},{get:(o,k)=>{const n=+k;if(o[n])return'Leçon '+n+' · '+o[n];const L=(typeof LESSONS!=='undefined')&&LESSONS.find(x=>x.n===n);return'Leçon '+n+(L?' · '+L.title:'')}});
const CATS_SOON=[];

