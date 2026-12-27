/* ========== AUJOURD'HUI ========== */
function todaySessions(){return S.hist.filter(h=>h.day===dayKey())}
const sigWord=id=>{const it=ITEMS[id];return it?it.he.split(' ')[0]:''};
function heroCard(o){
  return`<section class="hero-card ${o.cls||''}" aria-labelledby="hero-t"><div class="hero-art" aria-hidden="true"><span class="he" lang="he" dir="rtl">${esc(H(o.he||''))}</span></div>
  <div class="hero-body"><p class="eyebrow">${esc(o.eyebrow)}</p><h2 id="hero-t">${esc(o.title)}</h2>${o.text?`<p class="hero-text">${esc(o.text)}</p>`:''}${o.extra||''}${o.btn}${o.quiet||''}</div></section>`}
function reviewCard(primary){
  const d=due().length,nd=nextDue(),kn=knownIds().length;
  if(!kn)return'';
  if(d){const first=due().sort((a,b)=>S.items[a].d-S.items[b].d)[0];
    if(primary)return heroCard({eyebrow:'Révision du jour',title:'Réviser mes mots',he:sigWord(first),text:plural(d,'mot','mots')+' à revoir'+(d>15?' · séance de 15 mots maximum':'')+'.',btn:`<button class="btn" data-act="review">Réviser mes mots</button>`});
    return`<section class="card2 stack"><h2>Réviser mes mots</h2><p>${plural(d,'mot','mots')} à revoir aujourd’hui${d>15?' · séance de 15 mots maximum':''}.</p><button class="btn ghost" data-act="review">Réviser</button></section>`}
  return`<section class="card2 stack"><h2>Réviser mes mots</h2><p class="good-t">✓ Rien à réviser pour le moment.</p>${nd?`<p class="muted small">Prochaine révision : ${dayLabel(nd.day)} (${plural(nd.n,'mot','mots')}).</p>`:''}
    <button class="btn ghost" data-act="free">S’entraîner quand même</button><p class="muted small">Entraînement libre : une bonne réponse ne change pas les dates de révision, une erreur remet le mot à revoir.</p></section>`}
function lessonCard(L,label,primary,extra){
  const pl=placementOf(),pm=modOf(L.id);if(pl&&pm&&pm.n===pl.mod&&!S.done[L.id])extra='Point de départ conseillé · module '+pm.n;
  const obj=OBJ[L.id]?'Tu apprends à '+OBJ[L.id]+'.':L.sub;
  if(primary)return heroCard({eyebrow:extra||'Leçon suivante',title:'Leçon '+L.n+' · '+L.title,he:L.words[0]?L.words[0][0]:'',text:obj,btn:`<a class="btn" href="#/cours/${L.id}">${esc(label)}</a>`,extra:`<p class="meta">Grammaire, texte, vocabulaire, verbes, puis exercices.</p>`});
  return`<section class="card2 stack"><p class="eyebrow">${esc(extra||'Leçon suivante')}</p><h2>Leçon ${L.n} · ${esc(L.title)}</h2><p>${esc(obj)}</p><a class="btn ghost" href="#/cours/${L.id}">${esc(label)}</a></section>`}
function progressBlock(kn){
  const ss=todaySessions();
  return`<section class="progress" aria-labelledby="prog-t"><h2 id="prog-t" class="sr-only">Ma progression</h2><dl class="kpis kpis2"><div><dt>Série</dt><dd>${S.streak}<small>${S.streak>1?' jours':' jour'}</small></dd></div><div><dt>Mots vus</dt><dd>${kn}</dd></div></dl>
  <h3 class="sub-h2">Aujourd’hui</h3>${ss.length?`<ul class="errs">${ss.map(s=>`<li>${esc(s.label)} · ${s.pct} %</li>`).join('')}</ul>`:'<p class="muted small">Pas encore de séance terminée aujourd’hui.</p>'}
  <details class="help"><summary>Comprendre ces chiffres</summary><dl>
  <dt>Série</dt><dd>Jours de suite avec au moins une séance terminée. Elle augmente de 1 à ta première séance du jour et retombe à 1 si tu manques un jour.</dd>
  <dt>Mots vus</dt><dd>Mots rencontrés dans un exercice ou dans une leçon validée. Ce nombre ne baisse jamais.</dd>
  <dt>Objectif du jour</dt><dd>Terminer une séance jusqu’au bilan : leçon, test, révision ou fiche.</dd>
  <dt>Révision</dt><dd>Un mot réussi revient 1 jour, puis 3, 7 et 21 jours plus tard ; s’il est encore réussi sans la phonétique, 45, 90, puis 180 jours plus tard. Une erreur le remet à revoir tout de suite. Un jour manqué ne fait rien perdre.</dd>
  <dt>Palier d’un mot</dt><dd>« En cours » ou « Consolidé » (réussi plusieurs fois de suite). Il se voit dans Vocabulaire › Mes mots, séparément de l’échéance « À revoir ».</dd></dl></details></section>`}
/* ordre de l'accueil (V87) : reprendre, réviser, séance adaptée, apprendre, parler, progression, outils. Un seul bouton plein : la carte bleue. */
/* carte principale compacte : repère hébreu intégré, titre, une ligne de contexte, un bouton */
function tCard(o){
  return`<section class="tcard ${o.cls||''}" aria-labelledby="tc-t"><span class="tc-he he" lang="he" dir="rtl" aria-hidden="true">${esc(H(o.he||''))}</span>
  <p class="eyebrow">${esc(o.eyebrow)}</p><h2 id="tc-t">${esc(o.title)}</h2>${o.text?`<p class="tc-text">${esc(o.text)}</p>`:''}${o.extra||''}<div class="tc-act">${o.btn}</div></section>`}
/* carte « Apprendre avec Noa » : débuter par l'image ou par l'alphabet (la leçon à l'oral a sa propre carte) */
function rToday(){
  const kn=knownIds().length,n=sessionsToday(),d=due().length,nl=nextLesson(),ri=resumeInfo(),lp=lessonInProgress();
  const fresh0=!kn&&!Object.keys(S.done).length&&!S.resume&&!Object.keys(S.prog).length;
  const nd=nextDue(),hn=hardIds().length;
  let warn='',hero='',sec='';
  const heroCard=(t,sub,btn,he,extra)=>`<section class="hero-blue" aria-labelledby="hb-t"><div class="hb-row"><span class="hb-ic">${svgI('book')}</span><div class="grow"><h2 id="hb-t">${esc(t)}</h2><p class="hb-sub">${esc(sub)}</p></div>${he?`<span class="hb-he he" lang="he" dir="rtl" aria-hidden="true">${esc(H(he))}</span>`:''}</div>${btn}${extra||''}</section>`;
  lvSync(0);const lvNow=levelNow(),lvR=lvRec(),rs=lvR&&(lvR!=='faux'||lvR!==lvNow)?lvReprise(lvR):null;
  if(ri){const c=ri.ctx;const r=S.resume;const wd=r&&r.qs&&r.qs.map(q=>typeof q.item==='string'?q.item:null).find(Boolean);
    hero=heroCard('Reprendre l’exercice',c.label+' · '+ri.text,`<button class="btn hb-btn" data-act="resumeq">Continuer</button>`,sigWord(wd)||'',`<button class="linkbtn hb-link" data-act="drop">Abandonner cette séance</button>`)}
  else if(fresh0&&nl){const obj=OBJ[nl.id]?'Tu apprends à '+OBJ[nl.id]+'.':nl.sub;
    hero=heroCard('Commencer ma première leçon','Leçon '+nl.n+' · '+nl.title,`<a class="btn hb-btn" href="#/cours/${nl.id}">Commencer</a>`,nl.words[0]?nl.words[0][0]:'',`<p class="hb-note">${esc(obj)}</p>`)}
  else if(rs){hero=heroCard(lvR!==lvNow?'Prochaine étape recommandée':rs.lbl==='Reprendre'?'Reprendre ma leçon':'Continuer mon parcours',levelById(lvR).name+' · '+rs.line,`<a class="btn hb-btn" href="${rs.href}">${lvR!==lvNow?rs.lbl:'Continuer'}</a>`,'')}
  else if(lp&&(!nl||lp.id===nl.id)){const s0=(S.prog[lp.id]&&S.prog[lp.id].sec)||DEF_SEC;const sl=SECS.find(s=>s[0]===s0);
    hero=heroCard('Reprendre ma leçon','Leçon '+lp.n+' · '+lp.title+(sl&&s0!==DEF_SEC?' · '+sl[1]:''),`<a class="btn hb-btn" href="#/cours/${lp.id}/${s0}">Continuer</a>`,lp.words[0]?lp.words[0][0]:'')}
  else if(nl){const obj=OBJ[nl.id]?'Tu apprends à '+OBJ[nl.id]+'.':nl.sub;
    hero=heroCard(Object.keys(S.done).length?'Prochaine étape recommandée':'Leçon suivante','Leçon '+nl.n+' · '+nl.title,`<a class="btn hb-btn" href="#/cours/${nl.id}">Commencer la leçon ${nl.n}</a>`,nl.words[0]?nl.words[0][0]:'',`<p class="hb-note">${esc(obj)}</p>`)}
  else hero=heroCard('Toutes les leçons disponibles sont faites','Les modules suivants arrivent.',`<a class="btn hb-btn" href="#/cours">Voir les niveaux</a>`,'');
  /* avancement réel : la séance en pause, sinon les parties déjà lues de la leçon proposée */
  {let pc=null;if(ri){if(S.resume&&S.resume.qs&&S.resume.qs.length)pc=Math.round(100*(S.resume.i||0)/S.resume.qs.length)}
    else{const id=(/href="#\/cours\/(l\d+)/.exec(hero)||[])[1],L=id&&lessonById(id),p=id&&S.prog[id];if(L&&p&&p.seen&&p.seen.length){const sc=lessonSecs(L);pc=Math.round(100*sc.filter(t=>p.seen.includes(t[0])).length/sc.length)}}
    if(pc!==null)hero=hero.replace('</div></div>',`</div></div><div class="hb-prog"><span class="bar sm" role="img" aria-label="${pc} % parcourus"><i style="width:${pc}%"></i></span>${pc} %</div>`)}
  const dl=fresh0?null:lvDernier(lvR||lvNow||'faux');
  if(dl&&!ri&&!hero.includes('href="'+dl.href))hero+=`<a class="btn ghost lv-dern" href="${dl.href}">Reprendre ma dernière leçon<span class="muted small">Leçon ${dl.L.n} · ${esc(dl.L.title)}</span></a>`;
  const rev=!kn?'':d?`<section class="rev-card" aria-labelledby="rc-t"><span class="rc-ic">${svgI('rev')}</span><div class="grow"><h2 id="rc-t">Révision du jour</h2><p>${plural(d,'mot','mots')} à revoir${d>15?' · 15 par séance':''}</p></div><button class="btn small pill-btn" data-act="review">Commencer</button></section>`
    :`<section class="rev-card calm" aria-labelledby="rc-t"><span class="rc-ic">${svgI('check')}</span><div class="grow"><h2 id="rc-t">Révision du jour</h2><p>Rien à réviser${nd?` · prochaine ${dayLabel(nd.day)} (${plural(nd.n,'mot','mots')})`:''}</p></div></section>`;
  const lv=lvR||lvNow||'faux',L=levelById(lv),st=lvStats(L),pct=st.total?Math.round(100*st.done/st.total):0;
  const progCard=fresh0?'':`<a class="prog-card" href="#/reviser" aria-label="Voir ma progression : ${esc(L.name)}, ${pct} %"><div class="pc-h"><h2>Ta progression</h2><b class="pc-pct">${pct} %</b></div>
    <div class="bar good" role="img" aria-label="${st.done} leçons terminées sur ${st.total}"><i style="width:${pct}%"></i></div>
    <dl class="pc-stats"><div><dt>leçons terminées</dt><dd>${st.done}</dd></div><div><dt>mots vus</dt><dd>${kn}</dd></div><div><dt>ton niveau</dt><dd class="pc-lv">${esc(L.name)}</dd></div></dl></a>`;
  /* trois activités : apprendre, réviser, parler */
  const act=(href,ic,t,s,on)=>`<a class="act${on?' on':''}" href="${href}"><span class="act-ic">${svgI(ic)}</span><span class="act-t"><b>${t}</b><small>${s}</small></span></a>`;
  const acts=`<nav class="acts" aria-label="Activités">${act('#/cours','course','Apprendre',fresh0?'5 niveaux, à ton rythme':`${esc(L.name)}<br>${st.done} / ${st.total}`)}${act('#/reviser','rev','Réviser',d?plural(d,'mot','mots')+' à revoir':kn?'À jour ✓':'Après ta première leçon',d>0)}${act('#/libre','mic','Parler','Discussion libre, sur tout')}</nav>`;
  /* outils complémentaires : en dernier, une ligne chacun */
  const outils=`<section class="card home-o" aria-labelledby="ho-t"><h2 id="ho-t">Outils</h2><div class="ho-l">${[['dico','vocab','Dictionnaire'],['conjuguer','course','Conjuguer'],['prononcer','mic','Prononcer'],['pro','target','Hébreu pro'],['ateliers','book','Ateliers'],['competences','chart','Compétences']].map(x=>`<a href="#/${x[0]}"><span class="act-ic">${svgI(x[1])}</span>${x[2]}</a>`).join('')}</div></section>`;
  if(kn)sec+=`<button class="linkbtn" data-act="free">Entraînement libre</button>${hn>=3?` · <button class="linkbtn" data-act="hard">Mes mots difficiles (${hn})</button>`:''}`;
  if(fresh0)sec+=`<a class="linkbtn" href="#/niveaux/test">Trouver mon niveau</a> · <label class="linkbtn filebtn">Déjà une sauvegarde ? Restaurer<input type="file" id="imp" accept="application/json,.json" hidden></label>`;
  else{if(bkDue()||!bkGet()&&kn)sec+=`<a class="sline${bkDue()?'':' calm'}" href="#/sauvegardes"><span>Sauvegarder ma progression</span><b>${bkGet()?'Dernière il y a plus de 2 semaines':'Jamais sauvegardée'}</b><span class="chev" aria-hidden="true">›</span></a>`;
    if(!pfCfg())sec+=`<a class="sline calm" href="#/cle"><span>Prof IA non configuré sur cet appareil</span><b>Facultatif</b><span class="chev" aria-hidden="true">›</span></a>`}
  return`<header class="appbar home"><div class="ab-row"><p class="ab-brand">Hébreu au quotidien</p><a class="ab-set" href="#/reglages" aria-label="Réglages">${svgI('set')}</a></div></header>
  <div class="home stack">${warn}${PROFIL?typeof syPuce==='function'?syPuce():'<a class="sy-puce" id="sy-ind" href="#/sync">Synchronisation</a>':''}<div class="greet"><h1><span>Shalom !</span> <span class="he pf-sh" lang="he" dir="rtl" aria-hidden="true">${esc(H('שָׁלוֹם'))}</span></h1><p class="muted">${n?'<span class="pill good">✓ Objectif du jour atteint</span> Tu peux t’arrêter là, la suite est facultative.':'Continue ton apprentissage de l’hébreu à ton rythme.'}</p></div>
  <div class="h-top"><div class="h-go">${hero}</div>${noaVedette()}</div><div class="h-a">${lvRestantes()}${lvTableau()}${rev}</div><div class="h-b">${kn?pedDurees():''}${acts}${pfHome()}${progCard}${outils}</div>${sec?`<div class="tsec">${sec}</div>`:''}</div>`}

/* ========== COURS ========== */
const openMods=new Set();
function rCourse(){
  const nl=nextLesson();const cur=nl?modOf(nl.id):null;const lp=lessonInProgress()||nl;
  let h=`<div class="top"><a class="back" href="#/cours">‹ Niveaux</a><h1>Faux débutant</h1></div><div class="stack">`+lvBandeau('faux');
  {const pl=placementOf();if(pl)h+=`<p class="note-gen">Point de départ conseillé par le test : <b>module ${pl.mod}</b>. Les modules précédents restent consultables ; ils ne sont pas marqués comme terminés.</p>`}
  const liste=lvListe('faux'),dern=lvDernier('faux');h+=lvSuivi('faux')+liste;
  if(!liste){MODULES.filter(m=>m.test&&modDone(m)&&!S.done['test'+m.n]).forEach(m=>{h+=`<button class="card cur" data-act="test" data-n="${m.n}"><span class="q-label">Test prêt</span><br><b>Test du module ${m.n} · ${esc(m.t)}</b></button>`})}
  if(!liste)MODULES.forEach(m=>{
    if(m.soon){h+=`<div class="card"><div class="row"><span class="num">${m.n}</span><div class="grow"><h2>${esc(m.t)}</h2><p class="muted small">${esc(m.soon)} · bientôt</p></div></div></div>`;return}
    const nd=m.lessons.filter(l=>S.done[l]).length;const testReady=m.test&&modDone(m)&&!S.done['test'+m.n];const isOpen=openMods.has(m.n)||(cur&&cur.n===m.n);
    h+=`<details class="card mod ${cur&&cur.n===m.n?'now':''}" data-mod="${m.n}" ${isOpen?'open':''}><summary><span class="num ${modDone(m)&&(!m.test||S.done['test'+m.n])?'done':''}">${m.n}</span><span class="grow"><b>${esc(m.t)}</b>${cur&&cur.n===m.n?' <span class="pill warn">En cours</span>':''}<br><span class="muted small">${nd} leçon${nd>1?'s':''} sur ${m.lessons.length}${m.test?' · test '+(S.done['test'+m.n]?'réussi':'à passer'):''}</span><span class="bar sm" role="img" aria-label="${nd} leçons terminées sur ${m.lessons.length}"><i style="width:${Math.round(100*nd/m.lessons.length)}%"></i></span></span></summary><div class="list">`;
    h+=m.lessons.map(id=>{const L=lessonById(id);const st=lessonStatus(id);const dueN=S.done[id]?L.itemIds.filter(i=>S.items[i]&&S.items[i].d<=Date.now()).length:0;
      return`<a class="item" href="#/cours/${id}" data-lid="${id}"><span class="num ${st==='done'?'done':''}">${L.n}</span><span class="grow"><b>${esc(L.title)}</b><br><span class="muted small">${esc(L.sub)}${st==='skip'?' · avant ton point de départ':''}</span>${dueN?`<br><span class="small warn-t">${plural(dueN,'mot','mots')} à revoir</span>`:''}</span>${lvEtiq(lvSt({k:id,type:'l'},dern))}<span class="chev" aria-hidden="true">›</span></a>`}).join('');
    if(m.test){const ok=modDone(m),first=m.lessons.find(l=>!S.done[l]);const pn=TEST_PDF[m.n];
      const desc=`Test du module · 8 phrases à écrire ou remettre en ordre, tirées des leçons ${m.lessons.map(l=>lessonById(l).n).join(', ')}.${pn?' Source : leçon '+pn+' du PDF original.':''}`;
      h+=ok?`<button class="item" data-act="test" data-n="${m.n}"><span class="num ${S.done['test'+m.n]?'done':''}">${S.done['test'+m.n]?'✓':'✎'}</span><span class="grow"><b>Test du module ${m.n}</b><br><span class="muted small">${esc(desc)}</span></span>${lvEtiq(lvSt({k:'test'+m.n,type:'t',tk:'test',m,ready:true}))}</button>`
        :`<a class="item locked" href="#/cours/${first}"><span class="num">🔒</span><span class="grow"><b>Test du module ${m.n}</b><br><span class="muted small">Se débloque quand les ${m.lessons.length} leçons du module sont terminées. Prochaine : leçon ${lessonById(first).n}.${pn?' Source : leçon '+pn+' du PDF original.':''}</span></span>${lvEtiq('ver')}</a>`}
    h+=`</div></details>`});
  const ks=Object.keys(PDFS).map(Number).filter(n=>n<100).sort((a,b)=>a-b);
  h+=`<details class="card mod" data-mod="pdf"><summary><span class="num">PDF</span><span class="grow"><b>Documents PDF originaux</b><br><span class="muted small">Les ${ks.length} leçons « Faux débutants », à lire telles quelles</span></span></summary><div class="list">`+ks.map(n=>{const L=LESSONS.find(x=>x.n===n);const tm=Object.keys(TEST_PDF).find(k=>TEST_PDF[k]===n);
    const tag=L?`<a class="small" href="#/cours/${L.id}">Leçon interactive ›</a>`:tm?`<a class="small" href="#/cours/faux">Test du module ${tm} dans l’app</a>`:'<span class="small muted">PDF seul</span>';
    return`<div class="item"><span class="num">${n}</span><span class="grow"><b>${esc(PDF_TITLES[n]||('Leçon '+n))}</b><br>${tag}</span><a class="pill" href="#/pdf/${n}" data-pid="pdf${n}">Lire le PDF</a></div>`}).join('')+`</div></details></div>`;
  return h}

function rLesson(id,tab){
  const L=lessonById(id);const secs=lessonSecs(L);if(!secs.some(t=>t[0]===tab))tab=secs[0][0];
  const pr=S.prog[id]=S.prog[id]||{sec:tab,seen:[],t:0};pr.sec=tab;if(!pr.seen.includes(tab))pr.seen.push(tab);pr.t=Date.now();save();
  const m=modOf(id);const obj=OBJ[id]?'Objectif : '+OBJ[id]+'.':'Au programme : '+L.sub;
  const lis=secs.map(t=>`<li><a href="#/cours/${id}/${t[0]}" data-jump="${t[0]}" ${t[0]===tab?'aria-current="location"':''}>${t[1]}</a></li>`).join('');
  const curLbl=(secs.find(t=>t[0]===tab)||secs[0])[1];
  const toc=`<nav class="ltoc" aria-label="Sommaire de la leçon"><ol>${lis}</ol></nav>
  <div class="ltoc-mw"><details class="ltoc-m" id="ltocm"><summary><span class="ltm-l">Dans cette leçon</span><span class="ltm-c" id="ltmc">${curLbl}</span></summary><ol>${lis}</ol></details><a class="ltm-train" href="#/cours/${id}/train" data-jump="train">S’entraîner</a></div>`;
  const sec=(k,title,body,extra)=>`<section class="lsec" id="sec-${k}" data-sec="${k}" aria-labelledby="h-${k}"><div class="sec-t"><h2 id="h-${k}">${title}</h2>${extra||''}</div>${body}</section>`;
  let h=`<div class="top"><a class="back" href="#/cours/faux" data-ret="${id}">‹ Cours</a><h1>Leçon ${L.n} · ${esc(L.title)}</h1></div>
  <div class="lesson-grid"><div class="ltoc-wrap">${toc}</div><div class="lbody">`;
  secs.forEach(t=>{const k=t[0];
    if(k==='goal'){const p1=(String(L.rule).match(/<p>([\s\S]*?)<\/p>/)||[])[1]||'';const short=p1.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
      h+=sec(k,'Objectif',`<div class="card read goal"><p class="lesson-obj">${m?'<span class="muted small">Module '+m.n+' · '+esc(m.t)+'</span><br>':''}<b>${esc(obj)}</b></p>${short?`<p>${esc(short)}</p>`:''}<p class="muted small">Au programme : ${esc(L.sub)}</p></div>`)}
    if(k==='rule')h+=sec(k,'Grammaire',`<div class="prose card read">${H(L.rule).replace(/<p><b>À retenir/g,'<p class="retenir"><b>À retenir')}</div>`);
    if(k==='dialog'){const all=L.dialogue.map(d=>d[1]).join(' ');
      h+=sec(k,'Le texte',`<div class="card read dlg">${L.dialogue.map(d=>`<div class="d-line"><div class="sp">${d[0]?esc(H(d[0])):''}</div><div class="grow">${heHtml(d[1])}${S.set.tr?`<div class="tr">${esc(d[2])}</div>`:''}<div class="fr" ${S.set.fr?'':'hidden'}>${esc(d[3])}</div></div>${spk(d[1])}</div>`).join('')}</div>`,
        `<div class="sec-act"><button class="btn ghost small" data-act="trad" aria-pressed="${!!S.set.fr}">${S.set.fr?'Masquer la traduction':'Voir la traduction'}</button><button class="btn ghost small" data-say="${esc(all)}" aria-label="Écouter tout le dialogue">🔊 Tout écouter</button></div>`)}
    if(k==='words')h+=sec(k,'Vocabulaire',`<div class="card read vgrid">${L.words.map(w=>`<div class="wrow">${heHtml(w[0])}<div class="grow"><b>${esc(w[2])}</b><br>${trHtml(w[1])}</div>${spk(w[0])}</div>`).join('')}</div>`);
    if(k==='verbs')h+=sec(k,'Verbes à retenir',L.verbs.map(v=>`<div class="card read verb"><div class="sec-t"><h3>${heHtml(v.inf)}</h3><span class="muted">${esc(v.fr)} ${trHtml('· '+v.itr)}</span></div>
      ${vGrid(v.f,'Présent de '+v.fr)}${dicoLink(v)}</div>`).join(''));
    if(k==='use')h+=sec(k,'Phrases utiles',`<p class="muted small">Des phrases que tu diras vraiment, construites avec la grammaire de la leçon.</p><div class="card read">`+L.phrases.map(p=>`<div class="d-line"><div class="grow">${heHtml(p[0])}${S.set.tr?`<div class="tr">${esc(p[1])}</div>`:''}<div class="fr">${esc(p[2])}</div></div>${spk(p[0])}</div>`).join('')+`</div>`);
    if(k==='train')h+=sec(k,'S’entraîner',`<div class="stack"><button class="btn" data-act="practice" data-id="${id}">S’entraîner · leçon ${L.n}</button><p class="muted small">Un quiz court réutilise les mots, les phrases et les verbes de cette leçon.</p></div>`);
    if(k==='oral')h+=sec(k,'À l’oral',`<div class="card stack">${pfTiles(id)}</div>`);
    if(k==='res')h+=sec(k,'Ressources',`<div class="card stack res-card">
      ${pdfUrl(L.n)?`<a class="btn ghost" href="#/pdf/${L.n}" data-pid="lesson-pdf">📄 Lire le PDF original de la leçon</a><p class="muted small">Le PDF s’ouvre dans l’application ; « Fermer » te ramène ici, au même endroit.</p>`:'<p class="muted small">Pas de PDF pour cette leçon.</p>'}</div>`)});
  h+=vidCard(id,L.title);
  return h+`</div></div>${lvTout('faux')}`}
/* après affichage : arrivée à la bonne section, suivi de la lecture */
let lessonObs=null;
function lessonMount(id,tab,explicit){
  if(lessonObs){lessonObs.disconnect();lessonObs=null}
  const pr=S.prog[id];const sec=document.getElementById('sec-'+tab);
  if(sec&&(explicit||tab!==DEF_SEC)){window.scrollTo(0,0);sec.scrollIntoView({block:'start'});const hh=sec.querySelector('h2');if(hh){hh.tabIndex=-1;hh.focus({preventScroll:true})}}
  const secs=[...document.querySelectorAll('.lsec')];let tm=null;
  lessonObs=new IntersectionObserver(es=>{let top=null;es.forEach(en=>{if(en.isIntersecting&&(!top||en.boundingClientRect.top<top.boundingClientRect.top))top=en});
    if(!top)return;const k=top.target.dataset.sec;document.querySelectorAll('.ltoc a,.ltoc-m a').forEach(a=>{if(a.dataset.jump===k){a.setAttribute('aria-current','location');const c=document.getElementById('ltmc');if(c&&a.closest('.ltoc-m'))c.textContent=a.textContent}else a.removeAttribute('aria-current')});
    clearTimeout(tm);tm=setTimeout(()=>{if(!pr)return;pr.sec=k;if(!pr.seen.includes(k))pr.seen.push(k);pr.t=Date.now();save()},400)},{rootMargin:'-10% 0px -70% 0px'});
  secs.forEach(s=>lessonObs.observe(s))}

/* ========== VOCABULAIRE ========== */
const memo={q:'',filter:'all',more:60};
const nrm=s=>strip(String(s)).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[ךםןףץ]/g,c=>({'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'}[c])).replace(/[’'.,!?;:"“”״\-–—()…·/]/g,' ').replace(/\s+/g,' ').trim();
let SEARCH_IDX=null;
const searchIdx=()=>SEARCH_IDX||(SEARCH_IDX=Object.keys(ITEMS).map(id=>{const it=ITEMS[id];return{id,k:nrm(it.fr)+' | '+nrm(it.he)+' | '+nrm(it.tr||''),p:trKey(it.tr)}}));
const matchP=(p,q)=>{const t=trKey(q).split(' ').filter(x=>x.length>1);return t.length>0&&!/[א-ת]/.test(q)&&t.every(x=>(' '+p).includes(' '+x))};
const matchQ=(k,q)=>{const t=nrm(q).split(' ').filter(Boolean);return t.every(x=>k.includes(x))};
function srcLabel(it){if(typeof INTER!=='undefined'){const I=interAll().find(l=>l.id===it.src);if(I)return interLvName(I)+' · leçon '+I.n}if(typeof DEB!=='undefined'){const D=DEB.find(l=>l.id===it.src);if(D)return'Débutant · leçon '+D.n}const L=LESSONS.find(l=>l.id===it.src);if(L)return'Leçon '+L.n;const F=FICHES.find(f=>f.id===it.src);return F?F.title:''}
function itemRow(id){const it=ITEMS[id];const st=itemState(id);
  return`<div class="wrow mw"><div class="grow"><b>${esc(it.fr)}</b><br>${trHtml(it.tr)}<div class="mw-meta">${itemPills(id)}<span class="muted small">${esc(srcLabel(it))}</span></div></div>${heHtml(it.he)}${spk(it.he)}</div>`}
function vocabTabs(sub){return`<div class="tabs seg4 seg5" role="tablist" aria-label="Vocabulaire"><a class="tab" role="tab" href="#/mots" aria-selected="${sub==='noa'}">Avec Noa</a><a class="tab" role="tab" href="#/vocab" aria-selected="${!sub}">Vie quotidienne</a><a class="tab" role="tab" href="#/vocab/mots" aria-selected="${sub==='mots'}">Mes mots</a><a class="tab" role="tab" href="#/dico" aria-selected="${sub==='dico'}">Dictionnaire</a><a class="tab" role="tab" href="#/vocab/pdf" aria-selected="${sub==='pdf'}">PDF</a></div>`}
const searchBox=(ph,scope)=>`<div class="search"><label class="sr-only" for="q">Rechercher</label><input id="q" type="search" inputmode="search" autocomplete="off" placeholder="${ph}" aria-describedby="qscope" value="${esc(memo.q)}"></div><p class="qscope muted small" id="qscope">${scope}</p>`;
function rVocab(sub){
  let h=`<div class="top"><h1>Mots</h1></div>${vocabTabs(sub)}`;
  if(sub==='mots'){
    const ids=knownIds();const c={due:ids.filter(isDueItem).length,learning:ids.filter(i=>palier(i)==='learning').length,acquired:ids.filter(i=>palier(i)==='acquired').length};
    h+=`<div class="stack">${c.due?`<section class="due-ban" aria-label="À revoir"><div class="grow"><b>${plural(c.due,'mot','mots')} à revoir aujourd’hui</b><br><span class="muted small">${ids.length} mots vus · ${c.learning} en cours · ${c.acquired} consolidés</span></div><button class="btn" data-act="review">Réviser</button></section>`
      :`<p class="muted">${ids.length?`${plural(ids.length,'mot vu','mots vus')} · rien à revoir aujourd’hui ✓ · ${c.learning} en cours · ${c.acquired} consolidés`:'Tu n’as pas encore vu de mots. Ils apparaîtront ici dès ta première leçon.'}</p>`}
    ${searchBox('Chercher en français ou en hébreu','')}
    <div class="chips" role="group" aria-label="Filtrer par état">${[['all','Tous'],['due','À revoir'],['learning','En cours'],['acquired','Consolidés']].map(f=>`<button class="fchip" data-filter="${f[0]}" aria-pressed="${memo.filter===f[0]}">${f[1]}</button>`).join('')}</div>
    <div id="wlist" class="card" aria-live="polite"></div>
    <details class="help"><summary>Comprendre les statuts</summary><dl><dt>En cours / Consolidé</dt><dd>Le palier du mot : « Consolidé » après plusieurs réussites de suite à intervalles croissants.</dd><dt>À revoir aujourd’hui</dt><dd>L’échéance : le mot est prêt pour sa révision. Un mot consolidé peut donc être aussi « À revoir » ; il garde alors son palier.</dd></dl></details></div>`;return h}
  if(sub==='pdf')return h+rPdfLib();
  h+=`<div class="stack">${searchBox('Chercher un mot ou une expression','Recherche dans <b>tous les mots</b> de l’application.')}<div id="tlist" class="stack"></div></div>`;return h}
function noResult(){return`<div class="empty"><p><b>Aucun résultat pour « ${esc(memo.q)} ».</b></p><p class="muted small">Essaie avec moins de lettres, sans voyelles hébraïques, ou en français.</p><button class="btn ghost small" data-act="clearq">Effacer la recherche</button></div>`}
const FLT_LBL={all:'',due:' · filtre « À revoir »',learning:' · filtre « En cours »',acquired:' · filtre « Consolidés »'};
function drawWords(){const box=$('#wlist');if(!box)return;
  const sc=$('#qscope');if(sc)sc.innerHTML='Recherche <b>dans mes '+knownIds().length+' mots vus</b> seulement'+FLT_LBL[memo.filter]+'.';
  let ids=knownIds();if(memo.filter!=='all')ids=ids.filter(i=>memo.filter==='due'?isDueItem(i):palier(i)===memo.filter);
  if(memo.q.trim()){const idx=searchIdx();const set=new Set(idx.filter(x=>matchQ(x.k,memo.q)||matchP(x.p,memo.q)).map(x=>x.id));ids=ids.filter(i=>set.has(i))}
  ids.sort((a,b)=>(isDueItem(b)-isDueItem(a))||(S.items[a].d-S.items[b].d));
  if(!ids.length){box.innerHTML=memo.q.trim()?noResult():`<p class="muted">${memo.filter==='due'?'Aucun mot à revoir pour le moment. ✓':'Aucun mot dans cette catégorie.'}</p>`;return}
  const shown=ids.slice(0,memo.more);
  box.innerHTML=shown.map(itemRow).join('')+(ids.length>shown.length?`<button class="btn ghost" data-act="more">Afficher plus (${ids.length-shown.length} restants)</button>`:'')+(memo.filter==='due'&&ids.length?`<button class="btn" style="margin-top:10px" data-act="review">Réviser mes mots</button>`:'')}
function drawThemes(){const box=$('#tlist');if(!box)return;
  if(memo.q.trim()){const D=themesBuild().dups;const idx=searchIdx();const ids=idx.filter(x=>!D.has(x.id)&&(matchQ(x.k,memo.q)||matchP(x.p,memo.q))).map(x=>x.id);
    const G=lexGroupes(ids);box.innerHTML=G.length?`<p class="muted small">${plural(G.length,'résultat','résultats')}${G.length>60?' · les 60 premiers':''}</p><div class="card">${G.slice(0,60).map(lexRang).join('')}</div>`:noResult();return}
  box.innerHTML=themesHome()}

/* Documents complémentaires des fiches : liste branchée sur FICHE_PDFS (themes.js). Entrée : {n:clé dans PDFS, title, theme, fiche} */
function rPdfLib(){
  const L=(typeof FICHE_PDFS!=='undefined'?FICHE_PDFS:[]).filter(d=>PDFS[d.n]);
  const nOrig=Object.keys(PDFS).filter(n=>n<100).length;
  const list=L.length?`<div class="card stack"><h2>Documents complémentaires</h2><div class="list">${L.map(d=>{const T=themeById(d.theme),F=FICHES.find(f=>f.id===d.fiche);
    return`<div class="item"><span class="num">PDF</span><span class="grow"><b>${esc(d.title)}</b><br><span class="muted small">${T?esc(T.t):''}${F?' · fiche « '+esc(F.title)+' »':''}</span></span><a class="pill" href="#/pdf/${d.n}" data-pid="pdfd${d.n}">Lire le PDF</a></div>`}).join('')}</div></div>`
   :`<div class="card stack"><h2>Documents complémentaires</h2><p><b>Aucun document complémentaire n’est disponible.</b></p><p class="muted small">Le dossier de l’application ne contient que les PDF des leçons (${nOrig} Faux débutant, 50 Intermédiaire, 50 Intermédiaire plus, 20 Avancé). Aucun fichier n’est rattaché à une fiche : les PDF manquants sont ceux que tu voudrais associer aux fiches (titre, thème, fiche). Dès qu’ils sont ajoutés, ils s’affichent ici avec « Lire le PDF ».</p></div>`;
  return`<div class="stack">${list}
  <div class="card stack"><h2>PDF originaux du cours</h2><p class="muted">Les PDF des leçons restent dans Cours, liés à la leçon correspondante.</p>
  <a class="btn ghost" href="#/cours/faux">Ouvrir Cours · Faux débutant</a></div></div>`}
function rFiche(id){
  const F=FICHES.find(x=>x.id===id);
  let h=`<div class="top"><a class="back" href="#/vocab">‹ Vocabulaire</a><h1>${esc(F.title)}</h1></div>
  <div class="stack">${F.gen?`<details class="note-gen"><summary>À propos de cette fiche</summary><p>Fiche tirée du lexique « français / hébreu ». L’hébreu avec voyelles a été reconstitué à partir du français et de la transcription, puis recoupé avec le PDF. Les mots marqués « à vérifier » sont moins sûrs.</p></details>`:''}${pfVocCard('f-'+id)}<div class="card stack"><h2>Réviser cette fiche</h2>
  <div class="opts two"><button class="btn" data-fmode="qcm" data-id="${id}">QCM</button><button class="btn" data-fmode="cards" data-id="${id}">Cartes</button><button class="btn" data-fmode="listen" data-id="${id}">Écoute</button><button class="btn" data-fmode="pairs" data-id="${id}">Paires</button></div></div>`;
  F.sections.forEach(s=>{h+=`<div class="card vocab-f"><div class="sec-t" style="padding-top:0"><h3>${esc(s.t)}</h3>${s.tr&&S.set.tr?`<span class="tr">${esc(s.tr)}</span>`:''}</div>`+s.items.map(i=>`<div class="wrow"><div class="grow"><b>${esc(i.fr)}</b>${i.q===2?' <span class="pill doubt" title="Hébreu moins sûr">à vérifier</span>':''}<br>${trHtml(i.tr)}</div>${heHtml(i.he)}${spk(i.he)}</div>`).join('')+`</div>`});
  return h+`</div>`}
