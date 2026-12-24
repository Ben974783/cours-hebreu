/* Filtre de détection linguistique, réutilisable (V89). Sans navigateur : node tests/qualite_linguistique.js
   --ref  : réécrit la liste des doublons connus (tests/ref_doublons.json), à ne faire qu’après examen.
   Ce test détecte des anomalies ; il ne prouve PAS que le corpus est juste. */
const fs=require('fs'),path=require('path'),vm=require('vm');const R=path.join(__dirname,'..'),lire=f=>fs.readFileSync(path.join(R,f),'utf8');
let ko=0;const t=(n,l)=>{if(l.length)ko++;console.log((l.length?'ÉCHEC ':'OK   ')+n+(l.length?' · '+l.length+' : '+l.slice(0,8).join(' | '):''))};
const ctx={};vm.createContext(ctx);
for(const f of ['data.js','fiches1.js','fiches2.js','fiches3.js','fiches_pro.js'])vm.runInContext(lire(f),ctx,{filename:f});
const items=vm.runInContext('FICHES',ctx).flatMap(F=>F.sections.flatMap((s,si)=>s.items.map((it,j)=>({...it,id:it.id||F.id+'-'+si+'-'+j}))));
const N=s=>String(s).normalize('NFC'),nu=s=>N(s).replace(/[\u0591-\u05c7]/g,'');
console.log(items.length+' entrées de fiches contrôlées');
t('fiches complètes (français et hébreu)',items.filter(x=>!String(x.fr||'').trim()||!/[א-ת]/.test(x.he||'')).map(x=>x.id));
const vus=new Set(),dbl=[];items.forEach(x=>{if(vus.has(x.id))dbl.push(x.id);vus.add(x.id)});t('identifiants uniques',dbl);
const sources=fs.readdirSync(R).filter(f=>f.endsWith('.js')&&!/^(sw|pdf)/.test(f));
const cherche=re=>sources.flatMap(f=>{const s=lire(f),m=s.match(re);return m?[f+' '+JSON.stringify(s.substr(Math.max(0,s.search(re)-20),50))]:[]});
/* les fichiers de code peuvent nommer ces caractères pour les filtrer : on ne contrôle que les données */
const donnees=sources.filter(f=>/^(data|fiches|inter_data|plus_data|avance_data|ateliers_data|pro_data|dico_plus)/.test(f));
const dans=(re)=>donnees.flatMap(f=>{const s=lire(f),i=s.search(re);return i<0?[]:[f+' '+JSON.stringify(s.substr(Math.max(0,i-20),50))]});
t('aucun caractère abîmé ni mojibake',dans(/\ufffd|Ã[©¨ª ]|â€/));
t('aucun caractère invisible ou de présentation hébraïque',dans(/[\u200b\u200c\u2028\u202a-\u202e\ufeff\ufb1d-\ufb4f]/));
t('aucune voyelle placée après le geresh',dans(/['’׳][\u05b0-\u05bc]/));
t('aucun dagesh sur ע ou ח',dans(/[עח][\u05b0-\u05bb\u05c1\u05c2]*\u05bc/));
const ref=require('./ref_qualite.json'),par=Object.fromEntries(items.map(x=>[x.id,x]));
t('corrections V89 conservées ('+Object.keys(ref.fiches).length+' fiches)',Object.entries(ref.fiches).flatMap(([id,c])=>Object.entries(c).filter(([k,v])=>!par[id]||N(par[id][k]||'')!==N(v)).map(([k])=>id+' '+k)));
const re=new RegExp('(?<!\\p{L})('+ref.fautes.join('|')+')s?(?!\\p{L})','u');
t('aucune faute française déjà corrigée',items.filter(x=>re.test(x.fr)).map(x=>x.id+' '+x.fr));
t('accords annoncés (féminin ou masculin pluriel) conformes à l’hébreu',items.filter(x=>/\(féminin pluriel\)/.test(x.fr)&&!/ות$/.test(nu(x.he))||/\(masculin pluriel\)/.test(x.fr)&&!/ים$/.test(nu(x.he))).map(x=>x.id+' '+x.he));
/* doublons contradictoires : même français, mêmes consonnes, vocalisation différente */
const G={};items.filter(x=>x.he&&/[\u05b0-\u05bb]/.test(x.he)).forEach(x=>{const k=x.fr.trim().toLowerCase()+' § '+nu(x.he);(G[k]=G[k]||new Set()).add(N(x.he))});
const contra=Object.entries(G).filter(([,v])=>v.size>1).map(([k,v])=>k+' § '+[...v].sort().join(' / ')).sort();
const F=path.join(__dirname,'ref_doublons.json');
if(process.argv.includes('--ref'))fs.writeFileSync(F,JSON.stringify(contra,null,0));
const connus=new Set(JSON.parse(fs.readFileSync(F,'utf8')));
t('aucune nouvelle vocalisation contradictoire ('+contra.length+' connues, à examiner)',contra.filter(k=>!connus.has(k)));
console.log(ko?ko+' ÉCHEC(S)':'filtre linguistique : aucune anomalie nouvelle');process.exit(ko?1:0);
