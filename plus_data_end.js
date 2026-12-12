/* Fin des données Intermédiaire plus : leçons à venir, PDF originaux. Chargé après tous les plus_data*.js */
for(let n=1;n<=50;n++)if(!INTERP.some(l=>l.n===n))INTERP.push({id:'ip'+n,n,title:'Leçon '+n+' · en préparation',he:'',soon:true});
INTERP.sort((a,b)=>a.n-b.n);
INTERP.forEach(L=>{L.lv='plus';L.text=L.text||[];L.words=L.words||[];L.phrases=L.phrases||[];L.fills=L.fills||[];L.qs=L.qs||[];L.trad=L.trad||[];if(!L.soon)PDFS[200+L.n]='pdf/plus-'+String(L.n).padStart(2,'0')+'.pdf'});
