import {FastRenderer52} from './fast-render-v52.js';
import {coarticulateAcoustic54} from './acoustic-articulation-v54.js';
import {CompactSelector55} from './compact-selection-v55.js';
/** One compositing pass directly into output: no full-size intermediate copy. Same portrait and V52 tiles. */
export class FastRenderer56 extends FastRenderer52{
 constructor(avatar,meta,image){super(avatar,meta,image);this.selector=new CompactSelector55(meta,avatar.meta);this.previous=null;}
 static async create(avatar){const url=f=>new URL(f,avatar.assets).href;const [m,img]=await Promise.all([avatar.fetcher(url('atlas-fast-v52.json')).then(r=>{if(!r.ok)throw Error('Atlas absent');return r.json();}),avatar.imageLoader(url('atlas-fast-v52.webp'))]);return new FastRenderer56(avatar,m,img);}
 draw(track,local,elapsed,blink){
  const a=this.avatar,co=coarticulateAcoustic54(a.meta,track,local),sel=this.selector.select(co,this.previous);this.previous=sel.pair;
  const [x,y,w,h]=this.meta.crop,W=a.output.width,H=a.output.height,rx=W/this.meta.canvas[0],ry=H/this.meta.canvas[1],out=a.outCtx,q=a.reducedMotion?0:Math.min(1,a.intensity??1);
  out.save();try{out.resetTransform();out.globalAlpha=1;out.globalCompositeOperation='source-over';out.translate(W/2,H/2);out.rotate(.0025*q*Math.sin(elapsed*.67));out.scale(1.007,1.007);out.translate(-W/2+.0015*q*W*Math.sin(elapsed*.5),-H/2);out.drawImage(a.base,0,0,W,H);
   const tile=(key,alpha)=>{const p=this.meta.tiles[key];if(!p)throw Error('Pose compacte absente');out.globalAlpha=alpha;out.drawImage(this.image,p[0],p[1],w,h,x*rx,y*ry,w*rx,h*ry);};
   tile(sel.key,1);if(sel.key2&&sel.mix>0)tile(sel.key2,sel.mix);if(blink>0){out.globalAlpha=blink;out.drawImage(a.blinkCanvas,0,0,W,H);}
  }finally{out.restore();}
  a.smoothedGap=co.gap;a.renderRevision=(a.renderRevision??0)+1;a.lastRendered={from:sel.key,to:sel.key2,weight:sel.mix,blink};return true;
 }
 reset(){this.previous=null;}
}
