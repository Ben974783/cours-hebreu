import {coarticulateAcoustic47} from './acoustic-articulation-v47.js';
/** Geometry-derived 2D cache: only approximate acoustic poses, no claim of phoneme accuracy. */
export function atlasSelection(meta,weights){
 const names=meta.names,summed=new Map();for(const [n,w] of weights)if(names.includes(n)&&Number.isFinite(w)&&w>0)summed.set(n,(summed.get(n)??0)+w);const clean=[...summed].sort((a,b)=>b[1]-a[1]);
 if(!clean.length)return {key:'rest|rest|0',key2:null,mix:0};if(clean.length===1)return {key:`${clean[0][0]}|${clean[0][0]}|0`,key2:null,mix:0};
 let [[a,wa],[b,wb]]=clean;if(names.indexOf(a)>names.indexOf(b)){[a,b]=[b,a];[wa,wb]=[wb,wa];}const u=wb/(wa+wb),steps=meta.weights,k=steps.findIndex(x=>x>=u),hi=Math.max(1,k),lo=hi-1,alpha=(u-steps[lo])/(steps[hi]-steps[lo]);const key=x=>x===0?`${a}|${a}|0`:x===1?`${b}|${b}|0`:`${a}|${b}|${x}`;return {key:key(steps[lo]),key2:key(steps[hi]),mix:Math.max(0,Math.min(1,alpha))};
}
export class FastRenderer52{
 constructor(avatar,meta,image){if(meta.schema!=='noa-fast-atlas-v1'||!Array.isArray(meta.names)||meta.names.length!==7||!Array.isArray(meta.crop)||meta.crop.length!==4||!Array.isArray(meta.canvas)||!Array.isArray(meta.sheet)||meta.sheet[0]!==image.naturalWidth||meta.sheet[1]!==image.naturalHeight)throw Error('Atlas compact invalide');Object.assign(this,{avatar,meta,image});}
 static async create(avatar){const url=f=>new URL(f,avatar.assets).href;const [m,img]=await Promise.all([avatar.fetcher(url('atlas-fast-v52.json')).then(r=>{if(!r.ok)throw Error('Atlas absent');return r.json();}),avatar.imageLoader(url('atlas-fast-v52.webp'))]);return new FastRenderer52(avatar,m,img);}
 draw(track,local,elapsed,blink){const a=this.avatar,ctx=a.ctx,co=coarticulateAcoustic47(a.meta,track,local),sel=atlasSelection(this.meta,co.weights),[x,y,w,h]=this.meta.crop,rx=a.canvas.width/this.meta.canvas[0],ry=a.canvas.height/this.meta.canvas[1];
  ctx.resetTransform();ctx.globalAlpha=1;ctx.drawImage(a.base,0,0,a.canvas.width,a.canvas.height);const tile=(key,alpha)=>{const p=this.meta.tiles[key];if(!p)throw Error('Pose compacte absente');ctx.globalAlpha=alpha;ctx.drawImage(this.image,p[0],p[1],w,h,x*rx,y*ry,w*rx,h*ry);};tile(sel.key,1);if(sel.key2&&sel.mix>0)tile(sel.key2,sel.mix);ctx.globalAlpha=1;if(blink>0){ctx.globalAlpha=blink;ctx.drawImage(a.blinkCanvas,0,0);ctx.globalAlpha=1;}
  // No mesh or WebGL readback in compact mode. Restrained whole-image sway, not equivalent to articulated head motion.
  const out=a.outCtx,W=a.output.width,H=a.output.height,q=a.reducedMotion?0:Math.min(1,a.intensity??1);out.save();out.resetTransform();out.translate(W/2,H/2);out.rotate(.0025*q*Math.sin(elapsed*.67));out.scale(1.007,1.007);out.translate(-W/2+.0015*q*W*Math.sin(elapsed*.5),-H/2);out.drawImage(a.canvas,0,0,W,H);out.restore();a.smoothedGap=co.gap;a.renderRevision=(a.renderRevision??0)+1;a.lastRendered={from:sel.key,to:sel.key2,weight:sel.mix,blink};return true;
 }
}
