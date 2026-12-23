/* Vidéos explicatives par leçon : [identifiant YouTube, titre, langue]. Sélection trouvée sur YouTube (liens externes, connexion nécessaire).
   Les leçons sans vidéo précise proposent une recherche YouTube sur leur thème. */
const YT_PL='playlist:';
const _V={
 aleph:[YT_PL+'PLbyknJwpHKAhCEu54TPr-il5kWo_c3E4f','Aleph Beth : apprendre l’alphabet hébreu (liste de lecture)','fr'],
 paal_p:['9UcNfK9Qduo','Les verbes de la forme PAAL au passé','fr'],
 paal_f:['uwNFr2Md2HQ','Les verbes de la forme PAAL au futur','fr'],
 etre_p:['Gf8ClgmtSeE','Le verbe être au passé','fr'],
 etre_f:['mb9lhe8DUH4','Le verbe être au futur en hébreu','fr'],
 avoir_p:['KzR2joYDl7s','Le verbe avoir au passé','fr'],
 avoir:['ZoXcy0DbiCQ','Le verbe « avoir » n’existe pas en hébreu','fr'],
 avoir2:['wDT8oZc6qoA','Le verbe avoir en hébreu : יש לי / אין לי','fr'],
 prep:['USEGINUtBKw','Déclinaison de la préposition עם (avec)','fr'],
 nombres:['Q3TNnZmOuGc','Apprendre l’hébreu : les nombres','fr'],
 nombres2:['HaIwThz9rcU','Les chiffres et les nombres en hébreu, partie 3 (20-100)','fr'],
 nombres3:['CLVR5muAbck','Les chiffres et les nombres en hébreu, partie 4 (100-1000)','fr'],
 poss:['x8qo6VSSOCs','Les pronoms possessifs en hébreu : שלי / שלך','fr'],
 poss2:['Ffq1Jp0O1yA','Les adjectifs possessifs','fr'],
 racine:['SLPdTMGKS3o','Les racines des mots en hébreu : שׁוֹרֶשׁ','fr'],
 heure:['YTi7anSZzbI','Dire l’heure en hébreu','fr'],
 heure2:['2fWTncSIp-o','Le Lab : l’horloge en hébreu','fr'],
 couleurs:['goCLMn7bpSc','Apprendre les couleurs en hébreu','fr'],
 resto:['Cqs4Ht332_w','Au restaurant (A cours d’hébreu)','fr'],
 resto2:['YIxkU6KqvBA','Vocabulaire de restaurant en hébreu','fr'],
 comp:['osBurur2-W8','Comprendre le comparatif en hébreu','fr'],
 smikhut:['GwM08hWzP-A','Qu’est-ce que l’état construit ?','fr'],
 quest:['Q_MTW-sBRGQ','Leçon 15 : poser des questions (extrait)','fr'],
 quest2:['v4gGH1mSgdg','Mots interrogatifs מה / מי','fr'],
 devoir:['2H3HrvOjdaM','Leçon 17 : je peux ou je dois ? (extrait)','fr'],
 tsarikh:['_ZtcdlrIjpE','Le verbe צריך (avoir besoin, devoir)','fr'],
 pres_piel:['cD4b_4HELtU','Conjuguer un verbe à la forme PIEL au présent','fr'],
 pres_nifal:['6CUuAhDU4Us','Conjuguer un verbe à la forme NIF’AL au présent','fr'],
 pres_hifil:['boO6JvScLzs','Conjuguer un verbe à la forme HIFIL au présent','fr'],
 piel_p:['T4pDfX13nFw','Les verbes de la forme PIEL au passé','fr'],
 hifil_p:['t-Yq7TmpTAU','Les verbes de la forme HIFIL au passé','fr'],
 hitp_p:['yMt6-rgtMi0','Les verbes de la forme HITPAEL au passé','fr'],
 nifal_p:['07YP14tx3yo','Niphal perfect (le passé du Nif’al)','en'],
 fut_piel:['8ld_Lwnqd9E','The Piel Future Tense','en'],
 fut_hifil:['5pf9_iCfWDU','Hifil au futur et à l’impératif','en'],
 hitpael:['QfGfAQ9oE9Q','How to Use the Hitpael','en'],
 imper:['vXJ3ucE0kcs','Give Orders in Hebrew (impératif)','en'],
 she:['LF3oFgMjuKU','La conjonction « she » (שֶׁ)','en'],
 pual:['Ojl-PiCgJMo','What is the Pual ?','en'],
 hufal:['XMiFDoZN7Jk','The Hophal','en'],
 nom:['IdxS2O26ht8','10 noms qui ont un pluriel irrégulier','fr'],
 conj:['gaSGGoGag7E','La conjonction de coordination וְ אוֹ','fr'],
 et:['HD5wQ1f6iu4','Hebrew Grammar : comment utiliser « et » (אֶת)','en']
};
const VIDEOS={
 d1:[['-UGyUHHrPY8','Apprendre à lire en hébreu : premières lettres et mots','fr']],
 d2:[['GExghRKhRDI','Les voyelles en hébreu (nékoudot)','fr']],
 d3:[['Bt2wCMDoXGs','Apprendre l’alphabet hébreu (partie 1)','fr'],_V.aleph],
 d4:[_V.aleph],d5:[_V.aleph],d6:[_V.aleph],d7:[_V.aleph],
 d8:[['aw2kHu_XijY','Les salutations en hébreu pour chaque moment de la journée','fr']],
 d9:[['0jGJXBYaq7Q','Mishpacha : dire famille en hébreu','en']],
 d10:[['nFpFj9dZXRw','Vocabulaire en hébreu : les meubles (Oulpan Millangues)','fr']],
 l1:[['yxgz8aUF8N8','Pronoms personnels : les essentiels (A cours d’hébreu)','fr'],['uhmuem3Skaw','Leçon 1 : cap sur les pronoms personnels (faux débutants)','fr']],
 l2:[['EJOaMaq_om4','Les présentatifs זה / זאת / אלה','fr']],
 l4:[['5MmdhCWb7ZI','Leçon 4 : adjectivement vôtre (extrait)','fr'],['WDKYqek7G6k','Un nom est-il masculin ou féminin ?','fr']],
 l5:[['yRMxdSoMdgo','Yesh et Eyn au présent','en']],
 l7:[['EJOaMaq_om4','Les présentatifs זה / זאת / אלה','fr']],
 l8:[_V.avoir,_V.avoir2],
 l10:[_V.et],
 l12:[_V.pres_piel,_V.pres_nifal,_V.pres_hifil],
 l15:[_V.quest,_V.quest2],
 l16:[['LTwm6gbFY90','4 phrases utiles pour se présenter en hébreu','fr']],
 l17:[_V.devoir,_V.tsarikh],
 l19:[_V.nombres],l23:[_V.nombres2,_V.nombres3],l24:[_V.nombres3,_V.nombres],
 l26:[_V.poss,_V.poss2],l27:[_V.poss2,_V.poss],
 l29:[_V.smikhut],
 l33:[_V.tsarikh],
 l38:[_V.comp],l39:[_V.comp],
 l40:[_V.prep],l41:[_V.resto,_V.resto2],l43:[_V.prep],
 l45:[_V.paal_p],l48:[_V.paal_p],
 i1:[['KGD1I-tTeMw','Leçon 1 – partie 1 – niveau intermédiaire','fr']],
 i2:[['M3OeNQZoSCo','Leçon 1 intermédiaires : il s’en moque (cours gratuit)','fr']],
 i5:[_V.racine],i6:[_V.etre_p],i7:[_V.paal_p],i8:[_V.avoir_p],
 i11:[['nFpFj9dZXRw','Les meubles (Oulpan Millangues)','fr']],
 i18:[_V.piel_p],i22:[_V.heure,_V.heure2],i26:[_V.nifal_p],
 i28:[_V.prep],i29:[_V.prep],i32:[_V.couleurs],i38:[_V.hifil_p],i44:[_V.hitp_p],i48:[_V.paal_p],
 ip2:[_V.paal_f],ip4:[_V.paal_f],ip6:[_V.etre_f],ip7:[['F0rKXnONDq0','Le verbe avoir en hébreu','fr']],ip10:[_V.paal_f],
 ip12:[_V.nom],ip14:[_V.fut_piel],ip16:[_V.fut_piel],ip18:[_V.imper],ip20:[_V.fut_piel],
 ip24:[['Bw2Ak6QbcP0','Piel et niphal à l’inaccompli','en']],ip26:[_V.she],ip28:[_V.hitpael],ip30:[_V.fut_hifil],
 ip35:[_V.pual],ip39:[_V.hufal],ip44:[_V.conj],ip46:[_V.conj]
};
const VID_LV={
 plus:[['-fdNcxbRooA','Aperçu du niveau intermédiaire plus (A cours d’hébreu)','fr']],
 avance:[['iLmFb-YmA98','Cours d’hébreu pour les avancés (A cours d’hébreu)','fr']]
};
const vidUrl=v=>String(v[0]).startsWith(YT_PL)?'https://www.youtube.com/playlist?list='+v[0].slice(YT_PL.length):'https://www.youtube.com/watch?v='+v[0];
const vidSearch=t=>'https://www.youtube.com/results?search_query='+encodeURIComponent('apprendre l’hébreu '+String(t).replace(/<[^>]+>/g,'').replace(/[«»()\d]/g,' ').replace(/\s+/g,' ').trim());
function vidCard(id,title){
  const lv=/^ia\d/.test(id)?'avance':/^ip\d/.test(id)?'plus':'';
  let l=(VIDEOS[id]||[]).slice();const exact=l.length>0;
  const ex=l.map(v=>`<a class="vid-l" href="${vidUrl(v)}" target="_blank" rel="noopener noreferrer"><span class="vid-p" aria-hidden="true">▶</span><span class="grow"><b>${String(v[1]).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</b><br><span class="muted small">YouTube${v[2]==='en'?' · en anglais':''}</span></span><span class="chev" aria-hidden="true">›</span></a>`).join('');
  const gen=(!exact&&VID_LV[lv]?VID_LV[lv].map(v=>`<a class="vid-l" href="${vidUrl(v)}" target="_blank" rel="noopener noreferrer"><span class="vid-p" aria-hidden="true">▶</span><span class="grow"><b>${v[1]}</b><br><span class="muted small">YouTube · présentation du niveau</span></span><span class="chev" aria-hidden="true">›</span></a>`).join(''):'');
  return`${/^l\d/.test(id)?'':pfLesson(id)}<section class="card vid" aria-label="Vidéo explicative"><p class="eyebrow">Vidéo explicative</p>${ex}${gen}<a class="vid-l alt" href="${vidSearch(title)}" target="_blank" rel="noopener noreferrer"><span class="vid-p" aria-hidden="true">⌕</span><span class="grow"><b>${exact?'Chercher d’autres vidéos sur ce thème':'Trouver des vidéos sur ce thème'}</b><br><span class="muted small">Recherche YouTube · connexion nécessaire</span></span><span class="chev" aria-hidden="true">›</span></a></section>`}
