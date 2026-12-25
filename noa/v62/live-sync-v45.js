/** V41–V45: bridge to existing scheduled audio. No provider, network, audio playback or credentials. */
import {phonemeTrack24} from './audio-sync-v25.js';
import {poseAt} from './avatar-v9.js';
import {FramePhase60} from './frame-phase-v60.js';
import {ClockContinuity61} from './clock-continuity-v61.js';
const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v));
const quantile=(a,p)=>[...a].sort((x,y)=>x-y)[Math.floor((a.length-1)*p)]??0;
const REST={pose:'rest',energy:0};
const poses=new Set(['rest','A10','A20','A32','A55','E20','E35','O35','U25']);
const n=(x)=>typeof x==='number'&&Number.isFinite(x);
const verifiedAlignments=new WeakMap();
/** Verify timing provenance against exact canonical little-endian Float32 PCM bytes. The hash proves association, not phonetic correctness. */
export async function verifyPCMAlignment(pcm,rate,manifest){
 if(!(pcm instanceof Float32Array)||!Number.isInteger(rate)||rate<8000||rate>96000||pcm.length<1||pcm.length>rate*5||!manifest||manifest.schema!=='noa-pcm-timing-v1'||!['provider','forced-alignment'].includes(manifest.source)||manifest.sampleRate!==rate||manifest.sampleCount!==pcm.length||!Array.isArray(manifest.phonemes)||manifest.phonemes.length>5000||!/^([a-f0-9]{64})$/.test(manifest.pcmSha256??''))throw Error('Minutage PCM invalide');
 const snapshot=pcm.slice(), bytes=new ArrayBuffer(snapshot.length*4),dv=new DataView(bytes);for(let i=0;i<snapshot.length;i++){if(!n(snapshot[i])||Math.abs(snapshot[i])>1.05)throw Error('PCM invalide');dv.setFloat32(i*4,snapshot[i],true);}
 const track=phonemeTrack24(structuredClone(manifest.phonemes),snapshot.length/rate),source=manifest.source,expected=manifest.pcmSha256;
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(digest!==expected)throw Error('Minutage non associé');
 const token=Object.freeze({source});verifiedAlignments.set(token,{snapshot,rate,track,source});return token;
}
/** V41: accept only the actual Float32 samples scheduled by the host. Output is an acoustic estimate, not recognition. */
export function analysePCM(pcm,rate,{reference=.10,prior='rest',priorCandidate=prior,priorCount=0}={}){
 if(!(pcm instanceof Float32Array)||!Number.isInteger(rate)||rate<8000||rate>96000||pcm.length<1||pcm.length>rate*5)throw Error('PCM hors limites');
 const hop=Math.max(1,Math.round(rate*.02)),win=Math.max(hop,Math.round(rate*.03)),frames=[];
 for(let at=0;at<pcm.length;at+=hop){let sum=0,diff=0,lo=0,low=pcm[at],prev=low,N=Math.min(win,pcm.length-at);for(let j=0;j<N;j++){const v=pcm[at+j];if(!n(v)||Math.abs(v)>1.05)throw Error('PCM invalide');low+=.12*(v-low);lo+=low*low;sum+=v*v;diff+=(v-prev)**2;prev=v;}frames.push({t:at/rate,rms:Math.sqrt(sum/N),high:Math.sqrt(diff/Math.max(sum,1e-12)),low:lo/Math.max(sum,1e-12)});}
 const peak=quantile(frames.map(f=>f.rms),.92),alpha=1-Math.exp(-(pcm.length/rate)/1.54),ref=Math.max(.012,reference*(1-alpha)+peak*alpha),floor=Math.max(.0028,ref*.055),values=[];let previous=poses.has(prior)?prior:'rest',candidate=poses.has(priorCandidate)?priorCandidate:previous,count=Math.max(0,Math.min(1,priorCount||0));
 for(let i=0;i<frames.length;i++){const f=frames[i];const energy=clamp((f.rms-floor)/Math.max(ref-floor,.0001));let next='rest';if(f.rms>=floor){if(f.high>.65)next=energy<.22?'A10':'E20';else if(energy<.15)next='A10';else if(f.low>.72&&energy<.74)next='O35';else if(energy>.94)next='A55';else if(energy>.40)next='A32';else next='A20';}
  // Silence closes immediately; two consecutive frames are needed to change among open shapes.
  if(next==='rest'||previous==='rest'){previous=next;candidate=next;count=0;}else if(next===previous){candidate=next;count=0;}else{if(candidate===next)count++;else{candidate=next;count=1;}if(count>=2){previous=next;count=0;}}
  values.push({t:f.t,pose:previous,energy:f.rms<floor?0:energy});
 }
 return {frames:values,reference:Math.max(.012,ref),lastPose:previous,candidate,count,duration:pcm.length/rate,source:'acoustic-estimate'};
}
/** V42: output clock when available; context clock is the explicit lower-confidence fallback. */
export function outputClock(context,now=performance.now()){
 if(context?.state!=='running'||!n(context.currentTime))return {time:null,source:'paused'};
 try{const t=context.getOutputTimestamp?.();if(t&&n(t.contextTime)&&n(t.performanceTime)&&t.performanceTime>0&&now>=t.performanceTime&&now-t.performanceTime<=250){return {time:clamp(t.contextTime+(now-t.performanceTime)/1000,0,context.currentTime),source:'output-timestamp'};}}catch{}
 return {time:Math.max(0,context.currentTime),source:'context-clock'};
}
function addCue(track,t,pose){if(!track.length||t>track.at(-1).t+1e-7)track.push({t,pose});else if(Math.abs(t-track.at(-1).t)<1e-7)track[track.length-1]={t,pose};}
/** V43: scheduling-bound chunks, interruption and buffer gaps close the face, no clock drift. */
export class LiveNoaBridge{
 constructor({context,avatar=null,maxFPS=25,clock=outputClock,onStatus=()=>{}}={}){if(!context)throw Error('Horloge audio requise');Object.assign(this,{context,avatar,maxFPS:clamp(maxFPS,12,30),clock,onStatus});this.turn=0;this.chunks=[];this.reference=.1;this.previous='rest';this.candidate='rest';this.candidateCount=0;this.active=false;this.visible=true;this.reduced=false;this.frame=null;this.lastDraw=-Infinity;this.samples=[];this.lastSource='idle';this.lastClock='paused';this.phase=new FramePhase60(this.maxFPS);this.continuity=new ClockContinuity61();}
 begin(options){this.cancel(options);this.active=true;return this.turn;}
 cancel({paint=true}={}){this.turn++;this.active=false;this.chunks=[];this.reference=.1;this.previous='rest';this.candidate='rest';this.candidateCount=0;this.lastSource='idle';this.lastTrack=null;this.epoch=null;this.lastClockTime=null;this.lastDraw=-Infinity;this.phase.reset();this.continuity.reset();this.closeFace({paint});return this.turn;}
 closeFace({paint=true}={}){this.lastTrack=null;if(!this.avatar||this.avatar.destroyed)return;try{this.avatar.setMotionEnvelope?.(null);this.avatar.setState('idle');this.avatar.setPose('rest',1);if(paint){this.avatar.render?.('rest','rest',0,0);this.avatar.applyMotion?.(performance.now());}}catch{} }
 setAvatar(avatar){this.avatar=avatar;this.lastTrack=null;this.lastDraw=-Infinity;this.phase.reset();}
 setVisible(visible,{reduced=false}={}){this.visible=!!visible;this.reduced=!!reduced;if(!this.visible||this.reduced){this.lastSource='idle';this.lastDraw=-Infinity;this.phase.reset();this.closeFace({paint:false});}}
 /** Host passes *already scheduled* startTime, exact PCM, turn token. No playback is performed here. */
 push({turn,startTime,pcm,sampleRate,alignment=null}){
  if(!this.active||turn!==this.turn)return false;if(!n(startTime)||startTime<0||startTime>this.context.currentTime+30)throw Error('Horodatage hors limites');
  this.prune(this.context.currentTime-1);const last=this.chunks.at(-1);if(last&&startTime<last.end-.001)throw Error('Blocs audio chevauchants');
  if(this.chunks.length>=300)throw Error('File animation saturée');
  const adjacent=last&&Math.abs(startTime-last.end)<=.025;
  const data=analysePCM(pcm,sampleRate,{reference:this.reference,prior:adjacent?this.previous:'rest',priorCandidate:adjacent?this.candidate:'rest',priorCount:adjacent?this.candidateCount:0});let source=data.source,track=[];
  // Do not infer phonemes from text or label a chunk as aligned without explicit timing provenance.
  // alignments are supplied by the existing host contract for the exact scheduled PCM buffer.
  const verified=alignment&&verifiedAlignments.get(alignment);if(verified&&verified.rate===sampleRate&&verified.snapshot.length===pcm.length&&verified.snapshot.every((v,i)=>Object.is(v,pcm[i]))){track=verified.track;source=verified.source;verifiedAlignments.delete(alignment);}
  if(!track.length){for(const f of data.frames)addCue(track,f.t,f.pose);addCue(track,data.duration,data.lastPose);}
  this.reference=data.reference;this.previous=data.lastPose;this.candidate=data.candidate;this.candidateCount=data.count;const start=last&&Math.abs(startTime-last.end)<.001?last.end:startTime;
  if(this.epoch==null)this.epoch=start;this.chunks.push({start,end:start+data.duration,track,source,energy:{sampleHz:sampleRate/Math.round(sampleRate*.02),values:data.frames.map(f=>f.energy)}});return true;
 }
 prune(before){while(this.chunks.length>1&&this.chunks[0].end<before)this.chunks.shift();}
 /** V44: cross chunk interpolation, but never invent speaking during a gap. */
 sampleAt(t){if(!this.active||!n(t))return {...REST,source:'idle'};this.prune(t-1);const index=this.chunks.findIndex(c=>t>=c.start&&t<c.end);if(index<0)return {...REST,source:'idle'};
  const c=this.chunks[index],prev=this.chunks[index-1],next=this.chunks[index+1],local=t-c.start,track=c.track;let renderTrack=track,renderTime=local;
  // Audio chunks may split an open vowel. Stitch only contiguous approximate chunks, do not alter aligned phonemes.
  if(c.source==='acoustic-estimate'){
   // V46: build a single continuous neighbourhood around the current block. The same real-time
   // context is visible on both sides of a boundary; no local-clock reset or forced rest at the seam.
   const contiguous=(a,b)=>a&&b&&a.source===b.source&&Math.abs(a.end-b.start)<.003;
   let lo=index,hi=index;while(lo>0&&this.chunks[lo].start>c.start-.19&&contiguous(this.chunks[lo-1],this.chunks[lo]))lo--;while(hi+1<this.chunks.length&&this.chunks[hi].end<c.end+.19&&contiguous(this.chunks[hi],this.chunks[hi+1]))hi++;const blocks=this.chunks.slice(lo,hi+1);
   renderTrack=[];for(const block of blocks)for(const cue of block.track)addCue(renderTrack,block.start-c.start+cue.t,cue.pose);
  }
  // Explicit gaps/last segment close at the end; no lingering speech state.
  const [a,b,u]=poseAt(renderTrack,renderTime);const idx=Math.min(c.energy.values.length-1,Math.max(0,Math.floor(local*c.energy.sampleHz)));return {pose:u<.5?a:b,energy:c.energy.values[idx]??0,source:c.source,track:renderTrack,t:renderTime,elapsed:Math.max(0,t-(this.epoch??c.start)),energyTrack:c.energy};
 }
 /** V45: rendering isolated from the existing audio path. Caller must disable avatar's competing animation loop. */
 draw(now=performance.now()){
  if(!this.visible||this.reduced||!this.avatar||this.avatar.destroyed||!this.phase.due(now))return false;
  this.lastDraw=now;const clock=this.continuity.correct(this.clock(this.context,now),this.context.currentTime,now);this.lastClock=clock.source;const clockTime=clock.time==null?null:Math.max(this.lastClockTime??0,clock.time);if(clockTime!=null)this.lastClockTime=clockTime;const s=this.sampleAt(clockTime);const start=performance.now();
  try{if(s.source==='idle'){if(this.lastSource!=='idle')this.closeFace();else return false;}else{if(this.lastSource==='idle')this.avatar.setState('speaking');if(this.lastTrack!==s.energyTrack){this.avatar.setMotionEnvelope(s.energyTrack);this.lastTrack=s.energyTrack;}if(typeof this.avatar.renderLiveAt==='function')this.avatar.renderLiveAt(s.track,s.t,s.elapsed,s.energy,s.source);else this.avatar.renderSpeechAt(s.track,s.t);}}
  catch{this.closeFace();this.lastSource='idle';this.onStatus('portrait-fallback');return false;}
  if(s.source!==this.lastSource)this.onStatus(s.source);this.lastSource=s.source;this.samples.push({cost:performance.now()-start,source:s.source,clock:clock.source,now});if(this.samples.length>300)this.samples.shift();return true;
 }
 start(){if(this.frame!=null)return;const tick=t=>{this.frame=requestAnimationFrame(tick);this.draw(t);};this.frame=requestAnimationFrame(tick);}
 pauseRendering(){if(this.frame!=null)cancelAnimationFrame(this.frame);this.frame=null;}
 stop(options){this.pauseRendering();this.cancel(options);}
 diagnostics(){const cost=this.samples.map(s=>s.cost),sources={};for(const s of this.samples)sources[s.source]=(sources[s.source]??0)+1;const intervals=this.samples.slice(1).map((s,i)=>s.source!=='idle'&&this.samples[i].source!=='idle'?s.now-this.samples[i].now:NaN).filter(x=>Number.isFinite(x)&&x>0&&x<1000);return {version:62,clock:this.lastClock,medianActiveDrawIntervalMs:intervals.length?quantile(intervals,.5):null,observations:cost.length,meanActiveFPS:intervals.length?1000/(intervals.reduce((a,b)=>a+b,0)/intervals.length):null,p95ActiveDrawIntervalMs:intervals.length?quantile(intervals,.95):null,clockCalibrated:this.continuity.calibrated,medianComputeMs:cost.length?quantile(cost,.5):null,p95ComputeMs:cost.length?quantile(cost,.95):null,sources,queuedChunks:this.chunks.length};}
}
