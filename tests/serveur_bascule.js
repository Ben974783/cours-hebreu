/* Petit serveur local dont le dossier servi peut changer en cours de test : même adresse, donc même stockage et même service worker.
   extraire(ref) recrée dans un dossier temporaire les fichiers d'une version passée (git archive), sans toucher au dépôt. */
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process');
const ROOT=path.join(__dirname,'..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.woff2':'font/woff2','.pdf':'application/pdf'};
function extraire(ref){const d=fs.mkdtempSync(path.join(os.tmpdir(),'hq-'));
  const tar=path.join(d,'.v.tar');execFileSync('git',['-C',ROOT,'archive','--format=tar','-o',tar,ref,'--','.',':(exclude)*.pdf',':(exclude)tests',':(exclude)docs']);
  execFileSync('tar',['-xf',tar,'-C',d]);fs.unlinkSync(tar);return d}
function serveur(racine){let dir=racine;
  const s=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';
    const f=path.join(dir,p);if(!f.startsWith(dir+path.sep)){r.writeHead(403);return r.end()}
    fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream','cache-control':'no-cache'});r.end(b)})});
  return new Promise(ok=>s.listen(0,'127.0.0.1',()=>ok({url:'http://localhost:'+s.address().port+'/',bascule:d=>{dir=d},ferme:()=>new Promise(f=>{s.closeAllConnections();s.close(f)})})))}
module.exports={extraire,serveur,ROOT};
