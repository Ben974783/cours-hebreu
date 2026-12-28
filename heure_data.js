/* Atelier « Apprendre à dire l'heure » : règles de formation (hébreu avec nikoud, transcription, français).
   Aucune génération par IA. Formes reprises de la leçon 22 (Intermédiaire) ; règles et sources : docs/atelier_heure.md.
   Contenu en attente de validation par un locuteur. Un temps = minutes depuis minuit (0 à 1439). */
/* les heures sont au féminin */
const HR_H=[null,['אַחַת','ah\'at'],['שְׁתַּיִים','shtayim'],['שָׁלוֹשׁ','shalosh'],['אַרְבַּע','arba'],['חָמֵשׁ','h\'amesh'],['שֵׁשׁ','shesh'],['שֶׁבַע','sheva'],['שְׁמוֹנֶה','shmoné'],['תֵּשַׁע','tesha'],['עֶשֶׂר','eser'],['אַחַת עֶשְׂרֵה','ah\'at esré'],['שְׁתֵּים עֶשְׂרֵה','shtem esré']];
/* minutes dites sans « דַּקּוֹת » (multiples de 5) : forme masculine courante */
const HR_M5={5:['חֲמִישָּׁה','h\'amisha'],10:['עֲשָׂרָה','asara'],20:['עֶשְׂרִים','esrim'],25:['עֶשְׂרִים וַחֲמִישָּׁה','esrim vah\'amisha'],35:['שְׁלוֹשִׁים וַחֲמִישָּׁה','shloshim vah\'amisha'],40:['אַרְבָּעִים','arbaïm'],50:['חֲמִישִּׁים','h\'amishim'],55:['חֲמִישִּׁים וַחֲמִישָּׁה','h\'amishim vah\'amisha']};
/* devant « דַּקּוֹת » (nom féminin) : forme féminine */
const HR_U=[null,null,['שְׁתֵּי','shté'],HR_H[3],HR_H[4],HR_H[5],HR_H[6],HR_H[7],HR_H[8],HR_H[9],HR_H[10],HR_H[11],HR_H[12],['שְׁלוֹשׁ עֶשְׂרֵה','shlosh esré'],['אַרְבַּע עֶשְׂרֵה','arba esré'],['חֲמֵשׁ עֶשְׂרֵה','h\'amesh esré'],['שֵׁשׁ עֶשְׂרֵה','shesh esré'],['שְׁבַע עֶשְׂרֵה','shva esré'],['שְׁמוֹנֶה עֶשְׂרֵה','shmoné esré'],['תְּשַׁע עֶשְׂרֵה','tsha esré']];
const HR_D={2:['עֶשְׂרִים','esrim'],3:['שְׁלוֹשִׁים','shloshim'],4:['אַרְבָּעִים','arbaïm'],5:['חֲמִישִּׁים','h\'amishim']};
/* « et » : וּ devant un chva ou ב ו מ פ, וַ devant un h'ataf-patah', sinon וְ */
/* après וְ ou לְ, la consonne ב ג ד כ פ ת perd son daguesh */
const hrDoux=he=>'בגדכפת'.includes(he[0])?he.replace(/^.[\u0591-\u05c7]*/,x=>x.replace('\u05bc','')):he;
function hrVav([he,tr]){const m=(he.match(/^.[\u0591-\u05c7]*/)||[''])[0];
  if(m.includes('\u05b2'))return['וַ'+he,'va'+tr];
  if(m.includes('\u05b0')||'בומפ'.includes(he[0]))return['וּ'+he,'ou'+tr];
  return['וְ'+hrDoux(he),'ve'+tr]}
/* « à/vers » : לִ devant un chva, sinon לְ */
function hrLe([he,tr]){const chva=(he.match(/^.[\u0591-\u05c7]*/)||[''])[0].includes('\u05b0');return[(chva?'לִ':'לְ')+hrDoux(he),(chva?'li':'le')+tr]}
const hrH12=h=>(h+11)%12+1;
/* n minutes avec le mot « minute » */
function hrDakot(n){if(n===1)return['דַּקָּה','daka'];
  let w;if(n<20)w=HR_U[n];else{const d=HR_D[Math.floor(n/10)],u=n%10;if(!u)w=d;else{const v=hrVav(u===1?['אַחַת','ah\'at']:u===2?['שְׁתַּיִים','shtayim']:HR_H[u]);w=[d[0]+' '+v[0],d[1]+' '+v[1]]}}
  return[w[0]+' דַּקּוֹת',w[1]+' dakot']}
/* les manières correctes de dire les heures et minutes (sans le moment de la journée) ; la première est la plus courante */
function hrFormes(t){const h=Math.floor(t/60)%24,m=t%60,H=HR_H[hrH12(h)],N=HR_H[hrH12(h+1)],out=[],add=(a,b)=>out.push({he:a,tr:b});
  const apres=w=>{const v=hrVav(w);add(H[0]+' '+v[0],H[1]+' '+v[1])},avant=w=>{const l=hrLe(N);add(w[0]+' '+l[0],w[1]+' '+l[1])};
  if(!m){add(H[0],H[1]);return out}
  if(m===15){add(H[0]+' וָרֶבַע',H[1]+' vareva')}
  else if(m===30){add(H[0]+' וָחֵצִי',H[1]+' vah\'etsi')}
  else if(m===45){avant(['רֶבַע','reva']);apres(['אַרְבָּעִים וַחֲמִישָּׁה','arbaïm vah\'amisha'])}
  else{const r=60-m;if(m>=40&&r%5===0&&HR_M5[r])avant(HR_M5[r]);
    const w=m===45?null:HR_M5[m]||(m%10===0?HR_D[m/10]:m===15?null:m%5===0?[HR_D[Math.floor(m/10)][0]+' וַחֲמִישָּׁה',HR_D[Math.floor(m/10)][1]+' vah\'amisha']:null);
    if(w)apres(w);apres(hrDakot(m));
    if(!(m>=40&&r%5===0)&&r<=10){const d=hrDakot(r);avant(d)}}
  if(m===15){apres(['חֲמֵשׁ עֶשְׂרֵה דַּקּוֹת','h\'amesh esré dakot'])}
  if(m===30){apres(['שְׁלוֹשִׁים','shloshim'])}
  return out}
/* moment de la journée. Les frontières sont souples en hébreu : « aussi » liste les autres mots acceptés. */
const HR_P={boker:{he:'בַּבּוֹקֶר',tr:'baboker',fr:'du matin'},midi:{he:'בַּצּוֹהֳרַיִים',tr:'batsohorayim',fr:'de l’après-midi'},apres:{he:'אַחֲרֵי הַצּוֹהֳרַיִים',tr:'ah\'aré hatsohorayim',fr:'de l’après-midi'},erev:{he:'בָּעֶרֶב',tr:'ba\'erev',fr:'du soir'},laila:{he:'בַּלַּיְלָה',tr:'balayla',fr:'de la nuit'}};
const hrPartie=t=>{const h=Math.floor(t/60)%24;return h<5||h>=22?'laila':h<12?'boker':h<16?'midi':h<18?'apres':'erev'};
/* phrase complète ; partie : ajoute le moment de la journée */
function hrPhrase(t,partie,i){const f=hrFormes(t),x=f[(i||0)%f.length];
  if(t%1440===0)return{he:'חֲצוֹת',tr:'h\'atsot',plein:'הַשָּׁעָה חֲצוֹת.',ptr:'hasha\'a h\'atsot'};
  const p=partie?HR_P[hrPartie(t)]:null,he=x.he+(p?' '+p.he:''),tr=x.tr+(p?' '+p.tr:'');
  return{he,tr,plein:'הַשָּׁעָה '+he+'.',ptr:'hasha\'a '+tr}}
const hrNum=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
/* français : heure sur 24 h */
function hrFr(t){const h=Math.floor(t/60)%24,m=t%60;return t%1440===0?'minuit':h===12&&!m?'midi':h+' h'+(m?' '+String(m).padStart(2,'0'):'')}
const HR_ETAPES=[
 {id:'e1',c:'pleines',t:'Les heures pleines',regle:'On dit « הַשָּׁעָה » puis le nombre <b>féminin</b>, parce que שָׁעָה (heure) est un nom féminin. On compte de 1 à 12.',ex:[540,600,780,480],set:()=>hrRange(0,1440,60)},
 {id:'e2',c:'minutes',t:'Les heures et les minutes',regle:'L’heure, puis וְ (« et ») et les minutes. Sans le mot « דַּקּוֹת », on dit couramment la forme <b>masculine</b> (וַחֲמִישָּׁה, וַעֲשָׂרָה). Avec « דַּקּוֹת » (nom féminin), la forme est <b>féminine</b> (וְעֶשֶׂר דַּקּוֹת). Les deux sont correctes.',ex:[485,490,500,487],set:()=>hrRange(0,1440,5).filter(t=>![0,15,30,45].includes(t%60)&&t%60<40).concat(hrRange(7,1440,30))},
 {id:'e3',c:'quarts',t:'Les quarts d’heure',regle:'« וָרֶבַע » : et quart. Pour moins le quart, on annonce l’heure suivante : « רֶבַע לְ… » (un quart pour…).',ex:[495,615,705],set:()=>hrRange(15,1440,60).concat(hrRange(45,1440,60))},
 {id:'e4',c:'demies',t:'Les demi-heures',regle:'L’heure puis « וָחֵצִי » (et demie) : שְׁמוֹנֶה וָחֵצִי, 8 h 30.',ex:[510,750,1170],set:()=>hrRange(30,1440,60)},
 {id:'e5',c:'moins',t:'Moins le quart, moins cinq',regle:'Les minutes qui restent, puis לְ (« pour ») et l’heure qui vient : חֲמִישָּׁה לְאַרְבַּע, 3 h 55. Devant un chva, לְ devient לִ.',ex:[235,225,230,945],set:()=>hrRange(0,1440,60).flatMap(h=>[40,45,50,55].map(m=>h+m))},
 {id:'e6',c:'moments',t:'Les moments de la journée',regle:'On précise : בַּבּוֹקֶר (le matin), בַּצּוֹהֳרַיִים (vers midi et début d’après-midi), אַחֲרֵי הַצּוֹהֳרַיִים (l’après-midi), בָּעֶרֶב (le soir), בַּלַּיְלָה (la nuit, aussi après minuit : « 3 h de la nuit »). Les limites sont souples.',ex:[480,840,1200,180],set:()=>hrRange(0,1440,30),partie:1},
 {id:'e7',c:'formats',t:'12 heures et 24 heures',regle:'Les horaires écrits sont souvent sur 24 h (20:30). À l’oral, on dit plutôt l’heure sur 12 avec le moment : שְׁמוֹנֶה וָחֵצִי בָּעֶרֶב.',ex:[1230,840,1335],set:()=>hrRange(780,1440,15),partie:1},
 {id:'e8',c:'situations',t:'Au quotidien',regle:'« בְּאֵיזוֹ שָׁעָה…? » : à quelle heure… ? On répond « בְּשָׁעָה… » (à l’heure…).',ex:[675,480,1140],set:()=>hrRange(420,1320,15),partie:1}];
function hrRange(a,b,p){const o=[];for(let t=a;t<b;t+=p)o.push(t);return o}
/* situations : [hébreu, transcription, français] */
const HR_SIT=[['הַתּוֹר לָרוֹפֵא','hator larofé','Le rendez-vous chez le médecin'],['הָרַכֶּבֶת יוֹצֵאת','harakevet yotset','Le train part'],['הָאוֹטוֹבּוּס מַגִּיעַ','haotobous maguia','Le bus arrive'],['הָעֲבוֹדָה מַתְחִילָה','haavoda mathila','Le travail commence'],['הַשִּׁיעוּר מַתְחִיל','hashiour mathil','Le cours commence'],['אֲרוּחַת הָעֶרֶב','arouh\'at haerev','Le dîner']];
if(typeof module!=='undefined')module.exports={hrFormes,hrPhrase,hrPartie,hrFr,hrNum,hrVav,hrLe,HR_ETAPES,HR_H};
