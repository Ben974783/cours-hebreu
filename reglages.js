/* ========== RÉGLAGES ========== */
function voiceStatusText(){
  if(voiceState==='unsupported')return'La synthèse vocale n’est pas disponible dans ce navigateur. Tu peux apprendre avec le texte et la phonétique.';
  if(voiceState==='loading')return'Recherche des voix de l’appareil…';
  if(voiceState==='none')return'Aucune voix hébraïque détectée sur cet appareil. Le texte et la phonétique restent utilisables.';
  return'Voix hébraïque détectée : '+(heVoice?heVoice.name:'')+(heVoices.length>1?' ('+heVoices.length+' disponibles)':'')+'.'}
function refreshVoiceStatus(){const e=$('#voice-status');if(e)e.textContent=voiceStatusText();
  const s=$('#s-voice');if(s&&heVoices.length)s.innerHTML=heVoices.map(v=>`<option value="${esc(v.name)}" ${heVoice&&heVoice.name===v.name?'selected':''}>${esc(v.name)}</option>`).join('')}
function counts(){return{mots:knownIds().length,lecons:LESSONS.filter(l=>S.done[l.id]).length,tests:Object.keys(S.done).filter(k=>/^test/.test(k)).length}}
/* Test des sons : écouter chaque cas ambigu et voir exactement le texte envoyé à la voix */
const SONS_L=[['בַּ','b','« ba »'],['בַ','v','« va »'],['כָּ','k','« ka »'],['כָ','kh','« kha » (comme ח)'],['ךְ','kh','final : « kh »'],['פָּ','p','« pa »'],['פָ','f','« fa »  (voix : à vérifier)'],['שָׁ','sh','« cha » de « chat »'],['שָׂ','s','« sa »'],['סָ','s','« sa »'],['וָ','v','« va »'],['בְּ','b','préfixe « be- » (dans)'],['בְ','v','« ve- »'],['כְּ','k','préfixe « ke- » (comme)'],['לְ','l','« le- » (à)'],['וְ','v','« ve- » (et)']];
const SONS_W=[['שִׁיר','shir','chanson'],['שִׂים','sim','mettre'],['שָׂם','sam','il a mis'],['שָׁם','sham','là-bas'],['סֵפֶר','séfer','livre'],['סִפֵּר','siper','il a raconté'],['פָּרִיז','paris','Paris'],['פְּרִי','pri','fruit'],['הַפְסָקָה','hafsaka','pause'],['כְּבָר','kvar','déjà'],['כַּלָּה','kala','mariée'],['כָּלָה','kala','elle a fini'],['בַּיִת','bayit','maison'],['אָבִיב','aviv','printemps'],['לָבוֹא','lavo','venir'],['לִכְתּוֹב','likhtov','écrire'],['חֲבֵרִים',"h'averim",'amis'],['תַּפּוּחַ',"tapouah'",'pomme']];
const SONS_CMP=[['תַּפּוּחַ','pomme',"tapouah'"],['מַפָּה','carte, nappe','mapa'],['כִּפָּה','kippa','kipa'],['חֻפָּה','dais nuptial',"h'oupa"],['סַבָּא','grand-père','saba'],['שַׁבָּת','shabbat','shabat'],['סֵפֶר','livre','séfer'],['מִשְׁפָּחָה','famille',"mishpah'a"]];
function rSons(){
  const row=x=>`<div class="wrow"><span class="he big" lang="he" dir="rtl">${esc(x[0])}</span><div class="grow"><b>${esc(x[1])}</b> · ${esc(x[2])}<br><span class="muted small">Envoyé à la voix : <span class="he" lang="he" dir="rtl">${esc(spoken(x[0]))}</span></span></div>${spk(x[0])}</div>`;
  return`<div class="top"><a class="back" href="#/reglages">‹ Réglages</a><h1>Test des sons</h1></div><div class="stack">
  <p class="note-gen"><b>Pourquoi ce test ?</b> La voix de l’appareil ignore les points de l’hébreu (nikoud), y compris le dagesh du ב, כ, פ et les points du ש. L’app remplace donc, pour les lettres isolées et les syllabes, la lettre ambiguë par une lettre sans ambiguïté (ב sans point → ו, כ sans point → ח, כּ → ק, שׂ → ס). Écoute chaque ligne et signale celles qui sonnent faux.</p>
  <section class="card stack"><h2>Comparer les lectures</h2><p class="muted small">Sur ton appareil, écoute les 3 lectures de chaque mot. Choisis ensuite la lecture qui sonne juste le plus souvent : elle s’appliquera à toute l’app.</p>
  ${SONS_CMP.map(w=>`<div class="wrow"><span class="he big" lang="he" dir="rtl">${esc(w[0])}</span><div class="grow"><b>${esc(w[1])}</b> · ${esc(w[2])}</div><div class="row cmp">${[['plene','A'],['nik','B'],['dag','C']].map(m=>`<button type="button" class="btn ghost small" data-act="saycmp" data-m="${m[0]}" data-t="${esc(w[0])}" aria-label="Lecture ${m[1]} : ${esc(w[2])}">${m[1]}</button>`).join('')}</div></div>`).join('')}
  <fieldset class="switch"><legend>Lecture utilisée dans l’app<br><span class="muted small">A : lettres pleines · B : avec nikoud (par défaut) · C : dagesh conservé</span></legend><div class="seg" role="radiogroup">${[['plene','A'],['nik','B'],['dag','C']].map(x=>`<label class="segi"><input type="radio" name="s-saym" value="${x[0]}" ${(S.set.saym||'nik')===x[0]?'checked':''}><span>${x[1]}</span></label>`).join('')}</div></fieldset>
  <p class="muted small">Un mot reste faux avec toutes les lectures ? Note-le et envoie-le moi : je l’ajoute à la liste de corrections de l’app.</p></section>
  <section class="card stack"><h2>Lettres et syllabes</h2>${SONS_L.map(row).join('')}</section>
  <section class="card stack"><h2>Mots</h2><p class="muted small">Pour les mots entiers, la voix choisit seule la prononciation : c’est ici qu’un écart peut rester.</p>${SONS_W.map(row).join('')}</section></div>`}
function rSettings(){
  const c=counts();setTimeout(async()=>{const e=document.getElementById('off-slot');if(e)e.outerHTML=await rOffline()},0);
  return`<div class="top"><h1>Réglages</h1></div><div class="stack">
  <section class="card" aria-labelledby="g1"><h2 id="g1">Affichage</h2>
  <fieldset class="switch theme-set"><legend>Apparence<br><span class="muted small">Le choix est appliqué tout de suite</span></legend><div class="seg" role="radiogroup">${[['auto','Suivre l’appareil'],['light','Clair'],['dark','Sombre']].map(x=>`<label class="segi"><input type="radio" name="s-theme" value="${x[0]}" ${(S.set.theme||'auto')===x[0]?'checked':''}><span>${x[1]}</span></label>`).join('')}</div></fieldset>
  <label class="switch"><span>Voyelles (nikoud)<br><span class="muted small">Les points sous les lettres</span></span><input type="checkbox" id="s-nik" ${S.set.nik?'checked':''}></label>
  <label class="switch"><span>Phonétique<br><span class="muted small">Prononciation en lettres latines</span></span><input type="checkbox" id="s-tr" ${S.set.tr?'checked':''}></label>
  ${rPhon()}
  <label class="switch"><span>Taille de l’hébreu<br><span class="muted small">Plus grand = voyelles plus lisibles</span></span><select id="s-size"><option value="s" ${S.set.size==='s'?'selected':''}>Petite</option><option value="m" ${S.set.size==='m'?'selected':''}>Normale</option><option value="l" ${S.set.size==='l'?'selected':''}>Grande</option><option value="xl" ${S.set.size==='xl'?'selected':''}>Très grande</option></select></label>
  <label class="switch"><span>Police de l’hébreu<br><span class="muted small">Moderne (sans empattement) ou classique (Frank Ruhl)</span></span><select id="s-hefont"><option value="sans" ${S.set.hefont!=='serif'?'selected':''}>Moderne</option><option value="serif" ${S.set.hefont==='serif'?'selected':''}>Classique</option></select></label>
  <div class="switch"><span>Aperçu</span><span>${heHtml('שָׁלוֹם, מָה שְׁלוֹמְךָ?')}</span></div></section>
  <section class="card" aria-labelledby="g2"><h2 id="g2">Audio</h2>
  <p class="small voice-st" id="voice-status" role="status">${esc(voiceStatusText())}</p>
  <label class="switch"><span>Lire après une bonne réponse<br><span class="muted small">Prononce le mot dans les quiz. « Écouter » reste disponible partout.</span></span><input type="checkbox" id="s-autoq" ${S.set.autoq?'checked':''}></label>
  <label class="switch"><span>Vitesse de la voix<br><span class="muted small">Plus lent = plus clair</span></span><select id="s-rate"><option value="0.6" ${S.set.rate==0.6?'selected':''}>Lent</option><option value="0.8" ${S.set.rate==0.8?'selected':''}>Normal</option><option value="1" ${S.set.rate==1?'selected':''}>Rapide</option></select></label>
  <label class="switch"><span>Voix</span><select id="s-voice">${heVoices.map(v=>`<option value="${esc(v.name)}" ${heVoice&&heVoice.name===v.name?'selected':''}>${esc(v.name)}</option>`).join('')||'<option>Voix par défaut</option>'}</select></label>
  <div class="switch"><span>Test des sons<br><span class="muted small">Lettres, dagesh, ש / שׂ, mots</span></span><a class="btn ghost small" href="#/sons">Ouvrir</a></div>
  <div class="switch"><span>Tester la voix</span><button class="spk wide" data-say="שָׁלוֹם, מָה שְׁלוֹמְךָ? אֲנִי לוֹמֵד עִבְרִית בְּתֵל אָבִיב." aria-pressed="false">${SPK}<span class="spk-t">Écouter</span></button></div>
  <details class="help"><summary>Obtenir une voix plus naturelle</summary>${IS_IOS?`<ol class="steps"><li>Réglages › Accessibilité › Contenu énoncé › Voix › Hébreu.</li><li>Télécharge la version « Améliorée » ou « Premium » si elle est proposée.</li><li>Reviens ici, ferme et rouvre la page, puis choisis-la dans « Voix ».</li></ol>`:`<p class="muted small" style="margin-top:8px">Les voix viennent de ton appareil. Dans les réglages de synthèse vocale de ton système, installe une voix hébraïque, puis recharge cette page. Les noms de menus varient selon l’appareil.</p>`}</details></section>
  <div id="off-slot"></div>
  <section class="card" aria-labelledby="g-prof"><h2 id="g-prof">Le prof (conversation)</h2><div class="stack pf-set">${pfG()}${pfSettings()}</div></section>
  <section class="card" aria-labelledby="g3"><h2 id="g3">Sauvegarde et autres appareils</h2>
  <p class="small">Ta progression est enregistrée <b>sur cet appareil seulement</b>. Si tu supprimes l’icône ou vides les données du site, elle disparaît. Pour la garder ou la retrouver sur ton iPhone, ton iPad et ton Mac : enregistre une sauvegarde dans <b>Fichiers › iCloud Drive</b>, puis restaure-la sur l’autre appareil.</p>
  <p class="muted small">Actuellement : ${plural(c.mots,'mot vu','mots vus')}, ${plural(c.lecons,'leçon terminée','leçons terminées')}, ${plural(c.tests,'test réussi','tests réussis')}, série de ${plural(S.streak,'jour','jours')}${S.resume?', 1 séance en pause':''}.</p>
  <p class="small" id="bkinfo">${bkInfo()}</p>
  <div class="stack"><button class="btn" data-act="export">Sauvegarder dans Fichiers (iCloud Drive)</button>
  <label class="btn ghost filebtn">Restaurer une sauvegarde<input type="file" id="imp" accept="application/json,.json" hidden></label>
  <details class="help"><summary>Passer sur un autre appareil</summary><ol class="steps"><li>Sur l’appareil qui a la progression : « Sauvegarder dans Fichiers », choisis <b>iCloud Drive</b>, puis Enregistrer.</li><li>Sur le nouvel appareil, ouvre l’application, puis « Restaurer une sauvegarde » et choisis le fichier dans iCloud Drive.</li><li>Si les deux appareils ont déjà de la progression, choisis « Fusionner » pour garder le meilleur des deux.</li></ol></details>
  ${(()=>{try{return localStorage.getItem(KEY+'-avant-restauration')}catch(e){return null}})()?`<button class="btn ghost" data-act="undoimp">Annuler la dernière restauration</button>`:''}
  <button class="btn ghost danger" data-act="reset">Effacer ma progression…</button></div></section>
  ${IS_IOS?`<details class="card help"><summary>Limiter d’autres applis (iPhone)</summary><p class="muted small" style="margin-top:8px">Une page web ne peut pas bloquer d’autres apps. Temps d’écran le fait : Réglages › Temps d’écran › Limites d’app › Ajouter une limite, puis « Bloquer à la fin de la limite ».</p></details>`:''}
  <p class="muted small">Hébreu au quotidien · cours « À cours d’hébreu – Faux débutants ».<br><b>Version ${esc(APP_V.n)}</b> du ${esc(APP_V.d)}.</p></div>`}
function validateImport(o){
  if(o&&o.data&&typeof o.data==='object'&&o.app==='hebreu-quotidien')o=o.data;
  if(!o||typeof o!=='object'||Array.isArray(o))return'Ce fichier n’est pas une sauvegarde de l’application.';
  if(!o.items||typeof o.items!=='object'||Array.isArray(o.items))return'Sauvegarde incomplète : la liste des mots est absente.';
  for(const[id,v]of Object.entries(o.items)){if(!v||!Number.isInteger(v.b)||v.b<0||v.b>4||!Number.isFinite(v.d))return'Sauvegarde invalide : le mot « '+id+' » est mal enregistré.'}
  if(o.done!==undefined&&(typeof o.done!=='object'||o.done===null||Array.isArray(o.done)))return'Sauvegarde invalide : les leçons terminées sont mal enregistrées.';
  if(o.streak!==undefined&&!Number.isFinite(o.streak))return'Sauvegarde invalide : la série est illisible.';
  if(o.days!==undefined&&(typeof o.days!=='object'||o.days===null))return'Sauvegarde invalide : l’historique est illisible.';
  return null}
async function doImport(file){
  if(file.size>8e6){toast('Ce fichier est trop gros pour être une sauvegarde de l’application. Ta progression n’a pas changé.');return}
  let txt;try{txt=await file.text()}catch(e){toast('Fichier illisible. Ta progression n’a pas changé.');return}
  let o;try{o=jsonSur(txt)}catch(e){toast('Ce fichier n’est pas un JSON valide. Ta progression n’a pas changé.');return}
  const err=validateImport(o);if(err){toast(err+' Ta progression n’a pas changé.');return}
  const d=o.data&&o.app==='hebreu-quotidien'?o.data:o;const n=normalise(d);
  const nw={mots:Object.keys(n.items).length,lecons:LESSONS.filter(l=>n.done[l.id]).length};const cur=counts();
  const empty=!cur.mots&&!cur.lecons&&!Object.keys(S.days||{}).length;
  const r=empty?'rep':await ask({title:'Restaurer la sauvegarde ?',body:`<p>La sauvegarde contient <b>${plural(nw.mots,'mot','mots')}</b> et <b>${plural(nw.lecons,'leçon terminée','leçons terminées')}</b>, série de ${n.streak}${n.resume?', 1 séance en pause ('+esc(n.resume.ctx.label)+')':''}.</p><p>Cet appareil a déjà ${plural(cur.mots,'mot','mots')} et ${plural(cur.lecons,'leçon terminée','leçons terminées')}${S.resume&&S.resume.ctx?', 1 séance en pause ('+esc(S.resume.ctx.label)+')':''}.</p><p><b>Fusionner</b> garde le meilleur des deux. <b>Remplacer</b> efface la progression de cet appareil.</p>`,actions:[{v:'merge',l:'Fusionner (recommandé)',primary:1},{v:'rep',l:'Remplacer'},{v:'no',l:'Annuler'}]});
  if(r!=='merge'&&r!=='rep')return;
  /* séance en pause : jamais perdue en silence. Une seule peut rester : s'il y en a deux, c'est toi qui choisis. */
  const ici=S.resume&&S.resume.ctx?S.resume:null,bk=n.resume;let garde=r==='merge'?ici||bk:bk;
  if(ici&&(bk?bk.sid!==ici.sid:r==='rep')){
    const c=await ask({title:bk?'Deux séances en pause':'Ta séance en pause',body:bk?`<p>Cet appareil : <b>${esc(ici.ctx.label)}</b> · ${esc(qPos(ici))}.</p><p>Sauvegarde : <b>${esc(bk.ctx.label)}</b> · ${esc(qPos(bk))}.</p><p>Laquelle garder ? Les réponses déjà données dans l’autre restent comptées dans sa progression d’origine.</p>`:`<p><b>${esc(ici.ctx.label)}</b> · ${esc(qPos(ici))} est en pause sur cet appareil. La sauvegarde n’en contient pas.</p>`,
      actions:bk?[{v:'ici',l:'Celle de cet appareil',primary:1},{v:'bk',l:'Celle de la sauvegarde'},{v:'no',l:'Annuler la restauration'}]:[{v:'ici',l:'La garder',primary:1},{v:'bk',l:'L’abandonner'},{v:'no',l:'Annuler la restauration'}]});
    if(c!=='ici'&&c!=='bk')return;garde=c==='ici'?ici:bk}
  try{localStorage.setItem(KEY+'-avant-restauration',JSON.stringify({t:new Date().toISOString(),data:S}))}catch(e){}
  const keepSet=S.set;S=r==='merge'?mergeProg(S,d):n;if(r==='merge')S.set=keepSet;
  S.resume=garde||null;save();applySettings();toast((r==='merge'?'Progressions fusionnées.':'Progression restaurée.')+' L’état précédent est gardé : Réglages › « Annuler la dernière restauration ».');go('#/')}
function undoImport(){let o;try{o=jsonSur(localStorage.getItem(KEY+'-avant-restauration')||'null')}catch(e){o=null}
  if(!o||!o.data){toast('Aucune restauration à annuler.');return}S=normalise(o.data);save();try{localStorage.removeItem(KEY+'-avant-restauration')}catch(e){}applySettings();toast('Progression d’avant la restauration remise en place.');go('#/')}
const BK='hebreu-bk';
function bkGet(){try{return localStorage.getItem(BK)||''}catch(e){return''}}
function bkInfo(){const t=bkGet();if(!t)return'Dernière sauvegarde : <b>aucune</b>.';const d=Math.floor((Date.now()-new Date(t))/864e5);return'Dernière sauvegarde : <b>'+(d<1?'aujourd’hui':d===1?'hier':'il y a '+d+' jours')+'</b>.'}
function bkDue(){if(counts().mots<10&&!Object.keys(S.done).length)return false;const t=bkGet();if(!t)return(S.days&&Object.keys(S.days).length>=3);return(Date.now()-new Date(t))/864e5>=14&&(S.last||'')>t.slice(0,10)}
async function doExport(){
  const name='hebreu-sauvegarde-'+dayKey()+'.json',txt=JSON.stringify({app:'hebreu-quotidien',version:2,exportedAt:new Date().toISOString(),data:S},null,1);
  const file=typeof File==='function'?new File([txt],name,{type:'application/json'}):null;let done=false;
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],title:'Sauvegarde Hébreu au quotidien'});done=true}catch(e){if(e&&e.name==='AbortError')return}}
  if(!done){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);done=true}
  try{localStorage.setItem(BK,new Date().toISOString())}catch(e){}
  const bi=$('#bkinfo');if(bi)bi.innerHTML=bkInfo();toast('Sauvegarde prête. Garde le fichier dans iCloud Drive.')}
function mergeProg(a,b){/* a = appareil, b = sauvegarde ; garde le meilleur des deux */
  const o=normalise(a);const n=normalise(b);
  for(const[id,v]of Object.entries(n.items)){const c=o.items[id];if(!c||v.b>c.b||(v.b===c.b&&v.d>c.d))o.items[id]=v}
  for(const k of Object.keys(n.done))o.done[k]=1;
  for(const[k,v]of Object.entries(n.days))o.days[k]=Math.max(o.days[k]||0,v||0);
  o.streak=Math.max(o.streak,n.streak);if(n.last>o.last)o.last=n.last;
  for(const[k,v]of Object.entries(n.prog)){const c=o.prog[k];if(!c||((v.seen||[]).length>(c.seen||[]).length))o.prog[k]=v}
  const seen=new Set(o.hist.map(h=>JSON.stringify(h)));n.hist.forEach(h=>{if(!seen.has(JSON.stringify(h)))o.hist.push(h)});o.hist=o.hist.sort((x,y)=>(x.day||'')<(y.day||'')?-1:1).slice(-40);
  if(!o.placement&&n.placement)o.placement=n.placement;
  o.prof=pfMerge(o.prof,n.prof);
  o.ped=pedMerge(o.ped,n.ped);
  if(!o.resume&&n.resume)o.resume=n.resume;
  n.favd.forEach(f=>{if(!o.favd.includes(f))o.favd.push(f)});
  n.fav.forEach(f=>{if(!o.fav.includes(f))o.fav.push(f)});
  return o}
async function doReset(){
  const c=counts();
  const r=await ask({title:'Effacer ta progression ?',body:`<p>Seront supprimés, définitivement :</p><ul><li>${plural(c.mots,'mot vu','mots vus')} et leurs dates de révision</li><li>${plural(c.lecons,'leçon terminée','leçons terminées')} et ${plural(c.tests,'test réussi','tests réussis')}</li><li>ta série de ${plural(S.streak,'jour','jours')} et ton historique</li>${S.resume?'<li>la séance en pause</li>':''}</ul><p>Tes réglages d’affichage et d’audio sont conservés. <b>Pense à exporter une sauvegarde avant.</b></p>`,
    actions:[{v:'ok',l:'Effacer ma progression',danger:1,primary:1},{v:'no',l:'Annuler'}]});
  if(r!=='ok')return;const set=S.set;S=fresh();S.set=set;save();toast('Progression effacée.');go('#/')}
const applySettings=()=>{const r=document.documentElement;r.dataset.size=S.set.size||'m';r.dataset.hefont=S.set.hefont==='serif'?'serif':'sans';const t=S.set.theme;if(t==='light'||t==='dark')r.dataset.theme=t;else r.removeAttribute('data-theme')};
