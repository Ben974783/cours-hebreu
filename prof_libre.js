/* Trois façons de parler avec le prof, bien séparées :
   - leçon        c.l = 'l26', 'ip3'…   : mots de la leçon et mots déjà vus, grammaire de la leçon ;
   - vocabulaire  c.l = 't-…' ou 'f-…'  : une série de mots d'un thème ou d'une fiche, et rien d'autre à apprendre ;
   - libre        c.l = 'libre'         : n'importe quel sujet, échange complet, sans nombre de questions.
   Chacune garde sa propre séance en cours (S.prof.cur est celle à l'écran, S.prof.gard celles des autres). */
const pfType=l=>l==='libre'?'libre':/^[tf]-/.test(l||'')?'voc':'lecon';
/* scènes du vocabulaire, puis sujets libres : [titre, description, consigne, illustration] */
Object.assign(PF_SC,{
'v-parle':['En discuter','Une conversation avec ces mots','une conversation simple autour de ce thème : pose-moi des questions auxquelles je réponds avec les mots de la série','rencontre'],
'v-scene':['Jeu de rôle','Une petite scène de la vie courante','une petite scène de la vie courante, dans un lieu où ces mots servent vraiment : choisis le lieu et ton rôle','marche'],
'v-devine':['Devinettes','Il décrit, tu trouves le mot','des devinettes : décris un mot de la série en hébreu très simple, sans le dire, et je dois le trouver ; puis demande-moi de l’employer dans une phrase','maison'],
'd-tout':['De tout et de rien','Une vraie conversation, sans programme','une conversation entre amis, sans programme : prends des nouvelles, rebondis, change de sujet quand cela vient','rencontre'],
'd-jour':['Ma journée','Ce que j’ai fait, ce que je vais faire','ma journée : ce que j’ai fait, ce qui m’attend','maison'],
'd-proches':['Mes proches','Famille, amis, enfants','ma famille et mes amis','famille'],
'd-loisirs':['Films, musique, livres','Ce que j’aime, ce que je conseille','les films, les séries, la musique et les livres que j’aime','maison'],
'd-cuisine':['Cuisine','Recettes, restaurants, goûts','la cuisine, les recettes, les restaurants','cafe'],
'd-sport':['Sport','Matchs, entraînement, équipes','le sport que je fais ou que je regarde','rencontre'],
'd-voyage':['Voyages','Souvenirs et projets','mes voyages, passés et à venir','voyage'],
'd-israel':['Vivre en Israël','Villes, habitudes, expressions','la vie de tous les jours en Israël : villes, habitudes, expressions, fêtes','marche'],
'd-travail':['Mon travail','Métier, projets, collègues','mon travail, mes projets, mes collègues','travail'],
'd-debat':['Donner mon avis','Un sujet léger, pour ou contre','un petit débat amical sur un sujet léger de la vie quotidienne : tu défends l’avis contraire au mien, avec humour','telephone'],
'd-perso':['Mon sujet','','un sujet que je choisis','rencontre']});
const PF_VOC=['v-parle','v-scene','v-devine'],PF_LIB=Object.keys(PF_SC).filter(k=>/^d-/.test(k)),PF_VN=20;
/* « leçon » fictive : même forme que les vraies, pour que les écrans et le moteur vocal restent communs */
function pfPseudo(id){
  if(id==='libre')return{id,kind:'libre',n:1,title:'Discussion libre',itemIds:[],words:[],phrases:[]};
  const m=/^([tf])-([\w-]+)$/.exec(id||'');if(!m)return null;const T=m[1]==='t'?themeById(m[2]):FICHES.find(f=>f.id===m[2]);if(!T)return null;
  return{id,kind:'voc',n:[...m[2]].reduce((a,c)=>a+c.charCodeAt(0),0),title:T.t||T.title,itemIds:(T.ids||T.itemIds||[]).filter(i=>ITEMS[i]),words:[],phrases:[],back:'#/vocab/'+m[1]+'/'+m[2]}}
/* une discussion libre n'a pas de dernière question */
const pfMaxQ=c=>pfType(c.l)==='libre'?PF_Q-1:PF_Q;
const pfRet=l=>pfType(l)==='libre'?'#/libre':'#/scenes?l='+l;
const pfTitre=c=>c.s==='d-perso'&&c.sujet?c.sujet:PF_SC[c.s][0];
/* ouvrir une conversation : reprend celle du même type si c'est la même, sinon en commence une ; les autres types ne bougent pas */
let PF_SUJ=null;
function pfOuvre(l,s){
  const P=pfStore(),ty=pfType(l),L=parFind(l);P.gard=P.gard||{};const suj=s==='d-perso'?PF_SUJ:null;PF_SUJ=null;
  if(P.cur&&P.cur.l===l&&P.cur.s===s&&!suj)return;
  if(PV)pfStop();if(P.cur)P.gard[pfType(P.cur.l)]=P.cur;
  const g=P.gard[ty];if(g&&g.l===l&&g.s===s&&!suj)P.cur=g;
  else{P.cur={l,s,q:0,lines:[]};if(suj)P.cur.sujet=suj;if(ty==='voc')P.cur.w=pfSerie(L);pfVarie(P.cur,L)}
  delete P.gard[ty];PF_OLD=null;PF_MSG='';save()}
const PF_ANGLES=['parle-moi d’hier : ce que j’ai fait et vu','parle de demain et de la semaine prochaine','imagine un petit imprévu à résoudre','demande-moi de comparer deux choses','demande-moi mon avis et pourquoi','fais-moi te poser les questions à mon tour','demande-moi de décrire un lieu ou une personne','raconte-moi d’abord quelque chose qui t’est arrivé, puis fais-moi réagir'];
function pfVarie(c,L){const P=pfStore(),M=P.mem=pfNormMem(P.mem);c.a=Math.floor(Math.random()*PF_ANGLES.length);
  if(pfType(c.l)!=='lecon')return;const ids=(L.itemIds||[]).filter(i=>ITEMS[i]&&ITEMS[i].kind!=='phrase'&&!/racine| · (masc|fém)/.test(ITEMS[i].fr));
  c.f=ids.map(i=>[i,(M.w[i]||0)+Math.random()]).sort((a,b)=>a[1]-b[1]).slice(0,PF_FOC).map(x=>x[0]);c.f.forEach(i=>M.w[i]=(M.w[i]||0)+1)}
/* ce que le prof sait de nos échanges précédents */
function pfMemLines(){const M=pfNormMem(pfStore().mem),j=d=>{const n=Math.floor((Date.now()-d)/864e5);return n<1?'aujourd’hui':n===1?'hier':'il y a '+n+' jours'};
  return[...(M.th.length?['','Sujets que nous avons déjà abordés : '+M.th.slice(-20).map(x=>x.t+' ('+j(x.d)+(x.n>1?', '+x.n+' fois':'')+')').join(' ; ')+'. Ne les présente pas comme nouveaux. Va surtout vers d’autres sujets ; de temps en temps, reviens sur l’un des plus anciens pour me faire réviser, en le disant (« la dernière fois, nous avons parlé de… »).']:[]),
    ...(M.qs.length?['','Questions que tu m’as déjà posées : '+M.qs.slice(-30).join(' / ')+'. Ne les repose pas, ni sous une forme voisine : trouve d’autres questions.']:[])]}
/* séance de leçon en cours, même si une autre conversation est à l'écran */
const pfCurOf=ty=>{const P=pfStore();return P.cur&&pfType(P.cur.l)===ty?P.cur:P.gard&&P.gard[ty]||null};

/* ---------- vocabulaire autorisé ---------- */
/* série d'un thème : mots à revoir ou fragiles d'abord, puis la suite du thème, dans l'ordre */
function pfSerie(L){const D=new Set((pfStore().dit||{})[L.id]||[]),T=L.itemIds.filter(i=>ITEMS[i].kind==='word'&&sure(i)),R=T.filter(i=>!D.has(i)),w=R.length>=6?R:T,vus=w.filter(i=>S.items[i]).sort((a,b)=>S.items[a].b-S.items[b].b||S.items[a].d-S.items[b].d);
  const n=vus.length?Math.min(vus.length,14):0,o=vus.slice(0,n);for(const i of [...w.filter(i=>!S.items[i]),...vus.slice(n)]){if(o.length>=PF_VN)break;o.push(i)}return o}
const pfMotFr=x=>x.he+' ('+pfTxt(x.fr)+')';
/* mots connus : déjà vus dans l'application ; si tu débutes le suivi, les leçons précédentes du même niveau */
function pfConnus(L,max){
  const out=new Map(),add=x=>{if(!x||x.kind==='phrase'||x.he.split(/\s+/).length>2||/racine| · (masc|fém)/.test(x.fr))return;const k=pfPlain(x.he);if(k&&!out.has(k)&&out.size<max)out.set(k,x.he.trim())};
  const vus=knownIds(),lec=vus.filter(i=>!packOf(i)||packOf(i)!=='fiches').sort((a,b)=>S.items[b].b-S.items[a].b);lec.forEach(i=>add(ITEMS[i]));
  if(!L.kind&&out.size<60)pfAll(L.id).filter(x=>x.n<L.n).reverse().forEach(x=>(x.itemIds||[]).forEach(i=>add(ITEMS[i])));
  vus.sort((a,b)=>S.items[b].b-S.items[a].b).forEach(i=>add(ITEMS[i]));return[...out.values()]}
const PF_BASE='pronoms, יֵשׁ / אֵין, מָה, מִי, אֵיפֹה, מָתַי, לָמָּה, אֵיךְ, כַּמָּה, כֵּן / לֹא, גַּם, אֲבָל, אוֹ, כִּי, טוֹב, prépositions courantes, politesse, petits nombres';
/* point de grammaire de la leçon, en texte simple */
const pfRegle=L=>{const g=L.rule||L.goal||(L.grammar&&(L.grammar.title||L.grammar.t))||'';return typeof g==='string'?pfTxt(g).replace(/\s+/g,' ').slice(0,450):''};
function pfCadre(c,L){
  if(L.kind==='voc'){const w=(c.w||pfSerie(L)).map(i=>ITEMS[i]).filter(Boolean);
    return['SÉANCE DE VOCABULAIRE. Thème : « '+pfTxt(L.title)+' ». Mots à travailler, et seulement ceux-là : '+w.map(pfMotFr).join(', ')+'.',
      '- Le but est que JE dise ces mots. Fais-les revenir un par un dans tes questions, et repose plus tard ceux que je n’ai pas trouvés.',
      '- Autour de ces mots, n’emploie que des mots très simples ('+PF_BASE+') ou des mots que je connais : '+pfConnus(L,80).join(', ')+'.',
      '- N’introduis aucun autre mot nouveau. Si un mot hors liste est indispensable, dis-le en français.']}
  const w=(L.itemIds||[]).map(i=>ITEMS[i]).filter(x=>x&&x.kind!=='phrase'&&!/racine| · (masc|fém)/.test(x.fr)).slice(0,45),r=pfRegle(L),f=(c.f||[]).map(i=>ITEMS[i]).filter(Boolean);
  return['SÉANCE DE LEÇON. Mots de ma leçon, à me faire dire en priorité : '+(w.map(pfMotFr).join(', ')||'ceux des phrases ci-dessous')+'.',
    ...(f.length?['AUJOURD’HUI, construis tes questions autour de ces mots-ci, un mot différent à chaque question : '+f.map(pfMotFr).join(', ')+'.']:[]),
    ...(r?['Grammaire de ma leçon, à me faire pratiquer : '+r]:[]),
    'Mots que je connais déjà : '+(pfConnus(L,170).join(', ')||'presque aucun')+'.',
    '- VOCABULAIRE LIMITÉ. Parle avec ces deux listes et des mots de base ('+PF_BASE+'), sous toutes leurs formes. La situation n’est qu’un décor : si une étape demande des mots que je n’ai pas, simplifie-la ou remplace-la par une question sur ma leçon.',
    '- Mot nouveau : un seul à la fois, seulement s’il est indispensable, et pas plus de trois dans la séance. Dis tout de suite sa traduction en français, puis réemploie-le.',
    '- Avant chaque phrase, vérifie qu’un élève de ce niveau comprend tous les mots. Sinon, dis-la plus simplement. Garde la même difficulté du début à la fin.']}
const PF_NIV={m:'à mon niveau : phrases courtes, mots courants',p:'un peu au-dessus de mon niveau, pour me faire progresser',n:'comme avec un ami israélien, naturellement, sans simplifier'};
function pfLibre(c){const X=pfSitu(c);if(X)return X.concat('- Si je dis un mot en français au milieu d’une phrase, donne-moi le mot hébreu et continue.','- Ne termine pas la conversation de toi-même.');return[
  `DISCUSSION LIBRE, sans leçon ni programme. Sujet de départ : ${c.s==='d-perso'&&c.sujet?'« '+pfTxt(c.sujet)+' »':PF_SC[c.s][2]}. Je peux changer de sujet à tout moment : suis-moi, quel que soit le sujet.`,
  `- C’est un vrai échange, pas un interrogatoire : réagis à ce que je dis, donne ton avis, raconte à ton tour, réponds à mes questions. Une question à la fois, et pas à chaque réplique.`,
  `- Parle ${PF_NIV[S.set.profN]||PF_NIV.m}. Une à trois phrases par réplique.`,
  ...(S.set.profN==='n'?['- Tous les mots sont permis. Quand un mot risque de m’être inconnu, glisse sa traduction en français.']:['- Appuie-toi d’abord sur les mots que j’ai déjà étudiés, et fais-les revenir : '+(pfConnus(pfPseudo('libre'),200).join(', ')||'mots de base')+'.','- Tu peux ajouter un mot nouveau de temps en temps : donne alors sa traduction en français et réemploie-le plus tard.']),
  '- Si je dis un mot en français au milieu d’une phrase, donne-moi le mot hébreu et continue la conversation.',
  ...(PF_CO[S.set.profC]?[]:['- Corrige légèrement : reprends la bonne forme dans ta réponse. N’explique une erreur, en une phrase en français, que si elle gêne la compréhension ou revient. Ne me fais pas répéter.']),
  '- La conversation n’a pas de fin prévue : continue aussi longtemps que je veux, en renouvelant les sujets. Ne propose jamais de bilan ni d’arrêter.',
  '- Tu n’as pas accès aux nouvelles du jour : si je t’en parle, dis-le simplement et demande-moi de raconter. N’invente pas de faits.',
  '- Ne termine pas la conversation de toi-même.']}

/* mots de la leçon ou de la série que tu as dits pendant la séance (forme du dictionnaire, avec ou sans préfixe collé) */
function pfEmploi(c,log){const L=parFind(c.l);if(!L||L.kind==='libre')return null;
  const ids=(c.w||(L.itemIds||[]).slice(0,45)).filter(i=>ITEMS[i]&&ITEMS[i].kind==='word'),dit=' '+log.map(x=>x.u?pfPlain(x.u.he||'')+' '+pfPlain(x.u.raw):'').join(' ')+' ';if(!ids.length)return null;
  const ok=ids.filter(i=>{const k=pfPlain(ITEMS[i].he);return k&&new RegExp('[ ](?:[והבלמשכ]{1,2})?'+k+'[ ]').test(dit)});
  return{ok,n:ok.length,t:ids.length,r:ids.filter(i=>!ok.includes(i)).slice(0,6)}}

/* ---------- écrans ---------- */
function rLibre(){
  const c=pfCurOf('libre');
  return`<div class="pf stack"><div class="top"><a class="back" href="#/" aria-label="Retour à l’accueil">‹</a><h1>Discussion libre</h1></div><p class="muted">Parle de ce que tu veux, aussi longtemps que tu veux. C’est à part de tes leçons.</p>
  ${c&&c.lines&&c.lines.length?`<a class="btn" href="${pfHref('libre',c.s)}">Reprendre : ${esc(pfTitre(c))}</a>`:''}
  <form class="card stack" data-pf-suj><label for="pf-suj"><b>De quoi veux-tu parler ?</b></label><div class="pw-r"><input id="pf-suj" class="pf-in" maxlength="120" autocomplete="off" enterkeyhint="go" placeholder="Exemple : mon week-end à la mer"><button class="btn">Parler</button></div></form>
  ${pfMode()}${pfSeg('pf-ni','Niveau de la discussion','profN',PF_NIV[S.set.profN]?S.set.profN:'m',[['m','Mon niveau'],['p','Un peu plus'],['n','Naturel']])}
  <h2>Ou choisis un thème</h2><div class="pf-list">${PF_LIB.filter(s=>s!=='d-perso').map(s=>pfCarte('libre',s)).join('')}</div>
  ${pfModesHtml()}
  ${pfMemHtml()}
  ${pfG()}<details class="card"><summary>Mon genre, rythme, interruption et clé Gemini</summary><div class="stack pf-set">${pfSettings()}</div></details></div>`}
function pfMemHtml(){const t=pfNormMem(pfStore().mem).th.slice().reverse();return t.length?`<details class="card"><summary>Sujets déjà abordés <span class="muted small">· ${t.length}</span></summary><ul>${t.map(x=>`<li>${esc(x.t)}</li>`).join('')}</ul></details>`:''}
const pfCarte=(l,s)=>{const c=pfCurOf(pfType(l)),on=c&&c.l===l&&c.s===s&&c.q,L=parFind(l);return`<a class="pf-sc${on?' on':''}" href="${pfHref(l,s)}">${pfArt(s,false,pfWho(l,s).g)}<span class="pf-sb"><b>${PF_SC[s][0]}</b><span>${esc(pfDesc(L,s))}</span><small>${pfAvec(l,s)}</small>${on?`<em>En cours${pfType(l)==='libre'?'':', '+c.q+' sur '+PF_Q}</em>`:''}</span></a>`};
/* carte des pages de vocabulaire */
const pfVocCard=id=>`<a class="rev-card par-card" href="#/scenes?l=${id}"><span class="rc-ic">${svgI('mic')}</span><span class="grow"><b>Travailler ces mots à l’oral</b><br><span class="muted small">Avec le prof, par séries de ${PF_VN} mots au plus</span></span><span class="chev" aria-hidden="true">›</span></a>`;
/* bloc de l'accueil, séparé de la leçon */
const pfLibreHome=()=>{const c=pfCurOf('libre'),on=c&&c.lines&&c.lines.length;return`<section class="pf-hero pf-lib" aria-labelledby="pf-lt">${pfArt('d-tout',true,'m')}<div class="pf-hb"><div><h2 id="pf-lt">Discussion libre</h2><p>${on?'En cours : '+esc(pfTitre(c)):'De tout et de rien, sur n’importe quel sujet.'}</p></div><a class="btn" href="${on?pfHref('libre',c.s):pfHref('libre','d-tout')}">${on?'Reprendre':'Discuter maintenant'}</a><a class="btn ghost" href="#/libre">Choisir un sujet</a></div></section>`};
document.addEventListener('submit',e=>{if(!e.target.closest('[data-pf-suj]'))return;e.preventDefault();const t=pfTxt(document.getElementById('pf-suj').value).slice(0,120);if(!t){document.getElementById('pf-suj').focus();return}PF_SUJ=t;go(pfHref('libre','d-perso'))});
