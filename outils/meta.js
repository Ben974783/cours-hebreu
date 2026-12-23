/* Fabrique « niveaux_meta.js » : l'en-tête léger (identifiant, numéro, titre) des leçons Intermédiaire, Intermédiaire plus et Avancé.
   L'application affiche l'accueil et les listes avec ce seul fichier ; le contenu complet est chargé à la demande (packs.js).
   À relancer après tout ajout ou changement de titre :  node outils/meta.js        Contrôle seul :  node outils/meta.js --check */
const fs=require('fs'),path=require('path'),vm=require('vm');const R=path.join(__dirname,'..');
const {FILES}=require('./packs_liste.js');
const ctx=vm.createContext({console});const run=f=>vm.runInContext(fs.readFileSync(path.join(R,f),'utf8'),ctx,{filename:f});
vm.runInContext('var PDFS={};var FICHES=[];const INTER=[],INTERP=[],INTERA=[];',ctx);
[...FILES.inter,...FILES.plus,...FILES.avance].forEach(run);
const pick=a=>a.map(l=>[l.id,l.n,l.title||'',l.he||'',l.sub||'',l.soon?1:0]);
const d=vm.runInContext('({inter:INTER,plus:INTERP,avance:INTERA,pdf:PDFS})',ctx);
const M={inter:pick(d.inter),plus:pick(d.plus),avance:pick(d.avance)};
const out=`/* FICHIER FABRIQUÉ par outils/meta.js : ne pas modifier à la main.
   En-têtes des leçons [identifiant, numéro, titre, titre hébreu, sous-titre, à venir] ; le contenu est chargé à la demande par packs.js. */
const INTER=[],INTERP=[],INTERA=[];
const NIV_META={\n${Object.entries(M).map(([k,v])=>k+':[\n'+v.map(x=>JSON.stringify(x)).join(',\n')+']').join(',\n')}};
const NIV_PDF=${JSON.stringify(d.pdf)};
Object.assign(PDFS,NIV_PDF);\n`;
const f=path.join(R,'niveaux_meta.js');
if(process.argv.includes('--check')){const ok=fs.readFileSync(f,'utf8')===out;console.log(ok?'niveaux_meta.js à jour':'niveaux_meta.js À REFAIRE : node outils/meta.js');process.exit(ok?0:1)}
fs.writeFileSync(f,out);console.log('niveaux_meta.js écrit',Object.values(M).map(x=>x.length).join('+'),'leçons,',out.length,'caractères');
