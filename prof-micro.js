/* Micro → PCM 16 bits mono 16 kHz, par blocs de 100 ms (AudioWorklet, chargé par prof.js) */
class Micro extends AudioWorkletProcessor{
  constructor(){super();this.pas=sampleRate/16000;this.pos=0;this.som=0;this.nb=0;this.out=new Int16Array(1600);this.n=0;this.max=0}
  process(entrees){const c=entrees[0]&&entrees[0][0];if(!c)return true;
    for(let i=0;i<c.length;i++){this.som+=c[i];this.nb++;this.pos++;
      if(this.pos>=this.pas){this.pos-=this.pas;const v=Math.max(-1,Math.min(1,this.som/this.nb));this.som=0;this.nb=0;
        this.max=Math.max(this.max,Math.abs(v));this.out[this.n++]=v<0?v*32768:v*32767;
        if(this.n===1600){const b=this.out.buffer;this.port.postMessage({b,niv:this.max},[b]);this.out=new Int16Array(1600);this.n=0;this.max=0}}}
    return true}}
registerProcessor('micro',Micro);
