/* Verbes supplémentaires des niveaux Intermédiaire, Intermédiaire plus et Avancé.
   Pour chaque verbe : présent (4 formes), passé et futur. Les formes régulières sont construites par règles
   (binyan par binyan) puis passent par les mêmes fonctions que les verbes du niveau Faux débutant (conjPast, conjFut).
   Contenu en attente de validation. Chargé avant app.js ; n'utilise strip/dkey qu'au premier appel (vxAll). */
(function(){
const SH='ְ',HA='ֲ',PA='ַ',HI='ִ',TS='ֵ',SE='ֶ',HO='ֹ',QA='ָ',DG='ּ',SID='ׂ';
const GUT='אהחער',HAT='אהחע',BGK='בגדכפת';
const LT={א:'',ב:['b','v'],ג:'g',ד:'d',ה:'h',ו:'v',ז:'z',ח:'kh',ט:'t',י:'y',כ:['k','kh'],ל:'l',מ:'m',נ:'n',ס:'s',ע:'',פ:['p','f'],צ:'ts',ק:'k',ר:'r',ת:'t'};
const FIN={כ:'ך',מ:'ם',נ:'ן',פ:'ף',צ:'ץ'};
const BASE={ך:'כ',ם:'מ',ן:'נ',ף:'פ',ץ:'צ'};
const units=s=>s.match(/[א-ת][\u05C1\u05C2]?/g).map(u=>(BASE[u[0]]||u[0])+u.slice(1));
/* une lettre : o.d = dagesh léger (début de mot ou après un sheva muet), o.f = dagesh fort, o.z = lettre finale */
const K=(u,o={})=>{const b=u[0],dot=u[1]||'';let h=(o.z&&FIN[b])||b;h+=dot;
  if((o.f&&!GUT.includes(b))||(o.d&&BGK.includes(b)))h+=DG;
  if(o.z&&b==='כ')h+=SH;
  let l=LT[b];if(b==='ש')l=dot===SID?'s':'sh';else if(Array.isArray(l))l=(o.f||o.d)?l[0]:l[1];
  return[h,l]};
const J=(...p)=>[p.map(x=>x[0]).join('').replace(/ְְ/g,SH),p.map(x=>x[1]).join('')];
const A=(h,l)=>[h,l];
const sv=b=>HAT.includes(b[0])?A(HA,'a'):A(SH,'');
const fin=(c,fur)=>fur&&'חע'.includes(c[0])?[K(c,{z:1})[0]+PA,'a'+K(c)[1]]:K(c,{z:1});
const hl=a=>a[0]+'|'+a[1];

/* ---- constructeurs par binyan : renvoient {inf, raw:[…8 formes], pres:[4 formes]} ---- */
function piel(r){const[a,b,c]=units(r);
  const body=(pre,mid)=>J(pre,K(a),A(PA,'a'),K(b,{f:1}),mid);
  return{inf:J(A('לְ','le'),K(a),A(PA,'a'),K(b,{f:1}),A(TS,'e'),K(c,{z:1})),
   p3:J(K(a,{d:1}),A(HI,'i'),K(b,{f:1}),A(TS,'e'),K(c,{z:1})),
   p3f:J(K(a,{d:1}),A(HI,'i'),K(b,{f:1}),A(SH,''),K(c),A('ָה','a')),
   s1:J(K(a,{d:1}),A(HI,'i'),K(b,{f:1}),A(PA,'a'),K(c),A(SH,'')),
   p3p:J(K(a,{d:1}),A(HI,'i'),K(b,{f:1}),A(SH,''),K(c),A('וּ','ou')),
   f1:J(A('אֲ','a'),K(a),A(PA,'a'),K(b,{f:1}),A(TS,'e'),K(c,{z:1})),
   f3:J(A('יְ','ye'),K(a),A(PA,'a'),K(b,{f:1}),A(TS,'e'),K(c,{z:1})),
   f3p:J(A('יְ','ye'),K(a),A(PA,'a'),K(b,{f:1}),A(SH,''),K(c),A('וּ','ou')),
   pres:[J(A('מְ','me'),K(a),A(PA,'a'),K(b,{f:1}),A(TS,'e'),K(c,{z:1})),
         J(A('מְ','me'),K(a),A(PA,'a'),K(b,{f:1}),A(SE,'e'),K(c),A(SE,'e'),A('ת','t')),
         J(A('מְ','me'),K(a),A(PA,'a'),K(b,{f:1}),A(SH,''),K(c),A('ִים','im')),
         J(A('מְ','me'),K(a),A(PA,'a'),K(b,{f:1}),A(SH,''),K(c),A('וֹת','ot'))]}}
function quad(r){const[a,b,c,d]=units(r);
  const core=(pre,v)=>J(pre,K(a),A(PA,'a'),K(b),A(SH,''),K(c,{d:1}),v);
  return{inf:J(A('לְ','le'),K(a),A(PA,'a'),K(b),A(SH,''),K(c,{d:1}),A(TS,'e'),K(d,{z:1})),
   p3:J(K(a,{d:1}),A(HI,'i'),K(b),A(SH,''),K(c,{d:1}),A(TS,'e'),K(d,{z:1})),
   p3f:J(K(a,{d:1}),A(HI,'i'),K(b),A(SH,''),K(c,{d:1}),A(SH,'e'),K(d),A('ָה','a')),
   s1:J(K(a,{d:1}),A(HI,'i'),K(b),A(SH,''),K(c,{d:1}),A(PA,'a'),K(d),A(SH,'')),
   p3p:J(K(a,{d:1}),A(HI,'i'),K(b),A(SH,''),K(c,{d:1}),A(SH,'e'),K(d),A('וּ','ou')),
   f1:J(A('אֲ','a'),K(a),A(PA,'a'),K(b),A(SH,''),K(c,{d:1}),A(TS,'e'),K(d,{z:1})),
   f3:J(A('יְ','ye'),K(a),A(PA,'a'),K(b),A(SH,''),K(c,{d:1}),A(TS,'e'),K(d,{z:1})),
   f3p:J(A('יְ','ye'),K(a),A(PA,'a'),K(b),A(SH,''),K(c,{d:1}),A(SH,'e'),K(d),A('וּ','ou')),
   pres:[J(A('מְ','me'),K(a),A(PA,'a'),K(b),A(SH,''),K(c,{d:1}),A(TS,'e'),K(d,{z:1})),
         J(A('מְ','me'),K(a),A(PA,'a'),K(b),A(SH,''),K(c,{d:1}),A(SE,'e'),K(d),A(SE,'e'),A('ת','t')),
         J(A('מְ','me'),K(a),A(PA,'a'),K(b),A(SH,''),K(c,{d:1}),A(SH,''),K(d),A('ִים','im')),
         J(A('מְ','me'),K(a),A(PA,'a'),K(b),A(SH,''),K(c,{d:1}),A(SH,''),K(d),A('וֹת','ot'))]}}
function hifil(r){const[a,b,c]=units(r),fur='חע'.includes(c[0]);
  const stem=(pre)=>[pre,K(a),A(SH,''),K(b,{d:1}),A('ִי','i')];
  const m=(pre)=>J(...stem(pre),fin(c,fur));
  const w=(pre,end)=>J(...stem(pre),K(c),end);
  return{inf:m(A('לְהַ','leha')),p3:m(A('הִ','hi')),p3f:w(A('הִ','hi'),A('ָה','a')),
   s1:J(A('הִ','hi'),K(a),A(SH,''),K(b,{d:1}),A(PA,'a'),K(c),A(SH,'')),
   p3p:w(A('הִ','hi'),A('וּ','ou')),f1:m(A('אַ','a')),f3:m(A('יַ','ya')),f3p:w(A('יַ','ya'),A('וּ','ou')),
   pres:[m(A('מַ','ma')),w(A('מַ','ma'),A('ָה','a')),w(A('מַ','ma'),A('ִים','im')),w(A('מַ','ma'),A('וֹת','ot'))]}}
function nifal(r){const[a,b,c]=units(r),r1=GUT.includes(a[0]),i=A(r1?'לְהֵי':'לְהִי',r1?'lehe':'lehi');
  const px=(h,l)=>r1?A(h.replace(HI,TS),l.replace(/i$/,'e')):A(h,l);
  const sb=[K(b)];
  return{inf:J(i,K(a,{f:1}),A(QA,'a'),K(b),A(TS,'e'),K(c,{z:1})),
   p3:J(A('נִ','ni'),K(a),A(SH,''),K(b,{d:1}),A(PA,'a'),K(c,{z:1})),
   p3f:J(A('נִ','ni'),K(a),A(SH,''),K(b,{d:1}),HAT.includes(b[0])?A(HA,'a'):A(SH,'e'),K(c),A('ָה','a')),
   s1:J(A('נִ','ni'),K(a),A(SH,''),K(b,{d:1}),A(PA,'a'),K(c),A(SH,'')),
   p3p:J(A('נִ','ni'),K(a),A(SH,''),K(b,{d:1}),HAT.includes(b[0])?A(HA,'a'):A(SH,'e'),K(c),A('וּ','ou')),
   f1:J(px('אֶ','e'),K(a,{f:1}),A(QA,'a'),K(b),A(TS,'e'),K(c,{z:1})),
   f3:J(px('יִ','yi'),K(a,{f:1}),A(QA,'a'),K(b),A(TS,'e'),K(c,{z:1})),
   f3p:J(px('יִ','yi'),K(a,{f:1}),A(QA,'a'),K(b),sv(b),K(c),A('וּ','ou')),
   pres:[J(A('נִ','ni'),K(a),A(SH,''),K(b,{d:1}),A(QA,'a'),K(c,{z:1})),
         J(A('נִ','ni'),K(a),A(SH,''),K(b,{d:1}),A(SE,'e'),K(c),A(SE,'e'),A('ת','t')),
         J(A('נִ','ni'),K(a),A(SH,''),K(b,{d:1}),A(QA,'a'),K(c),A('ִים','im')),
         J(A('נִ','ni'),K(a),A(SH,''),K(b,{d:1}),A(QA,'a'),K(c),A('וֹת','ot'))]}}
function hitpael(r){const[a,b,c]=units(r),sib=a[0]==='ס'||a[0]==='ש';
  const T=(h,l)=>sib?J(A(h,l),K(a),A(SH,''),A('תּ','t')):J(A(h+'תְ',l+'t'),K(a,{d:1}));
  const bf=K(b,{f:1}),tail=A(TS,'e');
  return{inf:J(A('לְ','le'),T('הִ','hi'),A(PA,'a'),bf,tail,K(c,{z:1})),
   p3:J(T('הִ','hi'),A(PA,'a'),bf,tail,K(c,{z:1})),
   p3f:J(T('הִ','hi'),A(PA,'a'),bf,sv(b),K(c),A('ָה','a')),
   s1:J(T('הִ','hi'),A(PA,'a'),bf,A(PA,'a'),K(c),A(SH,'')),
   p3p:J(T('הִ','hi'),A(PA,'a'),bf,sv(b),K(c),A('וּ','ou')),
   f1:J(T('אֶ','e'),A(PA,'a'),bf,tail,K(c,{z:1})),
   f3:J(T('יִ','yi'),A(PA,'a'),bf,tail,K(c,{z:1})),
   f3p:J(T('יִ','yi'),A(PA,'a'),bf,sv(b),K(c),A('וּ','ou')),
   pres:[J(T('מִ','mi'),A(PA,'a'),bf,tail,K(c,{z:1})),
         J(T('מִ','mi'),A(PA,'a'),bf,A(SE,'e'),K(c),A(SE,'e'),A('ת','t')),
         J(T('מִ','mi'),A(PA,'a'),bf,sv(b),K(c),A('ִים','im')),
         J(T('מִ','mi'),A(PA,'a'),bf,sv(b),K(c),A('וֹת','ot'))]}}
function paal(r,t){const[a,b,c]=units(r),v=t==='o'?A(HO,'o'):A(PA,'a');
  const fu=(p)=>[p,K(a),A(SH,''),K(b,{d:1})];
  return{p3:J(K(a,{d:1}),A(QA,'a'),K(b),A(PA,'a'),K(c,{z:1})),
   p3f:J(K(a,{d:1}),A(QA,'a'),K(b),sv(b),K(c),A('ָה','a')),
   s1:J(K(a,{d:1}),A(QA,'a'),K(b),A(PA,'a'),K(c),A(SH,'')),
   p3p:J(K(a,{d:1}),A(QA,'a'),K(b),sv(b),K(c),A('וּ','ou')),
   f1:J(...fu(A('אֶ','e')),v,K(c,{z:1})),f3:J(...fu(A('יִ','yi')),v,K(c,{z:1})),
   f3p:J(...fu(A('יִ','yi')),HAT.includes(b[0])?A(HA,'a'):A(SH,'e'),K(c),A('וּ','ou')),
   pres:[J(K(a,{d:1}),A('וֹ','o'),K(b),A(TS,'e'),K(c,{z:1})),
         J(K(a,{d:1}),A('וֹ','o'),K(b),A(SE,'e'),K(c),A(SE,'e'),A('ת','t')),
         J(K(a,{d:1}),A('וֹ','o'),K(b),sv(b),K(c),A('ִים','im')),
         J(K(a,{d:1}),A('וֹ','o'),K(b),sv(b),K(c),A('וֹת','ot'))]}}

/* ---- la liste : [forme, racine, sens, niveau, n° de leçon (1ʳᵉ apparition), infinitif+translittération pour paal] ---- */
const LST=[
 ['piel','בקר','visiter','plus',14],['piel','עצב','concevoir, dessiner','plus',14],['piel','עשׁן','fumer','inter',49],
 ['piel','אבד','perdre','plus',48],['piel','פנק','gâter','plus',50],['piel','פטר','licencier','avance',1],['piel','שׁתף','partager, associer','avance',4],
 ['quad','עדכן','mettre à jour, informer','plus',20],['quad','ארגן','organiser','plus',20],['quad','תכנן','planifier','plus',20],
 ['quad','טלפן','téléphoner','plus',20],['quad','אכזב','décevoir','plus',20],['quad','צלצל','sonner','inter',18],
 ['quad','צמצם','réduire','avance',1],['quad','פרנס','subvenir aux besoins','avance',7],['quad','אפשׁר','permettre, rendre possible','avance',3],
 ['hifil','סבר','expliquer','inter',38],['hifil','זהר','prévenir, mettre en garde','plus',48],['hifil','דבק','contaminer, coller','plus',50],
 ['hifil','פסק','arrêter','plus',30],['hifil','זכר','rappeler, mentionner','inter',49],['hifil','קרב','sacrifier','avance',4],
 ['hifil','שׁלם','compléter ; faire la paix','avance',4],['hifil','שׁמד','exterminer, anéantir','avance',5],['hifil','בטח','promettre','inter',49],
 ['hifil','צלח','réussir','inter',49],['hifil','שׁקע','investir','avance',4],['hifil','פעל','mettre en marche','plus',30],
 ['hifil','סמק','rougir','plus',48],['hifil','רגע','calmer quelqu’un','inter',38],['hifil','פקד','déposer','inter',50],['hifil','שׂכר','louer (donner en location)','plus',30],
 ['nifal','בדק','être examiné','inter',26],['nifal','מכר','être vendu','inter',26],['nifal','בחר','être choisi','inter',26],
 ['nifal','פגשׁ','se retrouver, se rencontrer','inter',12],['nifal','סגר','se fermer','inter',50],['nifal','שׁבר','se casser','inter',50],
 ['nifal','נעל','être fermé à clé','plus',24],['nifal','לחץ','stresser','plus',24],['nifal','פרד','se séparer','plus',24],['nifal','רשׁם','s’inscrire','plus',24],
 ['hitpael','קבל','être reçu, accepté','inter',44],['hitpael','בשׁל','mijoter, cuire','inter',44],['hitpael','בטל','s’annuler','inter',44],
 ['hitpael','נצל','s’excuser','inter',44],['hitpael','לבשׁ','s’habiller','inter',44],['hitpael','להב','s’enthousiasmer','inter',49],
 ['hitpael','לבט','hésiter, se tâter','plus',50],['hitpael','סדר','se débrouiller, s’arranger','inter',44],['hitpael','שׁדל','s’efforcer','inter',49],
 ['hitpael','קדם','progresser','avance',6],['hitpael','קשׁר','se mettre en contact','inter',44],['hitpael','חבר','se connecter','inter',50],
 ['paal','שׂכר','louer (prendre en location)','inter',49,'לִשְׂכּוֹר','liskor','o'],['paal','משׁך','tirer, retirer','inter',50,'לִמְשׁוֹךְ','limshokh','o'],
 ['paal','רכשׁ','acquérir','avance',3,'לִרְכּוֹשׁ','lirkosh','o'],['paal','כבשׁ','conquérir','avance',5,'לִכְבּוֹשׁ','likbosh','o'],
 ['paal','גרם','causer','avance',3,'לִגְרוֹם','ligrom','o'],['paal','דחף','pousser','inter',50,'לִדְחוֹף','lidkhof','a'],
 ['paal','סחב','traîner, porter','inter',50,'לִסְחוֹב','liskhov','a'],['paal','נהג','conduire','inter',49,'לִנְהוֹג','linhog','a'],
 ['paal','נעל','fermer à clé, chausser','inter',50,'לִנְעוֹל','lin’ol','a']];
/* verbes irréguliers écrits à la main : [infinitif, tr, sens, niveau, n°, 3ᵉ m. passé, 3ᵉ f., radical, 3ᵉ pl., futur je, futur il, futur ils, réduire, présent×4 | null] */
const MAN=[
 ['לֶאֱכוֹל','le’ekhol','manger','inter',12,'אָכַל|akhal','אָכְלָה|akhla','אָכַלְ|akhal','אָכְלוּ|akhlou','אֹכַל|okhal','יֹאכַל|yokhal','יֹאכְלוּ|yokhlou',1,
  [['אוֹכֵל','okhel'],['אוֹכֶלֶת','okhelet'],['אוֹכְלִים','okhlim'],['אוֹכְלוֹת','okhlot']]],
 ['לָרֶדֶת','laredet','descendre','plus',10,'יָרַד|yarad','יָרְדָה|yarda','יָרַדְ|yarad','יָרְדוּ|yardou','אֵרֵד|ered','יֵרֵד|yered','יֵרְדוּ|yerdou',1,
  [['יוֹרֵד','yored'],['יוֹרֶדֶת','yoredet'],['יוֹרְדִים','yordim'],['יוֹרְדוֹת','yordot']]],
 ['לִפּוֹל','lipol','tomber','plus',10,'נָפַל|nafal','נָפְלָה|nafla','נָפַלְ|nafal','נָפְלוּ|naflou','אֶפֹּל|epol','יִפֹּל|yipol','יִפְּלוּ|yiplou',1,
  [['נוֹפֵל','nofel'],['נוֹפֶלֶת','nofelet'],['נוֹפְלִים','noflim'],['נוֹפְלוֹת','noflot']]],
 ['לָשִׂים','lasim','mettre','plus',4,'שָׂם|sam','שָׂמָה|sama','שַׂמְ|sam','שָׂמוּ|samou','אָשִׂים|asim','יָשִׂים|yasim','יָשִׂימוּ|yasimou',0,
  [['שָׂם','sam'],['שָׂמָה','sama'],['שָׂמִים','samim'],['שָׂמוֹת','samot']]],
 ['לִהְיוֹת','lihyot','être','inter',12,'הָיָה|haya','הָיְתָה|hayta','הָיִי|hayi','הָיוּ|hayou','אֶהְיֶה|ehye','יִהְיֶה|yihye','יִהְיוּ|yihyou',0,null]];
const BIN={piel,quad,hifil,nifal,hitpael};
let _VX=null;
/* tous les verbes supplémentaires, une seule fois : {inf,tr,fr,lv,n,pres,raw} */
window.vxAll=function(){
  if(_VX)return _VX;
  const have=new Set(CONJ_RAW.map(r=>dkey(r[0])));const out=[];
  const add=x=>{const k=dkey(x.inf);if(have.has(k))return;have.add(k);out.push(x)};
  LST.forEach(L=>{const[f,root,fr,lv,n,pinf,ptr,pt]=L;let g,inf,tr;
    if(f==='paal'){g=paal(root,pt);inf=pinf;tr=ptr}else{g=BIN[f](root);inf=g.inf[0];tr=g.inf[1]}
    add({inf,tr,fr,lv,n,pres:g.pres,raw:[inf,hl(g.p3),hl(g.p3f),hl(g.s1),hl(g.p3p),hl(g.f1),hl(g.f3),hl(g.f3p),f==='paal'||f==='nifal'&&0?1:0],f})});
  MAN.forEach(M=>add({inf:M[0],tr:M[1],fr:M[2],lv:M[3],n:M[4],pres:M[13],raw:[M[0],M[5],M[6],M[7],M[8],M[9],M[10],M[11],M[12]],f:'man'}));
  _VX=out;return out};
window.vxGen=BIN;window.vxPaal=paal;
})();
