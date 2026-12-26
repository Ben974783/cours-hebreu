/* Recherche : les entrées identiques (même hébreu vocalisé, au vav près, et même traduction) sont montrées une seule fois, avec toutes
   leurs sources. Rien n'est fusionné dans les données : identifiants et progression restent ; sens, genres et formes différents restent séparés. */
const lexCle=it=>it.he.normalize('NFD').replace(/\u05d5\u05b9/g,'\u05b9').replace(/[^\u05b0-\u05c7\u05d0-\u05ea ]/g,'').trim()+'|'+nrm(it.fr);
function lexGroupes(ids){const m=new Map();ids.forEach(id=>{const k=lexCle(ITEMS[id]);if(!m.has(k))m.set(k,[]);m.get(k).push(id)});
  /* l'entrée déjà travaillée représente le groupe : sa progression reste visible */
  return[...m.values()].map(g=>g.sort((a,b)=>!!S.items[b]-!!S.items[a]))}
function lexRang(g){if(g.length<2)return itemRow(g[0]);const s=[...new Set(g.map(i=>srcLabel(ITEMS[i])).filter(Boolean))];
  return itemRow(g[0])+(s.length>1?`<p class="muted small lex-src">Aussi vu dans : ${esc(s.slice(1).join(' · '))}</p>`:'')}
