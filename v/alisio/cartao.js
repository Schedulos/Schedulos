/* The boarding card: one picture per request. The strip carries the colours of the sky along that very flight. */
import{S,flight,sunLine,light,css,hm,mm,folha,toast,dataLonga}from'./app.js?v=7';
import{T as tr}from'./idioma.js?v=7';
const W=1080,H=1620,M=76,F=(w,s,x='expanded')=>`${w} ${x} ${s}px "Mona Sans",system-ui,sans-serif`;
const img=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
function simbolo(c,x,y,w){const p=(d,f,r)=>{c.save();c.clip(d);f();c.restore()};c.save();c.translate(x+w/2,y+w*.381);c.scale(w/202,w/202);c.lineWidth=13;c.strokeStyle='#fff';c.beginPath();c.ellipse(0,0,93.5,69.5,0,0,7);c.stroke();
  p(new Path2D('M-110 -90H110V-60L60 -45L48 -8L24 6L-110 34Z'),()=>{c.fillStyle='#ff5a1f';c.beginPath();c.arc(-13,15,35,0,7);c.fill()});const e=new Path2D;e.ellipse(0,0,87.5,63.5,0,0,7);
  p(e,()=>{c.fillStyle='#fff';c.fill(new Path2D('M-110 43L26 14.5C40 11.5 47 4.5 51 -6L61 -31H68.5C66.5 -7 62 7 49 16.5C37 25 12 32 -24 47L-110 86Z'))});c.restore()}
function linhas(c,t,w){const o=[];let l='';for(const p of t.split(' ')){const n=l?l+' '+p:p;if(c.measureText(n).width>w&&l){o.push(l);l=p}else l=n}o.push(l);return o}
export async function desenha(t){const f=flight(t),{a,b,p}=f.T,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  const[i]=await Promise.all([img(`/v/alisio/img/f-${p.id}.webp`),...[F(230,190),F(300,54),F(400,34,'normal')].map(x=>document.fonts.load(x).catch(()=>{}))]);
  c.fillStyle='#0a0f18';c.fillRect(0,0,W,H);const ph=990;if(i){const k=Math.max(W/i.width,ph/i.height),iw=i.width*k,ih=i.height*k;c.drawImage(i,(W-iw)*p.fo/100,(ph-ih)/2,iw,ih)}
  let g=c.createLinearGradient(0,0,0,ph);g.addColorStop(0,'rgba(8,13,21,.6)');g.addColorStop(.24,'rgba(8,13,21,0)');g.addColorStop(.52,'rgba(8,13,21,0)');g.addColorStop(.84,'rgba(10,15,24,.82)');g.addColorStop(1,'#0a0f18');c.fillStyle=g;c.fillRect(0,0,W,ph+2);
  const tx=(s,x,y,font,cor='#fff',al='left')=>{c.font=font;c.fillStyle=cor;c.textAlign=al;c.fillText(s,x,y)},own=S.brand.n==='Alísio';
  if(own)simbolo(c,M,62,112);tx(S.brand.n,M+(own?136:0),118,F(400,42));tx(t.id,W-M,116,F(400,32,'normal'),'#e3e7eb','right');
  let s=196;c.font=F(230,s);const lw=x=>c.measureText(x).width;while(lw(a.id)+lw(b.id)>W-2*M-70){s-=4;c.font=F(230,s)}
  tx(a.id,M-s*.05,1010,F(230,s));tx(b.id,W-M+s*.02,1010,F(230,s),'#fff','right');tx(tr(a.n),M,1066,F(400,36,'normal'),'#d5dae0');tx(tr(b.n),W-M,1066,F(400,36,'normal'),'#d5dae0','right');
  const x0=M,x1=W-M,y=1128;g=c.createLinearGradient(x0,0,x1,0);for(const q of f.pts){const L=light(q.see-1);g.addColorStop(Math.min(1,Math.max(0,q.t)),css(L.hor.map((v,j)=>v*.6+L.mid[j]*.4)))}c.fillStyle=g;c.beginPath();c.roundRect(x0,y,x1-x0,22,11);c.fill();
  const e=f.ev[0];if(e){const ex=x0+(x1-x0)*Math.min(.97,Math.max(.03,(e.ms-f.T.t0)/(f.T.t1-f.T.t0)));c.fillStyle='#0a0f18';c.beginPath();c.arc(ex,y+11,27,0,7);c.fill();c.fillStyle='#ff5a1f';c.beginPath();c.arc(ex,y+11,18,0,7);c.fill()}
  tx(mm(t.min),M-2,1234,F(280,64));tx(hm(f.T.t1,b.tz),W-M+2,1234,F(280,64),'#fff','right');
  const sl=tr(sunLine(f));let fs=30;c.font=F(400,fs,'normal');while(fs>27&&c.measureText(sl).width>W-2*M)c.font=F(400,--fs,'normal');let yy=1290;for(const l of linhas(c,sl,W-2*M).slice(0,2)){tx(l,M,yy,F(400,fs,'normal'),'#a5afbc');yy+=40}
  yy+=6;c.fillStyle='rgba(236,228,214,.28)';c.fillRect(M,yy-14,W-2*M,1.5);yy+=48;
  const nl=t.seats.length?`${tr(t.seats.length>1?'Lugares':'Lugar')} ${t.seats.join(', ')}`:'';tx(tr(dataLonga(t.day)).replace(/^./,x=>x.toUpperCase()),M,yy,F(420,36,'semi-expanded'));if(t.nome){const n=t.nome.slice(0,20);tx(n,W-M,yy,F(420,36,'semi-expanded'),'#ece4d6','right')}
  yy+=50;tx(p.n+(nl?', '+nl.replace(/^./,x=>x.toLowerCase()):''),M,yy,F(400,32,'normal'),'#d5dae0');if(t.volta){yy+=46;tx(tr(`Regresso: ${dataLonga(t.volta.day)}, ${mm(t.volta.min)}`),M,yy,F(400,32,'normal'),'#d5dae0')}
  tx(tr('Pedido por confirmar. Não é um bilhete.'),M,H-50,F(400,27,'normal'),'#8f9aa8');return cv}
export async function cartao(t){const cv=await desenha(t),b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.92)),nome=`${S.brand.n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w]+/g,'-').toLowerCase()}-${t.id}.jpg`,fi=b&&new File([b],nome,{type:'image/jpeg'}),pode=!!(fi&&navigator.canShare?.({files:[fi]}));
  folha('O seu cartão',`<img class="cart" src="${cv.toDataURL('image/jpeg',.9)}" alt="Cartão do voo ${t.id}"><p class="nota">A faixa tem as cores do céu durante este voo. Para guardar, mantenha o dedo na imagem ou use o botão.</p><div class="bts">${pode?'<button class="btn" data-part>Partilhar</button>':''}<button class="btn ${pode?'lt':''}" data-guar>Guardar imagem</button></div>`);
  const c=document.querySelector('#fc');c.onclick=async e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.x!==undefined)c.onclick=null;else if(d.part!==undefined){try{await navigator.share({files:[fi]})}catch(x){if(x.name!=='AbortError')toast('Não deu para partilhar aqui. Guarde a imagem.')}}else if(d.guar!==undefined){const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download=nome;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),4e3)}}}
