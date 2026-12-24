/* ========== QUESTIONS ========== */
const normTxt=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\u0590-\u05ff]+/g,' ').trim();
/* Sens d’une traduction : chaque partie séparée par , ; / « ou », sans les notes entre parenthèses ni l’article initial */
const glossParts=fr=>String(fr||'').replace(/\([^)]*\)/g,' ').split(/[,;\/]| ou | – /).map(p=>normTxt(p).replace(/^(le|la|les|l|un|une|des|du|de|se|s|d)\s+/,'').trim()).filter(Boolean);
const sameSense=(a,b)=>{const A=new Set(glossParts(a));return glossParts(b).some(p=>A.has(p))};
/* Un distracteur n’est jamais une autre bonne réponse : ni même sens, ni même mot hébreu (homographe, même son), ni même texte */
/* mots par leçon ou fiche, et mots sans formes de verbe : calculés une fois, refaits quand un contenu arrive */
let _PS=null;function parSrc(){const n=ITN;if(!_PS||_PS.n!==n){const m=new Map(),mots=[];for(const id in ITEMS){const x=ITEMS[id];let l=m.get(x.src);if(!l)m.set(x.src,l=[]);l.push(x);if(x.kind!=='verb')mots.push(x)}/* toutes les traductions d’un même mot hébreu (voyelles comprises), toutes fiches confondues ; découpées seulement à la demande, pour ne pas ralentir le programme du jour */
  const sens=new Map();for(const id in ITEMS){const x=ITEMS[id];let l=sens.get(x.he);if(!l)sens.set(x.he,l=[]);l.push(x.fr)}_PS={n,m,mots,sens}}return _PS}
/* 200 mots au hasard suffisent pour trouver trois propositions ; on ne mélange plus tout le vocabulaire à chaque question */
const tire=a=>{if(a.length<=200)return shuffle(a);const o=[],s=new Set();while(o.length<200){const i=Math.floor(Math.random()*a.length);if(!s.has(i)){s.add(i);o.push(a[i])}}return o};
function distract(item,pool,field,n=3){
  const seen=new Set([normTxt(item.fr)]),seenH=new Set([normT(item.he)]);const out=[];
  const SENS=parSrc().sens,cible=glossParts(item.fr),autre=he=>(SENS.get(he)||[]).some(fr=>glossParts(fr).some(p=>cible.includes(p)));
  for(const x of tire(pool)){if(x.nv)continue;const k=normTxt(x.fr),h=normT(x.he);
    if(x.id===item.id||seen.has(k)||seenH.has(h)||out.some(y=>sameSense(y.fr,x.fr))||sameSense(x.fr,item.fr)||autre(x.he))continue;
    seen.add(k);seenH.add(h);out.push(x);if(out.length===n)break}
  return out}
function poolFor(item){
  let p=parSrc().m.get(item.src)||[];
  if(item.kind==='verb')p=p.filter(x=>x.kind==='verb'&&x.fr.split(' · ')[0]===item.fr.split(' · ')[0]);
  else p=p.filter(x=>x.kind!=='verb');
  {const q=p.filter(x=>(x.kind==='phrase')===(item.kind==='phrase'));if(q.length>=4)p=q}
  if(distract(item,p,'fr').length<3)p=parSrc().mots;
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
  const items=shuffle(ids.filter(sure)).slice(0,n).map(id=>ITEMS[id]);const qs=[];
  items.forEach((it,i)=>{qs.push(mkQ(it));if(i%6===5){const w=items.slice(i-4,i+1).filter(x=>x.kind!=='verb');if(w.length>=4)qs.push(mkMatch(w.slice(0,5)))}});
  return qs}
