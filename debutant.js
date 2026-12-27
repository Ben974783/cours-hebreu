/* Niveau Débutant : apprendre les lettres, réviser les sons, lire ses premiers mots.
   Contenu original en attente de validation (hébreu, transcription, consignes).
   Chargé avant app.js : aucune référence à app.js au chargement, seulement à l'exécution. */

/* ---------- Les lettres : [nom, son principal, remarque] ---------- */
const DLET={
 'מ':['Mem','m','Forme finale : ם (à la fin d’un mot).'],
 'ל':['Lamed','l','Elle monte au-dessus de la ligne.'],
 'נ':['Noun','n','Forme finale : ן (elle descend sous la ligne).'],
 'ר':['Reich','r','Un « r » grasseyé, comme en français.'],
 'ו':['Vav','v','Aussi une voyelle : וֹ = o, וּ = ou (voir la leçon).'],
 'י':['Yod','y','Une petite lettre. Elle sert aussi de voyelle : ִי = i.'],
 'א':['Alef','muette','Elle ne se prononce pas : elle porte seulement la voyelle.'],
 'ה':['Hé','h','À la fin d’un mot, elle est souvent muette (ex. : שָׁנָה).'],
 'ב':['Bet','b','Avec un point (בּ) : « b ». Sans point (ב) : « v ».'],
 'ד':['Dalet','d','Un angle à droite en haut. Ne la confonds pas avec ר.'],
 'ג':['Guimel','g','Toujours dur, comme dans « gare ».'],
 'ת':['Tav','t','Même son que ט.'],
 'ש':['Chin','sh','Un point en haut à droite : שׁ = « sh » (le « ch » de « chat »). À gauche : שׂ = « s ».'],
 'ס':['Samekh','s','Toute ronde, fermée.'],
 'ז':['Zayin','z','Comme le « z » de « zèbre ».'],
 'ח':['’Hèt','kh','Un « h » raclé au fond de la gorge (comme « ch » en allemand).'],
 'כ':['Kaf','k','Avec un point (כּ) : « k ». Sans point (כ) : « kh » raclé. Forme finale : ך.'],
 'ק':['Qof','k','Même son que כּ. Elle descend sous la ligne.'],
 'פ':['Pé','p','Avec un point (פּ) : « p ». Sans point (פ) : « f ». Forme finale : ף.'],
 'ט':['Tet','t','Même son que ת.'],
 'ע':['’Ayin','muette','Dans cette méthode, on la lit comme alef : on ne la prononce pas.'],
 'צ':['Tsadé','ts','Comme « ts » dans « tsé-tsé ». Forme finale : ץ.']};
/* lettres dont le son est unique : on peut demander « quelle lettre se lit… ? » */
const DUNIQ=['מ','ל','נ','ר','י','ה','ד','ג','ס','ז','ח','פ','צ','ש','ב'];

/* ---------- Les leçons ---------- */
const DEB_MODULES=[
 {n:1,t:'Les premiers sons',sub:'Sens de lecture, premières lettres et voyelles.',lessons:['d1','d2','d3']},
 {n:2,t:'Toutes les lettres',sub:'Le reste de l’alphabet, avec des mots à lire.',lessons:['d4','d5','d6','d7']},
 {n:3,t:'Mes premiers mots',sub:'Politesse, famille, maison : lire et comprendre.',lessons:['d8','d9','d10']}];
const DEB=[
{id:'d1',n:1,title:'Lire de droite à gauche',sub:'מ ל נ ר et les voyelles a et é',
 goal:'Lire de droite à gauche, reconnaître quatre lettres (מ ל נ ר) et lire les voyelles a et é.',
 letters:['מ','ל','נ','ר'],finals:[['ם','מ','mem final']],
 vowels:[['ַ','a','patah','מַ','ma'],['ָ','a','qamats','מָ','ma'],['ֵ','é','tséré','מֵ','mé'],['ֶ','è','ségol','מֶ','mè']],
 how:['L’hébreu se lit de <b>droite à gauche</b> : on commence par la lettre de droite.','Les <b>voyelles</b> sont de petits signes placés <b>sous</b> (ou à côté de) la lettre : on dit la lettre, puis sa voyelle.'],
 ex:{he:'נֵר',tr:'nér',fr:'une bougie',steps:[['נ','n','On commence à droite.'],['ֵ','é','La voyelle sous le נ : « né ».'],['ר','r','On finit à gauche : « nér ».']]},
 words:[['נֵר','nér','une bougie'],['רָם','ram','haut'],['מַר','mar','amer'],['נָמֵר','namér','un tigre']]},
{id:'d2',n:2,title:'Les voyelles i, o, ou',sub:'ו י et les trois autres voyelles',
 goal:'Lire les voyelles i, o et ou, et reconnaître les lettres ו (vav) et י (yod).',
 letters:['ו','י'],finals:[],
 vowels:[['ִ','i','’hirik','מִ','mi'],['ֹ','o','’holam','מֹ','mo'],['וֹ','o','’holam avec vav','מוֹ','mo'],['וּ','ou','chourouk','מוּ','mou'],['ֻ','ou','koubouts','מֻ','mou']],
 how:['Le <b>vav</b> (ו) a deux emplois : le son « v », ou une voyelle quand il porte un point : <b>וֹ</b> = o, <b>וּ</b> = ou.','Le <b>yod</b> (י) après un « i » le rend plus long : מִי se lit « mi ».'],
 ex:{he:'מַיִם',tr:'mayim',fr:'de l’eau',steps:[['מ','m','La première lettre à droite.'],['ַ','a','« ma »'],['י','y','Le yod se lit « y » : « may ».'],['ִ','i','« yi »'],['ם','m','Le mem final : « mayim ».']]},
 words:[['מִי','mi','qui'],['לִי','li','à moi'],['לוֹ','lo','à lui'],['יָם','yam','la mer'],['מַיִם','mayim','de l’eau']]},
{id:'d3',n:3,title:'Alef, hé, bet',sub:'א ה ב et les premiers petits mots',
 goal:'Reconnaître א (alef), ה (hé) et ב (bet), puis lire de très petits mots utiles.',
 letters:['א','ה','ב'],finals:[],
 vowels:[],
 how:['<b>Alef</b> (א) et <b>’ayin</b> (ע, plus tard) ne se prononcent pas : ils portent seulement la voyelle.','<b>Bet</b> : avec un point à l’intérieur (בּ) on dit « b », sans point (ב) on dit « v ».','Un point à l’intérieur d’une lettre s’appelle un <b>dagesh</b>. Il ne change pas le son de la plupart des lettres.'],
 ex:{he:'הוּא',tr:'hou',fr:'il',steps:[['ה','h','On commence à droite : « h ».'],['ו','ou','Le vav avec un point (וּ) fait « ou ».'],['א','—','L’alef est muet : « hou ».']]},
 words:[['הוּא','hou','il'],['הִיא','hi','elle'],['לֹא','lo','non'],['אָב','av','un père'],['אֵם','em','une mère'],['אֲנִי','ani','je, moi']]},
{id:'d4',n:4,title:'Dalet, guimel, tav',sub:'ד ג ת et la forme finale ן',
 goal:'Reconnaître ד, ג et ת, puis lire des mots courts avec un point dans la lettre.',
 letters:['ד','ג','ת'],finals:[['ן','נ','noun final']],
 vowels:[],
 how:['Un point dans ד, ג ou ת (le <b>dagesh</b>) ne change pas le son : דָּג se lit « dag ».','Le noun a une forme finale : ן. C’est la même lettre, elle descend simplement sous la ligne.'],
 ex:null,
 words:[['גַּן','gan','un jardin'],['דָּג','dag','un poisson'],['תֵּה','té','du thé'],['דֶּלֶת','delet','une porte']]},
{id:'d5',n:5,title:'Chin, samekh, zayin',sub:'ש ס ז et le mot « shalom »',
 goal:'Reconnaître ש, ס et ז, puis lire « shalom », « shana » et d’autres mots.',
 letters:['ש','ס','ז'],finals:[],
 vowels:[],
 how:['Le <b>chin</b> a un point en haut à <b>droite</b> : שׁ = « sh », le « ch » de « chat ». Avec le point à gauche, c’est שׂ = « s ».','Dans ce niveau, tous les mots avec ש se lisent « sh » sauf indication contraire.'],
 ex:{he:'שָׁלוֹם',tr:'shalom',fr:'paix, bonjour',steps:[['שׁ','sh','Le point à droite : « sh ».'],['ָ','a','« sha »'],['ל','l','« shal »'],['וֹ','o','Le vav avec le point : « o ». « shalo »'],['ם','m','Le mem final : « shalom ».']]},
 words:[['שָׁלוֹם','shalom','paix, bonjour'],['שָׁנָה','shana','une année'],['שֶׁמֶשׁ','shemesh','le soleil'],['סוּס','sous','un cheval'],['זֶה','zé','ceci'],['שָׁם','sham','là-bas']]},
{id:'d6',n:6,title:'’Hèt, kaf, qof, pé',sub:'ח כ ק פ et des mots du quotidien',
 goal:'Reconnaître ח, כ, ק et פ, puis lire des mots du quotidien : café, pain, lait, chien.',
 letters:['ח','כ','ק','פ'],finals:[['ך','כ','kaf final'],['ף','פ','pé final']],
 vowels:[],
 how:['<b>’Hèt</b> (ח) se prononce « kh », raclé au fond de la gorge. Ne la confonds pas avec ה (hé).','<b>Kaf</b> et <b>pé</b> changent de son selon le point (dagesh) : כּ = k, כ = kh ; פּ = p, פ = f.','<b>Qof</b> (ק) fait « k » : c’est le même son que כּ.'],
 ex:null,
 words:[['קָפֶה','kafé','du café'],['סֵפֶר','séfer','un livre'],['לֶחֶם','leh’em','du pain'],['חָלָב','h’alav','du lait'],['כֶּלֶב','kelev','un chien'],['כֵּן','kén','oui'],['חַם','h’am','chaud']]},
{id:'d7',n:7,title:'Tet, ’ayin, tsadé',sub:'ט ע צ : l’alphabet est complet',
 goal:'Reconnaître ט, ע et צ : tu connais maintenant les 22 lettres.',
 letters:['ט','ע','צ'],finals:[['ץ','צ','tsadé final']],
 vowels:[],
 how:['<b>Tet</b> (ט) fait « t », comme ת.','<b>’Ayin</b> (ע) est muette dans cette méthode, comme l’alef.','<b>Tsadé</b> (צ) fait « ts ». Forme finale : ץ.'],
 ex:null,
 words:[['טוֹב','tov','bon'],['עִיר','ir','une ville'],['עֵץ','éts','un arbre'],['אָרֶץ','arets','un pays'],['מִטָּה','mita','un lit'],['עֶרֶב','érev','le soir'],['טָעִים','taïm','bon à manger']]},
{id:'d8',n:8,title:'Politesse et salutations',sub:'Le chva et les premières expressions',
 goal:'Lire le chva (ְ) et les expressions de politesse que tu utiliseras tout de suite.',
 letters:[],finals:[],
 vowels:[['ְ','e bref ou rien','chva','מְ','mé (très bref)']],
 how:['Le <b>chva</b> (deux points l’un sur l’autre, ְ) est un « e » très bref, ou parfois rien du tout : בְּבַקָּשָׁה se lit « bévakasha ».','Pour chaque expression, lis d’abord à voix haute, puis écoute et compare.'],
 ex:null,
 words:[['שָׁלוֹם','shalom','bonjour, salut'],['תּוֹדָה','toda','merci'],['בְּבַקָּשָׁה','bévakasha','s’il te plaît, de rien'],['סְלִיחָה','slih’a','pardon'],['בֹּקֶר טוֹב','boker tov','bonjour (le matin)'],['עֶרֶב טוֹב','érev tov','bonsoir'],['לַיְלָה טוֹב','laïla tov','bonne nuit'],['מַה שְׁלוֹמְךָ','ma shlomkha','comment vas-tu ? (à un homme)']]},
{id:'d9',n:9,title:'La famille',sub:'Lire et comprendre les mots de la famille',
 goal:'Lire et comprendre dix mots de la famille.',
 letters:[],finals:[],vowels:[],
 how:['Beaucoup de mots ont un point dans la lettre (dagesh), par exemple אַבָּא : on lit « aba ». Il ne change pas la lecture, il double parfois le son.','Le féminin se termine souvent par ה ou ת : יֶלֶד (un garçon), יַלְדָּה (une fille).'],
 ex:null,
 words:[['אַבָּא','aba','papa'],['אִמָּא','ima','maman'],['בֵּן','bén','un fils'],['בַּת','bat','une fille'],['אָח','ah’','un frère'],['אָחוֹת','ah’ot','une sœur'],['סַבָּא','saba','grand-père'],['סַבְתָּא','savta','grand-mère'],['יֶלֶד','yeled','un garçon, un enfant'],['יַלְדָּה','yalda','une fille (enfant)']]},
{id:'d10',n:10,title:'La maison et les boissons',sub:'Les objets et les mots du quotidien',
 goal:'Lire et comprendre les mots de la maison, du repas et des boissons.',
 letters:[],finals:[],vowels:[],
 how:['Relis chaque mot sans regarder la transcription, puis vérifie.','Tu peux masquer la transcription avec le bouton « Je lis d’abord » pour t’entraîner.'],
 ex:null,
 words:[['בַּיִת','bayit','une maison'],['שֻׁלְחָן','shoulh’an','une table'],['כִּסֵּא','kissé','une chaise'],['חַלּוֹן','h’alon','une fenêtre'],['מַיִם','mayim','de l’eau'],['חָלָב','h’alav','du lait'],['לֶחֶם','leh’em','du pain'],['קָפֶה','kafé','du café']]}];
const debById=id=>DEB.find(l=>l.id===id);
const debModOf=id=>DEB_MODULES.find(m=>m.lessons.includes(id));
const debNext=()=>DEB.find(l=>!S.done[l.id]);
const debDoneN=()=>DEB.filter(l=>S.done[l.id]).length;
function debModDone(m){return m.lessons.every(l=>S.done[l])}

/* mots enregistrés dans le catalogue (révision espacée, « Mes mots ») — appelé par app.js */
function debInit(){DEB.forEach(L=>{L.itemIds=[];L.words.forEach((w,i)=>{const id=L.id+'-w'+i;reg(id,w[0],w[2],w[1],'word',L.id);L.itemIds.push(id)})})}

/* ---------- Questions ---------- */
const dsh=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function debKnown(L){const i=DEB.indexOf(L);return DEB.slice(0,i+1)}
function debLetterQs(L,known,newOnly){
  const qs=[];const lets=known.flatMap(x=>x.letters);
  (newOnly?L.letters:dsh(lets).slice(0,2)).forEach(g=>{
    const nm=DLET[g][0],sn=DLET[g][1];
    const others=dsh([...new Set(lets.filter(x=>x!==g).map(x=>DLET[x][1]).filter(s=>s!==sn))]);
    if(others.length>=2)qs.push({t:'lire',lab:'Quel son fait cette lettre ?',big:g,item:{id:null,he:g,fr:nm+' · « '+sn+' »',tr:''},opts:dsh([{txt:sn,ok:true},...others.slice(0,3).map(s=>({txt:s,ok:false}))]),rev:!newOnly});
    if(DUNIQ.includes(g)){const oth=dsh(lets.filter(x=>x!==g&&DLET[x][1]!==sn)).slice(0,3);
      if(oth.length>=2)qs.push({t:'lire',lab:'Quelle lettre se lit « '+sn+' » ?',big:'',item:{id:null,he:g,fr:nm+' · « '+sn+' »',tr:''},optHe:true,opts:dsh([{txt:g,ok:true},...oth.map(x=>({txt:x,ok:false}))]),rev:!newOnly})}});
  return qs}
function debWordQs(L,known){
  const pool=known.flatMap(x=>x.words.map((w,i)=>ITEMS[x.id+'-w'+i]));
  const mine=L.words.map((w,i)=>ITEMS[L.id+'-w'+i]);const qs=[];
  mine.forEach((it,k)=>{
    const oth=dsh(pool.filter(x=>x.id!==it.id));
    const trs=[...new Set(oth.map(x=>x.tr).filter(t=>t!==it.tr))].slice(0,3);
    if(trs.length>=3)qs.push({t:'lire',lab:'Comment se lit ce mot ?',big:it.he,say:it.he,item:it,opts:dsh([{txt:it.tr,ok:true},...trs.map(t=>({txt:t,ok:false}))])});
    const frs=[...new Set(oth.map(x=>x.fr).filter(t=>t!==it.fr))].slice(0,3),hes=oth.filter(x=>x.he!==it.he).slice(0,3);
    if(frs.length<3)return;
    const kind=['he2fr','listen','fr2he'][k%3];
    if(kind==='fr2he')qs.push({t:'fr2he',item:it,opts:dsh([{txt:it.he,ok:true},...hes.map(x=>({txt:x.he,ok:false}))])});
    else qs.push({t:kind,item:it,opts:dsh([{txt:it.fr,ok:true},...frs.map(t=>({txt:t,ok:false}))])})});
  return qs}
function debQs(L){const known=debKnown(L);
  const a=debLetterQs(L,known,true),b=debWordQs(L,known),r=DEB.indexOf(L)>0?debLetterQs(L,known,false).slice(0,2):[];
  return dsh([...a,...b,...r]).slice(0,18)}
function debTestQs(m){const qs=[];m.lessons.forEach(id=>{const L=debById(id);const known=debKnown(L);qs.push(...dsh(debLetterQs(L,known,true)).slice(0,2),...dsh(debWordQs(L,known)).slice(0,3))});
  return dsh(qs).slice(0,12)}

/* ---------- Écrans ---------- */
const heWrap=t=>esc(t).replace(/([\u0590-\u05FF]+)/g,'<span class="he" lang="he" dir="rtl">$1</span>');
const hv=(s,c='')=>`<span class="he ${c}" lang="he" dir="rtl">${esc(s)}</span>`;
function rDebutant(){
  const nl=debNext(),n=debDoneN();
  let h=`<div class="top"><a class="back" href="#/cours">‹ Niveaux</a><h1>Débutant</h1></div><div class="stack" style="--lv:#C26A1F">${lvBandeau('debutant')}
   <p class="note-gen"><b>Contenu en attente de validation.</b> L’hébreu, la transcription et les consignes de ce niveau n’ont pas encore été relus : signale-moi toute erreur.</p>
   <p>Ici, on apprend à <b>lire</b> : les lettres, les sons, puis tes premiers mots. Le nikoud (les voyelles) est toujours affiché dans ce niveau.</p>
   <a class="card" href="#/mots"><span class="q-label">Sans connaître l’alphabet</span><br><b>Mes premiers mots avec Noa</b><br><span class="muted small">Images, sons et premières phrases</span></a>`;
  const liste=lvListe('debutant'),dern=lvDernier('debutant');h+=lvSuivi('debutant')+liste;
  if(!liste){DEB_MODULES.filter(m=>debModDone(m)&&!S.done['debtest'+m.n]).forEach(m=>{h+=`<button class="card cur" data-act="debtest" data-n="${m.n}"><span class="q-label">Test prêt</span><br><b>Test du module ${m.n} · ${esc(m.t)}</b></button>`})}
  if(!liste)DEB_MODULES.forEach(m=>{const nd=m.lessons.filter(l=>S.done[l]).length;const cur=nl&&m.lessons.includes(nl.id);const open=cur||(debModDone(m)&&!S.done['debtest'+m.n]);
    h+=`<details class="card mod ${cur?'now':''}" data-dmod="${m.n}" ${open?'open':''}><summary><span class="num ${debModDone(m)&&S.done['debtest'+m.n]?'done':''}">${m.n}</span><span class="grow"><b>${esc(m.t)}</b>${cur?' <span class="pill warn">En cours</span>':''}<br><span class="muted small">${esc(m.sub)} · ${nd}/${m.lessons.length} leçons</span></span></summary>
    ${m.lessons.map(id=>{const L=debById(id);return`<a class="item" href="#/debutant/${id}" data-lid="${id}"><span class="num ${S.done[id]?'done':''}">${L.n}</span><span class="grow"><b>${esc(L.title)}</b><br><span class="muted small">${esc(L.sub)}</span></span>${lvEtiq(lvSt({k:id,type:'l'},dern))}<span class="chev" aria-hidden="true">›</span></a>`}).join('')}
    <div class="item"><span class="num ${S.done['debtest'+m.n]?'done':''}">✓</span><span class="grow"><b>Test du module ${m.n}</b><br><span class="muted small">${S.done['debtest'+m.n]?'Réussi':debModDone(m)?'Prêt : 12 questions':'Termine d’abord les leçons du module'}</span></span>${lvEtiq(lvSt({k:'debtest'+m.n,type:'t',tk:'debtest',m,ready:debModDone(m)}))}${debModDone(m)?`<button class="btn small" data-act="debtest" data-n="${m.n}">${S.done['debtest'+m.n]?'Refaire':'Commencer'}</button>`:''}</div></details>`});
  return h+`<a class="btn ghost" href="#/niveaux/debutant">Voir le programme</a></div>`}
function rDeb(id){
  const L=debById(id);if(!L)return`<div class="top"><a class="back" href="#/debutant">‹ Débutant</a><h1>Leçon introuvable</h1></div>`;
  lvVu(id);
  const m=debModOf(id),next=DEB[DEB.indexOf(L)+1];
  let h=`<div class="top"><a class="back" href="#/debutant">‹ Débutant</a><h1>Leçon ${L.n} · ${esc(L.title)}</h1></div><div class="stack hide-tr" id="debpage">
   <p class="note-gen"><b>En attente de validation.</b> Hébreu et transcription à relire.</p>
   <section class="card stack"><h2>Objectif</h2><p>${heWrap(L.goal)}</p></section>`;
  if(L.how&&L.how.length)h+=`<section class="card stack"><h2>À retenir</h2><ul class="plain">${L.how.map(x=>`<li>${x.replace(/([\u0590-\u05FF]+)/g,'<span class="he" lang="he" dir="rtl">$1</span>')}</li>`).join('')}</ul></section>`;
  if(L.letters.length)h+=`<section class="card stack"><h2>Les lettres</h2><div class="dletters">${L.letters.map(g=>`<div class="dlc"><span class="g he" lang="he" dir="rtl">${g}</span><b>${esc(DLET[g][0])}</b><span class="dl-s">se lit « ${esc(DLET[g][1])} »</span><span class="muted small">${heWrap(DLET[g][2])}</span></div>`).join('')}</div>
   ${L.finals.length?`<p class="muted small">Formes finales : ${L.finals.map(f=>`${hv(f[0])} (${esc(f[2])})`).join(', ')}.</p>`:''}</section>`;
  if(L.vowels.length)h+=`<section class="card stack"><h2>Les voyelles</h2><p class="muted small">Le signe est montré avec la lettre מ : lis la syllabe de droite à gauche.</p><div class="dvow">${L.vowels.map(v=>`<div class="dvc"><span class="he big" lang="he" dir="rtl">${v[3]}</span><span><b>${esc(v[1])}</b> · ${esc(v[2])}</span><span class="tr">${esc(v[4])}</span>${spk(v[3])}</div>`).join('')}</div></section>`;
  if(L.ex)h+=`<section class="card stack"><h2>Exemple expliqué : ${hv(L.ex.he)}</h2><ol class="plain steps">${L.ex.steps.map(s=>`<li>${hv(s[0])} se lit « ${esc(s[1])} ». ${esc(s[2])}</li>`).join('')}</ol><p><b>On lit : « ${esc(L.ex.tr)} »</b> (${esc(L.ex.fr)}).</p></section>`;
  h+=`<section class="card stack"><h2>À lire</h2><p class="muted small">Essaie de lire chaque mot seul, de droite à gauche. Touche « Écouter » pour vérifier, puis « Afficher la transcription » si tu as besoin d’aide.</p>
   <button class="btn ghost small" data-act="debhide" aria-pressed="true">Afficher la transcription</button>
   <div class="dwords">${L.words.map((w,i)=>`<div class="wrow"><span class="he big" lang="he" dir="rtl">${esc(w[0])}</span><div class="grow"><b>${esc(w[2])}</b><br><span class="tr">${esc(w[1])}</span></div>${spk(w[0])}</div>`).join('')}</div></section>
   <section class="card stack"><h2>S’entraîner</h2><p class="muted small">${S.done[id]?'Leçon validée. Tu peux t’entraîner encore.':'Il faut au moins 70 % pour valider la leçon.'}</p><button class="btn" data-act="debpractice" data-id="${id}">S’entraîner · leçon ${L.n}</button></section>
   ${vidCard(L.id,L.title)}${next&&S.done[id]?`<a class="btn" href="#/debutant/${next.id}">Leçon suivante : ${next.n} · ${esc(next.title)}</a>`:''}${lvTout('debutant')}</div>`;
  return h}
function debAct(a,b){
  switch(a){
   case'debpractice':{const L=debById(b.dataset.id);startQuiz(debQs(L),{kind:'deb',ref:L.id,deb:true,label:'Débutant · Leçon '+L.n});return true}
   case'debtest':{const m=DEB_MODULES.find(x=>x.n===+b.dataset.n);startQuiz(debTestQs(m),{kind:'debtest',ref:m.n,deb:true,label:'Débutant · Test du module '+m.n});return true}
   case'debhide':{const p=document.getElementById('debpage');if(!p)return true;const on=p.classList.toggle('hide-tr');b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'Afficher la transcription':'Masquer la transcription';return true}}
  return false}
