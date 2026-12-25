import {coarticulate26} from './articulation-v40.js';
import {poseAt} from './avatar-v9.js';
import {smooth,normalize,lipGap} from './model-v14.js';
/** Only for externally verified timing. A stronger close lock in the interior of M/rest holds avoids floating lips.
 * Does not synthesize or infer phonemes. The caller must enforce source provenance. */
export function coarticulateTimed62(meta,track,t){
 const co=coarticulate26(meta,track,t);if(!track?.length)return co;
 const [a,b,u]=poseAt(track,t),q=smooth(u),closed=['M','rest'].map(n=>[n,.95*smooth(((a===n?1-q:0)+(b===n?q:0)-.30)/.70)]);
 const sum=closed.reduce((v,[,w])=>v+w,0);if(sum<1e-8)return co;
 const map=new Map(co.weights.map(([n,w])=>[n,w*(1-Math.min(1,sum))]));for(const [n,w] of closed)if(w>0)map.set(n,(map.get(n)??0)+w);
 const weights=normalize([...map].filter(([,w])=>w>1e-8)),points=meta.states.rest.points.map((_,i)=>[0,1].map(j=>weights.reduce((s,[n,w])=>s+meta.states[n].points[i][j]*w,0))),gap=lipGap(points),sigma=6+10*smooth(gap/25),dist=(power,spread)=>normalize(weights.map(([n,w])=>[n,w**power*Math.exp(-((lipGap(meta.states[n].points)-gap)**2)/(2*spread**2))]));
 return {...co,points,gap,weights,sources:dist(1,sigma),oral:dist(1.7,Math.max(5,sigma*.72))};
}
