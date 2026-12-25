/* ========== AUDIO ========== */
let heVoice=null,heVoices=[],voiceState='loading',speakingKey=null;
const IS_IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function pickVoice(){try{
  const sc=x=>(/premium|enhanced|améliorée|siri|neural|natural|online/i.test(x.name)?2:0)+(x.localService===false?1:0);
  heVoices=speechSynthesis.getVoices().filter(x=>/^he/i.test(x.lang)||/hebrew|carmit|asaf/i.test(x.name)).sort((p,q)=>sc(q)-sc(p));
  heVoice=heVoices.find(x=>x.name===S.set.voice)||heVoices[0]||null;
  voiceState=heVoice?'ok':'none'}catch(e){voiceState='unsupported'}
  if(view&&view.tab==='set')refreshVoiceStatus()}
try{speechSynthesis.onvoiceschanged=pickVoice;pickVoice();setTimeout(()=>{if(voiceState==='loading')voiceState=heVoice?'ok':'none';pickVoice()},1500)}catch(e){voiceState='unsupported'}
function stopSay(){try{speechSynthesis.cancel()}catch(e){}speakingKey=null;document.querySelectorAll('.spk.on').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-pressed','false')})}
/* Consonnes ambiguës à l'oral : la voix ignore le dagesh (ב/בּ, כ/כּ, פ/פּ) et les points du ש. Pour une lettre isolée ou une syllabe,
   on écrit une lettre qui ne laisse aucun doute : ב rafé [v] → ו ; כ rafé / ך [x] → ח ; כּ [k] → ק ; שׂ [s] → ס.
   Reste ambigu (sans équivalent) : פ rafé [f]. */
function soundLetter(c,m){
  const dag=/ּ/.test(m);
  if(c==='ב')return dag?'ב':'ו';
  if(c==='כ')return dag?'ק':'ח';
  if(c==='ך')return 'ח';
  if(c==='ש')return /ׂ/.test(m)?'ס':'ש';
  return c}
function spoken(t){
  const raw=String(t).replace(/[\s\-־]/g,''),cons=strip(raw);
  if(cons.length===1&&/[א-ת]/.test(cons)){
    const m=raw.match(/[ְ-ֻ]/g)||[];const v=m.filter(x=>x!=='ּ')[0]||'';
    if(!/[\u0591-\u05C7]/.test(raw))return cons;
    const c=soundLetter(cons,raw);
    const add={'ַ':'ה','ָ':'ה','ֲ':'ה','ֳ':'ה','ֶ':'ה','ֵ':'ה','ֱ':'ה','ְ':'ה','ִ':'י','ֹ':'ו','ֻ':'ו'}[v];
    const vow={'ְ':'ֶ','ֱ':'ֶ','ֲ':'ַ','ֳ':'ָ'}[v]||v;
    if(add&&cons!=='ה')return c+vow+add;
    if(add)return c+vow;
    if(!v&&'בכךפש'.includes(cons)&&c!==cons)return c+'ֶה';
    if(!v&&'בכךש'.includes(cons))return c+'ֶה';
    return c}
  const T=sayFix(String(t)).replace(/___/g,'…');
  const md=(typeof S!=='undefined'&&S.set&&S.set.saym)||'nik';
  if(md==='nik')return T.replace(/[\u0591-\u05AF\u05BD\u05BF\u05C0\u05C3-\u05C6]/g,'');
  return pleneVoix(T,md==='dag')}
/* Corrections ponctuelles : mot (sans nikoud) → texte envoyé à la voix. À compléter quand un son est signalé faux. */
const SAYFIX={};
function sayFix(t){if(!Object.keys(SAYFIX).length)return t;return t.replace(/[\u05D0-\u05EA\u0591-\u05C7"׳״']+/g,w=>{const k=strip(w);return SAYFIX[k]!==undefined?SAYFIX[k]:w})}
/* la voix du téléphone ignore le nikoud : on l'écrit en toutes lettres (ִ→י, ֹ/ֻ→ו) pour qu'elle lise גִּנָּה « guina » et non « Ghana » */
/* nom distinct de plene() (exercices.js) : les deux portaient le même nom, et les lectures A et C ne disaient plus le mot */
function pleneVoix(t,keepDag){
  /* respellings sûrs (même son, lettre non ambiguë) : שׂ→ס, כּ→ק, כ/ך sans dagesh→ח */
  t=t.replace(/ש([\u05B0-\u05BC]*)\u05C2([\u05B0-\u05BC]*)/g,'ס$1$2').replace(/[כך]([\u05B0-\u05BB\u05C1\u05C2\u05C7]*)\u05BC([\u05B0-\u05BB]*)/g,(m,a,b)=>'ק'+a+b).replace(/[כך](?![\u05B0-\u05BB]*\u05BC)/g,'ח');
  const withV=t.replace(/([א-ת])([\u05B0-\u05BC\u05C1\u05C2\u05C7]*)(?=([א-ת]?))/g,(m,l,mk,nx)=>{
    if(l==='י'||l==='ו')return m;
    if(/\u05B4/.test(mk)&&nx!=='י')return l+mk+'י';
    if(/[\u05B9\u05BB]/.test(mk)&&nx!=='ו'&&nx!=='א')return l+mk+'ו';
    return m});
  if(!keepDag)return strip(withV);
  /* mode « dagesh conservé » : on garde le point du בּ et du פּ (son b / p), on retire tout le reste */
  return withV.replace(/([בפ])[\u05B0-\u05BB\u05C1\u05C2\u05C7]*\u05BC[\u05B0-\u05BB\u05C1\u05C2\u05C7]*/g,'$1\u05BC').replace(/(^|[^בפ])\u05BC/g,'$1').replace(/[\u0591-\u05BB\u05BD-\u05C7]/g,'')}
function say(t,btn){try{
  const key=t;
  if(speakingKey===key&&btn){stopSay();return}
  stopSay();
  /* sans voix hébraïque, on ne lit rien : le téléphone lirait l'hébreu avec une voix française */
  if(!heVoice)pickVoice();if(!heVoice){toast('Pas de voix hébraïque sur cet appareil. Lis la phonétique, ou installe la voix : Réglages › Audio.');return}
  const u=new SpeechSynthesisUtterance(spoken(t));u.lang='he-IL';u.rate=S.set.rate;u.voice=heVoice;
  speakingKey=key;if(btn){btn.classList.add('on');btn.setAttribute('aria-pressed','true')}
  const done=()=>{if(speakingKey===key){speakingKey=null}document.querySelectorAll('.spk.on').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-pressed','false')})};
  /* Noa : l'état suit les vrais événements de la voix ; sa bouche reste au repos (aucun minutage des sons) */
  const avant=noaPedaEtat,noaLit=/\s/.test(String(t).trim())?'phrase':'mot';u.onstart=()=>{if(speakingKey===key)noaPeda(noaLit)};
  const fini=()=>{done();if(noaPedaEtat===noaLit)noaPeda(avant)};u.onend=fini;u.onerror=e=>{fini();if(e&&e.error&&!/interrupted|canceled/.test(e.error))document.dispatchEvent(new CustomEvent('voix-echec'))};
  speechSynthesis.speak(u)}catch(e){toast('Audio indisponible ici.')}}
const SPK=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>`;
const spk=t=>`<button type="button" class="spk" data-say="${esc(t)}" aria-pressed="false" aria-label="Écouter : ${esc(sansNik(t)).slice(0,60)}">${SPK}<span class="spk-t">Écouter</span></button>`;
