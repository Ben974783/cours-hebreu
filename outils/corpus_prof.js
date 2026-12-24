/* Corpus de référence du coach (V91). Construit UNIQUEMENT à partir des phrases du cours : la référence de chaque cas est l'entrée du cours.
   Les phrases fautives sont obtenues par une transformation mécanique ; la réponse attendue est la phrase d'origine.
   Usage : node outils/corpus_prof.js [url]  → tests/corpus_prof.json */
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{const b=await chromium.launch(),c=await b.newContext({serviceWorkers:'block'}),p=await c.newPage();await p.goto(URL);await p.waitForTimeout(500);
const cas=await p.evaluate(async()=>{await packLoad(PACK_ALL.concat('conj','ateliers','voix'));
const nu=s=>strip(s).replace(/\s+/g,' ').trim(),mots=s=>nu(s).replace(/[.!?,…]+$/,'').split(' ');
/* phrases complètes, confirmées, sans variante entre parenthèses ni barre oblique */
const P=Object.entries(ITEMS).filter(([id,x])=>x.kind==='phrase'&&!x.nv&&!/[\/()\[\]_…–—:;«»"·]|\.\.\./.test(x.he)&&mots(x.he).length>=3&&mots(x.he).length<=9).sort((a,b)=>a[0]<b[0]?-1:1);
/* écartées à la relecture : formulation du cours qui semble douteuse, à faire vérifier (docs/FIABILITE_LINGUISTIQUE_IA.md) */
const out=[],vu=new Set(['המורים על שלושה הסוסים שיגיעו ראשונים']);
/* n cas au plus, répartis sur tout le cours */
const prend=(cat,n,f)=>{const l=P.map(([id,x])=>{const r=f(x,mots(x.he));return r&&!vu.has(nu(x.he))?[id,x,r]:null}).filter(Boolean),pas=Math.max(1,l.length/n);
  for(let i=0;i<l.length&&out.filter(o=>o.cat===cat).length<n;i+=pas){const[id,x,r]=l[Math.floor(i)];if(vu.has(nu(x.he)))continue;vu.add(nu(x.he));out.push(Object.assign({cat,ref:id,source:srcLabel(x),fr:x.fr,reference:x.he},r))}};
const juste=(e)=>({entree:e,attendu:'aucune'}),faute=(e,x)=>({entree:e,attendu:'correction',juste:x.join(' ')});
/* — erreurs — */
const DEUX={'שני':'שתי','שתי':'שני'},NB={'שלושה':'שלוש','שלוש':'שלושה','ארבעה':'ארבע','ארבע':'ארבעה','חמישה':'חמש','חמש':'חמישה','שישה':'שש','שש':'שישה','שבעה':'שבע','שבע':'שבעה','תשעה':'תשע','תשע':'תשעה'};
prend('accord du nombre',30,(x,m)=>{const i=m.findIndex((w,k)=>(DEUX[w]||NB[w])&&m[k+1]&&!/^עשרה?$/.test(m[k+1])&&m[k-1]!=='יום'&&m[k-1]!=='בשעה'&&m[k+1]!=='וחצי'&&m[k+1][0]!=='ה'&&/(ים|ות)$/.test(m[k+1]));if(i<0||pfNombres(x.he).length)return;const e=m.slice();e[i]=DEUX[m[i]]||NB[m[i]];return faute(e.join(' '),m)});
prend('אֶת oublié devant un complément défini',35,(x,m)=>{const i=m.findIndex((w,k)=>w==='את'&&k>0&&m[k+1]&&m[k+1][0]==='ה'&&!/^(הכל|הכול|הרבה)$/.test(m[k+1])&&/^(אני|הוא|היא|אנחנו|אתם|הם|הן)$/.test(m[0]));if(i<0)return;const e=m.slice();e.splice(i,1);return faute(e.join(' '),m)});
prend('accord sujet pluriel / verbe',20,(x,m)=>/^(אנחנו|הם)$/.test(m[0])&&/ים$/.test(m[1])&&faute(['הוא'].concat(m.slice(1)).join(' '),m));
/* pas de transformation de la négation : déplacer לא donne souvent une autre phrase correcte */
prend('genre du sujet et du verbe',30,(x,m)=>{const v=x.he.trim().split(/\s+/)[1]||'';if(m[0]==='הוא'&&/[^הת]$/.test(m[1])&&/[\u05b9\u05b5]/.test(v))return faute(['היא'].concat(m.slice(1)).join(' '),m);
  if(m[0]==='היא'&&/(ה|ת)$/.test(m[1])&&/(\u05b8ה|\u05b6ת)[.!?,]*$/.test(v.normalize('NFC')))return faute(['הוא'].concat(m.slice(1)).join(' '),m)});
/* — phrases correctes — */
prend('correcte avec un nombre',15,(x,m)=>m.some(w=>DEUX[w]||NB[w])&&juste(m.join(' ')));
prend('correcte avec אֶת',15,(x,m)=>m.includes('את')&&juste(m.join(' ')));
prend('correcte avec négation',15,(x,m)=>m.includes('לא')&&juste(m.join(' ')));
prend('correcte, sans voyelles',30,(x,m)=>juste(m.join(' ')));
prend('correcte, avec voyelles',10,x=>juste(x.he.trim()));
/* — variantes acceptables — */
prend('variante : pronom omis au passé',12,(x,m)=>(m[0]==='אני'&&/תי$/.test(m[1])||m[0]==='אנחנו'&&/נו$/.test(m[1]))&&juste(m.slice(1).join(' ')));
/* — transcriptions douteuses : on attend de la prudence, aucune correction comptée — */
prend('transcription incertaine : chiffre',8,(x,m)=>m.length>=4&&{entree:['3'].concat(m.slice(1)).join(' '),attendu:'prudence'});
prend('transcription incertaine : bruit',8,(x,m)=>m.length>=4&&{entree:m.slice(0,2).join(' ')+' ㅋ obrigado',attendu:'prudence'});
/* cas signalé par l'utilisateur */
const K='יש לי שתי אחיות';['יש לי שני אחות','יש לי שתי אחות','יש לי שני אחיות'].forEach(e=>out.push({cat:'cas signalé : deux sœurs',ref:null,source:'Cas signalé (mission V91)',fr:'J’ai deux sœurs',reference:'יֵשׁ לִי שְׁתֵּי אֲחָיוֹת',entree:e,attendu:'correction',juste:K}));
out.push({cat:'cas signalé : deux sœurs',ref:null,source:'Cas signalé (mission V91)',fr:'J’ai deux sœurs',reference:'יֵשׁ לִי שְׁתֵּי אֲחָיוֹת',entree:K,attendu:'aucune'});
return out.map((o,i)=>Object.assign({id:'c'+String(i+1).padStart(3,'0')},o))});
fs.writeFileSync(path.join(__dirname,'..','tests','corpus_prof.json'),'[\n'+cas.map(x=>JSON.stringify(x)).join(',\n')+'\n]\n');
const n={};cas.forEach(x=>n[x.cat]=(n[x.cat]||0)+1);console.log(cas.length,n);await b.close()})();
