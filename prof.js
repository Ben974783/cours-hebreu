/* Le prof : écrans et gestes. */
/* ---------- écrans ---------- */
const pfSeg=(id,t,k,cur,o)=>`<div class="pf-g"><h2 id="${id}">${t}</h2><div class="pf-seg n${o.length}" role="group" aria-labelledby="${id}">${o.map(([v,l])=>`<button type="button" data-pf-seg="${k}" data-v="${v}" aria-pressed="${cur===v}">${l}</button>`).join('')}</div></div>`;
const pfG=()=>pfSeg('pf-gt','Je parle avec','profV',S.set.profV==='f'||S.set.profV==='m'?S.set.profV:'v',[['v','Les deux'],['f','Une femme'],['m','Un homme']]);
const pfAvec=(l,s)=>{const w=pfWho(l,s);return`Avec ${w.n}, ${w.g==='f'?'une femme':'un homme'}`};
function pfCurDef(){const c=pfCurOf('lecon');if(c&&parFind(c.l))return c;const L=parFind(parDefault())||LESSONS[0];return{l:L.id,s:pfScenes(L)[0],q:0,lines:[],neuf:1}}
const pfLname=L=>L.kind?esc(pfTxt(L.title)):`Leçon ${L.n}, ${esc(pfTxt(L.title))}`;
/* bloc de l'accueil : scène en cours, points à retravailler, réglage, autre scène */
function pfHome(){
  const c=pfCurDef(),L=parFind(c.l),er=pfStore().err.slice().reverse(),it=er.slice(0,2).map(e=>[e.phrase_he||e.juste_he,e.phrase_phon||e.juste,e.phrase_fr||e.pourquoi]).filter(x=>x[0]);
  hardIds().map(i=>ITEMS[i]).filter(Boolean).forEach(x=>{if(it.length<2)it.push([x.he,x.tr,x.fr])});
  return`<section class="pf-hero" aria-labelledby="pf-ht">${pfArt(c.s,true,pfWho(c.l,c.s).g)}<div class="pf-hb"><div><p class="pf-ey">Ta leçon à l’oral</p><h2 id="pf-ht">${PF_SC[c.s][0]}</h2><p>${pfLname(L)}.${c.q?` Question ${c.q} sur ${PF_Q}`:' '+pfAvec(L.id,c.s)}</p></div><a class="btn" href="#/prof?l=${c.l}&s=${c.s}">${c.q?'Reprendre':'Parler avec le prof'}</a></div></section>
  ${it.length?`<section aria-labelledby="pf-rt" class="pf-re"><div class="pf-rh"><h2 id="pf-rt">À retravailler</h2>${er.length?`<a href="#/erreurs">Mes erreurs (${er.length})</a>`:''}</div><div class="pf-2">${it.map(x=>`<div class="pf-err">${pfHe(x[0])}${x[1]&&S.set.tr?`<span>${esc(x[1])}</span>`:''}<small>${esc(x[2]||'')}</small></div>`).join('')}</div></section>`:''}
  <a class="btn ghost" href="#/scenes?l=${c.l}">Choisir une autre scène</a>${pfLibreHome()}`}
function pfAll(id){return(/^ia\d/.test(id)?INTERA:/^ip\d/.test(id)?INTERP:/^i\d/.test(id)?INTER:/^d\d/.test(id)?DEB:LESSONS).filter(x=>!x.soon)}
/* parler ou écrire : le choix est gardé */
const pfHref=(l,s)=>`#/${S.set.profM==='e'?'ecrire':'prof'}?l=${l}&s=${s}`;
const pfMode=()=>pfSeg('pf-mo','Mode','profM',S.set.profM==='e'?'e':'v',[['v','Parler'],['e','Écrire']]);
function rScenes(l){
  const L=(l&&l!=='libre'&&parFind(l))||parFind(pfCurDef().l);
  if(L.kind)return`<div class="pf stack"><div class="top"><a class="back" href="${L.back}" aria-label="Retour au vocabulaire">‹</a><h1>${esc(L.title)}, à l’oral</h1></div><p class="muted">Le prof travaille avec toi une série de ${PF_VN} mots au plus : d’abord ceux que tu as déjà vus, puis la suite. Pas d’autre mot nouveau.</p>${pfMode()}<div class="pf-list">${PF_VOC.map(s=>pfCarte(L.id,s)).join('')}</div>${pfG()}<details class="card"><summary>Mon genre, rythme, interruption et clé Gemini</summary><div class="stack pf-set">${pfSettings()}</div></details></div>`;
  const A=pfAll(L.id),i=A.findIndex(x=>x.id===L.id),nav=(x,t,d)=>x?`<a class="pf-ar" href="#/scenes?l=${x.id}" aria-label="Leçon ${x.n}">${d}</a>`:'<span class="pf-ar" aria-hidden="true"></span>';
  const ch=d=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  return`<div class="pf stack"><div class="pf-lt">${nav(A[i-1],'',ch('M12 4l-6 6 6 6'))}<div><p>${esc(levelById(parLevel(L.id)).name)} · Leçon ${L.n}</p><h1>${esc(pfTxt(L.title))}</h1></div>${nav(A[i+1],'',ch('M8 4l6 6-6 6'))}</div>
  <p class="muted">Le prof s’en tient aux mots de cette leçon et à ceux que tu as déjà vus.</p>${pfMode()}
  <div class="pf-list">${pfScenes(L).map(s=>pfCarte(L.id,s)).join('')}</div>
  <a class="btn ghost" href="#/libre">Parler d’autre chose : discussion libre</a>
  ${pfG()}<details class="card"><summary>Mon genre, rythme, interruption et clé Gemini</summary><div class="stack pf-set">${pfSettings()}</div></details></div>`}
function pfSettings(){const g=pfCfg();return`${pfSeg('pf-me','Je suis','parG',pfMe(),[['m','Un homme'],['f','Une femme']])}<p class="muted small">Le prof te parle toujours à ce genre.</p>
  ${pfSeg('pf-co','Corrections','profC',PF_CO[S.set.profC]?S.set.profC:'b',Object.entries(PF_CO).map(([k,x])=>[k,x[0]]))}
  ${pfSeg('pf-ry','Débit du prof','profR',S.set.profR==='n'?'n':'l',[['l','Lent'],['n','Normal']])}${pfSeg('pf-pa','Il attend ma réponse','profP',S.set.profP||'n',[['c','Peu'],['n','Normal'],['l','Longtemps']])}
  ${pfSeg('pf-di','Difficulté','profDiff',S.set.profDiff||'a',[['f','Plus facile'],['a','Mon niveau'],['d','Plus dur']])}
  ${pfSeg('pf-fr','Français','profFr',S.set.profFr||'n',[['p','Peu'],['n','Normal'],['b','Beaucoup']])}
  ${pfSeg('pf-df','Moment des corrections','profDif',S.set.profDif||'i',[['i','Tout de suite'],['f','À la fin']])}
  ${pfSeg('pf-du','Durée de la séance à l’oral','profDur',S.set.profDur||'0',[['0','Libre'],['5','5 min'],['10','10 min'],['15','15 min']])}
  <label class="par-f"><span>Mon objectif (facultatif)</span><input class="pf-in" maxlength="120" data-pf-set="profObj" value="${esc(S.set.profObj||'')}" autocomplete="off" placeholder="Exemple : préparer une réunion"></label>
  <label class="switch"><span>Phonétique</span><input type="checkbox" data-pf-set="tr" ${S.set.tr?'checked':''}></label>
  <label class="switch"><span>Voyelles (nikoud)</span><input type="checkbox" data-pf-set="nik" ${S.set.nik?'checked':''}></label>
  <label class="switch"><span>L’interrompre en parlant<br><span class="muted small">Sinon, utilise le bouton « Interrompre ». Avec des écouteurs seulement : sinon, il entend sa propre voix</span></span><input type="checkbox" data-pf-set="profBI" ${S.set.profBI?'checked':''}></label>
  <a class="btn ghost" href="#/cle">${g?`Ma clé Gemini (…${esc(g.k.slice(-4))}, ${pfCfgTemp()?'jusqu’à la fermeture':'sur cet appareil'})`:'Configurer la clé Gemini'}</a>
  ${(o=>o&&o.j===new Date().toLocaleDateString('fr-CA')?`<p class="muted small">Aujourd’hui sur cet appareil : ${+o.req||0} requêtes texte (${+o.tok||0} jetons), ${+o.voix||0} jetons vocaux, ${+o.refus||0} refus pour limite atteinte. Compteur indicatif : la référence est Google AI Studio.</p>`:'')((()=>{try{return JSON.parse(localStorage.getItem('hebreu-conso'))}catch(e){return null}})())}
  <button type="button" class="btn ghost danger" data-pf-oubli>Effacer mes conversations avec le prof</button><p class="muted small">Efface les séances en cours, le dernier bilan, les sujets déjà abordés et les erreurs relevées par le prof. Tes leçons et tes mots ne changent pas. Ta voix n’est jamais enregistrée ; les erreurs du prof de plus de 6 mois s’effacent seules.</p>`}
/* première configuration, sur chaque appareil : obtenir la clé, la coller, choisir combien de temps elle est gardée, la tester */
function pfKeyForm(){return`<section class="card stack pf-cle"><h2>Configurer le prof sur cet appareil</h2><p>La voix du prof vient de Gemini (Google). Il faut ta propre clé, gratuite dans les limites de Google. Elle se saisit une fois sur chaque appareil.</p>
  <ol class="par-steps"><li>Ouvre <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a> et connecte-toi avec ton compte Google.</li><li>Touche « Créer une clé API », puis copie-la.</li><li>Colle-la ici.</li></ol>
  <form data-pf-form class="stack"><label class="par-f"><span>Clé Gemini</span><input id="pf-key" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-describedby="pf-kst"></label>
  <fieldset class="pf-kd"><legend>Combien de temps la garder ?</legend><label class="se-c"><input type="radio" name="pf-dur" value="t" checked><span><b>Jusqu’à la fermeture</b><small>À saisir de nouveau la prochaine fois. Conseillé sur un appareil partagé</small></span></label><label class="se-c"><input type="radio" name="pf-dur" value="p" id="pf-gard"><span><b>La garder sur cet appareil</b><small>J’accepte qu’elle soit enregistrée dans ce navigateur, y compris après une mise à jour</small></span></label></fieldset>
  <button class="btn">Tester et enregistrer</button><div id="pf-kst" class="small" role="status"></div></form>
  <p class="muted small">La clé n’est ni publiée, ni incluse dans tes sauvegardes, ni envoyée ailleurs qu’à Google. Pendant une conversation, ta voix et le texte sont envoyés à Google : ne parle de rien de confidentiel. <a href="#/confidentialite">En savoir plus</a></p></section>`}
/* écran « Ma clé Gemini » : état, nouveau test, durée, remplacement, suppression */
let PF_REMPL=false;
function rCle(){const g=pfCfg();return`<div class="pf stack"><div class="top"><a class="back" href="#/reglages">‹ Réglages</a><h1>Ma clé Gemini</h1></div>
  ${g&&!PF_REMPL?`<section class="card stack"><p class="good-t">✓ Clé enregistrée</p><dl class="cl-d"><div><dt>Clé</dt><dd>•••••••• ${esc(g.k.slice(-4))}</dd></div><div><dt>Gardée</dt><dd>${pfCfgTemp()?'jusqu’à la fermeture':'sur cet appareil'}</dd></div><div><dt>Modèle vocal</dt><dd>${esc(g.live||'aucun')}</dd></div><div><dt>Modèle texte</dt><dd>${esc(g.txt||'aucun')}</dd></div></dl>
  <button type="button" class="btn" data-pf-kt>Tester la connexion</button><div id="pf-kst" class="small" role="status"></div>
  <button type="button" class="btn ghost" data-pf-kd>${pfCfgTemp()?'La garder sur cet appareil':'Ne plus la garder après la fermeture'}</button><button type="button" class="btn ghost" data-pf-kr>Remplacer la clé</button><button type="button" class="btn ghost danger" data-pf-del>Supprimer la clé de cet appareil</button>
  <p class="muted small">Supprimer la clé ici ne la désactive pas chez Google : pour cela, supprime-la aussi dans <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a>.</p></section>`:pfKeyForm()+(g?'<button type="button" class="btn ghost" data-pf-ka>Garder la clé actuelle</button>':'')}</div>`}
/* test réel : la clé est acceptée, les modèles existent, et une conversation vocale s'ouvre. Aucun son ni texte n'est envoyé. */
function pfTestVoix(k,live){return new Promise((ok,ko)=>{let ws,fini=false;const fin=(e)=>{if(fini)return;fini=true;clearTimeout(to);try{ws.onclose=ws.onmessage=null;ws.close()}catch(x){}e?ko(e):ok()},to=setTimeout(()=>fin(pfErr('Gemini ne répond pas. Vérifie ta connexion internet et réessaie.')),12000);
  try{ws=new WebSocket(PF_WS+'?key='+encodeURIComponent(k))}catch(e){return fin(pfErr('Connexion à Gemini impossible.'))}ws.binaryType='arraybuffer';
  ws.onopen=()=>ws.send(JSON.stringify({setup:{model:'models/'+live,generationConfig:{responseModalities:['AUDIO']}}}));
  ws.onmessage=e=>{let m;try{m=JSON.parse(typeof e.data==='string'?e.data:new TextDecoder().decode(e.data))}catch(x){return}if(m.setupComplete)fin()};ws.onclose=e=>fin(pfErr(pfWsTxt(e.reason||'')||'Gemini a refusé d’ouvrir la conversation vocale.'))})}
async function pfTester(k,dit){const L=[],m=x=>{L.push(x);dit('<ul class="cl-t">'+L.map(y=>`<li>${y}</li>`).join('')+'</ul>')};dit('Vérification de la clé…');
  const M=await pfModels(k);m('✓ Clé acceptée par Gemini');m('✓ Modèle vocal : '+esc(M.live));m(M.txt?'✓ Modèle texte : '+esc(M.txt):'! Aucun modèle texte : pas de traduction ni de mode écrit');
  await pfTestVoix(k,M.live);m('✓ Conversation vocale ouverte');return M}
function rProf(l,s){
  const P=pfStore(),L=(l&&parFind(l))||parFind(pfCurDef().l);s=PF_SC[s]&&pfScenes(L).includes(s)?s:pfScenes(L)[0];
  pfOuvre(L.id,s);
  return'<div class="pf pf-conv" id="pf-c"></div>'}
/* le prof a besoin du réseau : le dire avant, et proposer ce qui marche sans */
const pfHors=()=>navigator.onLine===false?'<div class="note-gen" role="status"><p><b>Hors connexion.</b> Le prof a besoin d’internet. En attendant :</p><p><a href="#/seance">une séance d’exercices</a> · <a href="#/conjuguer">conjuguer</a> · <a href="#/pro">un dialogue professionnel</a></p></div>':'';
window.addEventListener('online',()=>{if(!PV&&document.getElementById('pf-c'))pfDraw()});window.addEventListener('offline',()=>{if(!PV&&document.getElementById('pf-c'))pfDraw()});
function pfDraw(){
  const r=document.getElementById('pf-c'),c=pfStore().cur;if(!r||!c)return;const L=parFind(c.l),on=!!PV,sc=(PV&&PV.scene)||c.s,old=PF_OLD&&PF_OLD.c===c;
  r.innerHTML=`<div class="pf-top"><a class="back" href="${pfRet(c.l)}" aria-label="Retour aux scènes">‹</a><div class="pf-tt"><h1 id="pf-h">${esc(sc===c.s?pfTitre(c):PF_SC[sc][0])}</h1><p>${pfAvec(c.l,c.s)}${PF_SITU[c.s]?' · '+PF_NIVN[PF_SITU[c.s][3]]:''}</p></div><button type="button" class="pf-bil" data-pf-bilan ${on||old?'':'disabled'}>Bilan</button></div><div id="pf-bar"></div>
  <div id="pf-artw">${noaOn()?noaConv(c,PF_MSG&&PF_ETA==='err'?'erreur':'accueil'):pfArt(sc,true,pfWho(c.l,c.s).g)}</div>
  ${!pfCfg()?pfKeyForm():`<div id="pf-log" class="pf-log"></div>
  ${on?`<div class="pf-dock"><div class="pf-mic"><span class="pf-dot" aria-hidden="true"></span><span id="pf-st" role="status"></span><span class="pf-lv" aria-hidden="true"><i id="pf-lvl"></i></span></div><div class="pf-2"><button type="button" class="btn pf-w" data-pf-mute aria-pressed="${!!PV.mute}">${PV.mute?'Rouvrir le micro':'Couper le micro'}</button><button type="button" class="btn pf-dark" data-pf-rep>Répéter</button><button type="button" class="btn pf-w" data-pf-int disabled>Interrompre</button></div><button type="button" class="btn pf-w" data-pf-nat hidden>Écouter un natif</button><button type="button" class="btn pf-w" data-pf-bilan>Bilan</button></div>`
  :`<div class="pf-go stack"><p class="pf-eta ${PF_MSG?PF_ETA||'pause':'pret'}"><span aria-hidden="true"></span>${PF_MSG?PF_ETA==='err'?'Interrompu':'En pause':c.q||old?'Prêt à reprendre':'Prêt'}</p>${PF_MSG?`<p id="pf-msg" class="pf-err" role="alert" tabindex="-1">${esc(PF_MSG)}</p>`:''}${pfHors()}<p>${L.kind==='libre'?'Discussion libre : '+esc(pfTitre(c)):pfLname(L)+'. '+esc(pfDesc(L,c.s))}.</p><button type="button" class="btn" data-pf-start>${c.q||old?'Reprendre':'Commencer à parler'}</button>${old?'<button type="button" class="btn ghost" data-pf-bilan>Bilan</button>':''}${c.q?'<button type="button" class="btn ghost" data-pf-zero>Recommencer depuis le début</button>':''}<a class="btn ghost" href="#/ecrire?l=${c.l}&s=${c.s}">Écrire plutôt que parler</a><details class="pf-how"><summary>Comment ça marche</summary><p class="muted small">Le prof parle, puis c’est à toi : prends ton temps. Touche « J’ai fini » pour qu’il réponde tout de suite. Dis « je ne sais pas » si tu bloques. Il faut une connexion internet.</p></details></div>`}`}`;
  pfHead();pfLog();if(on)pfState(PV.st)}
function pfHead(){const c=PV?PV.c:pfStore().cur,b=document.getElementById('pf-bar');if(!b||!c)return;
  b.innerHTML=pfType(c.l)==='libre'?'':`<div class="pf-bar" role="img" aria-label="Question ${c.q} sur ${PF_Q}">${Array.from({length:PF_Q},(_,i)=>`<i class="${i<c.q?'on':''}"></i>`).join('')}</div>`;
  const s=(PV&&PV.scene)||c.s,h=document.getElementById('pf-h');if(h&&s!==c.s&&h.textContent!==PF_SC[s][0]){h.textContent=PF_SC[s][0];if(!noaOn())document.getElementById('pf-artw').innerHTML=pfArt(s,true,pfWho(c.l,c.s).g)}}
/* masculin / féminin : paires de la leçon, avec le bon mot surligné */
const PF_NUM={un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10};
function pfPairs(L){const m={};(L.words||[]).forEach(w=>{if(!Array.isArray(w))return;const g=/^(.*?)\s*\((masc|fém)/.exec(w[2]||'');if(!g)return;let k=g[1].trim();if(k==='une')k='un';(m[k]=m[k]||{})[g[2]==='masc'?'m':'f']=w[0]});
  return Object.entries(m).filter(([,v])=>v.m&&v.f).map(([k,v])=>({k:PF_NUM[k]||k,m:v.m,f:v.f}))}
function pfTable(co){const L=parFind(pfStore().cur.l),P=pfPairs(L);if(!P.length||!co)return'';const w=pfPlain((co.juste_he||'')).split(' ');let g='',i=P.findIndex(p=>w.includes(pfPlain(p.m))&&(g='m')||w.includes(pfPlain(p.f))&&(g='f'));if(i<0)return'';
  const a=Math.max(0,Math.min(i-1,P.length-3));return`<table class="pf-tab"><caption class="sr-only">Masculin et féminin, le bon mot est surligné</caption><thead><tr><td></td><th scope="col">Masculin</th><th scope="col">Féminin</th></tr></thead><tbody>${P.slice(a,a+3).map(p=>`<tr><th scope="row">${esc(p.k)}</th>${['m','f'].map(x=>`<td>${p===P[i]&&x===g?`<mark>${pfHe(p[x])}</mark>`:pfHe(p[x])}</td>`).join('')}</tr>`).join('')}</tbody></table>`}
const pfTr=t=>t&&S.set.tr?`<span class="pf-ph">${esc(t)}</span>`:'';
const pfTour=id=>[PV,PF_OLD,PW].filter(Boolean).flatMap(v=>v.log.map(x=>[v,x])).find(y=>y[1].id===id);
function pfBub(x){let h='';const imm=(pfStore().cur||{}).s==='m-imm'&&!x.vfr,fr=t=>!t?'':imm?'':`<span class="pf-fr">${esc(t)}</span>`;
  if(x.u)h+=`<div class="pf-b me">${x.u.he?pfHe(x.u.he)+pfTr(x.u.phon)+(x.u.inc?'<small class="pf-inc">Transcription incertaine : aucune correction</small>':x.u.etr?'<small>Phrase retrouvée par l’IA d’après ta voix</small>':''):!x.u.etr?`<span dir="auto" class="pf-raw">${esc(x.u.raw)}</span>`:x.u.fr?`<span class="pf-raw">${esc(x.u.fr)}</span>`:`<span class="pf-flou">${x.att?'Je relis ta phrase…':'Phrase mal entendue, non transcrite'}</span>`}</div>`;
  (S.set.profDif==='f'?[]:x.co).forEach(c=>{h+=`<div class="pf-b co">${c.te?`<span class="pill ty">${esc(PED_TE[c.te][0])}</span> `:''}<s>${esc(c.faux)}</s> <strong>${esc(c.juste)}</strong>${c.pourquoi?' : '+esc(c.pourquoi):''}${c.dout?`<small class="pf-v">${esc(c.note||'Le prof s’est contredit sur ce point : ne retiens pas cette correction.')}</small>`:pfVerifTxt(c)}${c.ex_he&&!c.dout?`<div class="pf-cb">Autre exemple : ${pfHe(c.ex_he)}${c.ex_fr?`<span class="pf-fr">${esc(c.ex_fr)}</span>`:''}</div>`:''}${c.phrase_he&&!c.dout?`<div class="pf-cb">${pfHe(c.phrase_he)}${PV&&PV.log.includes(x)?`<button type="button" class="btn small pf-w" data-pf-rept="${x.id}">Me la faire répéter</button>`:`<button type="button" class="btn small pf-w" data-say="${esc(c.phrase_he)}">Écouter</button>`}</div>`:''}</div>`});
  if(x.p)h+=`<div class="pf-b pr">${x.p.ph?x.p.ph.map(f=>f.he?`${pfHe(f.he)}${pfTr(f.phon)}${fr(f.fr)}`:`<span class="pf-fx">${esc(f.fr)}</span>`).join(''):`<span dir="auto" class="pf-raw">${esc(pfNet(x.p.raw)||'…')}</span>${x.att?'<span class="pf-att">Traduction…</span>':''}`}${imm&&x.p.ph&&x.p.ph.some(f=>f.fr&&f.he)?`<button type="button" class="btn small pf-w" data-pf-vfr="${x.id}">Voir en français</button>`:''}${x.brut&&!x.att&&!x.der?`<button type="button" class="btn small pf-w" data-pf-retr="${x.id}">Relancer la traduction</button>`:''}</div>`;return h}
function pfLog(){const e=document.getElementById('pf-log');if(!e)return;const c=pfStore().cur,old=PF_OLD&&PF_OLD.c===c?PF_OLD.log:[],l=old.concat(PV?PV.log:[]);
  const co=l.slice(-3).flatMap(x=>x.co).pop(),fini=PV&&PV.fini;
  l.forEach((x,i)=>{x.der=i===l.length-1});e.innerHTML=l.map(pfBub).join('')+'<div id="pf-live"></div>'+pfTable(co)+(l.some(x=>x.p&&x.p.ph)?'<p class="muted small">Voyelles, traductions et corrections proposées par l’IA, non vérifiées.</p>':'')+(l.length&&l[l.length-1].brut?'<p class="muted small">Traduction indisponible pour l’instant (Gemini saturé ou limite gratuite atteinte).</p><button type="button" class="btn small pf-w" data-pf-tr>Traduire maintenant</button>':'')+(fini?'<button type="button" class="btn" data-pf-bilan>Séance terminée : voir mon bilan</button>':'');
  pfLive();const n=l[l.length-1],ph=n&&n.p&&n.p.ph&&n.p.ph.find(f=>PF_NATIF[pfPlain(f.he)]),b=document.querySelector('[data-pf-nat]');if(b){b.hidden=!ph;if(ph)b.dataset.pfNat=PF_NATIF[pfPlain(ph.he)]}}
function pfLive(){const e=document.getElementById('pf-live');if(!e||!PV)return;e.innerHTML=(PV.inT.trim()?`<div class="pf-b me">${pfEtr(PV.inT)?'<span class="pf-flou">Je t’écoute…</span>':`<span dir="auto" class="pf-raw">${esc(PV.inT.trim())}</span>`}</div>`:'')+(PV.outT.trim()?`<div class="pf-b pr"><span dir="auto" class="pf-raw">${esc(pfNet(PV.outT)||'…')}</span></div>`:'');
  if(PV.log.length||PV.outT){const t=document.getElementById('pf-log').getBoundingClientRect(),d=document.querySelector('.pf-dock'),lim=innerHeight-(d?d.offsetHeight:0)-12;if(t.bottom>lim)window.scrollBy(0,t.bottom-lim)}}
function rBilan(){
  const R=pfStore().last;if(!R)return`<div class="pf stack"><h1>Bilan de séance</h1><p class="card">Aucune séance pour l’instant.</p><a class="btn" href="#/scenes">Choisir une scène</a></div>`;
  if(R.wait&&Date.now()-R.t>12e4)delete R.wait;
  const L=parFind(R.l)||LESSONS[0],sc=pfScenes(L),nx=sc[(sc.indexOf(R.s)+1)%sc.length];
  return`<div class="pf stack"><h1>Bilan de séance</h1>${R.wait?'<p class="card" role="status">Je prépare ton bilan…</p>':`
  ${R.n?`<p class="pf-res">${plural(R.n,'réponse','réponses')} · ${R.ech?plural(R.ech,'échange','échanges'):plural(R.q||0,'question','questions')} · ${R.d} min</p>`:''}
  ${R.th?`<p class="muted small">Thème : ${esc(R.th)}${R.juste?' · '+plural(R.juste,'réponse sans correction','réponses sans correction'):''}</p>`:''}
  ${R.emp&&R.emp.t?`<section class="pf-sec"><h2>Mots travaillés</h2><p class="card">Tu as dit ${R.emp.n} des ${R.emp.t} mots${L.kind?' de la série':' de la leçon'}.${R.emp.r.some(i=>ITEMS[i])?'<br><span class="muted">À replacer la prochaine fois : </span>'+R.emp.r.filter(i=>ITEMS[i]).map(i=>pfHe(ITEMS[i].he)+' '+esc(pfTxt(ITEMS[i].fr))).join(', ')+'.':''}</p></section>`:''}
  <section class="pf-sec"><h2>Mes erreurs</h2>${R.err.length?R.err.map(e=>`<div class="pf-err pf-l"><p><s>${esc(e.faux)}</s> <strong>${esc(e.juste)}</strong></p>${e.phrase_he?pfHe(e.phrase_he):''}${e.phrase_fr?`<span class="pf-fr">${esc(e.phrase_fr)}</span>`:''}${e.pourquoi?`<small>${esc(e.pourquoi)}</small>`:''}${pfVerifTxt(e)}</div>`).join('')+(pfRedoList(R.err).length?'<button type="button" class="btn" data-pf-redo="last">Refaire ces phrases</button>':'')+(R.err.some(pfAjoutable)?'<button type="button" class="btn ghost" data-pf-carnet="last">Ajouter à mon carnet de révision</button><p class="muted small">Seulement si la correction te semble juste. Elle revient demain, puis à 3 et 7 jours.</p>':''):'<p class="card">Aucune erreur relevée dans cette séance.</p>'}</section>
  ${(()=>{const n={};R.err.forEach(e=>{if(e.te&&!e.dout)n[e.te]=(n[e.te]||0)+1});const l=Object.entries(n).filter(([t])=>PED_TE[t]).sort((a,b)=>b[1]-a[1]).slice(0,3);return l.length?`<section class="pf-sec"><h2>Exercices conseillés</h2>${l.map(([t,x])=>`<div class="card"><b>${esc(PED_TE[t][0])}</b> <span class="muted small">· ${plural(x,'correction','corrections')}</span>${pedRule(t)}<button type="button" class="btn small" data-pf-type="${t}">M’entraîner sur ce point</button></div>`).join('')}</section>`:''})()}
  ${R.mots.length?`<section class="pf-sec"><h2>Mots nouveaux</h2><div class="pf-2">${R.mots.map(m=>`<div class="pf-new">${pfHe(m.he)}<span>${esc([m.phon,m.fr].filter(Boolean).join(', '))}</span></div>`).join('')}</div></section>`:''}
  ${R.phr.length?`<section class="pf-sec"><h2>${R.phr.length===3?'Trois phrases':'Phrases'} à redire</h2><div class="pf-phr">${R.phr.map((p,i)=>`<div><button type="button" class="spk pf-pl" data-say="${esc(p.he)}" aria-pressed="false" aria-label="Écouter la phrase ${i+1}"><svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18" fill="currentColor"><path d="M2 1l13 8-13 8z"/></svg></button><div>${pfHe(p.he)}${pfTr(p.phon)}<span class="pf-fr">${esc(p.fr)}</span></div></div>`).join('')}</div></section>`:''}
  <p class="muted small">${R.part?'Gemini n’a pas pu compléter ce bilan : les phrases viennent de tes corrections et de ta leçon. ':'Contenu proposé par l’IA, non vérifié. '}Écoute avec la voix de ton appareil. Tes erreurs seront reprises à la prochaine séance.</p>`}
  <div class="pf-2"><a class="btn pf-w" href="#/">Terminer</a><a class="btn pf-dark" href="${L.kind==='libre'?'#/libre':pfHref(L.id,nx)}">${L.kind==='libre'?'Autre sujet':L.kind?'Continuer ces mots':'Scène suivante'}</a></div></div>`}
/* exercice à partir des phrases corrigées : remettre en ordre, ou écrire si la phrase est courte */
const pfRedoList=l=>l.filter(e=>!e.dout&&/[א-ת]/.test(e.phrase_he||'')&&e.phrase_fr);
function pfRedo(l){const L=pfRedoList(l).slice(0,10);if(!L.length){toast('Aucune phrase à refaire.');return}
  startQuiz(L.map(e=>{const he=e.phrase_he.trim(),it={id:null,he,fr:e.phrase_fr,tr:e.phrase_phon||''},n=he.split(/\s+/).length;return n>=3?{t:'order',item:it,toks:shuffle(he.split(' '))}:mkType(it)}),{kind:'erreurs',ref:'prof',label:'Mes erreurs avec le prof'})}
function rErreurs(){const E=pfStore().err;return`<div class="pf stack"><div class="top"><a class="back" href="#/" aria-label="Retour à l’accueil">‹</a><h1>Mes erreurs</h1></div><p class="muted">Le prof reprend à chaque séance les 8 plus fréquentes, puis les plus récentes. Retire celles que tu maîtrises.</p>${pfRedoList(E).length?'<button type="button" class="btn" data-pf-redo="all">M’entraîner sur ces phrases</button><p class="muted small">Phrases corrigées par l’IA, non validées.</p>':''}${E.length?E.map((e,i)=>`<div class="pf-err pf-l"><p><s>${esc(e.faux)}</s> <strong>${esc(e.juste)}</strong></p>${e.phrase_he?pfHe(e.phrase_he):''}<small>${esc(e.pourquoi||'')}${e.n>1?' · vue '+e.n+' fois':''}</small>${pfVerifTxt(e)}<button type="button" class="btn small pf-w" data-pf-ok="${i}">C’est acquis</button>${pfAjoutable(e)&&!pfAuCarnet(e)?`<button type="button" class="btn small pf-w" data-pf-carnet="${i}">Au carnet</button>`:''}</div>`).reverse().join(''):'<p class="card">Aucune erreur à retravailler.</p>'}</div>`}

/* dans les leçons : section « À l'oral » (avant la vidéo) et raccourci en tête */
const pfTiles=id=>{const L=parFind(id);return`<div class="pf-tiles">${pfScenes(L).map(s=>`<a href="#/prof?l=${id}&s=${s}">${pfArt(s,true,pfWho(id,s).g)}<b>${PF_SC[s][0]}</b><small>${pfAvec(id,s)}</small></a>`).join('')}</div><p class="muted small">Le prof s’en tient aux mots de cette leçon et à ceux que tu as déjà vus, puis te donne un bilan. Connexion internet nécessaire.</p>`};
const pfLesson=id=>`<section class="card stack pf-les"><h2>À l’oral</h2>${pfTiles(id)}</section>`;
function pfLessonTop(){const m=/^#\/(?:cours|debutant|inter|plus|avance)\/([a-z]+\d+)(?:\/|$)/.exec((location.hash||'').split('?')[0]),L=m&&parFind(m[1]),t=document.querySelector('#app>.top');
  if(L&&!L.soon&&t&&!document.querySelector('.pf-lgo'))t.insertAdjacentHTML('afterend',`<a class="pf-lgo" href="#/scenes?l=${L.id}">${svgI('mic')}<span>Parler de cette leçon avec le prof</span><span class="chev" aria-hidden="true">›</span></a>`)}

/* effacer les données de conversation, sur confirmation */
async function pfOubli(){const r=await ask({title:'Effacer mes conversations ?',body:'<p>Les séances en cours avec le prof, le dernier bilan, les sujets déjà abordés, les erreurs relevées par le prof et les mots déjà dits à l’oral sont effacés de cet appareil. Tes leçons, tes mots et tes révisions restent.</p>',actions:[{v:'no',l:'Garder',primary:1},{v:'ok',l:'Effacer',danger:1}]});if(r!=='ok')return;
  if(PV)pfStop();PF_OLD=PW=null;PF_MSG='';S.prof=pfNorm(null);try{localStorage.removeItem(PF_MKEY);localStorage.removeItem('hebreu-conso')}catch(e){}save();toast('Conversations effacées.');route()}
/* depuis le bilan : exercices de l'application sur le même point */
function pfReprendre(t){if(ped().err.some(e=>e.t===t&&ITEMS[e.id]))return startCible(t);startSeance(5,t==='conj'?'conj':t==='sens'?'voc':'gram')}

/* ---------- gestes ---------- */
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(q('[data-pf-start]'))return void pfStart();
  if(q('[data-pf-int]'))return void pfInt();
  if(q('[data-pf-tr]')){const v=PV||PF_OLD,x=v&&v.log[v.log.length-1];if(x){Object.keys(PF_REPOS).forEach(k=>delete PF_REPOS[k]);x.re=0;pfSuivi(v,x);pfLog()}return}
  if(b=q('[data-pf-retr]')){const y=pfTour(+b.dataset.pfRetr);if(y){Object.keys(PF_REPOS).forEach(k=>delete PF_REPOS[k]);y[1].re=9;pfSuivi(y[0],y[1]);pfLog()}return}
  if(b=q('[data-pf-vfr]')){const y=pfTour(+b.dataset.pfVfr);if(y){y[1].vfr=1;if(document.getElementById('pw-log'))pwLog();else pfLog()}return}
  if(b=q('[data-pf-rept]')){const v=PV,y=pfTour(+b.dataset.pfRept),c=y&&y[1].co.find(c=>c.phrase_he&&!c.dout);if(v&&v.ok&&v.ws&&v.ws.readyState===1&&c){pfHush(v);v.ws.send(JSON.stringify({realtimeInput:{text:'Dis lentement cette phrase, puis fais-la-moi répéter : '+pfTxt(c.phrase_he)}}))}return}
  if(q('[data-pf-oubli]'))return void pfOubli();
  if(b=q('[data-pf-type]'))return void pfReprendre(b.dataset.pfType);
  if(b=q('[data-pf-redo]'))return void pfRedo(b.dataset.pfRedo==='all'?pfErrTop(10):(pfStore().last||{}).err||[]);
  if(q('[data-pf-bilan]'))return void pfBilan();
  if(q('[data-pf-zero]')){const c=pfStore().cur;c.q=0;c.lines=[];pfVarie(c,parFind(c.l));PF_OLD=null;PF_MSG='';save();return pfDraw()}
  if(b=q('[data-pf-mute]')){if(!PV)return;PV.mute=!PV.mute;b.setAttribute('aria-pressed',PV.mute);b.textContent=PV.mute?'Rouvrir le micro':'Couper le micro';return pfState(PV.st)}
  if(q('[data-pf-rep]')){const v=PV;if(v&&!v.src.size&&v.last.length)v.last.forEach(x=>pfSched(v,x));else if(v&&!v.last.length)toast('Le prof n’a pas encore parlé.');return}
  if((b=q('[data-pf-nat]'))&&b.dataset.pfNat){new Audio(b.dataset.pfNat).play().catch(()=>toast('Enregistrement indisponible.'));return}
  if(b=q('[data-pf-seg]')){const k=b.dataset.pfSeg;S.set[k]=b.dataset.v;save();if((k==='profV'||k==='profM')&&!(view&&view.tab==='set')){const y=scrollY;route();window.scrollTo(0,y);const f=document.querySelector(`[data-pf-seg="${k}"][data-v="${S.set[k]}"]`);if(f)f.focus({preventScroll:true});return}document.querySelectorAll(`[data-pf-seg="${k}"]`).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===S.set[k]));return}
  if(b=q('[data-pf-carnet]')){const k=b.dataset.pfCarnet;pfCarnet(k==='last'?(pfStore().last||{}).err||[]:[pfStore().err[+k]].filter(Boolean));return route()}
  if(b=q('[data-pf-ok]')){pfStore().err.splice(+b.dataset.pfOk,1);save();return route()}
  if(b=q('[data-pf-kt]')){const st=document.getElementById('pf-kst'),g=pfCfg();b.disabled=true;pfTester(g.k,h=>{st.innerHTML=h}).then(m=>{pfCfgSet(Object.assign({},g,{live:m.live,txt:m.txt||'',txts:m.txts}),!pfCfgTemp())},x=>{st.innerHTML=`<p class="bad-t">✗ ${esc(x.message)}</p>`}).then(()=>{b.disabled=false});return}
  if(q('[data-pf-kd]')){const g=pfCfg(),t=pfCfgTemp();pfCfgSet(g,t);toast(t?'Clé gardée sur cet appareil.':'La clé sera oubliée à la fermeture.');return route()}
  if(q('[data-pf-kr]')){PF_REMPL=true;return route()}
  if(q('[data-pf-ka]')){PF_REMPL=false;return route()}
  if(q('[data-pf-del]')){if(PV)pfStop();pfCfgSet(null);toast('Clé supprimée de cet appareil.');route()}});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.pfSet;if(!k)return;S.set[k]=e.target.type==='checkbox'?e.target.checked:e.target.value.slice(0,120);save()});
document.addEventListener('submit',async e=>{const f=e.target.closest('[data-pf-form]');if(!f)return;e.preventDefault();
  const st=document.getElementById('pf-kst'),k=document.getElementById('pf-key').value.trim(),b=f.querySelector('button');if(!k){st.textContent='Colle d’abord ta clé.';return}
  if(!/^[\w.-]{20,200}$/.test(k)){st.textContent='Ce texte ne ressemble pas à une clé Gemini : lettres, chiffres, tirets, sans espace.';return}
  b.disabled=true;st.textContent='Vérification…';
  const gard=document.getElementById('pf-gard').checked,ici=()=>document.getElementById('pf-kst')===st;
  try{const m=await pfTester(k,h=>{st.innerHTML=h});if(!ici())return;pfCfgSet({k,live:m.live,txt:m.txt||'',txts:m.txts},gard);PF_REMPL=false;toast(gard?'Clé testée et gardée sur cet appareil.':'Clé testée, gardée jusqu’à la fermeture.');if(document.getElementById('pf-c'))pfDraw();else if(document.getElementById('pw-c'))pwDraw();else route()}
  catch(x){st.innerHTML=`<p class="bad-t">✗ ${esc(x.message)}</p><p>La clé n’a pas été enregistrée.</p>`;b.disabled=false}});
/* quitter l'écran ou l'application coupe le micro ; la séance reste reprenable */
window.addEventListener('hashchange',()=>{if(PV&&!/^#\/prof(\?|$)/.test(location.hash))pfStop()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&PV)pfFail('Conversation mise en pause. Touche « Reprendre » pour continuer.',1)});
window.addEventListener('pagehide',()=>{if(PV)pfStop()});
