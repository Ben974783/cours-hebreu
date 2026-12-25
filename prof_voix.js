/* Le prof : moteur vocal (WebSocket Gemini Live), fin de tour, bilan. */
/* ---------- moteur vocal ---------- */
/* mesures sans contenu : délais et compteurs, gardés sur l'appareil (docs/V87_PROF_PERFORMANCES.md) */
function pfMesFin(v){if(!v.mes||!v.log.length||v.mes.ok)return;v.mes.ok=1;const m=v.mes,o=pfMes();o.l.push({t:v.t0,mod:v.cfg.live,n:v.users,s:Math.round(pfActif(v)/1000),rep:pfMed(m.rep),tr1:pfMed(m.tr1),tr:pfMed(m.tr),stt:pfMed(m.stt),re:m.re,ko:m.ko,req:m.req,tok:m.tok});o.l=o.l.slice(-30);try{localStorage.setItem(PF_MKEY,JSON.stringify(o))}catch(e){}}
/* temps réellement passé en conversation, pauses exclues */
const pfActif=v=>(v.act||0)+(v.closed||!v.t0?0:Math.min(36e5,Date.now()-v.t0));
const PF_ST={co:'Connexion…',ec:'À toi de parler',pa:'Le prof parle…',re:'Reconnexion…',fi:'Le prof réfléchit…',at:'Je t’ai entendu, un instant…',mu:'Micro coupé',ho:'Hors connexion : j’attends le réseau…'};
const pfB64=buf=>{const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
function pfState(st){if(!PV)return;PV.st=st;noaVoix(PV.mute&&st==='ec'?'mu':st);const e=document.getElementById('pf-st');if(e){e.textContent=PF_ST[PV.mute&&st==='ec'?'mu':st]||'';e.parentElement.dataset.st=PV.mute&&st==='ec'?'mu':st}const i=document.querySelector('[data-pf-int]');if(i){i.disabled=!(st==='pa'||((st==='ec'||st==='at')&&!PV.mute));i.textContent=st==='pa'?'Interrompre':'J’ai fini'}}
/* « J'ai fini » : le prof répond tout de suite, sans attendre la fin du délai de silence */
function pfFini(){const v=PV;if(!v||(v.st!=='ec'&&v.st!=='at')||v.mute||!v.ok||!v.ws||v.ws.readyState!==1)return;v.fin=Date.now()+5000;v.ws.send(JSON.stringify({realtimeInput:{audioStreamEnd:true}}));pfState('fi');setTimeout(()=>{if(PV===v&&v.st==='fi')pfState('ec')},5000)}
/* couper la parole au prof : le son s'arrête tout de suite, la fin de sa phrase est ignorée et le micro s'ouvre */
function pfInt(){const v=PV;if(!v)return;if(v.st!=='pa')return pfFini();v.skip=true;pfHush(v)}
/* appelé directement par le toucher : l'iPhone n'autorise le son et le micro qu'à ce moment */
async function pfStart(){
  const cfg=pfCfg(),c=pfStore().cur;if(!cfg||!c||PV)return;stopSay();
  const v=PV={c,cfg,who:pfWho(c.l,c.s),log:[],inT:'',outT:'',src:new Set(),at:0,turn:[],last:[],rec:[],q:Promise.resolve(),users:0,act:0,mes:{rep:[],tr1:[],tr:[],stt:[],re:0,ko:0,req:0,tok:0},t0:Date.now(),handle:null,tries:0,st:'co'};
  try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch(e){}
  try{v.ctx=new(window.AudioContext||window.webkitAudioContext)();v.ctx.resume().catch(()=>{})}catch(e){return pfFail('Ce navigateur ne permet pas la conversation vocale.')}
  if(!cfg.txts)pfModels(cfg.k).then(m=>{const g=pfCfg();if(g&&g.k===cfg.k)pfCfgSet(Object.assign({},g,{txts:m.txts,txt:g.txt||m.txt||''}),!pfCfgTemp())}).catch(()=>{});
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
  if(!v.ok||!v.ws||v.ws.readyState!==1||Date.now()<(v.fin||0)&&v.st==='fi')return;
  /* micro ouvert pour rien : on met en pause, la séance reste reprenable */
  if(v.st==='pa'||!off&&d.niv>.03||!v.actif)v.actif=Date.now();else if(Date.now()-v.actif>PF_SILENCE)return pfFail('Conversation mise en pause : personne n’a parlé depuis deux minutes. Touche « Reprendre ».',1);
  const max=+S.set.profDur*6e4;if(max&&!v.duree&&v.st==='ec'&&pfActif(v)>=max){v.duree=1;v.fini=true;return pfFail('Les '+S.set.profDur+' minutes prévues sont passées. Touche « Bilan », ou « Reprendre » pour continuer.',1)}
  /* fin de ta phrase : sert aux mesures, et à afficher « un instant » après le délai de silence choisi. Ne décide jamais de la fin du tour : c'est Gemini. */
  if(!off&&d.niv>.03){v.tv=Date.now();if(v.st==='at')pfState('ec')}else if(!off&&v.st==='ec'&&v.inT.trim()&&v.tv&&Date.now()-v.tv>(PF_PAT[S.set.profP]||PF_PAT.n)+300)pfState('at');
  /* ta voix des 20 dernières secondes, en mémoire seulement : sert à retrouver ta phrase si la transcription est illisible */
  if(!off&&(d.niv>.015||v.rec.length)){v.rec.push(new Int16Array(d.b.slice(0)));if(v.rec.length>200)v.rec.shift()}
  v.ws.send(JSON.stringify({realtimeInput:{audio:{data:pfB64(off?new ArrayBuffer(d.b.byteLength):d.b),mimeType:'audio/pcm;rate=16000'}}}))}
let PF_SILENCE=12e4;
/* silence accepté avant que le prof réponde : tu as le temps de chercher tes mots */
const PF_PAT={c:1200,n:2500,l:4500};
/* mots attendus, pour aider la transcription : prénoms et mots de la leçon, sans voyelles */
function pfVoc(c){const L=parFind(c.l),w=[pfWho(c.l,c.s).he||'',...(L.words||[]).map(x=>Array.isArray(x)?x[0]:''),...(c.w||L.itemIds||[]).map(i=>ITEMS[i]?ITEMS[i].he:''),'אני','רוצה','אוהב','לא יודע','תודה','בבקשה','שלום'];return[...new Set(w.map(pfPlain).filter(x=>x&&x.split(' ').length<3))].slice(0,80)}
function pfConnect(v){
  v.ok=false;let ws;try{ws=new WebSocket(PF_WS+'?key='+encodeURIComponent(v.cfg.k))}catch(e){return pfFail('Connexion à Gemini impossible.')}
  v.ws=ws;ws.binaryType='arraybuffer';const to=setTimeout(()=>{if(PV===v&&v.ws===ws&&!v.ok){v.ws=null;try{ws.close()}catch(e){}if(v.vu)return pfRetry(v,'');pfFail('Gemini ne répond pas. Vérifie ta connexion et réessaie.')}},15000);
  ws.onopen=()=>ws.send(JSON.stringify({setup:{model:'models/'+v.cfg.live,
    generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:v.who.g==='m'?'Puck':'Kore'}}}},
    systemInstruction:{parts:[{text:v.sys||(v.sys=pfPrompt(v.c))}]},inputAudioTranscription:v.simple?{}:{languageCodes:['he-IL','fr-FR'],customVocabulary:pfVoc(v.c)},outputAudioTranscription:{},
    realtimeInputConfig:{automaticActivityDetection:{startOfSpeechSensitivity:'START_SENSITIVITY_LOW',endOfSpeechSensitivity:'END_SENSITIVITY_LOW',silenceDurationMs:PF_PAT[S.set.profP]||PF_PAT.n,prefixPaddingMs:300}},
    contextWindowCompression:{slidingWindow:{}},sessionResumption:v.handle?{handle:v.handle}:{}}}));
  ws.onmessage=e=>{if(PV!==v||v.ws!==ws)return;let m;try{m=JSON.parse(typeof e.data==='string'?e.data:new TextDecoder().decode(e.data))}catch(x){return}pfMsg(v,m,to)};
  ws.onclose=e=>{clearTimeout(to);if(PV!==v||v.ws!==ws)return;v.ws=null;const r=pfSansCle(e.reason,v.cfg.k);
    const cl=pfWsTxt(r);
    /* modèle retiré par Google : on en cherche un autre une seule fois, avec la même clé */
    if(cl==='Modèle vocal indisponible.'&&v.simple&&!v.rech){v.rech=1;pfState('re');pfModels(v.cfg.k).then(m=>{if(PV!==v)return;if(m.live===v.cfg.live)return pfFail(cl+' Réessaie plus tard.');v.cfg=Object.assign({},v.cfg,m);pfCfgSet(v.cfg,!pfCfgTemp());v.simple=false;pfConnect(v)},e=>{if(PV===v)pfFail(cl+' '+e.message)});return}
    if(cl&&cl!=='Modèle vocal indisponible.')return pfFail(cl);
    if(v.vu)return pfRetry(v,r);
    /* un modèle plus ancien peut refuser l'aide à la transcription : on recommence sans elle */
    if(!v.simple){v.simple=true;return pfConnect(v)}
    pfFail('La conversation s’est coupée'+(r?' ('+r.slice(0,140)+')':'')+'. Touche « Reprendre ».')}}
/* reconnexion : 5 essais de plus en plus espacés ; sans réseau, on attend son retour (2 minutes au plus).
   Après 2 échecs avec la session d'origine, on en ouvre une nouvelle, à partir des derniers échanges enregistrés. */
function pfRetry(v,r){if(PV!==v)return;
  if(v.inT.trim()||v.outT.trim())pfTurn(v);v.cur=null;
  if(navigator.onLine===false){pfState('ho');const fin=()=>{clearTimeout(t);window.removeEventListener('online',on)},on=()=>{fin();if(PV===v)pfRetry(v,'')},t=setTimeout(()=>{fin();if(PV===v)pfFail('Toujours pas de réseau. Touche « Reprendre » quand il revient : la séance est gardée.')},12e4);window.addEventListener('online',on);return}
  if(v.tries>=5)return pfFail('La conversation s’est coupée'+(r?' ('+r.slice(0,140)+')':'')+'. Touche « Reprendre » : la séance est gardée.');
  v.tries++;v.mes.re++;if(v.tries>2||!v.handle){v.handle=null;v.begun=false;v.sys=null}
  pfState('re');setTimeout(()=>{if(PV===v)pfConnect(v)},Math.min(8000,400*2**v.tries))}
function pfMsg(v,m,to){
  if(m.setupComplete){clearTimeout(to);v.ok=v.vu=true;pfState('ec');
    if(!v.begun){v.begun=true;v.ws.send(JSON.stringify({realtimeInput:{text:(v.c.q?'Reprends la conversation : pose-moi la question suivante en hébreu.':'Commence : salue-moi en hébreu, dis ton prénom et pose ta première question.')+(pfMe()==='m'?' Je suis un homme : אַתָּה, au masculin.':' Je suis une femme : אַתְּ, au féminin.')}}))}return}
  if(m.sessionResumptionUpdate&&m.sessionResumptionUpdate.resumable&&m.sessionResumptionUpdate.newHandle)v.handle=m.sessionResumptionUpdate.newHandle;
  if(m.goAway)v.away=true;if(m.usageMetadata&&m.usageMetadata.totalTokenCount>0){v.mes.tok+=m.usageMetadata.totalTokenCount;pfCompte({voix:m.usageMetadata.totalTokenCount})}
  const s=m.serverContent;if(s){
    if(s.inputTranscription&&s.inputTranscription.text){if(!v.inT){v.live=null;if(v.tv)v.mes.stt.push(Math.max(0,Date.now()-v.tv))}v.inT+=s.inputTranscription.text;pfLive()}
    if(s.outputTranscription&&s.outputTranscription.text){if(v.cur){const x=v.cur;x.p=x.p||{w:'p',raw:''};x.p.raw+=s.outputTranscription.text;pfLog()}else{v.outT+=s.outputTranscription.text;pfLive()}}
    if(s.generationComplete&&!v.cur&&v.outT.trim())pfTurn(v,true);
    if(s.modelTurn)(s.modelTurn.parts||[]).forEach(p=>{const d=p.inlineData;if(d&&d.data&&/audio/.test(d.mimeType||'audio')){v.tries=0;if(v.tv&&!v.turn.length&&(v.inT||v.users)){v.mes.rep.push(Date.now()-v.tv);v.tv=0}if(!v.skip)pfPlay(v,d.data,+((/rate=(\d+)/.exec(d.mimeType||'')||[])[1]||24000))}});
    if(s.interrupted){v.skip=false;pfHush(v);pfTourFin(v)}else if(s.turnComplete){v.skip=false;pfTourFin(v)}}
  if(v.away&&!v.src.size&&v.st!=='pa'){v.away=false;if(v.handle){const w=v.ws;v.ws=null;try{w.close()}catch(e){}pfState('re');pfConnect(v)}}}
function pfBuf(v,b64,rate){const s=atob(b64),n=s.length>>1,b=v.ctx.createBuffer(1,Math.max(1,n),rate),c=b.getChannelData(0);for(let i=0;i<n;i++){let x=s.charCodeAt(2*i)|s.charCodeAt(2*i+1)<<8;if(x>32767)x-=65536;c[i]=x/32768}return b}
function pfSched(v,b){const n=v.ctx.createBufferSource();n.buffer=b;if(!noaMuette())n.connect(v.ctx.destination);v.at=Math.max(v.at,v.ctx.currentTime+.06);n.start(v.at);noaParle(v.ctx,b,v.at);v.at+=b.duration;v.src.add(n);if(v.st!=='pa')pfState('pa');
  n.onended=()=>{v.src.delete(n);if(PV===v&&!v.src.size)setTimeout(()=>{if(PV===v&&!v.src.size&&v.st==='pa'){noaTais();pfState('ec')}},200)}}
function pfPlay(v,d,r){const b=pfBuf(v,d,r);v.turn.push(b);pfSched(v,b)}
function pfHush(v){noaTais();v.src.forEach(n=>{n.onended=null;try{n.stop()}catch(e){}});v.src.clear();v.at=0;if(v.st==='pa')pfState('ec')}
/* Un tour du prof. Le texte complet arrive avant la fin du son (« generationComplete ») : la traduction part à ce moment-là,
   pendant que le prof parle encore. « turnComplete » ferme ensuite le tour. */
function pfTourFin(v){const x=v.cur;if(!x)return pfTurn(v);v.cur=null;if(v.turn.length){v.last=v.turn;v.turn=[]}
  if(x.p&&x.p.raw.trim().length>x.vu+3)pfSuivi(v,x)}
function pfTurn(v,tot){
  const u=v.inT.trim(),p=tot?v.outT.trimStart():v.outT.trim();v.inT=v.outT='';if(!tot&&v.turn.length){v.last=v.turn;v.turn=[]}if(!u&&!p){pfLive();return}
  const x={id:++PF_TID,u:u?{w:'e',raw:u,etr:pfEtr(u)}:null,p:p?{w:'p',raw:p}:null,co:[]};
  if(x.u&&x.u.etr&&v.rec.length>3)x.son=v.rec;v.rec=[];
  if(u)v.users++;v.log.push(x);if(tot)v.cur=x;pfSuivi(v,x);pfLog()}
const pfSuivi=(v,x)=>{v.q=Promise.all([v.q,pfAnnotate(v,x)])};
/* enregistrement WAV 16 kHz mono de ta dernière réponse */
function pfWav(l){const n=l.reduce((a,b)=>a+b.length,0),b=new ArrayBuffer(44+n*2),d=new DataView(b),s=(o,t)=>{for(let i=0;i<t.length;i++)d.setUint8(o+i,t.charCodeAt(i))};
  s(0,'RIFF');d.setUint32(4,36+n*2,true);s(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,16000,true);d.setUint32(28,32000,true);d.setUint16(32,2,true);d.setUint16(34,16,true);s(36,'data');d.setUint32(40,n*2,true);
  let o=44;l.forEach(x=>{for(let i=0;i<x.length;i++,o+=2)d.setInt16(o,x[i],true)});return pfB64u(new Uint8Array(b))}
const pfVue=v=>{if(PV===v||PF_OLD===v)pfLog()};
async function pfAnnotate(v,x){
  const n=x.n=(x.n||0)+1,u=x.u?x.u.raw:'',p=x.p?x.p.raw.trim():'';x.vu=p.length;x.att=true;x.brut=false;let a=null;const t1=Date.now(),M=v.mes||{tr1:[],tr:[]};M.req=(M.req||0)+1;let pr=0;
  const parts=[{text:`Élève${x.u&&x.u.etr?' (transcription fausse : mauvaise langue'+(x.son?', voir l’enregistrement joint':'')+')':''} : ${u||'(rien)'}\nProfesseur : ${p||'(rien)'}`}];
  if(x.son)parts.push({inlineData:{mimeType:'audio/wav',data:pfWav(x.son)}});
  try{a=await pfAnnot(PF_ANN(v.who,pfScenes(parFind(v.c.l))),parts,t=>{if(n!==x.n||!x.p)return;const ph=pfPart(t);if(ph.length>(x.p.ph||[]).length){if(!pr){pr=1;M.tr1.push(Date.now()-t1)}x.p.ph=ph;pfVue(v)}});M.tr.push(Date.now()-t1)}
  catch(e){M.ko=(M.ko||0)+1;if(n===x.n){x.brut=true;/* nouvel essai automatique, tant que cet échange est le dernier */
    if((x.re=(x.re||0)+1)<3)setTimeout(()=>{if(PV===v&&x.brut&&v.log[v.log.length-1]===x)pfSuivi(v,x)},e.status===429?31000:5200)}}
  if(n!==x.n)return;x.att=false;
  if(a&&typeof a==='object'){
    if(x.u&&a.eleve&&typeof a.eleve==='object'){const he=pfS(a.eleve.he);if(/[א-ת]/.test(he)){x.u.he=he;x.u.phon=pfS(a.eleve.phon)}else if(x.u.etr)x.u.fr=pfS(a.eleve.fr);x.u.inc=a.eleve.incertain===true}
    if(x.p){const ph=pfPh(a.prof),av=(x.p.ph||[]).length;/* une version plus courte que celle déjà affichée est incomplète : on garde l'affichée */if(ph.length&&ph.length>=av)x.p.ph=ph}
    /* un chiffre dans la transcription : le mot prononcé est inconnu, donc aucune correction ; idem si ta phrase n'a pas été retrouvée */
    if(!/\d/.test(u)&&u&&!x.u.inc&&!(x.u.etr&&!x.u.he)&&Array.isArray(a.corrections))x.co=pfCohere(a.corrections.map(pfCorr).map(c=>pfControle(c,u,false)).filter(Boolean).slice(0,3),v.log.filter(y=>y!==x));
    if(pfType(v.c.l)==='lecon'&&PF_SC[a.scene]&&pfScenes(parFind(v.c.l)).includes(a.scene))v.scene=a.scene;x.son=null}
  if(a&&x.p)pfMemo(a.theme,(x.p.ph||[]).map(f=>f.he));
  if(!x.cpt){x.cpt=true;
    if(p&&v.c.q<pfMaxQ(v.c)&&(a&&typeof a.nouvelle_question==='boolean'?a.nouvelle_question:/[?؟]/.test(p)))v.c.q++;
    if(v.c.q>=PF_Q&&u&&v.q8)v.fini=true;if(v.c.q>=PF_Q)v.q8=true}
  v.c.lines=v.log.flatMap(y=>[y.u,y.p]).filter(Boolean).slice(pfType(v.c.l)==='libre'?-12:-6).map(y=>({w:y.w,raw:pfNet(y.raw).slice(0,200),he:y.he||(y.ph&&y.ph.map(f=>f.he||f.fr).join(' ').slice(0,200))||''})).filter(y=>y.raw||y.he);save();
  if(PV===v||PF_OLD===v){pfLog();pfHead()}}
function pfClose(v){if(v.t0&&!v.closed){v.act=pfActif(v);v.closed=1;pfMesFin(v)}try{if(v.ws){v.ws.onclose=null;v.ws.close()}}catch(e){}v.ws=null;pfHush(v);try{v.stream&&v.stream.getTracks().forEach(t=>{t.onended=null;t.stop()})}catch(e){}
  try{v.node&&(v.node.port.onmessage=null,v.node.disconnect());v.mic&&v.mic.disconnect()}catch(e){}try{v.ctx&&v.ctx.close()}catch(e){}try{v.wl&&v.wl.release()}catch(e){}
  try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}}
/* PF_OLD : séance interrompue, dont les échanges restent disponibles pour le bilan */
const pfJoin=v=>{if(PF_OLD&&PF_OLD.c===v.c){v.log=PF_OLD.log.concat(v.log);v.users+=PF_OLD.users;v.act=(v.act||0)+(PF_OLD.act||0);v.q=Promise.all([PF_OLD.q,v.q])}return v};
/* pause : tout s'arrête, la séance reste reprenable. err : vraie erreur, affichée comme telle */
function pfStop(msg){const v=PV;if(!v)return null;if(v.inT.trim()||v.outT.trim())pfTurn(v);PV=null;pfClose(v);PF_OLD=v.log.length?pfJoin(v):PF_OLD;PF_MSG=msg||'';return v}
function pfFail(m,pause){PF_ETA=pause?'pause':'err';pfStop(m);if(view&&view.prof){pfDraw();const e=document.getElementById('pf-msg');if(e)e.focus()}}
async function pfBilan(){
  pfStop();const v=PF_OLD,c=pfStore().cur;if(!c)return go('#/scenes');if(!v||!v.log.length){toast('Parle d’abord un peu avec le prof : le bilan se fait à partir de tes phrases.');return}
  PF_OLD=null;const R={l:c.l,s:c.s,th:pfTitre(c),t:Date.now(),n:v.users,q:c.q,d:Math.max(1,Math.round(pfActif(v)/6e4)),ech:v.log.filter(x=>x.u&&x.p).length,err:[],mots:[],phr:[],wait:true};pfStore().last=R;S.prof.cur=null;save();go('#/bilan-prof');
  await v.q;R.n=v.users;R.emp=pfEmploi(c,v.log);if(R.emp){if(pfType(c.l)==='voc'){const P=pfStore();P.dit=P.dit||{};P.dit[c.l]=[...new Set([...(P.dit[c.l]||[]),...R.emp.ok])]}delete R.emp.ok}
  const seen=new Set();R.juste=v.log.filter(x=>x.u&&!x.u.inc&&!x.co.length).length;R.err=v.log.flatMap(x=>x.co).filter(e=>!e.dout).filter(e=>{const k=e.faux+'|'+e.juste;return seen.has(k)?false:seen.add(k)}).slice(0,12);
  const L=parFind(c.l),txt=v.log.map(x=>(x.u?'Élève : '+(x.u.he||pfNet(x.u.raw))+'\n':'')+(x.p?'Professeur : '+x.p.raw:'')).join('\n').slice(-9000);
  try{const a=await pfJson(`Voici la transcription d’une séance orale d’hébreu moderne (élève ${S.set.parG==='f'?'femme':'homme'}, francophone). Réponds uniquement en JSON : {"mots":[{"he":"…","phon":"…","fr":"…"}],"phrases":[{"he":"…","phon":"…","fr":"…"}]}. "mots" : 2 à 4 mots utiles que le professeur a employés et que l’élève n’a pas dits lui-même. "phrases" : exactement 3 phrases courtes et correctes à redire, dites dans la séance, en commençant par celles où l’élève s’est trompé, sous leur forme corrigée. Hébreu avec toutes les voyelles, phonétique latine à la française. N’ajoute rien d’étranger à la séance.`,txt+(R.err.length?'\n\nErreurs : '+R.err.map(e=>e.faux+' → '+e.juste+' : '+e.phrase_he).join(' ; '):''));
    const f=(l,n)=>(Array.isArray(l)?l:[]).filter(x=>x&&/[א-ת]/.test(x.he||'')).slice(0,n).map(x=>({he:pfS(x.he),phon:pfS(x.phon),fr:pfS(x.fr)}));R.mots=f(a.mots,4);R.phr=f(a.phrases,3)}catch(e){R.part=true}
  /* complément : phrases corrigées, puis phrases de la leçon (données de l'application) */
  const add=(he,phon,fr)=>{if(R.phr.length<3&&he&&!R.phr.some(p=>pfPlain(p.he)===pfPlain(he)))R.phr.push({he,phon:phon||'',fr:fr||''})};
  R.err.forEach(e=>add(e.phrase_he,e.phrase_phon,e.phrase_fr));if(R.phr.length<3)(L.phrases||[]).forEach(p=>{if(Array.isArray(p))add(p[0],p[1],p[2])});
  if(!R.phr.length)(L.itemIds||[]).map(i=>ITEMS[i]).filter(x=>x&&x.kind==='phrase').forEach(x=>add(x.he,x.tr,x.fr));
  delete R.wait;const E=pfStore().err;R.err.forEach(e=>{const i=E.findIndex(o=>o.faux===e.faux&&o.juste===e.juste);const n=i>=0?(E[i].n||1)+1:1;if(i>=0)E.splice(i,1);E.push(Object.assign({l:c.l,t:R.t,n},e))});S.prof=pfNorm(S.prof);S.prof.last=R;
  const O=ped().or;O.n+=v.users;O.co+=R.err.length;
  if(v.users)ped().ot.orl=Date.now();
  if(v.users>=3)recordSession({kind:'prof',ref:pfType(c.l)==='lecon'?c.l:''});save();if((location.hash||'')==='#/bilan-prof')route()}
/* une conversation d'au moins 3 réponses compte comme une séance du jour */
