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
/* 1.22 : « à l'oral ça passe ». Une réponse qui se prononce comme la réponse attendue est comptée juste, la faute restant signalée.
   Lettres tenues pour équivalentes (hébreu courant) : ט/ת · כּ/ק · כ/ח · ס/שׂ · א/ע · ב (v)/ו · ה ou א en fin de mot · lettres de lecture ו/י.
   Les voyelles de la réponse attendue décident (כּ n'est pas כ, שׁ n'est pas ס) ; rien d'autre n'est toléré : une lettre qui change le son reste une erreur. */
/* découpe comme normT : tout ce qui n'est ni lettre, ni voyelle, ni chiffre sépare les mots */
const motsDe=t=>String(t).normalize('NFD').replace(/[\u05f3\u05f4]/g,'').split(/[^\u05d0-\u05ea\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c70-9A-Za-z]+/).filter(Boolean);
function sonRe(t){const FIN={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'},V=/[\u05b1-\u05bb\u05c7]/;let n=0;
  const re=motsDe(t).map(w=>{const L=[];for(const ch of w){if(/[א-ת]/.test(ch))L.push({c:FIN[ch]||ch,m:''});else if(/[0-9A-Za-z]/.test(ch))L.push({c:ch,m:''});else if(L.length&&/[\u0591-\u05c7]/.test(ch))L[L.length-1].m+=ch}
    const pointe=L.some(x=>x.m),long=L.length>3;n+=L.length;
    return L.map((x,k)=>{const{c,m}=x,dag=m.includes('\u05bc'),der=k===L.length-1,av=k?L[k-1].m:'';
      const lecture=k&&(c==='ו'?(m.includes('\u05b9')||dag)&&!V.test(m.replace(/[\u05b9\u05ba]/g,'')):c==='י'&&!m&&/\u05b4/.test(av));
      let r=c;
      if(lecture)return !der&&(long||(L.length>2&&m.includes('\u05b9')))?c+'?':c;
      if(c==='כ')r=!pointe?c:dag?'[כק]':'[כח]';
      else if(c==='ק')r='[קכ]';else if(c==='ח')r='[חכ]';else if(c==='ט'||c==='ת')r='[טת]';else if(c==='ס')r='[סש]';
      else if(c==='ש')r=m.includes('\u05c2')?'[שס]':c;
      else if(c==='ב')r=pointe&&!dag?'(?:ב|וו?)':c;
      else if(c==='ו')r=V.test(m)||m.includes('\u05b0')?'(?:וו?|ב)':c;
      else if(c==='א'||c==='ע')r=der&&c==='א'&&V.test(av)?'[אעה]':'[אע]';
      else if(c==='ה'&&der&&!dag&&V.test(av))r='[הא]';
      else if(c==='י'&&!der&&/[\u05b1-\u05bb\u05c7]/.test(m))r='יי?';
      if(/[\u05b9\u05bb]/.test(m)&&!(L[k+1]&&L[k+1].c==='ו'))r+='ו?';
      else if(m.includes('\u05b4')&&!der&&L[k+1].c!=='י')r+='י?';
      if(!der&&/[\u05b7\u05b8]/.test(m)&&!/[אע]/.test(L[k+1].c))r+='א?';
      return r}).join('')}).filter(Boolean).join(' ?');
  return n>1?re:''}
function memeSon(v,t){if(!v||!t)return false;v=motsDe(v).join(' ');try{const r=sonRe(t);return !!r&&new RegExp('^'+r+'$').test(v)}catch(e){return false}}
/* garde-fou : un AUTRE mot du cours, qui ne se prononce pas pareil, reste faux (« כלב », kèlèv, pour « חָלָב », halav) */
function cleSon(w){const sin=(String(w).normalize('NFD').match(/ש[\u0591-\u05c7]*/g)||[]).map(x=>x.includes('\u05c2')?'s':'S');if(/^ו?כל$/.test(normT(w)))w=String(w).replace(/\u05b8|\u05c7/g,'\u05b9');return voyDe(w).map((x,i,L)=>{const c=x.c,v=x.v;let s=c==='כ'?(x.d?'k':'x'):c==='ק'?'k':c==='ח'?'x':c==='ט'||c==='ת'?'t':c==='ס'?'s':c==='ש'?sin.shift()||'S':c==='א'||c==='ע'?'':c==='ב'?(x.d?'b':'v'):c==='ו'?(v==='o'||v==='u'||(!v&&x.d)?'':'v'):c==='ה'&&i===L.length-1?'':c==='י'&&!v&&i&&L[i-1].v==='i'?'':c.replace(/[ךםןףץ]/,k=>'כמנפצ'['ךםןףץ'.indexOf(k)]);
  /* un ו de lecture ne s'ajoute pas à la voyelle déjà comptée */
  if(c==='ו'&&!v&&i&&(L[i-1].v==='o'||L[i-1].v==='u'))return'';return s+v}).join('')}
let _MS=null;function motsSon(){if(!_MS||_MS.n!==ITN){const m=new Map();for(const x of Object.values(ITEMS))if(!x.nv)for(const w of String(x.he).split(/[\s\u05be.,!?;:"“”()…\-–—]+/))if(/[\u05b1-\u05bc\u05c7]/.test(w)){const k=normT(w);if(!m.has(k))m.set(k,new Set());m.get(k).add(cleSon(w))}_MS={n:ITN,m}}return _MS.m}
function autreMot(v,t){const a=motsDe(v),W=motsDe(t);if(a.length!==W.length)return false;
  return a.some((x,i)=>{if(x===normT(W[i])||!/[\u05b1-\u05bc\u05c7]/.test(W[i]))return false;const K=motsSon().get(x);return !!K&&!K.has(cleSon(W[i]))})}
/* « il parle bien l'hébreu » : l'adverbe peut précéder ou suivre le nom de la langue, rien d'autre ne bouge */
const ADV_LANGUE=/^(עברית|אנגלית|צרפתית|ערבית|רוסית|ספרדית|איטלקית|גרמנית)$/,ADV_MOT=/^(טוב|יפה|מצוינ)$/,
  ADV_VERBE=/^[וש]?(מדבר|מדברת|מדברימ|מדברות|דיבר|דיברה|דיברו|דיברתי|כותב|כותבת|כותבימ|כותבות|קורא|קוראת|קוראימ|קוראות|מבינ|מבינה|מבינימ|מבינות|יודע|יודעת|יודעימ|יודעות)$/;
function ordreAdverbe(T){const w=String(T).split(/\s+/).filter(x=>normT(x)),n=w.map(x=>normT(x)),net=x=>x.replace(/[.,!?…]+$/,'');
  for(let i=0;i+2<n.length;i++){if(!ADV_VERBE.test(n[i]))continue;let a,b;
    if(ADV_LANGUE.test(n[i+1])&&ADV_MOT.test(n[i+2])){a=1;b=n[i+3]==='מאוד'?2:1}
    else if(ADV_MOT.test(n[i+1])){b=n[i+2]==='מאוד'?2:1;if(!ADV_LANGUE.test(n[i+1+b]||''))continue;a=b;b=1}else continue;
    const o=w.map(net);o.splice(i+1,a+b,...o.slice(i+1+a,i+1+a+b),...o.slice(i+1,i+1+a));return o.join(' ')}
  return null}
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
  /* ordre de l'adverbe, puis prononciation identique (valable aussi en exercice de grammaire : la forme dite est la bonne) */
  const R=[q.f?q.f.s.replace('___',q.f.a):T,...(q.f?[q.f.a]:[])],D=q.f?[]:[ordreAdverbe(T)].filter(Boolean);
  if(D.some(x=>normT(x)===v||plene(v,x)))return{ok:true,adv:true,att:D[0]};
  if(R.some(x=>memeSon(v,x)&&!autreMot(v,x)))return{ok:true,son:true};
  if(D.some(x=>memeSon(v,x)&&!autreMot(v,x)))return{ok:true,son:true,adv:true,att:D[0]};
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
