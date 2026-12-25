/** V53: one visual owner, explicit synchronous visibility at interruption, no expensive canvas draw in audio scheduling. */
import {LiveNoaBridge} from './live-sync-v45.js';
export class ProductionNoa53{
 constructor({avatar,pauseLegacy,resumeLegacy,createBridge=o=>new LiveNoaBridge(o),isVisible=()=>true,onStatus=()=>{}}){Object.assign(this,{avatar,pauseLegacy,resumeLegacy,createBridge,isVisible,onStatus});this.bridge=null;this.context=null;this.turn=null;this.mode='legacy';this.visible=true;this.destroyed=false;this.legacyRunning=null;this.generation=0;}
 get live(){return this.mode==='live';}
 canShow(){return !this.destroyed&&this.visible&&!!this.isVisible();}
 setLegacy(run){if(this.legacyRunning===run)return;this.legacyRunning=run;(run?this.resumeLegacy:this.pauseLegacy)();}
 schedule(ctx,buffer,at,{alignment=null}={}){
  if(this.destroyed||!ctx||!buffer||!Number.isFinite(at)||typeof this.avatar?.renderLiveAt!=='function')return false;
  try{
   if(!this.bridge||this.context!==ctx){this.finish({resume:false});this.context=ctx;const generation=++this.generation;this.bridge=this.createBridge({context:ctx,avatar:this.avatar,maxFPS:25,onStatus:s=>{if(generation!==this.generation)return;this.onStatus(s);if(s==='idle'&&this.bridge?.chunks.length&&ctx.currentTime>=this.bridge.chunks.at(-1).end)this.finish();}});this.avatar.resetLiveQuality?.();this.turn=this.bridge.begin({paint:false});}
   else if(!this.bridge.active)this.turn=this.bridge.begin({paint:false});
   if(!this.bridge.push({turn:this.turn,startTime:at,pcm:buffer.getChannelData(0),sampleRate:buffer.sampleRate,alignment})){this.finish();return false;}
   this.setLegacy(false);this.mode='live';this.applyVisibility();return true;
  }catch{this.finish();this.onStatus('legacy-fallback');return false;}
 }
 visibility(show){this.visible=!!show;if(!this.destroyed)this.applyVisibility();}
 applyVisibility(){
  const show=this.canShow();if(!this.live){this.setLegacy(show);return;}
  if(!show){this.bridge.setVisible(false);this.bridge.pauseRendering();return;}
  const end=this.bridge.chunks.at(-1)?.end;if(!Number.isFinite(end)||this.context.currentTime>=end+.10){this.finish();return;}
  this.bridge.setVisible(true);this.bridge.start();
 }
 finish({resume=true,visible}={}){
  if(typeof visible==='boolean')this.visible=visible;
  this.mode='legacy';this.generation++;const previous=this.bridge;this.bridge=null;this.context=null;this.turn=null;previous?.stop({paint:false});if(previous){this.avatar.lastFrameKey=null;this.avatar.signature=null;}
  if(resume&&!this.destroyed)this.setLegacy(this.canShow());
 }
 destroy(){this.destroyed=true;this.finish({resume:false});this.setLegacy(false);}
 diagnostics(){return {mode:this.live?'live':'legacy',live:this.bridge?.diagnostics()??null};}
}
