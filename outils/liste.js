/* Écrit la liste des scripts dans index.html et la liste des fichiers critiques dans sw.js, avec le numéro de version de version.js.
   Usage : node outils/liste.js */
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(R,f),'utf8'),wr=(f,t)=>fs.writeFileSync(path.join(R,f),t);
const V=/n:'(\d+)'/.exec(rd('version.js'))[1],{FILES}=require('./packs_liste.js');
/* taille réelle de chaque PDF, en kilo-octets : clé = numéro dans PDFS */
const KO={};[['lecon',0],['inter',100],['plus',200],['avance',300]].forEach(([p,b])=>fs.readdirSync(path.join(R,'pdf')).filter(f=>f.startsWith(p+'-')).forEach(f=>{KO[b+ +/(\d+)\.pdf$/.exec(f)[1]]=Math.round(fs.statSync(path.join(R,'pdf',f)).size/1000)}));
wr('pdf_tailles.js','/* Généré par outils/liste.js : taille des PDF en kilo-octets */\nconst PDF_KO='+JSON.stringify(KO)+';\n');
/* ordre de chargement : données de base, outils, écrans, puis app.js en dernier */
const SCRIPTS=['version.js','data.js','niveaux_meta.js','packs.js','themes.js','dico_conj.js','dico_plus.js','dico.js','verbes_gen.js','pdfview.js','debutant.js','inter.js','pdf_tailles.js','offline.js','centre.js','videos.js','niveaux.js','ateliers_data1.js','ateliers_data2.js','ateliers_data3.js','ateliers.js','ui.js','scenes.js','prof_scenes.js','prof_ia.js','prof_voix.js','prof_ecrit.js','prof_libre.js','prof_situations.js','prononcer.js','prof.js','phonetique.js','pedago.js','seances.js','conjug.js','reponses.js','base.js','audio.js','revision.js','questions.js','exercices.js','pages.js','reglages.js','app.js'].filter(f=>fs.existsSync(path.join(R,f)));
let h=rd('index.html').replace(/(<script src="[^"]+"><\/script>\n)+/,SCRIPTS.map(s=>`<script src="${s}?v=${V}"></script>\n`).join('')).replace(/href="(style|design)\.css(\?v=\d+)?"/g,`href="$1.css?v=${V}"`);wr('index.html',h);
const CRIT=['index.html','style.css','design.css',...SCRIPTS,...Object.values(FILES).flat(),'prof-micro.js','manifest.webmanifest'];
wr('sw.js',rd('sw.js').replace(/const V='\d+'/,`const V='${V}'`).replace(/const CORE=\[[\s\S]*?\];/,`const CORE=[${CRIT.map(x=>`'${x}'`).join(',')}];`));
console.log('version',V,'·',SCRIPTS.length,'scripts au démarrage ·',CRIT.length,'fichiers critiques');
