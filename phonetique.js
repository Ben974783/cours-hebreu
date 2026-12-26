/* Phonétique : voir docs/phonetique.md. Écriture seule, aucune prononciation changée. */
function trMot(t,h){
  const n=c=>(h.match(c)||[]).length,het=n(/ח/g),khaf=n(/[כך](?!\u05bc)/g),shin=n(/ש(?!\u05bc?\u05c2)/g);
  let s=t.replace(/[’‘`]/g,"'").replace(/tz/g,'ts').replace(/Tz/g,'Ts').replace(/(?<![aeiou])oo(?![aeiou])/g,'ou');
  if(het)s=s.replace(/([aeiouéè])'h(?!')/g,"$1h'");
  const nb=r=>(s.match(r)||[]).length;
  if(shin&&nb(/s?ch/gi)+nb(/sh/gi)===shin)s=s.replace(/sch|ch/g,'sh').replace(/Sch|Ch/g,'Sh');
  else if(!shin&&het&&!khaf&&nb(/ch/gi)===het)s=s.replace(/ch/g,"h'").replace(/Ch/g,"H'");
  if(het&&!khaf&&nb(/kh/gi)&&nb(/kh/gi)+nb(/(?<![skc])h'/gi)===het)s=s.replace(/kh'?/g,"h'").replace(/Kh'?/g,"H'");
  if(het&&nb(/(?<![skcp])h(?!')/gi)){
    const L=[...h.matchAll(/([א-ת])([\u0591-\u05c7]*)/g)],seq=L.filter((m,i)=>m[1]==='ח'||(m[1]==='ה'&&(i<L.length-1||/\u05bc/.test(m[2])))).map(m=>m[1]);
    const pos=[...s.matchAll(/(?<![skcp])h'?/gi)];
    if(pos.length===seq.length||(pos.length===het&&!seq.includes('ה'))){let k=0;s=s.replace(/(?<![skcp])h'?/gi,x=>{const c=seq[k++];return c==='ח'?x[0]+"'":x[0]})}
    else if(pos.length===het){let k=0;s=s.replace(/(?<![skcp])h'?/gi,x=>x[0]+"'")}}
  if(/ג/.test(h))s=s.replace(/(g)u(?=ou|[aoâô'])/gi,'$1');
  if(/ת/.test(h))s=s.replace(/(t)h(?![aeiouéè'])/gi,'$1');
  if(/פ/.test(h))s=s.replace(/ph/g,'f').replace(/Ph/g,'F');
  return trFin(s.replace(/''/g,"'"),h)}
function trFin(s,h){
  const k=h.normalize('NFD').replace(/[^\u05b0-\u05bc\u05c1\u05c2\u05c7\u05d0-\u05ea]/g,'');
  s=s.normalize('NFC').replace(/[âàá]/g,'a').replace(/[îí]/g,'i').replace(/[ôó]/g,'o').replace(/û/g,'ou').replace(/[èê](?![a-zé'])/g,'é').replace(/[èê]/g,'e');
  s=s.replace(/([bdfgklmnprtvz]|(?<!s)s|sh)'(?=[bdfgklmnpqrstvz])/g,'$1').replace(/h''/g,"h'");
  if(/ו\u05bc|\u05bb/.test(k))s=s.replace(/(?<![oqgOQG])u/g,'ou').replace(/(?<![oqgOQG])U/g,'Ou');
  if(/^['ʼ]h/.test(s)&&/^ח/.test(k))s="h'"+s.replace(/^'h'?/,'');else s=s.replace(/^'(?=[aeiouéAEIOU])/,'');
  if(/^אֵיפ|^מֵאֵיפ/.test(k))s=s.replace(/[eé]i(?=fo)/,'ey');
  if(/^א\u05b5ין$/.test(k))s=s.replace(/^(e|é|è)(yn|in|n)e?$/,'ein');
  if(k.replace(/[^א-ת]/g,'').length>1&&/[בגדזטךכלםמןנסףפץצקרשת][\u05b0\u05bc\u05c1\u05c2]*$/.test(k))s=s.replace(/([bdfgklmnprstvz]|sh|h'|kh|ts)e(?=[.?!,…)]*$)/i,'$1').replace(/ss(?=[.?!,…)]*$)/,'s');
  return s}
function trStd(t,he){
  if(!t||!/[א-ת]/.test(he||''))return t||'';
  const T=String(t).split(/(\s+)/),hw=String(he).normalize('NFD').split(/[\s\u05be]+/).filter(x=>/[א-ת]/.test(x)),tw=T.filter(x=>/[a-zà-ÿ]/i.test(x));
  if(hw.length===tw.length){let k=0;return T.map(x=>/[a-zà-ÿ]/i.test(x)?trMot(x,hw[k++]):x).join('')}
  return trMot(String(t),hw.join(' '))}
const trKey=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/sch|ch|sh/g,'S').replace(/[’'‘`]/g,'').replace(/kh/g,'h').replace(/tz|ts/g,'T').replace(/oo|ou|u/g,'u').replace(/ei|ey|ay|ai/g,'e').replace(/q|c/g,'k').replace(/w/g,'v').replace(/([bcdfgjklmnprstvzST])e(?=$|[^a-zA-Z])/g,'$1').replace(/[^a-zA-Z ]/g,' ').replace(/(.)\1+/g,'$1').replace(/\s+/g,' ').trim();
function trLessons(){const w=a=>{if(Array.isArray(a)&&a[1])a[1]=trStd(a[1],a[0])};
  LESSONS.forEach(L=>{L.words.forEach(w);L.phrases.forEach(w);L.verbs.forEach(v=>{v.itr=trStd(v.itr,v.inf);v.f.forEach(w)});L.dialogue.forEach(d=>{d[2]=trStd(d[2],d[1])})})}
function trFiches(a){a.forEach(F=>F.sections.forEach(s=>s.items.forEach(i=>{if(i.tr)i.tr=trStd(i.tr,i.he)})))}
const TR_GUIDE=[['sh','שׁ','comme « ch » dans « chat »','ch, sch'],['h\'','ח','raclé, au fond de la gorge','h, kh'],['kh','כ / ך sans point','même son raclé que h\'','ch'],['h','ה','souffle léger, souvent à peine entendu','—'],['ts','צ / ץ','comme « tsar »','tz'],['ou','וּ','comme « loup »','u, oo'],['é, è','ֵ / ֶ','« é » ou « è », la différence ne change pas le sens','e'],['g','ג','toujours dur, comme « gare »','gu devant e, i'],['r','ר','comme le « r » français','—'],['-ène, -ime, -oune','fin de mot','le « e » final est muet : -en, -im, -oun','-en, -im, -oun']];
function rPhon(){return`<details class="help"><summary>Lire la phonétique</summary><div class="tbl-x"><table class="tr-tab"><thead><tr><th scope="col">Écrit</th><th scope="col">Hébreu</th><th scope="col">Se lit</th><th scope="col">Variantes admises</th></tr></thead><tbody>${TR_GUIDE.map(r=>`<tr><th scope="row">${esc(r[0])}</th><td><span class="he" lang="he" dir="rtl">${esc(r[1].replace(/ .*/,''))}</span>${/ /.test(r[1])?` <small>${esc(r[1].replace(/^\S+ ?/,''))}</small>`:''}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('')}</tbody></table></div><p class="muted small">Toutes les consonnes finales se prononcent (« im », « ken »). La recherche accepte les autres écritures : « chalom », « shalom », « haver » ou « khaver ».</p></details>`}
if(typeof module!=='undefined')module.exports={trStd,trKey,trMot};
