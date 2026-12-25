import {coarticulateAcoustic47} from './acoustic-articulation-v47.js';
import {constrainLip27} from './articulation-v40.js';
/** Actual geometry rendered when the V52 tiles were made. Calibrate their non-linear parameter, not just the two dominant weights. */
const features=co=>{const p=co.points,out=[co.gap*3,(p[50][0]-p[40][0])*1.5];for(const k of [40,42,45,48,50,52,55,58,60])out.push(p[k][0],p[k][1]*1.4);return out;};
export const featureError=(a,b)=>a.reduce((s,x,i)=>s+(x-b[i])**2,0)/a.length;
const key=(a,b,x)=>x===0?`${a}|${a}|0`:x===1?`${b}|${b}|0`:`${a}|${b}|${x}`;
export class CompactSelector55{
 constructor(meta,atlas){
  this.meta=meta;this.cache=new Map();this.segments=[];
  for(let i=0;i<meta.names.length;i++)for(let j=i+1;j<meta.names.length;j++){
   const a=meta.names[i],b=meta.names[j],track=[{t:0,pose:a},{t:1,pose:b}];
   const nodes=meta.weights.map(t=>{const k=key(a,b,t);if(!this.cache.has(k))this.cache.set(k,features(constrainLip27(coarticulateAcoustic47(atlas,track,t))));return {k,f:this.cache.get(k)};});
   for(let z=1;z<nodes.length;z++){const left=nodes[z-1],right=nodes[z],d=right.f.map((y,n)=>y-left.f[n]),norm=d.reduce((v,x)=>v+x*x,0);this.segments.push({left,right,d,norm,pair:`${a}|${b}`});}
  }
 }
 select(co,previous=null){const target=features(constrainLip27(co));let best=null;
  for(const s of this.segments){let u=s.norm?Math.max(0,Math.min(1,s.d.reduce((v,d,i)=>v+d*(target[i]-s.left.f[i]),0)/s.norm)):0;
   const projected=s.left.f.map((x,i)=>x+u*s.d[i]),error=featureError(target,projected);
   // Tie break encourages same photographic transition when geometric error is almost equal.
   const score=error+(previous&&previous!==s.pair?2:0);
   if(!best||score<best.score)best={key:s.left.k,key2:s.right.k,mix:u,error,score,pair:s.pair};
  }return best;
 }
 error(co,s){const a=this.cache.get(s.key),b=this.cache.get(s.key2??s.key);if(!a||!b)return Infinity;return featureError(features(constrainLip27(co)),a.map((x,i)=>x+(b[i]-x)*(s.mix??0)));}
}
