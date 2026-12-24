/* Phonétique : une seule convention à l'écran, et une clé tolérante pour la recherche.
   Convention retenue = celle de la grande majorité du cours : sh = שׁ (le « ch » de « chat »), h' = ח (raclé), kh = כ/ך sans point (raclé),
   ts = צ, ou = « ou », é/è = « é/è », g toujours dur, r raclé, h = ה.
   Les fichiers de contenu gardent leur transcription d'origine ; la conversion se fait au chargement, mot à mot, et seulement quand
   l'hébreu en face lève l'ambiguïté (ח ou כ, שׁ ou ח). Sinon, la transcription est laissée telle quelle.
   Variantes équivalentes, non corrigées : -ène / -en, -ime / -im, -ane / -an, -oune / -oun (le « e » final français est muet). */
function trMot(t,h){
  const n=c=>(h.match(c)||[]).length,het=n(/ח/g),khaf=n(/[כך](?!\u05bc)/g),shin=n(/ש(?!\u05bc?\u05c2)/g);
  let s=t.replace(/[’‘`]/g,"'").replace(/tz/g,'ts').replace(/Tz/g,'Ts').replace(/(?<![aeiou])oo(?![aeiou])/g,'ou');
  if(het)s=s.replace(/([aeiouéè])'h(?!')/g,"$1h'");
  const nb=r=>(s.match(r)||[]).length;
  /* ch → sh si le mot contient ש ; ch → h' s'il ne contient que ח */
  if(shin&&nb(/s?ch/gi)+nb(/sh/gi)===shin)s=s.replace(/sch|ch/g,'sh').replace(/Sch|Ch/g,'Sh');
  else if(!shin&&het&&!khaf&&nb(/ch/gi)===het)s=s.replace(/ch/g,"h'").replace(/Ch/g,"H'");
  /* kh → h' si le mot contient ח et aucun כ */
  if(het&&!khaf&&nb(/kh/gi)&&nb(/kh/gi)+nb(/(?<![skc])h'/gi)===het)s=s.replace(/kh'?/g,"h'").replace(/Kh'?/g,"H'");
  /* h → h' : chaque « h » de la transcription est rapporté, dans l'ordre, à un ח ou à un ה prononcé */
  if(het&&nb(/(?<![skcp])h(?!')/gi)){
    const L=[...h.matchAll(/([א-ת])([\u0591-\u05c7]*)/g)],seq=L.filter((m,i)=>m[1]==='ח'||(m[1]==='ה'&&(i<L.length-1||/\u05bc/.test(m[2])))).map(m=>m[1]);
    const pos=[...s.matchAll(/(?<![skcp])h'?/gi)];
    if(pos.length===seq.length||(pos.length===het&&!seq.includes('ה'))){let k=0;s=s.replace(/(?<![skcp])h'?/gi,x=>{const c=seq[k++];return c==='ח'?x[0]+"'":x[0]})}
    else if(pos.length===het){let k=0;s=s.replace(/(?<![skcp])h'?/gi,x=>x[0]+"'")}}
  /* orthographes d'emprunt au français qui trompent à la lecture : « gua » (g déjà dur), « th » pour ת, « ph » pour פ */
  if(/ג/.test(h))s=s.replace(/(g)u(?=ou|[aoâô'])/gi,'$1');
  if(/ת/.test(h))s=s.replace(/(t)h(?![aeiouéè'])/gi,'$1');
  if(/פ/.test(h))s=s.replace(/ph/g,'f').replace(/Ph/g,'F');
  return s.replace(/''/g,"'")}
function trStd(t,he){
  if(!t||!/[א-ת]/.test(he||''))return t||'';
  const T=String(t).split(/(\s+)/),hw=String(he).normalize('NFD').split(/[\s\u05be]+/).filter(x=>/[א-ת]/.test(x)),tw=T.filter(x=>/[a-zà-ÿ]/i.test(x));
  if(hw.length===tw.length){let k=0;return T.map(x=>/[a-zà-ÿ]/i.test(x)?trMot(x,hw[k++]):x).join('')}
  /* nombre de mots différent (article séparé, tiret…) : conversion seulement si tout le texte est sans ambiguïté */
  return trMot(String(t),hw.join(' '))}
/* clé de recherche : « chalom », « shalom », « haver », « khaver » et « h'aver » se valent */
const trKey=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/sch|ch|sh/g,'S').replace(/[’'‘`]/g,'').replace(/kh/g,'h').replace(/tz|ts/g,'T').replace(/oo|ou|u/g,'u').replace(/ei|ey|ay|ai/g,'e').replace(/q|c/g,'k').replace(/w/g,'v').replace(/([bcdfgjklmnprstvzST])e(?=$|[^a-zA-Z])/g,'$1').replace(/[^a-zA-Z ]/g,' ').replace(/(.)\1+/g,'$1').replace(/\s+/g,' ').trim();
/* applique la convention aux contenus chargés (en mémoire seulement) */
function trLessons(){const w=a=>{if(Array.isArray(a)&&a[1])a[1]=trStd(a[1],a[0])};
  LESSONS.forEach(L=>{L.words.forEach(w);L.phrases.forEach(w);L.verbs.forEach(v=>{v.itr=trStd(v.itr,v.inf);v.f.forEach(w)});L.dialogue.forEach(d=>{d[2]=trStd(d[2],d[1])})})}
function trFiches(a){a.forEach(F=>F.sections.forEach(s=>s.items.forEach(i=>{if(i.tr)i.tr=trStd(i.tr,i.he)})))}
const TR_GUIDE=[['sh','שׁ','comme « ch » dans « chat »','ch, sch'],['h\'','ח','raclé, au fond de la gorge','h, kh'],['kh','כ / ך sans point','même son raclé que h\'','ch'],['h','ה','souffle léger, souvent à peine entendu','—'],['ts','צ / ץ','comme « tsar »','tz'],['ou','וּ','comme « loup »','u, oo'],['é, è','ֵ / ֶ','« é » ou « è », la différence ne change pas le sens','e'],['g','ג','toujours dur, comme « gare »','gu devant e, i'],['r','ר','comme le « r » français','—'],['-ène, -ime, -oune','fin de mot','le « e » final est muet : -en, -im, -oun','-en, -im, -oun']];
function rPhon(){return`<details class="help"><summary>Lire la phonétique</summary><div class="tbl-x"><table class="tr-tab"><thead><tr><th scope="col">Écrit</th><th scope="col">Hébreu</th><th scope="col">Se lit</th><th scope="col">Variantes admises</th></tr></thead><tbody>${TR_GUIDE.map(r=>`<tr><th scope="row">${esc(r[0])}</th><td><span class="he" lang="he" dir="rtl">${esc(r[1].replace(/ .*/,''))}</span>${/ /.test(r[1])?` <small>${esc(r[1].replace(/^\S+ ?/,''))}</small>`:''}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('')}</tbody></table></div><p class="muted small">La recherche accepte toutes ces variantes : « chalom », « shalom », « haver » ou « khaver ».</p></details>`}
if(typeof module!=='undefined')module.exports={trStd,trKey,trMot};
