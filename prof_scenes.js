/* « Le prof » : conversation orale avec l'IA à l'intérieur de l'application (Gemini Live).
   - La clé Gemini est saisie par l'utilisateur et reste sur l'appareil (clé localStorage « hebreu-gemini ») : jamais dans le dépôt ni dans la sauvegarde.
   - Voix : WebSocket Gemini Live. Hébreu avec voyelles, phonétique, corrections et bilan : modèle texte Gemini, à partir de la transcription.
   - S.prof = {cur:{l,s,q,lines}, err:[…], last:{bilan}} ; S.set.parG (m/f), S.set.profV (interlocuteur : v = varié, f, m), S.set.profBI (peut être interrompu).
   Chargé avant app.js : aucune référence à app.js au chargement. */

/* ---------- état partagé ----------
   Déclaré ici, chargé au démarrage : le moteur (prof_ia, prof_voix, prof_ecrit, prononcer) n'arrive qu'à l'ouverture d'un écran qui en a besoin.
   PV : séance orale en cours ; PW : séance écrite ; PF_OLD : séance interrompue, encore disponible pour le bilan ; PF_TID : identifiant de chaque échange. */
let PV=null,PW=null,PF_OLD=null,PF_MSG='',PF_ETA='',PF_TID=0,PN=null,PN_REC=null,PN_JOUE=null;
const PF_MKEY='hebreu-mesures',pfMes=()=>{try{const o=JSON.parse(localStorage.getItem(PF_MKEY)||'null');return o&&typeof o==='object'&&Array.isArray(o.l)?o:{l:[]}}catch(e){return{l:[]}}};
const pfMed=a=>{if(!a||!a.length)return null;const b=a.slice().sort((x,y)=>x-y);return Math.round(b[b.length>>1])};

/* état réel du micro : au moins une piste audio ouverte par l'application */
const microOuvert=()=>[PV&&PV.stream,PN_REC&&PN_REC.st].some(s=>s&&s.getTracks().some(t=>t.readyState==='live'));
/* ---------- leçon en cours et contenu de la leçon ---------- */
const parLevel=id=>/^ia\d/.test(id)?'avance':/^ip\d/.test(id)?'interplus':/^i\d/.test(id)?'inter':/^d\d/.test(id)?'debutant':'faux';
const parFind=id=>pfType(id)==='lecon'?lessonById(id)||debById(id)||interById(id):pfPseudo(id);
function parDefault(){
  const lv=levelNow();
  if(!lv)return(knownIds().length?nextLesson()||LESSONS[0]:DEB[0]).id;
  if(lv==='faux'){const h=(S.hist||[]).slice().reverse().find(e=>e.kind==='lesson'&&lessonById(e.ref));return(lessonInProgress()||(h&&lessonById(h.ref))||nextLesson()||LESSONS[0]).id}
  const h=(S.hist||[]).slice().reverse().find(e=>e.ref&&pfType(e.ref)==='lecon'&&parFind(e.ref)&&parLevel(e.ref)===lv);if(h)return h.ref;
  const r=levelResume(lv),id=r&&r.href.split('/').pop();return id&&parFind(id)?id:LESSONS[0].id}
/* éléments de la consigne tirés de la leçon et de la progression */
function parParts(L){
  const D=L.kind?parFind(parDefault()):L,lv=parLevel(D.id),fem=S.set.parG==='f',w=x=>x.he+' ('+x.fr+')',clean=t=>String(t).replace(/<[^>]+>/g,'');
  const words=(L.itemIds||[]).map(i=>ITEMS[i]).filter(x=>x&&x.kind==='word'&&!/racine/.test(x.fr)).slice(0,12);
  const hard=hardIds().map(i=>ITEMS[i]).filter(x=>x&&x.kind!=='phrase').slice(0,8);
  return{fem,who:`Je suis francophone et je suis ${fem?'une femme : parle-moi au féminin':'un homme : parle-moi au masculin'}.`,level:`${levelById(lv).name}, leçon ${D.n} « ${clean(D.title)} »`,
  speak:lv==='debutant'?'- Explique en français et fais-moi dire des mots et des phrases très courtes en hébreu.':'- Parle en hébreu simple et courant, avec des phrases courtes.',
  tense:lv==='debutant'||(lv==='faux'&&D.n<45)?'Utilise seulement le présent : je n’ai pas encore étudié le passé ni le futur.':lv==='faux'||lv==='inter'?'Utilise le présent et le passé : je n’ai pas encore étudié le futur.':'Tu peux utiliser le présent, le passé et le futur.',
  words:words.map(w).join(', ')+(words.length?'.':''),hard:hard.map(w).join(', ')+(hard.length?'.':'')}}
const parCard=(id)=>`<a class="rev-card par-card" href="#/scenes${id?'?l='+id:''}"><span class="rc-ic">${svgI('mic')}</span><span class="grow"><b>Parler avec le prof</b><br><span class="muted small">${id?'Pratiquer cette leçon à l’oral':'Avec le prof, à ton niveau'}</span></span><span class="chev" aria-hidden="true">›</span></a>`;

/* ---------- scènes ---------- */
const PF_SC={
marche:['Au marché','Acheter et demander un prix','un marché israélien : tu tiens l’étal, je fais mes courses'],
cafe:['Au café','Commander et parler au serveur','un café : tu prends ma commande'],
famille:['En famille','Parler de tes proches','une conversation sur ma famille et mes proches'],
telephone:['Au téléphone','Appeler et laisser un message','un appel téléphonique de la vie courante'],
rencontre:['Une rencontre','Te présenter, poser des questions','nous venons de nous rencontrer et nous faisons connaissance'],
voyage:['En voyage','Hôtel, bus, demander ton chemin','je voyage en Israël : hôtel, transport, chemin à demander'],
travail:['Au travail','Une livraison, une facture, un accès bloqué','un appel entre collègues : une livraison, une facture ou un problème de connexion à un site'],
maison:['À la maison','Ta journée et ton logement','une conversation à la maison sur ma journée et mon logement']};
/* déroulé : quatre étapes par scène, pour que les questions s'enchaînent comme dans la vraie vie */
const PF_ET={
marche:['me saluer et me demander ce que je cherche','me demander la quantité','m’annoncer un prix et voir si cela me convient','me proposer autre chose, puis me faire payer'],
cafe:['m’accueillir et me demander si je suis seul ou à plusieurs','prendre ma boisson','me proposer à manger','me demander si tout va bien, puis comment je paie'],
famille:['me demander avec qui je vis','me demander l’âge ou le métier d’un proche','me demander ce que nous faisons ensemble','me demander à qui je ressemble ou qui j’appelle souvent'],
telephone:['décrocher et demander qui appelle','me demander à qui je veux parler et pourquoi','dire que la personne est absente et me proposer de laisser un message','me faire répéter un nom, une heure ou un numéro'],
rencontre:['te présenter et me demander mon prénom','me demander où j’habite','me demander ce que je fais dans la vie','me demander ce que j’aime faire et proposer de se revoir'],
voyage:['me demander où je vais','me demander comment j’y vais','m’indiquer un chemin et vérifier que j’ai compris','me demander combien de temps je reste et ce que je veux voir'],
travail:['me demander quel est le problème','me demander un détail : numéro, date ou lieu','me proposer une solution et voir si elle me convient','fixer la suite : qui fait quoi, et quand'],
maison:['me demander à quelle heure commence ma journée','me demander ce que je fais chez moi','me demander de décrire une pièce','me demander ce que je fais le soir ou le week-end']};
const PF_SC19={marche:'Acheter des fruits au nombre',cafe:'Commander pour toute la table',famille:'Compter frères, sœurs et enfants',telephone:'Donner un numéro, chiffre par chiffre'};
const PF_ROT=['rencontre','cafe','famille','marche','maison','telephone','voyage','travail'],PF_Q=20;
const pfTxt=t=>String(t==null?'':t).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').trim();
function pfScenes(L){
  if(L.kind)return L.kind==='libre'?PF_LIB.concat(PF_MOD,PF_QUO,PF_TRA):PF_VOC;
  if(L.id==='l19')return['marche','cafe','famille','telephone'];
  const t=pfTxt(L.title+' '+(L.sub||'')).toLowerCase(),o=[],add=(...a)=>a.forEach(x=>{if(!o.includes(x))o.push(x)});
  if(/restaurant|café|manger|affam|assoiff/.test(t))add('cafe');
  if(/nombre|chiffre|combien|coûte|prix|acheter/.test(t))add('marche');
  if(/présent|pronom|ravi|ami|rencontr|invitation/.test(t))add('rencontre');
  if(/vacances|été|voyage|programme/.test(t))add('voyage');
  if(/travail|bureau|examen/.test(t))add('travail');
  if(/famille|avoir|meilleur/.test(t))add('famille');
  if(/malade|maison|appartement/.test(t))add('maison');
  const n=(L.n||1)%PF_ROT.length;for(let i=0;o.length<4&&i<8;i++)add(PF_ROT[(n+i)%8]);
  return o.slice(0,4)}
const pfDesc=(L,s)=>s==='d-perso'?(pfCurOf('libre')||{}).sujet||'Un sujet choisi par toi':L.id==='l19'&&PF_SC19[s]||PF_SC[s][1];
const pfArt=(s,wide,g)=>{const[bg,b]=PF_SVG[PF_SVG[s]?s:PF_SC[s][3]](g||'f');
  return`<svg class="${wide?'pf-art':'pf-thumb'}" aria-hidden="true" viewBox="${wide?'-110 0 350 150':'0 0 130 150'}" preserveAspectRatio="xMidYMid slice" style="background:${bg}">${b}</svg>`};

/* ---------- état et données enregistrées ---------- */
const PF_KEY='hebreu-gemini',PF_API='https://generativelanguage.googleapis.com/v1beta/',PF_WS='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent';
/* enregistrements de locuteurs natifs : { 'texte hébreu sans voyelles' : 'audio/fichier.mp3' }. Vide : le bouton « Écouter un natif » reste masqué. */
const PF_NATIF={};
const pfPlain=s=>String(s||'').replace(/[֑-ׇ]/g,'').replace(/[^א-ת ]/g,' ').replace(/\s+/g,' ').trim();
const pfCfg=()=>{try{const o=JSON.parse(sessionStorage.getItem(PF_KEY)||localStorage.getItem(PF_KEY)||'null');return o&&typeof o.k==='string'&&o.k?o:null}catch(e){return null}};
const pfCfgTemp=()=>{try{return!!sessionStorage.getItem(PF_KEY)}catch(e){return false}};
/* clé : gardée sur l'appareil, ou seulement jusqu'à la fermeture ; jamais dans S, donc jamais dans une sauvegarde */
function pfCfgSet(o,garder){try{localStorage.removeItem(PF_KEY);sessionStorage.removeItem(PF_KEY);if(o)(garder?localStorage:sessionStorage).setItem(PF_KEY,JSON.stringify(o))}catch(e){toast('Ce navigateur refuse d’enregistrer la clé.')}}
/* conservation : une erreur relevée par le prof et plus revue depuis 6 mois s'efface */
const PF_GARDE=183*864e5;
const pfStore=()=>{if(!S.prof||typeof S.prof!=='object')S.prof=pfNorm(null);return S.prof};
/* dernier bilan relu d’un stockage ou d’une sauvegarde : les listes doivent en être, sinon l’écran du bilan casserait */
function pfNormLast(x){if(!x||typeof x!=='object'||Array.isArray(x))return null;const o=Object.assign({},x),l=v=>Array.isArray(v)?v:[];
  o.err=l(o.err).filter(e=>e&&typeof e==='object');o.mots=l(o.mots);o.phr=l(o.phr);if(o.emp!==undefined&&!(o.emp&&Array.isArray(o.emp.r)))delete o.emp;return o}
/* mémoire des conversations : sujets abordés, questions déjà posées, mots de leçon déjà mis en avant. Sur l'appareil, et dans la sauvegarde. */
const PF_TH=60,PF_QS=80,PF_FOC=12;
function pfNormMem(m){m=m&&typeof m==='object'?m:{};const l=x=>Array.isArray(x)?x:[],w={};
  if(m.w&&typeof m.w==='object')Object.keys(m.w).slice(-1500).forEach(k=>{if(/^[\w-]{1,80}$/.test(k)&&m.w[k]>0)w[k]=Math.min(99,+m.w[k])});
  return{th:l(m.th).filter(x=>x&&typeof x.t==='string'&&x.t.trim()).map(x=>({t:x.t.replace(/<[^>]*>/g,'').trim().slice(0,60),d:+x.d||0,n:Math.max(1,+x.n||1)})).slice(-PF_TH),qs:l(m.qs).filter(x=>typeof x==='string'&&x.trim()).map(x=>x.slice(0,120)).slice(-PF_QS),w}}
/* après chaque réplique du prof : le sujet (en français) et ses questions (en hébreu) */
function pfMemo(theme,phrases){const P=pfStore(),M=P.mem=pfNormMem(P.mem),t=String(theme||'').replace(/<[^>]*>/g,'').trim().slice(0,60);
  if(t){const i=M.th.findIndex(x=>x.t.toLowerCase()===t.toLowerCase()),n=i<0?0:M.th.splice(i,1)[0].n;M.th.push({t,d:Date.now(),n:n+1})}
  (phrases||[]).map(x=>String(x||'').trim()).filter(x=>/[א-ת]/.test(x)&&/[?؟]/.test(x)).forEach(q=>{const i=M.qs.findIndex(o=>pfPlain(o)===pfPlain(q));if(i>=0)M.qs.splice(i,1);M.qs.push(q.slice(0,120))});
  P.mem=pfNormMem(M)}
function pfNorm(p){p=p&&typeof p==='object'?p:{};const arr=x=>Array.isArray(x)?x.filter(e=>e&&typeof e==='object'):[];
  const un=x=>{if(!x||typeof x!=='object'||typeof x.l!=='string'||!/^[\w-]{1,80}$/.test(x.l)||typeof x.s!=='string'||!Object.hasOwn(PF_SC,x.s))return null;
    const o={l:x.l,s:x.s,q:Math.max(0,Math.min(PF_Q,+x.q||0)),lines:arr(x.lines).slice(-12)};if(typeof x.sujet==='string')o.sujet=pfTxt(x.sujet).slice(0,120);if(Array.isArray(x.w))o.w=x.w.filter(i=>typeof i==='string'&&/^[\w-]{1,80}$/.test(i)).slice(0,PF_VN);if(Array.isArray(x.f))o.f=x.f.filter(i=>typeof i==='string'&&/^[\w-]{1,80}$/.test(i)).slice(0,PF_FOC);if(Number.isInteger(x.a)&&x.a>=0)o.a=x.a;return o};
  const c=un(p.cur),gard={};['lecon','voc','libre'].forEach(k=>{const g=un(p.gard&&p.gard[k]);if(g&&pfType(g.l)===k)gard[k]=g});
  /* mots déjà dits à l'oral, par thème : la série suivante passe aux autres */
  const dit={};if(p.dit&&typeof p.dit==='object')Object.keys(p.dit).slice(-60).forEach(k=>{if(/^[tf]-[\w-]{1,78}$/.test(k)&&Array.isArray(p.dit[k]))dit[k]=p.dit[k].filter(i=>typeof i==='string'&&/^[\w-]{1,80}$/.test(i)).slice(-400)});
  return{cur:c,gard,dit,mem:pfNormMem(p.mem),err:arr(p.err).filter(e=>typeof e.faux==='string'&&typeof e.juste==='string'&&!(e.t>0&&Date.now()-e.t>PF_GARDE)).slice(-60),last:pfNormLast(p.last)}}
function pfMerge(a,b){a=pfNorm(a);b=pfNorm(b);const k=e=>pfPlain(e.juste_he||e.phrase_he)+'|'+e.faux,s=new Set(a.err.map(k));b.err.forEach(e=>{if(!s.has(k(e)))a.err.push(e)});
  a.err.sort((x,y)=>(x.t||0)-(y.t||0));a.mem=pfNormMem({th:[...a.mem.th,...b.mem.th.filter(x=>!a.mem.th.some(y=>y.t===x.t))].sort((x,y)=>x.d-y.d),qs:[...new Set([...b.mem.qs,...a.mem.qs])],w:Object.assign({},b.mem.w,a.mem.w)});Object.keys(b.dit).forEach(k=>{a.dit[k]=[...new Set([...(a.dit[k]||[]),...b.dit[k]])]});if(!a.cur)a.cur=b.cur;Object.keys(b.gard).forEach(k=>{if(!a.gard[k])a.gard[k]=b.gard[k]});if(!a.last||(b.last&&b.last.t>a.last.t))a.last=b.last||a.last;return pfNorm(a)}
const pfHe=(t,c)=>`<span class="he ${c||''}" lang="he" dir="rtl">${esc(H(t||''))}</span>`;

/* ---------- avec qui je parle ---------- */
const PF_NOM={f:['Yaël','Noa','Tamar','Michal','Shira','Maya'],m:['Daniel','Yonatan','Avi','Omer','Eitan','Nadav']};
/* « Varié » : un homme ou une femme selon la leçon et la scène, toujours la même personne pour une scène donnée */
function pfWho(l,s){if(noaOn())return{g:'f',n:'Noa'};const L=parFind(l),i=Math.max(0,pfScenes(L).indexOf(s)),n=(L.n||1),v=S.set.profV;const g=v==='f'||v==='m'?v:(n+i)%2?'f':'m';return{g,n:PF_NOM[g][(n+i)%6]}}
const PF_G={m:'un homme : אַתָּה (ata), לְךָ (lekha), שְׁלוֹמְךָ (shlomkha), רוֹצֶה (rotsé)',f:'une femme : אַתְּ (at), לָךְ (lakh), שְׁלוֹמֵךְ (shlomekh), רוֹצָה (rotsa)'};
const pfMe=()=>S.set.parG==='f'?'f':'m';
