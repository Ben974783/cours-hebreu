/* Le prof : consigne envoyée à Gemini, accès au modèle texte, annotation des échanges. */
/* ---------- consigne du prof ---------- */
/* erreurs à retravailler : les plus répétées d'abord, puis les plus récentes */
const pfErrTop=n=>pfStore().err.slice().sort((a,b)=>((b.n||1)-(a.n||1))||((b.t||0)-(a.t||0))).slice(0,n);
function pfErrLines(n){return pfErrTop(n).map(e=>`« ${pfTxt(e.faux)} » au lieu de « ${pfTxt(e.juste)} »${e.phrase_he?' ('+pfTxt(e.phrase_he)+')':''}${e.pourquoi?' : '+pfTxt(e.pourquoi):''}`)}
const PF_RULES=['- Si la transcription de ma réponse montre un chiffre (« 3 »), demande-moi de redire le mot avant de corriger.','- Ne corrige que les vraies erreurs : pas les variantes correctes, ni une transcription douteuse.','- Après deux blocages sur la même question, traduis-la en français et passe à une autre.'];
function pfPrompt(c,ecrit){
  const L=parFind(c.l),P=parParts(L),sc=pfScenes(L),i=Math.max(0,sc.indexOf(c.s)),ord=[...sc.slice(i),...sc.slice(0,i)],e=pfErrLines(8),w=pfWho(c.l,c.s),me=pfMe(),ph=(Array.isArray(L.phrases)?L.phrases:[]).filter(Array.isArray).slice(0,6).map(x=>pfTxt(x[0])).filter(x=>/[א-ת]/.test(x));
  const base=Math.floor(c.q/4),seq=ord.slice(base%4).concat(ord.slice(0,base%4));
  return[`Tu es mon professeur particulier d’hébreu moderne, et tu joues ${w.n}, ${w.g==='m'?'un Israélien':'une Israélienne'} de langue maternelle hébraïque : c’est avec ${w.g==='m'?'lui':'elle'} que je parle. ${ecrit?'Écris un hébreu courant et naturel.':'Parle avec un accent israélien naturel, '+(S.set.profR==='n'?'à un débit normal, comme dans la vraie vie.':'à un débit lent et clair, avec une courte pause entre les phrases.')}`,
  `IMPORTANT, le genre. JE SUIS ${me==='m'?'UN HOMME':'UNE FEMME'}. Adresse-toi toujours à moi comme à ${PF_G[me]}. N’utilise jamais ${me==='m'?'le féminin':'le masculin'} pour me parler, ni en hébreu ni en français. Les phrases que tu me fais dire à la première personne sont au ${me==='m'?'masculin (אֲנִי רוֹצֶה, ani rotsé)':'féminin (אֲנִי רוֹצָה, ani rotsa)'}.`,
  `Toi, ${w.n}, tu es ${w.g==='m'?'un homme : parle de toi au masculin':'une femme : parle de toi au féminin'}. Je dois donc m’adresser à toi comme à ${PF_G[w.g]}. Si je me trompe de genre en te parlant, corrige-moi : c’est une vraie erreur.`,
  `Mon niveau : ${P.level}.`,`Situation de départ : ${PF_SC[seq[0]][2]}${L.id==='l19'?' ('+PF_SC19[seq[0]].toLowerCase()+')':''}.`,
  `Étapes de cette situation, dans l’ordre, une question par étape : ${PF_ET[seq[0]].map((x,i)=>(i+1)+') '+x).join(' ; ')}. Situation suivante : ${PF_ET[seq[1]].map((x,i)=>(i+1)+') '+x).join(' ; ')}. Rebondis sur ma réponse avant de passer à l’étape suivante, reste dans le rôle et ne contredis pas ce qui a déjà été dit.`,
  `La séance compte ${PF_Q} questions. Change de situation toutes les 4 questions ; la suivante sera : ${PF_SC[seq[1]][2]}.`,'','Comment me parler :',
  P.speak,'- Pose une seule question à la fois, puis attends ma réponse, même si je suis lent. Une ou deux phrases courtes au maximum, sans liste.','- '+P.tense,
  '- Si je fais une erreur, redis ma phrase correctement, explique l’erreur en une phrase en français, puis fais-moi '+(ecrit?'la réécrire':'répéter')+'.','- Une seule correction à la fois : la plus importante. Ne reviens jamais sur une correction déjà faite en disant le contraire ; si tu t’es trompé, dis-le clairement.','- Si je t’interromps, arrête-toi et réponds à ce que je viens de dire.',...PF_RULES,
  ...(ecrit?[]:['- L’application écrit déjà tes phrases en hébreu et en phonétique : ne lis jamais la phonétique et n’épelle pas.']),
  '- Ne fais pas de bilan : l’application l’affiche. Après ma réponse à la dernière question, félicite-moi en une phrase et dis-moi de toucher « Bilan ».',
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

/* ---------- vérifier une correction ----------
   L'application ne peut pas juger la grammaire de l'IA. Elle peut seulement dire si la forme proposée existe, vocalisée à l'identique,
   dans le cours : « forme présente dans ton cours ». Tout le reste est affiché « non validé ». */
let PF_IDX=null,PF_IDXN=0;
function pfIdx(){const n=Object.keys(ITEMS).length;if(PF_IDX&&PF_IDXN===n)return PF_IDX;PF_IDXN=n;PF_IDX=new Map();
  for(const id in ITEMS)ITEMS[id].he.normalize('NFC').split(/[\s\u05be,.!?:;"()«»–…\/]+/).forEach(w=>{if(w&&/[\u05b0-\u05bb]/.test(w)&&!PF_IDX.has(w))PF_IDX.set(w,id)});return PF_IDX}
function pfVerif(c){const w=String(c.juste_he||'').normalize('NFC').split(/[\s\u05be,.!?:;"()«»–…\/]+/).filter(Boolean);if(!w.length)return null;const X=pfIdx(),ids=w.map(x=>X.get(x));return ids.every(Boolean)?ITEMS[ids[0]]:null}
const pfVerifTxt=c=>{const it=pfVerif(c);return it?`<small class="pf-v ok">Forme présente dans ton cours (${esc(srcLabel(it))}). Correction proposée par l’IA.</small>`:'<small class="pf-v">Correction de l’IA, non validée.</small>'};
/* cohérence : écarte une correction qui n'en est pas une, ou qui contredit une correction de la même séance */
function pfCohere(l,log){const k=s=>trKey(s),old=log.flatMap(x=>x.co);
  return l.filter(c=>{if(k(c.faux)===k(c.juste)&&(!c.juste_he||!/[א-ת]/.test(c.juste_he)||k(c.faux)===''))return false;
    const inv=old.find(o=>k(o.faux)===k(c.juste)&&k(o.juste)===k(c.faux)&&k(o.faux)!==k(o.juste));if(inv){inv.dout=1;return false}return true})}
