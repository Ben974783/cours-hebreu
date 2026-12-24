/* ========== OBJETS D'ÉTUDE ========== */

/* ========== RÉVISION ESPACÉE ==========
 Boîtes 0 à 4. Intervalles : boîte 0 = tout de suite, 1 = J+1, 2 = J+3, 3 = J+7, 4 = J+21.
 - Mot déjà en boîte 4 et réussi sans aide : 45, puis 90, puis 180 jours (compteur r) ; intervalle réduit de 30 % s'il a été raté au moins 3 fois.
 - Bonne réponse : le mot monte d'une boîte (maximum 4) ; il revient le jour calendaire J+n à minuit.
 - Erreur : le mot retombe en boîte 0 et redevient dû immédiatement ; s'il est réussi à la reprise
   de la même séance, il repart en boîte 1 (J+1).
 - Jour manqué : aucune pénalité, les mots restent dus et s'accumulent (séance limitée à 15 mots).
 - Séance interrompue : chaque réponse est enregistrée au moment où elle est donnée.
 - Réussite d'un mot qui n'est pas à revoir (entraînement libre, leçon refaite) : la boîte n'avance pas.
 - Fin d'une leçon validée (≥ 70 %) : les mots non encore répondus sont enregistrés en boîte 1, à revoir à J+1. */
const IV=[0,1,3,7,21];
/* V87 : un mot consolidé et encore réussi sans la phonétique revient de plus en plus tard, au lieu de tous les 21 jours sans fin.
   Comparaison préalable des règles : outils/simu_revision.js, docs/V87_MOTEUR_ADAPTATIF.md. Les dates déjà enregistrées ne sont pas recalculées. */
const IVL=[21,45,90,180];
const dansJ=n=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n).getTime()};
const startOfDay=(ms)=>{const d=new Date(ms);return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()};
const dueAt=b=>IV[b]===0?Date.now():(()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()+IV[b]).getTime()})();
const allIds=()=>Object.keys(ITEMS);
const known=id=>S.items[id]&&S.items[id].seen;
function touch(id,ok,aide){
  /* Règle : une bonne réponse ne fait monter le mot que s'il était nouveau ou à revoir (échéance atteinte).
     Répéter un exercice le même jour ne fait donc pas avancer le calendrier. Une erreur remet toujours le mot en boîte 0. */
  const it=S.items[id];const isDue=!it||it.d<=Date.now();
  if(ok&&it&&!isDue){it.seen=1;save();return}
  const n=it||(S.items[id]={b:0,d:0,seen:1});n.seen=1;
  if(ok){if(n.b===4&&!aide)n.r=Math.min(3,(n.r||0)+1);n.b=Math.min(4,n.b+1)}else{n.b=0;n.k=(n.k||0)+1;delete n.r}
  n.d=n.b===4&&n.r?dansJ(Math.round(IVL[n.r]*(n.k>=3||adFragile(id)?.7:1))):ok&&n.b>=3&&adFragile(id)?dansJ(Math.round(IV[n.b]*.7)):dueAt(n.b);save()}
/* ordre de révision : le retard rapporté à l'intervalle prévu. Un mot en retard de 2 jours sur 1 est presque oublié, un mot en retard de 2 jours sur 21 se rattrape :
   quand tout ne tient pas dans une séance, commencer par ce qui se rattrape évite de tout réapprendre (voir la simulation). */
const retard=id=>{const x=S.items[id];return(Date.now()-x.d)/DAY/(x.b===4&&x.r?IVL[x.r]:IV[x.b]||.5)};
const dueOrder=()=>{const R=new Map(due().map(i=>[i,retard(i)]));return[...R.keys()].sort((a,b)=>R.get(a)-R.get(b))};
function seedItems(ids){ids.forEach(id=>{if(!S.items[id])S.items[id]={b:1,d:dueAt(1),seen:1}});save()}
/* entrée dont l’hébreu ou le sens n’est pas confirmé (q:2 à confirmer, q:3 sans source) : lisible partout, jamais notée */
const sure=id=>!!ITEMS[id]&&!ITEMS[id].nv;
const knownIds=()=>Object.keys(S.items).filter(id=>ITEMS[id]);
const due=()=>knownIds().filter(id=>S.items[id].d<=Date.now()&&sure(id));
const mastered=()=>knownIds().filter(id=>S.items[id].b>=3).length;
function nextDue(){
  const now=Date.now();let best=null,n=0;
  knownIds().forEach(id=>{const d=S.items[id].d;if(d>now&&sure(id)){const k=startOfDay(d);if(best===null||k<best){best=k;n=1}else if(k===best)n++}});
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
const ITEMS={};trLessons();
let ITN=0;/* change à chaque inscription : les index calculés savent s'ils sont à jour sans recompter 16 000 mots */
function reg(id,he,fr,tr,kind,src){ITN++;ITEMS[id]={id,he,fr,tr:tr||'',kind,src}}
LESSONS.forEach(L=>{
  L.itemIds=[];
  L.words.forEach((w,i)=>{const id=L.id+'-w'+i;reg(id,w[0],w[2],w[1],'word',L.id);L.itemIds.push(id)});
  L.verbs.forEach((v,vi)=>{reg(L.id+'-i'+vi,v.inf,v.fr,v.itr,'word',L.id);L.itemIds.push(L.id+'-i'+vi);
    v.f.forEach((f,k)=>{const id=L.id+'-v'+vi+'-'+k;reg(id,f[0],v.fr+' · '+VL[k],f[1],'verb',L.id);L.itemIds.push(id)})});
  L.phrases.forEach((p,i)=>{const id=L.id+'-p'+i;reg(id,p[0],p[2],p[1],'phrase',L.id);L.itemIds.push(id)});
});
function fichesInit(){trFiches(FICHES.filter(F=>!F.itemIds));FICHES.forEach(F=>{if(F.itemIds)return;F.itemIds=[];F.sections.forEach((s,si)=>s.items.forEach((it,i)=>{
  const id=F.id+'-'+si+'-'+i;const ph=it.he.split(' ').length>=3&&!/[–\/]/.test(it.he);reg(id,it.he,it.fr,it.tr,ph?'phrase':'word',F.id);if(it.q){ITEMS[id].nv=it.q;if(it.q===2)ITEMS[id].doubt=1}F.itemIds.push(id)}))});}
fichesInit();debInit();packStubs();
/* contenu chargé à la demande : inscription dans le catalogue, puis remise à zéro des index calculés */
function packReg(k){if(k==='fiches')fichesInit();else interInit(k)}
function packReset(){THEME_CACHE=null;DICO=null;SEARCH_IDX=null}

