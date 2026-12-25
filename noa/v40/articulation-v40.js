import {coarticulate14,clamp,smooth,normalize,lipGap} from './model-v14.js';
import {texture20} from './refinement-v25.js';
import {oralMismatch} from './texture-v15.js';
import {poseAt} from '../v7/avatar-v9.js';
import {gesture16} from './motion-v16.js';
/** V26: restore slow optical transitions while keeping a short target when it matters. */
export function coarticulate26(meta,track,t){
 const [a,b,u]=poseAt(track,t);let span=.2;
 if(track?.length>1){let l=0,h=track.length-1;while(h-l>1){let m=(l+h)>>1;if(track[m].t<=t)l=m;else h=m;}const s=track[h].t-track[l].t,p=l?track[l].t-track[l-1].t:s,n=h+1<track.length?track[h+1].t-track[h].t:s;let q=Math.sin(Math.PI*u)**2;span=s*(.5+.5*q)+.5*(1-q)*(p*(1-u)+n*u);}
 const critical=new Set(['M','F2','SH','S','U25','O35']),v=(critical.has(a)?1-smooth(u):0)+(critical.has(b)?smooth(u):0),short=smooth((.105-span)/.075);
 return coarticulate14(meta,track,t,{radius:.117-.035*short*v,baseShare:.045+.10*short*v,lockStrength:.94,lockStart:.54});
}
/** V27: enforce upper/lower ordering at nine homologous inner-lip points without moving the corners. */
export function constrainLip27(co){
 const points=co.points.map(p=>[...p]);
 for(let j=1;j<10;j++){const a=40+j,b=60-j,mid=(points[a][1]+points[b][1])/2,g=points[b][1]-points[a][1];if(g<.9){points[a][1]=mid-.45;points[b][1]=mid+.45;}}
 points[60]=[0,1].map(k=>points.slice(40,60).reduce((s,p)=>s+p[k]/20,0));return {...co,points,gap:lipGap(points)};
}
/** V28: oral textures are concentrated gently by aperture and width to avoid double teeth. */
export function texture28(meta,co){
 const c=texture20(meta,co),g=c.gap,w=c.points[50][0]-c.points[40][0];
 const oral=normalize(c.oral.map(([n,v])=>{const p=meta.states[n].points,dg=lipGap(p)-g,dw=(p[50][0]-p[40][0])-w;return[n,v*Math.exp(-(dg*dg+dw*dw*.4)/(2*(8+g*.24)**2))];}));
 return {...c,oral};
}
/** V29: optional newly registered photographic targets contribute texture by similarity, not by text/phone claims. */
export function texture29(meta,co,enabled=true){
 if(!enabled)return co;const replacements=meta.additionalTargets??{};
 const blend=(arr,oral)=>{const out=[];for(const [name,w] of arr){const alt=replacements[name];if(!alt||!meta.states[alt]){out.push([name,w]);continue;}
  const p=meta.states[alt].points,gap=lipGap(p),dw=(p[50][0]-p[40][0])-(co.points[50][0]-co.points[40][0]);
  const amount=(oral?.34:.17)*Math.exp(-((gap-co.gap)**2+dw*dw*.35)/(2*10**2))*(oral?smooth((co.gap-1)/5):1);
  out.push([name,w*(1-amount)],[alt,w*amount]);}return normalize(out);};
 const sources=blend(co.sources,false),oral=blend(co.oral,true);
 for(const [n,w] of oral)if(w>1e-6&&!sources.some(([x])=>x===n))sources.push([n,0]);
 return {...co,sources,oral,fallbackOral:co.oral};
}
/** V30: narrower oral contour, visible photographic teeth only. Controlled top edge avoids ghosting. */
export function contour30(ctx,points){
 const p=points.slice(40,60),center=points[60];
 ctx.save();ctx.fillStyle='#fff';
 for(const [scale,alpha] of [[1.03,.12],[.99,.28],[.94,.5],[.86,.8],[.74,1]]){
  ctx.globalAlpha=alpha;ctx.beginPath();for(let i=0;i<p.length;i++){const x=center[0]+(p[i][0]-center[0])*scale,y=center[1]+(p[i][1]-center[1])*scale;if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();ctx.fill();
 }ctx.restore();
}
export const cavity30=gap=>.70*smooth((gap-2.2)/9);
/** V31: state-aware restrained movement; audio remains the primary clock. */
export function gesture31(t,options={}){
 const x=gesture16(t,options),state=options.state;
 if(options.reduced)return x;
 x.jaw*=.65;x.cheek*=.65;
 if(!options.speaking){const q=clamp(options.intensity??1,0,1.35);
  if(state==='listening'){x.roll+=q*.004*Math.sin(t*.55);x.brow+=q*.0006;}
  if(state==='thinking'){x.gazeX+=q*.0012*Math.sin(t*.4);x.headY-=q*.0005;}
  if(state==='success'){x.headY+=q*.0012*Math.sin(t*1.1);x.brow+=q*.0008;}
 }return x;
}
/** V32: continuous texture contribution guard; never choose an invalid candidate. */
export function safeTexture32(meta,co,previous){
 if(!co.points.flat().every(Number.isFinite)||!co.sources.every(([n,w])=>meta.states[n]&&Number.isFinite(w)&&w>=0)||!co.oral.every(([n,w])=>meta.states[n]&&Number.isFinite(w)&&w>=0))return previous??coarticulate14(meta,[],0);
 // Comparing weighted geometry is a proxy only. Reject oral reweighting if it worsens mismatch.
 const backup=co.fallbackOral;if(backup&&oralMismatch(meta,co,co.oral)>oralMismatch(meta,co,backup)*1.12)return {...co,oral:backup};
 return co;
}
