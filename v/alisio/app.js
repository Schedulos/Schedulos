import{makeSky,light,css}from'./sky.js?v=7';
import{AP,AC,PL,ALIAS}from'./data.js?v=7';
import{T as tr,lingua,LINGUAS,poeLingua,mudaLingua}from'./idioma.js?v=7';import{emPT}from'./frase.js?v=7';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=Math.PI/180;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),pad=n=>String(n).padStart(2,'0');
const eur=n=>Math.round(n).toLocaleString('pt-PT',{useGrouping:'always'}).replace(/\s/g,'\u00a0')+'\u00a0€',mil=n=>Math.round(n).toLocaleString('pt-PT',{useGrouping:'always'}).replace(/\s/g,'\u00a0');
const dur=m=>{m=Math.max(5,Math.round(m/5)*5);return m<60?m+'\u00a0min':`${m/60|0}\u00a0h${m%60?'\u00a0'+pad(m%60):''}`};
const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

/* ---------- dates, time zones ---------- */
const dk=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,plus=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return dk(d)};
const fmts={};
function zone(ms,tz){const f=fmts[tz]??=new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});const o={};for(const p of f.formatToParts(ms))o[p.type]=+p.value;return o}
const offs=(ms,tz)=>{const o=zone(ms,tz);return Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute)-Math.floor(ms/6e4)*6e4};
const toUTC=(day,min,tz)=>{const[y,m,d]=day.split('-').map(Number),g=Date.UTC(y,m-1,d,0,min);return g-offs(g-offs(g,tz),tz)};
const hm=(ms,tz)=>{const o=zone(ms,tz);return`${pad(o.hour)}:${pad(o.minute)}`},mm=m=>`${pad(m/60|0)}:${pad(m%60)}`;
const dayTxt=(k,w='long')=>new Date(k+'T12:00').toLocaleDateString('pt-PT',{weekday:w,day:'numeric',month:w==='long'?'long':'short'});
const dayShort=k=>{const w=new Date(k+'T12:00').toLocaleDateString('pt-PT',{weekday:'long'}).replace('-feira','');return k===plus(0)?'hoje':k===plus(1)?'amanhã':k<plus(7)?w:`${w}, ${new Date(k+'T12:00').toLocaleDateString('pt-PT',{day:'numeric',month:'long'})}`};

/* ---------- sun and great circles ---------- */
function sol(ms,la,lo){const d=ms/864e5-10957.5,g=(357.529+.98560028*d)*R,q=280.459+.98564736*d,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-3.6e-7*d)*R;
  const ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),dc=Math.asin(Math.sin(e)*Math.sin(L)),ha=((18.697374558+24.06570982441908*d)%24*15+lo)*R-ra,f=la*R;
  return{alt:Math.asin(Math.sin(f)*Math.sin(dc)+Math.cos(f)*Math.cos(dc)*Math.cos(ha))/R,az:(Math.atan2(-Math.sin(ha),Math.tan(dc)*Math.cos(f)-Math.sin(f)*Math.cos(ha))/R+360)%360}}
const v3=p=>[Math.cos(p.la*R)*Math.cos(p.lo*R),Math.cos(p.la*R)*Math.sin(p.lo*R),Math.sin(p.la*R)];
const ang=(a,b)=>{const p=v3(a),q=v3(b);return Math.acos(clamp(p[0]*q[0]+p[1]*q[1]+p[2]*q[2],-1,1))},km=(a,b)=>ang(a,b)*6371;
const brg=(a,b)=>{const d=(b.lo-a.lo)*R;return(Math.atan2(Math.sin(d)*Math.cos(b.la*R),Math.cos(a.la*R)*Math.sin(b.la*R)-Math.sin(a.la*R)*Math.cos(b.la*R)*Math.cos(d))/R+360)%360};
function along(a,b,t){const w=ang(a,b),s=Math.sin(w),p=v3(a),q=v3(b),i=Math.sin((1-t)*w)/s,j=Math.sin(t*w)/s,x=p.map((v,k)=>v*i+q[k]*j);return{la:Math.asin(clamp(x[2],-1,1))/R,lo:Math.atan2(x[1],x[0])/R}}
const mins=(ac,d)=>Math.max(25,Math.round((d/ac.kmh*60+14)/5)*5);
const sunCache={};
function sunDay(id,day){return sunCache[id+day]??=(()=>{const a=AP[id],t0=toUTC(day,0,a.tz),c=[];let up,dn;for(let m=0;m<=1440;m+=5){const h=sol(t0+m*6e4,a.la,a.lo).alt;c.push(h);const p=c[c.length-2];if(p!==undefined){const k=-.83;if(p<k&&h>=k)up=m-5+5*(k-p)/(h-p);if(p>=k&&h<k)dn=m-5+5*(p-k)/(p-h)}}return{c,up:up&&Math.round(up),dn:dn&&Math.round(dn)}})()}

/* ---------- state ---------- */
const KEY='alisio-ventos',boot=()=>({v:'inicio',step:'',from:'LIS',to:'FAB',day:plus(2),min:1000,pax:4,ac:'boreas',seats:[],ex:['carro'],volta:null,cab:{luz:'tarde',temp:21,beb:'Chá',som:'Silêncio'},nome:'',mes:3,horas:40,mala:{},alt:178,far:null,leg:null,trips:[],brand:{n:'Alísio',w:''},tip:false});
let S=boot();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const ac=(id=S.ac)=>AC.find(a=>a.id===id);
function trip(s=S){const a=AP[s.from],b=AP[s.to],p=ac(s.ac),d=km(a,b),m=mins(p,d),t0=toUTC(s.day,s.min,a.tz),need=Math.min(a.rw,b.rw),short=a.rw<=b.rw?a:b;
  const bad=s.from===s.to?'same':s.pax>p.pax?'pax':d>p.km*.94?'range':p.m>need?'rw':'';
  const t1=t0+m*6e4,um=Math.round((m/60*p.eur+(p.m?2600:900))/100)*100;let v=null;if(s.volta&&!s.leg){const r0=toUTC(s.volta.day,s.volta.min,b.tz);v={t0:r0,t1:r0+m*6e4,ok:r0>=t1+27e5}}
  return{a,b,p,d,m,t0,t1,v,bad,short,price:s.leg?s.leg.price:um*(v?2:1)}}
const fits=s=>AC.filter(p=>!trip({...s,ac:p.id,leg:null}).bad),menor=l=>l.length?l.reduce((x,y)=>{const f=p=>trip({...S,...l.s,ac:p.id,leg:null}).price;return f(y)<f(x)?y:x}):undefined,cabem=s=>{const l=fits(s);l.s=s;return l};
/* the aircraft that does the trip for the lowest price */
const justo=s=>menor(cabem(s));
/* a return cannot leave before the outbound lands */
function acerta(){if(!S.volta)return;const T=trip();if(T.v&&!T.v.ok){const t=Math.ceil((T.t1+108e5)/9e5)*9e5,o=zone(t,T.b.tz);S.volta={day:`${o.year}-${pad(o.month)}-${pad(o.day)}`,min:clamp(o.hour*60+o.minute,M0,M1)};if(!trip().v.ok){const d=new Date(S.volta.day+'T12:00');d.setDate(d.getDate()+1);S.volta={day:dk(d),min:600}}}}
/* walk the flight and find when the sun rises or sets as seen from cruise height */
function flight(s=S){const T=trip(s),N=Math.max(24,Math.min(160,T.m/3|0)),pts=[],ev=[];if(s.from===s.to)return{T,pts,ev};
  for(let i=0;i<=N;i++){const t=i/N,pos=along(T.a,T.b,t),nx=along(T.a,T.b,Math.min(1,t+.002)),pv=along(T.a,T.b,Math.max(0,t-.002)),ms=T.t0+t*T.m*6e4,z=sol(ms,pos.la,pos.lo),hd=brg(pv,nx),rel=(z.az-hd+720)%360,cl=clamp(Math.min(t,1-t)*T.m/18,0,1);
    const see=z.alt+.83+(T.p.kmh>700?3.5:2.6)*Math.sqrt(cl);pts.push({t,ms,...pos,alt:z.alt,see,rel,cl});
    const q=pts[i-1];if(q&&(q.see<0)!==(see<0))ev.push({k:see<0?'set':'rise',t,ms,rel,...pos})}
  return{T,pts,ev}}
const side=r=>r<22||r>338?'frente':r>158&&r<202?'trás':r<180?'dir':'esq';
const SIDE={esq:'à esquerda',dir:'à direita',frente:'mesmo em frente','trás':'atrás do avião'};
function near(p){let b,m=1e9;for(const q of[...Object.values(AP),...PL]){const d=km(p,q);if(d<m){m=d;b=q}}return m<260?`perto ${ART[b.n]||'de'} ${b.n}`:''}
const ART={Porto:'do',Funchal:'do',Dubai:'do','Rio de Janeiro':'do',Recife:'do',Cairo:'do',Corunha:'da','Ilha do Sal':'da',Bermudas:'das'};
function best(F){let l=0,r=0;const e=F.ev[0];if(e)return e.rel<180?'dir':'esq';for(const p of F.pts)if(p.see>0)p.rel<180?r++:l++;return r>=l?'dir':'esq'}
function sunLine(F,lg=1){if(!F.pts.length)return'';const e=F.ev[0],o=F.T.a;
  if(e){const n=near(e);const w=(e.ms-F.T.t0)/6e4;return`${e.k==='set'?'O sol põe-se':'O sol nasce'} ${SIDE[side(e.rel)]}${n&&lg?', '+n:''}, ${w<4?'à descolagem':dur(w)+' depois de descolar'}.`}
  const up=F.pts.filter(p=>p.see>0).length;if(!up)return'Voo de noite, com estrelas dos dois lados.';
  const r=F.pts.filter(p=>p.see>0&&p.rel<180).length/up;return r>.75?'Sol à direita todo o voo. À esquerda há sombra.':r<.25?'Sol à esquerda todo o voo. À direita há sombra.':'Voo de dia, com sol dos dois lados.'}
const lightBar=F=>`linear-gradient(90deg,${F.pts.filter((_,i)=>i%4===0||i===F.pts.length-1).map(p=>{const L=light(p.see-1);return`${css(L.hor.map((v,i)=>v*.6+L.mid[i]*.4))} ${(p.t*100).toFixed(1)}%`}).join(',')})`;

/* ---------- sky loop ---------- */
const cv=$('#sky'),SK=makeSky(cv);export const HOOK={show(){},update(){},brand(){},ficha(){},cartao(){}},TABS=['inicio','frota','servicos','regressos'];
const V={fog:0,hz:.45,sx:.5,sy:.3,mx:.2,my:.16,g:[1,0,0],L:light(10),dim:1};export const W={...V,g:[1,0,0]},poke=()=>{dirty=true};
let dirty=true,last=0,slow=0,frames=0;
function paintVars(){const L=V.L,s=document.documentElement.style;for(const k of['top','mid','hor','near'])s.setProperty('--'+k,css(L[k]))}
function frame(now){requestAnimationFrame(frame);
  const hidden=document.hidden||(TABS.includes(S.v)&&!S.step)||(!$('#manete').hidden&&RUN.v<150);if(hidden||(calm&&!dirty)||now-last<(dirty?14:30))return;
  const dt=Math.min(80,now-last);last=now;const k=calm?1:1-Math.exp(-dt/140);
  for(const n of['fog','hz','sx','sy','mx','my','dim'])V[n]+=(W[n]-V[n])*(DRAG||W.lock?1:k);V.g=V.g.map((v,i)=>v+(W.g[i]-v)*k);V.L=W.L;
  const b=performance.now();SK?.draw({...V,t:calm?20:now/1000%4000});
  if(SK&&frames++>12&&frames<200){slow+=dt>58?1:-.4;slow=Math.max(0,slow);if(slow>8&&SK.q>.5){SK.quality(SK.q*.75);slow=0}}dirty=false}

/* ---------- jet, painted with the light of the hour ---------- */
const IM={};const load=id=>IM[id]??=new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=`/v/alisio/img/${id}.webp`});
let jetBox={x:0,y:0,w:0,h:0},paintN=0;
async function paintJet(){const p=ac(),n=++paintN,i=await load(p.id);if(!i||n!==paintN)return;const c=$('#jato canvas'),w=Math.min(i.width,Math.round(jetBox.w*Math.min(devicePixelRatio||1,2)))||i.width,h=Math.round(w*i.height/i.width);
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}const x=c.getContext('2d'),L=V.L===W.L?V.L:W.L;x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);x.imageSmoothingQuality='high';x.drawImage(i,0,0,w,h);
  x.globalCompositeOperation='multiply';{const J=L.jet,m=J[0]*.3+J[1]*.5+J[2]*.2;x.fillStyle=css(J.map(v=>v*.5+m*.5+.02))}x.fillRect(0,0,w,h);
  x.globalCompositeOperation='screen';const sx=(W.sx*innerWidth-jetBox.x)/jetBox.w*w,gr=x.createRadialGradient(sx,-h*.4,0,sx,-h*.4,w*.95);gr.addColorStop(0,`rgba(${L.sun.map(v=>v*255|0).join(',')},${(.34*L.power).toFixed(3)})`);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  x.globalCompositeOperation='destination-in';x.drawImage(i,0,0,w,h);x.globalCompositeOperation='source-over'}
const RATIO={moncao:1500/456,boreas:1500/508,austro:1500/362,siroco:1500/656,mistral:1500/556,zefiro:1500/506,abrego:1500/614,suao:1500/533,brisa:1500/609,nortada:1500/496,terral:1500/504,virazao:1355/451};
let off=0;const jetT=(dx=0,o='')=>{const j=$('#jato');j.style.transform=`translate(${jetBox.x+dx}px,${jetBox.y}px)${o}`};
function layJet(){const p=ac(),w=innerWidth,h=innerHeight,big=w>=860,pt=$('#painel').getBoundingClientRect().top;const top=big?120:112;
  let jw=big?Math.min(w*p.dw,1000,(pt-top)*.62*RATIO[p.id]):Math.min(w*p.w,(pt-top)*.62*RATIO[p.id]),jh=jw/RATIO[p.id];
  const bot=pt-(big?4:2),y=bot-jh;let x=(w-jw)/2;if(p.bleed)x=p.bleed<0?(big?w*.0:-2):w-jw+2;
  jetBox={x,y,w:jw,h:jh};const j=$('#jato');j.style.width=jw+'px';j.style.height=jh+'px';j.querySelector('.sb').style.display=p.g===2?'':'none';j.ariaLabel=p.n;jetT(off);
  let hz=y+jh*p.cy;if(p.g===2)hz=y+jh*(p.cy-.02);return clamp(hz/h,.24,.72)}

/* ---------- stage ---------- */
const M0=240,M1=1435;let DRAG=false,hzPx=300;
const mx=m=>{const p=innerWidth<860?30:innerWidth*.08;return p+(clamp(m,M0,M1)-M0)/(M1-M0)*(innerWidth-2*p)},xm=x=>{const p=innerWidth<860?30:innerWidth*.08;return clamp(Math.round((M0+(x-p)/(innerWidth-2*p)*(M1-M0))/5)*5,M0,M1)};
const ay=(alt,top)=>alt>=0?hzPx-Math.pow(Math.min(1,alt/76),.5)*(hzPx-top):hzPx+Math.min(34,-alt*1.1);
function stage(full=true){const T=trip(),big=innerWidth>=860;
  if(full){
    $('#av p').innerHTML=`<button data-ficha="${T.p.id}"><b>${T.p.n}</b><span>${T.p.t}, até ${T.p.pax} pessoas</span></button>`;$('#nomeg').textContent=T.p.n;
    $('#frase').innerHTML=`Voar de <button data-f="from">${T.a.n}</button> para <span><button data-f="to">${T.b.n}</button>,</span> <button data-f="day">${dayShort(S.day)}</button> <span>às <button data-f="min" class="num">${mm(S.min)}</button>,</span> <span><button data-f="pax">${S.pax===1?'1\u00a0pessoa':S.pax+'\u00a0pessoas'}</button>,</span> ${voltaTxt()}`;
  }else{$('#frase [data-f=min]').textContent=mm(S.min)}
  const bad=T.bad,f=$('#factos'),v=$('#aviso');f.hidden=!!bad;v.hidden=!bad;$('#lugares').disabled=!!bad;$('#lugares').style.opacity=bad?.45:1;
  if(!bad){const nd=dk2(T.t1,T.b.tz)!==S.day;f.innerHTML=`<div><dt>Voo</dt><dd class="num">${dur(T.m)}</dd></div><div><dt>Chega${T.a.tz!==T.b.tz&&offs(T.t1,T.a.tz)!==offs(T.t1,T.b.tz)?', hora local':''}</dt><dd class="num">${hm(T.t1,T.b.tz)}${nd?' (+1)':''}</dd></div><div><dt>${S.leg?'Regresso':T.v?'Ida e volta':'Estimativa'}</dt><dd class="num">${eur(T.price)}</dd></div>`}
  else{const alt=justo(S),big3={pax:`O ${T.p.n} leva até ${T.p.pax} pessoas.`,range:`O ${T.p.n} voa até ${mil(T.p.km)} km sem parar; são ${mil(T.d)} km.`,rw:`Com carga máxima, o ${T.p.n} precisa de ${mil(T.p.m)} m de pista. ${T.short.n} tem ${mil(T.short.rw)} m.`,same:'A partida e o destino são iguais.'}[bad];
    v.innerHTML=`<p>${big3}</p>${alt?`<button data-ac="${alt.id}">Usar o ${alt.n}</button>`:''}${bad==='rw'&&S.from==='CAT'?'<button data-from="LIS">Sair de Lisboa</button>':''}${bad==='same'?'<button data-f="to">Escolher destino</button>':''}`}
  $('#dica').innerHTML=(S.tip?'':'Arraste o sol para escolher a hora.<br>')+sunLine(flight(),0);
  if(full){const hz=layJet();hzPx=hz*innerHeight;W.hz=hz;W.fog=0;const n=$('#nomeg'),fs=Math.min(innerWidth/(T.p.n.length*.72+.1),innerHeight*.28);n.style.fontSize=fs+'px';n.style.top=jetBox.y+jetBox.h*.36-fs*.86+'px'}
  const d=sunDay(S.from,S.day),z=sol(T.t0,T.a.la,T.a.lo),top=big?150:128,x=mx(S.min),y=ay(z.alt,Math.min(top,hzPx-70));
  let path='';for(let m=M0;m<=M1;m+=15)path+=(path?'L':'M')+mx(m).toFixed(1)+' '+ay(d.c[m/5],Math.min(top,hzPx-70)).toFixed(1);
  const tick=(m,t)=>m?`<text x="${mx(m).toFixed(0)}" y="${hzPx+20}" text-anchor="middle">${t} ${mm(m)}</text>`:'';
  $('#arco').innerHTML=`<path d="${path}"/>`;$('#marcas').innerHTML=tick(d.up,'Nasce')+tick(d.dn,'Põe-se');$('#marcas').style.opacity=DRAG?1:0;
  const s=$('#sol');s.style.left=x+'px';s.style.top=y+'px';s.classList.toggle('novo',!S.tip);s.firstElementChild.style.marginLeft=clamp(x,46,innerWidth-46)-x+'px';s.firstElementChild.textContent=mm(S.min);s.ariaValueNow=S.min;s.setAttribute('aria-valuenow',S.min);s.setAttribute('aria-valuetext',mm(S.min));
  W.sx=x/innerWidth;W.sy=(z.alt>-1?y:hzPx+60)/innerHeight;W.mx=x<innerWidth/2?.72:.24;W.my=Math.max(.13,(hzPx/innerHeight)*.42);W.L=light(z.alt);W.dim=1;W.g=[0,1,2].map(i=>+(i===T.p.g));
  paintVars2();paintJet();dirty=true}
const dk2=(ms,tz)=>{const o=zone(ms,tz);return`${o.year}-${pad(o.month)}-${pad(o.day)}`};
function paintVars2(){V.L=W.L;paintVars()}
function setAc(id,dir){if(id===S.ac)return;const j=$('#jato'),old=ac(),go=()=>{S.ac=id;S.seats=[];S.leg=null;save();stage()};if(calm)return go();
  const d=old.dir*(innerWidth+60);j.style.transition='transform .34s cubic-bezier(.5,0,.9,.5)';jetT(d);
  setTimeout(()=>{go();j.style.transition='none';off=-ac().dir*(innerWidth+60);jetT(off);j.offsetWidth;setTimeout(()=>{off=0;j.style.transition='transform .6s cubic-bezier(.1,.7,.2,1)';jetT(0)},30)},330)}
const stepAc=n=>{const i=AC.findIndex(a=>a.id===S.ac);setAc(AC[(i+n+AC.length)%AC.length].id)};
/* changes to the trip: keep the aircraft if it still fits, otherwise take the smallest that does */
export function change(o,quiet){const b=trip().bad;Object.assign(S,o);if(!('leg'in o))S.leg=null;S.seats=S.seats.slice(0,S.pax);const T=trip();if(T.bad&&T.bad!=='same'&&!('ac'in o)){const f=justo(S),was=T.p;if(f){S.ac=f.id;S.seats=[];toast(`Passámos para o ${ac().n}: ${T.bad==='pax'?`o ${was.n} leva ${was.pax}`:T.bad==='range'?`o ${was.n} não chega lá sem parar`:`${T.short.n} é pista curta para o ${was.n}`}.`)}}acerta();save();if(S.v==='voar')stage();else HOOK.update()}
let tt;export function toast(t){const b=$('#brinde');b.textContent=t;b.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>b.classList.remove('on'),4200)}

const voltaTxt=()=>S.leg?'':S.volta?`<span>volta <button data-f="volta">${dayShort(S.volta.day)}, ${mm(S.volta.min)}</button></span>`:'<button data-f="volta" class="so">só ida</button>';
/* dragging the sun */
const sb=$('#sol');let raf;const setMin=m=>{S.min=clamp(m,M0,M1);S.tip=true;if(S.leg)S.leg=null;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>stage(false))};
const sunGrab=e=>{DRAG=true;sb.classList.add('pega');sb.setPointerCapture(e.pointerId);setMin(xm(e.clientX))};
sb.addEventListener('pointerdown',e=>{e.preventDefault();sb.focus({preventScroll:true});DRAG=true;sb.classList.add('pega');sb.setPointerCapture(e.pointerId)});
sb.addEventListener('pointermove',e=>DRAG&&setMin(xm(e.clientX)));for(const k of['pointerup','pointercancel'])sb.addEventListener(k,()=>{if(DRAG){DRAG=false;if(S.volta){acerta();stage()}sb.classList.remove('pega');save();$('#marcas').style.opacity=0}});
sb.addEventListener('keydown',e=>{const d={ArrowRight:15,ArrowUp:15,ArrowLeft:-15,ArrowDown:-15,PageUp:60,PageDown:-60}[e.key];if(d){e.preventDefault();setMin(S.min+d);save()}});
$('#voar').addEventListener('pointerdown',e=>{if(e.target.closest('#painel,#jato,#sol')||e.clientY>hzPx+30||e.clientY<70)return;e.preventDefault();sunGrab(e)});
/* swiping the jet */
{const j=$('#jato');let x0=null;j.addEventListener('pointerdown',e=>{x0=e.clientX;j.setPointerCapture(e.pointerId);j.style.transition='none'});j.addEventListener('pointermove',e=>{if(x0!==null)jetT((e.clientX-x0)*.8)});
const up=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>46&&e.type==='pointerup')stepAc(d<0?1:-1);else{j.style.transition='transform .3s';jetT(0)}};j.addEventListener('pointerup',up);j.addEventListener('pointercancel',up)}
$('#av').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a)stepAc(+b.dataset.a);else if(b.dataset.ficha)HOOK.ficha(b.dataset.ficha)});
$('#painel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.f)SHEET[d.f]();else if(d.ac)setAc(d.ac);else if(d.from)change({from:d.from});else if(b.id==='escrever')SHEET.escrever();else if(b.id==='lugares'&&!trip().bad)go('janela')});

/* ---------- the window ---------- */
let FL=null,at=.5,seat=null;
const seatList=p=>{const o=[];for(let r=1;r<=Math.ceil(p.rows);r++)for(const s of'AB')if(o.length<p.pax)o.push(r+s);return o};
function hole(){const w=innerWidth,h=innerHeight,big=w>=860,aw=big?w-Math.min(480,w*.42):w,p=ac(),oval=p.win==='oval',ah=big?h:h-$('#bordo').offsetHeight;const top=big?70:58,room=ah-top-(big?60:22);
  let ww,hh;if(oval){ww=Math.min(aw*(big?.74:.82),room*1.34);hh=ww/1.34}else{hh=Math.min(room,big?h*.7:room);ww=hh*.76;if(ww>aw*.7){ww=aw*.7;hh=ww/.76}}return{x:(aw-ww)/2,y:top+(room-hh)/2,w:ww,h:hh,r:oval?[ww/2,hh/2]:p.win==='round'?[ww/2,ww/2]:[ww*.3,ww*.3],aw}}
const rr=(x,y,w,h,a,b)=>`M${x+a} ${y}H${x+w-a}A${a} ${b} 0 0 1 ${x+w} ${y+b}V${y+h-b}A${a} ${b} 0 0 1 ${x+w-a} ${y+h}H${x+a}A${a} ${b} 0 0 1 ${x} ${y+h-b}V${y+b}A${a} ${b} 0 0 1 ${x+a} ${y}Z`;
let HO=null,shade=.42;
function wall(){HO=hole();const{x,y,w,h,r}=HO,g=Math.max(12,w*.052),o=(d)=>rr(x-d,y-d,w+2*d,h+2*d,r[0]+d,r[1]+d),L=V.L,lum=clamp(.28+.72*(.2*L.hor[0]+.6*L.hor[1]+.2*L.mid[2]),0,1),mix=(c,k=lum)=>`rgb(${c.map((v,i)=>v*(.16+.84*k)*(1-.12*(1-L.hor[i]))|0)})`;
  $('#parede').innerHTML=`<defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix([246,243,238])}"/><stop offset=".55" stop-color="${mix([232,228,221])}"/><stop offset="1" stop-color="${mix([206,201,192])}"/></linearGradient><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix([196,191,182])}"/><stop offset="1" stop-color="${mix([255,253,249],Math.min(1,lum*1.15))}"/></linearGradient><radialGradient id="lg" cx="${x+w/2}" cy="${y+h}" r="${w*1.1}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${css(L.hor)}" stop-opacity="${.5*(1-L.night*.8)}"/><stop offset="1" stop-color="${css(L.hor)}" stop-opacity="0"/></radialGradient></defs>
  <path fill="url(#pg)" fill-rule="evenodd" d="M0 0H${innerWidth}V${innerHeight}H0Z${o(0)}"/><path fill="url(#lg)" fill-rule="evenodd" d="M0 0H${innerWidth}V${innerHeight}H0Z${o(0)}"/>
  <path fill="url(#fg)" fill-rule="evenodd" d="${o(g)}${o(0)}"/><path fill="none" stroke="${mix([255,255,255])}" stroke-width="1.5" d="${o(g)}"/><path fill="none" stroke="rgb(10 14 20/.45)" stroke-width="${g*.3}" d="${o(g*.14)}"/><path fill="none" stroke="rgb(10 14 20/.12)" stroke-width="10" d="${o(g+5)}"/>`;
  const e=$('#estore');Object.assign(e.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',borderRadius:`${r[0]}px/${r[1]}px`});const k=e.firstElementChild;k.style.transform=`translateY(${(shade-1)*100}%)`;k.style.filter=`brightness(${(.3+.7*lum).toFixed(2)})`;
  $('#janela .volta').style.color=lum>.55?'var(--ink)':'#fff';}
function look(){const F=FL,i=clamp(Math.round(at*(F.pts.length-1)),0,F.pts.length-1),p=F.pts[i],left=seat.endsWith('A'),T=F.T,o=T.a;
  $('#lugt').textContent=`Lugar ${seat}, ${left?'à esquerda':'à direita'}`;const n=near(p);$('#t1').textContent=`${hm(p.ms,o.tz)}${n?', '+n:''}`;$('#corre').setAttribute('aria-valuetext',$('#t1').textContent);plan(p);HO=hole();let d=((p.rel-(left?270:90)+540)%360)-180;const vis=Math.abs(d)<88,{x,y,w,h}=HO,hz=y+h*(.56-.1*(1-p.cl));
  W.hz=hz/innerHeight;W.sx=(x+w/2+d/78*w*.62)/innerWidth;const a=p.see;W.sy=(a>0?hz-Math.pow(Math.min(1,a/60),.8)*h*.62:hz+h*.12-a*3)/innerHeight;W.dim=vis?1:.18;W.L=light(p.see-1);W.g=p.cl>.75?[0,1,0]:[1-p.cl*.6,p.cl*.6,0];W.mx=(x+w*.7)/innerWidth;W.my=(y+h*.24)/innerHeight;
  if(!vis)W.sx=d<0?-.6:1.6;paintVars2();dirty=true;wall()}
function plan(p){const T=FL.T,c=T.p,L=seatList(c),rows=Math.ceil(L.length/2),W0=360,x1=58,x2=300,st=(x2-x1)/Math.max(1,rows-1),sz=Math.min(26,st*.8),on=p.see>0,s=p.rel<180?'B':'A';
  $('#planta').innerHTML=`<svg viewBox="0 0 ${W0} 112" role="group" aria-label="Planta da cabine, nariz à direita"><defs><linearGradient id="sg" x1="0" y1="${s==='A'?0:1}" x2="0" y2="${s==='A'?1:0}"><stop offset="0" stop-color="#ffb45e" stop-opacity="${on?.85:0}"/><stop offset=".6" stop-color="#ffb45e" stop-opacity="0"/></linearGradient></defs>
  <path d="M10 26Q12 12 34 11H296Q340 14 354 56Q340 98 296 101H34Q12 100 10 86Z" fill="#f1f4f5"/><path d="M10 26Q12 12 34 11H296Q340 14 354 56Q340 98 296 101H34Q12 100 10 86Z" fill="url(#sg)" stroke="#0c1722" stroke-width="1.6"/>
  ${L.map(id=>{const r=parseInt(id),A=id.endsWith('A'),x=x2-(r-1)*st,y=A?31:81,i=S.seats.indexOf(id),cur=id===seat;return`<g class="as" data-s="${id}" role="button" tabindex="0" aria-pressed="${i>=0}" aria-label="Lugar ${id}"><rect x="${x-st/2}" y="${A?8:58}" width="${st}" height="46" fill="transparent"/><rect x="${x-sz/2}" y="${y-sz/2}" width="${sz}" height="${sz}" rx="7" fill="${i>=0?'#ff5a1f':'#fff'}" stroke="#0c1722" stroke-width="${cur?3:1.4}"/><text x="${x}" y="${y+4.3}" fill="#0c1722">${id}</text></g>`}).join('')}</svg>`}
function openWin(){FL=flight();const p=ac(),L=seatList(p),b=best(FL)==='dir'?'B':'A';S.seats=S.seats.filter(s=>L.includes(s));if(!S.seats.length)autoSeats();seat=S.seats[0]||L[0];const e=FL.ev[0];at=e?clamp(e.t-14/FL.T.m,0,1):.4;shade=.5;
  $('#tempo .b').style.background=lightBar(FL);$('#corre').value=at*1000;$('#t0').textContent=hm(FL.T.t0,FL.T.a.tz);$('#t2').textContent=hm(FL.T.t1,FL.T.a.tz);winMsg();look();
  if(calm){shade=.08;wall()}else{const t0=performance.now(),A=t=>{const k=clamp((t-t0-250)/900,0,1);shade=.5-.44*(1-Math.pow(1-k,3));if($('#janela').hidden)return;wallShade();if(k<1)requestAnimationFrame(A)};requestAnimationFrame(A)}}
const wallShade=()=>$('#estore').firstElementChild.style.transform=`translateY(${(shade-1)*100}%)`;
function autoSeats(){const s=best(FL)==='dir'?'B':'A',L=seatList(ac());S.seats=[...L.filter(x=>x.endsWith(s)),...L.filter(x=>!x.endsWith(s))].slice(0,S.pax)}
function winMsg(){const n=S.pax-S.seats.length;$('#lugm').textContent=`${sunLine(FL)} ${n>0?`Falta${n>1?'m':''} ${n} lugar${n>1?'es':''}.`:''}`;save()}
$('#corre').addEventListener('input',e=>{at=e.target.value/1000;look()});
const pick=e=>{const g=e.target.closest('.as');if(!g||(e.key&&e.key!=='Enter'&&e.key!==' '))return;e.preventDefault?.();const id=g.dataset.s,i=S.seats.indexOf(id);if(i>=0&&seat===id&&S.seats.length>1){S.seats.splice(i,1);seat=S.seats.at(-1)}else{if(i<0){if(S.seats.length>=S.pax)S.seats.shift();S.seats.push(id)}seat=id}winMsg();look();if(e.key)$(`[data-s="${id}"]`)?.focus()};
$('#planta').addEventListener('click',pick);$('#planta').addEventListener('keydown',pick);
$('#auto').onclick=()=>{autoSeats();seat=S.seats[0];const e=FL.ev[0];if(e){at=clamp(e.t-10/FL.T.m,0,1);$('#corre').value=at*1000}winMsg();look()};$('#pista').onclick=()=>go('manete');
{const e=$('#estore');let y0=null,s0;e.addEventListener('pointerdown',v=>{y0=v.clientY;s0=shade;e.setPointerCapture(v.pointerId)});e.addEventListener('pointermove',v=>{if(y0!==null){shade=clamp(s0+(v.clientY-y0)/HO.h,.05,1);wallShade()}});for(const k of['pointerup','pointercancel'])e.addEventListener(k,()=>y0=null)}

/* ---------- the throttle ---------- */
const RUN={v:0,th:0,z:0,go:false,on:false,t:0},EX={carro:'Carro à escada',refeicao:'Refeição',cama:'Cama feita',animal:'Animal a bordo',bebe:'Cadeira de bebé',silencio:'Silêncio'};
function openRun(){Object.assign(RUN,{v:0,th:0,z:0,go:false,on:true,t:0});const T=trip();
  $('#mt').innerHTML=`<h2>${T.a.n} para ${T.b.n}</h2><p class="m num">${dayTxt(S.day)}, ${mm(S.min)}. ${T.p.n}, ${S.pax===1?'1 pessoa':S.pax+' pessoas'}, ${S.seats.length>1?'lugares':'lugar'} ${[...S.seats].sort().join(', ')}<span>.</span> <span>${S.leg?'Preço do regresso':T.v?'Ida e volta':'Estimativa'}:</span> <b>${eur(T.price)}</b></p><div id="ex">${Object.entries(EX).map(([k,t])=>`<button data-x="${k}" aria-pressed="${S.ex.includes(k)}">${t}</button>`).join('')}</div><input id="nome" autocomplete="name" placeholder="Em nome de" aria-label="Em nome de" value="${esc(S.nome)}">`;
  $('#vel p').textContent='Empurre a manete até ao fim para enviar o pedido. Nada é cobrado agora.';$('#sem').hidden=false;$('#mt').style.opacity=1;runDraw();RUN.t=performance.now();requestAnimationFrame(runTick)}
$('#mt').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x,i=S.ex.indexOf(k);i<0?S.ex.push(k):S.ex.splice(i,1);b.setAttribute('aria-pressed',i<0);save()});$('#mt').addEventListener('input',e=>{S.nome=e.target.value;save()});
function runDraw(){const im=$$('#manete img'),sc=1+Math.pow(RUN.z,1.5)*1.5,up=clamp((RUN.v-118)/32,0,1),y=up*up*46;im.forEach((i,k)=>{i.style.transform=`translateY(${y}%) scale(${sc*(1+k*.045*RUN.v/110)})`;if(k)i.style.opacity=clamp(RUN.v/170,0,.5)});
  $('#vel b').textContent=Math.round(RUN.v);const p=$('#punho'),mxx=240-52-16;p.style.bottom=8+RUN.th*mxx+'px';p.setAttribute('aria-valuenow',Math.round(RUN.th*100))}
function runTick(t){if(!RUN.on)return;const dt=Math.min(.05,(t-RUN.t)/1000);RUN.t=t;const pull=RUN.go?62:Math.pow(RUN.th,1.6)*26;RUN.v=clamp(RUN.v+(pull-(RUN.go?0:RUN.v*.55))*dt,0,152);RUN.z+=RUN.v/150*dt*.62;if(!RUN.go&&RUN.v<1)RUN.z*=.9;
  if(RUN.go||RUN.v>.5)runDraw();if(RUN.go){$('#vel p').textContent=RUN.v<105?'A acelerar':RUN.v<128?'Rodar':'No ar';if(RUN.v>146){RUN.on=false;return takeoff()}}requestAnimationFrame(runTick)}
const full=()=>{if(RUN.go)return;RUN.go=true;RUN.th=1;$('#sem').hidden=true;$('#mt').style.transition='opacity .5s';$('#mt').style.opacity=0;runDraw();if(calm){RUN.on=false;takeoff()}};
{const p=$('#punho');let y0=null,t0;const set=v=>{RUN.th=clamp(v,0,1);runDraw();if(RUN.th>.96)full()};p.addEventListener('pointerdown',e=>{y0=e.clientY;t0=RUN.th;p.setPointerCapture(e.pointerId)});p.addEventListener('pointermove',e=>{if(y0!==null&&!RUN.go)set(t0+(y0-e.clientY)/172)});
for(const k of['pointerup','pointercancel'])p.addEventListener(k,()=>{y0=null;if(RUN.go)return;const d=()=>{if(y0!==null||RUN.go)return;RUN.th*=.8;runDraw();if(RUN.th>.01)requestAnimationFrame(d);else RUN.th=0};d()});
p.addEventListener('keydown',e=>{const d={ArrowUp:.12,ArrowRight:.12,ArrowDown:-.12,ArrowLeft:-.12,End:1}[e.key];if(d&&!RUN.go){e.preventDefault();set(RUN.th+d)}})}
$('#sem').onclick=full;
function takeoff(){const T=trip(),c=$('#clarao');S.trips.unshift({id:Math.random().toString(36).slice(2,8).toUpperCase(),from:S.from,to:S.to,day:S.day,min:S.min,pax:S.pax,ac:S.ac,seats:[...S.seats].sort(),ex:[...S.ex],nome:S.nome,price:T.price,leg:S.leg,volta:S.leg?null:S.volta,cab:{...S.cab}});S.leg=null;S.volta=null;save();c.style.opacity=1;setTimeout(()=>{go('viagens');c.style.opacity=0},calm?0:480)}

/* ---------- pages ---------- */
export const reach=p=>{const a=AP[S.from];return Object.values(AP).filter(b=>b.id!==a.id&&km(a,b)<=p.km*.94&&b.rw>=p.m).sort((x,y)=>km(a,y)-km(a,x))[0]};
const PG={
viagens(el){if(!S.trips.length){el.innerHTML=`<div class="in vz"><h1>Ainda não pediu nenhum voo</h1><p>Escolha a hora ao arrastar o sol. O resto demora um minuto.</p><button class="btn" data-go="voar">Planear um voo</button></div>`;return}
  el.innerHTML=`<div class="in">${S.trips.map((t,i)=>{const F=flight(t),T={...F.T,price:t.price},left=T.t0-Date.now(),dd=left/864e5|0,hh=(left%864e5)/36e5|0;return`<article class="passe"><img src="/v/alisio/img/f-${T.p.id}.webp" alt=""><div class="lz" style="background:${lightBar(F)}"></div><div class="c">${own()?'<svg class="sl" aria-hidden="true"><use href="#simb"/></svg>':''}<h1 style="font-size:26px">${left>0?`${dd===1||(!dd&&hh===1)?'Falta':'Faltam'} ${dd?`${dd} ${dd>1?'dias':'dia'}`:''}${dd&&hh?' e ':''}${hh||!dd?`${hh} h`:''}`:'Voo realizado'}</h1><div class="rt"><span><b>${t.from}</b>${T.a.n}</span><i></i><span style="text-align:end"><b>${t.to}</b>${T.b.n}</span></div>
<dl class="num"><div><dt>Partida</dt><dd>${dayShort(t.day)}, ${mm(t.min)}</dd></div><div><dt>Chegada, hora local</dt><dd>${hm(T.t1,T.b.tz)}</dd></div>${T.v?`<div><dt>Regresso</dt><dd>${dayShort(t.volta.day)}, ${mm(t.volta.min)}</dd></div><div><dt>Chega de volta</dt><dd>${hm(T.v.t1,T.a.tz)}</dd></div>`:''}<div><dt>Avião</dt><dd>${T.p.n}</dd></div><div><dt>Lugares</dt><dd>${t.seats.join(', ')||t.pax+' pessoas'}</dd></div><div><dt>Preço${t.leg?'':' estimado'}</dt><dd>${eur(t.price)}</dd></div><div><dt>Pedido</dt><dd>${t.id}${t.nome?', '+esc(t.nome):''}</dd></div></dl>${t.cab?`<p class="cb"><b>A sua cabine</b> <span>${cabTxt(t.cab)}</span></p>`:''}<p>${sunLine(F)}</p>
<ol class="num"><li class="ok"><b>Agora</b>Pedido criado${t.ex.length?`, com ${t.ex.map(k=>EX[k].toLowerCase()).join(', ')}`:''}</li><li><b>A seguir</b>Envie-o por WhatsApp para confirmar avião e preço</li><li><b>${mm((t.min-15+1440)%1440)}</b>${t.ex.includes('carro')?'O carro deixa-o junto à escada':'Chegada ao terminal privado'}</li><li><b>${mm(t.min)}</b>Descolagem</li></ol>
<div class="ac"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${S.brand.w.replace(/\D/g,'')}?text=${encodeURIComponent(msg(t,T))}">Enviar por WhatsApp</a><button class="btn lt" data-cartao="${i}">Ver o cartão do voo</button><button class="btn lt" data-cal="${i}">Pôr no calendário</button><button class="btn lt" data-copy="${i}">Copiar</button><button class="btn lt" data-del="${i}">Cancelar</button></div><p class="nota">O pedido está guardado só neste aparelho até o enviar.</p></div></article>`}).join('')}</div>`;
  const F=flight(S.trips[0]),z=light(F.pts[0].alt);W.L=z;W.hz=.62;W.g=[0,1,0];W.sx=.78;W.sy=F.pts[0].alt>-1?.62-Math.pow(clamp(F.pts[0].alt/76,0,1),.68)*.5:.8;W.mx=.8;W.my=.16;W.dim=1;paintVars2();dirty=true}};
const msg=(t,T)=>tr(`Pedido de voo ${S.brand.n} ${t.id}\n${T.a.n} (${t.from}) para ${T.b.n} (${t.to})\n${dayTxt(t.day)}, ${mm(t.min)}${T.v?`\nRegresso: ${dayTxt(t.volta.day)}, ${mm(t.volta.min)}`:''}\n${T.p.n}, ${t.pax} ${t.pax===1?'pessoa':'pessoas'}${t.seats.length?', lugares '+t.seats.join(', '):''}\n${t.leg?'Preço do regresso':t.volta?'Ida e volta':'Estimativa'}: ${eur(t.price)}${t.cab?'\nCabine: '+cabTxt(t.cab):''}${t.ex.length?'\nA bordo: '+t.ex.map(k=>EX[k]).join(', '):''}${t.nome?'\nEm nome de '+t.nome:''}`);

const LUZ={dia:'luz de dia',tarde:'luz de fim de tarde',noite:'luz de noite'};
export const cabTxt=c=>`${c.temp} °C, ${LUZ[c.luz]}, ${c.beb.toLowerCase()}, ${c.som.toLowerCase()}`;
/* a calendar file with one event per flight */
function ics(t){const T=trip(t),z=m=>new Date(m).toISOString().replace(/[-:]|\.\d+/g,''),ev=(a,b,x,y,n)=>`BEGIN:VEVENT\r\nUID:${t.id}-${n}@alisio\r\nDTSTAMP:${z(Date.now())}\r\nDTSTART:${z(a)}\r\nDTEND:${z(b)}\r\nSUMMARY:${tr(`${x.n} para ${y.n}`)}, ${T.p.n}\r\nLOCATION:${tr(x.n)} (${x.id})\r\nEND:VEVENT\r\n`;
  const s=`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Alisio//PT\r\n${ev(T.t0,T.t1,T.a,T.b,1)}${T.v?ev(T.v.t0,T.v.t1,T.b,T.a,2):''}END:VCALENDAR\r\n`,l=document.createElement('a');l.href=URL.createObjectURL(new Blob([s],{type:'text/calendar'}));l.download=`voo-${t.id}.ics`;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),4e3)}
/* return flights: the price is a straight line in time, from three days out to four hours before departure */
const LG=[['GVA','OPO','zefiro',2,560],['NCE','LIS','suao',1,1060],['FAB','CAT','terral',1,1210],['IBZ','LIS','brisa',3,1130],['DWC','LIS','siroco',3,470]];
function legs(){return LG.map(([from,to,a,n,min])=>{const day=plus(n),T=trip({from,to,ac:a,day,min,pax:1}),start=Math.round(T.price*.8/100)*100,floor=Math.round(T.price*.28/100)*100,t0=T.t0-96*36e5,t1=T.t0-4*36e5,now=price({start,floor,t0,t1},Date.now());return{from,to,ac:a,day,min,start,floor,t0,t1,now,T,L:light(sol(T.t0,T.a.la,T.a.lo).alt)}})}
const price=(l,t)=>Math.round((l.start-(l.start-l.floor)*clamp((t-l.t0)/(l.t1-l.t0),0,1)));
export function takeLeg(l){Object.assign(S,{from:l.from,to:l.to,day:l.day,min:l.min,ac:l.ac,pax:Math.min(S.pax,ac(l.ac).pax),seats:[],volta:null,leg:{price:l.now}});save();go('voar')}
export function flyOn(id){S.ac=id;S.seats=[];S.leg=null;const T=trip();if(T.bad==='range'||T.bad==='rw'){const r=reach(ac());if(T.a.rw<ac().m)S.from='LIS';if(trip().bad&&r)S.to=['GVA','NCE','FAB','MAD','FAO','OPO'].find(x=>!trip({...S,to:x}).bad)||r.id}if(S.pax>ac().pax)S.pax=ac().pax;save();go('voar')}
$('#pagina').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.go)go(d.go);else if(d.cartao)HOOK.cartao(S.trips[d.cartao]);else if(d.cal)ics(S.trips[d.cal]);else if(d.copy){const t=S.trips[d.copy],x=msg(t,{...trip(t),price:t.price});try{await navigator.clipboard.writeText(x);toast('Pedido copiado.')}catch{toast('Este navegador não deixou copiar. Use o WhatsApp.')}}
  else if(d.del){if(b.dataset.sure){S.trips.splice(d.del,1);save();go('viagens');toast('Pedido cancelado.')}else{b.dataset.sure=1;b.textContent='Cancelar mesmo?'}}});

const soma=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return dk(d)};
/* ---------- navigation ---------- */
const AT={};
export function go(v){$('#brinde').classList.remove('on');const step=v==='janela'||v==='manete'?v:'',tab=TABS.includes(v);if(TABS.includes(S.v)&&!$('#v-'+S.v).hidden)AT[S.v]=scrollY;const same=S.v===v&&!S.step;if(!step)S.v=v;S.step=step;save();RUN.on=false;
  $('#janela').hidden=v!=='janela';$('#manete').hidden=v!=='manete';$('#voar').hidden=v!=='voar';$('#sky').hidden=tab||v==='manete';for(const t of TABS)$('#v-'+t).hidden=t!==v;document.documentElement.classList.toggle('preso',!tab);
  $('#topo').hidden=$('#doca').hidden=!!step;const p=$('#pagina');p.hidden=v!=='viagens';head();$$('#doca button').forEach(b=>b.dataset.v===S.v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  if(!step)try{history.replaceState(null,'','#'+v)}catch{}
  if(tab){HOOK.show(v);scrollTo(0,same?0:AT[v]||0)}else{scrollTo(0,0);if(v==='voar')stage();else if(v==='janela'){shade=.5;openWin()}else if(v==='manete'){FL=flight();if(!S.seats.length)autoSeats();openRun()}else if(PG[v]){PG[v](p);p.scrollTop=0}}}
const own=()=>S.brand.n==='Alísio';
function head(){$('#marca b').textContent=S.brand.n;$('#marca .lg1').toggleAttribute('hidden',!own());$('#marca i').hidden=own();$('#lg2').toggleAttribute('hidden',!own());$('#marca').classList.toggle('lg',S.brand.n.length>11);HOOK.brand();$('#vg').textContent=S.trips.length?`Pedidos (${S.trips.length})`:'Pedidos'}
$('#vg').onclick=()=>go('viagens');{const b=$('#idi'),f=()=>{b.textContent=lingua.toUpperCase();document.title=tr('Alísio céu vivo')};f();b.onclick=()=>SHEET.lingua();mudaLingua(f)}$('#doca').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.v)});addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(v!==S.v&&(TABS.includes(v)||v==='voar'||v==='viagens'))go(v)});$('#marca').onclick=()=>SHEET.marca();
$$('[data-volta]').forEach(b=>b.onclick=()=>go(S.step==='manete'?'janela':'voar'));

/* ---------- sheets ---------- */
const D=$('#folha'),FC=$('#fc');let LAND=null;
const open=(t,h)=>{$('#brinde').classList.remove('on');FC.innerHTML=`<header><h2 id="ft">${t}</h2><button data-x aria-label="Fechar">${X}</button></header>${h}`;if(!D.open)D.showModal();D.scrollTop=0},shut=()=>D.close();
D.addEventListener('click',e=>{if(e.target===D||e.target.closest('[data-x]'))shut()});
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’.]/g,' ').replace(/\s+/g,' ').trim();
function cities(kind){const from=kind==='from',c=AP[S.from];
  open(from?'De onde sai?':'Para onde vai?',`<div id="mapa"><canvas aria-hidden="true"></canvas><div class="z"><button data-z="2700">Perto</button><button data-z="6400">Longe</button><button data-z="13500">Mundo</button></div></div><input type="text" id="proc" placeholder="Procurar cidade" autocomplete="off" aria-label="Procurar cidade"><div class="cid"></div><p class="nota">Cada anel é uma hora de voo no ${ac().n}.</p>`);
  let zoom=from?2700:(d=>d<2300?2700:d<5800?6400:13500)(km(c,AP[S.to]));const cx=FC.querySelector('canvas'),hits=[];
  const list=q=>{const n=norm(q||'');FC.querySelector('.cid').innerHTML=Object.values(AP).filter(a=>a.id!==(from?S.to:S.from)&&(!n||norm(a.n+' '+tr(a.n)+' '+a.id).includes(n)||Object.entries(ALIAS).some(([k,v])=>v===a.id&&k.includes(n)))).sort((x,y)=>km(c,x)-km(c,y)).map(a=>{const d=km(c,a),t=trip({...S,[kind]:a.id,leg:null});return`<button data-c="${a.id}"><b>${a.id}</b><span>${a.n}</span><small>${d<8?'atual':from?mil(a.rw)+' m de pista':t.bad?`<span class="nao">outro avião</span>`:dur(mins(ac(),d))}</small></button>`}).join('')||'<p class="nota" style="padding:12px 0">Não voamos daí, por agora. Escolha a cidade mais próxima no mapa.</p>'};
  const draw=()=>{const w=cx.clientWidth,h=cx.clientHeight,r=Math.min(devicePixelRatio||1,2),x=cx.getContext('2d');if(!w)return;cx.width=w*r;cx.height=h*r;x.scale(r,r);const k=Math.min(w,h*1.25)/2/zoom,cy=h/2+(zoom<9000?h*.12:0),sc=c.lo*R,sa=Math.sin(c.la*R),ca=Math.cos(c.la*R),pj=(la,lo)=>{const f=la*R,l=lo*R-sc,sf=Math.sin(f),cf=Math.cos(f),cc=clamp(sa*sf+ca*cf*Math.cos(l),-1,1),a=Math.acos(cc),q=a<1e-6?1:a/Math.sin(a);return[w/2+q*cf*Math.sin(l)*6371*k,cy-q*(ca*sf-sa*cf*Math.cos(l))*6371*k,a]};
    const p=ac(),L=light(12);x.fillStyle='#d9e8f0';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.beginPath();for(const q of LAND||[]){let a=0,b=0,n=0;const pts=[];let ok=false;for(let i=0;i<q.length;i+=2){a+=q[i];b+=q[i+1];const t=pj(b/10,a/10);pts.push(t);if(t[2]<2.75)ok=true}if(!ok)continue;pts.forEach((t,i)=>i?x.lineTo(t[0],t[1]):x.moveTo(t[0],t[1]));x.closePath()}x.fill();
    if(!from){const rng=p.km*.94*k;x.save();x.beginPath();x.rect(0,0,w,h);x.moveTo(w/2+rng,cy);x.arc(w/2,cy,rng,0,2*Math.PI,true);x.fillStyle='rgb(12 23 34/.2)';x.fill('evenodd');x.restore();const st=zoom<3000?1:zoom<7000?1:2;x.strokeStyle='rgb(11 74 111/.28)';x.lineWidth=1;for(let i=st;i*p.kmh*k<Math.max(w,h);i+=st){if(i*p.kmh>p.km*.94)break;x.beginPath();x.arc(w/2,cy,i*p.kmh*k,0,7);x.stroke()}x.strokeStyle='#0b4a6f';x.lineWidth=2;x.beginPath();x.arc(w/2,cy,rng,0,7);x.stroke()}
    const to=AP[S.to];x.strokeStyle='#ff5a1f';x.lineWidth=3;x.beginPath();for(let i=0;i<=40;i++){const g=along(c,to,i/40),t=pj(g.la,g.lo);i?x.lineTo(t[0],t[1]):x.moveTo(t[0],t[1])}if(S.from!==S.to)x.stroke();
    hits.length=0;const box=Object.values(AP).map(a=>{const t=pj(a.la,a.lo);return[t[0]-5,t[1]-5,10,10]});x.font='600 13px "Mona Sans",system-ui';const order=[c,to,...Object.values(AP).filter(a=>a!==c&&a!==to)];for(const a of order){const t=pj(a.la,a.lo);if(t[0]<4||t[0]>w-4||t[1]<4||t[1]>h-4)continue;const sel=a===c||a===to;hits.push([t[0],t[1],a.id]);x.fillStyle=sel?'#ff5a1f':'#0c1722';x.beginPath();x.arc(t[0],t[1],sel?7:4,0,7);x.fill();const tw=x.measureText(tr(a.n)).width;for(const[ox,oy]of[[10,5],[-tw-10,5],[-tw/2,-10],[-tw/2,21]]){const b=[t[0]+ox-2,t[1]+oy-13,tw+4,17];if(b[0]<2||b[0]+b[2]>w-2||b[1]<2||(b[1]+17>h-60&&b[0]+b[2]>w-240)||box.some(q=>b[0]<q[0]+q[2]&&b[0]+b[2]>q[0]&&b[1]<q[1]+q[3]&&b[1]+b[3]>q[1]))continue;box.push(b);x.lineWidth=3.5;x.strokeStyle='rgb(255 255 255/.92)';x.strokeText(tr(a.n),t[0]+ox,t[1]+oy);x.fillStyle='#0c1722';x.fillText(tr(a.n),t[0]+ox,t[1]+oy);break}}
    FC.querySelectorAll('[data-z]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.z===zoom))};
  const set=id=>{shut();change({[kind]:id})};list('');requestAnimationFrame(draw);if(!LAND)fetch('/v/alisio/land.json').then(r=>r.json()).then(j=>{LAND=j;if(D.open)draw()}).catch(()=>{});document.fonts?.ready.then(()=>D.open&&cx.isConnected&&draw());
  cx.onclick=e=>{const b=cx.getBoundingClientRect(),px=e.clientX-b.left,py=e.clientY-b.top,o=hits.map(q=>[Math.hypot(q[0]-px,q[1]-py),q[2]]).sort((m,n)=>m[0]-n[0])[0];if(o&&o[0]<30&&o[1]!==S[from?'to':'from'])set(o[1])};
  FC.querySelector('.z').onclick=e=>{const b=e.target.closest('[data-z]');if(b){zoom=+b.dataset.z;draw()}};$('#proc').oninput=e=>list(e.target.value);FC.querySelector('.cid').onclick=e=>{const b=e.target.closest('[data-c]');if(b)set(b.dataset.c)}}
const NUM={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12},MES=['janeiro','fevereiro','marco','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],DIA=['domingo','segunda','terca','quarta','quinta','sexta','sabado'];
/* reads a sentence such as "amanhã às 9 para Genebra, somos 4" */
function parse(t){let s=' '+emPT(norm(t),lingua).replace(/,/g,' , ')+' ';const o={},names=[...Object.values(AP).flatMap(a=>[[norm(a.n),a.id],[norm(tr(a.n)).replace(/ł/g,'l'),a.id]]),...Object.entries(ALIAS)].sort((a,b)=>b[0].length-a[0].length),found=[];
  for(const[n,id]of names){const i=s.search(new RegExp(`(?<![a-z])${n}(?![a-z])`));if(i>=0){const b=s.slice(0,i);found.push({i,id,from:/\b(de|do|da|desde|em)\s$/.test(b)&&!/\bpara\s(o |a )?$/.test(b)});s=s.slice(0,i)+'#'.repeat(n.length)+s.slice(i+n.length)}}
  found.sort((a,b)=>a.i-b.i);const f=found.find(x=>x.from),g=found.find(x=>!x.from);if(f)o.from=f.id;if(g)o.to=g.id;if(!g&&found.length>1)o.to=found[1].id;
  if(/depois de amanha/.test(s))o.day=plus(2);else if(/amanha/.test(s))o.day=plus(1);else if(/\bhoje\b/.test(s))o.day=plus(0);else{let m=s.match(/\b(\d{1,2})\s*(?:\/|-|de )\s*(\d{1,2}|[a-z]+)/),mo=m&&(+m[2]||MES.findIndex(x=>x.startsWith(m[2]))+1);if(m&&mo>=1&&mo<=12&&+m[1]<=31){const n=new Date;let y=n.getFullYear();if(new Date(y,mo-1,+m[1],23)<n)y++;o.day=dk(new Date(y,mo-1,+m[1],12));s=s.replace(m[0],' ')}else{const w=DIA.findIndex(x=>s.includes(x));if(w>=0)o.day=plus(((w-new Date().getDay()+6)%7)+1)}}
  let m;if((m=s.match(/(?:\bas|\ba|pelas|\bao)\s+(\d{1,2})(?:\s*(?:h|:|e)\s*(\d{2}|meia)?)?(?![\d/])/))||(m=s.match(/\b(\d{1,2})\s*(?:h|:)\s*(\d{2})?/))){let h=+m[1];if(h<24){if(h<8&&/tarde|noite/.test(s))h+=12;o.min=h*60+(m[2]==='meia'?30:+(m[2]||0));s=s.replace(m[0],' ')}}
  else if(/por do sol/.test(s)||/nascer do sol/.test(s)){const q=sunDay(o.from||S.from,o.day||S.day),v=/por do sol/.test(s)?q.dn-40:q.up-25;o.min=Math.round(v/5)*5}else if(/meio[- ]dia/.test(s))o.min=720;else if(/manha(?!a)/.test(s.replace(/amanha/g,'')))o.min=540;else if(/\btarde\b/.test(s))o.min=930;else if(/\bnoite\b/.test(s))o.min=1230;
  if((m=s.match(/eu e mais (\d+|[a-z]+)/)||s.match(/com mais (\d+|[a-z]+)/))&&(+m[1]||NUM[m[1]]))o.pax=(+m[1]||NUM[m[1]])+1;else if((m=s.match(/(?:somos|para|vamos)\s+(\d+|[a-z]+)\b/))&&(+m[1]||NUM[m[1]]))o.pax=+m[1]||NUM[m[1]];else if((m=s.match(/\b(\d+|[a-z]+)\s+(?:pessoas|passageiros|lugares|adultos)/))&&(+m[1]||NUM[m[1]]))o.pax=+m[1]||NUM[m[1]];else if(/sozinh/.test(s))o.pax=1;else if(/casal|a dois/.test(s))o.pax=2;
  if(o.pax)o.pax=clamp(o.pax,1,19);if(o.min!==undefined)o.min=clamp(o.min,M0,M1);const p=AC.find(a=>new RegExp(`\\b(no|o|em|com o)\\s+${norm(a.n)}\\b`).test(s));if(p)o.ac=p.id;return o}
const SHEET={lingua(){open('Idioma',`<div class="ops lgs" data-nt>${Object.entries(LINGUAS).map(([k,n])=>`<button data-l="${k}" lang="${k}" aria-pressed="${k===lingua}">${n}</button>`).join('')}</div>`);FC.onclick=e=>{const b=e.target.closest('[data-l]');if(b){FC.onclick=null;shut();poeLingua(b.dataset.l)}}},from:()=>cities('from'),to:()=>cities('to'),
  day(){let b=new Date(S.day+'T12:00');b.setDate(1);const dr=()=>{const y=b.getFullYear(),m=b.getMonth(),n=new Date(y,m+1,0).getDate(),s=(new Date(y,m,1).getDay()+6)%7,min=plus(0),max=plus(330);
    const q=sunDay(S.from,S.day);open('Que dia?',`<div class="mes"><button data-m="-1" aria-label="Mês anterior">‹</button><span>${b.toLocaleDateString('pt-PT',{month:'long',year:'numeric'})}</span><button data-m="1" aria-label="Mês seguinte">›</button></div><div class="cal num">${['seg','ter','qua','qui','sex','sáb','dom'].map(d=>`<span>${d}</span>`).join('')}${'<i></i>'.repeat(s)}${Array.from({length:n},(_,i)=>{const k=`${y}-${pad(m+1)}-${pad(i+1)}`;return`<button data-d="${k}" aria-pressed="${k===S.day}" aria-label="${dayTxt(k)}" ${k<min||k>max?'disabled':''}>${i+1}</button>`}).join('')}</div><p class="nota">Em ${AP[S.from].n}, nesse dia o sol nasce às ${mm(q.up||0)} e põe-se às ${mm(q.dn||0)}.</p>`);
    FC.onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.m){b=new Date(y,m+ +t.dataset.m,1,12);if(dk(new Date(b.getFullYear(),b.getMonth()+1,0))<min)b=new Date(y,m,1,12);dr()}else if(t.dataset.d){FC.onclick=null;shut();change({day:t.dataset.d})}}};dr()},
  min(){const q=sunDay(S.from,S.day),r=n=>Math.round(n/5)*5;open('A que horas?',`<div class="passo"><button data-n="-15" aria-label="Menos 15 minutos">−</button><b class="num" id="hh" style="font-size:58px">${mm(S.min)}</b><button data-n="15" aria-label="Mais 15 minutos">+</button></div><div class="ops">${[['Descolar com o nascer do sol',r((q.up||420)-10)],['Chegar cedo, sair às oito',480],['Depois do almoço',870],['Ver o pôr do sol no ar',r((q.dn||1080)-40)]].map(([t,m])=>`<button data-h="${m}">${t}, <b class="num">${mm(clamp(m,M0,M1))}</b></button>`).join('')}</div>`);
    FC.onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.n){change({min:clamp(S.min+ +t.dataset.n,M0,M1)});$('#hh').textContent=mm(S.min)}else if(t.dataset.h){FC.onclick=null;shut();change({min:clamp(+t.dataset.h,M0,M1),tip:true})}}},
  volta(){const T=trip();const opt=[['No mesmo dia, ao fim da tarde',S.day,1140],['No dia seguinte de manhã',soma(S.day,1),600],['Dois dias depois',soma(S.day,2),1020],['Uma semana depois',soma(S.day,7),1020]].filter(o=>toUTC(o[1],o[2],T.b.tz)>=T.t1+27e5);let v=S.volta||{day:(opt[0]||opt[1])[1],min:(opt[0]||opt[1])[2]};
    const dr=()=>{open('E a volta?',`<div class="ops"><button data-ida aria-pressed="${!S.volta}">Só ida</button>${opt.map(([t,d,m])=>`<button data-v="${d}|${m}" aria-pressed="${!!S.volta&&S.volta.day===d&&S.volta.min===m}">${t}, <b class="num">${mm(m)}</b></button>`).join('')}</div><div class="passo dv"><button data-dd="-1" aria-label="Um dia antes">−</button><b>${dayTxt(v.day)}</b><button data-dd="1" aria-label="Um dia depois">+</button></div><div class="passo dv"><button data-dm="-15" aria-label="Menos 15 minutos">−</button><b class="num">${mm(v.min)}</b><button data-dm="15" aria-label="Mais 15 minutos">+</button></div><button class="btn" data-ok>Voltar nesta data</button><p class="nota">Hora de ${T.b.n}. O mesmo avião espera por si.</p>`);
      FC.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.ida!==undefined){FC.onclick=null;shut();change({volta:null})}else if(d.v){const[x,m]=d.v.split('|');FC.onclick=null;shut();change({volta:{day:x,min:+m}})}else if(d.dd){const n=soma(v.day,+d.dd);if(n>=S.day)v={...v,day:n};dr()}else if(d.dm){v={...v,min:clamp(v.min+ +d.dm,M0,M1)};dr()}else if(d.ok!==undefined){FC.onclick=null;shut();change({volta:v})}}};dr()},
  pax(){open('Quantas pessoas?',`<div class="passo"><button data-n="-1" aria-label="Menos uma">−</button><b class="num" id="nn" aria-live="polite">${S.pax}</b><button data-n="1" aria-label="Mais uma">+</button></div><p id="np" style="min-height:3em"></p><button class="btn" data-x>Pronto</button>`);const up=()=>{$('#nn').textContent=S.pax;const f=fits(S);$('#np').textContent=f.length?`Servem ${f.length===1?'este avião':f.length+' aviões'}: ${f.map(p=>p.n).join(', ')}.`:'Nenhum avião da frota faz esta viagem sem parar.'};up();FC.onclick=e=>{const t=e.target.closest('[data-n]');if(t){change({pax:clamp(S.pax+ +t.dataset.n,1,19)});up()}}},
  escrever(){open('Escreva como fala',`<input type="text" id="diz" autocomplete="off" placeholder="Amanhã às 9 para Genebra, somos 4" aria-label="A sua viagem"><p id="leu" aria-live="polite"></p><button class="btn" id="usar" disabled style="opacity:.45">Usar esta viagem</button><div class="ops">${['Sexta ao pôr do sol para Ibiza, somos 6','De Cascais para Madrid amanhã às 8h30, sozinho','Sábado de manhã para St. Moritz, a dois'].map(t=>`<button data-t="${t}">${t}</button>`).join('')}</div>`);
    let o={};const rd=()=>{o=parse($('#diz').value);const n=Object.keys(o).length,s={...S,...o,leg:null},T=trip(s);$('#leu').textContent=n?`${T.a.n} para ${T.b.n}, ${dayShort(s.day)} às ${mm(s.min)}, ${s.pax===1?'1 pessoa':s.pax+' pessoas'}.`:$('#diz').value?'Falta uma cidade, um dia ou uma hora.':'';$('#usar').disabled=!n;$('#usar').style.opacity=n?1:.45};
    const use=()=>{if(Object.keys(o).length){shut();change({tip:true,...o})}};$('#diz').oninput=rd;$('#diz').onkeydown=e=>{if(e.key==='Enter')use()};$('#usar').onclick=use;FC.onclick=e=>{const t=e.target.closest('[data-t]');if(t){$('#diz').value=t.dataset.t;rd()}}},
  marca(){open('A app com a sua marca',`<p>Para mostrar a um operador ou aeródromo como fica com o nome deles. Fica guardado só neste aparelho.</p><label>Nome da empresa<input type="text" id="bn" maxlength="26" value="${esc(S.brand.n)}"></label><label>WhatsApp que recebe os pedidos<input type="tel" id="bw" placeholder="351 e o número" value="${esc(S.brand.w)}"></label><label>Base<span class="ops" id="bb" style="grid-template-columns:1fr 1fr">${['LIS','CAT','PSO','OPO','FAO','FNC'].map(k=>`<button data-b="${k}" aria-pressed="${k===S.from}" style="${k===S.from?'background:var(--ink);color:#fff':''}">${AP[k].n}</button>`).join('')}</span></label><button class="btn" id="bs">Aplicar</button>`);
    let base=null;FC.onclick=e=>{const t=e.target.closest('[data-b]');if(t){base=t.dataset.b;FC.querySelectorAll('[data-b]').forEach(b=>{const on=b===t;b.setAttribute('aria-pressed',on);b.style.cssText=on?'background:var(--ink);color:#fff':''})}else if(e.target.id==='bs'){S.brand={n:$('#bn').value.trim()||'Alísio',w:$('#bw').value.trim()};FC.onclick=null;shut();head();if(base){change({from:base});if(S.v==='viagens')go(S.v)}else{save();if(S.v==='viagens')go('viagens')}}}}};
D.addEventListener('close',()=>{FC.onclick=null});

/* ---------- start ---------- */
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(S.step==='janela')look();else if(S.v==='voar'&&!S.step)stage();dirty=true},60)});
export function start(h){let k={};try{k=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{}const hot=h&&h.from,n=hot?h:k,ok=v=>TABS.includes(v)||v==='voar'||v==='viagens';S={...boot(),...n,brand:{...boot().brand,...n.brand}};if(!AP[S.from])S.from='LIS';if(!AP[S.to])S.to='FAB';if(!ac())S.ac='boreas';S.trips=S.trips.filter(t=>ac(t.ac));if(S.volta&&S.volta.day<plus(0))S.volta=null;if(!(S.day>=plus(0))){S.day=plus(2);S.leg=null}
  window.claude?.hot?.snapshot(()=>S);const st=hot?S.step:'',hs=location.hash.slice(1),v=hot&&ok(S.v)?S.v:ok(hs)?hs:'inicio';W.L=light(6);paintVars2();if(st&&!hot)S.step='';S.v=v;go(v);if(st)go(st);snap();requestAnimationFrame(frame);document.fonts?.ready.then(()=>{if(S.v==='voar'&&!S.step)stage();else if(TABS.includes(S.v))HOOK.show(S.v)})}
export const snap=()=>{Object.assign(V,{fog:W.fog,hz:W.hz,sx:W.sx,sy:W.sy,mx:W.mx,my:W.my,dim:W.dim,g:[...W.g],L:W.L})};
export{S,save,ac,trip,fits,flight,sunLine,lightBar,near,sol,light,css,km,along,mins,hm,mm,dayShort,plus,eur,mil,dur,clamp,pad,esc,calm,load,legs,price,dk2,sunDay,SHEET,EX,RATIO,zone,toUTC,offs,justo,cities,soma,open as folha,dayTxt as dataLonga};
