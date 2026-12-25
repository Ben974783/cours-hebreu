/** V21 — GPU mesh: one triangle batch per source; 2D reference remains fallback. */
export class MeshWarp21 {
 constructor(canvas,meta,patches){
  this.canvas=canvas;this.meta=meta;this.canvas.width=meta.patch[2];this.canvas.height=meta.patch[3];const gl=this.gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!gl)throw Error('WebGL indisponible');
  const shader=(type,src)=>{let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
  const p=this.program=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,'attribute vec2 pos; attribute vec2 uv; varying vec2 v; void main(){gl_Position=vec4(pos,0.,1.);v=uv;}'));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,'precision mediump float; varying vec2 v; uniform sampler2D tex; void main(){gl_FragColor=texture2D(tex,v);}'));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('programme WebGL');
  gl.useProgram(p);this.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);for(const [a,offset] of [['pos',0],['uv',8]]){const loc=gl.getAttribLocation(p,a);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,16,offset);}
  this.textures={};for(const [name,img] of Object.entries(patches)){const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);this.textures[name]=tex;}
  this.lost=false;canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;});
 }
 render(name,dst,out){
  const gl=this.gl;if(this.lost||gl.isContextLost())return false;
  const w=this.canvas.width,h=this.canvas.height,src=this.meta.states[name].points,tri=this.meta.triangles,arr=[];
  const point=([x,y],[u,v])=>arr.push(2*x/w-1,1-2*y/h,u/w,v/h);
  const corners=[[0,0],[w,0],[0,h],[w,h]];for(const i of [0,1,2,2,1,3])point(corners[i],corners[i]);
  const area=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
  for(const [a,b,c] of tri){let D=area(src[a],src[b],src[c]),T=area(dst[a],dst[b],dst[c]);if(Math.abs(D)<.035||D*T<=0||Math.abs(T)<.02)continue;for(const i of [a,b,c])point(dst[i],src[i]);}
  gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindTexture(gl.TEXTURE_2D,this.textures[name]);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STREAM_DRAW);gl.drawArrays(gl.TRIANGLES,0,arr.length/4);
  const ctx=out.getContext('2d');ctx.resetTransform();ctx.clearRect(0,0,w,h);ctx.drawImage(this.canvas,0,0);return true;
 }
 destroy(){const gl=this.gl;for(const x of Object.values(this.textures))gl.deleteTexture(x);gl.deleteBuffer(this.buffer);gl.deleteProgram(this.program);}
}
