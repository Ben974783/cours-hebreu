import {NoaAvatarV40} from './avatar-v40.js';
import {poseAt} from './avatar-v9.js';
export {normalizeTrack} from './avatar-v40.js';
import {coarticulateAcoustic54} from './acoustic-articulation-v54.js';
import {FastRenderer56} from './fast-render-v56.js';
import {coarticulateTimed62} from './timed-articulation-v62.js';
/** V57: switch early after one severely missed frame or repeated slow frames; never downgrade verified phoneme timing. */
export function preferDirect57({policy,source,quality,slow,delta,cost,available}){return !!available&&source==='acoustic-estimate'&&policy!=='off'&&(policy==='force'||quality==='compact'||slow>=2||delta>.18||cost>70);}
/** Keep pose time local to the audio buffer, facial gesture clock continuous across the entire turn. */
export class NoaAvatarLiveV45 extends NoaAvatarV40{
 constructor(output,opts={}){super(output,{...opts,auto:false});this.liveEnabled=true;this.timedClosure=opts.timedClosure==='tight'?'tight':'classic';this.compactPolicy=opts.compactPolicy??'auto';this.resetLiveQuality();this.fastReady=this.ready.then(()=>FastRenderer56.create(this)).then(x=>{if(!this.destroyed)this.fast=x;return !!this.fast;}).catch(()=>false);}
 resetLiveQuality(){this.fast?.reset();this.liveQuality='full';this.liveSlow=0;this.liveLastTime=null;this.liveLastCost=0;}
 renderLiveAt(track,local,elapsed,energy=0,source='acoustic-estimate'){
  if(this.destroyed||!this.base)return;let phase=((elapsed-2.7)%4.1+4.1)%4.1;const blink=elapsed>=2.7&&phase<.22?Math.pow(Math.sin(Math.PI*phase/.22),.8):0;
  const start=performance.now(),dt=this.liveLastTime==null?0:elapsed-this.liveLastTime;this.liveLastTime=elapsed;if(source==='acoustic-estimate'&&this.fast&&this.compactPolicy!=='off'){if(preferDirect57({policy:this.compactPolicy,source,quality:this.liveQuality,slow:this.liveSlow,delta:dt,cost:this.liveLastCost,available:!!this.fast})){try{this.fast.draw(track,local,elapsed,blink);this.liveQuality='compact';return;}catch{this.fast=null;this.liveQuality='full';}}else if(dt>.085||this.liveLastCost>34)this.liveSlow++;else this.liveSlow=Math.max(0,this.liveSlow-1);}
  const [a,b,u]=poseAt(track,local);this.offlineTrack=track;this.offlineTime=local;this.liveCoarticulation=source==='acoustic-estimate'?coarticulateAcoustic54:((source==='provider'||source==='forced-alignment')&&this.timedClosure==='tight'?coarticulateTimed62:null);
  try{this.render(a,b,u,blink);const old=this.energy;this.energy=null;try{this.applyMotion(performance.now(),elapsed);}finally{this.energy=old;}}finally{this.offlineTrack=null;this.offlineTime=null;this.liveCoarticulation=null;this.liveLastCost=performance.now()-start;}
 }
}
