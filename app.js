/* Hébreu au quotidien — logique de l'application (les contenus sont dans data.js) */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const strip=s=>s.replace(/[֑-ׇ]/g,'');
const dayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const DAY=864e5;
let view=null,Q=null,SAMPLE=null,C=null;
const plural=(n,a,b)=>n+' '+(n>1?b:a);

/* ========== PERSISTANCE ==========
 Clé localStorage : hebreu-quotidien-v1 (inchangée, pour conserver la progression existante).
 items  : {idMot:{b:boîte 0-4, d:prochaine révision (ms), seen:1}}
 done   : {idLeçon|'test'+n|'chat'+id : 1}
 streak, last : série en jours et dernier jour de séance
 days   : {AAAA-MM-JJ : nombre de séances terminées}
 set    : réglages (nik, tr, rate, voice, size)
 prog   : {idLeçon:{sec, seen:[sections vues], t}}  (ajouté : reprise de leçon)
 resume : séance de quiz en cours (ajouté : reprise de l'exercice)
 hist   : 40 dernières séances terminées (ajouté : bilan du jour)                            */
const KEY='hebreu-quotidien-v1';
const DEFAULT_SET={nik:true,tr:true,rate:0.8,size:'m',hefont:'sans',theme:'auto',autoq:false,saym:'nik',saymV:2};
const fresh=()=>({items:{},done:{},streak:0,last:'',days:{},set:Object.assign({},DEFAULT_SET),prog:{},resume:null,hist:[],placement:null,fav:[],prof:null,ver:2});
let S=fresh(),storageOK=true,storageCorrupt=false;
function normalise(p){
  const o=fresh();if(!p||typeof p!=='object')return o;
  if(p.items&&typeof p.items==='object')o.items=p.items;
  if(p.done&&typeof p.done==='object')o.done=p.done;
  if(Number.isFinite(p.streak))o.streak=p.streak;
  if(typeof p.last==='string')o.last=p.last;
  if(p.days&&typeof p.days==='object')o.days=p.days;
  o.set=Object.assign({},DEFAULT_SET,p.set&&typeof p.set==='object'?p.set:{});
  if(o.set.saymV!==2){o.set.saym='nik';o.set.saymV=2}
  if(p.prog&&typeof p.prog==='object')o.prog=p.prog;
  if(p.resume&&typeof p.resume==='object')o.resume=p.resume;
  if(Array.isArray(p.hist))o.hist=p.hist.slice(-40);
  if(Array.isArray(p.fav))o.fav=p.fav.filter(x=>typeof x==='string').slice(0,200);
  o.prof=pfNorm(p.prof);
  if(p.placement&&typeof p.placement==='object'&&Number.isFinite(p.placement.mod))o.placement={level:'faux',mod:p.placement.mod,t:p.placement.t||0};
  return o}
try{const r=localStorage.getItem(KEY);
  if(r){try{S=normalise(JSON.parse(r))}catch(e){storageCorrupt=true;try{localStorage.setItem(KEY+'-corrompu',r)}catch(_){}}}}
catch(e){storageOK=false}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));storageOK=true}catch(e){storageOK=false}}
let DEBMODE=false;
const H=s=>(S.set.nik||DEBMODE)?s:strip(s);
/* Lisibilité : chaque nouvelle phrase (ou nouvelle réplique « – ») commence sur une nouvelle ligne */
const brk=h=>String(h).replace(/([.?!…])((?:<\/span>)?)[ \u00a0]+(?=(?:<span[^>]*>)?(?:[–—-][ \u00a0]|[\u0590-\u05ff]))/g,'$1$2<br>');
const heHtml=(s,cls='')=>`<span class="he ${cls}" lang="he" dir="rtl">${brk(esc(H(s)))}</span>`;
/* Tableau des verbes : lu de droite à gauche, masculin à droite, féminin à gauche, singulier en haut, pluriel en dessous */
const VCOL=[['זָכָר','Masculin','m'],['נְקֵבָה','Féminin','f']],VROW=[['יָחִיד','Singulier'],['רַבִּים','Pluriel']];
const vGrid=(f,label)=>`<div class="vcmp" role="table" dir="rtl" aria-label="${esc(label)}"><div class="vh" role="row"><span></span>${VCOL.map(c=>`<span class="${c[2]}" role="columnheader"><span class="vhe" lang="he">${c[0]}</span><small>${c[1]}</small></span>`).join('')}</div>${[0,1].map(r=>`<div role="row"><span class="vl" role="rowheader"><span class="vhe" lang="he">${VROW[r][0]}</span><small>${VROW[r][1]}</small></span>${[0,1].map(c=>{const x=f[r*2+c];return`<span class="vc ${VCOL[c][2]}" role="cell">${heHtml(x[0])}${trHtml(x[1])}${spk(x[0])}</span>`}).join('')}</div>`).join('')}</div>`;
const trHtml=s=>S.set.tr&&s?`<span class="tr">${esc(s)}</span>`:'';
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2600)}

/* ========== AUDIO ========== */
let heVoice=null,heVoices=[],voiceState='loading',speakingKey=null;
const IS_IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function pickVoice(){try{
  const sc=x=>(/premium|enhanced|améliorée|siri|neural|natural|online/i.test(x.name)?2:0)+(x.localService===false?1:0);
  heVoices=speechSynthesis.getVoices().filter(x=>/^he/i.test(x.lang)||/hebrew|carmit|asaf/i.test(x.name)).sort((p,q)=>sc(q)-sc(p));
  heVoice=heVoices.find(x=>x.name===S.set.voice)||heVoices[0]||null;
  voiceState=heVoice?'ok':'none'}catch(e){voiceState='unsupported'}
  if(view&&view.tab==='set')refreshVoiceStatus()}
try{speechSynthesis.onvoiceschanged=pickVoice;pickVoice();setTimeout(()=>{if(voiceState==='loading')voiceState=heVoice?'ok':'none';pickVoice()},1500)}catch(e){voiceState='unsupported'}
function stopSay(){try{speechSynthesis.cancel()}catch(e){}speakingKey=null;document.querySelectorAll('.spk.on').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-pressed','false')})}
/* Consonnes ambiguës à l'oral : la voix ignore le dagesh (ב/בּ, כ/כּ, פ/פּ) et les points du ש. Pour une lettre isolée ou une syllabe,
   on écrit une lettre qui ne laisse aucun doute : ב rafé [v] → ו ; כ rafé / ך [x] → ח ; כּ [k] → ק ; שׂ [s] → ס.
   Reste ambigu (sans équivalent) : פ rafé [f]. */
function soundLetter(c,m){
  const dag=/ּ/.test(m);
  if(c==='ב')return dag?'ב':'ו';
  if(c==='כ')return dag?'ק':'ח';
  if(c==='ך')return 'ח';
  if(c==='ש')return /ׂ/.test(m)?'ס':'ש';
  return c}
function spoken(t){
  const raw=String(t).replace(/[\s\-־]/g,''),cons=strip(raw);
  if(cons.length===1&&/[א-ת]/.test(cons)){
    const m=raw.match(/[ְ-ֻ]/g)||[];const v=m.filter(x=>x!=='ּ')[0]||'';
    if(!/[\u0591-\u05C7]/.test(raw))return cons;
    const c=soundLetter(cons,raw);
    const add={'ַ':'ה','ָ':'ה','ֲ':'ה','ֳ':'ה','ֶ':'ה','ֵ':'ה','ֱ':'ה','ְ':'ה','ִ':'י','ֹ':'ו','ֻ':'ו'}[v];
    const vow={'ְ':'ֶ','ֱ':'ֶ','ֲ':'ַ','ֳ':'ָ'}[v]||v;
    if(add&&cons!=='ה')return c+vow+add;
    if(add)return c+vow;
    if(!v&&'בכךפש'.includes(cons)&&c!==cons)return c+'ֶה';
    if(!v&&'בכךש'.includes(cons))return c+'ֶה';
    return c}
  const T=sayFix(String(t)).replace(/___/g,'…');
  const md=(typeof S!=='undefined'&&S.set&&S.set.saym)||'nik';
  if(md==='nik')return T.replace(/[\u0591-\u05AF\u05BD\u05BF\u05C0\u05C3-\u05C6]/g,'');
  return plene(T,md==='dag')}
/* Corrections ponctuelles : mot (sans nikoud) → texte envoyé à la voix. À compléter quand un son est signalé faux. */
const SAYFIX={};
function sayFix(t){if(!Object.keys(SAYFIX).length)return t;return t.replace(/[\u05D0-\u05EA\u0591-\u05C7"׳״']+/g,w=>{const k=strip(w);return SAYFIX[k]!==undefined?SAYFIX[k]:w})}
/* la voix du téléphone ignore le nikoud : on l'écrit en toutes lettres (ִ→י, ֹ/ֻ→ו) pour qu'elle lise גִּנָּה « guina » et non « Ghana » */
function plene(t,keepDag){
  /* respellings sûrs (même son, lettre non ambiguë) : שׂ→ס, כּ→ק, כ/ך sans dagesh→ח */
  t=t.replace(/ש([\u05B0-\u05BC]*)\u05C2([\u05B0-\u05BC]*)/g,'ס$1$2').replace(/[כך]([\u05B0-\u05BB\u05C1\u05C2\u05C7]*)\u05BC([\u05B0-\u05BB]*)/g,(m,a,b)=>'ק'+a+b).replace(/[כך](?![\u05B0-\u05BB]*\u05BC)/g,'ח');
  const withV=t.replace(/([א-ת])([\u05B0-\u05BC\u05C1\u05C2\u05C7]*)(?=([א-ת]?))/g,(m,l,mk,nx)=>{
    if(l==='י'||l==='ו')return m;
    if(/\u05B4/.test(mk)&&nx!=='י')return l+mk+'י';
    if(/[\u05B9\u05BB]/.test(mk)&&nx!=='ו'&&nx!=='א')return l+mk+'ו';
    return m});
  if(!keepDag)return strip(withV);
  /* mode « dagesh conservé » : on garde le point du בּ et du פּ (son b / p), on retire tout le reste */
  return withV.replace(/([בפ])[\u05B0-\u05BB\u05C1\u05C2\u05C7]*\u05BC[\u05B0-\u05BB\u05C1\u05C2\u05C7]*/g,'$1\u05BC').replace(/(^|[^בפ])\u05BC/g,'$1').replace(/[\u0591-\u05BB\u05BD-\u05C7]/g,'')}
function say(t,btn){try{
  const key=t;
  if(speakingKey===key&&btn){stopSay();return}
  stopSay();
  const u=new SpeechSynthesisUtterance(spoken(t));
  u.lang='he-IL';u.rate=S.set.rate;if(heVoice)u.voice=heVoice;
  if(!heVoice){pickVoice();if(!heVoice&&!say.warned){say.warned=1;toast('Pas de voix hébraïque sur cet appareil : lis le texte et la phonétique, ou installe la voix (Réglages › Audio).')}}
  speakingKey=key;if(btn){btn.classList.add('on');btn.setAttribute('aria-pressed','true')}
  const done=()=>{if(speakingKey===key){speakingKey=null}document.querySelectorAll('.spk.on').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-pressed','false')})};
  u.onend=done;u.onerror=done;
  speechSynthesis.speak(u)}catch(e){toast('Audio indisponible ici.')}}
const SPK=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>`;
const spk=t=>`<button type="button" class="spk" data-say="${esc(t)}" aria-pressed="false" aria-label="Écouter : ${esc(strip(t)).slice(0,60)}">${SPK}<span class="spk-t">Écouter</span></button>`;

/* ========== OBJETS D'ÉTUDE ========== */

/* ========== RÉVISION ESPACÉE ==========
 Boîtes 0 à 4. Intervalles : boîte 0 = tout de suite, 1 = J+1, 2 = J+3, 3 = J+7, 4 = J+21.
 - Bonne réponse : le mot monte d'une boîte (maximum 4) ; il revient le jour calendaire J+n à minuit.
 - Erreur : le mot retombe en boîte 0 et redevient dû immédiatement ; s'il est réussi à la reprise
   de la même séance, il repart en boîte 1 (J+1).
 - Jour manqué : aucune pénalité, les mots restent dus et s'accumulent (séance limitée à 15 mots).
 - Séance interrompue : chaque réponse est enregistrée au moment où elle est donnée.
 - Réussite d'un mot qui n'est pas à revoir (entraînement libre, leçon refaite) : la boîte n'avance pas.
 - Fin d'une leçon validée (≥ 70 %) : les mots non encore répondus sont enregistrés en boîte 1, à revoir à J+1. */
const IV=[0,1,3,7,21];
const startOfDay=(ms)=>{const d=new Date(ms);return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()};
const dueAt=b=>IV[b]===0?Date.now():(()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()+IV[b]).getTime()})();
const allIds=()=>Object.keys(ITEMS);
const known=id=>S.items[id]&&S.items[id].seen;
function touch(id,ok){
  /* Règle : une bonne réponse ne fait monter le mot que s'il était nouveau ou à revoir (échéance atteinte).
     Répéter un exercice le même jour ne fait donc pas avancer le calendrier. Une erreur remet toujours le mot en boîte 0. */
  const it=S.items[id];const isDue=!it||it.d<=Date.now();
  if(ok&&it&&!isDue){it.seen=1;save();return}
  const n=it||(S.items[id]={b:0,d:0,seen:1});n.seen=1;
  if(ok)n.b=Math.min(4,n.b+1);else{n.b=0;n.k=(n.k||0)+1}
  n.d=dueAt(n.b);save()}
function seedItems(ids){ids.forEach(id=>{if(!S.items[id])S.items[id]={b:1,d:dueAt(1),seen:1}});save()}
const knownIds=()=>Object.keys(S.items).filter(id=>ITEMS[id]);
const due=()=>knownIds().filter(id=>S.items[id].d<=Date.now());
const mastered=()=>knownIds().filter(id=>S.items[id].b>=3).length;
function nextDue(){
  const now=Date.now();let best=null,n=0;
  knownIds().forEach(id=>{const d=S.items[id].d;if(d>now){const k=startOfDay(d);if(best===null||k<best){best=k;n=1}else if(k===best)n++}});
  return best===null?null:{day:best,n}}
function dayLabel(ms){
  const diff=Math.round((startOfDay(ms)-startOfDay(Date.now()))/DAY);
  if(diff<=0)return'aujourd’hui';if(diff===1)return'demain';if(diff<7)return'dans '+diff+' jours';
  return'le '+new Date(ms).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}
function itemState(id){const it=S.items[id];if(!it)return'new';if(it.d<=Date.now())return'due';return it.b>=3?'acquired':'learning'}
const STATE_LBL={due:'À revoir',learning:'En cours',acquired:'Consolidé',new:'Pas encore vu'};
/* deux notions distinctes : le PALIER (en cours / consolidé) et l'ÉCHÉANCE (à revoir aujourd'hui) */
const palier=id=>{const it=S.items[id];return it&&it.b>=3?'acquired':'learning'};
const isDueItem=id=>{const it=S.items[id];return !!it&&it.d<=Date.now()};
const itemPills=id=>`<span class="pill st-${palier(id)}">${STATE_LBL[palier(id)]}</span>${isDueItem(id)?'<span class="pill st-due">À revoir aujourd’hui</span>':''}`;

/* objectif du jour : au moins une séance terminée aujourd'hui (leçon, test, révision, entraînement ou fiche) */
const sessionsToday=()=>S.days[dayKey()]||0;
const goalDone=()=>sessionsToday()>0;
const GOAL_RULE='Objectif du jour : terminer une séance (leçon, test, révision ou fiche) jusqu’au bilan.';
function recordSession(entry){
  const today=dayKey();S.days[today]=(S.days[today]||0)+1;
  if(S.last!==today){const y=dayKey(new Date(Date.now()-DAY));S.streak=S.last===y?S.streak+1:1;S.last=today}
  S.hist.push(Object.assign({t:Date.now(),day:today},entry));S.hist=S.hist.slice(-40)}
/* ========== ITEMS ========== */
const ITEMS={};
function reg(id,he,fr,tr,kind,src){ITEMS[id]={id,he,fr,tr:tr||'',kind,src}}
LESSONS.forEach(L=>{
  L.itemIds=[];
  L.words.forEach((w,i)=>{const id=L.id+'-w'+i;reg(id,w[0],w[2],w[1],'word',L.id);L.itemIds.push(id)});
  L.verbs.forEach((v,vi)=>{reg(L.id+'-i'+vi,v.inf,v.fr,v.itr,'word',L.id);L.itemIds.push(L.id+'-i'+vi);
    v.f.forEach((f,k)=>{const id=L.id+'-v'+vi+'-'+k;reg(id,f[0],v.fr+' · '+VL[k],f[1],'verb',L.id);L.itemIds.push(id)})});
  L.phrases.forEach((p,i)=>{const id=L.id+'-p'+i;reg(id,p[0],p[2],p[1],'phrase',L.id);L.itemIds.push(id)});
});
FICHES.forEach(F=>{F.itemIds=[];F.sections.forEach((s,si)=>s.items.forEach((it,i)=>{
  const id=F.id+'-'+si+'-'+i;const ph=it.he.split(' ').length>=3&&!/[–\/]/.test(it.he);reg(id,it.he,it.fr,it.tr,ph?'phrase':'word',F.id);if(it.q===2)ITEMS[id].doubt=1;F.itemIds.push(id)}))});
debInit();interInit();
/* ========== QUESTIONS ========== */
const normTxt=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\u0590-\u05ff]+/g,' ').trim();
/* Sens d’une traduction : chaque partie séparée par , ; / « ou », sans les notes entre parenthèses ni l’article initial */
const glossParts=fr=>String(fr||'').replace(/\([^)]*\)/g,' ').split(/[,;\/]| ou | – /).map(p=>normTxt(p).replace(/^(le|la|les|l|un|une|des|du|de|se|s|d)\s+/,'').trim()).filter(Boolean);
const sameSense=(a,b)=>{const A=new Set(glossParts(a));return glossParts(b).some(p=>A.has(p))};
/* Un distracteur n’est jamais une autre bonne réponse : ni même sens, ni même mot hébreu (homographe, même son), ni même texte */
function distract(item,pool,field,n=3){
  const seen=new Set([normTxt(item.fr)]),seenH=new Set([normT(item.he)]);const out=[];
  for(const x of shuffle(pool)){const k=normTxt(x.fr),h=normT(x.he);
    if(x.id===item.id||seen.has(k)||seenH.has(h)||out.some(y=>sameSense(y.fr,x.fr))||sameSense(x.fr,item.fr))continue;
    seen.add(k);seenH.add(h);out.push(x);if(out.length===n)break}
  return out}
function poolFor(item){
  let p=allIds().filter(id=>ITEMS[id].src===item.src).map(id=>ITEMS[id]);
  if(item.kind==='verb')p=p.filter(x=>x.kind==='verb'&&x.fr.split(' · ')[0]===item.fr.split(' · ')[0]);
  else p=p.filter(x=>x.kind!=='verb');
  if(/^i\d+$/.test(item.src)){const q=p.filter(x=>(x.kind==='phrase')===(item.kind==='phrase'));if(q.length>=4)p=q}
  if(distract(item,p,'fr').length<3)p=allIds().map(id=>ITEMS[id]).filter(x=>x.kind!=='verb');
  return p}
function mkQ(item){
  const pool=poolFor(item);const toks=item.he.split(' ');
  const kinds=item.kind==='phrase'&&toks.length>=3&&toks.length<=9?['order','he2fr','listen']:(item.kind==='verb'?['he2fr','listen']:['he2fr','fr2he','listen']);
  const k=kinds[Math.floor(Math.random()*kinds.length)];
  if(k==='order')return{t:'order',item,toks:shuffle(toks)};
  if(item.kind==='verb'&&(k==='he2fr'||k==='listen')){const fm=VL.map(l=>pool.find(x=>x.fr.endsWith(' · '+l)));if(fm.every(Boolean))return{t:k,item,vf:true,opts:fm.map(x=>({txt:x.fr,ok:x.id===item.id}))}}
  if(k==='he2fr'||k==='listen'){const d=distract(item,pool,'fr');return{t:k,item,opts:shuffle([item,...d]).map(x=>({txt:x.fr,ok:x.id===item.id,he:x.he}))}}
  const d=distract(item,pool,'he');return{t:'fr2he',item,opts:shuffle([item,...d]).map(x=>({txt:x.he,ok:x.id===item.id,fr:x.fr}))}}
const normT=s=>strip(String(s).replace(/\u05be/g,' ')).replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff\u00ad]/g,'').replace(/[\u05be\u05f3\u05f4]/g,m=>m==='\u05be'?' ':'').replace(/[.,!?;:"“”'’״\-–—()…]/g,' ').replace(/[ךםןףץ]/g,c=>({'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'}[c])).replace(/\s+/g,' ').trim();
const mkType=item=>({t:'type',item,target:item.he,prompt:item.fr,label:'Écris en hébreu'});
const mkTypeFill=f=>({t:'type',f,target:f.a,prompt:f.fr,sentence:f.s,label:/\s/.test(f.a)?'Écris seulement ce qui manque (pas la phrase entière)':'Écris seulement le mot qui manque'});
function mixType(qs){let k=0;return qs.map(q=>{
  if(q.t==='fr2he'||q.t==='fill'||q.t==='order'){k++;if(k%2===0){
    if(q.t==='fill')return mkTypeFill(q.f);
    if(q.t==='fr2he')return mkType(q.item);
    return {t:'type',item:q.item,target:q.item.he,prompt:q.item.fr,label:'Écris la phrase en hébreu'}}}
  return q})}
const KB=[['ק','ר','א','ט','ו','ן','ם','פ'],['ש','ד','ג','כ','ע','י','ח','ל','ך','ף'],['ז','ס','ב','ה','נ','מ','צ','ת','ץ']];
/* Disposition identique au clavier hébreu de l’iPhone : ק à gauche en haut, ⌫ en haut à droite, espace en bas */
const kbHtml=()=>`<div class="kb" id="kb" hidden>${KB.map((r,i)=>`<div class="r">${r.map(c=>`<button type="button" data-k="${c}" lang="he">${c}</button>`).join('')}${i===0?'<button type="button" class="del" data-kdel="1" aria-label="Effacer">⌫</button>':''}</div>`).join('')}<div class="r"><button type="button" class="w" data-k=" ">רווח</button></div></div>`;
function kbIns(c){const i=document.querySelector('.hin');if(!i)return;i.value+=c;i.dispatchEvent(new Event('input'));const b=$('#check');if(b)b.disabled=!i.value.trim()}
function kbDel(){const i=document.querySelector('.hin');if(!i)return;i.value=i.value.slice(0,-1);const b=$('#check');if(b)b.disabled=!i.value.trim()}
function kbToggle(){const k=$('#kb'),i=document.querySelector('.hin');if(!k||!i)return;k.hidden=!k.hidden;i.setAttribute('inputmode',k.hidden?'text':'none');if(k.hidden)i.focus()}
function mkMatch(items){const kept=[];items.forEach(x=>{if(!kept.some(y=>normT(y.he)===normT(x.he)||sameSense(y.fr,x.fr)||normTxt(y.fr)===normTxt(x.fr)))kept.push(x)});
  return{t:'match',items:kept,hes:shuffle(kept),frs:shuffle(kept)}}
function mkFill(f,lid){const seen=new Set([normT(f.a)]),o=[];(f.o||[]).forEach(x=>{const k=normT(x);if(!seen.has(k)){seen.add(k);o.push(x)}});
  return{t:'fill',f,opts:shuffle([f.a,...o]).map(x=>({txt:x,ok:x===f.a}))}}
function mkTest(lines){return mixType(lines.map(l=>({t:'order',item:{id:null,he:l[1],fr:l[0],tr:''},toks:shuffle(l[1].split(' '))})))}
function buildSession(ids,n,extra){
  const items=shuffle(ids).slice(0,n).map(id=>ITEMS[id]);const qs=[];
  items.forEach((it,i)=>{qs.push(mkQ(it));if(i%6===5){const w=items.slice(i-4,i+1).filter(x=>x.kind!=='verb');if(w.length>=4)qs.push(mkMatch(w.slice(0,5)))}});
  return qs}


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
  S.resume={sid:Q.sid,ctx:Q.ctx,qs:Q.qs.map(ser),i:Q.i,mainN:Q.mainN,ok:Q.ok,ko:Q.ko,first:Q.first,redo:Q.redo.map(ser),errs:Q.errs,fb:Q.fb,t:Date.now()};save()}
function restoreResume(){
  try{const r=S.resume;if(!r||!Array.isArray(r.qs))return null;
    const qs=r.qs.map(de),redo=(r.redo||[]).map(de);if(qs.some(x=>!x)||redo.some(x=>!x)||r.i>=qs.length+1)return null;
    return{sid:r.sid,ctx:r.ctx,qs,i:r.i,mainN:r.mainN,ok:r.ok,ko:r.ko,first:r.first||0,redo,errs:r.errs||[],fb:r.fb||null,locked:!!r.fb,sel:[]}}catch(e){return null}}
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
  ctx.words=distinctWords(qs);
  Q={sid:Date.now().toString(36)+Math.random().toString(36).slice(2,6),ctx,qs:qs.slice(),i:0,mainN:qs.length,ok:0,ko:0,first:0,redo:[],errs:[],fb:null,locked:false,sel:[]};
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
  const q=Q.qs[Q.i];if(!(Q.fb&&Q.fb.i===Q.i)){Q.fb=null;Q.locked=false}Q.sel=[];
  let h=qHeader()+'<div class="q-wrap">';
  const rev=q.rev?'<span class="pill">Mot à revoir d’une autre leçon</span>':'';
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
    h+=`<div class="q-card">${rev}<div class="q-label">Complète la phrase</div>${heHtml(q.f.s)}<div class="muted small">${esc(q.f.fr)}</div></div>${q.fix==='grid'?`<div class="opts vfq" dir="rtl" role="group" aria-label="Forme du verbe">${q.opts.map((o,i)=>`<button class="opt vfo ${VFL[i][3]}" data-opt="${i}"><span class="vhe" lang="he">${VFL[i][0]} · ${VFL[i][1]}</span><span class="he vfw" lang="he" dir="rtl">${esc(H(o.txt))}</span><small>${VFL[i][2]}</small></button>`).join('')}</div>`:`<div class="opts" role="group" aria-label="Propositions">${q.opts.map((o,i)=>`<button class="opt he" data-opt="${i}" lang="he" dir="rtl">${esc(H(o.txt))}</button>`).join('')}</div>`}`}
  if(q.t==='order'){
    h+=`<div class="q-card">${rev}<div class="q-label">Remets la phrase en ordre</div><h2>${esc(q.item.fr)}</h2><p class="muted small">Touche les mots dans l’ordre de lecture : le premier mot de la phrase est à droite.</p></div>
    <div class="ans" id="ans" aria-label="Ta phrase" dir="rtl"></div><div class="bank" id="bank" dir="rtl">${q.toks.map((t,i)=>`<button class="chip" data-tok="${i}" lang="he">${esc(H(t))}</button>`).join('')}</div>
    <div class="row"><button class="btn ghost small" data-act="clear">Effacer</button></div>`}
  if(q.t==='type'){
    h+=`<div class="q-card">${rev}<div class="q-label">${esc(q.label)}</div>${q.sentence?heHtml(q.sentence)+`<div class="muted small">${esc(q.prompt)}</div>`:`<h2>${esc(q.prompt)}</h2>`}</div>
    <input class="hin" id="tin" lang="he" dir="rtl" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="כתוב כאן…" aria-label="Ta réponse en hébreu">
    <div class="row" style="margin-top:8px"><button type="button" class="kbt" data-act="kbtoggle">⌨ Clavier hébreu</button><span class="grow"></span></div>${kbHtml()}
`}
  if(q.t==='match'){
    h+=`<div class="q-card"><div class="q-label">Associe chaque mot hébreu à sa traduction</div><p class="muted small">Touche un mot, puis sa traduction.</p></div><div class="match"><div class="col">${q.hes.map(x=>`<button class="opt he" data-m="he" data-id="${x.id}" lang="he" dir="rtl">${esc(H(x.he))}</button>`).join('')}</div><div class="col">${q.frs.map(x=>`<button class="opt" data-m="fr" data-id="${x.id}">${esc(x.fr)}</button>`).join('')}</div></div>`;Q.pairs=0;Q.err=0}
  const bar=q.t==='order'?`<div class="stick"><button class="btn" id="check" data-act="check" disabled>Vérifier</button></div>`:q.t==='type'?`<div class="stick"><button class="btn" id="check" data-act="tcheck" disabled>Vérifier</button></div>`:q.opts?`<div class="stick"><button class="btn" id="nextbtn" disabled aria-disabled="true">Continuer</button></div>`:'';
  h+=`<div id="fb"></div></div><div id="nx">${bar}</div>`;$('#app').innerHTML=h;window.scrollTo(0,0);
  if(Q.fb&&Q.fb.i===Q.i)applyFb(q,false);
  else{persist();
    if(q.t==='listen')setTimeout(()=>{if(Q&&Q.qs[Q.i]===q&&!Q.locked&&voiceState==='ok')say(q.item.he)},250);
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
  const ex=expl(it);const nextLbl=(Q.i+1>=Q.qs.length&&!(Q.i+1===Q.mainN&&Q.redo.length))?'Voir le bilan':'Continuer';
  const written=!ok&&fb.you&&(q.t==='order'||q.t==='type');
  const nTok=x=>normT(x).split(' ').filter(Boolean).length;
  const wordMode=!!q.f&&q.t==='type'&&written&&nTok(fb.you)<=nTok(q.f.a);
  const df=written?diffAnswer(fb.you,wordMode?q.f.a:he):null;
  const you=written?`<p class="fb-you"><b>✗ Ta réponse</b><span class="he" lang="he" dir="rtl">${df.user}</span></p>`:'';
  const fixes=written&&df.fix.length?`<ul class="fb-fix">${df.fix.slice(0,4).map(x=>`<li>${x}</li>`).join('')}</ul>`:'';
  const co=q.opts&&!q.vf&&!ok&&fb.chosen!=null&&fb.chosen>=0?q.opts[fb.chosen]:null;
  const gN=co&&it&&co.txt&&q.t!=='fr2he'&&glossParts(co.txt).join()===glossParts(it.fr).join()&&co.txt!==it.fr?' Attention au genre ou au nombre : regarde la terminaison.':'';
  const whyN=co&&co.he&&q.t!=='fr2he'?`<p class="fb-why">Tu as choisi « ${esc(co.txt)} » : en hébreu, c’est <span class="he" lang="he" dir="rtl">${esc(H(co.he))}</span>.${gN}</p>`:co&&co.fr&&q.t==='fr2he'?`<p class="fb-why">Tu as choisi <span class="he" lang="he" dir="rtl">${esc(H(co.txt))}</span>, qui veut dire « ${esc(co.fr)} ».</p>`:'';
  const altN=fb.plene?'<p class="fb-alt">Accepté : tu as écrit le mot avec ou sans les lettres de lecture <span class="he" lang="he" dir="rtl">ו</span> / <span class="he" lang="he" dir="rtl">י</span> (orthographe pleine ou défective). Les deux s’écrivent.</p>':fb.alt?'<p class="fb-alt">Ta phrase est correcte en hébreu, mais ce n’est pas celle de l’exercice (« je suis de… » se dit avec <span class="he" lang="he" dir="rtl">מ</span>). Compare avec la phrase attendue.</p>':'';
  const sent=wordMode?`<p class="fb-sent"><span class="muted small">Phrase complète</span><span class="he" lang="he" dir="rtl">${heHtml(he)}</span></p>`:'';
  const trL=tr&&S.set.tr?`<p class="tr">${esc(tr)}</p>`:'';
  const det=whyN+altN+fixes+sent+trL+(ex?`<p>${esc(ex)}</p>`:'')+((q.opts&&!q.f&&he)?`<p class="fb-sent"><span class="he" lang="he" dir="rtl">${esc(H(he))}</span> · ${esc(fr)}</p>`:'');
  $('#fb').innerHTML=`<div class="feedback ${ok?'ok':'ko'}"><p class="fb-h">${fb.alt?'✓ Réponse acceptable':ok?'✓ Bonne réponse':'✗ Pas tout à fait'}</p>${you}
    ${he&&(!q.opts||q.f)?`<p class="fb-ans"><b>${fb.alt?'Phrase attendue':ok?'Réponse':wordMode?'✓ Mot attendu':'✓ Bonne réponse'}</b>${written?`<span class="he" lang="he" dir="rtl">${df.target}</span>`:heHtml(he)}</p>`:''}${fr&&(!q.opts||q.f)?`<p class="fb-fr">${esc(fr)}</p>`:''}
    ${det?`<details class="fb-ex"><summary>Voir l’explication</summary>${det}</details>`:''}</div>`;
  $('#nx').innerHTML=`<div class="stick"><button class="btn" data-act="next" id="nextbtn">${nextLbl}</button></div>`;
  if(live){announce((ok?'Bonne réponse.':'Pas tout à fait. Bonne réponse : '+strip(correctText(q))+'.'));const nb=$('#nextbtn');if(nb)nb.focus({preventScroll:true})}}
function answer(ok,q,extra){
  if(!Q||Q.locked)return;Q.locked=true;
  const first=!q.redone&&Q.i<Q.mainN;
  if(ok){Q.ok++;if(first)Q.first++}else{Q.ko++;
    if(!q.redone&&Q.i<Q.mainN){const c=Object.assign({},q,{redone:true});if(Q.noAudio&&c.t==='listen')c.t='he2fr';if(c.t==='order')c.toks=shuffle(c.toks);Q.redo.push(c)}
    if(q.item&&q.item.he&&!Q.errs.some(e=>e.he===q.item.he))Q.errs.push({he:q.item.he,fr:q.item.fr,tr:q.item.tr||'',id:q.item.id||null})}
  if(q.item&&q.item.id)touch(q.item.id,ok);
  Q.fb=Object.assign({i:Q.i,ok},extra||{});persist();applyFb(q,true);
  const it=q.item;if(S.set.autoq&&ok&&it&&it.he&&!q.f&&q.t!=='listen'&&voiceState==='ok')say(it.he)}
function orderCheck(){
  const q=Q.qs[Q.i];if(Q.locked)return;const got=Q.sel.map(i=>q.toks[i]);const want=q.item.he.split(' ');
  const ok=got.join(' ')===want.join(' ');answer(ok,q,{you:got.join(' ')})}
/* variantes acceptées : « pronom + מ + lieu » (je suis de…) ↔ « pronom + גר ב + lieu » (j'habite à…) */
function altsOf(target){const t=normT(target),o=[];
  const G={'אני':['גר','גרה'],'אתה':['גר'],'את':['גרה'],'הוא':['גר'],'היא':['גרה'],'אנחנו':['גרים','גרות'],'אתמ':['גרים'],'אתנ':['גרות'],'המ':['גרים'],'הנ':['גרות']};
  const P='אני|אתה|את|הוא|היא|אנחנו|אתמ|אתנ|המ|הנ';
  const m=t.match(new RegExp(`(^| )(${P}) מ(\\S+)( |$)`));
  if(m)for(const g of G[m[2]]){const place=m[3];o.push(normT(t.replace(m[0],`${m[1]}${m[2]} ${g} ב${place}${m[4]}`)))}
  return o}
function typeCheck(){const q=Q&&Q.qs[Q.i];const i=$('#tin');if(!q||Q.locked||!i||!i.value.trim())return;
  const v=normT(i.value),ok=v===normT(q.target)||(!!q.f&&v===normT(q.f.s.replace('___',q.f.a)));
  const alt=!ok&&!q.f&&altsOf(q.target).includes(v);
  const pl=!ok&&!alt&&(plene(v,q.target)||(!!q.f&&plene(v,q.f.a)));
  answer(ok||alt||pl,q,{you:i.value,alt:alt||pl,plene:pl})}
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
function nextQ(){if(!Q||!Q.fb||Q.fb.i!==Q.i)return;Q.i++;Q.fb=null;Q.locked=false;persist();renderQ()}

function finishQ(){
  const q=Q;Q=null;S.resume=null;DEBMODE=!!(q.ctx&&q.ctx.deb);
  const total=q.ok+q.ko;const pct=total?Math.round(100*q.ok/total):0;const c=q.ctx;
  const dup=S.hist.some(h=>h.sid===q.sid);
  let msg='',next='';
  if(!dup){
    if(c.kind==='lesson'){const L=LESSONS.find(l=>l.id===c.ref);
      if(pct>=70){S.done[c.ref]=1;seedItems(L.itemIds);msg='Leçon validée.'}else msg='Il faut au moins 70 % pour valider la leçon. Relis la règle, puis réessaie.'}
    if(c.kind==='deb'){const L=debById(c.ref);if(pct>=70){S.done[c.ref]=1;seedItems(L.itemIds);msg='Leçon validée.'}else msg='Il faut au moins 70 % pour valider la leçon. Relis la leçon, puis réessaie.'}
    if(c.kind==='int'){const L=interById(c.ref);if(pct>=70){S.done[c.ref]=1;seedItems(L.itemIds);msg='Leçon validée.'}else msg='Il faut au moins 70 % pour valider la leçon. Relis la leçon, puis réessaie.'}
    if(c.kind==='debtest'){if(pct>=70){S.done['debtest'+c.ref]=1;msg='Test du module réussi.'}else msg='Test non validé (70 % requis). Relis les leçons du module, puis réessaie.'}
    if(c.kind==='test'){if(pct>=70){S.done['test'+c.ref]=1;msg='Test du module réussi.'}else msg='Test non validé (70 % requis). Relis les leçons du module, puis réessaie.'}
    recordSession({sid:q.sid,kind:c.kind,ref:c.ref,label:c.label,pct,ok:q.ok,ko:q.ko});save()}
  const errs=q.errs;const nd=due().length;LASTERRS=errs.map(e=>e.id).filter(Boolean);
  let h=`<div class="res"><div class="q-label">${esc(c.label)} · séance terminée</div><h1 tabindex="-1" id="bilan-h" class="big">${pct} %</h1>
  <p>${plural(q.first,'réussite','réussites')} du premier coup sur ${q.mainN} · ${plural(q.ko,'erreur','erreurs')}${q.ko?' (reposées en fin de séance)':''}</p>
  ${msg?`<p class="verdict"><b>${msg}</b></p>`:''}
  ${c.kind==='lesson'&&pct>=70?`<p class="muted small">« Leçon validée » veut dire que tu as compris le contenu. Les mots, eux, reviennent en révision à J+1, J+3, J+7 puis J+21 : ils ne sont acquis qu’après plusieurs réussites.</p>`:''}
  ${errs.length?`<div class="card stack left"><h2>À retravailler (${errs.length})</h2><ul class="errs">${errs.map(e=>`<li><span class="he" lang="he" dir="rtl">${esc(H(e.he))}</span> <span>${esc(e.fr)}</span>${e.tr&&S.set.tr?` <span class="tr">${esc(e.tr)}</span>`:''}</li>`).join('')}</ul><p class="muted small">Ces mots reviennent dans ta prochaine révision.</p>${errs.some(e=>e.id&&ITEMS[e.id])?`<button class="btn" data-act="redoerrs">Refaire ces mots maintenant</button>`:''}<a class="btn ghost" href="#/vocab/mots?f=due">Voir mes mots à revoir</a></div>`:`<p class="muted">Aucune erreur dans cette séance.</p>`}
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
  else if(c.kind==='lesson'&&pct<70)h+=`<a class="btn" href="#/cours/${c.ref}">Relire la leçon</a><a class="btn ghost" href="#/">Retour à Aujourd’hui</a>`;
  else if(nd>0&&c.kind!=='review')h+=`<button class="btn" data-act="review">Réviser mes mots (${plural(Math.min(15,nd),'mot','mots')})</button><a class="btn ghost" href="#/">Retour à Aujourd’hui</a>`;
  else{const nl=nextLesson();h+=c.kind==='review'&&!nd?`<a class="btn" href="#/">Retour à Aujourd’hui</a>`:(nl&&c.kind==='lesson'?`<a class="btn" href="#/cours/${nl.id}">Leçon suivante : ${nl.n} · ${esc(nl.title)}</a><a class="btn ghost" href="#/">Retour à Aujourd’hui</a>`:`<a class="btn" href="#/">Retour à Aujourd’hui</a>`)}
  h+=`</div></div>`;
  $('#app').dataset.w='read';$('#app').innerHTML=h;curHash='#/bilan';if(location.hash!=='#/bilan')history.replaceState(null,'','#/bilan');renderNav();window.scrollTo(0,0);
  const b=$('#bilan-h');if(b)b.focus({preventScroll:true});announce('Séance terminée. '+pct+' pour cent.')}
function pauseQuiz(){if(Q){persist();Q=null}}

/* ========== OUTILS D'INTERFACE ========== */
function announce(t){const l=$('#live');if(!l)return;l.textContent='';setTimeout(()=>{l.textContent=t},30)}
function ask({title,body,actions}){return new Promise(res=>{
  const d=$('#dlg');d.innerHTML=`<form method="dialog" class="dlg-in"><h2 id="dlg-t">${esc(title)}</h2><div class="dlg-b">${body}</div><div class="dlg-a">${actions.map(a=>`<button class="btn ${a.primary?'':'ghost'} ${a.danger?'danger':''}" value="${a.v}">${esc(a.l)}</button>`).join('')}</div></form>`;
  d.setAttribute('aria-labelledby','dlg-t');d.onclose=()=>res(d.returnValue||'no');d.returnValue='';
  try{d.showModal()}catch(e){res('no')}})}
const SECS=[['goal','Objectif'],['rule','Grammaire'],['dialog','Le texte'],['words','Vocabulaire'],['verbs','Verbes à retenir'],['use','Phrases utiles'],['train','S’entraîner'],['res','Ressources']];
const DEF_SEC='goal';
const OBJ={l1:'dire qui je suis et où j’habite',l2:'désigner une chose (ceci, cela) et dire ce que je fais'};
const TEST_PDF={1:3,2:6,4:13,8:25,12:47,13:49};  /* vérifié : au moins la moitié des phrases du test figurent dans ce PDF */
const lessonById=id=>LESSONS.find(l=>l.id===id);
const nextLesson=()=>placementNext()||LESSONS.find(l=>!S.done[l.id]);
const lessonSecs=L=>SECS.filter(t=>t[0]==='goal'||t[0]==='res'||t[0]==='rule'||t[0]==='use'||(t[0]==='dialog'&&L.dialogue.length)||(t[0]==='words'&&L.words.length)||(t[0]==='verbs'&&L.verbs.length)||t[0]==='train');
const lessonStatus=id=>S.done[id]?'done':((S.prog[id]&&S.prog[id].seen&&S.prog[id].seen.length)||(S.resume&&S.resume.ctx&&S.resume.ctx.ref===id)?'doing':isSkipped(id)?'skip':'todo');
const STATUS_LBL={done:'Terminée',doing:'En cours',todo:'À faire',skip:'Passée après le test'};
const lessonInProgress=()=>LESSONS.find(l=>lessonStatus(l.id)==='doing');
const modOf=lid=>MODULES.find(m=>m.lessons&&m.lessons.includes(lid));
const modDone=m=>m.lessons.every(l=>S.done[l]);
const ICON={mic:'<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',today:'<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.5 9.8V20h4.5v-5.5h4V20h4.5V9.8"/>',course:'<path d="M12 6.5C10.3 5.2 7.9 4.6 4 4.8v13.4c3.9-.2 6.3.4 8 1.7 1.7-1.3 4.1-1.9 8-1.7V4.8c-3.9-.2-6.3.4-8 1.7z"/><path d="M12 6.5v13.4"/>',rev:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3.5V8h4.5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20.5V16h-4.5"/>',vocab:'<path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M5 16.5a3 3 0 0 1 3-3h11"/><path d="M9 8.5h6"/>',dico:'<circle cx="11" cy="11" r="6"/><path d="m20 20-4.2-4.2"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',book:'<path d="M12 6.5C10.3 5.2 7.9 4.6 4 4.8v13.4c3.9-.2 6.3.4 8 1.7 1.7-1.3 4.1-1.9 8-1.7V4.8c-3.9-.2-6.3.4-8 1.7z"/><path d="M12 6.5v13.4"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',check:'<circle cx="12" cy="12" r="8.5"/><path d="m8.3 12.2 2.5 2.5 4.9-5"/>',chart:'<path d="M5 19V11M10 19V6M15 19v-9M20 19V4"/>',cards:'<rect x="6" y="4" width="13" height="16" rx="2"/><path d="M3.5 7.5v11a2 2 0 0 0 2 2h9"/>'};
const svgI=(k,c)=>`<svg class="ic ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
function renderNav(){const t=[['today','#/','Accueil'],['course','#/cours','Apprendre'],['rev','#/reviser','Réviser'],['vocab','#/vocab','Mots'],['set','#/reglages','Réglages']];
  $('#nav').innerHTML='<span class="brand" aria-hidden="true"><span class="he" lang="he">א</span>Hébreu au quotidien</span>'+t.map(x=>`<a href="${x[1]}" class="nv-${x[0]}" ${view&&view.tab===x[0]?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[x[0]]}</svg><span>${x[2]}</span></a>`).join('');
  $('#nav').hidden=!!Q||!!(view&&(view.pdf||view.prof))}

/* ========== ROUTEUR (adresses #/… compatibles GitHub Pages et rechargement direct) ==========
 #/ · #/cours · #/cours/l5 · #/cours/l5/dialog · #/cours/l5/chat · #/vocab · #/vocab/mots · #/vocab/f/aeroport · #/reglages · #/quiz */
let curHash=null,retId=null;
function parse(h){const [path,qs]=h.replace(/^#\/?/,'').split('?');const p=path.split('/').filter(Boolean);return{p,q:new URLSearchParams(qs||'')}}
function go(h){if((location.hash||'#/')===h){route();return}location.hash=h;route()}
function route(){route0();try{decorate()}catch(e){}}
function route0(){
  const h=location.hash||'#/';curHash=h;const{p,q}=parse(h);
  DEBMODE=p[0]==='debutant'||(p[0]==='quiz'&&!!(((Q||restoreResume())||{}).ctx||{}).deb)||(p[0]==='quiz'&&(((Q||restoreResume())||{}).ctx||{}).kind==='atelier');
  if(Q&&h!=='#/quiz'){pauseQuiz();toast('Exercice mis en pause : reprends-le depuis Aujourd’hui.')}
  let v={tab:'today'},html='';
  if(p[0]==='quiz'){
    if(!Q){Q=restoreResume();if(!Q){S.resume=null;history.replaceState(null,'','#/');return route()}}
    view={tab:'today'};$('#app').dataset.w='quiz';renderNav();return renderQ()}
  if(PT&&!(p[0]==='niveaux'&&p[1]==='test'))PT=null;
  if(p[0]==='ateliers'||p[0]==='atelier'){const A=p[0]==='atelier'&&ATELIERS.find(x=>x.id===p[1]);DEBMODE=!!A;view={tab:'course',at:p[1]||'list'};$('#app').dataset.w=A?'read':'wide';renderNav();
    $('#app').innerHTML=p[0]==='atelier'?rAtelier(p[1]):rAteliers();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='niveaux'){const sub=p[1]==='test'?'test':p[1]==='debutant'&&p[2]==='apercu'?'apercu':p[1]||'';
    view={tab:'course',lv:sub||'list'};$('#app').dataset.w=sub==='test'||sub==='apercu'?'read':'wide';renderNav();
    $('#app').innerHTML=sub==='test'?rTest():sub==='apercu'?rPreview():sub?rProgram(sub):rLevels();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='inter'||p[0]==='plus'||p[0]==='avance'){const pl=p[0]==='inter'?false:p[0],L=p[1]&&interById(p[1]);view={tab:'course',inter:p[1]||'list'};$('#app').dataset.w=L?'lesson':'wide';renderNav();$('#app').innerHTML=L?rIntLesson(p[1]):rInter(pl);if(!L)mdLayout();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='debutant'){const L=p[1]&&debById(p[1]);view={tab:'course',deb:p[1]||'list'};$('#app').dataset.w=L?'lesson':'wide';renderNav();$('#app').innerHTML=L?rDeb(p[1]):rDebutant();if(!L)mdLayout();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='dico'){const vk=p[1]==='v'&&p[2]?decodeURIComponent(p[2]):null;view={tab:'vocab',sub:'dico'};$('#app').dataset.w=vk?'read':'wide';renderNav();
    $('#app').innerHTML=vk?rDicoVerb(vk):rDico();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}if(!vk)dicoMount();return}
  if(p[0]==='parler'){view={tab:'rev'};$('#app').dataset.w='read';renderNav();$('#app').innerHTML=rParler(q.get('l'));window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='scenes'||p[0]==='prof'||p[0]==='bilan'||p[0]==='erreurs'){view={tab:'today',prof:p[0]==='prof'};$('#app').dataset.w='read';renderNav();$('#app').innerHTML=p[0]==='scenes'?rScenes(q.get('l')):p[0]==='prof'?rProf(q.get('l'),q.get('s')):p[0]==='bilan'?rBilan():rErreurs();
    if(view.prof)pfDraw();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='sons'){view={tab:'set'};$('#app').dataset.w='read';renderNav();$('#app').innerHTML=rSons();window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(p[0]==='pdf'){const n=+p[1];view={tab:'course',pdf:n};$('#app').dataset.w='pdf';renderNav();$('#app').innerHTML=rPdf(n);window.scrollTo(0,0);pdfMount(n);return}
  if(p[0]==='cours'){v={tab:'course'};if(p[1]==='faux')v.faux=true;
    if(p[1]&&lessonById(p[1])){v.lesson=p[1];v.ltab=SECS.some(s=>s[0]===p[2])?p[2]:(p[2]==='chat'?null:(S.prog[p[1]]&&S.prog[p[1]].sec)||DEF_SEC);v.lexp=SECS.some(s=>s[0]===p[2]);if(p[2]==='chat'){if(C&&C.id===p[1])v.chat=p[1];else{history.replaceState(null,'','#/cours/'+p[1])}}}}
  else if(p[0]==='vocab'){v={tab:'vocab'};if(p[1]==='t'&&themeById(p[2]))v.theme=p[2];else if(p[1]==='f'&&FICHES.find(f=>f.id===p[2]))v.fiche=p[2];else if(p[1]==='pdf'){v.sub='pdf'}else if(p[1]==='mots'){v.sub='mots';if(q.get('f')){memo.filter=q.get('f');history.replaceState(null,'','#/vocab/mots')}}}
  else if(p[0]==='reglages')v={tab:'set'};
  else if(p[0]==='reviser')v={tab:'rev'};
  view=v;renderNav();$('#app').dataset.w=v.lesson&&!v.chat?'lesson':(v.fiche||v.theme||v.chat)?'read':'wide';
  if(v.tab==='today')html=rToday();
  else if(v.tab==='course')html=v.chat?rChat():v.lesson?rLesson(v.lesson,v.ltab||DEF_SEC):v.faux?rCourse():rLevels();
  else if(v.tab==='vocab')html=v.theme?rTheme(v.theme):v.fiche?rFiche(v.fiche):rVocab(v.sub);
  else if(v.tab==='rev')html=rReviser();
  else html=rSettings();
  $('#app').innerHTML=html;
  if(v.chat){chatDraw()}
  if(v.tab==='course'&&!v.lesson)mdLayout(retId);
  if(v.tab==='course'&&!v.lesson&&retId){const e=document.querySelector(`[data-lid="${retId}"]`);if(e){const d=e.closest('details');if(d)d.open=true;e.scrollIntoView({block:'center'});e.focus({preventScroll:true})}retId=null}
  else{window.scrollTo(0,0);const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}
  if(v.tab==='vocab'&&v.sub==='mots')drawWords();if(v.tab==='vocab'&&!v.sub&&!v.fiche&&!v.theme)drawThemes();
  if(v.tab==='set')refreshVoiceStatus();
  if(v.lesson&&!v.chat)lessonMount(v.lesson,v.ltab||DEF_SEC,v.lexp);
  pdfRestore()}
window.addEventListener('hashchange',()=>{if((location.hash||'#/')!==curHash)route()});
/* Cours sur iPad : modules à gauche, leçons à droite (retour à la liste compacte si l'écran est étroit) */
const MD_MQ=matchMedia('(min-width:760px)');const mdSel={};
function mdLayout(ret){
  if(!MD_MQ.matches)return;const root=document.querySelector('#app>.stack');if(!root)return;
  const mods=[...root.children].filter(e=>e.matches&&e.matches('details.mod'));if(mods.length<2)return;
  const key=location.hash.split('?')[0];
  let sel=null;if(ret){const e=root.querySelector(`[data-lid="${ret}"]`);if(e)sel=e.closest('details.mod')}
  if(!sel&&mdSel[key]!=null)sel=mods.find(m=>(m.dataset.mod||String(mods.indexOf(m)))===mdSel[key]);
  if(!sel)sel=mods.find(m=>m.classList.contains('now'))||mods[0];
  const split=document.createElement('div');split.className='md-split';
  const nav=document.createElement('div');nav.className='md-nav';nav.setAttribute('role','list');nav.setAttribute('aria-label','Modules');
  const pane=document.createElement('div');pane.className='md-pane';pane.setAttribute('aria-live','polite');
  const id=m=>m.dataset.mod||String(mods.indexOf(m));
  mods.forEach(m=>{const sm=m.querySelector('summary');
    const b=document.createElement('button');b.type='button';b.className='md-b';b.dataset.mdk=id(m);b.innerHTML=sm?sm.innerHTML:'Module';
    b.setAttribute('role','listitem');if(m===sel)b.setAttribute('aria-current','true');nav.appendChild(b);
    const sec=document.createElement('section');sec.className='md-sec';sec.dataset.mdk=id(m);sec.hidden=m!==sel;
    const t=document.createElement('h2');t.className='md-h';t.innerHTML=sm?(sm.querySelector('b')?sm.querySelector('b').innerHTML:''):'';sec.appendChild(t);
    [...m.children].filter(c=>c.tagName!=='SUMMARY').forEach(c=>sec.appendChild(c));pane.appendChild(sec);m.remove()});
  split.append(nav,pane);root.appendChild(split);
  nav.addEventListener('click',e=>{const b=e.target.closest('.md-b');if(!b)return;mdSel[key]=b.dataset.mdk;
    nav.querySelectorAll('.md-b').forEach(x=>x===b?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'));
    pane.querySelectorAll('.md-sec').forEach(s=>s.hidden=s.dataset.mdk!==b.dataset.mdk)})}
MD_MQ.addEventListener&&MD_MQ.addEventListener('change',()=>{if(document.querySelector('.md-split')||document.querySelector('#app>.stack>details.mod'))route()});

/* ========== AUJOURD'HUI ========== */
function todaySessions(){return S.hist.filter(h=>h.day===dayKey())}
const sigWord=id=>{const it=ITEMS[id];return it?it.he.split(' ')[0]:''};
function heroCard(o){
  return`<section class="hero-card ${o.cls||''}" aria-labelledby="hero-t"><div class="hero-art" aria-hidden="true"><span class="he" lang="he" dir="rtl">${esc(H(o.he||''))}</span></div>
  <div class="hero-body"><p class="eyebrow">${esc(o.eyebrow)}</p><h2 id="hero-t">${esc(o.title)}</h2>${o.text?`<p class="hero-text">${esc(o.text)}</p>`:''}${o.extra||''}${o.btn}${o.quiet||''}</div></section>`}
function reviewCard(primary){
  const d=due().length,nd=nextDue(),kn=knownIds().length;
  if(!kn)return'';
  if(d){const first=due().sort((a,b)=>S.items[a].d-S.items[b].d)[0];
    if(primary)return heroCard({eyebrow:'Révision du jour',title:'Réviser mes mots',he:sigWord(first),text:plural(d,'mot','mots')+' à revoir'+(d>15?' · séance de 15 mots maximum':'')+'.',btn:`<button class="btn" data-act="review">Réviser mes mots</button>`});
    return`<section class="card2 stack"><h2>Réviser mes mots</h2><p>${plural(d,'mot','mots')} à revoir aujourd’hui${d>15?' · séance de 15 mots maximum':''}.</p><button class="btn ghost" data-act="review">Réviser</button></section>`}
  return`<section class="card2 stack"><h2>Réviser mes mots</h2><p class="good-t">✓ Rien à réviser pour le moment.</p>${nd?`<p class="muted small">Prochaine révision : ${dayLabel(nd.day)} (${plural(nd.n,'mot','mots')}).</p>`:''}
    <button class="btn ghost" data-act="free">S’entraîner quand même</button><p class="muted small">Entraînement libre : une bonne réponse ne change pas les dates de révision, une erreur remet le mot à revoir.</p></section>`}
function lessonCard(L,label,primary,extra){
  const pl=placementOf(),pm=modOf(L.id);if(pl&&pm&&pm.n===pl.mod&&!S.done[L.id])extra='Point de départ conseillé · module '+pm.n;
  const obj=OBJ[L.id]?'Tu apprends à '+OBJ[L.id]+'.':L.sub;
  if(primary)return heroCard({eyebrow:extra||'Leçon suivante',title:'Leçon '+L.n+' · '+L.title,he:L.words[0]?L.words[0][0]:'',text:obj,btn:`<a class="btn" href="#/cours/${L.id}">${esc(label)}</a>`,extra:`<p class="meta">Grammaire, texte, vocabulaire, verbes, puis exercices.</p>`});
  return`<section class="card2 stack"><p class="eyebrow">${esc(extra||'Leçon suivante')}</p><h2>Leçon ${L.n} · ${esc(L.title)}</h2><p>${esc(obj)}</p><a class="btn ghost" href="#/cours/${L.id}">${esc(label)}</a></section>`}
function progressBlock(kn){
  const ss=todaySessions();
  return`<section class="progress" aria-labelledby="prog-t"><h2 id="prog-t" class="sr-only">Ma progression</h2><dl class="kpis kpis2"><div><dt>Série</dt><dd>${S.streak}<small>${S.streak>1?' jours':' jour'}</small></dd></div><div><dt>Mots vus</dt><dd>${kn}</dd></div></dl>
  <h3 class="sub-h2">Aujourd’hui</h3>${ss.length?`<ul class="errs">${ss.map(s=>`<li>${esc(s.label)} · ${s.pct} %</li>`).join('')}</ul>`:'<p class="muted small">Pas encore de séance terminée aujourd’hui.</p>'}
  <details class="help"><summary>Comprendre ces chiffres</summary><dl>
  <dt>Série</dt><dd>Jours de suite avec au moins une séance terminée. Elle augmente de 1 à ta première séance du jour et retombe à 1 si tu manques un jour.</dd>
  <dt>Mots vus</dt><dd>Mots rencontrés dans un exercice ou dans une leçon validée. Ce nombre ne baisse jamais.</dd>
  <dt>Objectif du jour</dt><dd>Terminer une séance jusqu’au bilan : leçon, test, révision ou fiche.</dd>
  <dt>Révision</dt><dd>Un mot réussi revient 1 jour, puis 3, 7 et 21 jours plus tard. Une erreur le remet à revoir tout de suite. Un jour manqué ne fait rien perdre.</dd>
  <dt>Palier d’un mot</dt><dd>« En cours » ou « Consolidé » (réussi plusieurs fois de suite). Il se voit dans Vocabulaire › Mes mots, séparément de l’échéance « À revoir ».</dd></dl></details></section>`}
/* carte principale compacte : repère hébreu intégré, titre, une ligne de contexte, un bouton */
function tCard(o){
  return`<section class="tcard ${o.cls||''}" aria-labelledby="tc-t"><span class="tc-he he" lang="he" dir="rtl" aria-hidden="true">${esc(H(o.he||''))}</span>
  <p class="eyebrow">${esc(o.eyebrow)}</p><h2 id="tc-t">${esc(o.title)}</h2>${o.text?`<p class="tc-text">${esc(o.text)}</p>`:''}${o.extra||''}<div class="tc-act">${o.btn}</div></section>`}
function rToday(){
  const kn=knownIds().length,n=sessionsToday(),d=due().length,nl=nextLesson(),ri=resumeInfo(),lp=lessonInProgress();
  const fresh0=!kn&&!Object.keys(S.done).length&&!S.resume&&!Object.keys(S.prog).length;
  const nd=nextDue(),hn=hardIds().length;
  let warn='',hero='',sec='';
  if(!storageOK)warn+=`<div class="card2 warn-box" role="alert"><b>Sauvegarde impossible.</b> Ce navigateur refuse d’enregistrer ta progression (navigation privée ?). Elle sera perdue à la fermeture.</div>`;
  if(storageCorrupt)warn+=`<div class="card2 warn-box" role="alert"><b>Données illisibles.</b> Ta sauvegarde précédente était corrompue ; elle a été mise de côté et l’application repart de zéro.</div>`;
  const heroCard=(t,sub,btn,he,extra)=>`<section class="hero-blue" aria-labelledby="hb-t"><div class="hb-row"><span class="hb-ic">${svgI('book')}</span><div class="grow"><h2 id="hb-t">${esc(t)}</h2><p class="hb-sub">${esc(sub)}</p></div>${he?`<span class="hb-he he" lang="he" dir="rtl" aria-hidden="true">${esc(H(he))}</span>`:''}</div>${btn}${extra||''}</section>`;
  const lvNow=levelNow(),rs=lvNow&&lvNow!=='faux'?levelResume(lvNow):null;
  if(ri){const c=ri.ctx;const r=S.resume;const wd=r&&r.qs&&r.qs.map(q=>typeof q.item==='string'?q.item:null).find(Boolean);
    hero=heroCard('Reprendre l’exercice',c.label+' · '+ri.text,`<button class="btn hb-btn" data-act="resumeq">Continuer</button>`,sigWord(wd)||'',`<button class="linkbtn hb-link" data-act="drop">Abandonner cette séance</button>`)}
  else if(fresh0&&nl){const obj=OBJ[nl.id]?'Tu apprends à '+OBJ[nl.id]+'.':nl.sub;
    hero=heroCard('Commencer ma première leçon','Leçon '+nl.n+' · '+nl.title,`<a class="btn hb-btn" href="#/cours/${nl.id}">Commencer</a>`,nl.words[0]?nl.words[0][0]:'',`<p class="hb-note">${esc(obj)}</p>`)}
  else if(rs){hero=heroCard(rs.lbl==='Reprendre'?'Reprendre ma leçon':'Continuer mon parcours',levelById(lvNow).name+' · '+rs.line,`<a class="btn hb-btn" href="${rs.href}">Continuer</a>`,'')}
  else if(lp){const s0=(S.prog[lp.id]&&S.prog[lp.id].sec)||DEF_SEC;const sl=SECS.find(s=>s[0]===s0);
    hero=heroCard('Reprendre ma leçon','Leçon '+lp.n+' · '+lp.title+(sl&&s0!==DEF_SEC?' · '+sl[1]:''),`<a class="btn hb-btn" href="#/cours/${lp.id}/${s0}">Continuer</a>`,lp.words[0]?lp.words[0][0]:'')}
  else if(nl){const obj=OBJ[nl.id]?'Tu apprends à '+OBJ[nl.id]+'.':nl.sub;
    hero=heroCard('Leçon suivante','Leçon '+nl.n+' · '+nl.title,`<a class="btn hb-btn" href="#/cours/${nl.id}">Commencer la leçon ${nl.n}</a>`,nl.words[0]?nl.words[0][0]:'',`<p class="hb-note">${esc(obj)}</p>`)}
  else hero=heroCard('Toutes les leçons disponibles sont faites','Les modules suivants arrivent.',`<a class="btn hb-btn" href="#/cours">Voir les niveaux</a>`,'');
  const rev=!kn?'':d?`<section class="rev-card" aria-labelledby="rc-t"><span class="rc-ic">${svgI('rev')}</span><div class="grow"><h2 id="rc-t">Révision du jour</h2><p>${plural(d,'mot','mots')} à revoir${d>15?' · 15 par séance':''}</p></div><button class="btn small pill-btn" data-act="review">Commencer</button></section>`
    :`<section class="rev-card calm" aria-labelledby="rc-t"><span class="rc-ic">${svgI('check')}</span><div class="grow"><h2 id="rc-t">Révision du jour</h2><p>Rien à réviser${nd?` · prochaine ${dayLabel(nd.day)} (${plural(nd.n,'mot','mots')})`:''}</p></div></section>`;
  const lv=lvNow||'faux',L=levelById(lv),st=lvStats(L),pct=st.total?Math.round(100*st.done/st.total):0;
  const progCard=fresh0?'':`<a class="prog-card" href="#/reviser" aria-label="Voir ma progression : ${esc(L.name)}, ${pct} %"><div class="pc-h"><h2>Votre progression</h2><b class="pc-pct">${pct} %</b></div>
    <div class="bar good" role="img" aria-label="${st.done} leçons terminées sur ${st.total}"><i style="width:${pct}%"></i></div>
    <dl class="pc-stats"><div><dt>leçons terminées</dt><dd>${st.done}</dd></div><div><dt>mots vus</dt><dd>${kn}</dd></div><div><dt>votre niveau</dt><dd class="pc-lv">${esc(L.name)}</dd></div></dl></a>`;
  if(kn)sec+=`<button class="linkbtn" data-act="free">Entraînement libre</button>${hn>=3?` · <button class="linkbtn" data-act="hard">Mes mots difficiles (${hn})</button>`:''}`;
  if(fresh0)sec+=`<a class="linkbtn" href="#/niveaux/test">Trouver mon niveau</a> · <label class="linkbtn filebtn">Déjà une sauvegarde ? Restaurer<input type="file" id="imp" accept="application/json,.json" hidden></label>`;
  else if(bkDue())sec+=`<a class="sline" href="#/reglages"><span>Sauvegarder ma progression</span><b>${bkGet()?'Dernière il y a plus de 2 semaines':'Jamais sauvegardée'}</b><span class="chev" aria-hidden="true">›</span></a>`;
  return`<header class="appbar home"><div class="ab-row"><p class="ab-brand">Hébreu au quotidien</p><a class="ab-set" href="#/reglages" aria-label="Réglages">${svgI('set')}</a></div></header>
  <div class="home stack">${warn}<div class="greet"><h1><span>Shalom !</span> <span class="he pf-sh" lang="he" dir="rtl" aria-hidden="true">${esc(H('שָׁלוֹם'))}</span></h1><p class="muted">${n?'<span class="pill good">✓ Objectif du jour atteint</span> Tu peux t’arrêter là, la suite est facultative.':'Continue ton apprentissage de l’hébreu à ton rythme.'}</p></div>
  ${fresh0?hero+pfHome():pfHome()+hero}${rev}${progCard}${sec?`<div class="tsec">${sec}</div>`:''}</div>`}

/* ========== COURS ========== */
const openMods=new Set();
function rCourse(){
  const nl=nextLesson();const cur=nl?modOf(nl.id):null;const lp=lessonInProgress()||nl;
  let h=`<div class="top"><a class="back" href="#/cours">‹ Niveaux</a><h1>Faux débutant</h1></div><div class="stack">`;
  {const pl=placementOf();if(pl)h+=`<p class="note-gen">Point de départ conseillé par le test : <b>module ${pl.mod}</b>. Les modules précédents restent consultables ; ils ne sont pas marqués comme terminés.</p>`}
  if(lp){const m=modOf(lp.id);h+=`<a class="card cur" href="#/cours/${lp.id}"><span class="q-label">${lessonStatus(lp.id)==='doing'?'Leçon en cours':'À faire ensuite'}</span><br><b>${m?'Module '+m.n+' · ':''}Leçon ${lp.n} · ${esc(lp.title)}</b></a>`}
  MODULES.filter(m=>m.test&&modDone(m)&&!S.done['test'+m.n]).forEach(m=>{h+=`<button class="card cur" data-act="test" data-n="${m.n}"><span class="q-label">Test prêt</span><br><b>Test du module ${m.n} · ${esc(m.t)}</b></button>`});
  MODULES.forEach(m=>{
    if(m.soon){h+=`<div class="card"><div class="row"><span class="num">${m.n}</span><div class="grow"><h2>${esc(m.t)}</h2><p class="muted small">${esc(m.soon)} · bientôt</p></div></div></div>`;return}
    const nd=m.lessons.filter(l=>S.done[l]).length;const testReady=m.test&&modDone(m)&&!S.done['test'+m.n];const isOpen=openMods.has(m.n)||(cur&&cur.n===m.n);
    h+=`<details class="card mod ${cur&&cur.n===m.n?'now':''}" data-mod="${m.n}" ${isOpen?'open':''}><summary><span class="num ${modDone(m)&&(!m.test||S.done['test'+m.n])?'done':''}">${m.n}</span><span class="grow"><b>${esc(m.t)}</b>${cur&&cur.n===m.n?' <span class="pill warn">En cours</span>':''}<br><span class="muted small">${nd} leçon${nd>1?'s':''} sur ${m.lessons.length}${m.test?' · test '+(S.done['test'+m.n]?'réussi':'à passer'):''}</span><span class="bar sm" role="img" aria-label="${nd} leçons terminées sur ${m.lessons.length}"><i style="width:${Math.round(100*nd/m.lessons.length)}%"></i></span></span></summary><div class="list">`;
    h+=m.lessons.map(id=>{const L=lessonById(id);const st=lessonStatus(id);const dueN=S.done[id]?L.itemIds.filter(i=>S.items[i]&&S.items[i].d<=Date.now()).length:0;
      return`<a class="item" href="#/cours/${id}" data-lid="${id}"><span class="num ${st==='done'?'done':''}">${L.n}</span><span class="grow"><b>${esc(L.title)}</b><br><span class="muted small">${esc(L.sub)}</span>${dueN?`<br><span class="small warn-t">${plural(dueN,'mot','mots')} à revoir</span>`:''}</span><span class="pill ${st==='done'?'good':st==='doing'?'warn':''}">${st==='done'?'✓ ':''}${STATUS_LBL[st]}</span><span class="chev" aria-hidden="true">›</span></a>`}).join('');
    if(m.test){const ok=modDone(m),first=m.lessons.find(l=>!S.done[l]);const pn=TEST_PDF[m.n];
      const desc=`Test du module · 8 phrases à écrire ou remettre en ordre, tirées des leçons ${m.lessons.map(l=>lessonById(l).n).join(', ')}.${pn?' Source : leçon '+pn+' du PDF original.':''}`;
      h+=ok?`<button class="item" data-act="test" data-n="${m.n}"><span class="num ${S.done['test'+m.n]?'done':''}">${S.done['test'+m.n]?'✓':'✎'}</span><span class="grow"><b>Test du module ${m.n}</b><br><span class="muted small">${esc(desc)}</span></span><span class="pill ${S.done['test'+m.n]?'good':'warn'}">${S.done['test'+m.n]?'✓ Réussi':'Prêt'}</span></button>`
        :`<a class="item locked" href="#/cours/${first}"><span class="num">🔒</span><span class="grow"><b>Test du module ${m.n}</b><br><span class="muted small">Se débloque quand les ${m.lessons.length} leçons du module sont terminées. Prochaine : leçon ${lessonById(first).n}.${pn?' Source : leçon '+pn+' du PDF original.':''}</span></span><span class="pill">Verrouillé</span></a>`}
    h+=`</div></details>`});
  const ks=Object.keys(PDFS).map(Number).filter(n=>n<100).sort((a,b)=>a-b);
  h+=`<details class="card mod" data-mod="pdf"><summary><span class="num">PDF</span><span class="grow"><b>Documents PDF originaux</b><br><span class="muted small">Les ${ks.length} leçons « Faux débutants », à lire telles quelles</span></span></summary><div class="list">`+ks.map(n=>{const L=LESSONS.find(x=>x.n===n);const tm=Object.keys(TEST_PDF).find(k=>TEST_PDF[k]===n);
    const tag=L?`<a class="small" href="#/cours/${L.id}">Leçon interactive ›</a>`:tm?`<a class="small" href="#/cours/faux">Test du module ${tm} dans l’app</a>`:'<span class="small muted">PDF seul</span>';
    return`<div class="item"><span class="num">${n}</span><span class="grow"><b>${esc(PDF_TITLES[n]||('Leçon '+n))}</b><br>${tag}</span><a class="pill" href="#/pdf/${n}" data-pid="pdf${n}">Lire le PDF</a></div>`}).join('')+`</div></details></div>`;
  return h}

function rLesson(id,tab){
  const L=lessonById(id);const secs=lessonSecs(L);if(!secs.some(t=>t[0]===tab))tab=secs[0][0];
  const pr=S.prog[id]=S.prog[id]||{sec:tab,seen:[],t:0};pr.sec=tab;if(!pr.seen.includes(tab))pr.seen.push(tab);pr.t=Date.now();save();
  const m=modOf(id);const obj=OBJ[id]?'Objectif : '+OBJ[id]+'.':'Au programme : '+L.sub;
  const lis=secs.map(t=>`<li><a href="#/cours/${id}/${t[0]}" data-jump="${t[0]}" ${t[0]===tab?'aria-current="location"':''}>${t[1]}</a></li>`).join('');
  const curLbl=(secs.find(t=>t[0]===tab)||secs[0])[1];
  const toc=`<nav class="ltoc" aria-label="Sommaire de la leçon"><ol>${lis}</ol></nav>
  <div class="ltoc-mw"><details class="ltoc-m" id="ltocm"><summary><span class="ltm-l">Dans cette leçon</span><span class="ltm-c" id="ltmc">${curLbl}</span></summary><ol>${lis}</ol></details><a class="ltm-train" href="#/cours/${id}/train" data-jump="train">S’entraîner</a></div>`;
  const sec=(k,title,body,extra)=>`<section class="lsec" id="sec-${k}" data-sec="${k}" aria-labelledby="h-${k}"><div class="sec-t"><h2 id="h-${k}">${title}</h2>${extra||''}</div>${body}</section>`;
  let h=`<div class="top"><a class="back" href="#/cours/faux" data-ret="${id}">‹ Cours</a><h1>Leçon ${L.n} · ${esc(L.title)}</h1></div>
  <div class="lesson-grid"><div class="ltoc-wrap">${toc}</div><div class="lbody">`;
  secs.forEach(t=>{const k=t[0];
    if(k==='goal'){const p1=(String(L.rule).match(/<p>([\s\S]*?)<\/p>/)||[])[1]||'';const short=p1.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
      h+=sec(k,'Objectif',`<div class="card read goal"><p class="lesson-obj">${m?'<span class="muted small">Module '+m.n+' · '+esc(m.t)+'</span><br>':''}<b>${esc(obj)}</b></p>${short?`<p>${esc(short)}</p>`:''}<p class="muted small">Au programme : ${esc(L.sub)}</p></div>`)}
    if(k==='rule')h+=sec(k,'Grammaire',`<div class="prose card read">${H(L.rule).replace(/<p><b>À retenir/g,'<p class="retenir"><b>À retenir')}</div>`);
    if(k==='dialog'){const all=L.dialogue.map(d=>d[1]).join(' ');
      h+=sec(k,'Le texte',`<div class="card read dlg">${L.dialogue.map(d=>`<div class="d-line"><div class="sp">${d[0]?esc(H(d[0])):''}</div><div class="grow">${heHtml(d[1])}${S.set.tr?`<div class="tr">${esc(d[2])}</div>`:''}<div class="fr" ${S.set.fr?'':'hidden'}>${esc(d[3])}</div></div>${spk(d[1])}</div>`).join('')}</div>`,
        `<div class="sec-act"><button class="btn ghost small" data-act="trad" aria-pressed="${!!S.set.fr}">${S.set.fr?'Masquer la traduction':'Voir la traduction'}</button><button class="btn ghost small" data-say="${esc(all)}" aria-label="Écouter tout le dialogue">🔊 Tout écouter</button></div>`)}
    if(k==='words')h+=sec(k,'Vocabulaire',`<div class="card read vgrid">${L.words.map(w=>`<div class="wrow">${heHtml(w[0])}<div class="grow"><b>${esc(w[2])}</b><br>${trHtml(w[1])}</div>${spk(w[0])}</div>`).join('')}</div>`);
    if(k==='verbs')h+=sec(k,'Verbes à retenir',L.verbs.map(v=>`<div class="card read verb"><div class="sec-t"><h3>${heHtml(v.inf)}</h3><span class="muted">${esc(v.fr)} ${trHtml('· '+v.itr)}</span></div>
      ${vGrid(v.f,'Présent de '+v.fr)}${dicoLink(v)}</div>`).join(''));
    if(k==='use')h+=sec(k,'Phrases utiles',`<p class="muted small">Des phrases que tu diras vraiment, construites avec la grammaire de la leçon.</p><div class="card read">`+L.phrases.map(p=>`<div class="d-line"><div class="grow">${heHtml(p[0])}${S.set.tr?`<div class="tr">${esc(p[1])}</div>`:''}<div class="fr">${esc(p[2])}</div></div>${spk(p[0])}</div>`).join('')+`</div>`);
    if(k==='train')h+=sec(k,'S’entraîner',`<div class="stack"><button class="btn" data-act="practice" data-id="${id}">S’entraîner · leçon ${L.n}</button><p class="muted small">Un quiz court réutilise les mots, les phrases et les verbes de cette leçon.</p></div>`);
    if(k==='res')h+=sec(k,'Ressources',`<div class="card stack res-card">
      ${pdfUrl(L.n)?`<a class="btn ghost" href="#/pdf/${L.n}" data-pid="lesson-pdf">📄 Lire le PDF original de la leçon</a><p class="muted small">Le PDF s’ouvre dans l’application ; « Fermer » te ramène ici, au même endroit.</p>`:'<p class="muted small">Pas de PDF pour cette leçon.</p>'}</div>`)});
  h+=vidCard(id,L.title);
  return h+`</div></div>`}
/* après affichage : arrivée à la bonne section, suivi de la lecture */
let lessonObs=null;
function lessonMount(id,tab,explicit){
  if(lessonObs){lessonObs.disconnect();lessonObs=null}
  const pr=S.prog[id];const sec=document.getElementById('sec-'+tab);
  if(sec&&(explicit||tab!==DEF_SEC)){window.scrollTo(0,0);sec.scrollIntoView({block:'start'});const hh=sec.querySelector('h2');if(hh){hh.tabIndex=-1;hh.focus({preventScroll:true})}}
  const secs=[...document.querySelectorAll('.lsec')];let tm=null;
  lessonObs=new IntersectionObserver(es=>{let top=null;es.forEach(en=>{if(en.isIntersecting&&(!top||en.boundingClientRect.top<top.boundingClientRect.top))top=en});
    if(!top)return;const k=top.target.dataset.sec;document.querySelectorAll('.ltoc a,.ltoc-m a').forEach(a=>{if(a.dataset.jump===k){a.setAttribute('aria-current','location');const c=document.getElementById('ltmc');if(c&&a.closest('.ltoc-m'))c.textContent=a.textContent}else a.removeAttribute('aria-current')});
    clearTimeout(tm);tm=setTimeout(()=>{if(!pr)return;pr.sec=k;if(!pr.seen.includes(k))pr.seen.push(k);pr.t=Date.now();save()},400)},{rootMargin:'-10% 0px -70% 0px'});
  secs.forEach(s=>lessonObs.observe(s))}

/* ========== VOCABULAIRE ========== */
const memo={q:'',filter:'all',more:60};
const nrm=s=>strip(String(s)).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[ךםןףץ]/g,c=>({'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'}[c])).replace(/[’'.,!?;:"“”״\-–—()…·/]/g,' ').replace(/\s+/g,' ').trim();
let SEARCH_IDX=null;
const searchIdx=()=>SEARCH_IDX||(SEARCH_IDX=Object.keys(ITEMS).map(id=>{const it=ITEMS[id];return{id,k:nrm(it.fr)+' | '+nrm(it.he)+' | '+nrm(it.tr||'')}}));
const matchQ=(k,q)=>{const t=nrm(q).split(' ').filter(Boolean);return t.every(x=>k.includes(x))};
function srcLabel(it){if(typeof INTER!=='undefined'){const I=interAll().find(l=>l.id===it.src);if(I)return interLvName(I)+' · leçon '+I.n}if(typeof DEB!=='undefined'){const D=DEB.find(l=>l.id===it.src);if(D)return'Débutant · leçon '+D.n}const L=LESSONS.find(l=>l.id===it.src);if(L)return'Leçon '+L.n;const F=FICHES.find(f=>f.id===it.src);return F?F.title:''}
function itemRow(id){const it=ITEMS[id];const st=itemState(id);
  return`<div class="wrow mw"><div class="grow"><b>${esc(it.fr)}</b><br>${trHtml(it.tr)}<div class="mw-meta">${itemPills(id)}<span class="muted small">${esc(srcLabel(it))}</span></div></div>${heHtml(it.he)}${spk(it.he)}</div>`}
function vocabTabs(sub){return`<div class="tabs seg4" role="tablist" aria-label="Vocabulaire"><a class="tab" role="tab" href="#/vocab" aria-selected="${!sub}">Vie quotidienne</a><a class="tab" role="tab" href="#/vocab/mots" aria-selected="${sub==='mots'}">Mes mots</a><a class="tab" role="tab" href="#/dico" aria-selected="${sub==='dico'}">Dictionnaire</a><a class="tab" role="tab" href="#/vocab/pdf" aria-selected="${sub==='pdf'}">PDF</a></div>`}
const searchBox=(ph,scope)=>`<div class="search"><label class="sr-only" for="q">Rechercher</label><input id="q" type="search" inputmode="search" autocomplete="off" placeholder="${ph}" aria-describedby="qscope" value="${esc(memo.q)}"></div><p class="qscope muted small" id="qscope">${scope}</p>`;
function rVocab(sub){
  let h=`<div class="top"><h1>Mots</h1></div>${vocabTabs(sub)}`;
  if(sub==='mots'){
    const ids=knownIds();const c={due:ids.filter(isDueItem).length,learning:ids.filter(i=>palier(i)==='learning').length,acquired:ids.filter(i=>palier(i)==='acquired').length};
    h+=`<div class="stack">${c.due?`<section class="due-ban" aria-label="À revoir"><div class="grow"><b>${plural(c.due,'mot','mots')} à revoir aujourd’hui</b><br><span class="muted small">${ids.length} mots vus · ${c.learning} en cours · ${c.acquired} consolidés</span></div><button class="btn" data-act="review">Réviser</button></section>`
      :`<p class="muted">${ids.length?`${plural(ids.length,'mot vu','mots vus')} · rien à revoir aujourd’hui ✓ · ${c.learning} en cours · ${c.acquired} consolidés`:'Tu n’as pas encore vu de mots. Ils apparaîtront ici dès ta première leçon.'}</p>`}
    ${searchBox('Chercher en français ou en hébreu','')}
    <div class="chips" role="group" aria-label="Filtrer par état">${[['all','Tous'],['due','À revoir'],['learning','En cours'],['acquired','Consolidés']].map(f=>`<button class="fchip" data-filter="${f[0]}" aria-pressed="${memo.filter===f[0]}">${f[1]}</button>`).join('')}</div>
    <div id="wlist" class="card" aria-live="polite"></div>
    <details class="help"><summary>Comprendre les statuts</summary><dl><dt>En cours / Consolidé</dt><dd>Le palier du mot : « Consolidé » après plusieurs réussites de suite à intervalles croissants.</dd><dt>À revoir aujourd’hui</dt><dd>L’échéance : le mot est prêt pour sa révision. Un mot consolidé peut donc être aussi « À revoir » ; il garde alors son palier.</dd></dl></details></div>`;return h}
  if(sub==='pdf')return h+rPdfLib();
  h+=`<div class="stack">${searchBox('Chercher un mot ou une expression','Recherche dans <b>tous les mots</b> de l’application.')}<div id="tlist" class="stack"></div></div>`;return h}
function noResult(){return`<div class="empty"><p><b>Aucun résultat pour « ${esc(memo.q)} ».</b></p><p class="muted small">Essaie avec moins de lettres, sans voyelles hébraïques, ou en français.</p><button class="btn ghost small" data-act="clearq">Effacer la recherche</button></div>`}
const FLT_LBL={all:'',due:' · filtre « À revoir »',learning:' · filtre « En cours »',acquired:' · filtre « Consolidés »'};
function drawWords(){const box=$('#wlist');if(!box)return;
  const sc=$('#qscope');if(sc)sc.innerHTML='Recherche <b>dans mes '+knownIds().length+' mots vus</b> seulement'+FLT_LBL[memo.filter]+'.';
  let ids=knownIds();if(memo.filter!=='all')ids=ids.filter(i=>memo.filter==='due'?isDueItem(i):palier(i)===memo.filter);
  if(memo.q.trim()){const idx=searchIdx();const set=new Set(idx.filter(x=>matchQ(x.k,memo.q)).map(x=>x.id));ids=ids.filter(i=>set.has(i))}
  ids.sort((a,b)=>(isDueItem(b)-isDueItem(a))||(S.items[a].d-S.items[b].d));
  if(!ids.length){box.innerHTML=memo.q.trim()?noResult():`<p class="muted">${memo.filter==='due'?'Aucun mot à revoir pour le moment. ✓':'Aucun mot dans cette catégorie.'}</p>`;return}
  const shown=ids.slice(0,memo.more);
  box.innerHTML=shown.map(itemRow).join('')+(ids.length>shown.length?`<button class="btn ghost" data-act="more">Afficher plus (${ids.length-shown.length} restants)</button>`:'')+(memo.filter==='due'&&ids.length?`<button class="btn" style="margin-top:10px" data-act="review">Réviser mes mots</button>`:'')}
function drawThemes(){const box=$('#tlist');if(!box)return;
  if(memo.q.trim()){const D=themesBuild().dups;const idx=searchIdx();const ids=idx.filter(x=>!D.has(x.id)&&matchQ(x.k,memo.q)).map(x=>x.id);
    box.innerHTML=ids.length?`<p class="muted small">${plural(ids.length,'résultat','résultats')}${ids.length>60?' · les 60 premiers':''}</p><div class="card">${ids.slice(0,60).map(itemRow).join('')}</div>`:noResult();return}
  box.innerHTML=themesHome()}

/* Documents complémentaires des fiches : liste branchée sur FICHE_PDFS (themes.js). Entrée : {n:clé dans PDFS, title, theme, fiche} */
function rPdfLib(){
  const L=(typeof FICHE_PDFS!=='undefined'?FICHE_PDFS:[]).filter(d=>PDFS[d.n]);
  const nOrig=Object.keys(PDFS).filter(n=>n<100).length;
  const list=L.length?`<div class="card stack"><h2>Documents complémentaires</h2><div class="list">${L.map(d=>{const T=themeById(d.theme),F=FICHES.find(f=>f.id===d.fiche);
    return`<div class="item"><span class="num">PDF</span><span class="grow"><b>${esc(d.title)}</b><br><span class="muted small">${T?esc(T.t):''}${F?' · fiche « '+esc(F.title)+' »':''}</span></span><a class="pill" href="#/pdf/${d.n}" data-pid="pdfd${d.n}">Lire le PDF</a></div>`}).join('')}</div></div>`
   :`<div class="card stack"><h2>Documents complémentaires</h2><p><b>Aucun document complémentaire n’est disponible.</b></p><p class="muted small">Le dossier de l’application ne contient que les PDF des leçons (${nOrig} Faux débutant, 50 Intermédiaire, 50 Intermédiaire plus, 20 Avancé). Aucun fichier n’est rattaché à une fiche : les PDF manquants sont ceux que tu voudrais associer aux fiches (titre, thème, fiche). Dès qu’ils sont ajoutés, ils s’affichent ici avec « Lire le PDF ».</p></div>`;
  return`<div class="stack">${list}
  <div class="card stack"><h2>PDF originaux du cours</h2><p class="muted">Les PDF des leçons restent dans Cours, liés à la leçon correspondante.</p>
  <a class="btn ghost" href="#/cours/faux">Ouvrir Cours · Faux débutant</a></div></div>`}
function rFiche(id){
  const F=FICHES.find(x=>x.id===id);
  let h=`<div class="top"><a class="back" href="#/vocab">‹ Vocabulaire</a><h1>${esc(F.title)}</h1></div>
  <div class="stack">${F.gen?`<details class="note-gen"><summary>À propos de cette fiche</summary><p>Fiche tirée du lexique « français / hébreu ». L’hébreu avec voyelles a été reconstitué à partir du français et de la transcription, puis recoupé avec le PDF. Les mots marqués « à vérifier » sont moins sûrs.</p></details>`:''}<div class="card stack"><h2>Réviser cette fiche</h2>
  <div class="opts two"><button class="btn" data-fmode="qcm" data-id="${id}">QCM</button><button class="btn" data-fmode="cards" data-id="${id}">Cartes</button><button class="btn" data-fmode="listen" data-id="${id}">Écoute</button><button class="btn" data-fmode="pairs" data-id="${id}">Paires</button></div></div>`;
  F.sections.forEach(s=>{h+=`<div class="card"><div class="sec-t" style="padding-top:0"><h3>${esc(s.t)}</h3>${s.tr&&S.set.tr?`<span class="tr">${esc(s.tr)}</span>`:''}</div>`+s.items.map(i=>`<div class="wrow"><div class="grow"><b>${esc(i.fr)}</b>${i.q===2?' <span class="pill doubt" title="Hébreu moins sûr">à vérifier</span>':''}<br>${trHtml(i.tr)}</div>${heHtml(i.he)}${spk(i.he)}</div>`).join('')+`</div>`});
  return h+`</div>`}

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
const SONS_L=[['בַּ','b','« ba »'],['בַ','v','« va »'],['כָּ','k','« ka »'],['כָ','kh','« kha » (comme ח)'],['ךְ','kh','final : « kh »'],['פָּ','p','« pa »'],['פָ','f','« fa »  (voix : à vérifier)'],['שָׁ','ch','« cha »'],['שָׂ','s','« sa »'],['סָ','s','« sa »'],['וָ','v','« va »'],['בְּ','b','préfixe « be- » (dans)'],['בְ','v','« ve- »'],['כְּ','k','préfixe « ke- » (comme)'],['לְ','l','« le- » (à)'],['וְ','v','« ve- » (et)']];
const SONS_W=[['שִׁיר','chir','chanson'],['שִׂים','sim','mettre'],['שָׂם','sam','il a mis'],['שָׁם','cham','là-bas'],['סֵפֶר','séfer','livre'],['סִפֵּר','siper','il a raconté'],['פָּרִיז','paris','Paris'],['פְּרִי','pri','fruit'],['הַפְסָקָה','hafsaka','pause'],['כְּבָר','kvar','déjà'],['כַּלָּה','kala','mariée'],['כָּלָה','kala','elle a fini'],['בַּיִת','bayit','maison'],['אָבִיב','aviv','printemps'],['לָבוֹא','lavo','venir'],['לִכְתּוֹב','likhtov','écrire'],['חֲבֵרִים','haverim','amis'],['תַּפּוּחַ','tapouah','pomme']];
const SONS_CMP=[['תַּפּוּחַ','pomme','tapouah'],['מַפָּה','carte, nappe','mapa'],['כִּפָּה','kippa','kipa'],['חֻפָּה','dais nuptial','houpa'],['סַבָּא','grand-père','saba'],['שַׁבָּת','shabbat','shabat'],['סֵפֶר','livre','séfer'],['מִשְׁפָּחָה','famille','mishpaha']];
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
  <p class="muted small">Hébreu au quotidien · cours « À cours d’hébreu – Faux débutants ».</p></div>`}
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
  let txt;try{txt=await file.text()}catch(e){toast('Fichier illisible. Ta progression n’a pas changé.');return}
  let o;try{o=JSON.parse(txt)}catch(e){toast('Ce fichier n’est pas un JSON valide. Ta progression n’a pas changé.');return}
  const err=validateImport(o);if(err){toast(err+' Ta progression n’a pas changé.');return}
  const d=o.data&&o.app==='hebreu-quotidien'?o.data:o;const n=normalise(d);
  const nw={mots:Object.keys(n.items).length,lecons:LESSONS.filter(l=>n.done[l.id]).length};const cur=counts();
  const empty=!cur.mots&&!cur.lecons&&!Object.keys(S.days||{}).length;
  const r=empty?'rep':await ask({title:'Restaurer la sauvegarde ?',body:`<p>La sauvegarde contient <b>${plural(nw.mots,'mot','mots')}</b> et <b>${plural(nw.lecons,'leçon terminée','leçons terminées')}</b>, série de ${n.streak}.</p><p>Cet appareil a déjà ${plural(cur.mots,'mot','mots')} et ${plural(cur.lecons,'leçon terminée','leçons terminées')}.</p><p><b>Fusionner</b> garde le meilleur des deux. <b>Remplacer</b> efface la progression de cet appareil.</p>`,actions:[{v:'merge',l:'Fusionner (recommandé)',primary:1},{v:'rep',l:'Remplacer'},{v:'no',l:'Annuler'}]});
  if(r!=='merge'&&r!=='rep')return;
  try{localStorage.setItem(KEY+'-avant-restauration',JSON.stringify({t:new Date().toISOString(),data:S}))}catch(e){}
  const keepSet=S.set;S=r==='merge'?mergeProg(S,d):n;if(r==='merge')S.set=keepSet;
  S.resume=null;save();applySettings();toast((r==='merge'?'Progressions fusionnées.':'Progression restaurée.')+' L’état précédent est gardé : Réglages › « Annuler la dernière restauration ».');go('#/')}
function undoImport(){let o;try{o=JSON.parse(localStorage.getItem(KEY+'-avant-restauration')||'null')}catch(e){o=null}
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
  n.fav.forEach(f=>{if(!o.fav.includes(f))o.fav.push(f)});
  return o}
async function doReset(){
  const c=counts();
  const r=await ask({title:'Effacer ta progression ?',body:`<p>Seront supprimés, définitivement :</p><ul><li>${plural(c.mots,'mot vu','mots vus')} et leurs dates de révision</li><li>${plural(c.lecons,'leçon terminée','leçons terminées')} et ${plural(c.tests,'test réussi','tests réussis')}</li><li>ta série de ${plural(S.streak,'jour','jours')} et ton historique</li>${S.resume?'<li>la séance en pause</li>':''}</ul><p>Tes réglages d’affichage et d’audio sont conservés. <b>Pense à exporter une sauvegarde avant.</b></p>`,
    actions:[{v:'ok',l:'Effacer ma progression',danger:1,primary:1},{v:'no',l:'Annuler'}]});
  if(r!=='ok')return;const set=S.set;S=fresh();S.set=set;save();toast('Progression effacée.');go('#/')}
const applySettings=()=>{const r=document.documentElement;r.dataset.size=S.set.size||'m';r.dataset.hefont=S.set.hefont==='serif'?'serif':'sans';const t=S.set.theme;if(t==='light'||t==='dark')r.dataset.theme=t;else r.removeAttribute('data-theme')};
/* ========== CONVERSATION AVEC CLAUDE ========== */
function lessonBrief(L){
  const plain=L.rule.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  const w=L.words.slice(0,30).map(x=>x[0]+' = '+x[2]).join(' ; ');
  const v=L.verbs.map(x=>x.inf+' ('+x.fr+')').join(' ; ');
  const p=L.phrases.map(x=>x[0]+' = '+x[2]).join(' ; ');
  return 'Leçon '+L.n+' « '+L.title+' ». Règle : '+plain+'\nMots : '+w+'\nVerbes : '+v+'\nPhrases utiles : '+p}
const chatRules=L=>`Tu es un tuteur d’hébreu bienveillant pour Benjamin, francophone, niveau « faux débutant ». Il vient d’étudier la leçon suivante :
${lessonBrief(L)}

Mène une courte conversation d’environ 6 échanges pour vérifier que la leçon est bien assimilée. Consignes :
- Pose UNE seule question à la fois, en hébreu simple avec nikoud, suivie de sa traduction française entre parenthèses. Situations de la vie quotidienne, utiles pour se débrouiller.
- Il peut répondre en hébreu (avec ou sans nikoud, éventuellement en translittération) ou en français. Ne sois pas pointilleux sur le nikoud.
- Après chaque réponse : dis si c’est juste, corrige gentiment en une ou deux lignes (forme correcte avec nikoud + rappel de la règle de la leçon), puis enchaîne avec la question suivante.
- Reste sur le vocabulaire et les règles de la leçon (ou des précédentes). Réponses courtes (6 lignes maximum), texte brut, sans markdown ni tableau.
- Après 6 questions environ, conclus par un bilan : ce qui est acquis, au plus 2 points à revoir, une note sur 10. Commence ce dernier message par [BILAN].
Commence maintenant : une salutation courte en français, puis la première question.`;
function startChat(id){
  if(!SAMPLE){toast('La conversation fonctionne uniquement dans Claude (page ouverte via claude.ai).');return}
  const L=LESSONS.find(x=>x.id===id);
  C={id,L,turns:[{role:'user',content:chatRules(L)}],shown:[],busy:false,done:false,ctl:null};
  go('#/cours/'+id+'/chat');chatCall()}
function rChat(){
  return `<div class="top"><button class="back" data-act="chatback">‹ Leçon</button><h1>Conversation avec Claude</h1></div><p class="muted">Leçon ${C.L.n} · ${esc(C.L.title)}</p>
  <div class="msgs" id="msgs" aria-live="polite"></div>
  <div id="cbar"><div class="cin"><input class="hin" id="cin" dir="auto" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse"><button class="btn" data-act="csend" id="csend">Envoyer</button></div>
  <div class="row" style="margin-top:8px"><button type="button" class="kbt" data-act="kbtoggle">⌨ Clavier hébreu</button></div>${kbHtml()}</div>`}
function chatDraw(){
  const m=$('#msgs');if(!m||!C)return;
  m.innerHTML=C.shown.map(x=>`<div class="bub ${x.r==='a'?'a':'u'}">${esc(x.c).split('\n').map(l=>`<span class="ln" dir="auto">${l||'&nbsp;'}</span>`).join('')}</div>`).join('');
  window.scrollTo(0,document.body.scrollHeight)}
async function chatCall(){
  if(!C||C.busy)return;C.busy=true;C.ctl=new AbortController();
  const me=C;C.shown.push({r:'a',c:'…'});chatDraw();const bar=$('#csend');if(bar)bar.disabled=true;
  try{
    const r=await SAMPLE(C.turns,{cache:false,signal:C.ctl.signal,modelTier:'default',onText:({text})=>{if(C!==me)return;me.shown[me.shown.length-1].c=text.replace('[BILAN]','').trim();chatDraw()}});
    if(C!==me)return;
    const txt=r.text;me.turns.push({role:'assistant',content:txt});
    me.shown[me.shown.length-1].c=txt.replace('[BILAN]','').trim();
    if(txt.includes('[BILAN]')){me.done=true;S.done['chat'+me.id]=1;save();const cb=$('#cbar');if(cb)cb.innerHTML='<button class="btn" data-act="chatback">Terminer</button>'}
  }catch(e){
    if(C!==me)return;
    const code=e&&e.code;me.shown.pop();
    if(e&&e.text){me.shown.push({r:'a',c:e.text+' …(interrompu)'})}
    const msg=code==='not_granted'||code==='sampling_disabled'?'Claude n’est pas autorisé pour cette page.':code==='rate_limited'?'Trop de messages, réessaie dans un moment.':code==='cancelled'?'':'Problème de connexion avec Claude. Réessaie.';
    if(msg)toast(msg);
  }finally{if(C===me){me.busy=false;chatDraw();const b2=$('#csend');if(b2)b2.disabled=false}}}
function chatSend(){
  if(!C||C.busy||C.done)return;const i=$('#cin');const v=i.value.trim();if(!v)return;
  i.value='';C.turns.push({role:'user',content:v});C.shown.push({r:'u',c:v});chatDraw();chatCall()}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='cin')chatSend()});


/* ========== SÉANCES ========== */
const lessonQs=id=>{const L=lessonById(id);
  const mine=buildSession(L.itemIds,14);
  const fills=L.fills.map(f=>mkFill(f,id));
  const old=shuffle(due().filter(i=>ITEMS[i].src!==id)).slice(0,5).map(i=>Object.assign(mkQ(ITEMS[i]),{rev:true}));
  return mixType(shuffle(mine.concat(fills))).concat(old)};
/* Mots difficiles : ratés au moins deux fois (compteur k, enregistré à chaque erreur) et pas encore consolidés */
const hardIds=()=>knownIds().filter(id=>(S.items[id].k||0)>=2&&S.items[id].b<3).sort((a,b)=>(S.items[b].k||0)-(S.items[a].k||0));
let LASTERRS=[];
function startHard(){const ids=hardIds().slice(0,15);if(!ids.length){toast('Aucun mot difficile pour le moment.');return}startQuiz(buildSession(ids,15),{kind:'hard',ref:'',label:'Mes mots difficiles'})}
function startRedoErrs(){const ids=LASTERRS.filter(id=>ITEMS[id]);if(!ids.length)return;startQuiz(buildSession(ids,ids.length),{kind:'redo',ref:'',label:'Mes erreurs de la séance'})}
function startReview(free){
  let ids;
  if(!free){ids=due().sort((a,b)=>((S.items[b].k||0)-(S.items[a].k||0))||(S.items[a].d-S.items[b].d)).slice(0,15);if(!ids.length){toast('Aucun mot à revoir pour le moment.');return}}
  else{ids=shuffle(knownIds()).slice(0,15);if(!ids.length)return}
  startQuiz(buildSession(ids,15),{kind:free?'free':'review',ref:'',label:free?'Entraînement libre':'Révision'})}
function fMode(m,id){
  const F=FICHES.find(x=>x.id===id);const ids=F.itemIds;const nm={qcm:'QCM',listen:'Écoute',pairs:'Paires',cards:'Cartes'}[m];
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

/* ========== ÉVÉNEMENTS ========== */
function toTop(){const b=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
  document.querySelectorAll('#app *').forEach(el=>{if(el.scrollTop>0&&/(auto|scroll)/.test(getComputedStyle(el).overflowY))el.scrollTo({top:0,behavior:b})});
  window.scrollTo({top:0,behavior:b});const t=$('#app h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}
document.addEventListener('click',async e=>{
  const nv=e.target.closest('#nav a[aria-current="page"]');if(nv){e.preventDefault();toTop();return}
  const aj=e.target.closest('a[data-jump]');if(aj){e.preventDefault();const dm0=aj.closest('details')||document.getElementById('ltocm');if(dm0)dm0.open=false;const t=document.getElementById('sec-'+aj.dataset.jump);if(t){t.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});const hh=t.querySelector('h2');if(hh){hh.tabIndex=-1;hh.focus({preventScroll:true})}const nh=aj.getAttribute('href');history.replaceState(null,'',nh);curHash=nh}return}
  const a0=e.target.closest('a[data-ret]');if(a0)retId=a0.dataset.ret;
  const b=e.target.closest('button,input[type=checkbox]');if(!b)return;
  if(b.dataset.say){say(b.dataset.say,b);return}
  if(b.dataset.k!==undefined){kbIns(b.dataset.k);return}
  if(b.dataset.kdel){kbDel();return}
  if(b.dataset.filter){memo.filter=b.dataset.filter;memo.more=60;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));drawWords();return}
  if(b.dataset.fmode){fMode(b.dataset.fmode,b.dataset.id);return}
  if(b.dataset.tmode){tMode(b.dataset.tmode,b.dataset.id);return}
  if(b.dataset.opt!==undefined&&Q){const q=Q.qs[Q.i];if(Q.locked)return;const idx=+b.dataset.opt;answer(q.opts[idx].ok,q,{chosen:idx});return}
  if(b.dataset.tok!==undefined&&Q){const q=Q.qs[Q.i];if(Q.locked)return;const i=+b.dataset.tok;Q.sel.push(i);b.hidden=true;
    const c=document.createElement('button');c.className='chip';c.lang='he';c.textContent=H(q.toks[i]);c.dataset.back=i;c.setAttribute('aria-label','Retirer '+H(q.toks[i]));$('#ans').appendChild(c);$('#check').disabled=false;return}
  if(b.dataset.back!==undefined&&Q&&!Q.locked){const i=+b.dataset.back;Q.sel=Q.sel.filter(x=>x!==i);b.remove();document.querySelector(`[data-tok="${i}"]`).hidden=false;$('#check').disabled=!Q.sel.length;return}
  if(b.dataset.m&&Q){mClick(b);return}
  const a=b.dataset.act;if(!a)return;
  if(lvAct(a,b)||debAct(a,b)||intAct(a,b)||offAct(a))return;
  switch(a){
    case'trad':S.set.fr=!S.set.fr;save();document.querySelectorAll('.dlg .fr').forEach(x=>x.hidden=!S.set.fr);b.textContent=S.set.fr?'Masquer la traduction':'Voir la traduction';b.setAttribute('aria-pressed',String(!!S.set.fr));break;
    case'pdfclose':pdfClose();break;case'pdfz':pdfZoom(+b.dataset.d);break;case'pdfp':pdfPage(+b.dataset.d);break;
    case'clear':if(Q&&!Q.locked){Q.sel=[];$('#ans').innerHTML='';document.querySelectorAll('#bank .chip').forEach(x=>x.hidden=false);$('#check').disabled=true}break;
    case'tsurprise':tMode(['qcm','pairs','qcm'][Math.floor(Math.random()*3)],'all');break;
    case'check':orderCheck();break;
    case'tcheck':typeCheck();break;
    case'kbtoggle':kbToggle();break;
    case'chat':startChat(b.dataset.id);break;
    case'chatback':{if(C&&C.ctl)C.ctl.abort();const id=C&&C.id;C=null;go(id?'#/cours/'+id:'#/cours');break}
    case'csend':chatSend();break;
    case'next':nextQ();break;
    case'noaudio':{if(!Q||Q.locked)break;Q.noAudio=true;Q.qs.forEach((q,i)=>{if(i>=Q.i&&q.t==='listen')q.t='he2fr'});Q.redo.forEach(q=>{if(q.t==='listen')q.t='he2fr'});persist();renderQ();toast('Les exercices d’écoute sont remplacés pour ce test');break}
    case'quit':{
      const r=await ask({title:'Quitter l’exercice ?',body:`<p><b>${esc(ctxLine())}</b> · ${esc(qPos(Q))}.</p><p><b>Mettre en pause :</b> tu reprends exactement ici depuis « Aujourd’hui ».</p><p><b>Abandonner :</b> la séance est supprimée${Q.ctx.kind==='lesson'?' et la leçon n’est pas validée':''}.</p><p class="muted small">Dans les deux cas, les réponses déjà données restent comptées pour la révision.</p>`,
        actions:[{v:'stay',l:'Rester',primary:1},{v:'pause',l:'Mettre en pause'},{v:'drop',l:'Abandonner la séance',danger:1}]});
      if(r==='pause'){const c=Q.ctx;pauseQuiz();go(c.kind==='atelier'?'#/atelier/'+c.ref:c.kind==='lesson'?'#/cours/'+c.ref:c.kind==='fiche'?'#/vocab/f/'+c.ref:c.kind==='theme'&&c.ref!=='all'?'#/vocab/t/'+c.ref:'#/')}
      else if(r==='drop'){const c=Q.ctx;Q=null;S.resume=null;save();go(c.kind==='atelier'?'#/atelier/'+c.ref:c.kind==='lesson'?'#/cours/'+c.ref:c.kind==='fiche'?'#/vocab/f/'+c.ref:c.kind==='theme'&&c.ref!=='all'?'#/vocab/t/'+c.ref:'#/')}
      break}
    case'resumeq':resumeQuiz();break;
    case'drop':{const r=await ask({title:'Abandonner la séance en pause ?',body:`<p>La séance est supprimée. Les réponses déjà données restent comptées pour la révision.</p>`,actions:[{v:'no',l:'Garder',primary:1},{v:'ok',l:'Abandonner',danger:1}]});if(r==='ok'){S.resume=null;save();route()}break}
    case'practice':startQuiz(lessonQs(b.dataset.id),{kind:'lesson',ref:b.dataset.id,label:'Leçon '+lessonById(b.dataset.id).n+' · Entraînement'});break;
    case'test':{const n=+b.dataset.n;startQuiz(mkTest(shuffle(TESTS[n]).slice(0,8)),{kind:'test',ref:n,label:'Test du module '+n});break}
    case'review':startReview(false);break;
    case'hard':startHard();break;
    case'revverbs':startRevKind('verb');break;
    case'revphr':startRevKind('phrase');break;
    case'revcards':startRevCards();break;
    case'undoimp':undoImport();break;
    case'redoerrs':startRedoErrs();break;
    case'free':startReview(true);break;
    case'saycmp':{const o=S.set.saym;S.set.saym=b.dataset.m;say(b.dataset.t);S.set.saym=o;break}
    case'fav':{const id=b.dataset.id,i=S.fav.indexOf(id);if(i<0){S.fav.push(id);toast('Ajouté aux favoris.')}else{S.fav.splice(i,1);toast('Retiré des favoris.')}save();const y=scrollY;route();scrollTo(0,y);const nb=document.querySelector('.favbtn[data-id="'+id+'"]');if(nb)nb.focus({preventScroll:true});break}
    case'atstart':{const qs=verbQs();if(!qs.length){toast('Ce verbe n’a pas de forme pour le temps choisi. Change le temps ou le verbe.');break}startQuiz(qs,{kind:'atelier',ref:'verbes',label:'Les verbes en pratique'});break}
    case'atresume':resumeQuiz();break;
    case'atxgo':atxStart(b.dataset.a,b.dataset.i);break;
    case'more':memo.more+=60;drawWords();break;
    case'clearq':memo.q='';{const i=$('#q');if(i){i.value='';i.focus()}}drawWords();drawThemes();break;
    case'export':doExport();break;
    case'reset':doReset();break}
});
document.addEventListener('input',e=>{if(e.target.id==='q'){memo.q=e.target.value;memo.more=60;drawWords();drawThemes()}});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='s-nik'){S.set.nik=t.checked;save()}
  if(t.id==='s-tr'){S.set.tr=t.checked;save()}
  if(t.id==='s-autoq'){S.set.autoq=t.checked;save()}
  if(t.name==='s-theme'){S.set.theme=t.value;save();applySettings()}
  if(t.id==='s-size'){S.set.size=t.value;save();applySettings()}
  if(t.id==='s-hefont'){S.set.hefont=t.value;save();applySettings()}
  if(t.id==='s-rate'){S.set.rate=+t.value;save()}
  if(t.name==='at-t'){const v=[...document.querySelectorAll('input[name=at-t]:checked')].map(x=>x.value);S.set.atT=v.length?v:['pres'];if(!v.length){const f=document.querySelector('input[name=at-t][value=pres]');if(f)f.checked=true}save();return}
  if(t.name==='at-all'){S.set.atAll=t.checked;save();const y=window.scrollY;route();window.scrollTo(0,y);return}
  if(t.name==='at-v'){S.set.atV=t.value;save();return}
  if(t.name==='s-saym'){S.set.saym=t.value;save();toast('Lecture '+({plene:'A',nik:'B',dag:'C'})[t.value]+' utilisée partout.')}
  if(t.id==='s-voice'){S.set.voice=t.value;pickVoice();save();say('שָׁלוֹם, אֲנִי לוֹמֵד עִבְרִית.')}
  if(t.id==='imp'&&t.files[0]){doImport(t.files[0]);t.value=''}});

/* ========== DÉMARRAGE ========== */
applySettings();
if(!location.hash)history.replaceState(null,'','#/');
route();

/* QCM : la zone de lecture suit la hauteur visible (clavier ouvert) */
(function(){const vv=window.visualViewport;if(!vv)return;const r=document.documentElement.style;
  const f=()=>{r.setProperty('--vvh',vv.height+'px');r.setProperty('--vvt',vv.offsetTop+'px')};
  vv.addEventListener('resize',f);vv.addEventListener('scroll',f);f()})();
