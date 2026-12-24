/* ============ CÉREBRO · previsão, astronomia, índices, neve, regras da estância, pedidos em linguagem natural ============
   Tudo é calculado a partir da previsão Open-Meteo para a Torre (1.993 m). Sem rede usa a última cópia
   guardada ou a previsão embutida (SNAP), sempre com a hora a que foi obtida. */
(function(){
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const H=36e5,D=864e5,LAT=40.3217,LON=-7.6122,RAD=Math.PI/180;
const n=(s,k)=>s.split(',').map(v=>v===''?null:+v*(k||1));

/* ---------- previsão embutida (real, Open-Meteo, 23 dez 2026 22:50) ---------- */
const SNAP={at:Date.UTC(2026,11,23,22,50),t0:1797984000000,step:3,
WD:[358,8,16,41,49,53,62,66,60,56,46,41,90,119,99,102,101,102,104,117,131,125,117,138,157,189,229,270,304,306,310,330,344,353,347,360,21,30,32,41,39,34,38,48,53,54,63,75,124,138,164,252,236,264,315,279,283,286,292,290,292,318,330,331,328,325,324,320,318,320,322,325,326,325,324,325,325,322,319,324,329,329,323,308,296,293,292,293,296,300,304,304,303,304,306,304],
T:n('13,24,30,47,68,66,49,48,52,53,46,54,113,99,74,59,45,44,43,49,89,83,60,60,69,66,64,52,88,95,64,52,45,34,27,38,54,53,23,20,11,18,10,13,29,34,4,-5,-9,-7,-5,-1,34,32,3,1,-4,-11,-10,2,14,-9,-30,-37,-43,-52,-58,-47,-36,-35,-39,-48,-57,-58,-54,-41,-30,-34,-44,-52,-57,-53,-43,-30,-17,-9,-2,8,17,23,27,29,29,25,20,21',.1),
RH:n('77,80,83,68,64,59,47,49,38,36,41,31,33,68,39,19,21,23,26,30,27,38,27,22,18,17,19,22,32,31,17,24,47,91,71,36,65,44,66,63,66,66,70,70,66,63,78,85,83,63,64,60,51,66,87,72,56,55,88,95,88,75,86,86,90,97,96,90,86,90,96,97,98,99,97,86,79,87,99,100,98,97,95,95,96,98,100,100,100,100,100,100,100,100,100,100'),
P:n('0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,39,0,2,2,2,0,0,0,0,9,9,3,3,0,0,0,0,3,3,0,0,0,0,0,0,33,33,99,99,99,99,99,99,75,75,81',.1),
SN:null,SD:0,
V:n('530,196,151,211,632,663,599,598,659,690,663,205,689,691,660,761,759,761,762,760,759,761,760,759,759,759,759,757,757,760,93,763,690,211,62,167,644,649,161,350,537,368,490,534,662,115,127,308,581,582,401,624,683,656,628,630,632,636,640,362,84,44,3,3,3,3,2,7,12,7,3,3,4,25,45,99,153,80,7,8,9,36,64,40,17,11,5,7,9,8,8,6,4,5,6,12',.1),
W:n('26,24,19,13,13,13,13,14,16,14,10,7,3,4,4,6,7,6,6,7,9,8,4,4,3,2,4,6,6,7,10,11,16,18,17,14,12,12,15,17,21,22,21,22,24,18,13,10,4,4,3,1,3,3,4,4,6,9,11,15,15,21,17,15,15,15,15,15,16,17,18,15,13,12,13,14,15,13,10,9,9,10,11,12,14,15,17,18,18,18,18,20,23,23,22,20'),
G:n('99,101,87,70,62,58,53,54,57,55,46,32,21,15,15,17,22,23,27,29,34,33,26,17,16,12,10,17,22,30,35,37,40,60,64,60,55,54,61,69,84,89,86,92,103,85,48,31,16,13,7,5,9,10,11,18,25,42,55,58,55,76,72,64,69,73,75,77,80,83,86,88,87,79,70,70,73,72,70,67,64,60,57,59,63,70,77,83,89,94,97,101,103,104,104,103'),
C:n('36,39,72,100,96,85,32,34,95,32,22,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,0,0,100,100,96,24,100,37,92,100,100,8,0,14,40,75,10,18,39,20,68,78,87,85,98,100,100,99,95,100,100,65,76,79,65,81,100,100,100,100,100,100,100,100,100,100,100,100,100,100,85,73,85,100,100,100,100,100,100,100,100,100,100,100,100,100,100'),
C9:n('0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,0,0,0,0,0,11,0,0,0,14,49,17,0,0,1,1,4,24,4,1,1,2,2,2,2,9,2,0,0,0,0,0,1,5,1,0,0,0,0,0,0,0,0,0,0,0,3'),
C85:n('0,4,11,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,34,0,0,0,0,0,0,0,0,0,0,1,0,4,0,0,0,0,0,0,11,0,0,0,0,45,100,58,27,34,4,7,10,100,39,27,11,8,2,2,1,13,2,5,1,1,0,0,0,0,0,2,1,0,0,0,0,0,1,2,5,5,8'),
C8:n('21,26,21,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,100,61,38,0,9,44,54,97,36,12,50,1,0,0,0,0,0,1,8,0,0,0,0,0,0,0,0,0,0,0,0,0,2,8,71,24,2'),
C7:n('0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,100,0,0,0,0,0,0,0,3,22,4,0,0,0,2,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,4,1,0,4,6,0')};

/* ---------- pedido em direto ---------- */
const VARS='temperature_2m,relative_humidity_2m,precipitation,snowfall,snow_depth,visibility,wind_speed_10m,wind_gusts_10m,wind_direction_10m,cloud_cover,cloud_cover_900hPa,cloud_cover_850hPa,cloud_cover_800hPa,cloud_cover_700hPa';
const URL_=`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&elevation=1993&hourly=${VARS}&forecast_days=14&temporal_resolution=hourly_3&timezone=GMT&timeformat=unixtime`;
async function fetchLive(){const c=new AbortController(),to=setTimeout(()=>c.abort(),8000);try{const r=await fetch(URL_,{signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);const h=(await r.json()).hourly;
  return {at:Date.now(),t0:h.time[0]*1000,step:(h.time[1]-h.time[0])/3600,T:h.temperature_2m,RH:h.relative_humidity_2m,P:h.precipitation,SN:h.snowfall,SD:h.snow_depth[0]||0,V:h.visibility.map(v=>v==null?null:v/1000),W:h.wind_speed_10m,G:h.wind_gusts_10m,WD:h.wind_direction_10m||null,C:h.cloud_cover,C9:h.cloud_cover_900hPa,C85:h.cloud_cover_850hPa,C8:h.cloud_cover_800hPa,C7:h.cloud_cover_700hPa};}finally{clearTimeout(to);}}

/* ---------- astronomia ---------- */
function sunPos(ms,lat,lon){lat=lat==null?LAT:lat;lon=lon==null?LON:lon;const d=ms/D-10957.5;const g=(357.529+.98560028*d)*RAD,q=280.459+.98564736*d,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*RAD,e=23.439*RAD;
  return eq2h(Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),Math.asin(Math.sin(e)*Math.sin(L)),d,lat,lon);}
function eq2h(ra,dec,d,lat,lon){const ha=((280.46061837+360.98564736629*d+lon)%360)*RAD-ra,la=lat*RAD;const el=Math.asin(Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(ha));
  let az=Math.atan2(-Math.sin(ha),Math.tan(dec)*Math.cos(la)-Math.sin(la)*Math.cos(ha))/RAD;return {az:(az+360)%360,el:el/RAD};}
function moonPos(ms){const d=ms/D-10957.5;const L=(218.316+13.176396*d)*RAD,M=(134.963+13.064993*d)*RAD,F=(93.272+13.22935*d)*RAD,l=L+6.289*RAD*Math.sin(M),b=5.128*RAD*Math.sin(F),e=23.439*RAD;
  const ra=Math.atan2(Math.sin(l)*Math.cos(e)-Math.tan(b)*Math.sin(e),Math.cos(l)),dec=Math.asin(Math.sin(b)*Math.cos(e)+Math.cos(b)*Math.sin(e)*Math.sin(l));return eq2h(ra,dec,d,LAT,LON);}
function moonIll(ms){const p=(((ms-Date.UTC(2000,0,6,18,14))/D/29.530588853)%1+1)%1;return {p,k:(1-Math.cos(2*Math.PI*p))/2,n:['Lua nova','Crescente','Quarto crescente','Crescente gibosa','Lua cheia','Minguante gibosa','Quarto minguante','Minguante'][Math.floor(p*8+.5)%8]};}
const day0=ms=>{const d=new Date(ms);d.setHours(0,0,0,0);return d.getTime();};
const addDays=(ms,k)=>{const d=new Date(ms);d.setDate(d.getDate()+k);return d.getTime();};
const sunCache={};
function sunTimes(d0){if(sunCache[d0])return sunCache[d0];const o={};const root=(a,b,h,up)=>{for(let i=0;i<22;i++){const m=(a+b)/2;(sunPos(m).el>h)===up?b=m:a=m;}return (a+b)/2;};
  const noon=d0+12.5*H;o.rise=root(d0+3*H,noon,-.83,true);o.set=root(noon,d0+22.5*H,-.83,false);o.dark=root(noon,d0+23.5*H,-12,false);return sunCache[d0]=o;}

/* ---------- física simples ---------- */
const wetBulb=(T,R)=>T*Math.atan(.151977*Math.sqrt(R+8.313659))+Math.atan(T+R)-Math.atan(R-1.676331)+.00391838*Math.pow(R,1.5)*Math.atan(.023101*R)-4.686035;
const chill=(T,w)=>T<=10&&w>4.8?Math.min(T,13.12+.6215*T-11.37*Math.pow(w,.16)+.3965*T*Math.pow(w,.16)):T;

/* ---------- constrói a série horária ---------- */
const mixA=(a,b,f)=>{if(a==null)a=b==null?0:b;if(b==null)b=a;return (a+(((b-a+540)%360)-180)*f+360)%360;};
const ROSE=['norte','nordeste','leste','sudeste','sul','sudoeste','oeste','noroeste'];const rose=d=>ROSE[Math.round(d/45)%8];
function build(raw,kind){const h=[],N=raw.T.length,st=raw.step;let base=(raw.SD||0)*100,line=base>1?1700:2150;
  const ip=(a,i,f)=>{const x=a[i],y=a[Math.min(N-1,i+1)];return x==null?(y==null?0:y):y==null?x:x+(y-x)*f;};
  for(let i=0;i<N-1;i++)for(let s=0;s<st;s++){const f=s/st,ms=raw.t0+(i*st+s)*H;const T=ip(raw.T,i,f),RH=ip(raw.RH,i,f),P=(raw.P[i+1]||0)/st;
    const fr=clamp((1.2-T)/1.7,0,1),sn=Math.max(P*.7*fr,raw.SN?(raw.SN[i+1]||0)/st:0),w=ip(raw.W,i,f);
    base=Math.max(0,base+sn-Math.max(0,T)*.083);if(sn>.02)line=Math.min(line,clamp(1993-(1-T)/.0065,900,2050));line=Math.min(2150,line+Math.max(0,T)*3+(base<=0?40:0));
    const o={ms,T,RH,P,sn,base,line,vis:ip(raw.V,i,f),w,g:ip(raw.G,i,f),cc:ip(raw.C,i,f),c9:ip(raw.C9,i,f),c85:ip(raw.C85,i,f),c8:ip(raw.C8,i,f),c7:ip(raw.C7,i,f)};
    o.wd=raw.WD?mixA(raw.WD[i],raw.WD[Math.min(N-1,i+1)],f):null;
    o.tw=wetBulb(T,RH);o.feel=chill(T,w);const s0=sunPos(ms);o.el=s0.el;o.az=s0.az;
    o.inC=Math.max(1-sm(.4,2.5,o.vis),sm(55,95,o.c8)*(1-sm(6,20,o.vis)));
    o.sea=clamp(sm(18,60,Math.max(o.c9,o.c85))*(1-sm(20,70,Math.max(o.c8,o.c7)))*sm(4,14,o.vis),0,1);
    h.push(o);}
  return {at:raw.at,kind,h,t0:h[0].ms,t1:h[h.length-1].ms};}
const at=(F,ms)=>F.h[clamp(Math.round((ms-F.t0)/H),0,F.h.length-1)];

/* ---------- índices por atividade (0–100) ---------- */
const f1=x=>(Math.round(x*10)/10).toString().replace('.',',');
const ACT={
 ski:{n:'Ski',i:'ski',from:9,to:16,win:4,q:'Esquiar'},
 vista:{n:'Vista',i:'telescope',from:7,to:18,win:3,q:'Ver longe'},
 nuvens:{n:'Mar de nuvens',i:'cloud',from:6,to:18,win:2,q:'Mar de nuvens'},
 estrelas:{n:'Estrelas',i:'star',from:18,to:26,win:3,q:'Céu noturno'},
 trilho:{n:'Caminhar',i:'hiker',from:8,to:17,win:4,q:'Caminhar'}};
function factors(a,o,x){x=x||{};const L=[];const p=(k,f,t)=>L.push({k,f:clamp(f,0,1),t});
  if(a==='ski'){const b=x.open===true?1:x.open===false?0:sm(8,30,o.base);
    p('neve',b,x.open===false?'Estância fechada':b>.6?'Base de neve suficiente':'Sem base de neve ('+Math.round(o.base)+' cm)');
    p('vento',1-sm(48,85,o.g),'Rajadas de '+Math.round(o.g)+' km/h'+(o.g>60?': telecadeira em risco':''));p('vis',sm(.15,1.6,o.vis),'Visibilidade '+(o.vis<1?Math.round(o.vis*1000)+' m':Math.round(o.vis)+' km'));
    p('temp',1-sm(5,12,o.T)*.7-sm(-10,-20,o.feel)*.5,Math.round(o.T)+' °C');p('chuva',1-sm(.2,1.5,o.P-o.sn),o.P-o.sn>.2?'Chuva':'Sem chuva');}
  else if(a==='vista'){p('luz',o.el>-1?1:0,'Com luz');p('vis',sm(4,48,o.vis)*(1-o.inC),o.inC>.6?'Torre dentro da nuvem':'Vê-se até '+Math.round(o.vis)+' km');p('nuvem',1-.45*(o.cc/100),o.cc<20?'Céu limpo':o.cc<65?'Algumas nuvens':'Céu encoberto');p('vento',1-sm(60,105,o.g)*.8,'Rajadas de '+Math.round(o.g)+' km/h');}
  else if(a==='nuvens'){p('luz',o.el>-6?1:0,'Com luz');p('camada',o.sea,o.sea>.45?'Nuvens abaixo da Torre':o.inC>.6?'Torre dentro da nuvem':'Vales sem camada de nuvens');p('vento',1-sm(60,105,o.g)*.6,'Rajadas de '+Math.round(o.g)+' km/h');}
  else if(a==='estrelas'){const m=moonIll(o.ms),mp=moonPos(o.ms);const up=sm(-2,18,mp.el),ab=o.sea>.4?Math.max(o.c8,o.c7):o.cc;
    p('noite',sm(-8,-14,o.el),'Noite');p('ceu',1-sm(12,75,ab),ab<20?'Céu limpo':ab<60?'Nuvens a passar':'Céu tapado');p('lua',1-.72*m.k*up,m.n+(up>.2?' no céu ('+Math.round(m.k*100)+'%)':' já baixa'));p('vento',1-sm(35,80,o.g)*.8,'Rajadas de '+Math.round(o.g)+' km/h');p('nevoa',1-o.inC,o.inC>.5?'Nevoeiro na Torre':'Ar limpo');}
  else{p('luz',o.el>0?1:0,'Com luz');p('chuva',1-sm(.15,1.6,o.P),o.P>.2?(o.sn>o.P*.4?'Neve a cair':'Chuva'):'Sem chuva');p('vento',1-sm(45,88,o.g),'Rajadas de '+Math.round(o.g)+' km/h');p('vis',sm(.2,3,o.vis),o.vis<1.5?'Nevoeiro cerrado':'Boa visibilidade');p('temp',sm(-14,1,o.feel)*(1-sm(25,33,o.T)),'Sente-se '+Math.round(o.feel)+' °C');}
  return L;}
const score=(a,o,x)=>Math.round(100*factors(a,o,x).reduce((s,f)=>s*f.f,1));
function day(F,a,d0,x){const A=ACT[a],hs=[];for(let k=A.from;k<=A.to;k++){const ms=d0+k*H;if(ms<F.t0||ms>F.t1)continue;hs.push(at(F,ms));}
  if(hs.length<A.win)return null;const sc=hs.map(o=>score(a,o,x)),tb=hs.map(o=>factors(a,o,x).reduce((s,f)=>s+f.f,0)*.02);let bi=0,bv=-1;for(let i=0;i+A.win<=hs.length;i++){let s=0;for(let j=0;j<A.win;j++)s+=sc[i+j]+tb[i+j];if(s>bv){bv=s;bi=i;}}
  const mid=hs[bi+Math.floor(A.win/2)],fs=factors(a,mid,x).slice().sort((p,q)=>p.f-q.f);
  return {a,d0,s:Math.round(sc.slice(bi,bi+A.win).reduce((p,c)=>p+c,0)/A.win),from:hs[bi].ms,to:hs[bi+A.win-1].ms+H,mid,fs,worst:fs[0],hs,sc};}
const lvl=s=>s>=75?['Vai mesmo','#2DD4BF']:s>=50?['Vale a pena','#38BDF8']:s>=25?['Assim-assim','#F59E0B']:['Não compensa','#7c8894'];
function days(F,now){const o=[],a=day0(now||Date.now());for(let i=0;i<14;i++){const d=addDays(a,i);if(d+16*H>F.t1)break;if(d+18*H<F.t0)continue;o.push(d);}return o;}
function best(F,a,x,now){let b=null;days(F,now).forEach(d=>{const r=day(F,a,d,x);if(r&&r.to>(now||Date.now())&&(!b||r.s>b.s))b=r;});return b;}

/* ---------- neve: janelas para os canhões + queda natural ---------- */
function snowOutlook(F,now){now=now||Date.now();const w=[];let c=null,sum=0,cold=0;F.h.forEach(o=>{if(o.ms<now-H)return;sum+=o.sn;if(o.tw<=-2){cold++;if(!c||o.ms-c.to>3*H){c={from:o.ms,to:o.ms+H,h:1,min:o.tw};w.push(c);}else{c.to=o.ms+H;c.h++;c.min=Math.min(c.min,o.tw);}}});
  const now0=at(F,now);return {w:w.filter(x=>x.h>=3),sum,cold,base:now0.base,end:F.h[F.h.length-1].base};}

/* ---------- estado contínuo para o gémeo digital ---------- */
function twin(F,ms){const x=clamp((ms-F.t0)/H,0,F.h.length-1.001),i=Math.floor(x),f=x-i,a=F.h[i],b=F.h[i+1],o={ms};['T','RH','P','sn','base','line','vis','w','g','cc','c9','c85','c8','sea','inC','feel'].forEach(k=>o[k]=a[k]+(b[k]-a[k])*f);
  o.wd=a.wd==null?null:mixA(a.wd,b.wd,f);
  const s=sunPos(ms),m=moonPos(ms);o.el=s.el;o.az=s.az;o.mel=m.el;o.maz=m.az;o.mk=moonIll(ms).k;const lw=o.c9+o.c85;o.seaAlt=lw>1?(o.c9*1000+o.c85*1450)/lw:1300;o.rain=Math.max(0,o.P-o.sn);return o;}

/* ---------- eventos para a máquina do tempo ---------- */
function events(F,now){now=now||Date.now();const e=[];const ds=days(F,now);const nx=(k,l,ms)=>{if(ms&&ms>now&&ms<F.t1)e.push({k,l,ms});};
  for(const d of ds){const s=sunTimes(d);if(s.rise>now&&at(F,s.rise).inC<.5){nx('sunrise','Nascer do sol',s.rise+.3*H);break;}}
  for(const d of ds){const s=sunTimes(d);if(s.set>now&&at(F,s.set).inC<.5&&at(F,s.set).cc<90){nx('sunrise','Pôr do sol',s.set-.35*H);break;}}
  const v=best(F,'vista',null,now);if(v&&v.s>=45)nx('telescope','Vista mais longe',v.mid.ms);
  const m=F.h.find(o=>o.ms>now&&o.sea>.45&&o.el>-4);if(m)nx('cloud','Mar de nuvens',m.ms);
  const sn=F.h.find(o=>o.ms>now&&o.sn>.05);if(sn)nx('snow','Primeira neve',sn.ms);
  const g=F.h.filter(o=>o.ms>now).reduce((a,b)=>!a||b.g>a.g?b:a,null);if(g&&g.g>70)nx('wind','Pico de vento',g.ms);
  return e.sort((a,b)=>a.ms-b.ms);}

/* ---------- regras oficiais da estância (site, consultado em 23 dez 2026) ---------- */
const RULE={passA:30,passC:20,packA:60,packC:50,aula:55,cap:[400,750],minAge:4,adult:12,ahead:14,slots:['10:00','11:00','12:00','14:00','15:00']};
const iso=ms=>{const d=new Date(ms);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const fromIso=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).getTime();};
const deadline=d0=>addDays(d0,-1)+9*H;
const canBook=(d0,now)=>now<deadline(d0)&&d0<=addDays(day0(now),RULE.ahead);
const validUntil=now=>{const d=new Date(now);const y=d.getMonth()>=4?d.getFullYear()+1:d.getFullYear();return new Date(y+1,3,30).getTime();};
const pairOk=(a,b)=>{const lo=Math.min(a.age,b.age),hi=Math.max(a.age,b.age);if(lo<9&&hi>=18)return 'menores de 9 anos não têm aula com adultos';if(lo<8&&hi<18&&hi-lo>3)return 'menores de 8 anos só com crianças até 3 anos de diferença';return null;};
function lessonGroups(P){const g=[],why=new Set();P.filter(p=>p.aula&&p.age>=RULE.minAge).sort((a,b)=>a.age-b.age).forEach(p=>{
    const same=g.filter(x=>x.mod===p.mod&&x.lvl===p.lvl);if(!same.length&&g.length)why.add('níveis ou modalidades diferentes ficam em aulas separadas');
    const t=same.find(x=>!x.m.some(q=>{const r=pairOk(p,q);if(r)why.add(r);return r;}));t?t.m.push(p):g.push({mod:p.mod,lvl:p.lvl,m:[p]});});return {g,why:[...why]};}
function quote(P){const L=[];let t=0;const ok=P.filter(p=>p.age>=RULE.minAge);const c=(k,l,p,f)=>{const q=ok.filter(f).length;if(q){L.push({k,l,q,p,t:q*p});t+=q*p;}};
  c('packA','Pack equipamento + passe, adulto',RULE.packA,p=>p.rent&&p.age>=RULE.adult);c('packC','Pack equipamento + passe, criança',RULE.packC,p=>p.rent&&p.age<RULE.adult);
  c('passA','Passe diário, adulto',RULE.passA,p=>!p.rent&&p.age>=RULE.adult);c('passC','Passe diário, criança',RULE.passC,p=>!p.rent&&p.age<RULE.adult);c('aula','Aula de 55 minutos',RULE.aula,p=>p.aula);return {L,t};}

/* ---------- código vivo (muda a cada 30 s) ---------- */
const AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function live(key,ms){const s=key+'|'+Math.floor((ms||Date.now())/3e4);let a=2166136261,b=5381;for(let i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619);b=Math.imul(b,33)^s.charCodeAt(i);}a^=b>>>3;let o='';for(let i=0;i<6;i++){o+=AB[(a>>>(i*5))&31];}return o.slice(0,3)+'-'+o.slice(3);}
const rid=k=>{let o='';for(let i=0;i<k;i++)o+=AB[Math.floor(Math.random()*32)];return o;};

/* ---------- origens: distância e tempo de condução até à Torre (OSRM sobre OpenStreetMap, sem trânsito) e subida mais direta ---------- */
const CITY=[['lisboa','Lisboa',299,215,'covilha'],['porto','Porto',191,150,'seia'],['coimbra','Coimbra',116,110,'seia'],['braga','Braga',241,185,'seia'],['aveiro','Aveiro',147,120,'seia'],['viseu','Viseu',73,70,'seia'],['guarda','Guarda',60,65,'manteigas'],['covilha','Covilhã',21,30,'covilha'],['castelo branco','Castelo Branco',78,75,'covilha'],['fundao','Fundão',43,50,'covilha'],['seia','Seia',29,30,'seia'],['manteigas','Manteigas',22,30,'manteigas'],['gouveia','Gouveia',37,40,'seia'],['leiria','Leiria',185,150,'seia'],['santarem','Santarém',231,170,'covilha'],['evora','Évora',268,210,'covilha'],['setubal','Setúbal',333,235,'covilha'],['faro','Faro',537,365,'covilha'],['salamanca','Salamanca',225,170,'manteigas'],['madrid','Madrid',436,315,'covilha'],['caceres','Cáceres',203,200,'covilha'],['vila real','Vila Real',166,135,'seia'],['figueira da foz','Figueira da Foz',152,130,'seia']];

/* ---------- as três subidas à Torre: perfil real (EU-DEM 25 m ao longo da estrada, 56 pontos) ---------- */
const PROF={
 covilha:{n:'Covilhã',v:'EN339',km:20.6,min:27,m:[[0,'Covilhã',1],[27,'Penhas da Saúde',1],[35,'Piornos',1],[38,'Nave de Santo António'],[50,'Covão do Boi'],[55,'Torre',1]],a:[685,704,738,787,785,828,863,899,908,937,983,1020,1055,1096,1137,1169,1203,1247,1274,1286,1313,1327,1348,1365,1395,1438,1450,1488,1512,1533,1550,1565,1577,1597,1610,1597,1583,1561,1544,1587,1595,1633,1626,1630,1686,1727,1770,1774,1818,1839,1880,1877,1936,1956,1985,1989]},
 seia:{n:'Seia',v:'EN339',km:29,min:28,m:[[0,'Seia',1],[20,'Sabugueiro',1],[34,'Lagoa Comprida',1],[55,'Torre',1]],a:[1989,1958,1927,1908,1871,1845,1846,1862,1871,1846,1845,1838,1812,1787,1754,1729,1670,1653,1615,1580,1581,1589,1522,1498,1499,1472,1415,1376,1319,1276,1236,1192,1147,1092,1056,1051,1093,1116,1107,1115,1059,1027,994,975,939,898,865,823,771,742,684,646,612,569,535,557].reverse()},
 manteigas:{n:'Manteigas',v:'N338',km:22,min:27,m:[[0,'Manteigas',1],[29,'Covão d’Ametade',1],[37,'Piornos',1],[39,'Nave de Santo António'],[50,'Covão do Boi'],[55,'Torre',1]],a:[771,779,773,754,793,785,813,817,848,883,909,939,967,999,1028,1052,1074,1104,1151,1168,1171,1211,1261,1294,1310,1297,1309,1388,1394,1415,1444,1445,1483,1486,1519,1549,1568,1593,1563,1547,1557,1568,1625,1624,1630,1685,1720,1759,1792,1828,1877,1875,1928,1954,1984,1989]}};
const RLV=[['Livre','#2DD4BF'],['Piso molhado','#38BDF8'],['Gelo possível','#F59E0B'],['Neve na estrada','#F4F7FA'],['Corte provável','#f87171']];
/* estado da estrada por altitude, a uma hora. Estimativa a partir da previsão, antes da limpeza de neve. */
function road(F,id,ms){const R=PROF[id],i0=clamp(Math.round((ms-F.t0)/H),0,F.h.length-1),x=F.h[i0],past=F.h.slice(Math.max(0,i0-9),i0+1),tw=twin(F,ms),inv=x.sea>.4,clear=1-x.cc/100,rad=tw.el<7?clear*2.2:0,stab=clear*(1-sm(10,38,x.w))*(1-sm(2,20,tw.el)),lp=.0065*(1-.78*stab); /* noites limpas e calmas: os vales arrefecem e o ar quase não esfria a subir */
  const L=R.a.map((a,i)=>{const dT=(1993-a)*.0065,T=x.T+(1993-a)*lp-(inv&&a<tw.seaAlt?2.5*x.sea:0),Ts=T-rad;let sn=0,wet=0,r3=0;past.forEach((h,k)=>{if(h.T+dT<=.8)sn+=h.P;else{wet+=h.P;if(k>=past.length-3)r3+=h.P;}});
    const w=wet>.3||sn>.1||(x.base>2&&a>x.line-80)||(x.inC>.5&&a>1500&&T<0);const lv=sn>=6||(x.g>115&&a>1700&&sn>.3)?4:sn>=.6?3:Ts<=.3&&w?2:r3>.3?1:0;return {i,k:R.km*i/55,a,T,lv,fog:(x.inC>.5&&a>1650)||(inv&&Math.abs(a-tw.seaAlt)<130)};});
  /* ilhas de 1 ou 2 pontos juntam-se ao troço anterior */
  for(let i=1;i<55;i++)if(L[i].lv!==L[i-1].lv){let j=i;while(j<56&&L[j].lv===L[i].lv)j++;if(j-i<3&&j<56&&L[j].lv>=L[i-1].lv&&L[i].lv<L[i-1].lv)for(let q=i;q<j;q++)L[q].lv=L[i-1].lv;}
  const S=[];L.forEach(p=>{const l=S[S.length-1];if(l&&l.lv===p.lv)l.b=p.i;else S.push({lv:p.lv,s:p.i,b:p.i});});
  const mx=Math.max(...L.map(p=>p.lv)),fi=L.findIndex(p=>p.lv===mx),ex=Math.round(R.min*L.reduce((s,p)=>s+[0,.05,.35,.8,1.3][p.lv]+(p.fog?.25:0),0)/56/5)*5;
  return {id,R,ms,L,S,mx,fi,x,tw,zero:1993+x.T/lp,wind:x.g,fog:L.some(p=>p.fog),extra:ex,min:R.min+ex};}
function where(R,i){let p=R.m[0];R.m.forEach(q=>{if(q[0]<=i+1)p=q;});const nx=R.m.find(q=>q[0]>i+1);return {p,nx,at:Math.abs(p[0]-i)<=2};}
const ART={'Covilhã':'da','Penhas da Saúde':'das','Piornos':'dos','Nave de Santo António':'da','Covão do Boi':'do','Torre':'da','Seia':'de','Sabugueiro':'do','Lagoa Comprida':'da','Manteigas':'de','Covão d’Ametade':'do'};
const ARD={da:'à',das:'às',dos:'aos',do:'ao',de:'a'};
function roadSay(r){if(r.mx===0)return r.fog?'Piso livre, com nevoeiro no alto':'Estrada livre até à Torre';if(r.fi<=1)return ['','Piso molhado desde ','Gelo possível desde ','Neve na estrada desde ','Corte provável desde '][r.mx]+r.R.n;
  const w=where(r.R,r.fi),A=ART[w.p[1]];const pl=w.at?'a partir '+A+' '+w.p[1]:w.p[0]===0?'acima dos '+Math.round(r.L[r.fi].a/50)*50+' m':'depois '+A+' '+w.p[1];return ['','Piso molhado ','Gelo possível ','Neve na estrada ','Corte provável '][r.mx]+pl;}
const STR=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const NUM={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10};
const toN=s=>NUM[s]||+s||0,NW='(\\d+|'+Object.keys(NUM).join('|')+')';
function parse(txt,F,x,now){now=now||Date.now();const s=' '+STR(txt).replace(/[.!?;]/g,' ').replace(/,/g,' , ')+' ',got=[];const r={};let m;
  /* pessoas */
  let ages=[];const ar=/((?:\d{1,2}\s*(?:,|e)\s*)*\d{1,2})\s*anos/g;while((m=ar.exec(s)))ages=ages.concat(m[1].match(/\d+/g).map(Number));ages=ages.filter(a=>a>0&&a<100);
  const kidsA=ages.filter(a=>a<18),adA=ages.filter(a=>a>=18);const kw='(?:criancas?|filhos?|filhas?|miud[oa]s?|netos?|netas?|putos?|bebes?)';
  let kids=0;if((m=s.match(new RegExp(NW+'\\s+'+kw))))kids=toN(m[1]);else if(/ (o meu|a minha|meu|minha) (filho|filha|neto|neta) /.test(s)||new RegExp(' (?:com|e) (?:o |a )?(?:filho|filha) ').test(s))kids=1;else if(new RegExp(' '+kw+' ').test(s))kids=Math.max(1,kidsA.length);kids=Math.max(kids,kidsA.length);
  let ad=0;if((m=s.match(new RegExp(NW+'\\s+adultos?'))))ad=toN(m[1]);
  if((m=s.match(new RegExp('(?:somos|grupo de|familia de|vamos)\\s+'+NW+' '))))ad=ad||Math.max(1,toN(m[1])-kids),r.tot=toN(m[1]);
  if(!ad&&(m=s.match(new RegExp(NW+'\\s+amig[oa]s'))))ad=toN(m[1])+(/ (eu|com) /.test(s)?1:0);
  if(!ad&&(m=s.match(new RegExp(NW+'\\s+pessoas'))))ad=Math.max(1,toN(m[1])-kids);
  if(!ad&&/ (casal|namorad[oa]|mulher|marido|espos[oa]|companheir[oa]) /.test(s))ad=2;if(!ad&&/ (sozinh[oa]|so eu) /.test(s))ad=1;
  if(/ (meus pais|avos) /.test(s))ad=(ad||1)+2;
  if(r.tot&&/ familia de /.test(s)&&!kids){kids=Math.max(0,r.tot-2);ad=2;}
  r.pGot=!!(ad||kids);if(!ad)ad=kids?2:2;r.ad=Math.min(12,ad);r.kids=[...Array(Math.min(10,kids))].map((_,i)=>kidsA[i]||10);r.adAges=adA;
  /* nível e material */
  r.first=/ (nunca|primeira vez|1a vez|estrei\w*|aprender|iniciante|principiante|zero) /.test(s);r.exp=/ (experiente|avancad\w+|sei esquiar|esquiamos bem|ja esqui\w+) /.test(s);r.own=/ (material proprio|equipamento proprio|temos (?:skis|esquis|material|equipamento)|tenho (?:skis|esquis|material|equipamento|prancha)) /.test(s);r.snow=/ (snowboard|snow|prancha) /.test(s)&&!/ (?:ski|esqui) /.test(s);r.aula=/ aulas? | instrutor /.test(s)||r.first;
  /* atividade */
  r.act=/ (ski|esqui\w*|snowboard|pistas?|forfait|telecadeira) /.test(s)?'ski':/ (estrelas|ceu|astro\w*|noite estrelada|galaxia|via lactea) /.test(s)?'estrelas':/ mar de nuvens | nuvens /.test(s)?'nuvens':/ (foto\w*|vista|miradouro|nascer do sol|por do sol|paisagem|horizonte) /.test(s)?'vista':/ (caminh\w+|trilhos?|passear|trekking|andar|lagoas?|subir) /.test(s)?'trilho':/ (neve|trenos?|boneco) /.test(s)?'ski':(r.first||r.aula||r.own?'ski':null);
  /* data */
  const ds=days(F,now),t0=day0(now);let d=null,how=null;const wd=['domingo','segunda','terca','quarta','quinta','sexta','sabado'],MO=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  if(/ depois de amanha /.test(s)){d=addDays(t0,2);}else if(/ amanha /.test(s)){d=addDays(t0,1);}else if(/ hoje /.test(s)){d=t0;}
  else if((m=s.match(/ (\d{1,2})\s*(?:de|\/|-)?\s*(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\w*/))){const y=new Date(now);let q=new Date(y.getFullYear(),MO.indexOf(m[2]),+m[1]).getTime();if(q<t0)q=new Date(y.getFullYear()+1,MO.indexOf(m[2]),+m[1]).getTime();d=q;}
  else if((m=s.match(/ dia (\d{1,2}) /))){const y=new Date(now);let q=new Date(y.getFullYear(),y.getMonth(),+m[1]).getTime();if(q<t0)q=new Date(y.getFullYear(),y.getMonth()+1,+m[1]).getTime();d=q;}
  else if(/ (passagem de ano|fim de ano|reveillon) /.test(s))d=new Date(new Date(now).getFullYear(),11,31).getTime();else if(/ (natal) /.test(s)&&new Date(now).getMonth()===11&&new Date(now).getDate()<=25)d=new Date(new Date(now).getFullYear(),11,25).getTime();
  else if(/ (fim de semana|fim-de-semana|fds) /.test(s)){const c=ds.filter(q=>[0,6].includes(new Date(q).getDay())&&q>t0-1);const a=r.act||'vista';d=c.map(q=>day(F,a,q,x)).filter(Boolean).sort((p,q)=>q.s-p.s).map(q=>q.d0)[0]||null;how='melhor dia do fim de semana';}
  else{const i=wd.findIndex(w=>new RegExp(' '+w+'(?:-feira| feira)? ').test(s));if(i>=0){let k=(i-new Date(t0).getDay()+7)%7;if(k===0)k=7;d=addDays(t0,k);}}
  r.dGot=d!=null&&!how;if(d==null){const b=best(F,r.act||'vista',x,now);d=b?b.d0:addDays(t0,1);how='melhor dia dos próximos '+ds.length;}
  r.d=d;r.how=how;r.inF=ds.includes(d);
  if(!r.act){let b=null;Object.keys(ACT).forEach(a=>{const q=day(F,a,d,x);if(q&&(!b||q.s>b.s))b=q;});r.act=b?b.a:'vista';r.aAuto=true;}
  const c=CITY.find(c=>new RegExp(' '+c[0]+'[ ,]').test(s));r.city=c||null;
  if((m=s.match(/(?:ate|maximo|orcamento(?: de)?|gastar)\s+(?:uns\s+)?(\d{2,4})\s*(?:€|eur\w*)?/))&&+m[1]>25)r.max=+m[1];
  r.sun=/ nascer do sol /.test(s)?'rise':/ por do sol /.test(s)?'set':null;
  r.eat=/ (almoc\w*|comer|restaurante|jantar|cabrito|queijo) /.test(s);r.sleep=/ (dormir|hotel|noite la|ficar|pernoitar|alojamento) /.test(s);
  return r;}
function people(r){let i=0;const mk=(age,ad)=>({id:'p'+(++i)+rid(3),nm:'',age,lvl:r.exp?'exp':r.first||!ad?'ini':'med',mod:r.snow?'snow':'ski',rent:!r.own,aula:!!r.aula});return [...[...Array(r.ad)].map((_,k)=>mk(r.adAges[k]||30,true)),...r.kids.map(a=>mk(a,false))];}
function later(q,A,min){if(!q||q.from>=min)return q;let b=null;for(let i=0;i+A.win<=q.hs.length;i++){if(q.hs[i].ms<min)continue;const s=Math.round(q.sc.slice(i,i+A.win).reduce((p,c)=>p+c,0)/A.win);if(!b||s>b.s)b={...q,s,from:q.hs[i].ms,to:q.hs[i+A.win-1].ms+H,mid:q.hs[i+Math.floor(A.win/2)]};}return b&&b.s>=q.s-18?b:q;}
function trip(r,F,x){const A=ACT[r.act],L=[],c=r.city;const q=later(day(F,r.act,r.d,x),A,['vista','trilho'].includes(r.act)?r.d+(c?7*H+c[3]*6e4:9*H):0);const o=q?q.mid:null;const icy=o&&(at(F,r.d+7*H).T<1&&(at(F,r.d+7*H).base>1||at(F,r.d+7*H).P>.1));
  const st=sunTimes(r.d);let arr=r.sun?(r.sun==='rise'?st.rise:st.set)-.75*H:r.act==='ski'?r.d+8.75*H:q?q.from-.5*H:r.d+9*H;
  if(c){const rr=road(F,c[4],arr-15*6e4),ex=r.inF?rr.extra:0,mins=c[3]+ex+(c[3]>150?20:0),art=/^(Porto|Fund)/.test(c[1])?'do ':/^(Guarda|Covil|Figueira)/.test(c[1])?'da ':'de ';const own=PROF[c[4]].n===c[1];
    L.push({t:arr-mins*6e4,i:'car',n:'Sai '+art+c[1],d:c[2]+' km, cerca de '+(c[3]>=60?Math.floor(c[3]/60)+' h '+String(c[3]%60).padStart(2,'0'):c[3]+' min')+(own?'':', a subir por '+PROF[c[4]].n)+(c[3]>150?' + paragem de 20 min':'')+(ex?' + '+ex+' min pelo estado da estrada':'')});if(r.inF&&rr.mx>1){L.road=rr;}}
  L.push({t:arr,i:'parking',n:r.act==='ski'?'Chega à base da estância':'Chega à Torre',d:r.act==='ski'?'Parque P1, junto à EN339':'Parque da Torre, EN339'});
  if(r.act==='ski'){L.push({t:r.d+9*H,i:'ski',n:'Levanta o material e entra',d:'Mostra o passe na app'});if(r.aula)L.push({t:r.d+10*H,i:'teacher',n:'Aula de 55 minutos',d:'Grupos feitos pelas regras da escola'});}
  else if(r.sun)L.push({t:r.sun==='rise'?st.rise:st.set,i:'sunrise',n:r.sun==='rise'?'Nascer do sol':'Pôr do sol',d:o?'Vê-se até '+Math.round(at(F,r.sun==='rise'?st.rise:st.set).vis)+' km':''});else if(q)L.push({t:q.from,i:A.i,n:A.q,d:'Melhor janela: '+hm(q.from)+'–'+hm(q.to)});
  if(r.eat||(r.act!=='estrelas'&&r.act!=='nuvens'))L.push({t:r.d+13*H,i:'utensils',n:'Almoço',d:'Torre ou Penhas da Saúde'});
  if(r.act!=='estrelas'&&r.inF&&r.sun!=='rise'){const so=at(F,st.set);if(!r.sun&&so.inC<.5&&so.cc<85)L.push({t:st.set-.6*H,i:'sunrise',n:'Pôr do sol na Torre',d:'Sol põe-se às '+hm(st.set)});const ev=at(F,r.d+19*H);if(ev.T<1)L.push({t:st.set+.4*H,i:'warning',n:'Desce antes de gelar',d:Math.round(ev.T)+' °C às 19 h na Torre'});}
  if(r.sleep)L.push({t:r.d+20*H,i:'hotel',n:'Dormir na serra',d:'Hotéis em Penhas da Saúde, Covilhã e Manteigas'});
  const bag=[];if(o){if(icy||L.road)bag.push('Correntes de neve');if(o.feel<-3)bag.push('Roupa para '+Math.round(o.feel)+' °C sentidos');else if(o.feel<8)bag.push('Casaco quente, sente-se '+Math.round(o.feel)+' °C');if(o.g>45)bag.push('Corta-vento, rajadas de '+Math.round(o.g)+' km/h');if(o.cc<50&&o.el>5)bag.push('Óculos e protetor solar');if(r.act==='estrelas')bag.push('Lanterna de luz vermelha');if(o.P>.2)bag.push('Impermeável');if(r.act==='ski')bag.push('Luvas e roupa impermeável (a estância não aluga roupa)');}
  return {q,L:L.sort((a,b)=>a.t-b.t),bag,rid:c?c[4]:null};}
const hm=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};

/* ---------- reservas partilhadas (base de dados quando existe; senão, este dispositivo) ---------- */
const LS={g(k,d){try{const v=localStorage.getItem('e3_'+k);return v?JSON.parse(v):d;}catch(e){return d;}},s(k,v){try{localStorage.setItem('e3_'+k,JSON.stringify(v));}catch(e){}}};
const net={mode:'local',bk:LS.g('bk',{}),dy:LS.g('dy',{}),v:0,subs:new Set(),_db:null,
  peers:0,code:null,seen:{},
  bump(){net.v++;LS.s('bk',net.bk);LS.s('dy',net.dy);net.subs.forEach(f=>f(net.v));},
  async put(c,id,data){data={...data,_t:Date.now()};net[c]={...net[c],[id]:data};net.bump();tx('put',{c,id,data});if(net._db){try{await net._db.doc((c==='bk'?'bookings/':'days/')+id).set(data);}catch(e){}}},
  used(d){return Object.values(net.bk).filter(b=>b&&b.d===d&&b.st!=='cred').reduce((s,b)=>s+b.a+b.c,0);},
  dayOf(d){return net.dy[d]||{};},cap(d){return net.dayOf(d).lift===false?RULE.cap[0]:RULE.cap[1];}};
/* ligação entre aparelhos: canal temporário, sem gravar nada no servidor */
const RT=window.E360_RT||null;let ws=null,ref=0,hb=null,back=1500,topic='';const me=rid(6);
const send=o=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify({ref:String(++ref),...o}));};
function tx(ev,p){if(topic)send({topic,event:'broadcast',payload:{type:'broadcast',event:ev,payload:{...p,from:me}}});}
function merge(c,m){let ch=false;const n={...net[c]};for(const k in m)if(!n[k]||(m[k]._t||0)>(n[k]._t||0)){n[k]=m[k];ch=true;}if(ch){net[c]=n;net.bump();}}
net.wipe=quiet=>{net.bk={};net.dy={};net.gen=(net.gen||0)+1;net.bump();if(!quiet)tx('wipe',{});};
net.link=code=>{if(!RT||!code)return;code=code.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);if(net.code===code&&ws)return;net.code=code;LS.s('code',code);topic='realtime:e360-'+code;try{ws&&ws.close();}catch(e){}open();};
net.unlink=()=>{net.code=null;LS.s('code',null);topic='';net.peers=0;net.mode='local';try{ws&&ws.close();}catch(e){}net.bump();};
net.can=!!RT;
function open(){const w=ws=new WebSocket('wss://'+RT.ref+'.supabase.co/realtime/v1/websocket?apikey='+RT.key+'&vsn=1.0.0');
  w.onopen=()=>{send({topic,event:'phx_join',payload:{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}}});clearInterval(hb);hb=setInterval(()=>{send({topic:'phoenix',event:'heartbeat',payload:{}});tx('here',{});const t=Date.now();let c=0;for(const k in net.seen)if(t-net.seen[k]<32000)c++;if(c!==net.peers){net.peers=c;net.bump();}},12000);};
  w.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch(x){return;}if(m.topic!==topic)return;
    if(m.event==='phx_reply'&&m.payload&&m.payload.status==='ok'&&net.mode!=='shared'){back=1500;net.mode='shared';net.bump();tx('hello',{});tx('state',{bk:net.bk,dy:net.dy});}
    if(m.event!=='broadcast')return;const v=m.payload.event,p=m.payload.payload||{};if(p.from===me)return;if(!net.seen[p.from]||Date.now()-net.seen[p.from]>32000){net.seen[p.from]=Date.now();net.peers=Object.values(net.seen).filter(t=>Date.now()-t<32000).length;net.bump();}net.seen[p.from]=Date.now();
    if(v==='hello'){tx('state',{bk:net.bk,dy:net.dy});}else if(v==='state'){merge('bk',p.bk||{});merge('dy',p.dy||{});}else if(v==='put'&&(p.c==='bk'||p.c==='dy')&&typeof p.id==='string'&&p.data)merge(p.c,{[p.id]:p.data});else if(v==='wipe')net.wipe(true);};
  w.onclose=()=>{if(ws!==w)return;clearInterval(hb);if(net.mode==='shared'){net.mode='local';net.peers=0;net.bump();}if(net.code){setTimeout(()=>ws===w&&net.code&&open(),back);back=Math.min(20000,back*2);}};}
if(RT&&LS.g('code',null))setTimeout(()=>net.link(LS.g('code',null)),1200);
try{window.addEventListener('storage',e=>{if(e.key==='e3_bk'||e.key==='e3_dy'){net.bk=LS.g('bk',{});net.dy=LS.g('dy',{});net.v++;net.subs.forEach(f=>f(net.v));}});}catch(e){}
(async()=>{try{if(!window.claude||!window.claude.use)return;const db=await window.claude.use('db');if(!db)return;net._db=db;
  const sub=(col,k)=>db.collection(col).onSnapshot(s=>{const m={};s.docs.forEach(d=>m[d.id]=d.data());net[k]=s.metadata&&s.metadata.fromCache?{...net[k],...m}:{...m};net.mode='shared';net.bump();},()=>{});sub('bookings','bk');sub('days','dy');}catch(e){}})();

window.BR={SNAP,build,fetchLive,at,sunPos,moonPos,moonIll,sunTimes,day0,addDays,ACT,factors,score,day,days,best,lvl,snowOutlook,twin,events,RULE,iso,fromIso,deadline,canBook,validUntil,lessonGroups,quote,live,rid,parse,people,trip,hm,net,LS,H,D,sm,clamp,f1,CITY,PROF,RLV,rose,road,roadSay,where,ART,ARD};
})();
