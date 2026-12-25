/* The chart: real coastline (GSHHG), a water grid for routing, and the finger that steers. */
import {clamp,cor} from'./dados.js?v=5';
import{T as tr}from'./idioma.js?v=5';
export const NM=1.852;
export class Agua{
 constructor(d){Object.assign(this,d);const n=d.nx*d.ny,w=this.wet=new Uint8Array(n);let i=0,v=1;for(const r of d.runs){w.fill(v,i,i+r);i+=r;v^=1}
  /* nearest water cell and distance to land, by two breadth-first sweeps */
  const near=this.near=new Int32Array(n).fill(-1),q=new Int32Array(n);let a=0,b=0;for(let k=0;k<n;k++)if(w[k]){near[k]=k;q[b++]=k}const X=d.nx;while(a<b){const k=q[a++],x=k%X;for(const[dx,dk]of[[1,1],[-1,-1],[0,X],[0,-X]]){const j=k+dk;if(j<0||j>=n||x+dx<0||x+dx>=X||near[j]>=0)continue;near[j]=near[k];q[b++]=j}}
  const off=this.off=new Uint8Array(n).fill(255);a=b=0;for(let k=0;k<n;k++)if(!w[k]){off[k]=0;q[b++]=k}while(a<b){const k=q[a++],x=k%X;if(off[k]>5)continue;for(const[dx,dk]of[[1,1],[-1,-1],[0,X],[0,-X]]){const j=k+dk;if(j<0||j>=n||x+dx<0||x+dx>=X||off[j]!==255)continue;off[j]=off[k]+1;q[b++]=j}}
  this.G=new Float32Array(n);this.S=new Int32Array(n);this.F=new Int32Array(n);this.run=0;
  this.pl=d.places.map(([id,n,x,y,m])=>({id,n,x,y,m}));this.by=Object.fromEntries(this.pl.map(p=>[p.id,p]));
    const sm=l=>{const p=new Path2D;l.forEach(a=>{const n=a.length/2,P=i=>[a[2*i]/100,a[2*i+1]/100];if(n<3)return;p.moveTo(...P(0));for(let i=1;i<n-1;i++){const[x,y]=P(i),[u,v]=P(i+1);p.quadraticCurveTo(x,y,(x+u)/2,(y+v)/2)}p.lineTo(...P(n-1))});return p};
  const sc=l=>{const p=new Path2D;l.forEach(a=>{const n=a.length/2,P=i=>[a[2*(i%n)]/100,a[2*(i%n)+1]/100],M=i=>{const[x,y]=P(i),[u,v]=P(i+1);return[(x+u)/2,(y+v)/2]};if(n<4)return;p.moveTo(...M(0));for(let i=1;i<=n;i++)p.quadraticCurveTo(...P(i),...M(i));p.closePath()});return p};this.pLand=sc(d.land);this.pHoles=sc(d.holes);this.pLines=d.lines.map(sm)}
 idx(x,y){return clamp(y/this.g|0,0,this.ny-1)*this.nx+clamp(x/this.g|0,0,this.nx-1)}
 isWet(x,y){return !!this.wet[this.idx(x,y)]}
 snap(x,y){x=clamp(x,.3,this.w-.3);y=clamp(y,.3,this.h-.3);const k=this.idx(x,y);if(this.wet[k])return[x,y];const j=this.near[k];return[(j%this.nx+.5)*this.g,((j/this.nx|0)+.5)*this.g]}
 los(a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/(this.g*.4))||1;for(let i=0;i<=n;i++)if(!this.isWet(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true}
 path(a,b){if(this.los(a,b)&&Math.hypot(b[0]-a[0],b[1]-a[1])<1.2)return[a,b];const X=this.nx,s=this.idx(...a),e=this.idx(...b),run=++this.run,{G,S,F,wet,off}=this,ex=e%X,ey=e/X|0,h=k=>{const dx=Math.abs(k%X-ex),dy=Math.abs((k/X|0)-ey);return Math.max(dx,dy)+.414*Math.min(dx,dy)};
  const Hk=[s],Hf=[h(s)];G[s]=0;S[s]=run;F[s]=-1;const push=(k,f)=>{let i=Hk.length;Hk.push(k);Hf.push(f);while(i){const p=i-1>>1;if(Hf[p]<=f)break;Hk[i]=Hk[p];Hf[i]=Hf[p];i=p}Hk[i]=k;Hf[i]=f},pop=()=>{const r=Hk[0],k=Hk.pop(),f=Hf.pop(),n=Hk.length;if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&Hf[c+1]<Hf[c])c++;if(Hf[c]>=f)break;Hk[i]=Hk[c];Hf[i]=Hf[c];i=c}Hk[i]=k;Hf[i]=f}return r};
  let ok=false,it=0;while(Hk.length&&it++<4e5){const k=pop();if(k===e){ok=true;break}const x=k%X;for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){if(!dx&&!dy)continue;if(x+dx<0||x+dx>=X)continue;const j=k+dx+dy*X;if(j<0||j>=wet.length||!wet[j])continue;if(dx&&dy&&!(wet[k+dx]&&wet[k+dy*X]))continue;const c=G[k]+(dx&&dy?1.414:1)*(1+[0,1.3,.7,.32,.12][off[j]]||1);if(S[j]!==run||c<G[j]-1e-4){S[j]=run;G[j]=c;F[j]=k;push(j,c+h(j))}}}
  if(!ok)return[a,b];const P=[];for(let k=e;k>=0;k=F[k])P.push([(k%X+.5)*this.g,((k/X|0)+.5)*this.g]);P.reverse();P[0]=a;P[P.length-1]=b;return this.pull(P)}
 /* straighten, but keep a cell of sea room when there is any */
 clear(a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/(this.g*.5))||1;for(let i=0;i<=n;i++){const k=this.idx(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);if(!this.wet[k]||(this.off[k]<3&&i>4&&i<n-4))return false}return true}
 pull(P){const o=[P[0]];let i=0;while(i<P.length-1){let j=Math.min(P.length-1,i+90);while(j>i+1&&!this.clear(P[i],P[j]))j=j-i>12?j-4:j-1;o.push(P[j]);i=j}return o}
 thin(P,e=.06){if(P.length<3)return P;let m=0,q=0;const[a,b]=[P[0],P[P.length-1]],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1e-6;for(let i=1;i<P.length-1;i++){const d=l<.05?Math.hypot(P[i][0]-a[0],P[i][1]-a[1]):Math.abs((P[i][0]-a[0])*dy-(P[i][1]-a[1])*dx)/l;if(d>m){m=d;q=i}}if(m<e)return[a,b];return[...this.thin(P.slice(0,q+1),e).slice(0,-1),...this.thin(P.slice(q),e)]}
}
export const comp=P=>{let s=0;for(let i=1;i<P.length;i++)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s};
export const ponto=(P,d)=>{for(let i=1;i<P.length;i++){const s=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(d<=s||i===P.length-1){const t=s?clamp(d/s,0,1):0;return[P[i-1][0]+(P[i][0]-P[i-1][0])*t,P[i-1][1]+(P[i][1]-P[i-1][1])*t]}d-=s}return P[0]};
export function macio(P,k=2){for(;k--;){if(P.length<3)return P;const o=[P[0]];for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]];o.push([a[0]*.78+b[0]*.22,a[1]*.78+b[1]*.22],[a[0]*.22+b[0]*.78,a[1]*.22+b[1]*.78])}o.push(P[P.length-1]);P=o}return P}
const wide=()=>matchMedia('(min-width:900px)').matches;
const line=(x,P,f)=>{x.beginPath();P.forEach((p,i)=>{const q=f(p);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])})};

/* a small engraving of a route, for cards and passes */
export function gravura(cv,A,legs,o={}){const w=cv.clientWidth,h=cv.clientHeight,r=Math.min(devicePixelRatio||1,3);if(!w)return;cv.width=w*r;cv.height=h*r;const x=cv.getContext('2d'),all=legs.flat();let[x0,y0,x1,y1]=[1e9,1e9,-1e9,-1e9];for(const[a,b]of all){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}const m=o.m||34,s=Math.min((w-2*m)/Math.max(x1-x0,3),(h-2*m)/Math.max(y1-y0,3),26),cx=(x0+x1)/2,cy=(y0+y1)/2+(o.dy||0)/s;
 x.setTransform(r,0,0,r,0,0);x.fillStyle=o.sea||'#0d2836';x.fillRect(0,0,w,h);x.setTransform(r*s,0,0,r*s,r*(w/2-cx*s),r*(h/2-cy*s));x.fillStyle=o.land||'#e9e1d1';x.fill(A.pLand);x.fillStyle=o.sea||'#0d2836';x.fill(A.pHoles);x.strokeStyle=o.wave||'rgb(243 238 228/.2)';x.lineWidth=.8/s;A.pLines.slice(1).forEach(p=>x.stroke(p));
 x.setTransform(r,0,0,r,0,0);const f=([a,b])=>[w/2+(a-cx)*s,h/2+(b-cy)*s];x.lineJoin=x.lineCap='round';legs.forEach((P,i)=>{x.strokeStyle=o.line||'#e2c48f';x.lineWidth=i===legs.length-1?1.3:2.2;x.setLineDash(i===legs.length-1?[3,5]:[]);line(x,macio(P),f);x.stroke()});x.setLineDash([]);legs.forEach((P,i)=>{const p=f(P[0]);x.beginPath();x.arc(p[0],p[1],i?4:5,0,7);x.fillStyle=i?(o.sea||'#0d2836'):(o.line||'#e2c48f');x.fill();x.strokeStyle=o.line||'#e2c48f';x.lineWidth=1.8;x.stroke()})}

export class Carta{
 constructor(cv,cb){this.cv=cv;this.cb=cb;this.v={x:0,y:0,s:12};this.pt=new Map;this.live=null;this.pan=[0,0];new ResizeObserver(()=>this.size()).observe(cv);const q=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  cv.addEventListener('pointerdown',e=>{if(!this.A)return;const p=q(e);this.pt.set(e.pointerId,p);try{cv.setPointerCapture(e.pointerId)}catch{}this.kill();this.cb.toca?.();if(this.pt.size===2){this.live=null;this.mode='zoom';const[a,b]=[...this.pt.values()];this.z={d:Math.hypot(a[0]-b[0],a[1]-b[1]),s:this.v.s};return}
   const b=this.toS(this.tip());this.dn=p;this.moved=false;if(Math.hypot(b[0]-p[0],b[1]-p[1])<44){this.mode='draw';this.live=[this.tip()];this.fin=p}else this.mode='pan';this.cb.touch?.(this.mode)});
  cv.addEventListener('pointermove',e=>{const o=this.pt.get(e.pointerId);if(!o)return;const p=q(e);this.pt.set(e.pointerId,p);if(this.dn&&Math.hypot(p[0]-this.dn[0],p[1]-this.dn[1])>6)this.moved=true;
   if(this.mode==='zoom'&&this.pt.size>1){const[a,b]=[...this.pt.values()],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],k=this.toK(m);this.v.s=clamp(this.z.s*Math.hypot(a[0]-b[0],a[1]-b[1])/this.z.d,this.min(),70);const n=this.toK(m);this.v.x+=k[0]-n[0]+(o[0]-p[0])/2/this.v.s;this.v.y+=k[1]-n[1]+(o[1]-p[1])/2/this.v.s;this.bound()}
   else if(this.mode==='pan'&&this.moved){this.v.x-=(p[0]-o[0])/this.v.s;this.v.y-=(p[1]-o[1])/this.v.s;this.bound()}else if(this.mode==='draw')this.fin=p;this.ask()});
  const up=e=>{if(!this.pt.delete(e.pointerId))return;if(this.mode==='zoom'){if(!this.pt.size)this.mode='';return}const m=this.mode,l=this.live;this.mode='';this.live=null;if(e.type==='pointercancel')return this.ask();if(m==='draw'&&l&&comp(l)>.5)this.cb.leg(l);else if(!this.moved&&this.dn){const h=(this.hit||[]).map(([x,y,id])=>[Math.hypot(x-this.dn[0],y-this.dn[1]),id]).sort((a,b)=>a[0]-b[0])[0];if(h&&h[0]<30)this.cb.tap(h[1])}this.ask()};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('wheel',e=>{e.preventDefault();const m=q(e),k=this.toK(m);this.v.s=clamp(this.v.s*Math.exp(-e.deltaY*.0016),this.min(),70);const n=this.toK(m);this.v.x+=k[0]-n[0];this.v.y+=k[1]-n[1];this.bound();this.ask()},{passive:false})}
 min(){return Math.max(this.W/this.A.w,2.4)}
 size(){const c=this.cv,w=c.clientWidth,h=c.clientHeight;if(!w)return;this.r=Math.min(devicePixelRatio||1,3);if(c.width!==Math.round(w*this.r)||c.height!==Math.round(h*this.r)){c.width=Math.round(w*this.r);c.height=Math.round(h*this.r)}const f=!this.W;this.W=w;this.H=h;if(f&&this.want)this.fit(0);this.draw()}
 toS([x,y]){return[this.W/2+(x-this.v.x)*this.v.s,this.mid()+(y-this.v.y)*this.v.s]}toK([x,y]){return[this.v.x+(x-this.W/2)/this.v.s,this.v.y+(y-this.mid())/this.v.s]}
 mid(){const t=this.cb.pad();return(t[0]+this.H-t[1])/2}
 bound(){this.v.x=clamp(this.v.x,0,this.A.w);this.v.y=clamp(this.v.y,0,this.A.h)}
 tip(){const l=this.rota.legs;return l.length?l[l.length-1].pts.at(-1):this.rota.home}
 zoom(k){this.go({...this.v,s:clamp(this.v.s*k,this.min(),70)})}
 kill(){this.an=null}
 go(v,ms=520){const a={...this.v},t0=performance.now(),me=this.an={};if(!ms||matchMedia('(prefers-reduced-motion:reduce)').matches){this.v=v;this.an=null;this.ask();return}const f=()=>{if(this.an!==me)return;const t=clamp((performance.now()-t0)/ms,0,1),e=1-Math.pow(1-t,3);for(const k of'xys')this.v[k]=a[k]+(v[k]-a[k])*e;this.draw();t<1?requestAnimationFrame(f):this.an=null};f()}
 fit(ms){this.want=true;if(!this.W||!this.A)return;const P=[this.rota.home,...this.rota.legs.flatMap(l=>l.pts),...(this.rota.back||[])],t=this.cb.pad();let[a,b,c,d]=[1e9,1e9,-1e9,-1e9];for(const[x,y]of P){a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y)}const s=clamp(Math.min((this.W-96)/Math.max(c-a,.1),(this.H-t[0]-t[1]-90)/Math.max(d-b,.1)),this.min(),this.rota.legs.length?26:14);this.go({x:(a+c)/2,y:(b+d)/2,s},ms)}
 set(A,rota){this.A=A;this.rota=rota;this.ask()}
 ask(){if(this.rq)return;this.rq=requestAnimationFrame(()=>{this.rq=0;this.step();this.draw()})}
 step(){if(this.mode!=='draw'||!this.live)return;const A=this.A,f=this.fin,t=this.cb.pad(),e=46;let ax=0,ay=0;if(f[0]<e)ax=-1;if(f[0]>this.W-e)ax=1;if(f[1]<t[0]+e*.4)ay=-1;if(f[1]>this.H-t[1]-e*.4)ay=1;if((ax||ay)&&this.moved){this.v.x+=ax*5/this.v.s;this.v.y+=ay*5/this.v.s;this.bound();this.ask()}
  const w=A.snap(...this.toK(f)),l=this.live,c=l[l.length-1],d=Math.hypot(w[0]-c[0],w[1]-c[1]);if(d<5/this.v.s+.05)return;
  /* going back over the line rubs it out */
  for(let i=Math.max(0,l.length-60);i<l.length-4;i++)if(Math.hypot(l[i][0]-w[0],l[i][1]-w[1])<9/this.v.s){l.length=i+1;return}
  if(A.los(c,w))l.push(w);else l.push(...A.path(c,w).slice(1))}
 draw(){const{A,W,H,r,v}=this;if(!A||!W||!this.rota)return;const x=this.cv.getContext('2d'),s=v.s,L=this.luz||{sea:'#0d2836',deep:'#0a1f2b'},my=this.mid();x.setTransform(r,0,0,r,0,0);x.fillStyle=L.sea;x.fillRect(0,0,W,H);x.setTransform(r*s,0,0,r*s,r*(W/2-v.x*s),r*(my-v.y*s));
  x.strokeStyle='#f3eee4';x.lineWidth=.9/s;A.pLines.forEach((p,i)=>{if(i<2&&s<7)return;x.globalAlpha=.36-.032*i;x.stroke(p)});x.globalAlpha=1;x.fillStyle='#ece5d7';x.fill(A.pLand);x.fillStyle=L.sea;x.fill(A.pHoles);x.strokeStyle='#ece5d7';x.lineWidth=.6/s;x.stroke(A.pLand);
  x.setTransform(r,0,0,r,0,0);x.lineJoin=x.lineCap='round';const f=p=>this.toS(p),R=this.rota,seg=(P,fn,wd)=>{const q=macio(P),n=comp(q)||1;let a=0;x.lineWidth=wd;for(let i=1;i<q.length;i++){const l=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);x.strokeStyle=fn((a+l/2)/n);const[b,c]=[f(q[i-1]),f(q[i])];x.beginPath();x.moveTo(...b);x.lineTo(...c);x.stroke();a+=l}};
  const T=this.tempos;if(R.back&&!this.live){x.setLineDash([2,6]);x.lineWidth=1.6;const m=T?.back;x.strokeStyle=m?cor(m.alt):'#f3eee4';x.globalAlpha=.8;line(x,macio(R.back),f);x.stroke();x.globalAlpha=1;x.setLineDash([])}
  R.legs.forEach((l,i)=>{const t=T?.legs[i];x.strokeStyle='rgb(7 24 34/.55)';x.lineWidth=6;line(x,macio(l.pts),f);x.stroke();seg(l.pts,k=>t?cor(t.a0+(t.a1-t.a0)*k):'#f3eee4',2.6)});
  if(this.live){x.strokeStyle='#f3eee4';x.lineWidth=2.6;line(x,macio(this.live,1),f);x.stroke()}
  /* labels: each sits wholly on land or wholly on water, and none overlap */
  const box=[],hit=this.hit=[],stops=new Set(R.legs.map(l=>l.id)),free=b=>!box.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]);const home=R.mar;
  if(T?.sol&&!this.live){const p=f(T.sol.p);x.fillStyle='#ff9a4a';x.beginPath();x.arc(p[0],p[1]-13,6,0,7);x.fill();x.strokeStyle='#ff9a4a';x.lineWidth=1.4;x.beginPath();x.moveTo(p[0]-12,p[1]-4);x.lineTo(p[0]+12,p[1]-4);x.stroke();box.push([p[0]-14,p[1]-21,p[0]+14,p[1]])}
  const ord=[...A.pl].sort((a,b)=>(b.id===home)-(a.id===home)||stops.has(b.id)-stops.has(a.id)||b.m-a.m);for(const p of ord){const[a,b]=f([p.x,p.y]);if(a>-10&&a<W+10&&b>-10&&b<H+10)box.push([a-7,b-7,a+7,b+7])}
  for(const p of ord){const[a,b]=f([p.x,p.y]);if(a<-10||a>W+10||b<-10||b>H+10)continue;hit.push([a,b,p.id]);const on=stops.has(p.id),hm=p.id===home;x.beginPath();x.arc(a,b,on||hm?5.5:p.m?3.6:4.4,0,7);if(p.m&&!on){x.fillStyle=hm?'#f3eee4':'#0b1a24';x.fill();x.strokeStyle=hm?'#0b1a24':'#f3eee4';x.lineWidth=1.4;x.stroke()}else{x.fillStyle=on?'#0b1a24':L.sea;x.fill();x.strokeStyle='#e2c48f';x.lineWidth=on?2:1.5;x.stroke()}
   const big=on||hm;x.font=`${big?640:480} ${big?14:13}px Commissioner,sans-serif`;const w=x.measureText(p.n).width,h=16;for(const[ox,oy]of p.m?[[-w/2,-13],[11,4],[-w-11,4],[-w/2,23]]:[[-w/2,23],[11,4],[-w-11,4],[-w/2,-13]]){const X=a+ox,Y=b+oy,bx=[X-3,Y-h+3,X+w+3,Y+5];if(bx[0]<6||bx[2]>W-6||!free(bx))continue;let wet=0;for(let i=0;i<7;i++){const k=this.toK([X+w*i/6,Y-5]);const u=this.toK([X+w*i/6,Y-13]);wet+=A.isWet(...k)+A.isWet(...u)}if(wet&&wet<14)continue;box.push(bx);x.lineWidth=4;x.strokeStyle=wet?L.sea:'#ece5d7';x.strokeText(p.n,X,Y);x.fillStyle=wet?'#f3eee4':'#1b2a33';x.fillText(p.n,X,Y);break}}
  R.legs.forEach((l,i)=>{const[a,b]=f(l.pts.at(-1));x.beginPath();x.arc(a,b,9,0,7);x.fillStyle='#0b1a24';x.fill();x.strokeStyle='#e2c48f';x.lineWidth=1.6;x.stroke();x.fillStyle='#f3eee4';x.font='620 11.5px Commissioner,sans-serif';x.textAlign='center';x.fillText(i+1,a,b+4);x.textAlign='start'});
  /* scale, in nautical miles */
  {const n=[.5,1,2,5,10,20].find(n=>n*NM*s>54)||20,w=n*NM*s,X=wide()?W-w-92:18,Y=H-this.cb.pad()[1]-26;x.strokeStyle='#f3eee4';x.lineWidth=1.2;x.beginPath();x.moveTo(X,Y-5);x.lineTo(X,Y);x.lineTo(X+w,Y);x.lineTo(X+w,Y-5);x.stroke();x.fillStyle='#f3eee4';x.font='480 13px Commissioner,sans-serif';x.fillText(tr(`${String(n).replace('.',',')} ${n<=1?'milha':'milhas'}`),X+7,Y-7)}
  /* the boat: the one thing to take hold of */
  const nv=this.nav,tp=nv?nv.p:this.live?this.live.at(-1):this.tip(),pv=nv?nv.q:this.live?this.live.at(-4)||this.live[0]:(R.legs.at(-1)?.pts.at(-2)||null),c0=f(tp),d=pv?f(pv):[c0[0]-1,c0[1]],an=Math.atan2(c0[1]-d[1],c0[0]-d[0]),pr=!nv&&!this.live&&R.legs.length?22:0,c=[c0[0]+Math.cos(an)*pr,c0[1]+Math.sin(an)*pr];const k=this.pulse||0;if(!this.live&&!nv){x.strokeStyle='#f3eee4';x.lineWidth=1.3;x.globalAlpha=.75*(1-k);x.beginPath();x.arc(c[0],c[1],17+15*k,0,7);x.stroke();x.globalAlpha=1}
  x.save();x.translate(...c);x.rotate(an);x.fillStyle='#fff';x.strokeStyle='#0b1a24';x.lineWidth=1.6;x.beginPath();x.moveTo(17,0);x.bezierCurveTo(10,-7,0,-7.500,-12,-6);x.lineTo(-12,6);x.bezierCurveTo(0,7.500,10,7,17,0);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(5,0);x.bezierCurveTo(2,-3.500,-3,-3.500,-6,-3);x.lineTo(-6,3);x.bezierCurveTo(-3,3.500,2,3.500,5,0);x.fillStyle='#0b1a24';x.fill();x.restore()}
}
