import {clamp,smooth,lipGap,normalize} from './model-v14.js';
const width=p=>Math.hypot(p[50][0]-p[40][0],p[50][1]-p[40][1]);
/** V15: choose oral texture by both aperture and horizontal contour; reduce invisible layers smoothly. */
export function texture15(meta,co){
 const g=co.gap,w=width(co.points),sigma=6+10*smooth(g/25);
 const raw=co.weights.map(([n,v])=>{let src=meta.states[n].points,dg=lipGap(src)-g,dw=width(src)-w;return[n,Math.pow(v,1.9)*Math.exp(-dg*dg/(2*Math.max(5,sigma*.72)**2)-dw*dw/(2*16**2))];});
 let oral=normalize(raw);const fade=items=>normalize(items.map(([n,v])=>[n,v*smooth(v/.012)]));
 return {...co,sources:fade(co.sources),oral:fade(oral)};
}
export function oralMismatch(meta,co,oral=co.oral){return oral.reduce((s,[n,w])=>{let p=meta.states[n].points;return s+w*((lipGap(p)-co.gap)**2+((width(p)-width(co.points))*.65)**2);},0);}
/** Nested alpha contours following the registered INNER lip, not an ellipse spilling onto cheeks. */
export function drawOralContour(ctx,points){
 const p=points.slice(40,60),center=points[60]??p.reduce((a,x)=>[a[0]+x[0]/p.length,a[1]+x[1]/p.length],[0,0]);
 ctx.save();ctx.fillStyle='#fff';
 for(const [scale,alpha] of [[1.12,.14],[1.04,.28],[.96,.5],[.86,.8],[.72,1]]){
  ctx.globalAlpha=alpha;ctx.beginPath();for(let i=0;i<p.length;i++){const x=center[0]+(p[i][0]-center[0])*scale,y=center[1]+(p[i][1]-center[1])*scale;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();ctx.fill();
 }ctx.restore();
}
export const oralStrength15=gap=>.77*smooth((gap-2)/9);
