/** Noa V6 — geometry-aligned photographic mouth animation. No external runtime dependencies. */
const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x));
const smooth=t=>t*t*(3-2*t);
const label={idle:'Disponible',listening:'À l’écoute',thinking:'Réflexion',speaking:'Parle',success:'Bravo',error:'Réessaie'};
const loadImage=(src)=>new Promise((resolve,reject)=>{let i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('Image indisponible'));i.src=src;});
function radialMask(ctx,x,y,rx,ry,inner=.63){
 ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);let g=ctx.createRadialGradient(0,0,inner,0,0,1);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
}
export function normalizeTrack(track,states){
 if(!Array.isArray(track)||!track.length)throw Error('Piste de poses vide');
 let last=-1;return track.map(k=>{if(typeof k.t!=='number'||!Number.isFinite(k.t)||k.t<0||k.t<=last||typeof k.pose!=='string'||(states&&!states.has(k.pose)))throw Error('Pose horodatée invalide');last=k.t;return {t:k.t,pose:k.pose};});
}
export function poseAt(track,t){if(!track.length||!Number.isFinite(t))return ['rest','rest',0];if(t<=track[0].t)return [track[0].pose,track[0].pose,0];if(t>=track.at(-1).t)return [track.at(-1).pose,track.at(-1).pose,0];let l=0,h=track.length-1;while(h-l>1){let m=(l+h)>>1;if(track[m].t<=t)l=m;else h=m;}const a=track[l],b=track[h];return [a.pose,b.pose,clamp((t-a.t)/(b.t-a.t))];}
/** IPA → representative photographic pose. The phone recognizer's timings are approximate. */
export function phonePose(phone=''){
 let p=String(phone).normalize('NFD').replace(/[\u0300-\u036fːˈˌʲʷ̪]/g,'').toLowerCase();
 if(/^[mbp]$/.test(p))return'M';
 if(/^[fvɸβ]$/.test(p))return'F';
 if(/^(ʃ|ʒ|tʃ|dʒ|ʂ|ʐ)$/.test(p))return'SH';
 if(/^(s|z|ts|dz|θ|ð)$/.test(p))return'S';
 if(/^[lɫt dnɲ]$/.test(p))return'L';
 if(/^[uoʊɔwøœyɥ]$/.test(p))return /^[uwʊyɥ]$/.test(p)?'U25':'O35';
 if(/^[ieɛɪjɨ]$/.test(p))return /^[iɪjɨ]$/.test(p)?'I70':'E35';
 if(/^[aɑæɐʌɒ]$/.test(p))return'A55';
 if(/^[əɜɚɝ]$/.test(p))return'A20';
 if(/^[kgɡxχhʁrɾɣqʔŋ]$/.test(p))return'A10';
 return'A12';
}
function triangle(ctx,img,s,d){
 const [[x0,y0],[x1,y1],[x2,y2]]=s,[[u0,v0],[u1,v1],[u2,v2]]=d;
 const dx1=x1-x0,dy1=y1-y0,dx2=x2-x0,dy2=y2-y0,D=dx1*dy2-dy1*dx2;
 const U1=u1-u0,V1=v1-v0,U2=u2-u0,V2=v2-v0;const Dt=U1*V2-V1*U2;
 if(Math.abs(D)<.035||D*Dt<=0||Math.abs(Dt)<.02)return false;
 const a=(U1*dy2-U2*dy1)/D,c=(dx1*U2-dx2*U1)/D,b=(V1*dy2-V2*dy1)/D,e=(dx1*V2-dx2*V1)/D;
 const tx=u0-a*x0-c*y0,ty=v0-b*x0-e*y0;
 // Slightly overlap triangle boundaries; opaque per-source layer avoids alpha seams.
 let cx=(u0+u1+u2)/3,cy=(v0+v1+v2)/3;
 const q=d.map(([u,v])=>{let dx=u-cx,dy=v-cy,n=Math.hypot(dx,dy)||1;return[u+.55*dx/n,v+.55*dy/n];});
 ctx.save();ctx.beginPath();ctx.moveTo(...q[0]);ctx.lineTo(...q[1]);ctx.lineTo(...q[2]);ctx.closePath();ctx.clip();ctx.setTransform(a,b,c,e,tx,ty);ctx.drawImage(img,0,0);ctx.restore();return true;
}
export class NoaAvatarV6 extends EventTarget{
 constructor(canvas,{assets=new URL('./assets/',import.meta.url),pixelWidth=650,reducedMotion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false,imageLoader=loadImage,canvasFactory=()=>document.createElement('canvas'),fetcher=(...args)=>globalThis.fetch(...args),auto=true}={}){
  super();this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});if(!this.ctx)throw Error('Canvas indisponible');Object.assign(this,{assets,pixelWidth,reducedMotion,imageLoader,canvasFactory,fetcher,auto});
  this.state='idle';this.current='rest';this.manual=['rest','rest',0];this.track=[];this.media=null;this.startTime=performance.now();this.nextBlink=this.startTime+2400;this.ready=this.load();
 }
 create(w,h){let c=this.canvasFactory();c.width=w;c.height=h;return c;}
 async load(){
  const url=p=>new URL(p,this.assets).href;const meta=await this.fetcher(url('atlas.json')).then(r=>{if(!r.ok)throw Error('Atlas absent');return r.json();});
  this.meta=meta;this.states=new Set(Object.keys(meta.states));const files=[...new Set(Object.values(meta.states).map(s=>s.sheet).concat([meta.blink.sheet]))];
  const images=Object.fromEntries(await Promise.all(files.map(async f=>[f,await this.imageLoader(url(f))])));
  if(this.destroyed)return;
  this.base=images['noa-neutral.webp'];this.canvas.width=Math.min(meta.width,this.pixelWidth);this.canvas.height=Math.round(meta.height*this.canvas.width/meta.width);this.s=this.canvas.width/meta.width;
  const [left,top,w,h]=meta.patch;this.patches={};
  for(let [name,s] of Object.entries(meta.states)){
   const patch=this.create(w,h),ctx=patch.getContext('2d'),[a,b,c,d,e,f]=s.matrix,[x,y,tw,th]=s.tile;
   ctx.setTransform(a,b,c,d,e-left,f-top);ctx.drawImage(images[s.sheet],x,y,tw,th,0,0,tw,th);ctx.resetTransform();this.patches[name]=patch;
  }
  this.warpA=this.create(w,h);this.warpB=this.create(w,h);this.mix=this.create(w,h);
  this.blinkCanvas=this.create(this.canvas.width,this.canvas.height);let bc=this.blinkCanvas.getContext('2d');
  for(const reg of meta.blink.regions){const layer=this.create(this.canvas.width,this.canvas.height),l=layer.getContext('2d');const [a,b,c,d,e,f]=reg.matrix,[x,y,tw,th]=reg.tile,s=this.s;l.setTransform(a*s,b*s,c*s,d*s,e*s,f*s);l.drawImage(images[meta.blink.sheet],x,y,tw,th,0,0,tw,th);l.resetTransform();l.globalCompositeOperation='destination-in';radialMask(l,...reg.mask.map(x=>x*s),.62);bc.drawImage(layer,0,0);}
  this.render('rest','rest',0,0);if(this.auto)this.frame=requestAnimationFrame(this.tick);return this;
 }
 warp(srcName,dstPoints,out){
  const c=out.getContext('2d'),img=this.patches[srcName],p=this.meta.states[srcName].points;c.resetTransform();c.clearRect(0,0,out.width,out.height);c.drawImage(img,0,0);
  for(const tri of this.meta.triangles)triangle(c,img,tri.map(i=>p[i]),tri.map(i=>dstPoints[i]));
 }
 render(a='rest',b=a,t=0,blink=0){
  if(!this.base)return;if(!this.states.has(a))a='rest';if(!this.states.has(b))b='rest';t=clamp(t);
  const c=this.ctx,[left,top,w,h]=this.meta.patch,s=this.s;c.globalAlpha=1;c.drawImage(this.base,0,0,this.canvas.width,this.canvas.height);
  if(a!=='rest'||b!=='rest'){
   const m=this.mix.getContext('2d');m.resetTransform();m.globalCompositeOperation='source-over';m.globalAlpha=1;m.clearRect(0,0,w,h);
   if(a===b||t<.005||t>.995)m.drawImage(this.patches[t>.995?b:a],0,0);
   else{
    // Geometry interpolates first; only then blend the registered source textures.
    const u=smooth(t),p=this.meta.states[a].points,q=this.meta.states[b].points;
    const dest=p.map(([x,y],i)=>[x+(q[i][0]-x)*u,y+(q[i][1]-y)*u]);
    this.warp(a,dest,this.warpA);this.warp(b,dest,this.warpB);m.drawImage(this.warpA,0,0);m.globalAlpha=u;m.drawImage(this.warpB,0,0);m.globalAlpha=1;
   }
   m.globalCompositeOperation='destination-in';radialMask(m,...this.meta.mask,.65);m.globalCompositeOperation='source-over';
   c.drawImage(this.mix,left*s,top*s,w*s,h*s);
  }
  if(blink>0){c.globalAlpha=clamp(blink);c.drawImage(this.blinkCanvas,0,0);c.globalAlpha=1;}
  this.lastRendered={from:a,to:b,weight:t,blink};this.renderRevision=(this.renderRevision??0)+1;
 }
 setState(state){if(!Object.hasOwn(label,state))throw RangeError('État inconnu');if(this.state===state)return;this.state=state;this.dispatchEvent(new CustomEvent('statechange',{detail:{state,label:label[state]}}));if(state==='success')this.setPose('smile90');else if(state!=='speaking')this.setPose('rest');}
 setPose(pose,duration=110){if(!this.states?.has(pose))throw RangeError('Pose inconnue');this.manual=[this.current,pose,0];this.manualStart=performance.now();this.manualDuration=Math.max(1,duration);this.current=pose;}
 blink(){this.blinkStart=performance.now();}
 attachMedia(media,track){const clean=normalizeTrack(track,this.states);this.detachMedia();this.timelineStart=null;this.media=media;this.track=clean;let u=()=>{this.setState(media.paused||media.ended?'idle':'speaking');};this.handlers=['play','playing','pause','ended','seeking','seeked','emptied'].map(n=>{media.addEventListener(n,u);return[n,u]});u();}
 detachMedia(){if(this.media)for(const[n,f]of this.handlers??[])this.media.removeEventListener(n,f);this.media=null;this.track=[];this.handlers=[];if(this.state==='speaking')this.setState('idle');}
 setTimeline(track){const clean=normalizeTrack(track,this.states);this.detachMedia();this.track=clean;this.timelineStart=performance.now();this.setState('speaking');}
 stopTimeline(){const active=this.timelineStart!=null;this.timelineStart=null;if(active&&!this.media){this.track=[];this.setState('idle');}}
 tick=(now)=>{
  if(this.destroyed)return;
  let a,b,t;
  if(this.media&&!this.media.paused&&!this.media.ended&&!this.media.seeking){[a,b,t]=poseAt(this.track,this.media.currentTime);}
  else if(this.timelineStart!==null&&this.timelineStart!==undefined){let ts=(now-this.timelineStart)/1000;if(ts>=this.track.at(-1)?.t){this.stopTimeline();[a,b,t]=['rest','rest',0];}else[a,b,t]=poseAt(this.track,ts);}
  else{[a,b]=this.manual;t=this.manualStart?clamp((now-this.manualStart)/this.manualDuration):1;}
  let blink=0;if(!this.reducedMotion&&now>=this.nextBlink&&!this.blinkStart){this.blinkStart=now;this.nextBlink=now+3400+Math.random()*1800;}if(this.blinkStart){let dt=(now-this.blinkStart)/(this.reducedMotion?320:220);if(dt>=1)this.blinkStart=0;else blink=this.reducedMotion?1:Math.sin(Math.PI*dt)**.7;}
  if(this.reducedMotion)t=t<.5?0:1;
  let sig=[a,b,Math.round(t*30),Math.round(blink*30)].join(':');if(sig!==this.signature){this.signature=sig;this.render(a,b,t,blink);}
  this.frame=requestAnimationFrame(this.tick);
 }
 destroy(){this.destroyed=true;cancelAnimationFrame(this.frame);this.detachMedia();this.patches={};}
}
