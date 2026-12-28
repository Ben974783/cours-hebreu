/* Chargement à la demande des contenus lourds (niveaux Intermédiaire, Intermédiaire plus, Avancé et fiches de vocabulaire).
   - Au démarrage, l'application ne charge que les niveaux Débutant et Faux débutant, plus les paquets dont ta progression a besoin
     (mots à revoir, séance en pause) : les nombres affichés restent donc exacts.
   - Les autres paquets arrivent quand un écran en a besoin ; hors connexion, ils viennent du cache (sw.js les met tous en cache à l'installation).
   - Les identifiants, l'ordre des fichiers et les adresses #/… sont inchangés. */
const PACK_FILES={
  fiches:['fiches1.js','fiches2.js','fiches3.js','fiches_pro.js','pro_data.js','lexique.js'],
  inter:['inter_data.js','inter_data2.js','inter_data3.js','inter_data4.js','inter_data5.js','inter_data6.js','inter_data7.js','inter_data8.js','inter_data9.js','inter_data10.js','inter_data11.js','inter_data_end.js'],
  plus:['plus_data.js','plus_data1.js','plus_data2.js','plus_data3.js','plus_data4.js','plus_data5.js','plus_data6.js','plus_data7.js','plus_data8.js','plus_data9.js','plus_data10.js','plus_data_end.js'],
  avance:['avance_data.js','avance_data1.js','avance_data2.js','avance_data3.js','avance_data4.js','avance_data_end.js'],
  /* outils : du code et des données qu'aucun écran d'accueil n'utilise (V87) */
  ateliers:['ateliers_data1.js','ateliers_data2.js','ateliers_data3.js'],
  conj:['dico_conj.js','dico_plus.js','dico.js','verbes_gen.js','conjug.js'],
  voix:['prof_fiab.js','prof_ia.js','prof_voix.js','prof_ecrit.js','prononcer.js'],
  centre:['centre.js'],
  heure:['heure_data.js','heure.js'],
  sync:['gconfig.js','sync.js'],
  son:['son_reponses.js'],
  mots:['mots_data.js','mots_data2.js','mots_ext.js','mots_dessins.js','mots_photos.js','mots.js']};
if(typeof module!=='undefined')module.exports={FILES:PACK_FILES};
/* PACK_ALL : contenus (mots et leçons) ; PACK_OUT : outils */
const PACK_OUT=['ateliers','conj','voix','centre','sync','mots','heure','son'],PACK_ALL=Object.keys(PACK_FILES).filter(k=>!PACK_OUT.includes(k)),PACK_OK=new Set(),PACK_WAIT={};
const packArr=k=>k==='inter'?INTER:k==='plus'?INTERP:k==='avance'?INTERA:null;
/* en-têtes provisoires : mêmes identifiants, numéros et titres que les leçons complètes */
function packStubs(){PACK_ALL.forEach(k=>{const a=packArr(k);if(a)NIV_META[k].forEach(([id,n,title,he,sub,soon])=>a.push(Object.assign({id,n,title,he,stub:1,itemIds:[],text:[],words:[],phrases:[],fills:[],qs:[],trad:[]},k==='inter'?{}:{lv:k},sub?{sub}:{},soon?{soon:true}:{})))})}
/* paquet d'un mot, d'une phrase ou d'une leçon, d'après son identifiant ; null : contenu de base, toujours là */
const packOf=id=>{id=String(id||'');return/^mots-/.test(id)?'mots':/^ia\d/.test(id)?'avance':/^ip\d/.test(id)?'plus':/^i\d/.test(id)?'inter':/^(l|d)\d+(-|$)/.test(id)||FICHES_BASE.has(id.replace(/-\d+-\d+$/,''))?null:'fiches'};
const FICHES_BASE=new Set(typeof FICHES!=='undefined'?FICHES.map(f=>f.id):[]);
function packScript(f){return new Promise((ok,ko)=>{const s=document.createElement('script');s.src=f+'?v='+APP_V.n;s.async=false;s.onload=ok;s.onerror=()=>ko(new Error(f));document.head.appendChild(s)})}
function packLoad(list){return Promise.all([].concat(list).map(k=>{
  if(PACK_OK.has(k))return null;
  return PACK_WAIT[k]||(PACK_WAIT[k]=(async()=>{const a=packArr(k);if(a)a.length=0;
    await Promise.all(PACK_FILES[k].map(packScript));
    if(!PACK_OUT.includes(k)){packReg(k);packReset()}PACK_OK.add(k)})().catch(e=>{delete PACK_WAIT[k];throw e}))}))}
const packAll=()=>packLoad(PACK_ALL.concat(PACK_OUT));
let DICO=null;/* index du dictionnaire, refait quand un contenu arrive */
const packMissing=l=>l.filter(k=>!PACK_OK.has(k));
/* paquets nécessaires à la progression enregistrée : sans eux, des mots à revoir ou la séance en pause manqueraient */
function packsOfState(){const s=new Set(),add=id=>{const k=packOf(id);if(k)s.add(k)};
  Object.keys(S.items).forEach(add);
  const r=S.resume;if(r&&r.ctx){const q=x=>{if(!x)return;if(typeof x.item==='string')add(x.item);(x.items||[]).forEach(i=>typeof i==='string'&&add(i))};(r.qs||[]).concat(r.redo||[]).forEach(q);if(r.ctx.kind==='int')add(r.ctx.ref);if((r.qs||[]).some(x=>x&&x.cj))s.add('conj')}
  if(GELE)return['centre'];return[...s]}
/* paquets nécessaires à une adresse */
function packsOfRoute(h){const{p,q}=parse(h),lv=id=>{if(/^[tf]-/.test(id||''))return PACK_ALL;if(id==='libre')return[];const k=id&&packOf(id);return k&&k!=='fiches'?[k]:[]};
  switch(p[0]){
    case'inter':case'plus':case'avance':return[p[0]];
    case'dico':return PACK_ALL.concat('conj');case'atelier':return p[1]==='heure'?['heure']:PACK_ALL.concat('conj','ateliers');
    case'vocab':case'ateliers':return PACK_ALL;
    case'cours':return p[1]&&p[1]!=='faux'?['conj']:[];case'conjuguer':return['conj'];
    case'sauvegardes':case'telechargements':case'confidentialite':return['centre'];case'diagnostic':return['centre','voix'];
    case'sync':return['centre','sync'];
    case'cle':case'erreurs':case'prononcer':return['voix'];
    case'pro':return['fiches'];case'mots':return['fiches','inter','mots'];case'seance':return seNeed(seObj());
    case'':case'libre':return lv((pfCurOf('lecon')||{}).l);
    case'scenes':return lv(q.get('l')||(pfCurOf('lecon')||{}).l);case'prof':case'ecrire':return['voix'].concat(lv(q.get('l')||(pfCurOf('lecon')||{}).l));
    case'bilan-prof':return['voix'].concat(lv(((S.prof&&S.prof.last)||{}).l));
    case'quiz':/* écrit : tous les mots */{const x=Q||S.resume;return x&&(x.qs||[]).some(y=>y&&y.t==='type')?PACK_ALL.concat('son'):['son']}
    default:return[]}}
const packsFor=h=>packMissing([...new Set([...packsOfState(),...packsOfRoute(h)])]);
/* écran d'attente. Chaque navigation annule l'attente précédente : sans cela, un changement de rubrique pendant un chargement
   laissait « Chargement du contenu… » par-dessus le nouvel écran, sans fin. Fichier manquant : une relance automatique, puis un message. */
let PACK_TOUR=0,PACK_T=[];
function packStop(){PACK_TOUR++;PACK_T.forEach(clearTimeout);PACK_T=[];document.getElementById('app').removeAttribute('aria-busy')}
function packRelance(){try{if(navigator.onLine===false||Date.now()-(+sessionStorage.getItem('hebreu-relance')||0)<60000)return false;sessionStorage.setItem('hebreu-relance',Date.now())}catch(e){return false}location.reload();return true}
function packWait(h,list){const a=document.getElementById('app');packStop();const tour=PACK_TOUR,btn='<button class="btn" data-act="reload">Réessayer</button>';a.dataset.w='read';a.setAttribute('aria-busy','true');
  PACK_T=[setTimeout(()=>a.innerHTML='<div class="pk-wait" role="status"><span class="pk-spin" aria-hidden="true"></span>Chargement du contenu…</div>',150),
    setTimeout(()=>a.insertAdjacentHTML('beforeend','<div class="card stack"><p>Le chargement est anormalement long. Ta progression est intacte.</p>'+btn+'</div>'),12000)];
  packLoad(list).then(()=>{if(tour===PACK_TOUR)route()},()=>{if(tour!==PACK_TOUR)return;packStop();if(packRelance())return;
    a.innerHTML='<div class="card stack" role="alert"><h1>Contenu indisponible</h1><p>Un fichier de l’application n’a pas pu être chargé. Ta progression est intacte. Vérifie ta connexion, puis réessaie.</p>'+btn+'</div>'})}
