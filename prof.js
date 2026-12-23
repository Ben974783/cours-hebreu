/* « Le prof » : conversation orale avec l'IA à l'intérieur de l'application (Gemini Live).
   - La clé Gemini est saisie par l'utilisateur et reste sur l'appareil (clé localStorage « hebreu-gemini ») : jamais dans le dépôt ni dans la sauvegarde.
   - Voix : WebSocket Gemini Live. Hébreu avec voyelles, phonétique, corrections et bilan : modèle texte Gemini, à partir de la transcription.
   - S.prof = {cur:{l,s,q,lines}, err:[…], last:{bilan}} ; S.set.parG (m/f), S.set.profV (interlocuteur : v = varié, f, m), S.set.profBI (peut être interrompu).
   Chargé avant app.js : aucune référence à app.js au chargement. */

/* ---------- leçon en cours et contenu de la leçon ---------- */
const parLevel=id=>/^ia\d/.test(id)?'avance':/^ip\d/.test(id)?'interplus':/^i\d/.test(id)?'inter':/^d\d/.test(id)?'debutant':'faux';
const parFind=id=>lessonById(id)||debById(id)||interById(id);
function parDefault(){
  const lv=levelNow();
  if(!lv)return(knownIds().length?nextLesson()||LESSONS[0]:DEB[0]).id;
  if(lv==='faux'){const h=(S.hist||[]).slice().reverse().find(e=>e.kind==='lesson'&&lessonById(e.ref));return(lessonInProgress()||(h&&lessonById(h.ref))||nextLesson()||LESSONS[0]).id}
  const h=(S.hist||[]).slice().reverse().find(e=>e.ref&&parFind(e.ref)&&parLevel(e.ref)===lv);if(h)return h.ref;
  const r=levelResume(lv),id=r&&r.href.split('/').pop();return id&&parFind(id)?id:LESSONS[0].id}
/* éléments de la consigne tirés de la leçon et de la progression */
function parParts(L){
  const lv=parLevel(L.id),fem=S.set.parG==='f',w=x=>x.he+' ('+x.fr+')',clean=t=>String(t).replace(/<[^>]+>/g,'');
  const words=(L.itemIds||[]).map(i=>ITEMS[i]).filter(x=>x&&x.kind==='word'&&!/racine/.test(x.fr)).slice(0,12);
  const hard=hardIds().map(i=>ITEMS[i]).filter(x=>x&&x.kind!=='phrase').slice(0,8);
  return{fem,who:`Je suis francophone et je suis ${fem?'une femme : parle-moi au féminin':'un homme : parle-moi au masculin'}.`,level:`${levelById(lv).name}, leçon ${L.n} « ${clean(L.title)} »`,
  speak:lv==='debutant'?'- Explique en français et fais-moi dire des mots et des phrases très courtes en hébreu.':'- Parle en hébreu simple et courant, avec des phrases courtes.',
  tense:lv==='debutant'||(lv==='faux'&&L.n<45)?'Utilise seulement le présent : je n’ai pas encore étudié le passé ni le futur.':lv==='faux'||lv==='inter'?'Utilise le présent et le passé : je n’ai pas encore étudié le futur.':'Tu peux utiliser le présent, le passé et le futur.',
  words:words.map(w).join(', ')+(words.length?'.':''),hard:hard.map(w).join(', ')+(hard.length?'.':'')}}
const parCard=(id)=>`<a class="rev-card par-card" href="#/scenes${id?'?l='+id:''}"><span class="rc-ic">${svgI('mic')}</span><span class="grow"><b>Parler avec le prof</b><br><span class="muted small">${id?'Pratiquer cette leçon à l’oral':'Avec le prof, à ton niveau'}</span></span><span class="chev" aria-hidden="true">›</span></a>`;

/* ---------- scènes ---------- */
const PF_SVG={
marche:['#FFCF4A','<path d="M14 30h102v14H14z" fill="#E8452C"/><path d="M14 44h34v6a17 13 0 0 1-34 0zM82 44h34v6a17 13 0 0 1-34 0z" fill="#E8452C"/><path d="M48 44h34v6a17 13 0 0 1-34 0z" fill="#FFFFFF"/><path d="M20 56h6v60h-6zM104 56h6v60h-6z" fill="#2A1A3E"/><g fill="#FF8A1F"><circle cx="48" cy="104" r="13"/><circle cx="74" cy="104" r="13"/><circle cx="61" cy="83" r="13"/></g><path d="M-200 116h530v34H-200z" fill="#2A1A3E"/>'],
cafe:['#FF9E80','<path d="M-200 112h530v38H-200z" fill="#6B2408"/><path d="M30 66h54v26a20 20 0 0 1-20 20H50a20 20 0 0 1-20-20z" fill="#FFFFFF"/><path d="M84 74h6a11 11 0 0 1 0 22h-7" fill="none" stroke="#FFFFFF" stroke-width="7"/><path d="M46 52q-7-9 0-18M66 52q-7-9 0-18" fill="none" stroke="#6B2408" stroke-width="5" stroke-linecap="round"/>'],
famille:['#8FD3C4','<path d="M8 150c0-42 12-58 32-58s32 16 32 58z" fill="#1F3BFF"/><circle cx="40" cy="68" r="21" fill="#C98256"/><path d="M18 68c0-20 10-27 22-27s22 7 22 27c-12-10-32-10-44 0z" fill="#2A1A3E"/><path d="M64 150c0-34 10-46 27-46s27 12 27 46z" fill="#E8452C"/><circle cx="91" cy="86" r="18" fill="#E0A47C"/><path d="M72 88c0-18 8-24 19-24s19 6 19 24c-10-10-28-10-38 0z" fill="#6B2408"/>'],
telephone:['#AFC0FF','<rect x="34" y="20" width="62" height="112" rx="12" fill="#131A33"/><rect x="41" y="30" width="48" height="22" rx="5" fill="#FFCF4A"/><g fill="#FFFFFF"><circle cx="49" cy="68" r="6"/><circle cx="65" cy="68" r="6"/><circle cx="81" cy="68" r="6"/><circle cx="49" cy="86" r="6"/><circle cx="65" cy="86" r="6"/><circle cx="81" cy="86" r="6"/></g><circle cx="65" cy="112" r="10" fill="#8FD3C4"/>'],
rencontre:['#FFCF4A','<path d="M4 150c0-40 11-54 29-54s29 14 29 54z" fill="#0B6B5D"/><circle cx="33" cy="76" r="18" fill="#E0A47C"/><path d="M14 76c0-17 8-24 19-24s19 7 19 24c-10-9-28-9-38 0z" fill="#6B2408"/><path d="M68 150c0-40 11-54 29-54s29 14 29 54z" fill="#1F3BFF"/><circle cx="97" cy="76" r="18" fill="#C98256"/><path d="M78 76c0-17 8-24 19-24s19 7 19 24c-10-9-28-9-38 0z" fill="#2A1A3E"/><path d="M22 14h32a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8H40l-8 9v-9H22a8 8 0 0 1-8-8v-8a8 8 0 0 1 8-8z" fill="#FFFFFF"/><g fill="#131A33"><circle cx="28" cy="26" r="2.500"/><circle cx="38" cy="26" r="2.500"/><circle cx="48" cy="26" r="2.500"/></g>'],
voyage:['#8FD3C4','<circle cx="100" cy="32" r="14" fill="#FFCF4A"/><path d="M-200 118h530v32H-200z" fill="#FFCF4A"/><path d="M26 118c4-22 4-40 0-58h8c5 18 5 36 1 58z" fill="#6B2408"/><path d="M30 60C22 46 10 46 2 54c10 0 18 2 28 6zM30 60c4-16 18-20 28-14-10 2-18 6-28 14zM30 60c-4-14-14-20-24-18 10 4 16 10 24 18zM30 60c10-4 22 0 26 10-8-6-16-9-26-10z" fill="#0B6B5D"/><path d="M78 72v-8a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v8" fill="none" stroke="#2A1A3E" stroke-width="5"/><rect x="62" y="72" width="56" height="50" rx="8" fill="#E8452C"/><path d="M74 72h6v50h-6zM100 72h6v50h-6z" fill="#FFFFFF"/>'],
travail:['#AFC0FF','<path d="M-200 118h530v32H-200z" fill="#131A33"/><rect x="26" y="46" width="78" height="54" rx="7" fill="#131A33"/><rect x="33" y="53" width="64" height="40" rx="3" fill="#FFFFFF"/><path d="M40 82V72h9v10zM54 82V62h9v20zM68 82V67h9v15z" fill="#1F3BFF"/><path d="M14 104h102l6 14H8z" fill="#56607F"/><path d="M82 60h9v4h-9zM82 68h9v4h-9z" fill="#E8452C"/>'],
maison:['#FF9E80','<path d="M-200 124h530v26H-200z" fill="#0B6B5D"/><path d="M28 68h74v56H28z" fill="#FFFFFF"/><path d="M16 72l49-42 49 42z" fill="#6B2408"/><path d="M57 92h18v32H57z" fill="#1F3BFF"/><path d="M37 80h14v14H37zM81 80h14v14H81z" fill="#FFCF4A"/>']};
const PF_SC={
marche:['Au marché','Acheter et demander un prix','un marché israélien : tu tiens l’étal, je fais mes courses'],
cafe:['Au café','Commander et parler au serveur','un café : tu prends ma commande'],
famille:['En famille','Parler de tes proches','une conversation sur ma famille et mes proches'],
telephone:['Au téléphone','Appeler et laisser un message','un appel téléphonique de la vie courante'],
rencontre:['Une rencontre','Te présenter, poser des questions','nous venons de nous rencontrer et nous faisons connaissance'],
voyage:['En voyage','Hôtel, bus, demander ton chemin','je voyage en Israël : hôtel, transport, chemin à demander'],
travail:['Au travail','Une livraison, une facture, un accès bloqué','un appel entre collègues : une livraison, une facture ou un problème de connexion à un site'],
maison:['À la maison','Ta journée et ton logement','une conversation à la maison sur ma journée et mon logement']};
const PF_SC19={marche:'Acheter des fruits au nombre',cafe:'Commander pour toute la table',famille:'Compter frères, sœurs et enfants',telephone:'Donner un numéro, chiffre par chiffre'};
const PF_ROT=['rencontre','cafe','famille','marche','maison','telephone','voyage','travail'],PF_Q=8;
const pfTxt=t=>String(t==null?'':t).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').trim();
function pfScenes(L){
  if(L.id==='l19')return['marche','cafe','famille','telephone'];
  const t=pfTxt(L.title+' '+(L.sub||'')).toLowerCase(),o=[],add=(...a)=>a.forEach(x=>{if(!o.includes(x))o.push(x)});
  if(/restaurant|café|manger|affam|assoiff/.test(t))add('cafe');
  if(/nombre|chiffre|combien|coûte|prix|acheter/.test(t))add('marche');
  if(/présent|pronom|ravi|ami|rencontr|invitation/.test(t))add('rencontre');
  if(/vacances|été|voyage|programme/.test(t))add('voyage');
  if(/travail|bureau|examen/.test(t))add('travail');
  if(/famille|avoir|meilleur/.test(t))add('famille');
  if(/malade|maison|appartement/.test(t))add('maison');
  const n=(L.n||1)%PF_ROT.length;for(let i=0;o.length<4&&i<8;i++)add(PF_ROT[(n+i)%8]);
  return o.slice(0,4)}
const pfDesc=(L,s)=>L.id==='l19'&&PF_SC19[s]||PF_SC[s][1];
const pfArt=(s,wide)=>{const[bg,b]=PF_SVG[s];
  if(wide&&s==='marche')return`<svg class="pf-art" role="img" aria-label="Un étal d’oranges, de citrons et de grenades au marché" viewBox="-90 34 570 244" preserveAspectRatio="xMidYMid slice" style="background:${bg}"><ellipse cx="-42" cy="180" rx="26" ry="92" fill="#0B6B5D"/><ellipse cx="434" cy="190" rx="26" ry="82" fill="#0B6B5D"/><path d="M38 60h10v220H38zM342 60h10v220h-10z" fill="#2A1A3E"/><path d="M150 230c0-52 22-76 60-76s60 24 60 76z" fill="#1F3BFF"/><rect x="198" y="132" width="24" height="32" fill="#B9724A"/><circle cx="210" cy="112" r="32" fill="#C98256"/><path d="M176 114c-4-34 14-48 34-48s40 14 35 48c-8-14-14-22-20-24-14 8-36 8-49 24z" fill="#2A1A3E"/><circle cx="200" cy="113" r="3" fill="#2A1A3E"/><circle cx="221" cy="113" r="3" fill="#2A1A3E"/><path d="M202 125q8 7 16 0" fill="none" stroke="#2A1A3E" stroke-width="3" stroke-linecap="round"/><path d="M24 44h342v16H24z" fill="#E8452C"/><path d="M24 60h57v10a28.500 22 0 0 1-57 0zM138 60h57v10a28.500 22 0 0 1-57 0zM252 60h57v10a28.500 22 0 0 1-57 0z" fill="#E8452C"/><path d="M81 60h57v10a28.500 22 0 0 1-57 0zM195 60h57v10a28.500 22 0 0 1-57 0zM309 60h57v10a28.500 22 0 0 1-57 0z" fill="#FFFFFF"/><g fill="#FF8A1F"><circle cx="66" cy="214" r="17"/><circle cx="100" cy="214" r="17"/><circle cx="83" cy="188" r="17"/></g><g fill="#FFF0A6"><ellipse cx="168" cy="217" rx="18" ry="13"/><ellipse cx="205" cy="217" rx="18" ry="13"/><ellipse cx="242" cy="217" rx="18" ry="13"/></g><g fill="#C2203F"><circle cx="296" cy="214" r="17"/><circle cx="330" cy="214" r="17"/></g><path d="M-400 230h1200v90H-400z" fill="#2A1A3E"/></svg>`;
  return`<svg class="${wide?'pf-art':'pf-thumb'}" aria-hidden="true" viewBox="${wide?'-110 0 350 150':'0 0 130 150'}" preserveAspectRatio="xMidYMid slice" style="background:${bg}">${b}</svg>`};

/* ---------- état et données enregistrées ---------- */
const PF_KEY='hebreu-gemini',PF_API='https://generativelanguage.googleapis.com/v1beta/',PF_WS='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent';
/* enregistrements de locuteurs natifs : { 'texte hébreu sans voyelles' : 'audio/fichier.mp3' }. Vide : le bouton « Écouter un natif » reste masqué. */
const PF_NATIF={};
const pfPlain=s=>String(s||'').replace(/[֑-ׇ]/g,'').replace(/[^א-ת ]/g,' ').replace(/\s+/g,' ').trim();
const pfCfg=()=>{try{const o=JSON.parse(localStorage.getItem(PF_KEY)||'null');return o&&o.k?o:null}catch(e){return null}};
const pfStore=()=>{if(!S.prof||typeof S.prof!=='object')S.prof=pfNorm(null);return S.prof};
function pfNorm(p){p=p&&typeof p==='object'?p:{};const arr=x=>Array.isArray(x)?x.filter(e=>e&&typeof e==='object'):[];
  const c=p.cur&&typeof p.cur==='object'&&typeof p.cur.l==='string'&&PF_SC[p.cur.s]?{l:p.cur.l,s:p.cur.s,q:Math.max(0,Math.min(PF_Q,+p.cur.q||0)),lines:arr(p.cur.lines).slice(-6)}:null;
  return{cur:c,err:arr(p.err).slice(-60),last:p.last&&typeof p.last==='object'?p.last:null}}
function pfMerge(a,b){a=pfNorm(a);b=pfNorm(b);const k=e=>pfPlain(e.juste_he||e.phrase_he)+'|'+e.faux,s=new Set(a.err.map(k));b.err.forEach(e=>{if(!s.has(k(e)))a.err.push(e)});
  a.err.sort((x,y)=>(x.t||0)-(y.t||0));if(!a.cur)a.cur=b.cur;if(!a.last||(b.last&&b.last.t>a.last.t))a.last=b.last||a.last;return pfNorm(a)}
const pfHe=(t,c)=>`<span class="he ${c||''}" lang="he" dir="rtl">${esc(H(t||''))}</span>`;

/* ---------- avec qui je parle ---------- */
const PF_NOM={f:['Yaël','Noa','Tamar','Michal','Shira','Maya'],m:['Daniel','Yonatan','Avi','Omer','Eitan','Nadav']};
/* « Varié » : un homme ou une femme selon la leçon et la scène, toujours la même personne pour une scène donnée */
function pfWho(l,s){const L=parFind(l),i=Math.max(0,pfScenes(L).indexOf(s)),n=(L.n||1),v=S.set.profV;const g=v==='f'||v==='m'?v:(n+i)%2?'f':'m';return{g,n:PF_NOM[g][(n+i)%6]}}
const PF_G={m:'un homme : אַתָּה (ata), לְךָ (lekha), שְׁלוֹמְךָ (shlomkha), רוֹצֶה (rotsé)',f:'une femme : אַתְּ (at), לָךְ (lakh), שְׁלוֹמֵךְ (shlomekh), רוֹצָה (rotsa)'};
const pfMe=()=>S.set.parG==='f'?'f':'m';

/* ---------- consigne du prof ---------- */
function pfErrLines(n){return pfStore().err.slice(-n).map(e=>`« ${pfTxt(e.faux)} » au lieu de « ${pfTxt(e.juste)} »${e.phrase_he?' ('+pfTxt(e.phrase_he)+')':''}${e.pourquoi?' : '+pfTxt(e.pourquoi):''}`)}
const PF_RULES=['- Si la transcription de ma réponse montre un chiffre (« 3 »), demande-moi de redire le mot avant de corriger.','- Ne corrige que les vraies erreurs : pas les variantes correctes, ni une transcription douteuse.','- Après deux blocages sur la même question, traduis-la en français et passe à une autre.'];
function pfPrompt(c){
  const L=parFind(c.l),P=parParts(L),sc=pfScenes(L),i=Math.max(0,sc.indexOf(c.s)),ord=[...sc.slice(i),...sc.slice(0,i)],e=pfErrLines(8),w=pfWho(c.l,c.s),me=pfMe(),ph=(Array.isArray(L.phrases)?L.phrases:[]).filter(Array.isArray).slice(0,6).map(x=>pfTxt(x[0])).filter(x=>/[א-ת]/.test(x));
  const base=Math.floor(c.q/4),seq=ord.slice(base%4).concat(ord.slice(0,base%4));
  return[`Tu es mon professeur particulier d’hébreu moderne, et tu joues ${w.n}, ${w.g==='m'?'un Israélien':'une Israélienne'} de langue maternelle hébraïque : c’est avec ${w.g==='m'?'lui':'elle'} que je parle. Parle avec un accent israélien naturel, à un débit lent et clair.`,
  `IMPORTANT, le genre. JE SUIS ${me==='m'?'UN HOMME':'UNE FEMME'}. Adresse-toi toujours à moi comme à ${PF_G[me]}. N’utilise jamais ${me==='m'?'le féminin':'le masculin'} pour me parler, ni en hébreu ni en français. Les phrases que tu me fais dire à la première personne sont au ${me==='m'?'masculin (אֲנִי רוֹצֶה, ani rotsé)':'féminin (אֲנִי רוֹצָה, ani rotsa)'}.`,
  `Toi, ${w.n}, tu es ${w.g==='m'?'un homme : parle de toi au masculin':'une femme : parle de toi au féminin'}. Je dois donc m’adresser à toi comme à ${PF_G[w.g]}. Si je me trompe de genre en te parlant, corrige-moi : c’est une vraie erreur.`,
  `Mon niveau : ${P.level}.`,`Situation de départ : ${PF_SC[seq[0]][2]}${L.id==='l19'?' ('+PF_SC19[seq[0]].toLowerCase()+')':''}.`,
  `La séance compte ${PF_Q} questions. Change de situation toutes les 4 questions ; la suivante sera : ${PF_SC[seq[1]][2]}.`,'','Comment me parler :',
  P.speak,'- Pose une seule question à la fois, puis attends ma réponse, même si je suis lent. Une ou deux phrases courtes au maximum, sans liste.','- '+P.tense,
  '- Si je fais une erreur, redis ma phrase correctement, explique l’erreur en une phrase en français, puis fais-moi répéter.',...PF_RULES,
  '- L’application écrit déjà tes phrases en hébreu et en phonétique : ne lis jamais la phonétique et n’épelle pas.',
  '- Ne fais pas de bilan à l’oral : l’application l’affiche. Après ma réponse à la dernière question, félicite-moi en une phrase et dis-moi de toucher « Bilan ».',
  ...(P.words?['','Mots de ma leçon à me faire utiliser : '+P.words]:[]),...(ph.length?['','Phrases de ma leçon, dont tu peux t’inspirer (adapte le genre) : '+ph.join(' / ')]:[]),...(P.hard?['','Mots que je rate souvent, à replacer : '+P.hard]:[]),
  ...(e.length?['','Mes erreurs des séances précédentes, à me faire retravailler dans la conversation : '+e.join(' ; ')+'.']:[]),
  ...(c.q&&c.lines&&c.lines.length?['',`Nous reprenons une séance commencée : ${c.q} question(s) déjà posée(s) sur ${PF_Q}. Derniers échanges : `+c.lines.map(x=>(x.w==='p'?'toi : ':'moi : ')+pfTxt(x.he||x.raw)).join(' / ')]:[])].join('\n')}

/* ---------- accès au modèle texte ---------- */
const pfErr=(m,o)=>Object.assign(new Error(m),o||{});
async function pfFetch(path,key,body){
  let r;const ac=new AbortController(),to=setTimeout(()=>ac.abort(),25000);
  try{r=await fetch(PF_API+path,{method:body?'POST':'GET',headers:Object.assign({'x-goog-api-key':key},body?{'Content-Type':'application/json'}:{}),body:body?JSON.stringify(body):undefined,signal:ac.signal,referrerPolicy:'strict-origin'})}
  catch(e){throw pfErr('Connexion à Gemini impossible. Vérifie ta connexion internet.')}finally{clearTimeout(to)}
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok){const m=j&&j.error&&j.error.message||'';throw pfErr(r.status===429?'Limite gratuite de Gemini atteinte pour le moment. Réessaie plus tard.':/api key|api_key/i.test(m)||r.status===401?'Clé refusée par Gemini. Vérifie que tu l’as copiée en entier.':r.status===403?'Gemini refuse l’accès avec cette clé (droits ou région).':'Erreur de Gemini ('+r.status+').',{status:r.status})}
  return j||{}}
async function pfModels(key){
  const j=await pfFetch('models?pageSize=1000',key),l=(j.models||[]).map(m=>({n:String(m.name||'').replace(/^models\//,''),a:m.supportedGenerationMethods||[]}));
  const live=l.filter(m=>m.a.includes('bidiGenerateContent')&&!/translate|extended|thinking/.test(m.n)).map(m=>m.n),txt=l.filter(m=>m.a.includes('generateContent')&&/flash/.test(m.n)&&!/live|image|tts|audio|robot|computer/.test(m.n)).map(m=>m.n);
  const pick=(a,p)=>p.find(x=>a.includes(x))||a[0];
  const o={live:pick(live,['gemini-3.8-live','gemini-3.1-flash-live-preview','gemini-2.5-flash-native-audio-preview-12-2025']),txt:pick(txt,['gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-3.8-flash','gemini-3.6-flash'])};
  if(!o.live)throw pfErr('Cette clé ne donne accès à aucun modèle vocal Gemini.');return o}
async function pfJson(sys,txt){
  const g=pfCfg();if(!g||!g.txt)throw pfErr('Aucun modèle texte.');
  const j=await pfFetch('models/'+encodeURIComponent(g.txt)+':generateContent',g.k,{systemInstruction:{parts:[{text:sys}]},contents:[{role:'user',parts:[{text:txt}]}],generationConfig:{responseMimeType:'application/json',temperature:.2}});
  const p=((j.candidates||[])[0]||{}).content;const s=(p&&p.parts||[]).filter(x=>!x.thought).map(x=>x.text||'').join('').replace(/^\s*```(?:json)?|```\s*$/g,'');return JSON.parse(s)}
const PF_ANN=w=>`Tu annotes une leçon orale d’hébreu moderne pour un francophone. Tu reçois la transcription automatique d’un échange : la réponse de l’élève, puis la réplique du professeur. L’élève est ${pfMe()==='f'?'UNE FEMME':'UN HOMME'} ; le professeur, ${w.n}, est ${w.g==='f'?'UNE FEMME':'UN HOMME'}. Réponds uniquement en JSON :
{"eleve":{"he":"…","phon":"…"},"prof":[{"he":"…","phon":"…","fr":"…"}],"corrections":[{"faux":"…","juste":"…","juste_he":"…","phrase_he":"…","phrase_phon":"…","phrase_fr":"…","pourquoi":"…"}],"nouvelle_question":true,"scene":"…"}
Règles :
- "he" : hébreu avec toutes les voyelles (nikoud). "phon" : phonétique latine à la française (kama tapouzim ata rotsé). "fr" : traduction française courte.
- Genre : la transcription n’a pas de voyelles, et des mots comme לך, שלך, שלומך, אותך s’écrivent pareil aux deux genres. Quand le professeur parle à l’élève, vocalise et translittère comme pour ${PF_G[pfMe()]}. Quand l’élève parle au professeur, comme pour ${PF_G[w.g]}, sauf si la transcription montre clairement l’autre genre. Au présent, רוצה dit par l’élève se lit ${pfMe()==='f'?'רוֹצָה (rotsa)':'רוֹצֶה (rotsé)'}.
- "prof" : une entrée par phrase dite en hébreu ; une phrase dite en français a "he" et "phon" vides et le texte dans "fr".
- "eleve" : ce que l’élève a dit, sans le corriger. Laisse "he" vide s’il n’a rien dit ou a parlé français.
- "corrections" : seulement les vraies erreurs que le professeur corrige dans sa réplique ; sinon []. "faux" et "juste" : le ou les mots en phonétique ; "juste_he" : le mot juste en hébreu ; "phrase_…" : la phrase entière corrigée ; "pourquoi" : la règle en français, 12 mots au maximum. Si la réponse de l’élève contient un chiffre écrit (« 3 »), aucune correction.
- "nouvelle_question" : true si le professeur pose une nouvelle question, false s’il fait répéter ou reformule la même.
- "scene" : la situation en cours, parmi : ${Object.keys(PF_SC).join(', ')}.
N’invente rien qui ne soit pas dans la transcription.`;
const pfS=(x,n)=>pfTxt(x).slice(0,n||220);
const pfCorr=c=>c&&c.faux&&c.juste&&pfPlain(c.faux+c.juste)+c.faux!==pfPlain(c.juste+c.faux)+c.juste?{faux:pfS(c.faux,80),juste:pfS(c.juste,80),juste_he:pfS(c.juste_he,80),phrase_he:pfS(c.phrase_he),phrase_phon:pfS(c.phrase_phon),phrase_fr:pfS(c.phrase_fr),pourquoi:pfS(c.pourquoi,160)}:null;

/* ---------- moteur vocal ---------- */
let PV=null;/* séance en cours : {c, st, ctx, ws, stream, log, …} */
const PF_ST={co:'Connexion…',ec:'À toi de parler',pa:'Le prof parle…',re:'Reconnexion…',mu:'Micro coupé'};
const pfB64=buf=>{const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
function pfState(st){if(!PV)return;PV.st=st;const e=document.getElementById('pf-st');if(e){e.textContent=PF_ST[PV.mute&&st==='ec'?'mu':st]||'';e.parentElement.dataset.st=PV.mute&&st==='ec'?'mu':st}}
/* appelé directement par le toucher : l'iPhone n'autorise le son et le micro qu'à ce moment */
async function pfStart(){
  const cfg=pfCfg(),c=pfStore().cur;if(!cfg||!c||PV)return;stopSay();
  const v=PV={c,cfg,who:pfWho(c.l,c.s),log:[],inT:'',outT:'',src:new Set(),at:0,turn:[],last:[],q:Promise.resolve(),users:0,t0:Date.now(),handle:null,tries:0,st:'co'};
  try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch(e){}
  try{v.ctx=new(window.AudioContext||window.webkitAudioContext)();v.ctx.resume().catch(()=>{})}catch(e){return pfFail('Ce navigateur ne permet pas la conversation vocale.')}
  pfDraw();pfState('co');
  try{
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!v.ctx.audioWorklet)throw pfErr('Ce navigateur ne donne pas accès au micro.');
    const st=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    if(PV!==v){st.getTracks().forEach(t=>t.stop());return}
    v.stream=st;await v.ctx.audioWorklet.addModule('prof-micro.js');if(PV!==v)return;
    v.mic=v.ctx.createMediaStreamSource(st);v.node=new AudioWorkletNode(v.ctx,'micro',{numberOfInputs:1,numberOfOutputs:0});v.mic.connect(v.node);
    v.node.port.onmessage=e=>pfMic(v,e.data);
    st.getAudioTracks()[0].onended=()=>{if(PV===v)pfFail('Le micro s’est arrêté. Touche « Reprendre ».')};
  }catch(e){if(PV===v)pfFail(/NotAllowed|Security/.test(e.name)?'Le micro est bloqué. Autorise-le pour ce site dans les réglages du navigateur (iPhone : Réglages › Apps › Safari › Micro), puis réessaie.':/NotFound/.test(e.name)?'Aucun micro trouvé sur cet appareil.':e.message||'Le micro n’a pas démarré.');return}
  try{if(navigator.wakeLock)v.wl=await navigator.wakeLock.request('screen')}catch(e){}
  if(PV===v)pfConnect(v)}
function pfMic(v,d){if(PV!==v)return;const m=document.getElementById('pf-lvl');const parle=v.st==='pa'||v.ctx.currentTime<v.at+.25,off=v.mute||(parle&&!S.set.profBI);
  if(m)m.style.transform='scaleX('+(off?0:Math.min(1,d.niv*2.500).toFixed(2))+')';
  if(!v.ok||!v.ws||v.ws.readyState!==1)return;
  v.ws.send(JSON.stringify({realtimeInput:{audio:{data:pfB64(off?new ArrayBuffer(d.b.byteLength):d.b),mimeType:'audio/pcm;rate=16000'}}}))}
function pfConnect(v){
  v.ok=false;let ws;try{ws=new WebSocket(PF_WS+'?key='+encodeURIComponent(v.cfg.k))}catch(e){return pfFail('Connexion à Gemini impossible.')}
  v.ws=ws;ws.binaryType='arraybuffer';const to=setTimeout(()=>{if(PV===v&&v.ws===ws&&!v.ok){v.ws=null;try{ws.close()}catch(e){}pfFail('Gemini ne répond pas. Vérifie ta connexion et réessaie.')}},15000);
  ws.onopen=()=>ws.send(JSON.stringify({setup:{model:'models/'+v.cfg.live,
    generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:v.who.g==='m'?'Puck':'Kore'}}}},
    systemInstruction:{parts:[{text:v.sys||(v.sys=pfPrompt(v.c))}]},inputAudioTranscription:{},outputAudioTranscription:{},
    realtimeInputConfig:{automaticActivityDetection:{silenceDurationMs:1200,prefixPaddingMs:200}},
    contextWindowCompression:{slidingWindow:{}},sessionResumption:v.handle?{handle:v.handle}:{}}}));
  ws.onmessage=e=>{if(PV!==v||v.ws!==ws)return;let m;try{m=JSON.parse(typeof e.data==='string'?e.data:new TextDecoder().decode(e.data))}catch(x){return}pfMsg(v,m,to)};
  ws.onclose=e=>{clearTimeout(to);if(PV!==v||v.ws!==ws)return;v.ws=null;const r=e.reason||'';
    if(/api key/i.test(r))return pfFail('Clé refusée par Gemini. Vérifie-la dans les réglages de la voix.');
    if(/quota|exhaust|rate limit|billing/i.test(r))return pfFail('Limite gratuite de Gemini atteinte pour le moment. Réessaie plus tard.');
    if(v.handle&&v.tries<3){v.tries++;pfState('re');setTimeout(()=>{if(PV===v)pfConnect(v)},600*v.tries);return}
    pfFail('La conversation s’est coupée'+(r?' ('+r.slice(0,140)+')':'')+'. Touche « Reprendre ».')}}
function pfMsg(v,m,to){
  if(m.setupComplete){clearTimeout(to);v.ok=true;pfState('ec');
    if(!v.begun){v.begun=true;v.ws.send(JSON.stringify({realtimeInput:{text:(v.c.q?'Reprends la conversation : pose-moi la question suivante en hébreu.':'Commence : salue-moi en hébreu, dis ton prénom et pose ta première question.')+(pfMe()==='m'?' Je suis un homme : אַתָּה, au masculin.':' Je suis une femme : אַתְּ, au féminin.')}}))}return}
  if(m.sessionResumptionUpdate&&m.sessionResumptionUpdate.resumable&&m.sessionResumptionUpdate.newHandle)v.handle=m.sessionResumptionUpdate.newHandle;
  if(m.goAway)v.away=true;
  const s=m.serverContent;if(s){
    if(s.inputTranscription&&s.inputTranscription.text){if(!v.inT)v.live=null;v.inT+=s.inputTranscription.text;pfLive()}
    if(s.outputTranscription&&s.outputTranscription.text){v.outT+=s.outputTranscription.text;pfLive()}
    if(s.modelTurn)(s.modelTurn.parts||[]).forEach(p=>{const d=p.inlineData;if(d&&d.data&&/audio/.test(d.mimeType||'audio')){v.tries=0;pfPlay(v,d.data,+((/rate=(\d+)/.exec(d.mimeType||'')||[])[1]||24000))}});
    if(s.interrupted){pfHush(v);pfTurn(v)}else if(s.turnComplete)pfTurn(v)}
  if(v.away&&!v.src.size&&v.st!=='pa'){v.away=false;if(v.handle){const w=v.ws;v.ws=null;try{w.close()}catch(e){}pfState('re');pfConnect(v)}}}
function pfBuf(v,b64,rate){const s=atob(b64),n=s.length>>1,b=v.ctx.createBuffer(1,Math.max(1,n),rate),c=b.getChannelData(0);for(let i=0;i<n;i++){let x=s.charCodeAt(2*i)|s.charCodeAt(2*i+1)<<8;if(x>32767)x-=65536;c[i]=x/32768}return b}
function pfSched(v,b){const n=v.ctx.createBufferSource();n.buffer=b;n.connect(v.ctx.destination);v.at=Math.max(v.at,v.ctx.currentTime+.06);n.start(v.at);v.at+=b.duration;v.src.add(n);if(v.st!=='pa')pfState('pa');
  n.onended=()=>{v.src.delete(n);if(PV===v&&!v.src.size)setTimeout(()=>{if(PV===v&&!v.src.size&&v.st==='pa')pfState('ec')},200)}}
function pfPlay(v,d,r){const b=pfBuf(v,d,r);v.turn.push(b);pfSched(v,b)}
function pfHush(v){v.src.forEach(n=>{n.onended=null;try{n.stop()}catch(e){}});v.src.clear();v.at=0;if(v.st==='pa')pfState('ec')}
/* fin d'un tour du prof : bulles provisoires tout de suite, puis version avec voyelles et phonétique */
function pfTurn(v){
  const u=v.inT.trim(),p=v.outT.trim();v.inT=v.outT='';if(v.turn.length){v.last=v.turn;v.turn=[]}if(!u&&!p){pfLive();return}
  const x={u:u?{w:'e',raw:u}:null,p:p?{w:'p',raw:p}:null,co:[]};if(u)v.users++;v.log.push(x);pfLog();
  v.q=v.q.then(()=>pfAnnotate(v,x,u,p))}
async function pfAnnotate(v,x,u,p){
  let a=null;if(Date.now()>(v.pause||0)){try{a=await pfJson(PF_ANN(v.who),`Élève : ${u||'(rien)'}\nProfesseur : ${p||'(rien)'}`)}catch(e){if(e.status===429)v.pause=Date.now()+6e4;x.brut=true}}else x.brut=true;
  if(a&&typeof a==='object'){
    if(x.u&&a.eleve&&a.eleve.he){x.u.he=pfS(a.eleve.he);x.u.phon=pfS(a.eleve.phon)}
    if(x.p&&Array.isArray(a.prof)&&a.prof.length)x.p.ph=a.prof.slice(0,8).map(f=>({he:pfS(f&&f.he),phon:pfS(f&&f.phon),fr:pfS(f&&f.fr)})).filter(f=>f.he||f.fr);
    /* un chiffre dans la transcription : le mot prononcé est inconnu, donc aucune correction */
    if(!/\d/.test(u)&&u&&Array.isArray(a.corrections)){x.co=a.corrections.map(pfCorr).filter(Boolean).slice(0,3)}
    if(PF_SC[a.scene]&&pfScenes(parFind(v.c.l)).includes(a.scene))v.scene=a.scene}
  if(p&&v.c.q<PF_Q&&(a&&typeof a.nouvelle_question==='boolean'?a.nouvelle_question:/[?؟]/.test(p)))v.c.q++;
  if(v.c.q>=PF_Q&&u&&v.q8)v.fini=true;if(v.c.q>=PF_Q)v.q8=true;
  v.c.lines=v.log.flatMap(y=>[y.u,y.p]).filter(Boolean).slice(-6).map(y=>({w:y.w,raw:y.raw.slice(0,200),he:y.he||(y.ph&&y.ph.map(f=>f.he||f.fr).join(' ').slice(0,200))||''}));save();
  if(PV===v||PF_OLD===v){pfLog();pfHead()}}
function pfClose(v){try{if(v.ws){v.ws.onclose=null;v.ws.close()}}catch(e){}v.ws=null;pfHush(v);try{v.stream&&v.stream.getTracks().forEach(t=>{t.onended=null;t.stop()})}catch(e){}
  try{v.node&&(v.node.port.onmessage=null,v.node.disconnect());v.mic&&v.mic.disconnect()}catch(e){}try{v.ctx&&v.ctx.close()}catch(e){}try{v.wl&&v.wl.release()}catch(e){}
  try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}}
/* PF_OLD : séance interrompue, dont les échanges restent disponibles pour le bilan */
let PF_OLD=null;
const pfJoin=v=>{if(PF_OLD&&PF_OLD.c===v.c){v.log=PF_OLD.log.concat(v.log);v.users+=PF_OLD.users;v.q=Promise.all([PF_OLD.q,v.q])}return v};
function pfStop(msg){const v=PV;if(!v)return null;if(v.inT.trim()||v.outT.trim())pfTurn(v);PV=null;pfClose(v);PF_OLD=v.log.length?pfJoin(v):PF_OLD;PF_MSG=msg||'';return v}
let PF_MSG='';
function pfFail(m){pfStop(m);if(view&&view.prof){pfDraw();const e=document.getElementById('pf-msg');if(e)e.focus()}}
async function pfBilan(){
  pfStop();const v=PF_OLD,c=pfStore().cur;if(!c)return go('#/scenes');if(!v||!v.log.length){toast('Parle d’abord un peu avec le prof : le bilan se fait à partir de tes phrases.');return}
  PF_OLD=null;const R={l:c.l,s:c.s,t:Date.now(),err:[],mots:[],phr:[],wait:true};pfStore().last=R;S.prof.cur=null;save();go('#/bilan-prof');
  await v.q;const seen=new Set();R.err=v.log.flatMap(x=>x.co).filter(e=>{const k=e.faux+'|'+e.juste;return seen.has(k)?false:seen.add(k)}).slice(0,12);
  const L=parFind(c.l),txt=v.log.map(x=>(x.u?'Élève : '+x.u.raw+'\n':'')+(x.p?'Professeur : '+x.p.raw:'')).join('\n').slice(-9000);
  try{const a=await pfJson(`Voici la transcription d’une séance orale d’hébreu moderne (élève ${S.set.parG==='f'?'femme':'homme'}, francophone). Réponds uniquement en JSON : {"mots":[{"he":"…","phon":"…","fr":"…"}],"phrases":[{"he":"…","phon":"…","fr":"…"}]}. "mots" : 2 à 4 mots utiles que le professeur a employés et que l’élève n’a pas dits lui-même. "phrases" : exactement 3 phrases courtes et correctes à redire, dites dans la séance, en commençant par celles où l’élève s’est trompé, sous leur forme corrigée. Hébreu avec toutes les voyelles, phonétique latine à la française. N’ajoute rien d’étranger à la séance.`,txt+(R.err.length?'\n\nErreurs : '+R.err.map(e=>e.faux+' → '+e.juste+' : '+e.phrase_he).join(' ; '):''));
    const f=(l,n)=>(Array.isArray(l)?l:[]).filter(x=>x&&/[א-ת]/.test(x.he||'')).slice(0,n).map(x=>({he:pfS(x.he),phon:pfS(x.phon),fr:pfS(x.fr)}));R.mots=f(a.mots,4);R.phr=f(a.phrases,3)}catch(e){R.part=true}
  /* complément : phrases corrigées, puis phrases de la leçon (données de l'application) */
  const add=(he,phon,fr)=>{if(R.phr.length<3&&he&&!R.phr.some(p=>pfPlain(p.he)===pfPlain(he)))R.phr.push({he,phon:phon||'',fr:fr||''})};
  R.err.forEach(e=>add(e.phrase_he,e.phrase_phon,e.phrase_fr));if(R.phr.length<3)(L.phrases||[]).forEach(p=>{if(Array.isArray(p))add(p[0],p[1],p[2])});
  if(!R.phr.length)(L.itemIds||[]).map(i=>ITEMS[i]).filter(x=>x&&x.kind==='phrase').forEach(x=>add(x.he,x.tr,x.fr));
  delete R.wait;const E=pfStore().err;R.err.forEach(e=>{const i=E.findIndex(o=>o.faux===e.faux&&o.juste===e.juste);if(i>=0)E.splice(i,1);E.push(Object.assign({l:c.l,t:R.t},e))});S.prof=pfNorm(S.prof);S.prof.last=R;
  if(v.users>=3)recordSession({kind:'prof',ref:c.l});save();if((location.hash||'')==='#/bilan-prof')route()}
/* une conversation d'au moins 3 réponses compte comme une séance du jour */

/* ---------- écrans ---------- */
const pfSeg=(id,t,k,cur,o)=>`<div class="pf-g"><h2 id="${id}">${t}</h2><div class="pf-seg n${o.length}" role="group" aria-labelledby="${id}">${o.map(([v,l])=>`<button type="button" data-pf-seg="${k}" data-v="${v}" aria-pressed="${cur===v}">${l}</button>`).join('')}</div></div>`;
const pfG=()=>pfSeg('pf-gt','Je parle avec','profV',S.set.profV==='f'||S.set.profV==='m'?S.set.profV:'v',[['v','Les deux'],['f','Une femme'],['m','Un homme']]);
const pfAvec=(l,s)=>{const w=pfWho(l,s);return`Avec ${w.n}, ${w.g==='f'?'une femme':'un homme'}`};
function pfCurDef(){const c=pfStore().cur;if(c&&parFind(c.l))return c;const L=parFind(parDefault())||LESSONS[0];return{l:L.id,s:pfScenes(L)[0],q:0,lines:[],neuf:1}}
const pfLname=L=>`Leçon ${L.n}, ${esc(pfTxt(L.title))}`;
/* bloc de l'accueil : scène en cours, points à retravailler, réglage, autre scène */
function pfHome(){
  const c=pfCurDef(),L=parFind(c.l),er=pfStore().err.slice().reverse(),it=er.slice(0,2).map(e=>[e.phrase_he||e.juste_he,e.phrase_phon||e.juste,e.phrase_fr||e.pourquoi]).filter(x=>x[0]);
  hardIds().map(i=>ITEMS[i]).filter(Boolean).forEach(x=>{if(it.length<2)it.push([x.he,x.tr,x.fr])});
  return`<section class="pf-hero" aria-labelledby="pf-ht">${pfArt(c.s,true)}<div class="pf-hb"><div><h2 id="pf-ht">${PF_SC[c.s][0]}</h2><p>${pfLname(L)}.${c.q?` Question ${c.q} sur ${PF_Q}`:' '+pfAvec(L.id,c.s)}</p></div><a class="btn" href="#/prof?l=${c.l}&s=${c.s}">${c.q?'Reprendre':'Parler avec le prof'}</a></div></section>
  ${it.length?`<section aria-labelledby="pf-rt" class="pf-re"><div class="pf-rh"><h2 id="pf-rt">À retravailler</h2>${er.length?`<a href="#/erreurs">Mes erreurs (${er.length})</a>`:''}</div><div class="pf-2">${it.map(x=>`<div class="pf-err">${pfHe(x[0])}${x[1]&&S.set.tr?`<span>${esc(x[1])}</span>`:''}<small>${esc(x[2]||'')}</small></div>`).join('')}</div></section>`:''}
  ${pfG()}<a class="btn pf-dark" href="#/scenes?l=${c.l}">Choisir une autre scène</a>`}
function pfAll(id){return(/^ia\d/.test(id)?INTERA:/^ip\d/.test(id)?INTERP:/^i\d/.test(id)?INTER:/^d\d/.test(id)?DEB:LESSONS).filter(x=>!x.soon)}
function rScenes(l){
  const c=pfStore().cur,L=(l&&parFind(l))||parFind(pfCurDef().l),A=pfAll(L.id),i=A.findIndex(x=>x.id===L.id),nav=(x,t,d)=>x?`<a class="pf-ar" href="#/scenes?l=${x.id}" aria-label="Leçon ${x.n}">${d}</a>`:'<span class="pf-ar" aria-hidden="true"></span>';
  const ch=d=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  return`<div class="pf stack"><div class="pf-lt">${nav(A[i-1],'',ch('M12 4l-6 6 6 6'))}<div><p>${esc(levelById(parLevel(L.id)).name)} · Leçon ${L.n}</p><h1>${esc(pfTxt(L.title))}</h1></div>${nav(A[i+1],'',ch('M8 4l6 6-6 6'))}</div>
  <div class="pf-list">${pfScenes(L).map(s=>{const on=c&&c.l===L.id&&c.s===s&&c.q;return`<a class="pf-sc${on?' on':''}" href="#/prof?l=${L.id}&s=${s}">${pfArt(s)}<span class="pf-sb"><b>${PF_SC[s][0]}</b><span>${esc(pfDesc(L,s))}</span><small>${pfAvec(L.id,s)}</small>${on?`<em>En cours, ${c.q} sur ${PF_Q}</em>`:''}</span></a>`}).join('')}</div>
  ${pfG()}<details class="card"><summary>Mon genre, interruption et clé Gemini</summary><div class="stack pf-set">${pfSettings()}</div></details></div>`}
function pfSettings(){const g=pfCfg();return`${pfSeg('pf-me','Je suis','parG',pfMe(),[['m','Un homme'],['f','Une femme']])}<p class="muted small">Le prof te parle toujours à ce genre.</p>
  <label class="switch"><span>Pouvoir l’interrompre<br><span class="muted small">Avec des écouteurs seulement : sinon, il entend sa propre voix</span></span><input type="checkbox" data-pf-set="profBI" ${S.set.profBI?'checked':''}></label>
  ${g?`<p class="muted small">Clé enregistrée sur cet appareil (…${esc(g.k.slice(-4))}). Modèle vocal : ${esc(g.live)}.</p><button type="button" class="btn ghost danger" data-pf-del>Supprimer la clé de cet appareil</button>`:'<p class="muted small">Aucune clé Gemini sur cet appareil.</p>'}`}
function pfKeyForm(){return`<section class="card stack"><h2>Une clé Gemini, une seule fois</h2><p>La voix du prof vient de Gemini (Google). Il faut ta propre clé, gratuite dans les limites de Google.</p>
  <ol class="par-steps"><li>Ouvre <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a> et connecte-toi avec ton compte Google.</li><li>Touche « Créer une clé API », puis copie-la.</li><li>Colle-la ici.</li></ol>
  <form data-pf-form class="stack"><label class="par-f"><span>Clé Gemini</span><input id="pf-key" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></label><button class="btn">Enregistrer la clé</button><p id="pf-kst" class="small" role="status"></p></form>
  <p class="muted small">La clé reste sur cet appareil. Elle n’est ni publiée, ni incluse dans ta sauvegarde. Pendant une conversation, ta voix et le texte sont envoyés à Google : ne parle de rien de confidentiel.</p></section>`}
function rProf(l,s){
  const P=pfStore(),L=(l&&parFind(l))||parFind(pfCurDef().l);s=PF_SC[s]&&pfScenes(L).includes(s)?s:pfScenes(L)[0];
  if(!P.cur||P.cur.l!==L.id||P.cur.s!==s){if(PV)pfStop();P.cur={l:L.id,s,q:0,lines:[]};PF_OLD=null;PF_MSG='';save()}
  return'<div class="pf pf-conv" id="pf-c"></div>'}
function pfDraw(){
  const r=document.getElementById('pf-c'),c=pfStore().cur;if(!r||!c)return;const L=parFind(c.l),on=!!PV,sc=(PV&&PV.scene)||c.s,old=PF_OLD&&PF_OLD.c===c;
  r.innerHTML=`<div class="pf-top"><a class="back" href="#/scenes?l=${c.l}" aria-label="Retour aux scènes">‹</a><div class="pf-tt"><h1 id="pf-h">${PF_SC[sc][0]}</h1><p>${pfAvec(c.l,c.s)}</p></div><button type="button" class="pf-bil" data-pf-bilan ${on||old?'':'disabled'}>Bilan</button></div><div id="pf-bar"></div>
  <div id="pf-artw">${pfArt(sc,true)}</div>
  ${!pfCfg()?pfKeyForm():`<div id="pf-log" class="pf-log"></div>
  ${on?`<div class="pf-dock"><div class="pf-mic"><span class="pf-dot" aria-hidden="true"></span><span id="pf-st" role="status"></span><span class="pf-lv" aria-hidden="true"><i id="pf-lvl"></i></span></div><div class="pf-2"><button type="button" class="btn pf-w" data-pf-mute aria-pressed="${!!PV.mute}">${PV.mute?'Rouvrir le micro':'Couper le micro'}</button><button type="button" class="btn pf-dark" data-pf-rep>Répéter</button></div><button type="button" class="btn pf-w" data-pf-nat hidden>Écouter un natif</button></div>`
  :`<div class="pf-go stack">${PF_MSG?`<p id="pf-msg" class="pf-err" role="alert" tabindex="-1">${esc(PF_MSG)}</p>`:''}<p>${pfLname(L)}. ${esc(pfDesc(L,c.s))}.</p><button type="button" class="btn" data-pf-start>${c.q||old?'Reprendre':'Commencer à parler'}</button>${c.q?'<button type="button" class="btn ghost" data-pf-zero>Recommencer depuis le début</button>':''}<p class="muted small">Le prof parle, puis c’est à toi : prends ton temps. Dis « je ne sais pas » si tu bloques. Il faut une connexion internet.</p></div>`}`}`;
  pfHead();pfLog();if(on)pfState(PV.st)}
function pfHead(){const c=PV?PV.c:pfStore().cur,b=document.getElementById('pf-bar');if(!b||!c)return;
  b.innerHTML=`<div class="pf-bar" role="img" aria-label="Question ${c.q} sur ${PF_Q}">${Array.from({length:PF_Q},(_,i)=>`<i class="${i<c.q?'on':''}"></i>`).join('')}</div>`;
  const s=(PV&&PV.scene)||c.s,h=document.getElementById('pf-h');if(h&&h.textContent!==PF_SC[s][0]){h.textContent=PF_SC[s][0];document.getElementById('pf-artw').innerHTML=pfArt(s,true)}}
/* masculin / féminin : paires de la leçon, avec le bon mot surligné */
const PF_NUM={un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10};
function pfPairs(L){const m={};(L.words||[]).forEach(w=>{if(!Array.isArray(w))return;const g=/^(.*?)\s*\((masc|fém)/.exec(w[2]||'');if(!g)return;let k=g[1].trim();if(k==='une')k='un';(m[k]=m[k]||{})[g[2]==='masc'?'m':'f']=w[0]});
  return Object.entries(m).filter(([,v])=>v.m&&v.f).map(([k,v])=>({k:PF_NUM[k]||k,m:v.m,f:v.f}))}
function pfTable(co){const L=parFind(pfStore().cur.l),P=pfPairs(L);if(!P.length||!co)return'';const w=pfPlain((co.juste_he||'')).split(' ');let g='',i=P.findIndex(p=>w.includes(pfPlain(p.m))&&(g='m')||w.includes(pfPlain(p.f))&&(g='f'));if(i<0)return'';
  const a=Math.max(0,Math.min(i-1,P.length-3));return`<table class="pf-tab"><caption class="sr-only">Masculin et féminin, le bon mot est surligné</caption><thead><tr><td></td><th scope="col">Masculin</th><th scope="col">Féminin</th></tr></thead><tbody>${P.slice(a,a+3).map(p=>`<tr><th scope="row">${esc(p.k)}</th>${['m','f'].map(x=>`<td>${p===P[i]&&x===g?`<mark>${pfHe(p[x])}</mark>`:pfHe(p[x])}</td>`).join('')}</tr>`).join('')}</tbody></table>`}
const pfTr=t=>t&&S.set.tr?`<span class="pf-ph">${esc(t)}</span>`:'';
function pfBub(x){let h='';
  if(x.u)h+=`<div class="pf-b me">${x.u.he?pfHe(x.u.he)+pfTr(x.u.phon):`<span dir="auto" class="pf-raw">${esc(x.u.raw)}</span>`}</div>`;
  x.co.forEach(c=>{h+=`<div class="pf-b co"><s>${esc(c.faux)}</s> <strong>${esc(c.juste)}</strong>${c.pourquoi?' : '+esc(c.pourquoi):''}</div>`});
  if(x.p)h+=`<div class="pf-b pr">${x.p.ph?x.p.ph.map(f=>f.he?`${pfHe(f.he)}${pfTr(f.phon)}<span class="pf-fr">${esc(f.fr)}</span>`:`<span class="pf-fx">${esc(f.fr)}</span>`).join(''):`<span dir="auto" class="pf-raw">${esc(x.p.raw)}</span>`}</div>`;return h}
function pfLog(){const e=document.getElementById('pf-log');if(!e)return;const c=pfStore().cur,old=PF_OLD&&PF_OLD.c===c?PF_OLD.log:[],l=old.concat(PV?PV.log:[]);
  const co=l.slice(-3).flatMap(x=>x.co).pop(),fini=PV&&PV.fini;
  e.innerHTML=l.map(pfBub).join('')+'<div id="pf-live"></div>'+pfTable(co)+(l.some(x=>x.p&&x.p.ph)?'<p class="muted small">Voyelles, traductions et corrections proposées par l’IA, non vérifiées.</p>':'')+(l.length&&l[l.length-1].brut?'<p class="muted small">Voyelles et corrections indisponibles pour cet échange.</p>':'')+(fini?'<button type="button" class="btn" data-pf-bilan>Séance terminée : voir mon bilan</button>':'');
  pfLive();const n=l[l.length-1],ph=n&&n.p&&n.p.ph&&n.p.ph.find(f=>PF_NATIF[pfPlain(f.he)]),b=document.querySelector('[data-pf-nat]');if(b){b.hidden=!ph;if(ph)b.dataset.pfNat=PF_NATIF[pfPlain(ph.he)]}}
function pfLive(){const e=document.getElementById('pf-live');if(!e||!PV)return;e.innerHTML=(PV.inT.trim()?`<div class="pf-b me"><span dir="auto" class="pf-raw">${esc(PV.inT.trim())}</span></div>`:'')+(PV.outT.trim()?`<div class="pf-b pr"><span dir="auto" class="pf-raw">${esc(PV.outT.trim())}</span></div>`:'');
  if(PV.log.length||PV.outT){const t=document.getElementById('pf-log').getBoundingClientRect(),d=document.querySelector('.pf-dock'),lim=innerHeight-(d?d.offsetHeight:0)-12;if(t.bottom>lim)window.scrollBy(0,t.bottom-lim)}}
function rBilan(){
  const R=pfStore().last;if(!R)return`<div class="pf stack"><h1>Bilan de séance</h1><p class="card">Aucune séance pour l’instant.</p><a class="btn" href="#/scenes">Choisir une scène</a></div>`;
  if(R.wait&&Date.now()-R.t>12e4)delete R.wait;
  const L=parFind(R.l)||LESSONS[0],sc=pfScenes(L),nx=sc[(sc.indexOf(R.s)+1)%sc.length];
  return`<div class="pf stack"><h1>Bilan de séance</h1>${R.wait?'<p class="card" role="status">Je prépare ton bilan…</p>':`
  <section class="pf-sec"><h2>Mes erreurs</h2>${R.err.length?R.err.map(e=>`<div class="pf-err pf-l"><p><s>${esc(e.faux)}</s> <strong>${esc(e.juste)}</strong></p>${e.phrase_he?pfHe(e.phrase_he):''}${e.pourquoi?`<small>${esc(e.pourquoi)}</small>`:''}</div>`).join(''):'<p class="card">Aucune erreur relevée dans cette séance.</p>'}</section>
  ${R.mots.length?`<section class="pf-sec"><h2>Mots nouveaux</h2><div class="pf-2">${R.mots.map(m=>`<div class="pf-new">${pfHe(m.he)}<span>${esc([m.phon,m.fr].filter(Boolean).join(', '))}</span></div>`).join('')}</div></section>`:''}
  ${R.phr.length?`<section class="pf-sec"><h2>${R.phr.length===3?'Trois phrases':'Phrases'} à redire</h2><div class="pf-phr">${R.phr.map((p,i)=>`<div><button type="button" class="spk pf-pl" data-say="${esc(p.he)}" aria-pressed="false" aria-label="Écouter la phrase ${i+1}"><svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18" fill="currentColor"><path d="M2 1l13 8-13 8z"/></svg></button><div>${pfHe(p.he)}${pfTr(p.phon)}<span class="pf-fr">${esc(p.fr)}</span></div></div>`).join('')}</div></section>`:''}
  <p class="muted small">${R.part?'Gemini n’a pas pu compléter ce bilan : les phrases viennent de tes corrections et de ta leçon. ':'Contenu proposé par l’IA, non vérifié. '}Écoute avec la voix de ton appareil. Tes erreurs seront reprises à la prochaine séance.</p>`}
  <div class="pf-2"><a class="btn pf-w" href="#/">Terminer</a><a class="btn pf-dark" href="#/prof?l=${L.id}&s=${nx}">Scène suivante</a></div></div>`}
function rErreurs(){const E=pfStore().err;return`<div class="pf stack"><div class="top"><a class="back" href="#/" aria-label="Retour à l’accueil">‹</a><h1>Mes erreurs</h1></div><p class="muted">Le prof reprend les 8 plus récentes à chaque séance. Retire celles que tu maîtrises.</p>${E.length?E.map((e,i)=>`<div class="pf-err pf-l"><p><s>${esc(e.faux)}</s> <strong>${esc(e.juste)}</strong></p>${e.phrase_he?pfHe(e.phrase_he):''}<small>${esc(e.pourquoi||'')}</small><button type="button" class="btn small pf-w" data-pf-ok="${i}">C’est acquis</button></div>`).reverse().join(''):'<p class="card">Aucune erreur à retravailler.</p>'}</div>`}

/* dans les leçons : section « À l'oral » (avant la vidéo) et raccourci en tête */
const pfTiles=id=>{const L=parFind(id);return`<div class="pf-tiles">${pfScenes(L).map(s=>`<a href="#/prof?l=${id}&s=${s}">${pfArt(s,true)}<b>${PF_SC[s][0]}</b><small>${pfAvec(id,s)}</small></a>`).join('')}</div><p class="muted small">Le prof utilise les mots et les phrases de cette leçon, puis te donne un bilan. Connexion internet nécessaire.</p>`};
const pfLesson=id=>`<section class="card stack pf-les"><h2>À l’oral</h2>${pfTiles(id)}</section>`;
function pfLessonTop(){const m=/^#\/(?:cours|debutant|inter|plus|avance)\/([a-z]+\d+)(?:\/|$)/.exec((location.hash||'').split('?')[0]),L=m&&parFind(m[1]),t=document.querySelector('#app>.top');
  if(L&&!L.soon&&t&&!document.querySelector('.pf-lgo'))t.insertAdjacentHTML('afterend',`<a class="pf-lgo" href="#/scenes?l=${L.id}">${svgI('mic')}<span>Parler de cette leçon avec le prof</span><span class="chev" aria-hidden="true">›</span></a>`)}

/* ---------- gestes ---------- */
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(q('[data-pf-start]'))return void pfStart();
  if(q('[data-pf-bilan]'))return void pfBilan();
  if(q('[data-pf-zero]')){const c=pfStore().cur;c.q=0;c.lines=[];PF_OLD=null;PF_MSG='';save();return pfDraw()}
  if(b=q('[data-pf-mute]')){if(!PV)return;PV.mute=!PV.mute;b.setAttribute('aria-pressed',PV.mute);b.textContent=PV.mute?'Rouvrir le micro':'Couper le micro';return pfState(PV.st)}
  if(q('[data-pf-rep]')){const v=PV;if(v&&!v.src.size&&v.last.length)v.last.forEach(x=>pfSched(v,x));else if(v&&!v.last.length)toast('Le prof n’a pas encore parlé.');return}
  if((b=q('[data-pf-nat]'))&&b.dataset.pfNat){new Audio(b.dataset.pfNat).play().catch(()=>toast('Enregistrement indisponible.'));return}
  if(b=q('[data-pf-seg]')){const k=b.dataset.pfSeg;S.set[k]=b.dataset.v;save();if(k==='profV'&&!(view&&view.tab==='set')){const y=scrollY;route();window.scrollTo(0,y);const f=document.querySelector(`[data-pf-seg="${k}"][data-v="${S.set[k]}"]`);if(f)f.focus({preventScroll:true});return}document.querySelectorAll(`[data-pf-seg="${k}"]`).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===S.set[k]));return}
  if(b=q('[data-pf-ok]')){pfStore().err.splice(+b.dataset.pfOk,1);save();return route()}
  if(q('[data-pf-del]')){try{localStorage.removeItem(PF_KEY)}catch(x){}toast('Clé supprimée de cet appareil.');route()}});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.pfSet;if(!k)return;S.set[k]=e.target.type==='checkbox'?e.target.checked:e.target.value;save()});
document.addEventListener('submit',async e=>{const f=e.target.closest('[data-pf-form]');if(!f)return;e.preventDefault();
  const st=document.getElementById('pf-kst'),k=document.getElementById('pf-key').value.trim(),b=f.querySelector('button');if(!k){st.textContent='Colle d’abord ta clé.';return}
  b.disabled=true;st.textContent='Vérification…';
  try{const m=await pfModels(k);localStorage.setItem(PF_KEY,JSON.stringify({k,live:m.live,txt:m.txt||''}));toast('Clé enregistrée sur cet appareil.');if(document.getElementById('pf-c'))pfDraw();else route()}
  catch(x){st.textContent=x.message;b.disabled=false}});
/* quitter l'écran ou l'application coupe le micro ; la séance reste reprenable */
window.addEventListener('hashchange',()=>{if(PV&&!/^#\/prof(\?|$)/.test(location.hash))pfStop()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&PV)pfFail('Conversation mise en pause. Touche « Reprendre » pour continuer.')});
window.addEventListener('pagehide',()=>{if(PV)pfStop()});
