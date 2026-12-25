/** V12 audio bridge: strict clip-local validation, safe detach/reattach and cancellation.
 * The application supplies audio; this module never requests TTS or accesses credentials. */
import {normalizeTrack} from './avatar-v12.js';
const POSES=new Set(['rest','neutral_alt','A90','O60','E60','smile80','neutral_v','A20','A55','U55','E35','I70','M','F','S','smile20','smile90','neutral_c','O80','O35','U25','L','SH','A10','A12','A32','A72','Aclose','E20','F2']);
export function validateSpeechData(cues,energy){
 if(!Array.isArray(cues)||!cues.length||cues.length>18000)throw Error('Piste de poses invalide');
 const track=normalizeTrack(cues,POSES);
 if(track.at(-1).t>1800)throw Error('Piste trop longue');
 if(energy==null)return {track,energy:null};
 const {sampleHz,values}=energy;
 if(!Number.isFinite(sampleHz)||sampleHz<=0||sampleHz>200||!Array.isArray(values)||!values.length||values.length>360000||values.some(x=>!Number.isFinite(x)||x<0||x>1))throw Error('Enveloppe audio invalide');
 return {track,energy:{sampleHz,values:[...values]}};
}
export class SpeechBridge {
 constructor({audio,avatar=null,onStatus=()=>{}}){
  this.audio=audio;this.avatar=avatar;this.onStatus=onStatus;this.blobUrl=null;this.track=null;this.energy=null;this.enabled=true;this.token=0;this.clipLabel='Audio';this.hasClip=false;
  this.metadata=()=>{if(this.hasClip&&this.audio.currentSrc===this.audio.src)this.verifyDuration();};audio.addEventListener?.('loadedmetadata',this.metadata);
 }
 release(){if(this.blobUrl)URL.revokeObjectURL(this.blobUrl);this.blobUrl=null;}
 detach(){try{this.avatar?.stopTimeline();this.avatar?.detachMedia();this.avatar?.setMotionEnvelope(null);}catch{ /* audio must remain usable */ }}
 clearTiming(){this.detach();this.track=null;this.energy=null;this.onStatus(this.clipLabel+' · portrait statique, sans minutages fiables');}
 interrupt(){this.token++;this.audio.pause();this.detach();this.track=null;this.energy=null;this.hasClip=false;this.release();this.audio.removeAttribute?.('src');this.audio.load?.();this.onStatus('Interrompu');}
 pause(){this.token++;this.audio.pause();}
 verifyDuration(){if(this.track&&Number.isFinite(this.audio.duration)&&this.track.at(-1).t>this.audio.duration+.12){this.clearTiming();return false;}return !!this.track;}
 attach(){if(!this.avatar||!this.track)return false;try{normalizeTrack(this.track,this.avatar.states);this.avatar.setMotionEnvelope(this.energy);this.avatar.attachMedia(this.audio,this.track);return true;}catch{this.clearTiming();return false;}}
 setAvatar(avatar){this.detach();this.avatar=avatar;return this.attach();}
 setEnabled(enabled){this.enabled=Boolean(enabled);this.audio.muted=!this.enabled;if(!enabled)this.pause();}
 setClip({src,blob,cues=null,energy=null,label='Audio fourni par l’application'}){
  this.interrupt();
  if(blob){if(!(blob instanceof Blob)||!blob.type.startsWith('audio/')||blob.size<1||blob.size>50*1024*1024)throw Error('Audio invalide');src=this.blobUrl=URL.createObjectURL(blob);}
  else{const u=new URL(src,document.baseURI);if(u.origin!==location.origin||!['http:','https:'].includes(u.protocol))throw Error('Fournis un Blob audio ou une ressource locale');src=u.href;}
  this.clipLabel=String(label).slice(0,200);this.hasClip=true;this.audio.src=src;
  try{const valid=validateSpeechData(cues,energy);this.track=valid.track;this.energy=valid.energy;}catch{this.clearTiming();}
  if(this.track&&this.avatar)this.attach();
  this.onStatus(this.track?this.clipLabel+' · poses associées':this.clipLabel+' · portrait statique, sans minutages fiables');return !!this.track;
 }
 async play(){if(!this.enabled||!this.hasClip)return false;const token=this.token;try{await this.audio.play();return token===this.token;}catch{if(token===this.token)this.onStatus('Lecture indisponible : utilise le lecteur audio.');return false;}}
 destroy(){this.interrupt();this.audio.removeEventListener?.('loadedmetadata',this.metadata);}
}
