import {poseAt} from '../v7/avatar-v9.js';
export const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
export const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export const smoother=x=>{x=clamp(x);return x*x*x*(x*(x*6-15)+10);};
export const lipGap=p=>Math.max(0,p[55][1]-p[45][1]);
export const normalize=weights=>{const sum=weights.reduce((s,[,w])=>s+w,0);return sum>0?weights.map(([n,w])=>[n,w/sum]):[['rest',1]];};
const kernel=[[-1,.025],[-.75,.07],[-.5,.12],[-.25,.17],[0,.23],[.25,.17],[.5,.12],[.75,.07],[1,.025]];
/** V14 geometric model: a continuous soft closure constraint. Tunable, deterministic, no generated images. */
export function coarticulate14(meta,track,t,{radius=.105,lockStrength=.93,lockStart=.55,baseShare=.06}={}){
 if(!Number.isFinite(t)||!track?.length)return {points:meta.states.rest.points,gap:lipGap(meta.states.rest.points),sources:[['rest',1]],oral:[['rest',1]],weights:[['rest',1]],base:['rest','rest',0]};
 const weights=new Map(),add=(n,w)=>{if(w>0&&meta.states[n])weights.set(n,(weights.get(n)||0)+w);};
 for(const [d,w] of kernel){const [a,b,u]=poseAt(track,t+d*radius),q=smooth(u);add(a,w*(1-q)*(1-baseShare));add(b,w*q*(1-baseShare));}
 const base=poseAt(track,t),[a,b,u]=base,q=smooth(u);add(a,baseShare*(1-q));add(b,baseShare*q);
 // Each closed state contributes its own smoothly activated constraint. No winner switch.
 const close=['M','rest'].map(n=>[n,lockStrength*smoother(((a===n?1-q:0)+(b===n?q:0)-lockStart)/(1-lockStart))]);
 const lock=close.reduce((s,[,w])=>s+w,0);for(const [n,w] of weights)weights.set(n,w*(1-Math.min(1,lock)));for(const [n,w] of close)add(n,w);
 const data=normalize([...weights]);const points=meta.states.rest.points.map((_,i)=>[0,1].map(j=>data.reduce((s,[n,w])=>s+meta.states[n].points[i][j]*w,0)));const g=lipGap(points),sigma=6+10*smooth(g/25);
 const dist=(power,spread)=>normalize(data.map(([n,w])=>[n,Math.pow(w,power)*Math.exp(-((lipGap(meta.states[n].points)-g)**2)/(2*spread*spread))]));
 return {points,gap:g,weights:data,sources:dist(1,sigma),oral:dist(1.7,Math.max(5,sigma*.72)),base};
}
