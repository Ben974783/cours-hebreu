/** V13: continuous coarticulation on the same photographic atlas. No neural face synthesis. */
import {NoaAvatarV9,normalizeTrack,poseAt} from '../v7/avatar-v9.js';
import {NoaAvatarV12} from '../v12/avatar-v12.js';
export {normalizeTrack};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const gap=p=>Math.max(0,p[55][1]-p[45][1]);
const mask=(ctx,x,y,rx,ry,inner=.68)=>{ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);const g=ctx.createRadialGradient(0,0,inner,0,0,1);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();};
// No discrete top-three switch or threshold for bilabial closure.
// Time symmetric Gaussian-like kernel, not a delayed low-pass filter.
export function continuousCoarticulation(meta,track,t,radius=.090){
 if(!Number.isFinite(t)||!track?.length)return {points:meta.states.rest.points,gap:gap(meta.states.rest.points),sources:[['rest',1]],oral:[['rest',1]]};
 const weights=new Map(),add=(n,w)=>{if(w>0&&meta.states[n])weights.set(n,(weights.get(n)||0)+w);};
 const base=poseAt(track,t);
 for(const [offset,w] of [[-1,.025],[-.75,.07],[-.5,.12],[-.25,.17],[0,.23],[.25,.17],[.5,.12],[.75,.07],[1,.025]]){
  const [a,b,u]=poseAt(track,t+radius*offset),q=smooth(u);add(a,w*(1-q));add(b,w*q);
 }
 // Gradual closure when a timed M or silence marker dominates; full closure at center.
 const [a,b,u]=base,q=smooth(u);let closure=0,closedPose=null;
 for(const name of ['M','rest']){const c=(a===name?1-q:0)+(b===name?q:0);if(c>closure){closure=c;closedPose=name;}}
 if(closedPose){const lock=smooth((closure-.55)/.45)*.94;for(const [n,w] of weights)weights.set(n,w*(1-lock));add(closedPose,lock);}
 let sum=[...weights.values()].reduce((s,w)=>s+w,0);if(!sum){weights.set('rest',1);sum=1;}
 const data=[...weights].map(([n,w])=>[n,w/sum]);
 const points=meta.states.rest.points.map((_,i)=>[0,1].map(j=>data.reduce((s,[n,w])=>s+meta.states[n].points[i][j]*w,0)));
 const g=gap(points),sigma=6+10*smooth(g/25);
 function distribution(power,spread){let result=data.map(([n,w])=>[n,Math.pow(w,power)*Math.exp(-((gap(meta.states[n].points)-g)**2)/(2*spread*spread))]);let total=result.reduce((s,[,w])=>s+w,0);return total>1e-12?result.map(([n,w])=>[n,w/total]):data;}
 return {points,gap:g,sources:distribution(1,sigma),oral:distribution(1.7,Math.max(5,sigma*.72)),weights:data,base};
}
export class NoaAvatarV13 extends NoaAvatarV9{
 constructor(output,options={}){super(output,{radius:.090,...options});this.renderer='v13';this.v13Radius=options.radius??.090;}
 setRenderer(mode){if(!['v9','v12','v13'].includes(mode))throw Error('Moteur inconnu');this.renderer=mode;this.radius=mode==='v9'?.052:mode==='v12'?.058:this.v13Radius;this.signature=null;}
 render(a='rest',b=a,u=0,blink=0){
  if(this.renderer==='v9')return super.render(a,b,u,blink);
  if(this.renderer==='v12')return NoaAvatarV12.prototype.render.call(this,a,b,u,blink);
  const t=this.speechTime(),track=this.offlineTrack??this.track;
  if(!this.fidelityEnabled||this.reducedMotion||t==null||!track?.length||!this.base)return super.render(a,b,u,blink);
  const co=continuousCoarticulation(this.meta,track,t,this.radius),c=this.ctx,[left,top,w,h]=this.meta.patch,s=this.s;
  c.globalAlpha=1;c.drawImage(this.base,0,0,this.canvas.width,this.canvas.height);
  if(!(co.sources.length===1&&co.sources[0][0]==='rest')){
   if(!this.oral)this.oral=this.create(w,h);
   const m=this.mix.getContext('2d'),o=this.oral.getContext('2d');
   for(const ctx of [m,o]){ctx.resetTransform();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,w,h);}
   const oral=new Map(co.oral);let skinSum=0,oralSum=0;
   // Stable atlas order, normalized weighted layers. Ignore only numerical dust.
   const sources=[...co.sources].sort(([n],[k])=>n<k?-1:n>k?1:0);
   for(const [name,weight] of sources){const ow=oral.get(name)||0;if(weight<1e-6&&ow<1e-6)continue;
    this.warp(name,co.points,this.warpA);
    if(weight>=1e-6){m.globalAlpha=weight/(skinSum+weight);m.drawImage(this.warpA,0,0);skinSum+=weight;}
    if(ow>=1e-6){o.globalAlpha=ow/(oralSum+ow);o.drawImage(this.warpA,0,0);oralSum+=ow;}
   }
   m.globalAlpha=1;o.globalAlpha=1;
   const p=co.points.slice(40,60),xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
   // Preserve the outer lip contour, with a gentler localized oral texture than V12.
   if(co.gap>2&&oralSum>0){o.globalCompositeOperation='destination-in';mask(o,(x0+x1)/2,(y0+y1)/2,Math.max(8,(x1-x0)/2+4),Math.max(4,(y1-y0)/2+4),.65);o.globalCompositeOperation='source-over';m.globalAlpha=.72*smooth((co.gap-2)/8);m.drawImage(this.oral,0,0);}
   m.globalAlpha=1;m.globalCompositeOperation='destination-in';mask(m,...this.meta.mask);m.globalCompositeOperation='source-over';c.drawImage(this.mix,left*s,top*s,w*s,h*s);
  }
  if(blink>0){c.globalAlpha=clamp(blink);c.drawImage(this.blinkCanvas,0,0);c.globalAlpha=1;}
  this.smoothedGap=co.gap;this.lastCoefficients=co.sources;this.lastRendered={from:a,to:b,weight:u,blink};this.renderRevision=(this.renderRevision??0)+1;
 }
}
