/* Hébreu au quotidien — socle : outils communs, progression enregistrée (lecture, normalisation, écriture), affichage de l'hébreu */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const strip=s=>s.replace(/[֑-ׇ]/g,'');
/* ce qui s'affiche sans voyelles : le maqaf (־) et la ponctuation hébraïque restent, sinon « בַּת־יַעֲנָה » devient « בתיענה » */
const sansNik=s=>s.replace(/[\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7]/g,'');
const dayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const DAY=864e5;
let view=null,Q=null;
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
/* profil actif : identifiant Google, ou '' (sans compte, clés d'origine). Chaque profil a ses propres clés. */
const PROFIL=(()=>{try{const a=JSON.parse(localStorage.getItem('hebreu-comptes')).a;return/^\d{1,40}$/.test(a)?a:''}catch(e){return''}})(),PSUF=PROFIL?'@'+PROFIL:'';
const KEY='hebreu-quotidien-v1'+PSUF;
const DEFAULT_SET={nik:true,tr:true,rate:0.8,size:'m',hefont:'sans',theme:'auto',autoq:false,saym:'nik',saymV:2,parG:'m',profV:'v',profVer:2};
const fresh=()=>({items:{},done:{},streak:0,last:'',days:{},set:Object.assign({},DEFAULT_SET),prog:{},resume:null,hist:[],placement:null,fav:[],favd:[],trophees:{},raz:0,prof:null,ped:null,ver:3});
/* ver : format de la progression. 2 = V84 à V86, 3 = V87 (compétences, verbes, compteur r des mots acquis). Un format plus ancien se lit sans perte ;
   la V86 relit aussi le format 3, en ignorant les champs qu'elle ne connaît pas. */
const VER=3;
/* storageErr : '' | 'plein' | 'bloque' ; storageCorrupt : données illisibles au démarrage. GELE : tant que tu n'as pas choisi quoi faire, rien n'est écrit par-dessus. */
let S=fresh(),storageOK=true,storageErr='',storageCorrupt=false,GELE=false,REV=0;
/* Contrôle de tout ce qui est relu (stockage local ou fichier importé) : types, bornes, identifiants simples.
   Une valeur anormale est écartée, jamais « réparée » au hasard. */
const ID_OK=/^[\w-]{1,80}$/,obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:null,KEY_BAD=new Set(['__proto__','constructor','prototype']);
const jsonSur=t=>JSON.parse(t,(k,v)=>KEY_BAD.has(k)?undefined:v);
const filtre=(x,ok)=>{const o={};for(const[k,v]of Object.entries(obj(x)||{}))if(!KEY_BAD.has(k)&&ok(k,v))o[k]=v;return o};
function resumePropre(r){
  if(!obj(r)||!obj(r.ctx)||!Array.isArray(r.qs)||!r.qs.length||r.qs.length>400||!Number.isInteger(r.i)||r.i<0)return null;
  const num=x=>Number.isFinite(x),c=r.ctx,q=x=>obj(x)&&typeof x.t==='string'&&/^[a-z0-9]{2,8}$/i.test(x.t)&&(typeof x.item!=='string'||ID_OK.test(x.item))&&(!obj(x.item)||x.item.id==null||ID_OK.test(x.item.id));
  if(typeof c.label!=='string'||typeof c.kind!=='string'||!/^[a-z]{1,12}$/.test(c.kind)||(c.ref!=null&&!/^[\w-]{0,80}$/.test(String(c.ref)))||!num(r.mainN)||!r.qs.every(q)||!(r.redo||[]).every(q))return null;
  return r}
function normalise(p){
  const o=fresh();if(!p||typeof p!=='object')return o;
  o.items=filtre(p.items,(k,v)=>ID_OK.test(k)&&obj(v)&&Number.isInteger(v.b)&&v.b>=0&&v.b<=4&&Number.isFinite(v.d));
  o.done=filtre(p.done,(k,v)=>ID_OK.test(k)&&!!v);
  o.trophees=filtre(p.trophees,(k,v)=>ID_OK.test(k)&&Number.isFinite(v)&&v>=0);
  if(Number.isFinite(p.raz)&&p.raz>0)o.raz=p.raz;
  if(Number.isFinite(p.streak))o.streak=Math.max(0,Math.min(36500,Math.floor(p.streak)));
  if(typeof p.last==='string')o.last=p.last;
  o.days=filtre(p.days,(k,v)=>/^\d{4}-\d\d-\d\d$/.test(k)&&Number.isFinite(v));
  o.set=Object.assign({},DEFAULT_SET,filtre(p.set,(k,v)=>/^[a-zA-Z]{1,20}$/.test(k)&&(v===null||typeof v==='boolean'||Number.isFinite(v)||(typeof v==='string'&&v.length<200)||(Array.isArray(v)&&v.length<=20&&v.every(x=>typeof x==='string'&&x.length<40)))));
  if(!(o.set.rate>=.3&&o.set.rate<=2))o.set.rate=.8;
  if(o.set.saymV!==2){o.set.saym='nik';o.set.saymV=2}
  o.prog=filtre(p.prog,(k,v)=>ID_OK.test(k)&&!!obj(v)&&(v.seen===undefined||Array.isArray(v.seen)));
  o.resume=resumePropre(p.resume);
  if(Array.isArray(p.hist))o.hist=p.hist.filter(h=>obj(h)&&(h.pct===undefined||Number.isFinite(h.pct))&&(h.ref==null||/^[\w-]{0,80}$/.test(String(h.ref)))).slice(-40);
  if(Array.isArray(p.fav))o.fav=p.fav.filter(x=>typeof x==='string').slice(0,200);
  o.prof=pfNorm(p.prof);
  o.ped=pedNorm(p.ped);
  if(Array.isArray(p.favd))o.favd=p.favd.filter(x=>typeof x==='string'&&x.length<160).slice(0,1000);
  /* v84 : on parle à l’utilisateur au masculin (réglage « Je suis »), interlocuteur varié */
  if(!(p.set&&p.set.profVer===2)){o.set.parG='m';o.set.profV='v';o.set.profVer=2}
  if(p.placement&&typeof p.placement==='object'&&Number.isFinite(p.placement.mod))o.placement={level:'faux',mod:p.placement.mod,t:p.placement.t||0};
  return o}
const K_REV=KEY+'-rev',K_SEC=KEY+'-secours',K_COR=KEY+'-corrompu';
try{const r=localStorage.getItem(KEY);REV=+localStorage.getItem(K_REV)||0;
  if(r){try{const o=jsonSur(r);if(!obj(o)||!obj(o.items))throw new Error('structure');S=normalise(o);
      /* copie de secours : au plus une par jour, faite à partir de données qui viennent d'être relues correctement */
      try{const c=JSON.parse(localStorage.getItem(K_SEC)||'null');if(!c||Date.now()-c.t>DAY)localStorage.setItem(K_SEC,JSON.stringify({t:Date.now(),data:o}))}catch(_){}}
    catch(e){storageCorrupt=GELE=true;try{if(!localStorage.getItem(K_COR))localStorage.setItem(K_COR,r)}catch(_){}}}}
catch(e){storageOK=false;storageErr='bloque'}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
/* écriture. Un échec est retenu et affiché (storageErr) ; il n'est jamais présenté comme une réussite.
   Deux onglets : chaque écriture porte un numéro. S'il a changé, l'autre onglet a écrit entre-temps : on réunit les deux avant d'écrire. */
function save(){if(GELE)return false;
  try{const r=+localStorage.getItem(K_REV)||0;if(r!==REV)reunir();
    localStorage.setItem(KEY,JSON.stringify(S));REV=Math.max(r,REV)+1;localStorage.setItem(K_REV,String(REV));if(!storageOK){storageOK=true;storageErr='';alerteEcriture()}if(typeof syncNote==='function')syncNote();return true}
  catch(e){storageOK=false;storageErr=e&&(e.name==='QuotaExceededError'||e.code===22||e.code===1014)?'plein':'bloque';alerteEcriture();return false}}
function reunir(){let o;try{o=jsonSur(localStorage.getItem(KEY)||'null')}catch(e){return}if(!obj(o)||!obj(o.items)||typeof mergeProg!=='function')return;
  const m=mergeProg(S,o);['items','done','days','streak','last','prog','hist','fav','favd','ped','trophees'].forEach(k=>{S[k]=m[k]});if(!S.resume&&m.resume&&!Q)S.resume=m.resume}
/* bandeau permanent tant que l'enregistrement échoue */
function alerteEcriture(){let e=document.getElementById('sto-al');if(storageOK){if(e)e.remove();return}
  if(e&&e.dataset.t===storageErr)return;if(!e){e=document.createElement('div');e.id='sto-al';e.className='sto-al';e.setAttribute('role','alert');document.body.insertBefore(e,document.body.firstChild)}
  e.dataset.t=storageErr;e.innerHTML='<p><b>'+(storageErr==='plein'?'Stockage plein : ta progression n’est plus enregistrée.':'Ta progression n’est pas enregistrée sur cet appareil.')+'</b> '+(storageErr==='plein'?'Exporte une sauvegarde, puis libère de la place.':'Navigation privée ? Exporte une sauvegarde avant de fermer.')+'</p><button type="button" class="btn small" data-act="export">Exporter ma progression</button>'}
let DEBMODE=false;
const H=s=>(DEBMODE||(S.set.nik&&!(AIDE&&AIDE.nik===false)))?s:sansNik(s);
/* Lisibilité : chaque nouvelle phrase (ou nouvelle réplique « – ») commence sur une nouvelle ligne */
const brk=h=>String(h).replace(/([.?!…])((?:<\/span>)?)[ \u00a0]+(?=(?:<span[^>]*>)?(?:[–—-][ \u00a0]|[\u0590-\u05ff]))/g,'$1$2<br>');
const heHtml=(s,cls='')=>`<span class="he ${cls}" lang="he" dir="rtl">${brk(esc(H(s)))}</span>`;
/* Tableau des verbes : lu de droite à gauche, masculin à droite, féminin à gauche, singulier en haut, pluriel en dessous */
const VCOL=[['זָכָר','Masculin','m'],['נְקֵבָה','Féminin','f']],VROW=[['יָחִיד','Singulier'],['רַבִּים','Pluriel']];
const vGrid=(f,label)=>`<div class="vcmp" role="table" dir="rtl" aria-label="${esc(label)}"><div class="vh" role="row"><span></span>${VCOL.map(c=>`<span class="${c[2]}" role="columnheader"><span class="vhe" lang="he">${c[0]}</span><small>${c[1]}</small></span>`).join('')}</div>${[0,1].map(r=>`<div role="row"><span class="vl" role="rowheader"><span class="vhe" lang="he">${VROW[r][0]}</span><small>${VROW[r][1]}</small></span>${[0,1].map(c=>{const x=f[r*2+c];return`<span class="vc ${VCOL[c][2]}" role="cell">${heHtml(x[0])}${trHtml(x[1])}${spk(x[0])}</span>`}).join('')}</div>`).join('')}</div>`;
const trHtml=s=>S.set.tr&&!(AIDE&&AIDE.tr===false)&&s?`<span class="tr">${esc(s)}</span>`:'';
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2600)}
