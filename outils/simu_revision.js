/* Comparaison de trois règles de révision AVANT toute modification (mission V87, chantier 2).
   A : règle actuelle (1, 3, 7, 21 jours, puis toujours 21).  B : A + intervalles prolongés après la dernière boîte (45, 90, 180) et mots souvent ratés resserrés.
   C : FSRS (formules publiques FSRS-5, paramètres par défaut, rétention visée 90 %).
   « ordre » : quand il y a trop de mots en retard, commencer par ceux dont le retard est le plus petit par rapport à leur intervalle.  « frein » : pas de mot nouveau tant que le retard dépasse deux séances.
   La « vraie » mémoire simulée est une loi exponentielle à demi-vie, différente de FSRS, avec des mots faciles et difficiles ; un mot raté est réappris dans la séance et tient un peu mieux à chaque passage.
   C'est une SIMULATION : elle compare des règles entre elles, elle ne prédit pas les résultats d'une personne. Usage : node outils/simu_revision.js */
let seed=1;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const IV=[0,1,3,7,21],LONG=[21,45,90,180];
const A={new:()=>({b:0}),next(s,ok){s.b=ok?Math.min(4,s.b+1):0;if(!ok)s.b=1;return IV[s.b]}};
const B={new:()=>({b:0,r:0,k:0}),next(s,ok){if(!ok){s.k++;s.r=0;s.b=1;return 1}if(s.b===4)s.r=Math.min(3,s.r+1);else s.b++;const i=s.b===4?LONG[s.r]:IV[s.b];return s.k>=3&&s.b>=3?Math.max(1,Math.round(i*.7)):i}};
const w=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621];
const C={new:()=>({S:0,D:0,last:0}),next(s,ok,t){const g=ok?3:1,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),D0=g=>w[4]-Math.exp(w[5]*(g-1))+1;
  if(!s.S){s.S=w[g-1];s.D=cl(D0(g),1,10)}else{const R=Math.pow(1+19/81*(t-s.last)/s.S,-.5);const d=s.D-w[6]*(g-3)*(10-s.D)/9;s.D=cl(w[7]*D0(4)+(1-w[7])*d,1,10);
    s.S=ok?s.S*(1+Math.exp(w[8])*(11-s.D)*Math.pow(s.S,-w[9])*(Math.exp(w[10]*(1-R))-1)):Math.min(s.S,w[11]*Math.pow(s.D,-w[12])*(Math.pow(s.S+1,w[13])-1)*Math.exp(w[14]*(1-R)))}
  s.last=t;return Math.max(1,Math.round(s.S))}};
/* D : SM-2 (SuperMemo 2), note 4 si réussi, 2 si raté : intervalles 1 puis 6 jours, puis multipliés par le facteur de facilité (V90) */
const D={new:()=>({n:0,i:0,ef:2.5}),next(s,ok){const q=ok?4:2;s.ef=Math.max(1.3,s.ef+.1-(5-q)*(.08+(5-q)*.02));if(!ok){s.n=0;s.i=1}else{s.n++;s.i=s.n===1?1:s.n===2?6:Math.round(s.i*s.ef)}return s.i}};
function run(R,o){seed=o.seed;const W=[],days=o.days;let rev=0,okN=0,late=0;
  for(let d=0;d<days;d++){
    if(d<o.newDays&&!(o.frein&&W.filter(x=>x.due<=d).length>2*o.cap))for(let i=0;i<o.perDay;i++)W.push({h:1+rnd()*1.5,g:1.5+rnd()*1.7,t:d,due:d+1,s:R.new()});
    if(rnd()<o.skip)continue;const due=W.filter(x=>x.due<=d).sort(o.ordre?(a,b)=>(d-a.due+1)/(a.due-a.t)-(d-b.due+1)/(b.due-b.t):(a,b)=>a.due-b.due);late+=Math.max(0,due.length-o.cap);
    due.slice(0,o.cap).forEach(x=>{const el=d-x.t,p=Math.pow(2,-el/x.h),ok=rnd()<p;rev++;if(ok){okN++;x.h*=1+(x.g-1)*Math.min(1.6,.35+(1-p)*2.2)}else x.h=Math.max(1.5+.25*(x.n=(x.n||0)+1),x.h*.5);x.t=d;x.due=d+R.next(x.s,ok,d)})}
  const know=W.reduce((s,x)=>s+Math.pow(2,-(days-x.t)/x.h),0)/W.length;return{rev:rev/days,ok:100*okN/rev,know:100*know,nb:know*W.length,late:late/days}}
const cas=[['Régulier : 5 mots/jour, 45 par jour au plus',{perDay:5,cap:45,skip:.1}],['Chargé : 6 mots/jour, 15 par jour au plus',{perDay:6,cap:15,skip:.15}],['Léger : 2 mots/jour, 15 par jour au plus',{perDay:2,cap:15,skip:.3}]];
for(const[n,o]of cas){console.log('\n'+n+' (nouveaux mots pendant 120 jours, mesure au jour 240, moyenne de 20 tirages)');
  for(const[l,R,x]of[['A actuelle',A],['B prolongée',B],['B + ordre',B,{ordre:1}],['B + frein',B,{frein:1}],['B + les deux',B,{ordre:1,frein:1}],['C FSRS-5',C],['D SM-2',D],['D + les deux',D,{ordre:1,frein:1}]]){const m={nb:0,rev:0,ok:0,know:0,late:0};for(let i=0;i<20;i++){const r=run(R,Object.assign({days:240,newDays:120,seed:1000+i*77},o,x));for(const k in m)m[k]+=r[k]/20}
    console.log(`  ${l.padEnd(13)} révisions/jour ${m.rev.toFixed(1).padStart(5)} · réussite ${m.ok.toFixed(0)} % · mots sus à la fin ${m.nb.toFixed(0)} (${m.know.toFixed(0)} %) · retard moyen ${m.late.toFixed(1)} mots`)}}
