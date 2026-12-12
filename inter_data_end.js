/* Fin des données Intermédiaire : leçons à venir, PDF originaux, valeurs par défaut. Chargé après tous les inter_data*.js */
const INTER_PDF_N=n=>100+n;
for(let n=1;n<=30;n++)if(!INTER.some(l=>l.n===n))INTER.push({id:'i'+n,n,title:'Leçon '+n+' · en préparation',he:'',soon:true});
INTER.sort((a,b)=>a.n-b.n);
INTER.forEach(L=>{L.text=L.text||[];L.words=L.words||[];L.phrases=L.phrases||[];L.fills=L.fills||[];L.qs=L.qs||[];L.trad=L.trad||[];if(!L.soon)PDFS[INTER_PDF_N(L.n)]='pdf/inter-'+String(L.n).padStart(2,'0')+'.pdf'});
