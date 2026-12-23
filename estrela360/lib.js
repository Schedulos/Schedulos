
(function(){
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
const vnoise=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;};
const fbm=(x,y)=>{let s=0,a=.5,f=1;for(let i=0;i<5;i++){s+=a*vnoise(x*f,y*f);f*=2.03;a*=.5;}return s;};

/* ---------- ESTÂNCIA (escala local: 1 unidade ≈ 12 m) ---------- */
const VS=0.3,V0=1780;
function corridor(x,z){const d=((x-5)/58)**2+((z+10)/78)**2;return smooth(.55,1.3,d);}
function alt(x,z){
  const t=clamp((52-z)/128,0,1);
  let a=1851+135*Math.pow(t,1.05);
  a+=9*Math.exp(-(((x+4)**2)+((z+80)**2))/420);
  if(z>52)a=1851-(z-52)*0.18;
  const sz=smooth(75,30,z);
  a+=55*smooth(-40,-100,x)*sz;
  a-=70*smooth(55,110,x)*sz;
  if(z<-88)a-=0.045*(-z-88)**2;
  const k=corridor(x,z),flat=1-.85*smooth(55,75,z);
  const amp=(1.2+20*k)*flat;
  const n=fbm(x*.045+10,z*.045+3)-.5,r=fbm(x*.09+40,z*.09+7),big=fbm(x*.02+5,z*.02+9)-.5;
  a+=amp*n*2+k*9*r*flat+k*34*big*flat;
  const f=smooth(.8,1,Math.max(Math.abs(x),Math.abs(z))/130);
  return a*(1-f)+1735*f;
}
const yAt=(x,z)=>(alt(x,z)-V0)*VS;
const GEO={
  pistas:{
    ini:[[10,44],[16,50],[24,54],[30,58]],
    base:[[12,52],[2,58],[-12,62],[-26,60]],
    lagoa:[[-38,-18],[-30,-4],[-26,14],[-20,32],[-16,46],[-10,56]],
    pan:[[0,-68],[-12,-56],[-24,-44],[-34,-30],[-38,-18]],
    viriato:[[-10,-72],[-22,-60],[-30,-46],[-34,-30],[-38,-18]],
    torre:[[6,-72],[4,-54],[10,-38],[4,-22],[8,-4],[18,14],[24,32],[30,52]],
    estadio:[[-6,-70],[-8,-52],[-2,-34],[-10,-16],[-4,2],[0,22],[8,38],[12,52]],
    covao:[[-34,2],[-40,18],[-44,34],[-38,50]],
    muro:[[20,-72],[30,-58],[20,-44],[32,-30],[22,-14],[34,2],[38,22],[46,40],[50,52]]
  },
  lifts:{L1:{a:[66,50],b:[34,-68]},L2:{a:[-20,50],b:[-40,-18]},L3:{a:[-58,46],b:[-44,4]},L4:{a:[32,60],b:[14,44]}},
  pois:{base:[40,63],summit:[-4,-80],p1:[-8,80],p2:[52,82],park:[-12,20],trenos:[-50,70]},
  road:[[-110,96],[-70,92],[-20,88],[20,86],[60,88],[110,78]],
  roadTop:[[-20,88],[-62,72],[-76,34],[-70,-18],[-54,-58],[-26,-84],[-10,-86]]
};
function polyLen(pts){let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return L;}

/* ---------- SERRA INTEIRA (km, origem na Torre) ---------- */
const LON0=-7.6122,LAT0=40.3217,KX=84.7,KY=111.1;
const proj=(lon,lat)=>[(lon-LON0)*KX,-(lat-LAT0)*KY];
const hav=(a,b)=>{const r=Math.PI/180,dl=(b[0]-a[0])*r,dp=(b[1]-a[1])*r;const h=Math.sin(dp/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin(dl/2)**2;return 12742*Math.asin(Math.sqrt(h));};
// [id, nome, lon, lat, altitude, tipo]
const PLACES=[
  ['covilha','Covilhã',-7.5040,40.2810,700,'cidade'],
  ['guarda','Guarda',-7.2670,40.5380,1056,'cidade'],
  ['seia','Seia',-7.7010,40.4180,530,'cidade'],
  ['gouveia','Gouveia',-7.5930,40.4900,650,'vila'],
  ['manteigas','Manteigas',-7.5380,40.4010,750,'vila'],
  ['belmonte','Belmonte',-7.3500,40.3590,500,'vila'],
  ['celorico','Celorico da Beira',-7.3980,40.6370,560,'vila'],
  ['fornos','Fornos de Algodres',-7.5400,40.6230,540,'vila'],
  ['oliveira','Oliveira do Hospital',-7.8590,40.3600,420,'vila'],
  ['unhais','Unhais da Serra',-7.5850,40.2840,680,'aldeia'],
  ['sabugueiro','Sabugueiro',-7.6880,40.3830,1050,'aldeia'],
  ['penhassaude','Penhas da Saúde',-7.5650,40.3197,1500,'estancia'],
  ['penhasdouradas','Penhas Douradas',-7.5920,40.4045,1500,'estancia']
];
const PEAKS=[
  ['torre','Torre',-7.6122,40.3217,1993],
  ['cmagro','Cântaro Magro',-7.5985,40.3350,1928],
  ['cgordo','Cântaro Gordo',-7.6075,40.3395,1875]
];
const WATER=[['lagoa','Lagoa Comprida',-7.6430,40.3605,1600]];
const STAYS_LL={
  pousada:[-7.5685,40.3205],hotelserra:[-7.5640,40.3188],hostel:[-7.5600,40.3215],nave:[-7.5655,40.3170],carqueijais:[-7.5470,40.3010],vilagale:[-7.5420,40.3950]
};
const ESTANCIA=[-7.6105,40.3225];
const ROADS=[
  {id:'en339',n:'EN339',t:'nacional',pts:[[-7.5040,40.2810],[-7.5250,40.2920],[-7.5450,40.3050],[-7.5650,40.3197],[-7.5850,40.3225],[-7.6105,40.3225],[-7.6250,40.3350],[-7.6450,40.3520],[-7.6680,40.3680],[-7.6880,40.3830],[-7.6930,40.4000],[-7.7010,40.4180]]},
  {id:'penhas',n:'Estrada Penhas Douradas',t:'local',pts:[[-7.5380,40.4010],[-7.5600,40.3970],[-7.5920,40.4045],[-7.6000,40.3850],[-7.6060,40.3600],[-7.6100,40.3380],[-7.6105,40.3225]]},
  {id:'covaoRd',n:'Estrada do Covão d\'Ametade',t:'local',pts:[[-7.5380,40.4010],[-7.5520,40.3800],[-7.5645,40.3620],[-7.5700,40.3465]]},
  {id:'n232',n:'N232',t:'nacional',pts:[[-7.5380,40.4010],[-7.4950,40.4350],[-7.4400,40.4800],[-7.3500,40.5150],[-7.2670,40.5380]]},
  {id:'en17',n:'EN17',t:'nacional',pts:[[-7.8590,40.3600],[-7.7900,40.3950],[-7.7010,40.4180],[-7.6600,40.4550],[-7.5930,40.4900],[-7.5700,40.5550],[-7.5400,40.6230],[-7.4700,40.6300],[-7.3980,40.6370]]},
  {id:'a23',n:'A23',t:'autoestrada',pts:[[-7.5040,40.2810],[-7.4400,40.3050],[-7.3550,40.3450],[-7.3200,40.4300],[-7.3000,40.4700],[-7.2670,40.5380]]},
  {id:'a25',n:'A25',t:'autoestrada',pts:[[-7.7500,40.6700],[-7.5500,40.6600],[-7.3980,40.6370],[-7.3300,40.6000],[-7.2670,40.5380]]},
  {id:'unhaisRd',n:'Covilhã – Unhais',t:'local',pts:[[-7.5040,40.2810],[-7.5450,40.2830],[-7.5850,40.2840],[-7.6000,40.3000]]},
  {id:'belmonteRd',n:'Covilhã – Belmonte',t:'local',pts:[[-7.5040,40.2810],[-7.4500,40.3300],[-7.3500,40.3590]]}
];
const ROUTES={
  covilha:{n:'Covilhã → Estância',roads:[['en339',0,5]]},
  seia:{n:'Seia → Estância',roads:[['en339',11,5]]},
  manteigas:{n:'Manteigas → Estância',roads:[['penhas',0,6]]},
  guarda:{n:'Guarda → Estância',roads:[['n232',4,0],['penhas',0,6]]}
};
window.EST={clamp,smooth,fbm,vnoise,alt,yAt,corridor,GEO,polyLen,VS,V0,proj,hav,PLACES,PEAKS,WATER,STAYS_LL,ESTANCIA,ROADS,ROUTES,LON0,LAT0};
})();

window.openUrl=function(u){const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();a.remove();};
