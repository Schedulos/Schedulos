/* The page of one aircraft: photograph, figures, cabin plan by day and by night, how far it goes, and whether you fit. */
import{S,save,ac,trip,km,eur,mil,clamp,esc,calm,HOOK,flyOn,go}from'./app.js?v=7';
import{AP,AC,GR}from'./data.js?v=7';
import{T as tr,mudaLingua}from'./idioma.js?v=7';
const $=s=>document.querySelector(s),R=Math.PI/180,D=$('#ficha'),C=$('#fcorpo');
export const MALAS=[['Mala de cabine',.045],['Mala grande',.13],['Tacos de golfe',.16],['Esquis',.09],['Bicicleta em caixa',.38],['Carrinho de bebé',.16],['Prancha de surf',.2]];
let P=null,noite=false,LAND=null;

/* ---------- cabin plan ---------- */
/* zones: height in the drawing, title, by day, by night, beds at night */
const Z={o:[50,'Copa','Refeições acabadas a bordo'],q:[92,'Quatro poltronas','Frente a frente, com mesa','Juntam-se em duas camas',2],j:[98,'Mesa para quatro','Jantar ou reunião','Pequeno-almoço sem pressa',0],l:[96,'Sala','Sofá e poltrona','O sofá faz-se cama',1],m:[84,'Sala de cinema','Sofá de três lugares','O sofá faz-se cama',1],p:[46,'Duas poltronas','Viradas para a frente','Encosto quase deitado',0],c:[112,'Quarto','Cama de casal','Cama feita, luz baixa',2],w:[42,'Casa de banho',''],b:[34,'Bagagem','']};
const sono=p=>p.k==='longo'||p.k==='medio'?[...p.z].reduce((s,z)=>s+(Z[z][4]||0),0):0;
function planta(p){const w=132,x0=14,x1=x0+w,mx=x0+w/2;let y=78,h=78,g='',t='';
  const ln='stroke="currentColor" stroke-width="1.3" fill="none"',seat=(x,y,d,s=27)=>`<g transform="translate(${x} ${y}) rotate(${d})"><rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" rx="6" fill="var(--as)"/><path d="M${-s/2+1} ${s/2-5}H${s/2-1}M${-s/2+5} ${-s/2+2}V${s/2-5}M${s/2-5} ${-s/2+2}V${s/2-5}" stroke="var(--cs)" stroke-width="1.2" fill="none"/></g>`,bed=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="var(--ca)"/><rect x="${x+3}" y="${y+3}" width="${w-6}" height="11" rx="3.500" fill="var(--al)"/><path d="M${x} ${y+h*.42}H${x+w}" stroke="var(--cs)" stroke-width="1"/>`,tab=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="var(--md)"/>`;
  for(const k of p.z){const z=Z[k],H=z[0],n=noite&&sono(p)>0,yc=y+H/2;
    if(k==='o')g+=tab(x0+7,y+6,24,H-12)+`<circle cx="${x0+19}" cy="${yc-7}" r="5" ${ln}/><circle cx="${x0+19}" cy="${yc+9}" r="5" ${ln}/>`+tab(x1-31,y+6,24,H-12);
    if(k==='q')g+=n?bed(x0+8,y+7,32,H-14)+bed(x1-40,y+7,32,H-14):seat(x0+24,y+20,180)+seat(x0+24,y+H-20,0)+tab(x0+10,yc-6,28,12)+seat(x1-24,y+20,180)+seat(x1-24,y+H-20,0)+tab(x1-38,yc-6,28,12);
    if(k==='j')g+=seat(x0+22,y+22,180)+seat(x0+58,y+22,180)+seat(x0+22,y+H-22,0)+seat(x0+58,y+H-22,0)+tab(x0+7,yc-9,68,18)+tab(x1-20,y+10,13,H-20);
    if(k==='l')g+=(n?bed(x0+7,y+7,30,H-14):`<rect x="${x0+7}" y="${y+8}" width="28" height="${H-16}" rx="6" fill="var(--as)"/><path d="M${x0+14} ${y+10}V${y+H-10}M${x0+14} ${y+8+(H-16)/3}H${x0+35}M${x0+14} ${y+8+(H-16)*2/3}H${x0+35}" stroke="var(--cs)" stroke-width="1.2"/>`)+tab(x0+50,yc-14,18,28)+seat(x1-24,yc,-90,30);
    if(k==='m')g+=(n?bed(x0+7,y+7,30,H-14):`<rect x="${x0+7}" y="${y+7}" width="28" height="${H-14}" rx="6" fill="var(--as)"/><path d="M${x0+14} ${y+9}V${y+H-9}" stroke="var(--cs)" stroke-width="1.2"/>`)+`<path d="M${x1-9} ${y+14}V${y+H-14}" stroke="currentColor" stroke-width="3"/>`;
    if(k==='p')g+=seat(x0+24,yc,0)+seat(x1-24,yc,0);
    if(k==='c')g+=bed(mx-36,y+10,72,H-20)+tab(x0+7,y+12,17,17)+tab(x1-24,y+12,17,17);
    if(k==='w')g+=`<rect x="${x0+8}" y="${y+6}" width="46" height="${H-12}" rx="4" ${ln}/><ellipse cx="${x0+22}" cy="${yc}" rx="8" ry="9" ${ln}/>`;
    if(k==='b')g+=`<path d="M${x0+12} ${y+9}H${x1-12}M${x0+12} ${yc+2}H${x1-12}" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 5"/>`;
    g+=`<path d="M${x0+3} ${y+H}H${mx-13}M${mx+13} ${y+H}H${x1-3}" stroke="currentColor" stroke-width="1" opacity=".55"/>`;
    t+=`<path d="M${x1+6} ${yc}H${x1+24}" stroke="currentColor" stroke-width="1" opacity=".5"/><text x="${x1+32}" y="${yc+(z[2]?-3:5)}" class="z1">${z[1]}</text>${z[2]?`<text x="${x1+32}" y="${yc+15}" class="z2">${n&&z[3]?z[3]:z[2]}</text>`:''}`;y+=H}
  const Y=y;return`<svg viewBox="0 0 400 ${Y+64}" role="img" aria-label="Planta da cabine, nariz em cima"><path d="M${x0} 82C${x0} 40 ${mx-24} 8 ${mx} 8S${x1} 40 ${x1} 82V${Y}C${x1} ${Y+26} ${mx+26} ${Y+56} ${mx} ${Y+56}S${x0} ${Y+26} ${x0} ${Y}Z" fill="var(--fu)" stroke="currentColor" stroke-width="1.5"/><path d="M${mx-34} 48Q${mx} 28 ${mx+34} 48M${mx-34} 48L${mx-30} 58Q${mx} 42 ${mx+30} 58L${mx+34} 48" ${ln}/><path d="M${x0+2} 76H${x1-2}" stroke="currentColor" stroke-width="1" opacity=".55"/>${g}${t}</svg>`}
function pl(){$('#fpl').innerHTML=planta(P);const n=sono(P);$('#fpn').hidden=!n;$('#fpn').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.n==='1')===noite));$('#fps').textContent=!n?`${P.pax} lugares sentados.`:noite?`Dormem ${n} pessoas.`:`${P.pax} lugares sentados.`}

/* ---------- how far ---------- */
function mapa(){const c=$('#fmapa'),w=c.clientWidth,h=c.clientHeight,r=Math.min(devicePixelRatio||1,2);if(!w)return;c.width=w*r;c.height=h*r;const x=c.getContext('2d');x.scale(r,r);const o=AP[S.from],rg=P.km*.94,zoom=Math.max(1500,rg*1.07),k=Math.min(w,h)/2/zoom,sc=o.lo*R,sa=Math.sin(o.la*R),ca=Math.cos(o.la*R);
  const pj=(la,lo)=>{const f=la*R,l=lo*R-sc,sf=Math.sin(f),cf=Math.cos(f),cc=clamp(sa*sf+ca*cf*Math.cos(l),-1,1),a=Math.acos(cc),q=a<1e-6?1:a/Math.sin(a);return[w/2+q*cf*Math.sin(l)*6371*k,h/2-q*(ca*sf-sa*cf*Math.cos(l))*6371*k,a]};
  x.fillStyle='#0f1622';x.fillRect(0,0,w,h);x.beginPath();for(const q of LAND||[]){let a=0,b=0,ok=false;const p=[];for(let i=0;i<q.length;i+=2){a+=q[i];b+=q[i+1];const t=pj(b/10,a/10);p.push(t);if(t[2]<2.7)ok=true}if(!ok)continue;p.forEach((t,i)=>i?x.lineTo(t[0],t[1]):x.moveTo(t[0],t[1]));x.closePath()}x.fillStyle='#263142';x.fill();
  const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,rg*k);g.addColorStop(0,'rgba(236,228,214,.16)');g.addColorStop(1,'rgba(236,228,214,.05)');x.beginPath();x.arc(w/2,h/2,rg*k,0,7);x.fillStyle=g;x.fill();x.lineWidth=1.3;x.strokeStyle='#ece4d6';x.stroke();
  const L=Object.values(AP).filter(a=>a!==o).map(a=>({a,d:km(o,a),t:pj(a.la,a.lo)})),ok=L.filter(v=>v.d<=rg&&v.a.rw>=P.m).sort((m,n)=>n.d-m.d),bx=[[w/2-60,h/2-22,120,44]];x.font='500 13px "Mona Sans",system-ui';
  for(const v of L){const y=v.d<=rg&&v.a.rw>=P.m;x.fillStyle=y?'#ece4d6':'#566173';x.beginPath();x.arc(v.t[0],v.t[1],y?2.8:2,0,7);x.fill()}
  for(const v of ok){const n=tr(v.a.n),tw=x.measureText(n).width;for(const[ox,oy]of[[8,4],[-tw-8,4],[-tw/2,-9],[-tw/2,18]]){const b=[v.t[0]+ox-3,v.t[1]+oy-12,tw+6,16];if(b[0]<4||b[0]+b[2]>w-4||b[1]<4||b[1]+16>h-4||bx.some(q=>b[0]<q[0]+q[2]&&b[0]+b[2]>q[0]&&b[1]<q[1]+q[3]&&b[1]+b[3]>q[1]))continue;bx.push(b);x.lineWidth=3.5;x.strokeStyle='#0f1622';x.strokeText(n,v.t[0]+ox,v.t[1]+oy);x.fillStyle='#f4efe6';x.fillText(n,v.t[0]+ox,v.t[1]+oy);break}if(bx.length>11)break}
  x.fillStyle='#ff5a1f';x.beginPath();x.arc(w/2,h/2,5,0,7);x.fill();x.font='600 14px "Mona Sans",system-ui';const n=tr(o.n);x.lineWidth=4;x.strokeStyle='#0f1622';x.textAlign='center';x.strokeText(n,w/2,h/2+21);x.fillStyle='#fff';x.fillText(n,w/2,h/2+21);x.textAlign='left';
  const m=ok[0];$('#fate').textContent=o.rw<P.m?`Com carga máxima, a pista de ${o.n} é curta para ele.`:!m?`De ${o.n}, serve para voos curtos à volta da cidade.`:ok.length===1?`De ${o.n}, chega a ${m.a.n} sem parar.`:`De ${o.n}, chega a ${ok.length} cidades sem parar. A mais longe é ${m.a.n}.`}

/* ---------- do I fit ---------- */
function corpo(){const H=S.alt/100,c=P.ch,k=92,base=226,w=c*1.16*k,x=150,top=base-c*k,ok=c>=H,h=H*k,hd=h*.066,px=x,col='var(--as)';
  const pe=ok?`<circle cx="${px}" cy="${base-h+hd}" r="${hd}"/><path d="M${px-h*.1} ${base-h*.52}V${base-h*.76}Q${px-h*.1} ${base-h*.835} ${px} ${base-h*.835}T${px+h*.1} ${base-h*.76}V${base-h*.52}Q${px+h*.1} ${base-h*.49} ${px+h*.066} ${base-h*.49}V${base-3}Q${px} ${base+1} ${px-h*.066} ${base-3}V${base-h*.49}Q${px-h*.1} ${base-h*.49} ${px-h*.1} ${base-h*.52}Z"/>`:`<path d="M${px-h*.02} ${base-h*.05}L${px-h*.045} ${base-Math.min(h*.42,c*k*.5)}L${px+h*.03} ${top+hd*2.9}" fill="none" stroke="${col}" stroke-width="${h*.115}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${px+h*.12}" cy="${top+hd*1.5}" r="${hd}"/>`;
  $('#fcorte').innerHTML=`<path d="M${x-w/2} ${base}C${x-w/2-16} ${base-c*k*.45} ${x-w/2+2} ${top} ${x} ${top}S${x+w/2+16} ${base-c*k*.45} ${x+w/2} ${base}Z" fill="var(--fu)" stroke="currentColor" stroke-width="1.6"/><g fill="${col}">${pe}</g><path d="M${x+w/2+30} ${top}V${base}M${x+w/2+24} ${top}h12M${x+w/2+24} ${base}h12" stroke="currentColor" fill="none" opacity=".6"/><text x="${x+w/2+42}" y="${(top+base)/2+5}">${P.ch.toFixed(2).replace('.',',')} m</text>`;
  $('#fpe').textContent=`Com ${(S.alt/100).toFixed(2).replace('.',',')} m, ${ok?'fica de pé.':'anda de cabeça baixa.'}`}
function malas(){const v=MALAS.reduce((s,m,i)=>s+(S.mala[i]||0)*m[1],0),n=Object.values(S.mala).reduce((a,b)=>a+b,0),f=v/P.por;D.querySelectorAll('[data-ml]').forEach(b=>{const i=b.dataset.ml;if(i==='x'){b.hidden=!n;return}const c=S.mala[i]||0;b.setAttribute('aria-pressed',c>0);b.querySelector('b').textContent=c||''});$('#fpor i').style.width=Math.min(100,f*100)+'%';$('#fpor').classList.toggle('cheio',f>1);
  $('#fml').textContent=!n?`O porão leva cerca de ${P.por.toFixed(1).replace('.',',')} m³.`:f>1?'Não cabe tudo. Veja um avião maior.':`Cabe tudo e ainda sobra ${clamp(Math.round((1-f)*100),1,99)} % do porão.`}

/* ---------- the page ---------- */
const prox=n=>AC[(AC.indexOf(P)+n+AC.length)%AC.length];
function monta(){const p=P,q=prox(1),l=(t,v)=>`<div><dt>${t}</dt><dd>${v}</dd></div>`;
  C.innerHTML=`<header class="fh"><img src="/v/alisio/img/f-${p.id}.webp" alt="${p.n}" style="object-position:${p.fo}% 50%"><button class="fx1" data-fecha aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="t"><h2 class="gg" id="fnome">${p.n}</h2><p>${p.vento}</p></div></header>
<section class="fs"><p class="lead">${p.cab}</p><dl class="nm">${l('Tipo',p.t)}${l('Pessoas',p.pax)}${l('Alcance',mil(p.km)+' km')}${l('Velocidade',p.kmh+' km/h')}${l('Pista',p.m?mil(p.m)+' m':'Não precisa')}${l('Altura da cabine',p.ch.toFixed(2).replace('.',',')+' m')}</dl></section>
<figure class="fi"><img src="/v/alisio/img/${p.int}.webp" alt="Cabine do ${p.n}" loading="lazy" style="object-position:${p.ip}"></figure>
<section class="fs dois"><div><h3 class="g2">A cabine por dentro</h3><p id="fps" aria-live="polite"></p><div class="seg" id="fpn"><button data-n="0">De dia</button><button data-n="1">De noite</button></div></div><div id="fpl"></div></section>
<section class="fs"><h3 class="g2">Até onde vai</h3><p id="fate"></p><canvas id="fmapa" role="img" aria-label="Mapa do alcance"></canvas></section>
<section class="fs dois"><div><h3 class="g2">Cabe de pé?</h3><svg id="fcorte" viewBox="0 0 340 236" role="img" aria-label="A sua altura dentro da cabine"></svg><p id="fpe" aria-live="polite"></p><input class="fio" type="range" id="falt" min="150" max="205" value="${S.alt}" aria-label="A sua altura em centímetros"></div><div><h3 class="g2">Cabe a bagagem?</h3><p>Toque no que vai levar.</p><div class="chips">${MALAS.map(([n],i)=>`<button data-ml="${i}">${n}<b></b></button>`).join('')}<button data-ml="x" hidden>Esvaziar</button></div><div class="barra" id="fpor"><i></i></div><p id="fml" aria-live="polite"></p></div></section>
<button class="fprox" data-ficha="${q.id}"><img src="/v/alisio/img/f-${q.id}.webp" alt="" loading="lazy" style="object-position:${q.fo}% 45%"><span><small>A seguir na frota</small><b>${q.n}</b></span></button>
<div class="fcta"><p><small>Preço por hora, exemplo</small><b>${eur(p.eur)}</b></p><button class="btn" data-voar>Voar no ${p.n}</button></div>`;
  pl();corpo();malas();requestAnimationFrame(mapa);if(!LAND)fetch('/v/alisio/land.json').then(r=>r.json()).then(j=>{LAND=j;if(D.open)mapa()}).catch(()=>{});document.fonts?.ready.then(()=>D.open&&mapa())}
/* the photograph that was touched grows until it is the page (view transition); elsewhere it simply opens */
const VT=!calm&&!!document.startViewTransition,pronta=()=>{const i=C.querySelector('.fh>img');return Promise.race([i.decode().catch(()=>{}),new Promise(r=>setTimeout(r,250))])};
function mostra(id){P=AC.find(a=>a.id===id)||AC[1];noite=false;monta();if(!D.open){D.showModal();try{history.pushState({f:1},'')}catch{}}D.scrollTop=0}
let vindo=null;
export function abre(id,de){const dentro=D.open;if(!VT){vindo=null;return mostra(id)}if(!dentro)vindo=de||null;if(de)de.style.viewTransitionName='foto';D.classList.add('vt');
  const v=document.startViewTransition(async()=>{if(de)de.style.viewTransitionName='';mostra(id);const h=C.querySelector('.fh');if(de)h.style.viewTransitionName='foto';await pronta()});
  v.finished.finally(()=>{D.classList.remove('vt');const h=C.querySelector('.fh');if(h)h.style.viewTransitionName=''})}
function sai(){const h=C.querySelector('.fh'),o=vindo?.isConnected&&vindo.closest(`[data-ficha="${P.id}"]`)?vindo:null;if(!VT||D.scrollTop>innerHeight*.5)return D.close();if(o)h.style.viewTransitionName='foto';
  const v=document.startViewTransition(()=>{h.style.viewTransitionName='';if(o)o.style.viewTransitionName='foto';D.close()});v.finished.finally(()=>{if(o)o.style.viewTransitionName=''})}
let depois=null;const corre=()=>{const g=depois;depois=null;g?.()};
D.addEventListener('close',()=>{let volta=false;try{if(history.state?.f){volta=true;history.back()}}catch{}setTimeout(corre,volta?260:0)});addEventListener('popstate',()=>{if(D.open)D.close();else corre()});
D.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.fecha!==undefined)sai();else if(d.n!==undefined){noite=d.n==='1';pl()}else if(d.ficha)abre(d.ficha,b);else if(d.ml!==undefined){if(d.ml==='x')S.mala={};else S.mala[d.ml]=((S.mala[d.ml]||0)+1)%7;save();malas()}else if(d.voar!==undefined){const id=P.id;depois=()=>flyOn(id);D.close()}});
D.addEventListener('input',e=>{if(e.target.id==='falt'){S.alt=+e.target.value;save();corpo()}});
addEventListener('resize',()=>D.open&&mapa());mudaLingua(()=>D.open&&mapa());HOOK.ficha=abre;
