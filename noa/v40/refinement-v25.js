import {coarticulate14,clamp,smooth,normalize,lipGap} from './model-v14.js';
import {texture15} from './texture-v15.js';
import {poseAt} from '../v7/avatar-v9.js';
/** V19 — locally adaptive articulation. Long transitions retain V14 smoothness; brief targets are less diluted. */
export function coarticulate19(meta,track,t){
 const [a,b,u]=poseAt(track,t);let span=.2;
 if(track?.length>1){let l=0,h=track.length-1;while(h-l>1){const m=(l+h)>>1;if(track[m].t<=t)l=m;else h=m;}span=track[h].t-track[l].t;
 // Continuous duration blending on either side of a keyframe.
 const p=l>0?track[l].t-track[l-1].t:span,n=h+1<track.length?track[h+1].t-track[h].t:span;
 span=(span*(.5+.5*Math.sin(Math.PI*u)**2)+.5*(1-Math.sin(Math.PI*u)**2)*(p*(1-u)+n*u));
 }
 const short=smooth((.105-span)/.075),critical=(['M','F2','U25','O35','SH','S'].includes(a)?1-smooth(u):0)+(['M','F2','U25','O35','SH','S'].includes(b)?smooth(u):0);
 const radius=.105-.033*short*critical;
 return coarticulate14(meta,track,t,{radius,baseShare:.06+.14*short*critical,lockStrength:.96,lockStart:.53});
}
/** V20 — suppress incompatible closed-mouth texture inside open oral cavity and smoothly prune negligible layers. */
export function texture20(meta,co){
 const c=texture15(meta,co),g=c.gap;
 const oral=normalize(c.oral.map(([n,w])=>[n,w*(1-.9*smooth((g-4)/8)*(1-smooth((lipGap(meta.states[n].points)-1)/7)))]));
 const prune=arr=>normalize(arr.map(([n,w])=>[n,w*smooth((w-.012)/.035)]).filter(([,w])=>w>0));
 return {...c,sources:prune(c.sources),oral:prune(oral)};
}
/** V22 — bounded render anticipation, never applies on pause/seek or offline frames. */
export function sampleTime(state,media,ema,previous,limit){
 if(!state.speaking)return null;
 const t=state.time,rate=media?.playbackRate??1;
 if(!media||!Number.isFinite(rate)||rate<=0||previous==null||t<previous||t-previous>.22)return t;
 return Math.min(Number.isFinite(limit)?limit:Infinity,t+clamp(ema*.0006*rate,0,.055));
}
/** V25 — robust resource governor; no frame skipping during offline rendering. */
export function idleFPS(maxFPS,speaking){return speaking?maxFPS:Math.min(15,maxFPS);}
