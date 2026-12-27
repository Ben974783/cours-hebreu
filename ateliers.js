/* Ateliers « Compréhension orale », « Les médias » et « Culture et traditions ».
   Chargé après niveaux.js. Utilise atAvail/atProg (niveaux.js), spk, heHtml, esc, shuffle, mkFill, startQuiz (app.js). */
const ATX={
 oral:{data:()=>ORAL,unit:'scène',units:'scènes',lead:'Écoute la scène (autant de fois que tu veux), puis réponds aux questions. Le texte reste caché tant que tu ne l’affiches pas.'},
 medias:{data:()=>MEDIAS,unit:'brève',units:'brèves',lead:'Lis une brève d’actualité (texte inventé pour l’exercice), repère le vocabulaire, puis réponds aux questions. Les brèves du niveau Avancé sont écrites sans voyelles, comme dans la presse.'},
 culture:{data:()=>CULTURE,unit:'fiche',units:'fiches',lead:'Fêtes et usages : lis la fiche, retiens les mots hébreux, puis réponds aux questions. Les dates changent chaque année dans le calendrier civil.'}};
const atxLvName=lv=>({faux:'Faux débutant',inter:'Intermédiaire',plus:'Intermédiaire plus',avance:'Avancé'})[lv]||'Tous niveaux';
function atxOpen(it){const lv=it.lv;if(!lv||lv==='faux'||S.set.atAll)return true;const p=atProg();
  return lv==='inter'?(p.inter>0||p.plus>0||p.avance>0):lv==='plus'?(p.plus>0||p.avance>0):p.avance>0}
const atxJoin=it=>it.lines?it.lines.map(l=>l[1]).join(' '):'';
function atxQs(kind,it){
  return it.qs.map(q=>{const opts=shuffle(q[1].map((t,i)=>({txt:t,ok:i===q[2]})));
    if(kind==='oral')return{t:'lire',lab:'« '+it.t+' » · '+q[0],big:'',say:atxJoin(it),item:{id:null,he:q[4]||'',fr:q[3],tr:''},opts};
    if(kind==='medias')return{t:'lire',lab:q[0],big:it.he,pass:it.text.map(x=>x[0]).join(' '),item:{id:null,he:q[4]||'',fr:q[3],tr:''},opts};
    const he=/[א-ת]/.test(q[1][0]);
    return{t:'lire',lab:'« '+it.t+' » · '+q[0],big:'',optHe:he,item:{id:null,he:it.he,fr:q[3],tr:''},opts}})}
function atxVocQs(){
  const mots=atFrais('voc',MEDIA_VOC,w=>w[0]).slice(0,8);atNote('voc',mots.map(w=>w[0]));
  return shuffle(mots).map(w=>{const oth=shuffle(MEDIA_VOC.filter(x=>x[2]!==w[2])).slice(0,3);
    return{t:'lire',lab:'Que veut dire ce mot ?',big:w[0],say:w[0],item:{id:null,he:w[0],fr:w[2],tr:w[1]},opts:shuffle([{txt:w[2],ok:true},...oth.map(x=>({txt:x[2],ok:false}))])}})}
function atxStart(kind,id){
  const X=ATX[kind];if(!X)return;let qs=[],label=ATELIERS.find(a=>a.id===kind).t;
  if(id==='voc'){qs=atxVocQs();label+=' · vocabulaire'}
  else if(id==='mix'){const per=[],pris=[];atFrais(kind,X.data().filter(atxOpen),it=>it.id).forEach(it=>{if(per.length>=10)return;pris.push(it.id);shuffle(atxQs(kind,it)).slice(0,4).forEach(q=>per.push(q))});atNote(kind,pris);qs=shuffle(per.slice(0,10))}
  else{const it=X.data().find(x=>x.id===id);if(!it)return;qs=atxQs(kind,it);label+=' · '+it.t}
  if(!qs.length){toast('Pas encore de question disponible à ton niveau.');return}
  startQuiz(qs,{kind:'atelier',ref:kind,label})}
function atxItem(kind,it){
  const open=atxOpen(it),pill=`<span class="pill">${esc(atxLvName(it.lv))}</span>`;
  let h=`<section class="card stack atx"><p><b>${esc(it.t)}</b> ${pill}</p>`;
  if(!open)return h+`<p class="muted small">Se débloque avec le niveau ${esc(atxLvName(it.lv))}. Tu peux tout afficher avec la case en haut de la page.</p></section>`;
  if(kind==='oral'){
    h+=`<div class="row">${spk(atxJoin(it))}<span class="muted small">Écouter toute la scène</span></div>
    <details class="atd"><summary>Afficher le texte et la traduction</summary>${it.lines.map(l=>`<p class="atl"><b>${esc(l[0])}</b>${heHtml(l[1])}<span class="muted small">${esc(l[2])}</span></p>`).join('')}</details>`}
  else if(kind==='medias'){
    h+=`<p class="atb">${heHtml(it.he)}</p><p class="atp">${it.text.map(x=>heHtml(x[0])).join(' ')}</p>
    <details class="atd"><summary>Vocabulaire et traduction</summary><ul class="plain">${it.vocab.map(v=>`<li>${heHtml(v[0])} · ${esc(v[1])}</li>`).join('')}</ul>${it.text.map(x=>`<p class="muted small">${esc(x[1])}</p>`).join('')}</details>`}
  else{
    h+=`<p class="atb">${heHtml(it.he)}</p><p class="muted small">${esc(it.when)}</p><p>${esc(it.text)}</p>
    <ul class="plain">${it.terms.map(v=>`<li>${heHtml(v[0])} <span class="muted small">${esc(v[1])}</span> · ${esc(v[2])}</li>`).join('')}</ul>`}
  return h+`<button class="btn ghost" data-act="atxgo" data-a="${kind}" data-i="${it.id}">S’entraîner (${it.qs.length} questions)</button></section>`}
function rAtelierX(a){
  const X=ATX[a.id],items=X.data(),n=items.filter(atxOpen).length,paused=S.resume&&S.resume.ctx&&S.resume.ctx.kind==='atelier'&&S.resume.ctx.ref===a.id;
  let h=`<div class="top"><a class="back" href="#/ateliers">‹ Ateliers</a><h1>${esc(a.t)}</h1></div><div class="stack">
  <section class="card stack"><p class="muted small">Niveau conseillé : ${esc(a.lv)}</p><p><b>${esc(a.d)}</b></p><p class="muted small">${esc(X.lead)}</p>
  <p class="note-gen small">Contenu rédigé pour l’application, en attente de validation.</p>
  ${paused?`<button class="btn" data-act="atresume">Reprendre</button>`:''}
  <button class="btn ${paused?'ghost':''}" data-act="atxgo" data-a="${a.id}" data-i="mix">Séance mélangée (10 questions)</button>
  ${a.id==='medias'?`<button class="btn ghost" data-act="atxgo" data-a="medias" data-i="voc">Réviser le vocabulaire des médias</button>`:''}
  <label class="atall"><input type="checkbox" name="at-all" ${S.set.atAll?'checked':''}><span>Afficher aussi les contenus des niveaux pas encore étudiés</span></label>
  <p class="muted small">${plural(n,X.unit+' disponible',X.units+' disponibles')} sur ${items.length}.</p></section>`;
  if(a.id==='medias')h+=`<section class="card stack"><h2>Vocabulaire des médias</h2><details class="atd"><summary>Voir les ${MEDIA_VOC.length} mots</summary><ul class="plain">${MEDIA_VOC.map(w=>`<li>${heHtml(w[0])} <span class="muted small">${esc(w[1])}</span> · ${esc(w[2])} ${spk(w[0])}</li>`).join('')}</ul></details></section>`;
  h+=items.map(it=>atxItem(a.id,it)).join('');
  return h+`</div>`}
