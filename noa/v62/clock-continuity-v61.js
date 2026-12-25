/** Preserve the most recent measured output-vs-context offset during short timestamp dropouts.
 * This is calibration from the browser, not a physical A/V latency measurement. */
export class ClockContinuity61{
 constructor(){this.reset();}
 reset(){this.offset=null;this.last=null;this.calibrated=false;}
 correct(clock,contextTime,now){
  this.calibrated=false;
  if(!clock||!Number.isFinite(clock.time)||!Number.isFinite(contextTime))return clock;
  if(clock.source==='output-timestamp'){const gap=contextTime-clock.time;if(gap>=0&&gap<=.5){this.offset=gap;this.last=now;}return clock;}
  if(clock.source==='context-clock'&&this.offset!==null&&Number.isFinite(now)&&now>=this.last){
   // Fade old calibration over 4 s instead of jumping 50–150 ms on a single missing timestamp.
   const age=now-this.last,weight=age<=2000?1:Math.max(0,1-(age-2000)/4000);
   if(weight>0){this.calibrated=true;return {...clock,time:Math.max(0,Math.min(contextTime,clock.time-this.offset*weight)),calibrated:true};}
  }
  return clock;
 }
}
