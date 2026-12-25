/** V17: render from the actual media clock, not the current pair of base pose names. */
export function mediaState(media,track,timelineStart,now){
 if(media){const valid=Number.isFinite(media.currentTime)&&media.currentTime>=0,ready=media.readyState==null||media.readyState>=2;const speaking=valid&&ready&&!media.paused&&!media.ended&&!media.seeking&&!!track?.length;return {speaking,time:speaking?media.currentTime:null,paused:!!media.paused,seeking:!!media.seeking,waiting:!ready};}
 if(timelineStart!=null&&track?.length){const t=(now-timelineStart)/1000;return {speaking:t>=0&&t<track.at(-1).t,time:t>=0&&t<track.at(-1).t?t:null,ended:t>=track.at(-1).t};}
 return {speaking:false,time:null};
}
export function frameKey({mode,time,blink,manual,revision}){return [mode,time==null?'idle':Math.round(time*1000),Math.round(blink*100),manual??'',revision??0].join(':');}
/** Hysteresis: a slow renderer skips frames, never shifts the audio clock. */
export class FrameBudget{
 constructor(){this.ema=0;this.samples=0;this.factor=1;this.slow=0;this.fast=0;}
 reset(){this.ema=0;this.samples=0;this.factor=1;this.slow=0;this.fast=0;}
 effective(maxFPS){return Math.min(maxFPS,Math.max(12,Math.floor(maxFPS*this.factor)));}
 observe(ms,maxFPS){if(!Number.isFinite(ms)||ms<0)return;this.ema=this.samples?this.ema*.85+ms*.15:ms;this.samples++;if(this.samples<6)return;
  if(this.ema>1000/this.effective(maxFPS)*.85){this.slow++;this.fast=0;}else if(this.ema<1000/this.effective(maxFPS)*.45){this.fast++;this.slow=0;}else{this.slow=0;this.fast=0;}
  if(this.slow>=5){this.factor=Math.max(.4,this.factor*.82);this.slow=0;}if(this.fast>=45){this.factor=Math.min(1,this.factor*1.16);this.fast=0;}
 }
}
