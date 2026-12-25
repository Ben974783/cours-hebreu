import {SpeechBridgeV18,acousticTrack,decodeAcoustic} from './audio-sync-v18.js';
import {phonemePose} from './phoneme-sync.js';
import {clamp} from './model-v14.js';
/** V23: gated energy estimate. Continuous background sound is not speech recognition. */
export function acousticTrack23(pcm,sampleRate){
 const base=acousticTrack(pcm,sampleRate),hop=Math.round(sampleRate*.02),r=[];
 for(let i=0;i<pcm.length;i+=hop){let sum=0,n=Math.min(hop,pcm.length-i);for(let j=0;j<n;j++)sum+=pcm[i+j]**2;r.push(Math.sqrt(sum/n));}
 const sorted=[...r].sort((a,b)=>a-b),q=p=>sorted[Math.floor((sorted.length-1)*p)]??0;
 // Do not suppress a continuous real utterance unless there is evidence of a separate background floor.
 const lower=q(.15),upper=q(.92),floor=Math.max(.0028,upper*.055,lower<upper*.55?lower*2.15:0);
 const low=base.energy.values.map((e,i)=>{const a=r[Math.max(0,i-1)],b=r[i],c=r[Math.min(r.length-1,i+1)];return Math.max(a,b,c)<floor?0:clamp(e);});
 const cues=base.cues.map(c=>{const i=Math.min(r.length-1,Math.round(c.t*base.energy.sampleHz));return {t:c.t,pose:c.pose==='rest'||low[i]===0?'rest':c.pose};});
 // Insert rest across sufficiently quiet stretches even if the V18 track omitted a quiet cue.
 for(let i=1;i<low.length-2;i++)if(low[i-1]>0&&low[i]===0&&low[i+1]===0){const t=i/base.energy.sampleHz;if(t>0&&t<base.duration&&!cues.some(c=>Math.abs(c.t-t)<1e-5))cues.push({t,pose:'rest'});}
 cues.sort((a,b)=>a.t-b.t);
 return {...base,cues,energy:{sampleHz:base.energy.sampleHz,values:low}};
}
export async function decodeAcoustic23(blob){
 if(!(blob instanceof Blob)||!blob.type.startsWith('audio/')||blob.size<1||blob.size>20*1024*1024)throw Error('Audio acoustique hors limites');
 if(typeof OfflineAudioContext==='undefined')throw Error('Décodeur local indisponible');
 const audio=await new OfflineAudioContext(1,1,16000).decodeAudioData(await blob.arrayBuffer());if(audio.duration>120)throw Error('Audio trop long');
 const mono=new Float32Array(audio.length);for(let c=0;c<audio.numberOfChannels;c++){const ch=audio.getChannelData(c);for(let i=0;i<mono.length;i++)mono[i]+=ch[i]/audio.numberOfChannels;}
 return acousticTrack23(mono,audio.sampleRate);
}
/** V24: exact interval validation, extended lip closures for bilabials and labiodentals. */
export function phonemeTrack24(phones,duration){
 if(!Number.isFinite(duration)||duration<.05||duration>1800||!Array.isArray(phones)||!phones.length||phones.length>5000)throw Error('Minutages invalides');
 const out=[{t:0,pose:'rest'}];let last=0;
 const put=(t,pose)=>{if(t>out.at(-1).t+1e-6&&t<duration)out.push({t,pose});};
 for(const unit of phones){const {start,end,phone}=unit??{};if(!Number.isFinite(start)||!Number.isFinite(end)||start<last||end<=start||end>duration)throw Error('Intervalle invalide');
  const span=end-start,n=phonemePose(typeof phone==='string'?phone.replace(/[͜͡]/g,''):phone,span);
  if(start-last>.09){put(last+.025,'rest');put(start-.025,'rest');}
  const hold=['M','F2','rest'].includes(n);
  put(start+span*(hold?.18:.32),n);
  if(hold||span>.095)put(end-span*(hold?.18:.23),n);
  last=end;
 }
 if(duration-last>.09)put(last+.025,'rest');out.push({t:duration,pose:'rest'});return out;
}
export class SpeechBridgeV25 extends SpeechBridgeV18{
 constructor({decoder,...opts}){super({...opts,decoder:decoder??(b=>Number(this.mode?.slice(1))>=23?decodeAcoustic23(b):decodeAcoustic(b))});this.mode='v25';}
 setMode(mode){this.mode=mode;}
 async setAlignedClip({blob,timing,label}){
  let prepared=timing;
  if(Number(this.mode?.slice(1))>=24&&Array.isArray(timing?.phonemes)&&!Array.isArray(timing?.cues)){
   try{prepared={...timing,cues:phonemeTrack24(timing.phonemes,timing.duration)};delete prepared.phonemes;}catch{prepared=null;}
  }
  return super.setAlignedClip({blob,timing:prepared,label});
 }
}
