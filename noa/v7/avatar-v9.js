/** V9: photographic coarticulation with topology-preserving geometry and constrained texture blend.
 * Works with the supplied atlas; no Wav2Lip assets, model, or external service. */
import {NoaAvatarV7,normalizeTrack,poseAt,gestureAt,readEnergy} from './avatar-v7.js';
export {normalizeTrack,poseAt};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const mix=(a,b,t)=>a+(b-a)*t;
const gap=p=>Math.max(0,p[55][1]-p[45][1]);
// Symmetric, finite-duration smoothing of geometry, not an audio delay.
// A bilabial M/rest target is protected near its centre; silences remain closed.
export function coarticulation(meta,track,t,radius=.052){
 if(!Number.isFinite(t)||!track?.length) return {points:meta.states.rest.points,weights:{rest:1},sources:[['rest',1]],gap:gap(meta.states.rest.points),base:['rest','rest',0]};
 const weights={}; const add=(name,v)=>weights[name]=(weights[name]||0)+v;
 const base=poseAt(track,t);
 for(const [delta,w] of [[-1,.08],[-.5,.23],[0,.38],[.5,.23],[1,.08]]){
  const [a,b,u]=poseAt(track,t+radius*delta),s=smooth(u);add(a,w*(1-s));add(b,w*s);
 }
 // Preserve closed consonant articulation when an actual M reference dominates.
 const [a,b,u]=base,closed=(a==='M'&&u<.22)||(b==='M'&&u>.78);
 if(closed){for(const k of Object.keys(weights))weights[k]*=.25;add('M',.75);}
 const names=Object.keys(weights).filter(k=>weights[k]>1e-7&&meta.states[k]);
 let total=names.reduce((acc,k)=>acc+weights[k],0);if(!total){names.push('rest');weights.rest=total=1;}
 names.forEach(k=>weights[k]/=total);
 const points=meta.states.rest.points.map((_,i)=>[0,1].map(j=>names.reduce((acc,k)=>acc+meta.states[k].points[i][j]*weights[k],0)));
 const g=gap(points);
 // Suppress mixing between incompatible tooth/open-mouth textures; prioritize source poses
 // close to the target gap, while retaining continuity and up to three aligned textures.
 const scores=names.map(k=>[k,weights[k]*Math.exp(-((gap(meta.states[k].points)-g)**2)/(2*(g<5?6:15)**2))]).sort((a,b)=>b[1]-a[1]);
 const sources=scores.filter(s=>s[1]>.005).slice(0,3);if(!sources.length)sources.push(scores[0]);
 let sum=sources.reduce((s,x)=>s+x[1],0);sources.forEach(x=>x[1]/=sum);
 return {points,weights,sources,gap:g,base};
}
function radialMask(ctx,x,y,rx,ry){ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);const g=ctx.createRadialGradient(0,0,.68,0,0,1);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();}
export class NoaAvatarV9 extends NoaAvatarV7 {
 constructor(output,options={}){
  super(output,{pixelWidth:810,...options});this.radius=options.radius??.052;this.fidelityEnabled=options.fidelityEnabled??true;this.offlineTrack=null;
 }
 speechTime(){if(this.offlineTrack)return this.offlineTime; if(this.media&&!this.media.paused&&!this.media.ended&&!this.media.seeking)return this.media.currentTime;if(this.timelineStart!=null)return (performance.now()-this.timelineStart)/1000;return null;}
 render(a='rest',b=a,u=0,blink=0){
  const t=this.speechTime(),track=this.offlineTrack??this.track;
  if(!this.fidelityEnabled||this.reducedMotion||t===null||t===undefined||!track?.length||!this.base){this.smoothedGap=null;return super.render(a,b,u,blink);}
  const co=coarticulation(this.meta,track,t,this.radius),c=this.ctx,[left,top,w,h]=this.meta.patch,s=this.s;
  c.globalAlpha=1;c.drawImage(this.base,0,0,this.canvas.width,this.canvas.height);
  if(!(co.sources.length===1&&co.sources[0][0]==='rest')){
   const m=this.mix.getContext('2d');m.resetTransform();m.globalAlpha=1;m.globalCompositeOperation='source-over';m.clearRect(0,0,w,h);
   let cumulative=0;
   // Warp each source before texture mixing, including the third adjacent reference.
   for(const [name,weight] of co.sources){
    this.warp(name,co.points,this.warpA);
    m.globalAlpha=weight/(cumulative+weight);m.drawImage(this.warpA,0,0);cumulative+=weight;
   }
   m.globalAlpha=1;m.globalCompositeOperation='destination-in';radialMask(m,...this.meta.mask);m.globalCompositeOperation='source-over';
   c.drawImage(this.mix,left*s,top*s,w*s,h*s);
  }
  if(blink>0){c.globalAlpha=clamp(blink);c.drawImage(this.blinkCanvas,0,0);c.globalAlpha=1;}
  this.smoothedGap=co.gap;this.lastCoefficients=co.sources;this.lastRendered={from:a,to:b,weight:u,blink};this.renderRevision=(this.renderRevision??0)+1;
 }
 // In the direct comparison, use the same head, eyes, audio energy, and blink schedule as V7.
 applyMotion(now,overrideTime=null){
  if(!this.outCtx||!this.base||this.destroyed)return;
  if(this.smoothedGap==null)return super.applyMotion(now,overrideTime);
  const t=overrideTime??this.speechTime()??0,op=clamp((this.smoothedGap-.9)/69.8),energy=this.energy?readEnergy(this.energy,t):op;
  let p=gestureAt(t,{openness:op,energy,speaking:true,blink:this.lastRendered?.blink??0,intensity:this.intensity,reduced:this.reducedMotion});
  if(overrideTime===null&&this.lastMotion&&this.intensity>0&&!this.reducedMotion){const dt=clamp((now-(this.motionTime??now))/1000,0,.1);for(const k of Object.keys(p)){const tau=k==='jaw'?.030:k==='gazeX'||k==='gazeY'?.065:.095;p[k]=mix(this.lastMotion[k],p[k],1-Math.exp(-dt/tau));}}
  this.lastMotion=p;this.motionTime=now;let frame=this.canvas;if(this.motionAvailable&&!this.reducedMotion&&this.intensity>0&&this.motion.render(this.canvas,p,this.renderRevision))frame=this.motion.canvas;this.outCtx.drawImage(frame,0,0,this.output.width,this.output.height);
 }
 renderSpeechAt(track,t,blink=0){this.offlineTrack=track;this.offlineTime=t;const [a,b,u]=poseAt(track,t);this.render(a,b,u,blink);this.applyMotion(performance.now(),t);this.offlineTrack=null;this.offlineTime=null;}
}
