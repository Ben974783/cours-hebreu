/* « Mes premiers mots avec Noa » : données (V105). Chargé à la demande (paquet « mots »), jamais au démarrage.
   Aucun second dictionnaire : `ref` désigne l'entrée de vocabulaire déjà présente dans l'application ; seul un mot absent est enregistré ici.
   Sources : Pealim, consulté le 25/12/2026 (voyelles, genre, pluriel). Aucune relecture par un expert natif. Détails : docs/corpus-mots.md */
/* types de construction : dit (c'est…), veux, ai (j'ai), ou (où est), fem (accord féminin), moi (je…), elle */
const MOTS_UNIVERS=[
 {id:'food',t:'Nourriture et boissons',scene:'La cuisine',fond:'cuisine',ph:['dit','veux','ou'],dial:'veux'},
 {id:'home',t:'Objets de la maison',scene:'Le salon',fond:'salon',ph:['dit','ai','ou'],dial:'ai'},
 {id:'family',t:'Famille et personnes',scene:'Le repas de famille',fond:'repas',ph:['dit','ai','ou'],dial:'qui'},
 {id:'animals',t:'Animaux',scene:'À la ferme et ailleurs',fond:'pre',ph:['dit','ai','ou'],dial:'ai'},
 {id:'colors',t:'Couleurs',scene:'L’atelier de peinture',fond:'salon',ph:['dit','fem'],dial:'couleur'},
 {id:'body',t:'Corps humain',scene:'Chez le médecin',fond:'salon',ph:['dit','ou'],dial:'quoi'},
 {id:'places',t:'Lieux et déplacements',scene:'La rue',fond:'rue',ph:['dit','ou'],dial:'quoi'},
 {id:'actions',t:'Actions quotidiennes',scene:'Au café',fond:'repas',ph:['dit','moi','elle'],dial:'fais'}];
const PEALIM='https://www.pealim.com/dict/';
/* he : avec voyelles · tr : phonétique · fr : traduction · g : genre · pl : pluriel utile [hébreu, phonétique] · art : avec l'article « le / la »
   dit : phrase d'exemple [hébreu, phonétique, français] · src : fiche Pealim · doute : ce qui reste à confirmer */
const MOTS={food:[
 {k:'lehem',le:'le pain',ref:'d6-w2',he:'לֶחֶם',tr:'lèkhèm',fr:'pain',un:'du pain',g:'m',art:['הַלֶּחֶם','ha-lèkhèm'],dit:['זֶה לֶחֶם.','zé lèkhèm','C’est du pain.'],src:'',doute:'fiche Pealim consultée en recherche seulement (genre) ; pluriel non proposé'},
 {k:'mayim',le:'l’eau',ref:'d2-w4',he:'מַיִם',tr:'mayim',fr:'eau',un:'de l’eau',g:'m',plur:1,art:['הַמַּיִם','ha-mayim'],dit:['יֵשׁ לִי מַיִם.','yesh li mayim','J’ai de l’eau.'],src:'4270-mayim/',note:'Toujours au pluriel en hébreu.'},
 {k:'halav',le:'le lait',ref:'d6-w3',he:'חָלָב',tr:'’halav',fr:'lait',un:'du lait',g:'m',art:['הֶחָלָב','hè-’halav'],dit:['זֶה חָלָב.','zé ’halav','C’est du lait.'],src:'5859-chalav/'},
 {k:'tapuah',le:'la pomme',ref:'l10-w0',he:'תַּפּוּחַ',tr:'tapouah’',fr:'pomme',un:'une pomme',g:'m',pl:['תַּפּוּחִים','tapou’him'],art:['הַתַּפּוּחַ','ha-tapouah’'],dit:['זֶה תַּפּוּחַ.','zé tapouah’','C’est une pomme.'],src:'4811-tapuach/',note:'Masculin en hébreu, féminin en français.'},
 {k:'banana',le:'la banane',ref:'l24-w12',he:'בָּנָנָה',tr:'banana',fr:'banane',un:'une banane',g:'f',pl:['בָּנָנוֹת','bananot'],art:['הַבָּנָנָה','ha-banana'],dit:['זֹאת בָּנָנָה.','zot banana','C’est une banane.'],src:'6339-banana/'},
 {k:'beitsa',le:'l’œuf',ref:'vocapessah-0-4',he:'בֵּיצָה',tr:'bètsa',fr:'œuf',un:'un œuf',g:'f',pl:['בֵּיצִים','bètsim'],art:['הַבֵּיצָה','ha-bètsa'],dit:['זֹאת בֵּיצָה.','zot bètsa','C’est un œuf.'],src:'5944-beitza/',note:'Féminin, mais son pluriel finit par ־ִים.'},
 {k:'gvina',le:'le fromage',ref:'l24-w19',he:'גְּבִינָה',tr:'guevina',fr:'fromage',un:'du fromage',g:'f',pl:['גְּבִינוֹת','guevinot'],art:['הַגְּבִינָה','ha-guevina'],dit:['זֹאת גְּבִינָה.','zot guevina','C’est du fromage.'],src:'2814-gvina/',note:'Féminin en hébreu, masculin en français.'},
 {k:'orez',le:'le riz',he:'אֹרֶז',tr:'orèz',fr:'riz',un:'du riz',g:'m',art:['הָאֹרֶז','ha-orèz'],dit:['זֶה אֹרֶז.','zé orèz','C’est du riz.'],src:'5968-orez/',note:'Sans voyelles, on écrit souvent אורז.'},
 {k:'agvaniya',le:'la tomate',ref:'l24-w8',he:'עַגְבָנִיָּה',tr:'agvaniya',fr:'tomate',un:'une tomate',g:'f',pl:['עַגְבָנִיּוֹת','agvaniyot'],art:['הָעַגְבָנִיָּה','ha-agvaniya'],dit:['זֹאת עַגְבָנִיָּה.','zot agvaniya','C’est une tomate.'],src:'7522-agvaniya/'},
 {k:'kafe',le:'le café',ref:'d6-w0',he:'קָפֶה',tr:'kafé',fr:'café',un:'du café',g:'m',art:['הַקָּפֶה','ha-kafé'],dit:['זֶה קָפֶה.','zé kafé','C’est du café.'],src:'5319-kafe/',doute:'genre masculin d’usage : la fiche consultée ne l’indique pas'}]};
/* Dessins originaux provisoires (créés pour l'application). Une photo déposée dans MOTS_PHOTOS les remplace : voir docs/mots-photos.md. */
const MOTS_PHOTOS={};
const MOTS_DESSINS={
 lehem:'<path d="M14 46c-6-4-6-20 10-22 8-8 24-8 32 0 16 2 16 18 10 22v22a5 5 0 0 1-5 5H19a5 5 0 0 1-5-5z" fill="#D99A52" stroke="#8A5524" stroke-width="3"/><path d="M28 34l6 8M42 32l6 8M55 35l4 6" stroke="#8A5524" stroke-width="3" stroke-linecap="round"/>',
 mayim:'<path d="M22 14h36l-5 54a5 5 0 0 1-5 4H32a5 5 0 0 1-5-4z" fill="#EEF6FB" stroke="#5A7A8C" stroke-width="3"/><path d="M25 34c8-5 14 4 30-1l-3 35a3 3 0 0 1-3 2H31a3 3 0 0 1-3-2z" fill="#5BB3E4"/>',
 halav:'<path d="M26 28l8-14h14l8 14v42a3 3 0 0 1-3 3H29a3 3 0 0 1-3-3z" fill="#FFF" stroke="#4C5F78" stroke-width="3"/><path d="M26 40h30v18H26z" fill="#8FC1EA"/><path d="M41 43c6 7 6 11 0 11s-6-4 0-11z" fill="#FFF"/><path d="M34 14h14v7H34z" fill="#8FC1EA" stroke="#4C5F78" stroke-width="3"/>',
 tapuah:'<path d="M40 26c14-10 30 2 27 20-3 17-14 30-27 23-13 7-24-6-27-23-3-18 13-30 27-20z" fill="#D8363A" stroke="#8E1F24" stroke-width="3"/><path d="M40 26c0-8 2-12 6-15" fill="none" stroke="#6B4423" stroke-width="4" stroke-linecap="round"/><path d="M45 18c6-8 14-7 17-4-4 8-12 9-17 4z" fill="#4E9A43"/>',
 banana:'<path d="M62 14c8 30-14 56-48 48-4-1-4-6 0-7 24 0 38-16 39-40 0-4 8-5 9-1z" fill="#F6CE3C" stroke="#A87F0E" stroke-width="3" stroke-linejoin="round"/><path d="M54 14l8-2" stroke="#6B4F10" stroke-width="5" stroke-linecap="round"/>',
 beitsa:'<path d="M40 10c14 0 26 26 26 39 0 16-11 25-26 25S14 65 14 49c0-13 12-39 26-39z" fill="#F4DFC0" stroke="#A88455" stroke-width="3"/><path d="M28 34c2-7 5-11 9-13" fill="none" stroke="#FFF" stroke-width="5" stroke-linecap="round"/>',
 gvina:'<path d="M8 46l48-28c10 4 16 14 16 26v24H8z" fill="#F7C948" stroke="#A8790E" stroke-width="3" stroke-linejoin="round"/><path d="M8 46h64" stroke="#A8790E" stroke-width="3"/><circle cx="24" cy="57" r="5" fill="#D79E1F"/><circle cx="46" cy="59" r="7" fill="#D79E1F"/><circle cx="62" cy="55" r="3.5" fill="#D79E1F"/><circle cx="48" cy="36" r="4" fill="#D79E1F"/>',
 orez:'<path d="M12 42h56c0 18-12 30-28 30S12 60 12 42z" fill="#3E6D9C" stroke="#24466A" stroke-width="3"/><path d="M14 42c2-16 14-24 26-24s24 8 26 24z" fill="#FFFDF4" stroke="#B9AF93" stroke-width="3"/><path d="M28 32l4-3M40 27l5 1M50 33l4 3M34 37l5 1M46 38l4-3M23 39l4-2" stroke="#B9AF93" stroke-width="3" stroke-linecap="round"/>',
 agvaniya:'<circle cx="40" cy="47" r="27" fill="#E5432F" stroke="#96251A" stroke-width="3"/><path d="M40 24l-12-5 6 9-12 4 14 2 4 8 4-8 14-2-12-4 6-9z" fill="#3F8A3A"/><path d="M40 22V13" stroke="#3F8A3A" stroke-width="4" stroke-linecap="round"/><path d="M24 40c2-6 5-9 10-11" fill="none" stroke="#FF9A8A" stroke-width="4" stroke-linecap="round"/>',
 kafe:'<path d="M16 34h42v20c0 11-9 18-21 18s-21-7-21-18z" fill="#FFF" stroke="#4C4038" stroke-width="3"/><path d="M58 39c14-2 14 20-2 18" fill="none" stroke="#4C4038" stroke-width="4"/><ellipse cx="37" cy="35" rx="19" ry="4" fill="#6A4226"/><path d="M28 24c-5-6 5-8 0-14M40 24c-5-6 5-8 0-14M52 24c-5-6 5-8 0-14" fill="none" stroke="#9A8F86" stroke-width="3" stroke-linecap="round"/>'};
/* carte de remplacement (mot sans photo, ou photo introuvable) : dessin du mot, sinon son nom */
const motsCarte=(w,alt)=>w.s?`<span class="mw-img mw-mot" ${alt?`role="img" aria-label="${esc(w.fr)}"`:'aria-hidden="true"'}>${esc(w.fr)}</span>`:`<svg class="mw-img" viewBox="0 0 80 80" ${alt?`role="img" aria-label="${esc(w.fr)}"`:'aria-hidden="true" focusable="false"'}>${MOTS_DESSINS[w.k]||''}</svg>`;
const motsImg=(w,alt)=>{const src=MOTS_PHOTOS[w.k];if(!src)return motsCarte(w,alt);const leg=typeof MOTS_FLOU!=='undefined'&&MOTS_FLOU.has(w.k);
  return`<span class="mw-img mw-photo${leg?' mw-leg':''}" data-k="${w.k}" data-fr="${esc(w.fr)}"${w.s?' data-s="1"':''}><img src="${src}" alt="${alt?esc(w.fr):''}" width="256" height="256" loading="lazy" decoding="async">${leg?`<span aria-hidden="true">${esc(w.fr)}</span>`:''}</span>`};
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('error',e=>{const i=e.target,c=i&&i.tagName==='IMG'&&i.parentNode;if(!c||!c.classList.contains('mw-photo'))return;
  c.outerHTML=motsCarte({k:c.dataset.k,fr:c.dataset.fr,s:c.dataset.s},!!i.alt)},true);
const motsId=w=>w.ref||'mots-'+w.k;
/* seul un mot absent de l'application est ajouté au vocabulaire */
Object.values(MOTS).forEach(l=>l.forEach(w=>{if(!w.ref&&!ITEMS[motsId(w)])reg(motsId(w),w.he,w.fr,w.tr,'word','mots')}));
if(typeof document!=='undefined'&&!document.getElementById('mots-css')){const l=document.createElement('link');l.id='mots-css';l.rel='stylesheet';l.href='mots.css?v='+APP_V.n;document.head.appendChild(l)}
