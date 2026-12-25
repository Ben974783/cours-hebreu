/* V62 : bouche pilotée par les échantillons de la voix programmée. Son de synthèse, Chromium : ni iPhone réel, ni Gemini. */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://localhost:8123/index.html';
(async()=>{let ko=0,n=0;const t=(m,ok,d)=>{n++;if(!ok)ko++;console.log((ok?'ok   ':'ÉCHEC ')+m+(ok||d===undefined?'':' → '+JSON.stringify(d).slice(0,300)))};
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const ouvrir=async(on,avant)=>{const c=await b.newContext({viewport:{width:393,height:852},serviceWorkers:'block'}),p=await c.newPage(),err=[],req=[];
  p.on('pageerror',e=>err.push(e.message));p.on('request',r=>req.push(r.url()));if(avant)await avant(p);await p.goto(URL);await p.waitForTimeout(600);
  await p.evaluate(async on=>{await packAll();if(!on){S.set.noaDirect=false;save()}pfCfgSet({k:'CLE-FICTIVE-DE-TEST-0000000000000000000',live:'modele-fictif',txt:'modele-fictif',txts:['modele-fictif']},true);location.hash='#/prof?l=l1&s='+pfScenes(lessonById('l1'))[0]},on);
  await p.waitForFunction(()=>NOA_VIE.m&&document.querySelector('.noa-toile'),null,{timeout:30000});await p.waitForTimeout(1200);return{c,p,err,req}};
const nom=p=>p.evaluate(()=>NOA_VIE.m.avatar.constructor.name);
/* 2 s de voix synthétique en 8 blocs de 250 ms, syllabes et silences ; on compte les images différentes du canevas */
const parler=p=>p.evaluate(async()=>{const ctx=window.__ctx=window.__ctx||new AudioContext();await ctx.resume();let at=ctx.currentTime+.08;
  for(let k=0;k<8;k++){const b=ctx.createBuffer(1,6000,24000),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.floor((i+k*6000)/2400)%3?.4:0)*Math.sin(i/(k%2?5:14));const s=ctx.createBufferSource();s.buffer=b;s.start(at);noaParle(ctx,b,at);at+=b.duration}
  const vues=new Set(),modes=new Set(),o=document.createElement('canvas');o.width=o.height=64;const g=o.getContext('2d');
  for(let i=0;i<18;i++){await new Promise(r=>setTimeout(r,90));const c=NOA_VIE.c;g.drawImage(c,c.width*.3,c.height*.3,c.width*.4,c.height*.3,0,0,64,64);vues.add(o.toDataURL());modes.add(noaTour)}
  return{images:vues.size,modes:[...modes],file:noaFile.length}});
{const{c,p,err,req}=await ouvrir(false);t('V62 décochée : moteur V40',await nom(p)==='NoaAvatarV40'&&!req.some(u=>u.includes('/noa/v62/')));
  const r=await parler(p);t('V62 décochée : bouche suivant le volume, comme avant',r.modes.join()==='volume'&&r.images>1,r);t('aucune erreur JavaScript (V62 décochée)',!err.length,err.slice(0,3));await c.close()}
{const{c,p,err}=await ouvrir(true);t('V62 par défaut : moteur V62',await nom(p)==='NoaAvatarLiveV45',await nom(p));
  const r=await parler(p);t('la bouche suit les échantillons, sans la file « volume »',r.modes.join()==='direct'&&r.file===0&&r.images>=5,r);
  await p.evaluate(()=>noaTais());await p.waitForTimeout(400);
  t('fin de réponse : bouche fermée, mode remis à zéro, cadence affichée',await p.evaluate(()=>noaTour===''&&NOA_VIE.m.avatar.current==='rest'&&!!noaDiag),await p.evaluate(()=>[noaTour,NOA_VIE.m.avatar.current,noaDiag]));
  await p.evaluate(async()=>{const b=__ctx.createBuffer(1,96000,24000);b.getChannelData(0).fill(.3);noaParle(__ctx,b,__ctx.currentTime+.05);await new Promise(r=>setTimeout(r,300));noaTais()});await p.waitForTimeout(400);
  t('interruption : bouche fermée tout de suite',await p.evaluate(()=>NOA_VIE.m.avatar.current==='rest'&&noaTour===''));
  await p.evaluate(()=>{location.hash='#/'});await p.waitForTimeout(500);await p.evaluate(()=>{location.hash='#/prof?l=l1&s='+pfScenes(lessonById('l1'))[0]});await p.waitForTimeout(1200);
  const r2=await parler(p);t('après un changement d’écran : la bouche repart',r2.modes.join()==='direct'&&r2.images>=5,r2);await p.evaluate(()=>noaTais());
  await p.evaluate(()=>{location.hash='#/noa'});await p.waitForTimeout(1000);await p.click('[data-noa-demo]');await p.waitForTimeout(2500);
  t('démonstration toujours animée avec V62',await p.evaluate(()=>!!noaDemo&&NOA_VIE.m.avatar.state==='speaking'));
  await p.click('.noa-av summary');await p.click('[data-noa-set="noaDirect"]');await p.waitForTimeout(2000);t('retour : case décochée, moteur V40',await nom(p)==='NoaAvatarV40',await nom(p));
  t('aucune erreur JavaScript (V62)',!err.length,err.slice(0,3));await c.close()}
{const{c,p,err}=await ouvrir(true,p=>p.route(/noa\/v62\/avatar-live/,r=>r.abort()));t('module V62 indisponible : repli sur V40',await nom(p)==='NoaAvatarV40'&&!err.length,[await nom(p),err]);await c.close()}
{const{c,p,err}=await ouvrir(true,p=>p.route(/atlas-fast-v52/,r=>r.abort()));const r=await parler(p);t('atlas compact indisponible : V62 en mode complet',await nom(p)==='NoaAvatarLiveV45'&&r.images>=3&&!err.length,[r,err]);await c.close()}
await b.close();console.log(`${n-ko}/${n} contrôles réussis`);process.exit(ko?1:0)})();
