/* Réponses écrites acceptées (V87). Ordre des contrôles, du plus strict au plus souple ; chaque souplesse a une note affichée et un test négatif (tests/unit_reponses.js, tests/pedagogie.js).
   1. mêmes consonnes que la réponse attendue (espaces, ponctuation, lettres finales et maqaf neutralisés) ;
      si tu as mis des voyelles, elles sont lues : רוֹצֶה écrit pour רוֹצָה est une erreur de genre, pas une variante ;
   2. « je suis de… » / « j'habite à… » (altsOf) ; 3. orthographe pleine ou défective (plene) ;
   4. autre mot du cours qui a exactement la même traduction ; 5. masculin / féminin quand la phrase française ne tranche pas ;
   6. complément de temps au début ou à la fin de la phrase.
   Les règles 4 à 6 ne s'appliquent jamais quand la grammaire est l'objet de l'exercice (texte à trous, conjugaison, révision ciblée, séance de grammaire). */
const VOY={'\u05b7':'a','\u05b8':'a','\u05b2':'a','\u05b3':'o','\u05b5':'e','\u05b6':'e','\u05b1':'e','\u05b4':'i','\u05b9':'o','\u05ba':'o','\u05bb':'u','\u05c7':'o'};
/* voyelle portée par chaque consonne ; ו et י de lecture rattachés à la consonne d'avant */
function voyDe(w){const L=[];for(const c of String(w).normalize('NFD')){if(/[א-ת]/.test(c))L.push({c,v:'',d:0});else if(L.length){const x=L[L.length-1];if(VOY[c])x.v=VOY[c];else if(c==='\u05bc')x.d=1;else if(c==='\u05b0')x.s=1}}
  L.forEach((x,i)=>{if(x.c==='ו'&&i&&!L[i-1].v&&!L[i-1].s&&(x.v==='o'||(x.d&&!x.v)))L[i-1].v=x.v||'u',x.v=''});return L}
/* premier désaccord entre deux mots de mêmes consonnes ; seules les voyelles écrites par l'élève comptent (qamats : « a » ou « o ») */
function voyDiff(you,t){const a=voyDe(you),b=voyDe(t);if(a.length!==b.length)return false;return a.some((x,i)=>x.v&&b[i].v&&x.v!==b[i].v&&!(/[ao]/.test(x.v)&&/[ao]/.test(b[i].v)&&(/\u05b8/.test(you)||/\u05b8/.test(t))))}
/* paires masculin / féminin sûres : présent des verbes du cours, pronoms, mots marqués (masc.) / (fém.) */
let _GP=null;function genPairs(){const n=ITN;if(_GP&&_GP.n===n)return _GP.m;const m=new Map(),add=(a,b)=>{const x=normT(a),y=normT(b);if(x&&y&&x!==y){m.set(x,y);m.set(y,x)}};
  LESSONS.forEach(l=>(l.verbs||[]).forEach(v=>{if(v.f&&v.f.length===4){add(v.f[0][0],v.f[1][0]);add(v.f[2][0],v.f[3][0])}}));add('אתה','את');add('אתם','אתן');add('לומד','לומדת');
  const g={};Object.values(ITEMS).forEach(x=>{if(x.nv||x.kind==='phrase')return;const r=/^(.*?)\s*\((masc|fém)\.\)$/.exec(x.fr||'');if(r&&!/^(il|elle|ils|elles|ce|c’est)/.test(r[1])){const k=r[1]+'|'+x.src;(g[k]=g[k]||{})[r[2]]=x.he}});Object.values(g).forEach(x=>{if(x.masc&&x['fém']&&!/\s/.test(x.masc+x['fém']))add(x.masc,x['fém'])});
  _GP={n,m};return m}
/* le français laisse-t-il le genre ouvert ? « je », « tu », « nous », « vous » sans adjectif ni indication */
const frOuvert=fr=>/\b(je|j['’]|tu|nous|vous|on)/i.test(fr)&&!/\(|femme|homme|elle|\bils?\b|fém|masc|monsieur|madame|fille|garçon|\b(suis|es|sommes|êtes) (?!en |de |à |d['’]|dans |chez )/i.test(fr);
const TEMPS_MOBILE=new Set(['היומ','מחר','אתמול','עכשיו','הערב','הבוקר','הלילה','השבוע']);
function tempsBouge(v,t){const a=v.split(' '),b=t.split(' ');if(a.length!==b.length||a.length<3||v===t)return false;const w=TEMPS_MOBILE.has(b[0])?b[0]:TEMPS_MOBILE.has(b[b.length-1])?b[b.length-1]:null;if(!w||!(a[0]===w||a[a.length-1]===w))return false;
  const cut=x=>{const i=x[0]===w?0:x.length-1;return x.filter((_,j)=>j!==i).join(' ')};return cut(a)===cut(b)}
/* grammaire visée par la question : aucune tolérance de genre, de synonyme ou d'ordre */
const repStricte=q=>!!(q.f||q.cj||q.vf||(Q&&Q.ctx&&(Q.ctx.kind==='cible'||/^(gram|conj)$/.test(Q.ctx.obj||''))));
function repVerdict(raw,q){
  const T=q.target,v=normT(raw),t=normT(T),full=q.f?normT(q.f.s.replace('___',q.f.a)):null;
  if(v===t||v===full){
    if(!/[\u05b0-\u05bb\u05c7]/.test(raw))return{ok:true};
    const R=v===full&&v!==t?q.f.s.replace('___',q.f.a):T,U=String(raw).trim().split(/[\s\u05be]+/).filter(x=>normT(x)),W=R.split(/[\s\u05be]+/).filter(x=>normT(x)),i=U.findIndex((x,k)=>W[k]&&voyDiff(x,W[k]));
    if(i<0)return{ok:true};
    /* les voyelles écrites donnent-elles un autre mot connu ? */
    const u=U[i],cj=q.cj&&cjVerb(q.cj.k),F=cj?[...cj.p,...cj.a,...cj.f]:Object.values(ITEMS).filter(x=>!x.nv&&normT(x.he)===normT(u)).map(x=>x.he),autre=F.find(x=>normT(x)===normT(u)&&!voyDiff(u,x));
    if(autre)return{ok:false,vocal:cj?cjErr(q,autre):Object.values(ITEMS).some(x=>x.he===autre&&/fém|masc/.test(x.fr))?'genre':'vocal'};
    return{ok:true,voy:true}}
  if(!q.f&&altsOf(T).includes(v))return{ok:true,alt:true};
  if(plene(v,T)||(q.f&&plene(v,q.f.a)))return{ok:true,alt:true,plene:true};
  const s=verdictSon(q,v,T);if(s)return s;
  if(repStricte(q))return{ok:false};
  const it=q.item;
  if(it&&it.id&&it.kind==='word'&&it.fr){const k=it.fr.trim().toLowerCase();if(Object.values(ITEMS).some(x=>x.kind==='word'&&!x.nv&&x.id!==it.id&&x.fr&&x.fr.trim().toLowerCase()===k&&(normT(x.he)===v||plene(v,x.he))))return{ok:true,alt:true,syn:true}}
  if(tempsBouge(v,t))return{ok:true,alt:true,ordre:true};
  const a=v.split(' '),b=t.split(' ');
  if(it&&b.length>1&&a.length===b.length&&frOuvert(it.fr||'')){const G=genPairs(),d=a.map((x,i)=>[x,b[i]]).filter(x=>x[0]!==x[1]);
    /* tous les mots qui portent le genre doivent changer ensemble : une phrase à moitié accordée reste fausse */
    const P=b.filter(x=>G.has(x)).length;if(d.length&&d.length===P&&d.every(x=>G.get(x[1])===x[0]))return{ok:true,alt:true,genre:true}}
  return{ok:false}}
const REP_NOTE={syn:'Accepté : ce mot a la même traduction dans le cours. Regarde aussi le mot attendu.',genre:'Accepté : la phrase française ne dit pas si l’on parle au masculin ou au féminin. Les deux formes sont justes.',ordre:'Accepté : le complément de temps peut se placer au début ou à la fin.',voy:'Les lettres sont justes. Certaines de tes voyelles diffèrent : compare avec la réponse.'};
