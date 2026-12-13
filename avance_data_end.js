/* Fin des données Avancé : leçons à venir, PDF originaux (les 20 PDF sont lisibles dès maintenant). */
const AVANCE_TITLES=['Licenciement','Hypocrite','Réseaux sociaux','Collaboration','L’État d’Israël','La société israélienne','Travail et gagne-pain','Bloqué dans l’ascenseur','Femme de courage','Conscription','Une action / un verbe','Fils aîné','Maudits voleurs','La violence','Irresponsable','Affronter les problèmes','Pluie torrentielle','Ne jugez pas trop vite','Douleurs d’enfer','Crèm-Bo'];
for(let n=1;n<=20;n++)if(!INTERA.some(l=>l.n===n))INTERA.push({id:'ia'+n,n,title:AVANCE_TITLES[n-1],he:'',soon:true});
INTERA.sort((a,b)=>a.n-b.n);
INTERA.forEach(L=>{L.lv='avance';L.text=L.text||[];L.words=L.words||[];L.phrases=L.phrases||[];L.fills=L.fills||[];L.qs=L.qs||[];L.trad=L.trad||[];PDFS[300+L.n]='pdf/avance-'+String(L.n).padStart(2,'0')+'.pdf'});
