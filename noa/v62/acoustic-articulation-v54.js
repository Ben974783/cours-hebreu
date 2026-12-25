import {coarticulate14,lipGap,normalize,smooth,smoother} from './model-v14.js';
import {poseAt} from './avatar-v9.js';
/** A short confidence window controls rest proximity, only for acoustically estimated shapes. */
export function coarticulateAcoustic54(meta,track,t,{strength=.40,window=.03}={}){
 const co=coarticulate14(meta,track,t,{radius:.14,baseShare:.04,lockStrength:.94,lockStart:.60});
 if(!track?.length)return co;
 const rest=time=>{const [a,b,u]=poseAt(track,time),q=smooth(u);return (a==='rest'?1-q:0)+(b==='rest'?q:0);};
 const r=(rest(t-window)*.12+rest(t-window/2)*.22+rest(t)*.32+rest(t+window/2)*.22+rest(t+window)*.12);
 const lock=strength*smoother(r),map=new Map(co.weights.map(([n,w])=>[n,w*(1-lock)]));map.set('rest',(map.get('rest')??0)+lock);
 const weights=normalize([...map].filter(([,w])=>w>1e-8)),points=meta.states.rest.points.map((_,i)=>[0,1].map(j=>weights.reduce((s,[n,w])=>s+meta.states[n].points[i][j]*w,0))),gap=lipGap(points),sigma=6+10*smooth(gap/25);
 const dist=(power,spread)=>normalize(weights.map(([n,w])=>[n,w**power*Math.exp(-((lipGap(meta.states[n].points)-gap)**2)/(2*spread**2))]));
 return {...co,points,gap,weights,sources:dist(1,sigma),oral:dist(1.7,Math.max(5,sigma*.72))};
}
