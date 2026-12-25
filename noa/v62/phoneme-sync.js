/** Bind timing data to the exact audio bytes. A match proves association, not phonetic correctness. */
import {SpeechBridge,validateSpeechData} from './speech.js';
const kinds=new Set(['provider','forced-alignment','estimated']);
const silence=new Set(['sil','sp','pau','<sil>']);
const groups=[['M','m b p'],['F2','f v ɸ β'],['SH','ʃ ʒ tʃ dʒ'],['S','s z ts dz θ ð'],['L','l ɫ t d n ɲ'],['U25','u ʊ w y ɥ'],['O35','o ɔ ø œ'],['I70','i ɪ j ɨ'],['E35','e ɛ'],['A55','a ɑ æ ɐ ʌ ɒ'],['A20','ə ɜ ɚ ɝ'],['A12','k g ɡ x χ h ʁ r ɾ ɣ q ʔ ŋ ɹ ɻ ħ ʕ']];
const map=new Map(groups.flatMap(([p,phones])=>phones.split(' ').map(phone=>[phone,p])));
export function phonemePose(phone,duration){
 if(typeof phone!=='string'||phone.length>24)throw Error('Phonème invalide');let p=phone.normalize('NFD').replace(/[\u0300-\u036fːˈˌʲʷʰ]/g,'').trim();
 if(silence.has(p))return 'rest';const target=map.get(p);if(!target)throw Error('Phonème non pris en charge : '+p);
 if(target==='A55')return duration>.155?'A72':duration<.075?'A32':'A55';if(target==='O35'&&duration>.10)return 'O60';if(target==='U25'&&duration>.10)return 'U55';if(target==='E35'&&duration>.10)return 'E60';return target;
}
export function trackFromPhonemes(phonemes,duration){
 if(!Number.isFinite(duration)||duration<.05||duration>1800||!Array.isArray(phonemes)||!phonemes.length||phonemes.length>5000)throw Error('Minutages phonétiques invalides');
 const result=[{t:0,pose:'rest'}];let last=0;
 function put(t,pose){if(t>result.at(-1).t+1e-6&&t<duration)result.push({t,pose});}
 for(const unit of phonemes){const {start,end,phone}=unit??{};if(!Number.isFinite(start)||!Number.isFinite(end)||start<last||end<=start||end>duration)throw Error('Intervalle phonétique invalide');const span=end-start,target=phonemePose(phone,span);
  if(start-last>.09){put(Math.min(start-.035,last+.04),'rest');put(start-.035,'rest');}
  if(target==='rest'){put(start+Math.min(.025,span*.2),'rest');put(end-Math.min(.025,span*.2),'rest');}
  else if(target==='M'){put(start+span*.28,'M');put(start+span*.72,'M');}
  else {put(start+span*.35,target);if(span>.12)put(end-span*.20,target);}
  last=end;
 }
 if(duration-last>.09)put(Math.min(duration-.001,last+.04),'rest');result.push({t:duration,pose:'rest'});return result;
}
export async function audioSha256(blob){if(!(blob instanceof Blob)||blob.size<1||blob.size>50*1024*1024||!blob.type.startsWith('audio/'))throw Error('Audio invalide');const digest=await globalThis.crypto.subtle.digest('SHA-256',await blob.arrayBuffer());return [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');}
export async function prepareAlignedClip(blob,timing){
 if(!timing||timing.schema!=='noa-timing-v1'||!kinds.has(timing.source)||typeof timing.audioSha256!=='string'||!/^([a-f0-9]{64})$/.test(timing.audioSha256))throw Error('Métadonnées de minutage manquantes');
 const {source,duration}=timing;if(!Number.isFinite(duration)||duration<.05||duration>1800)throw Error('Durée invalide');
 if(await audioSha256(blob)!==timing.audioSha256)throw Error('Le minutage ne correspond pas à cet audio');
 if(Array.isArray(timing.phonemes)===Array.isArray(timing.cues))throw Error('Fournis soit les phonèmes soit les poses');
 const cues=Array.isArray(timing.phonemes)?trackFromPhonemes(timing.phonemes,duration):timing.cues;
 const {track,energy}=validateSpeechData(cues,timing.energy);if(track[0].t!==0||track[0].pose!=='rest'||track.at(-1).pose!=='rest'||Math.abs(track.at(-1).t-duration)>.12)throw Error('Piste incomplète');
 return {source,duration,cues:track,energy};
}
const labels={provider:'minutage déclaré par le fournisseur', 'forced-alignment':'alignement déclaré sur cet audio', estimated:'minutage phonétique estimé'};
export class TimedSpeechBridge extends SpeechBridge{
 constructor(options){super(options);this.timingSource=null;this.expectedDuration=null;}
 interrupt(){super.interrupt();this.timingSource=null;this.expectedDuration=null;}
 verifyDuration(){if(this.track&&this.expectedDuration!=null&&Number.isFinite(this.audio.duration)&&Math.abs(this.audio.duration-this.expectedDuration)>.15){this.clearTiming();this.timingSource=null;return false;}return super.verifyDuration();}
 /** No client secret, no network. A later clip cancels pending verification. */
 async setAlignedClip({blob,timing,label='Audio de Noa'}){
  this.interrupt();const token=this.token;let prepared=null;try{prepared=await prepareAlignedClip(blob,timing);}catch{/* keep exact audio, no unbound cues */}
  if(token!==this.token)return {cancelled:true,synchronized:false};
  const synchronized=super.setClip({blob,cues:prepared?.cues,energy:prepared?.energy,label:prepared?`${label} · ${labels[prepared.source]}`:label});
  this.timingSource=synchronized?prepared.source:null;this.expectedDuration=synchronized?prepared.duration:null;
  if(synchronized&&!this.verifyDuration())return {cancelled:false,synchronized:false,source:null};
  return {cancelled:false,synchronized,source:this.timingSource};
 }
}
