/** V12: separate continuous skin/lips from a sharper, geometry-aligned oral cavity.
 * Same approved 30-photo atlas; no new facial anatomy or neural model. */
import {NoaAvatarV9,coarticulation,normalizeTrack,poseAt} from '../v7/avatar-v9.js';
export {normalizeTrack};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const gap=p=>Math.max(0,p[55][1]-p[45][1]);
/** Continuous concentration suppresses translucent teeth without a hard frame switch.
 * A closed target does not borrow a wide-open mouth texture. */
export function oralWeights(meta,co){
 const g=co.gap, sharp=1.6+1.9*smooth(g/17);
 let ranked=co.sources.map(([name,w])=>{
  const d=gap(meta.states[name].points)-g;
  return [name,Math.pow(w,sharp)*Math.exp(-(d*d)/(2*(g<6?4:11)**2))];
 });
 let sum=ranked.reduce((s,[,w])=>s+w,0);
 return sum>1e-12?ranked.map(([n,w])=>[n,w/sum]):co.sources;
}
function ellipseMask(ctx,x,y,rx,ry,inner=.68){
 ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
 const g=ctx.createRadialGradient(0,0,inner,0,0,1);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');
 ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
}
export class NoaAvatarV12 extends NoaAvatarV9 {
 constructor(output,options={}){super(output,{radius:.058,...options});}
 render(a='rest',b=a,u=0,blink=0){
  const t=this.speechTime(),track=this.offlineTrack??this.track;
  if(!this.fidelityEnabled||this.reducedMotion||t==null||!track?.length||!this.base)return super.render(a,b,u,blink);
  const co=coarticulation(this.meta,track,t,this.radius),c=this.ctx,[left,top,w,h]=this.meta.patch,s=this.s;
  c.globalAlpha=1;c.drawImage(this.base,0,0,this.canvas.width,this.canvas.height);
  if(!(co.sources.length===1&&co.sources[0][0]==='rest')){
   if(!this.oral)this.oral=this.create(w,h);
   const m=this.mix.getContext('2d'),o=this.oral.getContext('2d');
   for(const ctx of [m,o]){ctx.resetTransform();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,w,h);}
   const oral=new Map(oralWeights(this.meta,co));let skinSum=0,oralSum=0;
   for(const [name,weight] of co.sources){
    this.warp(name,co.points,this.warpA);
    m.globalAlpha=weight/(skinSum+weight);m.drawImage(this.warpA,0,0);skinSum+=weight;
    const ow=oral.get(name)||0;if(ow>1e-8){o.globalAlpha=ow/(oralSum+ow);o.drawImage(this.warpA,0,0);oralSum+=ow;}
   }
   m.globalAlpha=1;o.globalAlpha=1;
   // Feather the oral layer into the lips; retain the continuous outer skin blend.
   const p=co.points.slice(40,60),xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);
   const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
   if(co.gap>2&&oralSum>0){o.globalCompositeOperation='destination-in';ellipseMask(o,(x0+x1)/2,(y0+y1)/2,Math.max(8,(x1-x0)/2+5),Math.max(4,(y1-y0)/2+5),.72);o.globalCompositeOperation='source-over';m.globalAlpha=smooth((co.gap-2)/6);m.drawImage(this.oral,0,0);}
   m.globalAlpha=1;m.globalCompositeOperation='destination-in';ellipseMask(m,...this.meta.mask);m.globalCompositeOperation='source-over';c.drawImage(this.mix,left*s,top*s,w*s,h*s);
  }
  if(blink>0){c.globalAlpha=clamp(blink);c.drawImage(this.blinkCanvas,0,0);c.globalAlpha=1;}
  this.smoothedGap=co.gap;this.lastCoefficients=co.sources;this.lastRendered={from:a,to:b,weight:u,blink};this.renderRevision=(this.renderRevision??0)+1;
 }
}
