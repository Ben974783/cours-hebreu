/** Phase-locked refresh: 25 Hz on a 60 Hz display alternates 2/3 vs always 3 rAF intervals.
 * No burst catch-up, no extra redraw when hidden, no time drift after a stall. */
export class FramePhase60{
 constructor(fps){this.period=1000/fps;this.reset();}
 reset(){this.next=null;this.last=null;}
 due(now){if(!Number.isFinite(now))return false;if(this.next===null||now<this.last||now-this.next>4*this.period)this.next=now;if(now+1<this.next)return false;const n=Math.max(1,Math.floor((now-this.next)/this.period)+1);this.next+=n*this.period;this.last=now;return true;}
}
