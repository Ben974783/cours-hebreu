/* Seule bibliothèque embarquée : PDF.js (dossier lib/). Vérifie que les fichiers n'ont pas changé sans que ce soit déclaré,
   et, avec --avis, interroge la base publique OSV sur les failles connues de cette version.
   Usage : node outils/dependances.js [--avis]     node outils/dependances.js --ref  après une mise à jour voulue de lib/ */
const fs=require('fs'),path=require('path'),crypto=require('crypto');const R=path.join(__dirname,'..'),L=path.join(R,'lib'),F=path.join(L,'VERSIONS.json');
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(path.join(L,f))).digest('hex');
const fichiers=fs.readdirSync(L).filter(f=>f.endsWith('.mjs')).sort();
const version=(fs.readFileSync(path.join(L,'pdf.min.mjs'),'utf8').match(/pdfjsVersion = ([0-9.]+)/)||[])[1];
if(process.argv.includes('--ref'))fs.writeFileSync(F,JSON.stringify({paquet:'pdfjs-dist',version,sha256:Object.fromEntries(fichiers.map(f=>[f,sha(f)]))},null,1)+'\n');
const ref=JSON.parse(fs.readFileSync(F,'utf8'));let ko=0;
const t=(n,ok)=>{if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+n)};
t('PDF.js '+version+' : version déclarée',version===ref.version);
t('fichiers de lib/ identiques aux empreintes déclarées',JSON.stringify(fichiers)===JSON.stringify(Object.keys(ref.sha256))&&fichiers.every(f=>sha(f)===ref.sha256[f]));
t('lecteur PDF : évaluation de code désactivée',/isEvalSupported:\s*(false|!1)/.test(fs.readFileSync(path.join(R,'pdfview.js'),'utf8')));
(async()=>{if(process.argv.includes('--avis'))try{
    const r=await fetch('https://api.osv.dev/v1/query',{method:'POST',body:JSON.stringify({package:{name:ref.paquet,ecosystem:'npm'},version:ref.version})});
    if(!r.ok)throw new Error('réponse '+r.status);const v=(await r.json()).vulns||[];
    t('aucune faille publiée dans OSV pour '+ref.paquet+' '+ref.version+(v.length?' : '+v.map(x=>x.id).join(', '):''),!v.length)
  }catch(e){t('base OSV joignable ('+e.message+') : recherche de failles NON faite',false)}
  process.exit(ko?1:0)})();
