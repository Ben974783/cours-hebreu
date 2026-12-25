/** Cumulative facial iterations V7 to V40, same photographic atlas. */
import {NoaAvatarV7} from './avatar-v7.js';
import {NoaAvatarV13} from './avatar-v13.js';
import {NoaAvatarV9,poseAt,normalizeTrack} from './avatar-v9.js';
import {coarticulate14,clamp,smooth} from './model-v14.js';
import {texture15,drawOralContour,oralStrength15} from './texture-v15.js';
import {gesture16,blinkSchedule,blinkAt,smoothGesture} from './motion-v16.js';
import {mediaState,frameKey,FrameBudget} from './clock-v17.js';
import {coarticulate19,texture20,sampleTime,idleFPS} from './refinement-v25.js';
import {MeshWarp21} from './mesh-v21.js';
import {coarticulate26,constrainLip27,texture28,texture29,contour30,cavity30,gesture31,safeTexture32} from './articulation-v40.js';
export {normalizeTrack};
const modern=['v14','v15','v16','v17','v18','v19','v20','v21','v22','v23','v24','v25','v26','v27','v28','v29','v30','v31','v32','v33','v34','v35','v36','v37','v38','v39','v40'];const atLeast=(v,i)=>modern.indexOf(v)>=modern.indexOf(i);
const mask=(ctx,x,y,rx,ry,inner=.68)=>{ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);const g=ctx.createRadialGradient(0,0,inner,0,0,1);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();};
export class NoaAvatarV40 extends NoaAvatarV13{
 constructor(output,options={}){
  super(output,options);this.renderer='v40';this.budget=new FrameBudget();this.modeVersion=0;this.legacyTick=this.tick;this.tick=now=>this.clockTick(now);this.blinks=[];this.lastTimingMedia=null;this.renderSample=null;this.previousSample=null;this.telemetry=[];this.mesh=null;this.meshUnavailable=false;this.suspended=false;
  this.ready=this.ready.then(value=>{if(!this.destroyed&&!this.reducedMotion&&atLeast(this.renderer,'v25')&&this.base){try{this.mesh=new MeshWarp21(this.create(this.meta.patch[2],this.meta.patch[3]),this.meta,this.patches);if(!this.mesh.render('rest',this.meta.states.rest.points,this.warpA))this.meshUnavailable=true;}catch{this.meshUnavailable=true;}}return value;});
 }
 get effectiveFPS(){return atLeast(this.renderer,'v17')?this.budget.effective(this.maxFPS):this.maxFPS;}
 setRenderer(mode){if(mode==='v7'){this.renderer=mode;this.signature=null;}else if(!modern.includes(mode)){super.setRenderer(mode);}else{this.renderer=mode;this.signature=null;}this.modeVersion=(this.modeVersion??0)+1;this.lastMotion=null;this.lastFrameKey=null;this.budget?.reset();this.lastTimingMedia=null;this.previousSample=null;this.renderSample=null;}
 attachMedia(media,track){super.attachMedia(media,track);this.lastFrameKey=null;this.lastTimingMedia=null;this.lastMotion=null;this.previousSample=null;this.renderSample=null;}
 detachMedia(){super.detachMedia();this.lastFrameKey=null;this.lastTimingMedia=null;this.lastMotion=null;this.previousSample=null;this.renderSample=null;}
 setMotionEnvelope(env){super.setMotionEnvelope(env);this.lastTimingMedia=null;}
 speechTime(){if(this.offlineTrack)return this.offlineTime;if(Number.isFinite(this.renderSample))return this.renderSample;if(atLeast(this.renderer,'v17'))return mediaState(this.media,this.track,this.timelineStart,performance.now()).time;return super.speechTime();}
 /** V14: geometry. V15: contour mask and texture weighting. */
 render(a='rest',b=a,u=0,blink=0){
  if(this.renderer==='v7')return NoaAvatarV7.prototype.render.call(this,a,b,u,blink);if(!modern.includes(this.renderer))return super.render(a,b,u,blink);
  const t=this.speechTime(),track=this.offlineTrack??this.track;
  if(!this.fidelityEnabled||this.reducedMotion||t==null||!track?.length||!this.base){this.smoothedGap=null;return NoaAvatarV9.prototype.render.call(this,a,b,u,blink);}
  let co=(this.liveCoarticulation??(atLeast(this.renderer,'v26')?coarticulate26:atLeast(this.renderer,'v19')?coarticulate19:coarticulate14))(this.meta,track,t);if(atLeast(this.renderer,'v27'))co=constrainLip27(co);const shaped=atLeast(this.renderer,'v15');if(shaped)co=(atLeast(this.renderer,'v28')?texture28:atLeast(this.renderer,'v20')?texture20:texture15)(this.meta,co);if(atLeast(this.renderer,'v29'))co=texture29(this.meta,co);if(atLeast(this.renderer,'v32'))co=safeTexture32(this.meta,co);
  const c=this.ctx,[left,top,w,h]=this.meta.patch,s=this.s;c.globalAlpha=1;c.drawImage(this.base,0,0,this.canvas.width,this.canvas.height);
  let warps=0;
  if(!(co.sources.length===1&&co.sources[0][0]==='rest')){
   if(!this.oral)this.oral=this.create(w,h);if(shaped&&!this.oralMask)this.oralMask=this.create(w,h);
   const m=this.mix.getContext('2d'),o=this.oral.getContext('2d');for(const ctx of [m,o]){ctx.resetTransform();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,w,h);}
   const oral=new Map(co.oral);let skinSum=0,oralSum=0;
   const sources=[...co.sources].sort(([n],[k])=>n<k?-1:n>k?1:0);
   for(const [name,weight] of sources){const ow=oral.get(name)||0;if(weight<1e-6&&ow<1e-6)continue;
    // Exact rest/hold of a single source: no triangle work is needed if the destination exactly matches it.
    if(atLeast(this.renderer,'v17')&&co.weights?.length===1&&co.weights[0][0]===name){const x=this.warpA.getContext('2d');x.resetTransform();x.clearRect(0,0,w,h);x.drawImage(this.patches[name],0,0);}else{this.warpModern(name,co.points,this.warpA);warps++;}
    if(weight>=1e-6){m.globalAlpha=weight/(skinSum+weight);m.drawImage(this.warpA,0,0);skinSum+=weight;}
    if(ow>=1e-6){o.globalAlpha=ow/(oralSum+ow);o.drawImage(this.warpA,0,0);oralSum+=ow;}
   }
   m.globalAlpha=1;o.globalAlpha=1;
   if(co.gap>2&&oralSum>0){o.globalCompositeOperation='destination-in';if(shaped){const k=this.oralMask.getContext('2d');k.resetTransform();k.globalAlpha=1;k.globalCompositeOperation='source-over';k.clearRect(0,0,w,h);(atLeast(this.renderer,'v30')?contour30:drawOralContour)(k,co.points);o.drawImage(this.oralMask,0,0);m.globalAlpha=(atLeast(this.renderer,'v30')?cavity30:oralStrength15)(co.gap);}else{const p=co.points.slice(40,60),xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);mask(o,(x0+x1)/2,(y0+y1)/2,Math.max(8,(x1-x0)/2+4),Math.max(4,(y1-y0)/2+4),.65);m.globalAlpha=.72*smooth((co.gap-2)/8);}o.globalCompositeOperation='source-over';m.drawImage(this.oral,0,0);}
   m.globalAlpha=1;m.globalCompositeOperation='destination-in';mask(m,...this.meta.mask);m.globalCompositeOperation='source-over';c.drawImage(this.mix,left*s,top*s,w*s,h*s);
  }
  if(blink>0){c.globalAlpha=clamp(blink);c.drawImage(this.blinkCanvas,0,0);c.globalAlpha=1;}
  this.smoothedGap=co.gap;this.lastCoefficients=co.sources;this.lastRendered={from:a,to:b,weight:u,blink};this.renderRevision=(this.renderRevision??0)+1;this.lastWarpCount=warps;
 }
 warpModern(name,points,out){
  if(atLeast(this.renderer,'v21')&&!this.meshUnavailable&&!this.forceCPU){
   try{if(!this.mesh)this.mesh=new MeshWarp21(this.create(this.meta.patch[2],this.meta.patch[3]),this.meta,this.patches);if(this.mesh.render(name,points,out)){this.warpBackend='gpu';return;}this.meshUnavailable=true;}catch{this.meshUnavailable=true;}
  }
  this.warpBackend='cpu';this.warp(name,points,out);
 }
 destroy(){this.mesh?.destroy();super.destroy();}
 /** V16: prosodic motion, controlled jaw, deterministic blink schedule. */
 applyMotion(now,overrideTime=null){
  if(this.renderer==='v7')return NoaAvatarV7.prototype.applyMotion.call(this,now,overrideTime);if(!atLeast(this.renderer,'v16')||!this.outCtx||!this.base||this.destroyed)return super.applyMotion(now,overrideTime);
  const time=overrideTime??this.speechTime(),talk=time!=null;const t=time??Math.max(0,(now-this.v7start)/1000),r=this.lastRendered;
  let gap=this.smoothedGap;if(gap==null){const x=this.meta.states[r?.from??'rest']?.points,y=this.meta.states[r?.to??'rest']?.points;gap=x&&y?(x[55][1]-x[45][1])*(1-(r?.weight??0))+(y[55][1]-y[45][1])*(r?.weight??0):.9;}
  let p=(atLeast(this.renderer,'v31')?gesture31:gesture16)(t,{gap,energy:this.energy,speaking:talk,blink:r?.blink??0,intensity:this.intensity,reduced:this.reducedMotion,state:this.state});
  if(overrideTime==null&&this.lastMotion&&this.intensity>0&&!this.reducedMotion)p=smoothGesture(this.lastMotion,p,(now-(this.motionTime??now))/1000);
  this.lastMotion=p;this.motionTime=now;let frame=this.canvas;if(this.motionAvailable&&!this.reducedMotion&&this.intensity>0&&this.motion.render(this.canvas,p,this.renderRevision))frame=this.motion.canvas;this.outCtx.drawImage(frame,0,0,this.output.width,this.output.height);
 }
 clipBlink(t,track){if(!atLeast(this.renderer,'v16'))return null;const key=this.media??track;if(key!==this.lastTimingMedia){this.lastTimingMedia=key;this.blinks=blinkSchedule(this.energy,track?.at(-1)?.t??0);}return blinkAt(t,this.blinks);}
 renderSpeechAt(track,t,blink=0){if(atLeast(this.renderer,'v16'))blink=this.clipBlink(t,track);return super.renderSpeechAt(track,t,blink);}
 /** V17: actual clock key even during repeated pose pairs, pause/buffer handling, adaptive budget. */
 suspend(){this.suspended=true;cancelAnimationFrame(this.frame);this.lastFrameKey=null;this.previousSample=null;}
 resume(){if(!this.suspended)return;this.suspended=false;this.lastTick=null;this.frame=requestAnimationFrame(this.tick);}
 clockTick(now){
  if(this.suspended)return;
  if(!atLeast(this.renderer,'v17'))return this.legacyTick(now);
  if(this.destroyed)return;const fps=atLeast(this.renderer,'v25')?idleFPS(this.effectiveFPS,mediaState(this.media,this.track,this.timelineStart,now).speaking):this.effectiveFPS;if(this.lastTick!=null&&now-this.lastTick<1000/fps-1){this.frame=requestAnimationFrame(this.tick);return;}
  this.lastTick=now;const start=performance.now(),st=mediaState(this.media,this.track,this.timelineStart,now);let a='rest',b='rest',u=0,blink=0;
  if(st.speaking){this.renderSample=atLeast(this.renderer,'v22')?sampleTime(st,this.media,this.budget.ema,this.previousSample,this.track.at(-1)?.t):st.time;this.previousSample=st.time;[a,b,u]=poseAt(this.track,this.renderSample);blink=this.clipBlink(this.renderSample,this.track);}else{this.renderSample=null;this.previousSample=null;}
  if(st.speaking){}
  else if((this.media&&!this.media.paused)||st.ended){if(st.ended&&this.timelineStart!=null)this.stopTimeline();this.lastMotion=null;}
  else{[a,b]=this.manual;u=this.manualStart?clamp((now-this.manualStart)/this.manualDuration):1;if(!this.reducedMotion){if(now>=this.nextBlink&&!this.blinkStart){this.blinkStart=now;this.nextBlink=now+3800;}if(this.blinkStart){const phase=(now-this.blinkStart)/220;if(phase>=1)this.blinkStart=0;else blink=Math.sin(Math.PI*phase)**.8;}}}
  const key=frameKey({mode:this.renderer,time:this.renderSample,blink,manual:[a,b,Math.round(u*100)].join(':'),revision:this.modeVersion});if(key!==this.lastFrameKey){this.lastFrameKey=key;this.render(a,b,u,blink);}this.applyMotion(now);if(st.speaking){const cost=performance.now()-start;this.budget.observe(cost,this.maxFPS);if(atLeast(this.renderer,'v22')&&this.media){this.telemetry.push({sample:this.renderSample,media:this.media.currentTime,cost,lag:this.media.currentTime-this.renderSample});if(this.telemetry.length>180)this.telemetry.shift();}}this.renderSample=null;this.frame=requestAnimationFrame(this.tick);
 }
}
