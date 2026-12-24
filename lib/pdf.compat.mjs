/* V88 : fonctions JavaScript récentes dont PDF.js 6 a besoin, ajoutées seulement si le navigateur ne les a pas (iPhone ou iPad pas à jour).
   Chargé avant la bibliothèque, dans la page et dans son worker. Contrôle : tests/v88.js. */
const def=(o,n,f)=>{if(o&&!(n in o))Object.defineProperty(o,n,{value:f,writable:true,configurable:true})};
def(Promise,'withResolvers',function(){let resolve,reject;const promise=new this((a,b)=>{resolve=a;reject=b});return{promise,resolve,reject}});
def(Promise,'try',function(f,...a){return new this(r=>r(f(...a)))});
def(URL,'parse',(u,b)=>{try{return new URL(u,b)}catch(e){return null}});
for(const M of [Map,WeakMap]){def(M.prototype,'getOrInsert',function(k,v){if(!this.has(k))this.set(k,v);return this.get(k)});
 def(M.prototype,'getOrInsertComputed',function(k,f){if(!this.has(k))this.set(k,f(k));return this.get(k)})}
def(Math,'sumPrecise',it=>{let s=0,c=0;for(const x of it){const t=s+x;c+=Math.abs(s)>=Math.abs(x)?(s-t)+x:(x-t)+s;s=t}return s+c});
def(Uint8Array.prototype,'toHex',function(){let s='';for(const b of this)s+=b.toString(16).padStart(2,'0');return s});
def(Uint8Array.prototype,'toBase64',function(){let s='';for(let i=0;i<this.length;i+=32768)s+=String.fromCharCode(...this.subarray(i,i+32768));return btoa(s)});
def(Uint8Array,'fromBase64',s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)));
def(AbortSignal,'any',list=>{const c=new AbortController();for(const s of list){if(s.aborted){c.abort(s.reason);break}s.addEventListener('abort',()=>c.abort(s.reason),{once:true,signal:c.signal})}return c.signal});
const IT=Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()));
for(const n of ['map','filter','some','every','find','reduce','forEach','flatMap'])def(IT,n,function(...a){const t=[...this];return n==='map'||n==='filter'||n==='flatMap'?t[n](...a).values():t[n](...a)});
def(IT,'toArray',function(){return[...this]});
for(const [n,f] of [['union',(a,b)=>new Set([...a,...b.keys()])],['intersection',(a,b)=>new Set([...a].filter(x=>b.has(x)))],['difference',(a,b)=>new Set([...a].filter(x=>!b.has(x)))]])def(Set.prototype,n,function(o){return f(this,o)});
if(typeof ReadableStream!=='undefined'&&!ReadableStream.prototype[Symbol.asyncIterator])def(ReadableStream.prototype,Symbol.asyncIterator,async function*(){const r=this.getReader();try{for(;;){const{value,done}=await r.read();if(done)return;yield value}}finally{r.releaseLock()}});
