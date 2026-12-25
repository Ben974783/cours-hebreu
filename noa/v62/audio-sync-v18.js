/** V18: opt-in, local, audio-only articulation estimate. NOT phoneme recognition. */
import {TimedSpeechBridge,prepareAlignedClip} from './phoneme-sync.js';
import {clamp,smooth} from './model-v14.js';
const quantile=(a,p)=>{let b=[...a].sort((x,y)=>x-y);return b[Math.floor((b.length-1)*p)]??0;};
/** PCM only, no network/inference model. Shape selection uses envelope + high-frequency balance. */
export function acousticTrack(pcm,sampleRate){
 if(!(pcm instanceof Float32Array)||!Number.isFinite(sampleRate)||sampleRate<8000||sampleRate>96000||pcm.length<sampleRate*.05||pcm.length>sampleRate*120)throw Error('Audio acoustique hors limites (120 s)');
 const duration=pcm.length/sampleRate,hop=Math.round(sampleRate*.02),win=Math.round(sampleRate*.03),frames=[];
 for(let i=0;i<pcm.length;i+=hop){let sum=0,diff=0,previous=pcm[i]||0,n=Math.min(win,pcm.length-i);for(let j=0;j<n;j++){let v=pcm[i+j];if(!Number.isFinite(v))throw Error('PCM invalide');sum+=v*v;diff+=(v-previous)**2;previous=v;}frames.push({t:i/sampleRate,rms:Math.sqrt(sum/n),hf:Math.sqrt(diff/Math.max(sum,1e-12))});}
 const ref=Math.max(.012,quantile(frames.map(x=>x.rms),.92)),floor=Math.max(.0028,ref*.055),values=[];let env=0;
 for(let i=0;i<frames.length;i++){const f=frames[i],before=frames[Math.max(0,i-1)],after=frames[Math.min(frames.length-1,i+1)];const rms=.25*before.rms+.5*f.rms+.25*after.rms,level=clamp((rms-floor)/Math.max(ref-floor,.0001));env=.50*level+.50*env;values.push(clamp(env));}
 const cues=[{t:0,pose:'rest'}];let active=false,quiet=0,last='rest',lastT=0;
 function put(t,p){if(t>lastT+.0001&&t<duration){cues.push({t,pose:p});lastT=t;last=p;}}
 for(let i=1;i<frames.length;i+=2){const f=frames[i],e=values[i],near=Math.max(f.rms,frames[i-1].rms,frames[Math.min(frames.length-1,i+1)].rms);if(near<floor*1.35){quiet++;if(quiet>=2)active=false;}else{quiet=0;if(near>floor*2)active=true;}
  // Acoustic descriptors are not phonemes. Deliberately limited repertoire and amplitude.
  let pose='rest';if(active){if(e<.12)pose='A10';else if(f.hf>.62&&e<.65)pose='E20';else if(e>.75)pose='A55';else if(e>.43)pose='A32';else pose='A20';}
  if(pose!==last||f.t-lastT>.14)put(f.t,pose);
 }
 if(duration-lastT>.0001)cues.push({t:duration,pose:'rest'});else cues[cues.length-1]={t:duration,pose:'rest'};
 // A pure-silence clip remains a valid rest-only track (no invented articulation).
 return {duration,cues,energy:{sampleHz:sampleRate/hop,values},source:'acoustic-estimate'};
}
export async function decodeAcoustic(blob){
 if(!(blob instanceof Blob)||!blob.type.startsWith('audio/')||blob.size<1||blob.size>20*1024*1024)throw Error('Audio non pris en charge pour estimation');
 if(typeof OfflineAudioContext==='undefined')throw Error('Décodage audio local indisponible');
 const context=new OfflineAudioContext(1,1,16000),audio=await context.decodeAudioData(await blob.arrayBuffer());if(audio.duration>120)throw Error('Audio trop long');
 const mono=new Float32Array(audio.length);for(let c=0;c<audio.numberOfChannels;c++){const ch=audio.getChannelData(c);for(let i=0;i<mono.length;i++)mono[i]+=ch[i]/audio.numberOfChannels;}
 return acousticTrack(mono,audio.sampleRate);
}
const labels={provider:'minutage déclaré par le fournisseur','forced-alignment':'alignement déclaré sur cet audio',estimated:'minutage phonétique estimé','acoustic-estimate':'animation acoustique APPROXIMATIVE — pas de phonèmes reconnus'};
export class SpeechBridgeV18 extends TimedSpeechBridge{
 constructor({estimateAcoustics=false,decoder=decodeAcoustic,...options}){super(options);this.estimateAcoustics=estimateAcoustics;this.decoder=decoder;}
 setAcousticEnabled(v){this.estimateAcoustics=Boolean(v);if(!v&&this.timingSource==='acoustic-estimate'){this.clearTiming();this.timingSource=null;this.expectedDuration=null;}}
 async setAlignedClip({blob,timing,label='Audio de Noa'}){
  this.interrupt();const token=this.token;let prepared=null;try{
   // Snapshot metadata before the asynchronous SHA-256 step; bound arrays before copying.
   if(timing?.cues?.length>18000||timing?.phonemes?.length>5000||timing?.energy?.values?.length>360000)throw Error('Piste trop longue');
   prepared=await prepareAlignedClip(blob,structuredClone(timing));
  }catch{/* never use unmatched cues */}
  if(token!==this.token)return {cancelled:true,synchronized:false};
  if(!prepared&&this.estimateAcoustics){try{const result=await this.decoder(blob);if(this.estimateAcoustics&&result?.source==='acoustic-estimate')prepared=result;}catch{/* audio remains playable without articulation */}}
  if(token!==this.token)return {cancelled:true,synchronized:false};
  const associated=super.setClip({blob,cues:prepared?.cues,energy:prepared?.energy,label:prepared?`${label} · ${labels[prepared.source]}`:label});this.timingSource=associated?prepared.source:null;this.expectedDuration=associated?prepared.duration:null;
  if(associated&&!this.verifyDuration())return {cancelled:false,synchronized:false,source:null};return {cancelled:false,synchronized:associated,source:this.timingSource};
 }
}
