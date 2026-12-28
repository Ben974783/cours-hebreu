/* Réponses justes à l'oral et place de l'adverbe (utilisé par repVerdict et orderCheck). Chargé avec la première séance, pas à l'accueil. */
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
function adverbeDeplace(he,got){const A=ordreAdverbe(he);return!!A&&normT(got.join(' '))===normT(A)}
/* notes affichées sous la correction */
function sonNotes(fb,fixes){
  const advN=fb.adv?'<p class="fb-alt">Accepté : avec le nom d’une langue, l’adverbe peut se placer avant ou après.</p>':'';
  const sonN=fb.son?`<div class="fb-son"><p><b>Compté juste</b> : à l’oral, c’est la même chose. L’orthographe est à corriger.</p>${fixes}</div>`:'';
  return sonN+advN}
function verdictSon(q,v,T){
  /* ordre de l'adverbe, puis prononciation identique (valable aussi en exercice de grammaire : la forme dite est la bonne) */
  const R=[q.f?q.f.s.replace('___',q.f.a):T,...(q.f?[q.f.a]:[])],D=q.f?[]:[ordreAdverbe(T)].filter(Boolean);
  if(D.some(x=>normT(x)===v||plene(v,x)))return{ok:true,adv:true,att:D[0]};
  if(R.some(x=>memeSon(v,x)&&!autreMot(v,x)))return{ok:true,son:true};
  if(D.some(x=>memeSon(v,x)&&!autreMot(v,x)))return{ok:true,son:true,adv:true,att:D[0]};
}
const SON_T='✓ Juste, avec une faute d’orthographe';
