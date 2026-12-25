/** Noa V7 — V6 photographic articulation + continuous, anchored facial/body motion.
 * All content and computation stay local. The motion is 2.5D, not a 3D rig.
 */
import {NoaAvatarV6,normalizeTrack,poseAt,phonePose} from './avatar-v6.js';
export {normalizeTrack,poseAt,phonePose};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const lerp=(a,b,t)=>a+(b-a)*t;
const avg=(p,q)=>p.map((x,i)=>(x+q[i])/2);
const gauss=(t,center,r)=>Math.exp(-(((t-center)/r)**2));
const zeros=()=>({headX:0,headY:0,roll:0,yaw:0,jaw:0,cheek:0,brow:0,gazeX:0,gazeY:0,breathe:0});
export function readEnergy(envelope,t){
 if(!envelope?.values?.length||!Number.isFinite(t))return 0;
 const index=clamp(t*envelope.sampleHz,0,envelope.values.length-1),i=Math.floor(index);
 return lerp(envelope.values[i],envelope.values[Math.min(i+1,envelope.values.length-1)],index-i);
}
export function mouthOpenness(meta,a,b,t){
 const gap=n=>{const p=meta.states[n]?.points??meta.states.rest.points;return clamp((p[55][1]-p[45][1]-0.9)/69.8);};
 return lerp(gap(a),gap(b),smooth(t));
}
export function gestureAt(t,{openness=0,energy=0,speaking=false,blink=0,intensity=1,reduced=false,smile=0}={}){
 if(reduced||intensity===0)return zeros();
 t=Math.max(0,Number.isFinite(t)?t:0);openness=clamp(openness);energy=clamp(energy);smile=clamp(smile);
 const q=clamp(intensity,0,1.35),talk=speaking?1:0;
 // Gentle, continuous facial motion, without random frame-to-frame changes.
 const beat=(gauss(t%12,1.2,.36)+gauss(t%12,4.35,.46)+gauss(t%12,8.35,.45))*.48*energy*talk;
 const glance=(gauss(t%14,3.8,.60)-gauss(t%14,7.3,.75))*(1-clamp(blink));
 const slow=Math.sin(2*Math.PI*t/7.9),nod=Math.sin(2*Math.PI*t/3.95+.6);
 const breath=Math.sin(2*Math.PI*t/4.7);
 const p={
  headX: .0065*slow+.0022*Math.sin(t*1.49+.2)*talk,
  headY: .0034*nod+.0045*beat,
  roll: .020*Math.sin(t*.72+.46)+.0065*beat,
  yaw: .0065*Math.sin(t*.76+.3),
  jaw: .0072*openness,
  cheek: .0024*openness+.0015*energy*talk+.0022*smile,
  brow: .0028*(.5+.5*Math.sin(t*1.08))+.0052*beat,
  gazeX: .0023*glance+.00065*Math.sin(t*1.11),
  gazeY: .0008*Math.sin(t*.87+.3)-.0006*glance,
  breathe:.0028*breath
 };
 return Object.fromEntries(Object.entries(p).map(([k,v])=>[k,v*q]));
}
const VS=`
attribute vec2 a_position; varying vec2 uv;
void main(){gl_Position=vec4(a_position,0.,1.);uv=vec2((a_position.x+1.)*.5,(1.-a_position.y)*.5);}
`;
const FS=`
precision highp float; varying vec2 uv; uniform sampler2D u_photo;
uniform vec4 u_head; uniform vec4 u_face; uniform vec4 u_other;
uniform vec2 u_chin,u_eyeL,u_eyeR,u_browL,u_browR,u_cheekL,u_cheekR,u_mouth;
float region(vec2 p,vec2 c,vec2 r){vec2 z=(p-c)/r;float w=max(0.,1.-dot(z,z));return w*w;}
void main(){
 vec2 p=uv; vec2 pivot=vec2(.52,.46); float head=region(p,vec2(.51,.27),vec2(.44,.49));
 // Softly anchored head/neck sway, slight rotation and apparent yaw.
 vec2 d=p-pivot; 
 p-=head*vec2(u_head.x-u_head.z*d.y*1.333+u_head.w*(.75+2.6*d.x),u_head.y+u_head.z*d.x*.75);
 // Breathing remains local to bust and shoulders.
 float torso=region(p,vec2(.53,.69),vec2(.57,.40));p.y-=u_other.w*torso;
 // Lower jaw only: the lip patch is already articulated by the V6 morph.
 float jaw=region(p,u_chin,vec2(.16,.095))*smoothstep(u_mouth.y+.021,u_mouth.y+.048,p.y);
 p.y-=u_face.x*jaw;
 // Cheek motion transitions continuously into rest; no independent mouth shifts.
 float lc=region(p,u_cheekL+vec2(-.005,.023),vec2(.079,.071));
 float rc=region(p,u_cheekR+vec2(.005,.023),vec2(.079,.071));
 p+=vec2(u_face.y*(lc-rc)*.36,u_face.y*(lc+rc)*.55);
 // Small brow raise, concentrated above the frames of the glasses.
 float lb=region(p,u_browL,vec2(.070,.030)),rb=region(p,u_browR,vec2(.070,.030));
 p.y+=u_face.z*(lb+rb);
 // Small, coordinated eye gaze changes. Avoid warping eyeglass rims.
 float le=region(p,u_eyeL,vec2(.027,.018)),re=region(p,u_eyeR,vec2(.027,.018));
 p-=vec2(u_other.x,u_other.y)*(le+re);
 gl_FragColor=texture2D(u_photo,clamp(p,vec2(.001),vec2(.999)));
}
`;
function compile(gl,type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const e=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(e);}return s;}
export class MotionPass {
 constructor(canvas,anchors){
  this.canvas=canvas;this.anchors=anchors;this.available=false;this.gl=null;
  try{
   const gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});
   if(!gl)throw Error('WebGL indisponible');
   this.gl=gl;
   const vs=compile(gl,gl.VERTEX_SHADER,VS),fs=compile(gl,gl.FRAGMENT_SHADER,FS),p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);gl.deleteShader(vs);gl.deleteShader(fs);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
   gl.useProgram(p);this.program=p;this.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
   const v=gl.getAttribLocation(p,'a_position');gl.enableVertexAttribArray(v);gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0);
   this.tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.uniform1i(gl.getUniformLocation(p,'u_photo'),0);
   this.uniform={};for(const k of ['u_head','u_face','u_other','u_chin','u_eyeL','u_eyeR','u_browL','u_browR','u_cheekL','u_cheekR','u_mouth'])this.uniform[k]=gl.getUniformLocation(p,k);
   const a=anchors,positions={u_chin:a[152],u_eyeL:a[468],u_eyeR:a[473],u_browL:avg(a[105],a[107]),u_browR:avg(a[334],a[336]),u_cheekL:a[50],u_cheekR:a[280],u_mouth:avg(a[13],a[14])};
   for(const [k,v] of Object.entries(positions))gl.uniform2fv(this.uniform[k],v);
   this.available=true;
   canvas.addEventListener?.('webglcontextlost',e=>{e.preventDefault();this.available=false;},{once:true});
  }catch(e){this.reason=String(e?.message??e);}
 }
 render(source,p,revision){
  if(!this.available||this.gl.isContextLost())return false;
  const g=this.gl;const resized=this.canvas.width!==source.width||this.canvas.height!==source.height;if(resized){this.canvas.width=source.width;this.canvas.height=source.height;}
  g.viewport(0,0,source.width,source.height);g.useProgram(this.program);g.bindTexture(g.TEXTURE_2D,this.tex);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);
  if(!this.textureInitialized||resized){g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,source);this.textureInitialized=true;this.previousRevision=revision;}
  else if(revision==null||revision!==this.previousRevision){g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,source);this.previousRevision=revision;}
  g.uniform4f(this.uniform.u_head,p.headX,p.headY,p.roll,p.yaw);g.uniform4f(this.uniform.u_face,p.jaw,p.cheek,p.brow,0);g.uniform4f(this.uniform.u_other,p.gazeX,p.gazeY,0,p.breathe);g.drawArrays(g.TRIANGLE_STRIP,0,4);return true;
 }
 destroy(){const g=this.gl;if(g){g.deleteTexture(this.tex);g.deleteBuffer(this.buffer);g.deleteProgram(this.program);g.getExtension('WEBGL_lose_context')?.loseContext();}this.available=false;}
}
export class NoaAvatarV7 extends NoaAvatarV6 {
 constructor(output,options={}){
  const factory=options.canvasFactory??(()=>document.createElement('canvas'));
  super(factory(),{...options,canvasFactory:factory,auto:false});
  this.output=output;this.outCtx=output.getContext('2d',{alpha:false});this.intensity=options.intensity??1;this.energy=null;this.motionEnabled=options.motionEnabled??true;this.lastMotion=null;this.v7start=performance.now();
  const baseReady=this.ready,baseTick=this.tick;
  this.maxFPS=clamp(Number(options.maxFPS??30),15,60);
  this.tick=now=>{if(this.destroyed)return;if(this.liveFrameTime!=null&&now-this.liveFrameTime<1000/this.maxFPS-1){this.frame=requestAnimationFrame(this.tick);return;}this.liveFrameTime=now;baseTick(now);this.applyMotion(now);};
  this.ready=Promise.all([baseReady,this.fetcher(new URL('face-anchors.json',this.assets).href).then(r=>r.ok?r.json():null).catch(()=>null)]).then(([,anchors])=>{
   if(this.destroyed)return this;
   this.output.width=this.canvas.width;this.output.height=this.canvas.height;
   if(anchors&&this.motionEnabled&&!this.reducedMotion)this.motion=new MotionPass(factory(),anchors);
   this.applyMotion(performance.now());
   if(options.auto!==false)this.frame=requestAnimationFrame(this.tick);
   return this;
  });
 }
 get motionAvailable(){return !!this.motion?.available;}
 setMotionIntensity(x){this.intensity=clamp(Number(x)||0,0,1.35);}
 setMotionEnvelope(envelope){if(envelope===null){this.energy=null;return;}if(!envelope||!Number.isFinite(envelope.sampleHz)||envelope.sampleHz<=0||!Array.isArray(envelope.values)||envelope.values.some(x=>!Number.isFinite(x)||x<0||x>1))throw Error('Enveloppe audio invalide');this.energy=envelope;}
 applyMotion(now,overrideTime=null){
  if(!this.outCtx||!this.base||this.destroyed)return;
  const r=this.lastRendered??{from:'rest',to:'rest',weight:0,blink:0};
  const activeMedia=this.media&&!this.media.paused&&!this.media.ended&&!this.media.seeking;
  const timeline=this.timelineStart!=null;
  const speaking=overrideTime!==null||!!activeMedia||timeline;
  const elapsed=overrideTime??(activeMedia?this.media.currentTime:timeline?(now-this.timelineStart)/1000:(now-this.v7start)/1000);
  const op=mouthOpenness(this.meta,r.from,r.to,r.weight),energy=speaking?(this.energy?readEnergy(this.energy,elapsed):op):0;
  const smile=(r.from.startsWith('smile')?1-r.weight:0)+(r.to.startsWith('smile')?r.weight:0);
  const desired=gestureAt(elapsed,{openness:op,energy,speaking,blink:r.blink,intensity:this.intensity,reduced:this.reducedMotion,smile});
  if(overrideTime===null&&this.lastMotion&&this.intensity>0&&!this.reducedMotion){
   const dt=clamp((now-(this.motionTime??now))/1000,0,.1);
   for(const k of Object.keys(desired)){const tau=k==='jaw'?.030:k==='gazeX'||k==='gazeY'?.065:.095;desired[k]=lerp(this.lastMotion[k],desired[k],1-Math.exp(-dt/tau));}
  }
  this.lastMotion=desired;this.motionTime=now;
  this.lastMotion.energy=energy;this.lastMotion.openness=op;this.lastMotion.time=elapsed;
  let frame=this.canvas;
  if(this.motionAvailable&&!this.reducedMotion&&this.intensity>0&&this.motion.render(this.canvas,this.lastMotion,this.renderRevision))frame=this.motion.canvas;
  this.outCtx.drawImage(frame,0,0,this.output.width,this.output.height);
 }
 renderAt(a,b,t,blink,seconds){super.render(a,b,t,blink);this.applyMotion(performance.now(),seconds);}
 destroy(){super.destroy();this.motion?.destroy();}
}
