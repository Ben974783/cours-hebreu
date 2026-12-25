import {clamp,smooth} from './model-v14.js';
import {readEnergy} from '../v7/avatar-v7.js';
const mix=(a,b,u)=>a+(b-a)*u;
const envAvg=(env,t)=>env?(.15*readEnergy(env,t-.12)+.35*readEnergy(env,t-.04)+.35*readEnergy(env,t+.04)+.15*readEnergy(env,t+.12)):0;
/** V16: subtle audio-driven prosodic motion, no scripted beat at a fixed sentence time. */
export function gesture16(t,{gap=0,energy=null,speaking=false,blink=0,intensity=1,reduced=false}={}){
 t=Math.max(0,Number.isFinite(t)?t:0);const q=reduced?0:clamp(intensity,0,1.35),talk=speaking?1:0,e=talk*envAvg(energy,t),prior=talk*envAvg(energy,t-.22),accent=clamp((e-prior)*2.1,0,1),op=clamp((gap-.9)/69.8);
 const gentle=(Math.sin(t*.89+.7)+.33*Math.sin(t*.31+1.4));const nod=Math.sin(t*.71+.5);const glance=(Math.sin(t*.47)+.4*Math.sin(t*.83+1.1))*(1-clamp(blink));
 const motion={headX:.0042*gentle,headY:.0024*nod+.0032*accent,roll:.012*Math.sin(t*.59+.46)+.003*accent,yaw:.0038*Math.sin(t*.69+.3),jaw:.0036*op,cheek:.0013*op+.0011*e,brow:.0015*(.5+.5*Math.sin(t*.92))+.0036*accent,gazeX:.0017*glance,gazeY:.0006*Math.sin(t*.63+.3),breathe:.0023*Math.sin(t*2*Math.PI/5.1)};
 return Object.fromEntries(Object.entries(motion).map(([k,v])=>[k,v*q]));
}
/** deterministically move blinks toward a quiet part of a clip, never faster than 2.5 seconds. */
export function blinkSchedule(energy,duration){
 if(!Number.isFinite(duration)||duration<=0)return [];const out=[];let previous=-3;
 for(let t=2.7;t<duration-.24;t+=3.8){let best=t,score=Infinity;for(let dt=-.48;dt<=.48;dt+=.06){const c=t+dt;if(c<previous+2.5||c<.3||c>duration-.23)continue;const s=envAvg(energy,c)+.17*Math.abs(dt);if(s<score){score=s;best=c;}}if(best>=previous+2.5){out.push(best);previous=best;}}
 return out;
}
export function blinkAt(t,times){let blink=0;for(const start of times){let x=(t-start)/.22;if(x>=0&&x<=1)blink=Math.max(blink,Math.pow(Math.sin(Math.PI*x),.8));}return blink;}
export function smoothGesture(previous,next,dt){return Object.fromEntries(Object.entries(next).map(([k,v])=>[k,mix(previous?.[k]??v,v,1-Math.exp(-clamp(dt,0,.2)/(k==='jaw'?.025:k.startsWith('gaze')?.07:.105)))]));}
