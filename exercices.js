/* ========== EXERCICES ==========
 Une séance (Q) est enregistrée dans S.resume après chaque réponse et à chaque nouvelle question :
 on peut quitter, recharger la page ou revenir en arrière, puis reprendre à la même question (correction comprise).
 Une réponse n'est comptée qu'une fois (verrou Q.fb), un bilan n'est enregistré qu'une fois (identifiant de séance sid). */
/* Réponses des formes de verbe : toujours les mêmes quatre cases, aux mêmes places (masculin à droite, féminin à gauche) */
const VFL=[['זָכָר','יָחִיד','Masculin singulier','m'],['נְקֵבָה','יָחִיד','Féminin singulier','f'],['זָכָר','רַבִּים','Masculin pluriel','m'],['נְקֵבָה','רַבִּים','Féminin pluriel','f']];
const vfBtn=(i,cls)=>`<button class="opt vfo ${VFL[i][3]}" data-opt="${i}"><span class="vhe" lang="he">${VFL[i][0]} · ${VFL[i][1]}</span><small>${VFL[i][2]}</small></button>`;
const vfOpts=q=>`<div class="opts vfq" dir="rtl" role="group" aria-label="Forme du verbe">${q.opts.map((o,i)=>vfBtn(i)).join('')}</div>`;
const ser=q=>{const o=Object.assign({},q);
  if(q.item)o.item=(q.item.id&&ITEMS[q.item.id])?q.item.id:q.item;
  if(q.items)o.items=q.items.map(x=>x.id);if(q.hes)o.hes=q.hes.map(x=>x.id);if(q.frs)o.frs=q.frs.map(x=>x.id);return o};
const de=o=>{const q=Object.assign({},o);
  if(typeof o.item==='string'){q.item=ITEMS[o.item];if(!q.item)return null}
  if(o.items){q.items=o.items.map(i=>ITEMS[i]);if(q.items.some(x=>!x))return null}
  if(o.hes)q.hes=o.hes.map(i=>ITEMS[i]);if(o.frs)q.frs=o.frs.map(i=>ITEMS[i]);return q};
function persist(){if(!Q)return;
  S.resume={sid:Q.sid,ctx:Q.ctx,qs:Q.qs.map(ser),i:Q.i,mainN:Q.mainN,ok:Q.ok,ko:Q.ko,first:Q.first,redo:Q.redo.map(ser),errs:Q.errs,fb:Q.fb,xt:Q.xt||0,lg:(Q.lg||[]).slice(-200),el:pedTemps(),t:Date.now()};save()}
function restoreResume(){
  try{const r=S.resume;if(!r||!Array.isArray(r.qs))return null;
    const qs=r.qs.map(de),redo=(r.redo||[]).map(de);if(qs.some(x=>!x)||redo.some(x=>!x)||r.i>=qs.length+1)return null;
    return{sid:r.sid,ctx:r.ctx,qs,i:r.i,mainN:r.mainN,ok:r.ok,ko:r.ko,first:r.first||0,redo,errs:r.errs||[],fb:r.fb||null,xt:+r.xt||0,lg:Array.isArray(r.lg)?r.lg:[],el:+r.el||0,ts:Date.now(),locked:!!r.fb,sel:[]}}catch(e){return null}}
const resumeInfo=()=>{const r=S.resume;if(!r||!r.ctx)return null;
  const q=qPos(r);return{ctx:r.ctx,text:q}};
function qPos(o){const total=o.mainN,i=o.i;
  if(i>=o.mainN)return'Reprise des erreurs · question '+(i-o.mainN+1)+' sur '+(o.qs.length-o.mainN);
  return'Question '+(i+1)+' sur '+total}
const distinctWords=qs=>{const s=new Set();qs.forEach(q=>{if(q.item&&q.item.id)s.add(q.item.id);if(q.items)q.items.forEach(x=>s.add(x.id))});return s.size};

async function startQuiz(qs,ctx){
  if(S.resume&&S.resume.ctx){
    const r=resumeInfo();
    const c=await ask({title:'Une séance est déjà en pause',body:'<p><b>'+esc(r.ctx.label)+'</b> · '+esc(r.text)+'.</p><p>Si tu en commences une autre, celle-ci est abandonnée. Les réponses déjà données restent comptées pour la révision.</p>',
      actions:[{v:'resume',l:'Reprendre la séance en pause',primary:1},{v:'new',l:'Abandonner et commencer'},{v:'no',l:'Annuler'}]});
    if(c==='resume'){resumeQuiz();return}if(c!=='new')return}
  ctx.words=/^(conj|pro)$/.test(ctx.kind)?0:distinctWords(qs);
  Q={sid:Date.now().toString(36)+Math.random().toString(36).slice(2,6),ctx,qs:qs.slice(),i:0,mainN:qs.length,ok:0,ko:0,first:0,redo:[],errs:[],fb:null,xt:0,lg:[],el:0,ts:Date.now(),locked:false,sel:[]};
  persist();go('#/quiz')}
function resumeQuiz(){const q=restoreResume();if(!q){S.resume=null;save();toast('Cette séance ne peut plus être reprise.');go('#/');return}Q=q;go('#/quiz')}
function ctxLine(){const c=Q.ctx;return c.label+(c.words?' · '+plural(c.words,'mot','mots'):'')}
function qHeader(){
  const done=Math.min(Q.i,Q.qs.length);const pct=Math.round(100*done/Math.max(1,Q.qs.length));
  return`<div class="top"><button class="back" data-act="quit">‹ Quitter</button><div class="grow"><div class="q-ctx">${esc(ctxLine())}</div><div class="q-count" id="qcount" tabindex="-1">${esc(qPos(Q))}</div></div></div>
  <div class="bar" role="progressbar" aria-label="Avancement de la séance" aria-valuemin="0" aria-valuemax="${Q.qs.length}" aria-valuenow="${done}"><i style="width:${pct}%"></i></div>`}
function renderQ(){
  if(Q.i>=Q.qs.length){
    if(Q.i===Q.mainN&&Q.redo.length){Q.qs.push(...Q.redo);Q.redo=[]}
    else return finishQ()}
  const q=Q.qs[Q.i];if(!(Q.fb&&Q.fb.i===Q.i)){Q.fb=null;Q.locked=false}Q.sel=[];Q.t0=Date.now();AIDE=Q.fb?null:q.aide||null;
  let h=qHeader()+'<div class="q-wrap">'+(q.bloc?`<p class="muted small ad-why"><b>${esc(q.bloc)}</b>${q.why?' · '+esc(q.why):''}</p>`:'');
  const rev=q.redone?'<span class="pill">↻ Nouvel essai</span>':q.rev?'<span class="pill">Mot à revoir d’une autre leçon</span>':q.neuf?'<span class="pill">Mot nouveau</span>':q.aide?`<span class="pill">${q.aide.nik===false?'Sans voyelles':'Sans phonétique'}</span>`:'';
  if(q.t==='lire'){
    h+=`<div class="q-card">${rev}<div class="q-label">${esc(q.lab)}</div>${q.big?`<div class="he bigq" lang="he" dir="rtl">${esc(H(q.big))}</div>`:''}${q.pass?`<div class="atpass" lang="he" dir="rtl">${brk(esc(H(q.pass)))}</div>`:''}${q.say?`<div>${spk(q.say)}</div>`:''}</div>
    <div class="opts" role="group" aria-label="Propositions">${q.opts.map((o,i)=>`<button class="opt ${q.optHe?'he':''}" data-opt="${i}" ${q.optHe?'lang="he" dir="rtl"':''}>${esc(o.txt)}</button>`).join('')}</div>`}
  else if(q.t==='he2fr'||q.t==='listen'||q.t==='fr2he'){
    const it=q.item;
    const vn=q.vf?`<p class="muted">Verbe : <b>${esc(it.fr.split(' · ')[0])}</b></p>`:'';
    if(q.t==='he2fr')h+=`<div class="q-card">${rev}<div class="q-label">${q.vf?'Quelle est cette forme du verbe ?':'Que veut dire ce mot ?'}</div>${heHtml(it.he)}${trHtml(it.tr)}<div>${spk(it.he)}</div>${vn}</div>`;
    else if(q.t==='listen')h+=`<div class="q-card">${rev}<div class="q-label">${q.vf?'Écoute, puis choisis la forme du verbe':'Écoute, puis choisis le sens'}</div><div>${spk(it.he)}</div>${vn}<div><button class="btn ghost" data-act="noaudio">Je ne peux pas écouter</button></div></div>`;
    else h+=`<div class="q-card">${rev}<div class="q-label">Comment dit-on en hébreu ?</div><h2>${esc(it.fr)}</h2></div>`;
    h+=q.vf?vfOpts(q):`<div class="opts" role="group" aria-label="Propositions">${q.opts.map((o,i)=>`<button class="opt ${q.t==='fr2he'?'he':''}" data-opt="${i}" ${q.t==='fr2he'?'lang="he" dir="rtl"':''}>${esc(q.t==='fr2he'?H(o.txt):o.txt)}</button>`).join('')}</div>`}
  if(q.t==='fill'){
    h+=`<div class="q-card">${rev}<div class="q-label">${esc(q.lab||'Complète la phrase')}</div>${q.base?`<p class="q-base"><span class="he" lang="he" dir="rtl">${esc(H(q.base))}</span></p>`:''}${heHtml(q.f.s)}<div class="muted small">${esc(q.f.fr)}</div></div>${q.fix==='grid'?`<div class="opts vfq" dir="rtl" role="group" aria-label="Forme du verbe">${q.opts.map((o,i)=>`<button class="opt vfo ${VFL[i][3]}" data-opt="${i}"><span class="vhe" lang="he">${VFL[i][0]} · ${VFL[i][1]}</span><span class="he vfw" lang="he" dir="rtl">${esc(q.nikf?o.txt:H(o.txt))}</span><small>${VFL[i][2]}</small></button>`).join('')}</div>`:`<div class="opts" role="group" aria-label="Propositions">${q.opts.map((o,i)=>`<button class="opt he" data-opt="${i}" lang="he" dir="rtl">${esc(q.nikf?o.txt:H(o.txt))}</button>`).join('')}</div>`}`}
  if(q.t==='order'){
    h+=`<div class="q-card">${rev}<div class="q-label">Remets la phrase en ordre</div><h2>${esc(q.item.fr)}</h2><p class="muted small">Touche les mots dans l’ordre de lecture : le premier mot de la phrase est à droite.</p></div>
    <div class="ans" id="ans" aria-label="Ta phrase" dir="rtl"></div><div class="bank" id="bank" dir="rtl">${q.toks.map((t,i)=>`<button class="chip" data-tok="${i}" lang="he">${esc(H(t))}</button>`).join('')}</div>
    <div class="row"><button class="btn ghost small" data-act="clear">Effacer</button></div>`}
  if(q.t==='type'){
    h+=`<div class="q-card">${rev}<div class="q-label">${esc(q.lab||q.label)}</div>${q.base?`<p class="q-base"><span class="he" lang="he" dir="rtl">${esc(H(q.base))}</span></p>`:''}${q.dict?`<div>${spk(q.item.he)}</div><div><button class="btn ghost" data-act="noaudio">Je ne peux pas écouter</button></div>`:q.sentence?heHtml(q.sentence)+`<div class="muted small">${esc(q.prompt)}</div>`:`<h2>${esc(q.prompt)}</h2>`}</div>
    <input class="hin" id="tin" lang="he" dir="rtl" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="כתוב כאן…" aria-label="Ta réponse en hébreu">
    <div class="row" style="margin-top:8px"><button type="button" class="kbt" data-act="kbtoggle">⌨ Clavier hébreu</button><span class="grow"></span></div>${kbHtml()}
`}
  if(q.t==='match'){
    h+=`<div class="q-card"><div class="q-label">Associe chaque mot hébreu à sa traduction</div><p class="muted small">Touche un mot, puis sa traduction.</p></div><div class="match"><div class="col">${q.hes.map(x=>`<button class="opt he" data-m="he" data-id="${x.id}" lang="he" dir="rtl">${esc(H(x.he))}</button>`).join('')}</div><div class="col">${q.frs.map(x=>`<button class="opt" data-m="fr" data-id="${x.id}">${esc(x.fr)}</button>`).join('')}</div></div>`;Q.pairs=0;Q.err=0}
  const bar=q.t==='order'?`<div class="stick"><button class="btn" id="check" data-act="check" disabled>Vérifier</button></div>`:q.t==='type'?`<div class="stick"><button class="btn" id="check" data-act="tcheck" disabled>Vérifier</button></div>`:q.opts?`<div class="stick"><button class="btn" id="nextbtn" disabled aria-disabled="true">Continuer</button></div>`:'';
  h+=`<div id="fb"></div></div><div id="nx">${bar}</div>`;$('#app').innerHTML=h;window.scrollTo(0,0);
  if(Q.fb&&Q.fb.i===Q.i)applyFb(q,false);
  else{persist();
    if(q.t==='listen'||q.dict)setTimeout(()=>{if(Q&&Q.qs[Q.i]===q&&!Q.locked&&voiceState==='ok')say(q.item.he)},250);
    if(q.t==='type'){const i=$('#tin');i.addEventListener('input',()=>{$('#check').disabled=!i.value.trim()});i.addEventListener('keydown',e=>{if(e.key==='Enter')typeCheck()})}}
  const c=$('#qcount');if(c)c.focus({preventScroll:true})}

/* Explications pédagogiques, tirées des règles du cours (leçon 1 : accord au genre et au nombre) */
function expl(it){
  if(!it)return'';const fr=it.fr||'';
  let m=fr.match(/^(tu|vous) \((masc|fém)\.\)$/);
  if(m){const f=m[2]==='fém';return m[1]==='tu'?`Cette forme de « tu » s’adresse à ${f?'une femme':'un homme'}.`:`Cette forme de « vous » s’adresse à ${f?'des femmes':'des hommes'}.`}
  m=fr.match(/ · (masc\. sing\.|fém\. sing\.|masc\. plur\.|fém\. plur\.)$/);
  if(m){const k={'masc. sing.':'masculin singulier','fém. sing.':'féminin singulier','masc. plur.':'masculin pluriel','fém. plur.':'féminin pluriel'}[m[1]];
    return`Forme du verbe au ${k} : au présent, le verbe s’accorde avec le sujet en genre et en nombre.`}
  m=fr.match(/\((masc|fém)\.\)$/);
  if(m)return m[1]==='fém'?'C’est la forme féminine : elle se dit pour une femme ou un nom féminin.':'C’est la forme masculine : elle se dit pour un homme ou un nom masculin.';
  return''}
const correctText=q=>q.t==='fr2he'?q.item.he:q.f?q.f.s.replace('___',q.f.a):(q.t==='order'||q.t==='type')?(q.target||q.item.he):q.item?q.item.fr:'';

/* ===== comparaison de la réponse écrite avec la bonne réponse : met la faute en évidence ===== */
function lcsFlags(a,b){const n=a.length,m=b.length,t=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)t[i][j]=a[i]===b[j]?t[i+1][j+1]+1:Math.max(t[i+1][j],t[i][j+1]);
  const fa=new Array(n).fill(false),fb=new Array(m).fill(false);let i=0,j=0;
  while(i<n&&j<m){if(a[i]===b[j]){fa[i]=fb[j]=true;i++;j++}else if(t[i+1][j]>=t[i][j+1])i++;else j++}
  return[fa,fb,t[0][0]]}
const isMark=c=>/[֑-ׇ]/.test(c);
function markChars(raw,flags){let k=0,o='';
  for(const c of raw){if(isMark(c)||!/[א-ת]/.test(c)){o+=esc(c);continue}
    const bad=flags[k++]===false;o+=bad?`<mark class="bad">${esc(c)}</mark>`:esc(c)}
  return o}
function diffAnswer(you,target){
  const inv=/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;you=String(you).replace(inv,'');const ut=String(you).trim().split(/\s+/).filter(Boolean),tt=String(target).trim().split(/\s+/).filter(Boolean);
  const nu=ut.map(normT),nt=tt.map(normT);
  nu.forEach((x,i)=>{if(x&&!nt.includes(x)){const b=tt.findIndex(w=>plene(x,w));if(b>=0)nu[i]=nt[b]}});
  const [fu,ft]=lcsFlags(nu,nt);
  nu.forEach((x,i)=>{if(!x)fu[i]=true});nt.forEach((x,i)=>{if(!x)ft[i]=true});
  /* appariement des mots faux situés au même endroit */
  const pair=new Map();let i=0,j=0;
  while(i<nu.length||j<nt.length){
    if(i<nu.length&&j<nt.length&&fu[i]&&ft[j]){i++;j++;continue}
    const si=i,sj=j;while(i<nu.length&&!fu[i])i++;while(j<nt.length&&!ft[j])j++;
    for(let k=0;si+k<i&&sj+k<j;k++)pair.set(si+k,sj+k);
    if(i===si&&j===sj){i++;j++}}
  const fix=[];let uh=[],th=[];
  ut.forEach((w,a)=>{
    if(fu[a]){uh.push(esc(w));return}
    const b=pair.get(a);let h;
    if(b!=null){const [cf,,len]=lcsFlags([...nu[a]],[...nt[b]]);
      h=len*2>=Math.max(nu[a].length,nt[b].length)?`<mark class="badw">${markChars(w,cf)}</mark>`:`<mark class="bad">${esc(w)}</mark>`;
      fix.push(`Tu as écrit <mark class="bad">${esc(H(w))}</mark> au lieu de <mark class="miss">${esc(H(tt[b]))}</mark>.`)}
    else{h=`<mark class="bad">${esc(w)}</mark>`;fix.push(`<mark class="bad">${esc(H(w))}</mark> est en trop.`)}
    uh.push(h)});
  const used=new Set(pair.values());
  tt.forEach((w,b)=>{
    if(ft[b]){th.push(esc(H(w)));return}
    th.push(`<mark class="miss">${esc(H(w))}</mark>`);
    if(!used.has(b))fix.push(`Il manque <mark class="miss">${esc(H(w))}</mark>.`)});
  return{user:uh.join(' '),target:th.join(' '),fix}}
function applyFb(q,live){
  const fb=Q.fb;const ok=fb.ok;
  if(q.opts){document.querySelectorAll('.opt').forEach(x=>x.disabled=true);
    const ci=q.opts.findIndex(x=>x.ok);
    const mark=(i,cls,txt)=>{const b=document.querySelector(`[data-opt="${i}"]`);if(b){b.classList.add(cls);b.insertAdjacentHTML('beforeend',`<span class="mk">${txt}</span>`)}};
    if(fb.chosen===ci)mark(ci,'right','✓ Ta réponse · correcte');else{if(fb.chosen!=null&&fb.chosen>=0)mark(fb.chosen,'wrong','✗ Ta réponse');mark(ci,'right','✓ Bonne réponse')}}
  if(q.t==='order'||q.t==='type'){const ck=$('#check');if(ck)ck.hidden=true;document.querySelectorAll('#bank .chip,.ans .chip').forEach(c=>c.disabled=true);
    const i=$('#tin');if(i){i.disabled=true;i.value=fb.you||''}const k=$('#kb');if(k)k.hidden=true;
    ['#bank','#ans','#tin','#kb'].forEach(x=>{const e=$(x);if(e)e.hidden=true});document.querySelectorAll('.kbt').forEach(e=>{const r=e.closest('.row');if(r)r.hidden=true});const cr=ck&&ck.closest('.row');if(cr)cr.hidden=true}
  const it=q.item;const he=q.f?q.f.s.replace('___',q.f.a):(q.t==='order'||q.t==='type')&&q.target?q.target:(it?it.he:'');
  const fr=q.f?q.f.fr:(it?it.fr:'');const tr=it?it.tr:'';
  const ex=expl(it),rg=!ok&&fb.te?pedRule(fb.te)+pedLesson(it&&it.id):'';const nextLbl=(Q.i+1>=Q.qs.length&&!(Q.i+1===Q.mainN&&Q.redo.length))?'Voir le bilan':'Continuer';
  const written=(!ok||fb.son)&&fb.you&&(q.t==='order'||q.t==='type');
  const nTok=x=>normT(x).split(' ').filter(Boolean).length;
  const wordMode=!!q.f&&q.t==='type'&&written&&nTok(fb.you)<=nTok(q.f.a);
  const df=written?diffAnswer(fb.you,wordMode?q.f.a:fb.att||he):null;
  const you=written?`<p class="fb-you"><b>${ok?'⚠ Ta réponse':'✗ Ta réponse'}</b><span class="he" lang="he" dir="rtl">${df.user}</span></p>`:'';
  const fixes=written&&df.fix.length?`<ul class="fb-fix">${df.fix.slice(0,4).map(x=>`<li>${x}</li>`).join('')}</ul>`:'';
  const co=q.opts&&!q.vf&&!ok&&fb.chosen!=null&&fb.chosen>=0?q.opts[fb.chosen]:null;
  const gN=co&&it&&co.txt&&q.t!=='fr2he'&&glossParts(co.txt).join()===glossParts(it.fr).join()&&co.txt!==it.fr?' Attention au genre ou au nombre : regarde la terminaison.':'';
  const whyN=co&&co.he&&q.t!=='fr2he'?`<p class="fb-why">Tu as choisi « ${esc(co.txt)} » : en hébreu, c’est <span class="he" lang="he" dir="rtl">${esc(H(co.he))}</span>.${gN}</p>`:co&&co.fr&&q.t==='fr2he'?`<p class="fb-why">Tu as choisi <span class="he" lang="he" dir="rtl">${esc(H(co.txt))}</span>, qui veut dire « ${esc(co.fr)} ».</p>`:'';
  const advN=fb.adv?'<p class="fb-alt">Accepté : avec le nom d’une langue, l’adverbe peut se placer avant ou après.</p>':'';
  const sonN=fb.son?`<div class="fb-son"><p><b>Compté juste</b> : à l’oral, c’est la même chose. L’orthographe est à corriger.</p>${fixes}</div>`:'';
  const altN=fb.plene?'<p class="fb-alt">Accepté : tu as écrit le mot avec ou sans les lettres de lecture <span class="he" lang="he" dir="rtl">ו</span> / <span class="he" lang="he" dir="rtl">י</span> (orthographe pleine ou défective). Les deux s’écrivent.</p>':['syn','genre','ordre','voy'].some(k=>fb[k])?`<p class="fb-alt">${REP_NOTE[['syn','genre','ordre','voy'].find(k=>fb[k])]}</p>`:fb.alt?'<p class="fb-alt">Ta phrase est correcte en hébreu, mais ce n’est pas celle de l’exercice (« je suis de… » se dit avec <span class="he" lang="he" dir="rtl">מ</span>). Compare avec la phrase attendue.</p>':'';
  const sent=wordMode?`<p class="fb-sent"><span class="muted small">Phrase complète</span><span class="he" lang="he" dir="rtl">${heHtml(he)}</span></p>`:'';
  const trL=tr&&S.set.tr?`<p class="tr">${esc(tr)}</p>`:'';
  const det=whyN+altN+(fb.son?'':fixes)+sent+trL+(ex?`<p>${esc(ex)}</p>`:'')+rg+((q.opts&&!q.f&&he)?`<p class="fb-sent"><span class="he" lang="he" dir="rtl">${esc(H(he))}</span> · ${esc(fr)}</p>`:'');
  const court=!ok?pedCourt(q,fb):'',exm=!ok?pedExemple(q):'';
  $('#fb').innerHTML=`<div class="feedback ${ok?'ok':'ko'}"><p class="fb-h">${fb.son?'✓ Juste, avec une faute d’orthographe':fb.alt||fb.adv?'✓ Réponse acceptable':ok?'✓ Bonne réponse':'✗ Pas tout à fait'}</p>${you}
    ${he&&(!q.opts||q.f)?`<p class="fb-ans"><b>${fb.alt?'Phrase attendue':ok?'Réponse':wordMode?'✓ Mot attendu':'✓ Bonne réponse'}</b>${written?`<span class="he" lang="he" dir="rtl">${df.target}</span>`:heHtml(he)}</p>`:''}${fr&&(!q.opts||q.f)?`<p class="fb-fr">${esc(fr)}</p>`:''}
    ${sonN}${advN}${court}
    ${det||exm?`<details class="fb-ex"><summary>Voir l’explication</summary>${det}${exm}</details>`:''}${!ok&&!q.redone&&q.t!=='match'?'<button type="button" class="btn ghost small" data-act="refaire">Refaire cette question</button>':''}</div>`;
  $('#nx').innerHTML=`<div class="stick"><button class="btn" data-act="next" id="nextbtn">${nextLbl}</button></div>`;
  if(live){announce((fb.son?'Compté juste, avec une faute d’orthographe.':ok?'Bonne réponse.':'Pas tout à fait. Bonne réponse : '+sansNik(correctText(q))+'.'));const nb=$('#nextbtn');if(nb)nb.focus({preventScroll:true});
    /* la correction remonte au-dessus du bouton « Continuer » si elle est cachée */
    if(!ok){const f=$('#fb').getBoundingClientRect(),bas=innerHeight-(($('#nx .stick')||{}).offsetHeight||0)-8,d=Math.min(f.bottom-bas,f.top-12);if(d>0)window.scrollBy({top:d,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}}}
function answer(ok,q,extra){
  if(!Q||Q.locked)return;Q.locked=true;
  const first=!q.redone&&Q.i<Q.mainN;
  if(ok){Q.ok++;if(first)Q.first++}else{Q.ko++;
    if(!q.redone&&Q.i<Q.mainN){const c=Object.assign({},q,{redone:true});if(Q.noAudio&&c.t==='listen')c.t='he2fr';if(c.t==='order')c.toks=shuffle(c.toks);Q.redo.push(c)}
    if(q.item&&q.item.he&&!Q.errs.some(e=>e.he===q.item.he))Q.errs.push({he:q.item.he,fr:q.item.fr,tr:q.item.tr||'',id:q.item.id||null})}
  if(q.item&&q.item.id)touch(q.item.id,ok,pedAidee(q));
  Q.fb=Object.assign({i:Q.i,ok},extra||{});noaPeda(ok?'reussite':'correction');const te=pedNote(q,ok,Q.fb);if(te)Q.fb.te=te;AIDE=null;persist();applyFb(q,true);
  const it=q.item;if(S.set.autoq&&ok&&it&&it.he&&!q.f&&q.t!=='listen'&&voiceState==='ok')say(it.he)}
function orderCheck(){
  const q=Q.qs[Q.i];if(Q.locked)return;const got=Q.sel.map(i=>q.toks[i]);const want=q.item.he.split(' ');
  const A=ordreAdverbe(q.item.he),adv=!!A&&normT(got.join(' '))===normT(A),ok=adv||got.join(' ')===want.join(' ')||normT(got.join(' '))===normT(want.join(' ')),bouge=!ok&&!repStricte(q)&&tempsBouge(normT(got.join(' ')),normT(want.join(' ')));answer(ok||bouge,q,Object.assign({you:got.join(' ')},bouge?{alt:true,ordre:true}:adv?{adv:true}:{}))}
/* variantes acceptées : « pronom + מ + lieu » (je suis de…) ↔ « pronom + גר ב + lieu » (j'habite à…) */
function altsOf(target){const t=normT(target),o=[];
  const G={'אני':['גר','גרה'],'אתה':['גר'],'את':['גרה'],'הוא':['גר'],'היא':['גרה'],'אנחנו':['גרים','גרות'],'אתמ':['גרים'],'אתנ':['גרות'],'המ':['גרים'],'הנ':['גרות']};
  const P='אני|אתה|את|הוא|היא|אנחנו|אתמ|אתנ|המ|הנ';
  const m=t.match(new RegExp(`(^| )(${P}) מ(\\S+)( |$)`));
  if(m)for(const g of G[m[2]]){const place=m[3];o.push(normT(t.replace(m[0],`${m[1]}${m[2]} ${g} ב${place}${m[4]}`)))}
  return o}
function typeCheck(){const q=Q&&Q.qs[Q.i];const i=$('#tin');if(!q||Q.locked||!i||!i.value.trim())return;
  if(!/[א-ת]/.test(i.value)){toast('Écris en lettres hébraïques : le clavier est juste en dessous.');i.focus();return}
  const {ok,...x}=repVerdict(i.value,q);answer(ok,q,Object.assign({you:i.value},x))}
/* Orthographe pleine (כתיב מלא) : « מאוחר » pour « מְאֻחָר », « שימוש » pour « שִׁמּוּשׁ ».
   Règle appliquée (Académie de la langue hébraïque, règles de l’écriture sans voyelles) : on accepte un ו après une lettre
   portant « o / ou » (holam, qoubbouts), un י après une lettre portant « i » (hiriq), et le doublement d’un ו ou י consonne
   à l’intérieur du mot. Rien d’autre n’est toléré : « שר » n’est jamais accepté pour « שִׁיר ». */
function pleneRe(t){const FIN={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
  return String(t).normalize('NFD').split(/[\s\u05be]+/).filter(Boolean).map(w=>{let out='',i=0;const L=[...w];const segs=[];
    L.forEach(ch=>{if(/[\u05d0-\u05ea]/.test(ch))segs.push({c:FIN[ch]||ch,m:''});else if(segs.length&&/[\u0591-\u05c7]/.test(ch))segs[segs.length-1].m+=ch});
    segs.forEach((s,k)=>{out+=s.c;const last=k===segs.length-1;
      if(/[\u05b9\u05bb]/.test(s.m)&&!(segs[k+1]&&segs[k+1].c==='ו'))out+='ו?';
      else if(/\u05b4/.test(s.m)&&!(segs[k+1]&&segs[k+1].c==='י')&&!last)out+='י?';
      if(k>0&&!last&&(s.c==='ו'||s.c==='י')&&/[\u05b1-\u05b8\u05ba]/.test(s.m))out+=s.c+'?'});
    return out}).join(' ')}
function plene(v,t){if(!v||!t)return false;const T=normT(t);if(v===T)return false;
  try{return new RegExp('^'+pleneRe(t)+'$').test(v)}catch(e){return false}}
/* « Refaire » : la question revient tout de suite au lieu d'attendre la fin ; elle n'est posée qu'une fois de plus et ne compte pas comme réussite du premier coup */
function refaireQ(){if(!Q||!Q.fb||Q.fb.ok)return;const q=Q.qs[Q.i];if(q.redone)return;const k=Q.redo.length-1,c=k>=0&&pedSig(Q.redo[k])===pedSig(q)?Q.redo.pop():Object.assign({},q,{redone:true});if(c.t==='order')c.toks=shuffle(c.toks);if(c.opts&&!c.vf&&c.fix!=='grid')c.opts=shuffle(c.opts);
  Q.qs.splice(Q.i+1,0,c);Q.mainN++;Q.xt=(Q.xt||0)+1;nextQ()}
function nextQ(){if(!Q||!Q.fb||Q.fb.i!==Q.i)return;Q.i++;Q.fb=null;Q.locked=false;persist();renderQ()}

function finishQ(){
  const q=Q;Q=null;AIDE=null;S.resume=null;DEBMODE=!!(q.ctx&&q.ctx.deb);
  const total=q.ok+q.ko;const pct=total?Math.round(100*q.ok/total):0;const c=q.ctx;
  const dup=S.hist.some(h=>h.sid===q.sid);
  let msg='',next='',neufs=[];
  if(!dup){lvSync(0);
    if(c.kind==='lesson'){const L=LESSONS.find(l=>l.id===c.ref);
      if(pct>=70){S.done[c.ref]=1;seedItems(L.itemIds);msg='Leçon validée.'}else msg='Il faut au moins 70 % pour valider la leçon. Relis la règle, puis réessaie.'}
    if(c.kind==='deb'){const L=debById(c.ref);if(pct>=70){S.done[c.ref]=1;seedItems(L.itemIds);msg='Leçon validée.'}else msg='Il faut au moins 70 % pour valider la leçon. Relis la leçon, puis réessaie.'}
    if(c.kind==='int'){const L=interById(c.ref);if(pct>=70){S.done[c.ref]=1;seedItems(L.itemIds);msg='Leçon validée.'}else msg='Il faut au moins 70 % pour valider la leçon. Relis la leçon, puis réessaie.'}
    if(c.kind==='debtest'){if(pct>=70){S.done['debtest'+c.ref]=1;msg='Test du module réussi.'}else msg='Test non validé (70 % requis). Relis les leçons du module, puis réessaie.'}
    if(c.kind==='test'){if(pct>=70){S.done['test'+c.ref]=1;msg='Test du module réussi.'}else msg='Test non validé (70 % requis). Relis les leçons du module, puis réessaie.'}
    neufs=lvSync(Date.now());
    recordSession({sid:q.sid,kind:c.kind,ref:c.ref,label:c.label,pct,ok:q.ok,ko:q.ko});save()}
  const errs=q.errs;const nd=due().length;LASTERRS=errs.map(e=>e.id).filter(Boolean);
  let h=`<div class="res">${neufs.map(lvFete).join('')}<div class="q-label">${esc(c.label)} · séance terminée</div><h1 tabindex="-1" id="bilan-h" class="big">${pct} %</h1>
  <p>${plural(q.first,'réussite','réussites')} du premier coup sur ${q.mainN-(q.xt||0)} · ${plural(q.ko,'erreur','erreurs')}${q.ko?' (reposées dans la séance)':''}</p>
  ${msg?`<p class="verdict"><b>${msg}</b></p>`:''}
  ${c.kind==='lesson'&&pct>=70?`<p class="muted small">« Leçon validée » veut dire que tu as compris le contenu. Les mots, eux, reviennent en révision à J+1, J+3, J+7 puis J+21 : ils ne sont acquis qu’après plusieurs réussites.</p>`:''}
  ${errs.length?`<div class="card stack left"><h2>À retravailler (${errs.length})</h2><ul class="errs">${errs.map(e=>`<li><span class="he" lang="he" dir="rtl">${esc(H(e.he))}</span> <span>${esc(e.fr)}</span>${e.tr&&S.set.tr?` <span class="tr">${esc(e.tr)}</span>`:''}</li>`).join('')}</ul><p class="muted small">Ces mots reviennent dans ta prochaine révision.</p>${errs.some(e=>e.id&&ITEMS[e.id])?`<button class="btn" data-act="redoerrs">Refaire ces mots maintenant</button>`:''}<a class="btn ghost" href="#/vocab/mots?f=due">Voir mes mots à revoir</a></div>`:`<p class="muted">Aucune erreur dans cette séance.</p>`}
  ${pedBilan(q)}
  <div class="stack wide">`;
  if(c.kind==='int'){const il=interById(c.ref),ia=interArr(il),inx=ia[ia.indexOf(il)+1],ir=interRoute(il);
    if(pct<70)h+=`<a class="btn" href="#/${ir}/${il.id}">Relire la leçon</a>`;
    else if(inx&&!inx.soon)h+=`<a class="btn" href="#/${ir}/${inx.id}">Leçon suivante : ${inx.n} · ${esc(inx.title)}</a>`;
    h+=`<a class="btn ${pct>=70&&inx&&!inx.soon?'ghost':''}" href="#/${ir}">Retour au niveau ${interLvName(il)}</a>`}
  if(c.kind==='deb'||c.kind==='debtest'){const dl=c.kind==='deb'?debById(c.ref):null,dn=dl?DEB[DEB.indexOf(dl)+1]:null;
    if(dl&&pct<70)h+=`<a class="btn" href="#/debutant/${dl.id}">Relire la leçon</a>`;
    else if(dn)h+=`<a class="btn" href="#/debutant/${dn.id}">Leçon suivante : ${dn.n} · ${esc(dn.title)}</a>`;
    h+=`<a class="btn ${dn&&pct>=70||dl&&pct<70?'ghost':''}" href="#/debutant">Retour au parcours Débutant</a>`}
  else if(c.kind==='atelier')h+=`<a class="btn" href="#/atelier/${c.ref}">Retour à l’atelier</a><a class="btn ghost" href="#/ateliers">Tous les ateliers</a>`;
  else if(c.kind==='lesson'&&pct<70)h+=`<a class="btn" href="#/cours/${c.ref}">Relire la leçon</a><a class="btn ghost" href="#/">Retour à l’accueil</a>`;
  else if(nd>0&&c.kind!=='review')h+=`<button class="btn" data-act="review">Réviser mes mots (${plural(Math.min(15,nd),'mot','mots')})</button><a class="btn ghost" href="#/">Retour à l’accueil</a>`;
  else{const nl=nextLesson();h+=c.kind==='review'&&!nd?`<a class="btn" href="#/">Retour à l’accueil</a>`:(nl&&c.kind==='lesson'?`<a class="btn" href="#/cours/${nl.id}">Leçon suivante : ${nl.n} · ${esc(nl.title)}</a><a class="btn ghost" href="#/">Retour à l’accueil</a>`:`<a class="btn" href="#/">Retour à l’accueil</a>`)}
  if(/^(lesson|deb|int)$/.test(c.kind)&&pct>=70)h+=`<a class="btn ghost" href="#/scenes?l=${c.ref}">Parler de cette leçon avec le prof</a>`;
  h+=`</div></div>`;
  $('#app').dataset.w='read';$('#app').innerHTML=h;curHash='#/bilan';if(location.hash!=='#/bilan')history.replaceState(null,'','#/bilan');renderNav();window.scrollTo(0,0);
  const b=$('#bilan-h');if(b)b.focus({preventScroll:true});announce(neufs.map(i=>'Félicitations, niveau '+levelById(i).name+' validé. ').join('')+'Séance terminée. '+pct+' pour cent.')}
function pauseQuiz(){if(Q){persist();Q=null}AIDE=null}

/* ========== SÉANCES ========== */
const lessonQs=id=>{const L=lessonById(id);
  const mine=buildSession(L.itemIds,14);
  const fills=L.fills.map(f=>mkFill(f,id));
  const old=shuffle(due().filter(i=>ITEMS[i].src!==id)).slice(0,5).map(i=>Object.assign(mkQ(ITEMS[i]),{rev:true}));
  return mixType(shuffle(mine.concat(fills))).concat(old)};
/* Mots difficiles : ratés au moins deux fois (compteur k, enregistré à chaque erreur) et pas encore consolidés */
const hardIds=()=>knownIds().filter(id=>sure(id)&&(S.items[id].k||0)>=2&&S.items[id].b<3).sort((a,b)=>(S.items[b].k||0)-(S.items[a].k||0));
let LASTERRS=[];
function startHard(){const ids=hardIds().slice(0,15);if(!ids.length){toast('Aucun mot difficile pour le moment.');return}startQuiz(buildSession(ids,15),{kind:'hard',ref:'',label:'Mes mots difficiles'})}
function startRedoErrs(){const ids=LASTERRS.filter(id=>ITEMS[id]);if(!ids.length)return;startQuiz(buildSession(ids,ids.length),{kind:'redo',ref:'',label:'Mes erreurs de la séance'})}
function startReview(free){
  let ids;
  if(!free){ids=dueOrder().slice(0,15);if(!ids.length){toast('Aucun mot à revoir pour le moment.');return}}
  else{ids=shuffle(knownIds()).slice(0,15);if(!ids.length)return}
  startQuiz(buildSession(ids,15),{kind:free?'free':'review',ref:'',label:free?'Entraînement libre':'Révision'})}
function fMode(m,id){
  const F=FICHES.find(x=>x.id===id);const ids=m==='cards'?F.itemIds:F.itemIds.filter(sure);const nm={qcm:'QCM',listen:'Écoute',pairs:'Paires',cards:'Cartes'}[m];
  const ctx={kind:'fiche',ref:id,label:'Fiche « '+F.title+' » · '+nm};
  if(m==='qcm'||m==='listen'){const qs=shuffle(ids).slice(0,12).map(i=>{const q=mkQ(ITEMS[i]);if(m==='listen'&&q.t!=='order'&&q.t!=='match')q.t='listen';else if(m==='qcm'&&q.t==='listen')q.t='he2fr';return q});startQuiz(qs,ctx);return}
  if(m==='pairs'){const w=shuffle(ids.filter(i=>ITEMS[i].kind==='word'&&ITEMS[i].he.split(' ').length<3)).map(i=>ITEMS[i]);const g=[];for(let k=0;k+4<=w.length&&g.length<4;k+=5)g.push(mkMatch(w.slice(k,k+5)));startQuiz(g.length?g:[mkMatch(shuffle(ids).slice(0,5).map(i=>ITEMS[i]))],ctx);return}
  if(m==='cards')cards(shuffle(ids),0,0,F)}
function cards(list,i,ok,F){
  const back=`<a class="back" href="${F.back||'#/vocab/f/'+F.id}">‹ Quitter</a>`;
  if(i>=list.length){
    recordSession({sid:'c'+Date.now(),kind:F.back?'theme':'fiche',ref:F.id,label:(F.back?'':'Fiche « ')+F.title+(F.back?'':' »')+' · Cartes',pct:Math.round(100*ok/list.length)});save();
    $('#app').innerHTML=`<div class="res"><div class="q-label">Cartes terminées</div><h1 class="big" tabindex="-1" id="bilan-h">${ok}/${list.length}</h1><p>mots sus du premier coup</p><a class="btn" href="${F.back||'#/vocab/f/'+F.id}">Retour</a></div>`;$('#bilan-h').focus({preventScroll:true});return}
  const it=ITEMS[list[i]];let side=0;
  const draw=()=>{$('#app').innerHTML=`<div class="top">${back}<div class="grow"><div class="q-ctx">${F.back?esc(F.title):'Fiche « '+esc(F.title)+' »'} · Cartes</div><div class="q-count" id="qcount" tabindex="-1">Carte ${i+1} sur ${list.length}</div></div></div><div class="bar"><i style="width:${Math.round(100*i/list.length)}%"></i></div><div class="q-wrap"><button class="q-card flip" id="flip" style="width:100%;color:inherit">${side?`<h2>${esc(it.fr)}</h2>${heHtml(it.he)}${trHtml(it.tr)}`:`${heHtml(it.he)}${trHtml(it.tr)}<span class="muted small">Touche pour voir la traduction</span>`}</button>${side?`<div class="row"><button class="btn ghost" id="no">À revoir</button><button class="btn" id="yes">Je connais</button></div>`:`<div>${spk(it.he)}</div>`}</div>`;
    $('#flip').onclick=()=>{side=1;draw();$(side?'#yes':'#flip').focus({preventScroll:true})};if(side){$('#yes').onclick=()=>{touch(it.id,true);cards(list,i+1,ok+1,F)};$('#no').onclick=()=>{touch(it.id,false);cards(list,i+1,ok,F)}}};
  draw();$('#qcount').focus({preventScroll:true})}
function mClick(b){
  const q=Q.qs[Q.i];if(Q.locked)return;
  document.querySelectorAll(`[data-m="${b.dataset.m}"]`).forEach(x=>{if(!x.classList.contains('done')){x.classList.remove('sel');x.setAttribute('aria-pressed','false')}});b.classList.add('sel');b.setAttribute('aria-pressed','true');
  const he=document.querySelector('[data-m="he"].sel'),fr=document.querySelector('[data-m="fr"].sel');
  if(he&&fr){
    if(he.dataset.id===fr.dataset.id){[he,fr].forEach(x=>{x.classList.remove('sel');x.classList.add('done');x.disabled=true;x.insertAdjacentHTML('beforeend','<span class="mk">✓ associé</span>')});Q.pairs++;touch(he.dataset.id,true);if(voiceState==='ok')say(ITEMS[he.dataset.id].he);announce('Paire correcte.');
      if(Q.pairs===q.items.length)answer(Q.err===0,Object.assign({},q,{item:null}),{})}
    else{Q.err++;[he,fr].forEach(x=>x.classList.add('wrong'));touch(he.dataset.id,false);announce('Ce n’est pas la bonne paire.');setTimeout(()=>[he,fr].forEach(x=>{x.classList.remove('wrong','sel');x.setAttribute('aria-pressed','false')}),500)}}}
