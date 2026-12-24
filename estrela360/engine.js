
(function(){
'use strict';
const T=window.THREE,E=window.EST;
const {clamp,smooth,fbm,alt:altR,yAt:yR,corridor,GEO,proj,PLACES,PEAKS,WATER,STAYS_LL,ESTANCIA,ROADS,ROUTES}=E;
const mix=(a,b,t)=>a+(b-a)*t;
const DIFF={verde:0x2ecc71,azul:0x3b9cff,vermelha:0xff4d5e,preta:0x0e1014};
const DIFFEMI={verde:0x2ecc71,azul:0x3b9cff,vermelha:0xff4d5e,preta:0x3a4252};
const DIFFOF={ini:'verde',base:'verde',lagoa:'vermelha',pan:'azul',viriato:'vermelha',torre:'preta',estadio:'vermelha',covao:'vermelha',muro:'azul'};

/* ---- momentos do dia ---- */
const TOD={
 inverno:{
  manha:{sky:['#1f2c58','#d98b7a','#f7d2a8'],fog:0xd7a995,hs:0xffe0c8,hg:0x6a6a8a,hi:.95,sc:0xffc79a,si:1.05,sp:[120,70,40],night:0},
  dia:{sky:['#2f64a8','#86b3e4','#dbe9f7'],fog:0xbcd2ea,hs:0xdbe9ff,hg:0x6c7b94,hi:1.0,sc:0xfff4e0,si:1.2,sp:[-90,140,70],night:0},
  poente:{sky:['#1b1f45','#c4547a','#f6a56b'],fog:0xb77a8e,hs:0xffd0c0,hg:0x4a4a72,hi:.85,sc:0xff9a62,si:.95,sp:[-130,50,30],night:.3},
  noite:{sky:['#0B0E11','#0a1530','#18294d'],fog:0x0b1630,hs:0x6f8cff,hg:0x101a33,hi:.6,sc:0x8fb0ff,si:.4,sp:[-60,120,60],night:1}},
 verao:{
  manha:{sky:['#33508a','#f0a98a','#fbe3b8'],fog:0xe8c2a4,hs:0xfff0dc,hg:0x6a7a4a,hi:.9,sc:0xffd0a0,si:1.0,sp:[120,70,40],night:0},
  dia:{sky:['#2c73c9','#7db4ea','#cfe6f8'],fog:0xa9cbe8,hs:0xffffff,hg:0x5a6c40,hi:.9,sc:0xfff8ec,si:1.0,sp:[-90,140,70],night:0},
  poente:{sky:['#2a2150','#d0607c','#f9b46c'],fog:0xc88a8c,hs:0xffd9c4,hg:0x4a4a52,hi:.8,sc:0xff9f66,si:.95,sp:[-130,50,30],night:.3},
  noite:{sky:['#0B0E11','#0b1630','#1b2c52'],fog:0x0e1a36,hs:0x7f98ff,hg:0x121b30,hi:.55,sc:0x9fb8ff,si:.35,sp:[-60,120,60],night:1}}
};

/* ---- etiquetas ---- */
function mkLabel(){const canvas=document.createElement('canvas');canvas.width=380;canvas.height=96;
  const tex=new T.CanvasTexture(canvas);tex.minFilter=T.LinearFilter;
  const mat=new T.SpriteMaterial({map:tex,transparent:true,depthTest:false,depthWrite:false});
  const sprite=new T.Sprite(mat);sprite.renderOrder=20;return {sprite,canvas,tex,ctx:canvas.getContext('2d'),key:''};}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function drawLabel(L,d,selected){
  if(!selected&&!d.pill){const FU=(window.__fontUI||'Inter Tight'),FM=(window.__fontMono||'JetBrains Mono');const key=JSON.stringify([d,0,FU]);if(L.key===key)return;L.key=key;const c=L.ctx;c.clearRect(0,0,380,96);c.textBaseline='middle';c.lineJoin='round';
    let fs=38,tw,sw;const ic=d.emoji||d.dot?44:0;for(;;){c.font='700 '+fs+'px '+FU+',Inter,system-ui,sans-serif';tw=c.measureText(d.text).width;c.font='600 '+(fs*.66)+'px '+FM+',monospace';sw=d.sub?c.measureText(d.sub).width+10:0;if(tw+sw+ic<=364||fs<22)break;fs-=2;}
    let x=(380-tw-sw-ic)/2;const y=50;if(ic){c.fillStyle=d.dot||'rgba(9,13,18,.9)';c.beginPath();c.arc(x+18,y,18,0,7);c.fill();c.lineWidth=2.5;c.strokeStyle='rgba(255,255,255,.9)';c.stroke();if(d.emoji)window.drawIcon(c,d.emoji,x+18,y,23,'#F4F7FA',2.4);x+=ic;}
    c.strokeStyle='rgba(5,9,13,.8)';c.lineWidth=8;c.font='700 '+fs+'px '+FU+',Inter,system-ui,sans-serif';c.strokeText(d.text,x,y+1);c.fillStyle='#fff';c.fillText(d.text,x,y+1);if(d.sub){c.font='600 '+(fs*.66)+'px '+FM+',monospace';c.lineWidth=6;c.strokeText(d.sub,x+tw+10,y+2);c.fillStyle='#bfe6ff';c.fillText(d.sub,x+tw+10,y+2);}
    L.tex.needsUpdate=true;return;}
  const FU=(window.__fontUI||'Inter Tight'),FM=(window.__fontMono||'JetBrains Mono');const key=JSON.stringify([d,selected,FU]);if(L.key===key)return;L.key=key;
  const c=L.ctx;c.clearRect(0,0,380,96);
  c.font='700 34px '+FU+',Inter,system-ui,sans-serif';
  const emo=d.emoji?46:0,dot=d.dot?34:0,sub=d.sub?c.measureText(d.sub).width*.7+14:0,tw=c.measureText(d.text).width;
  const w=Math.min(372,tw+emo+dot+sub+38),x=(380-w)/2,y=14,h=68;
  c.fillStyle=selected?'#38BDF8':(d.fill||'rgba(11,14,17,.92)');rr(c,x,y,w,h,34);c.fill();
  c.lineWidth=selected?5:3;c.strokeStyle=selected?'#fff':(d.border||'rgba(255,255,255,.5)');c.stroke();
  let cx=x+20;c.textBaseline='middle';
  if(d.emoji){if(!window.drawIcon(c,d.emoji,cx+17,y+h/2,34,selected?'#07131A':'#F4F7FA',2.3)){c.font='34px sans-serif';c.fillText('•',cx,y+h/2+2);}cx+=emo;}
  if(d.dot){c.fillStyle=d.dot;c.beginPath();c.arc(cx+11,y+h/2,11,0,7);c.fill();c.lineWidth=3;c.strokeStyle='#fff';c.stroke();cx+=dot;}
  c.font='700 34px '+FU+',Inter,system-ui,sans-serif';c.fillStyle=selected?'#0B0E11':'#f4f8ff';c.fillText(d.text,cx,y+h/2+2);
  if(d.sub){c.font='600 24px '+FM+',monospace';c.fillStyle=selected?'#0B0E11':'#38BDF8';c.fillText(d.sub,cx+tw+10,y+h/2+3);}
  L.tex.needsUpdate=true;}
function hitMat(){return new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});}
function ribbon(pts,width,mat,lift){ // pts: Vector3[] já na superfície
  const pp=[],ind=[],N=pts.length;
  for(let i=0;i<N;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)];let tx=b.x-a.x,tz=b.z-a.z;const l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;
    pp.push(pts[i].x-tz*width,pts[i].y+lift,pts[i].z+tx*width,pts[i].x+tz*width,pts[i].y+lift,pts[i].z-tx*width);}
  for(let i=0;i<N-1;i++){const a=i*2;ind.push(a,a+1,a+2,a+1,a+3,a+2);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pp,3));g.setIndex(ind);g.computeVertexNormals();
  return new T.Mesh(g,mat);}
function cloudTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.5,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c);}

function applyTod(S,season,tod){const P=TOD[season][tod];
  S.fog.color.set(P.fog);S.hemi.color.set(P.hs);S.hemi.groundColor.set(P.hg);S.hemi.intensity=P.hi*(S.lk||1);S.sun.color.set(P.sc);S.sun.intensity=P.si*(S.lk||1);S.sun.position.set(...P.sp);
  S.night=P.night;if(S.onTod)S.onTod(P,season);}

/* ======================= SERRA INTEIRA ======================= */
function buildSerra(){
  const scene=new T.Scene(),fog=new T.Fog(0xbcd2ea,430,1150);scene.fog=fog;
  const hemi=new T.HemisphereLight(0xdbe9ff,0x6c7b94,1);scene.add(hemi);
  const sun=new T.DirectionalLight(0xfff4e0,1.2);scene.add(sun);
  const DEM=window.SERRA_DEM||null;const U=4,X0=DEM?-62:-34,X1=DEM?70:42,Z0=DEM?-70:-46,Z1=DEM?48:22,HD=DEM&&DEM.hd||null,NX=DEM?HD?400:360:228,NZ=DEM?HD?370:330:204,VS2=DEM?.0112:.0165,A0=250;
  const kLo=proj(E.LON0+1,E.LAT0)[0],kLa=proj(E.LON0,E.LAT0+1)[1];
  /* relevo: modelo + correção RBF por âncoras reais */
  const pk=(lon,lat)=>proj(lon,lat);
  const anchors=[];
  PLACES.forEach(p=>{const [x,z]=pk(p[2],p[3]);anchors.push([x,z,p[4]]);});
  PEAKS.forEach(p=>{const [x,z]=pk(p[2],p[3]);anchors.push([x,z,p[4]]);});
  WATER.forEach(p=>{const [x,z]=pk(p[2],p[3]);anchors.push([x,z,p[4]]);});
  [[-32,18,430],[-32,-20,520],[-32,-45,620],[-10,-45,540],[22,-45,720],[40,-45,780],[41,-14,780],[41,18,420],[18,21,420],[-8,21,380],[-33,-4,380]].forEach(a=>anchors.push(a));
  const valley=[pk(-7.5700,40.3465),pk(-7.5380,40.4010),pk(-7.5000,40.4400),pk(-7.4600,40.5000)];
  function dseg(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1];const t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);}
  function model(X,Z){
    const s=X*.6-Z*.8,c=X*.8+Z*.6;
    const along=Math.exp(-(((s-4)/15)**2)),cc=c>0?c*1.3:c*.95;
    const broad=Math.exp(-((cc/8)**2)),core=Math.exp(-((cc/3.6)**2));
    const nz=fbm(X*.35+7,Z*.35+3),nz2=fbm(X*.9+1,Z*.9+8),rg=1-Math.abs(2*fbm(X*.6+20,Z*.6+5)-1);
    let e=430+320*(fbm(X*.12+3,Z*.12+9)-.5)+120*nz;
    e+=900*along*broad+380*along*core+220*along*broad*rg+90*nz2*along*broad;
    e+=380*Math.exp(-(((X-27)**2)+((Z+24)**2))/180);
    let d=1e9;for(let i=0;i<valley.length-1;i++)d=Math.min(d,dseg(X,Z,valley[i],valley[i+1]));
    e-=330*Math.exp(-((d/1.5)**2))*along;
    return e;}
  const sig=2.0,lam=.02,n=anchors.length;
  const M=anchors.map((a,i)=>anchors.map((b,j)=>Math.exp(-((a[0]-b[0])**2+(a[1]-b[1])**2)/(2*sig*sig))+(i===j?lam:0)));
  const R=anchors.map(a=>a[2]-model(a[0],a[1]));
  for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(M[r][i])>Math.abs(M[p][i]))p=r;[M[i],M[p]]=[M[p],M[i]];[R[i],R[p]]=[R[p],R[i]];
    for(let r=i+1;r<n;r++){const f=M[r][i]/M[i][i];for(let c2=i;c2<n;c2++)M[r][c2]-=f*M[i][c2];R[r]-=f*R[i];}}
  const W=new Array(n).fill(0);for(let i=n-1;i>=0;i--){let s=R[i];for(let j=i+1;j<n;j++)s-=M[i][j]*W[j];W[i]=s/M[i][i];}
  function elev(X,Z){let e=model(X,Z);for(let i=0;i<n;i++)e+=W[i]*Math.exp(-((X-anchors[i][0])**2+(Z-anchors[i][1])**2)/(2*sig*sig));
    const u=(X-X0)/(X1-X0)*2-1,v=(Z-Z0)/(Z1-Z0)*2-1,f=smooth(.86,1,Math.max(Math.abs(u),Math.abs(v)));return Math.max(240,mix(e,230,f));}
  let altK,tw=null;
  const yK=(X,Z)=>(altK(X,Z)-A0)*VS2;
  const HYP=[[200,.18,.34,.22],[600,.36,.5,.26],[900,.6,.6,.34],[1200,.68,.53,.33],[1500,.58,.43,.32],[1800,.74,.7,.68],[2000,.98,.98,.99]];
  function hyp(a){for(let i=1;i<HYP.length;i++)if(a<=HYP[i][0]){const p=HYP[i-1],q=HYP[i],k=clamp((a-p[0])/(q[0]-p[0]),0,1);return [mix(p[1],q[1],k),mix(p[2],q[2],k),mix(p[3],q[3],k)];}return HYP[HYP.length-1].slice(1);}
  function synGeo(){
  const H=new Float32Array((NX+1)*(NZ+1));
  for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++)H[j*(NX+1)+i]=elev(X0+i/NX*(X1-X0),Z0+j/NZ*(Z1-Z0));
  altK=(X,Z)=>{const fx=clamp((X-X0)/(X1-X0)*NX,0,NX-.001),fz=clamp((Z-Z0)/(Z1-Z0)*NZ,0,NZ-.001),i=Math.floor(fx),j=Math.floor(fz),tx=fx-i,tz=fz-j;
    const a=H[j*(NX+1)+i],b=H[j*(NX+1)+i+1],c=H[(j+1)*(NX+1)+i],d=H[(j+1)*(NX+1)+i+1];return a+(b-a)*tx+(c-a)*tz+(a-b-c+d)*tx*tz;};
  /* malha */
  const pos=new Float32Array((NX+1)*(NZ+1)*3),colW=new Float32Array(pos.length),colS=new Float32Array(pos.length),colH=new Float32Array(pos.length),ind=[];
  for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const k=j*(NX+1)+i,X=X0+i/NX*(X1-X0),Z=Z0+j/NZ*(Z1-Z0);
    pos[k*3]=X*U;pos[k*3+1]=(H[k]-A0)*VS2;pos[k*3+2]=Z*U;
    const hl=H[j*(NX+1)+Math.max(0,i-1)],hr=H[j*(NX+1)+Math.min(NX,i+1)],hu=H[Math.max(0,j-1)*(NX+1)+i],hd=H[Math.min(NZ,j+1)*(NX+1)+i];
    const sl=Math.hypot(hr-hl,hd-hu)/(2*(X1-X0)/NX*1000)*1.0;
    const hs=clamp(.68+((hl-hr)*.7+(hu-hd)*.7)/220*1.0,.22,1.25);
    const nz=fbm(X*1.4+5,Z*1.4+2),a=H[k];
    const snowL=1180+260*(nz-.5)*2-90*smooth(-10,10,Z+4);const snow=smooth(snowL-120,snowL+120,a)*(1-smooth(.55,.9,sl)*.55);
    const rock=smooth(.28,.62,sl);
    const vedge=smooth(.9,1,Math.max(Math.abs((X-X0)/(X1-X0)*2-1),Math.abs((Z-Z0)/(Z1-Z0)*2-1)));
    // inverno
    let fr=.2+.08*nz,fg=.3+.1*nz,fb=.2+.06*nz;const low=smooth(300,900,a);fr=mix(fr+.05,fr,low);fg=mix(fg+.05,fg,low);
    fr=mix(fr,.38,rock*.8);fg=mix(fg,.4,rock*.8);fb=mix(fb,.43,rock*.8);
    let R=mix(fr,.93,snow),G=mix(fg,.96,snow),B=mix(fb,1,snow);R=mix(R,.06,vedge);G=mix(G,.09,vedge);B=mix(B,.15,vedge);
    colW[k*3]=R*hs;colW[k*3+1]=G*hs;colW[k*3+2]=B*hs;
    // verão
    const h2=smooth(500,1700,a);let sr=mix(.30,.52,h2),sg=mix(.40,.45,h2),sb=mix(.2,.31,h2);
    const cult=smooth(.4,.7,fbm(X*2.6+9,Z*2.6+4))*(1-h2);sr=mix(sr,.55,cult*.5);sg=mix(sg,.5,cult*.5);sb=mix(sb,.3,cult*.5);
    sr=mix(sr,.55,rock*.9);sg=mix(sg,.53,rock*.9);sb=mix(sb,.5,rock*.9);sr=mix(sr,.3,vedge);sg=mix(sg,.38,vedge);sb=mix(sb,.45,vedge);
    colS[k*3]=sr*hs;colS[k*3+1]=sg*hs;colS[k*3+2]=sb*hs;
    const hy=hyp(a);colH[k*3]=hy[0]*hs;colH[k*3+1]=hy[1]*hs;colH[k*3+2]=hy[2]*hs;}
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;ind.push(a,c,b,b,c,d);}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setIndex(ind);geo.computeVertexNormals();
  geo.setAttribute('color',new T.BufferAttribute(new Float32Array(colW),3));
  return {geo,colW,colS,colH};}
  /* relevo real: malha mais densa junto ao maciço central */
  function demGeo(){altK=(X,Z)=>DEM.at(E.LON0+X/kLo,E.LAT0+Z/kLa);const cx=1,cz=-6,n=(NX+1)*(NZ+1),pos=new Float32Array(n*3),uv=new Float32Array(n*2),one=new Float32Array(n*3).fill(1),colH=new Float32Array(n*3),ind=[];
    const wp=(t,c,lo,hi)=>{const u=t*2-1,k=HD?.2*u+.8*u*u*u:.4*u+.6*u*u*u;return k<0?c+(c-lo)*k:c+(hi-c)*k;};const o={z:11},V=window.serraUV;
    for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const k=j*(NX+1)+i,X=wp(i/NX,cx,X0,X1),Z=wp(j/NZ,cz,Z0,Z1),h=altK(X,Z);pos[k*3]=X*U;pos[k*3+1]=(h-A0)*VS2;pos[k*3+2]=Z*U;uv[k*2]=V.tx(E.LON0+X/kLo,0);uv[k*2+1]=V.ty(E.LAT0+Z/kLa,0);const q=hyp(h);colH[k*3]=q[0];colH[k*3+1]=q[1];colH[k*3+2]=q[2];}
    for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;ind.push(a,c,b,b,c,d);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uvm',new T.BufferAttribute(uv,2));geo.setIndex(ind);geo.computeVertexNormals();geo.setAttribute('color',new T.BufferAttribute(new Float32Array(one),3));return {geo,colW:one,colS:one,colH};}
  const {geo,colW,colS,colH}=DEM?demGeo():synGeo();
  const cU={value:0},uTw={value:0},uSL={value:DEM?1520:2200},uSn={value:1},uHy={value:0},uS=[{value:null},{value:null}],uM=[{value:new T.Vector4(1,1,0,0)},{value:new T.Vector4(1,1,0,0)}],uOn={value:new T.Vector2(0,0)},uN={value:null},uMN={value:new T.Vector4(1,1,0,0)},uH={value:null},uBox={value:new T.Vector4(0,0,1,1)},uSun={value:new T.Vector3(0,1,0)},uSh={value:0},uLay={value:0},tMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.97,metalness:0});tMat.extensions={derivatives:true};
  tMat.onBeforeCompile=sh=>{sh.uniforms.uC=cU;sh.uniforms.uTw=uTw;sh.uniforms.uSL=uSL;if(DEM){sh.uniforms.uSn=uSn;sh.uniforms.uHy=uHy;sh.uniforms.uS0=uS[0];sh.uniforms.uS1=uS[1];sh.uniforms.uM0=uM[0];sh.uniforms.uM1=uM[1];sh.uniforms.uOn=uOn;if(HD)Object.assign(sh.uniforms,{uN,uMN,uH,uBox,uSun,uSh,uLay});}
    sh.vertexShader=(DEM?'attribute vec2 uvm;varying highp vec2 vM;\n':'')+'varying float vAlt;varying vec2 vXZ;varying float vUp;varying vec3 vN0;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvXZ=position.xz;'+(DEM?'vM=uvm;':'')+'vUp=normal.y;vN0=normal;vAlt=position.y/'+VS2.toFixed(5)+'+'+A0.toFixed(1)+';');
    sh.fragmentShader=(HD?`uniform sampler2D uN,uH;uniform highp vec4 uMN;uniform vec4 uBox;uniform vec3 uSun;uniform float uSh,uLay;
vec2 dg2(vec2 e){vec2 q=e*2.-1.;return sign(q)*q*q*2.2;}
float sunv(vec2 p,float h0){if(uSun.y<=.004)return .0;vec2 d=normalize(uSun.xz);float tn=uSun.y/max(length(uSun.xz),1e-3),o=0.,r=.11;for(int i=0;i<17;i++){vec2 u=(p+d*r*4.-uBox.xy)*uBox.zw;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;float h=texture2D(uH,u).r;o=max(o,clamp((h-h0-r*1000.*tn-9.)/(12.+r*26.),0.,1.));r*=1.32;}return 1.-o;}
`:'')+(DEM?'uniform float uSn,uHy;uniform sampler2D uS0,uS1;uniform highp vec4 uM0,uM1;uniform vec2 uOn;varying highp vec2 vM;\n':'')+`uniform float uC,uTw,uSL;varying float vAlt;varying vec2 vXZ;varying float vUp;varying vec3 vN0;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n2(p)*.5+n2(p*2.1+3.)*.27+n2(p*4.3+9.)*.15+n2(p*9.1)*.08;}
float hg(vec2 p){float r=1.-abs(2.*n2(p*.42+11.)-1.);float r2=1.-abs(2.*n2(p*1.05+3.)-1.);return r*r*2.1+r2*r2*.8+n2(p*2.6)*.34+n2(p*6.)*.12;}
`+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{float nf=fb(vXZ*2.6+7.),nz=fb(vXZ*.42);float sl=1.-clamp(vUp,0.,1.);`+(HD?`highp vec2 qn=(vM-uMN.zw)*uMN.xy;vec2 en=smoothstep(0.,.04,qn)*(1.-smoothstep(.96,1.,qn));float kn=en.x*en.y;vec4 Nt=texture2D(uN,qn);vec2 gr=dg2(Nt.xy);float slT=length(gr);sl=mix(sl,1.-1./sqrt(1.+slT*slT*7.3),kn);float ao=(Nt.z-.5)*kn;`:'')+`vec3 c=diffuseColor.rgb;float white=smoothstep(.62,.86,min(c.r,c.g));
 float dt=mix(.7+.6*nf,.93+.12*nf,white);c*=dt;
 c=mix(c,vec3(.40,.39,.385)*(.55+.9*nf),smoothstep(.16,.5,sl)*.55*(1.-white*.55));
 vec3 g=vec3(dot(c,vec3(.31)))*vec3(1.06,1.0,.88);vec3 tw=mix(c*vec3(.86,.9,.86),g,.6*smoothstep(700.,1500.,vAlt));
 float s=smoothstep(-60.,120.,vAlt-uSL+(nz-.5)*430.+(nf-.5)*160.)*(1.-smoothstep(.3,.62,sl)*.7);
 tw=mix(tw,vec3(.90,.94,1.)*(.93+.12*nf),s);`+(DEM?`
 highp vec2 q0=(vM-uM0.zw)*uM0.xy,q1=(vM-uM1.zw)*uM1.xy;vec3 b0=mix(vec3(.25,.28,.19),vec3(.42,.40,.35),smoothstep(700.,1700.,vAlt));vec4 T0=texture2D(uS0,q0);vec3 t0=T0.rgb/max(T0.a,.02);float k0=uOn.x*smoothstep(.3,.9,T0.a);vec3 st=mix(b0,t0,k0);
 vec4 T1=texture2D(uS1,q1);vec3 t1=T1.rgb/max(T1.a,.02);vec2 e1=smoothstep(0.,.06,q1)*(1.-smoothstep(.94,1.,q1));st=mix(st,t1,uOn.y*e1.x*e1.y*smoothstep(.3,.9,T1.a));
 float lu=dot(st,vec3(.3,.59,.11));st=mix(vec3(lu),st,.96);st=pow(max(st,0.),vec3(.88))*mix(.98,1.12,uTw);st*=.92+.16*nf;
 float ss=smoothstep(-70.,130.,vAlt-uSL+(nz-.5)*330.+(nf-.5)*190.)*(1.-smoothstep(.34,.68,sl)*.75)*uSn;st=mix(st,vec3(.80,.85,.92)*(.80+.85*clamp(lu,0.,.34))*(.96+.08*nf)*mix(.92,1.06,uTw),ss);
 diffuseColor.rgb=mix(st,diffuseColor.rgb*dt,uHy);`+(HD?`
 diffuseColor.rgb*=1.-clamp(ao*1.5,-.16,.5);
 if(uSh>.01){vec2 ub=(vXZ-uBox.xy)*uBox.zw;vec2 eb=smoothstep(0.,.05,ub)*(1.-smoothstep(.95,1.,ub));float lit=sunv(vXZ,vAlt);diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.40,.47,.62),vec3(1.05),lit),uSh*eb.x*eb.y);}
 if(uLay>.5){float dg=degrees(atan(slT));vec3 k=vec3(.98,.86,.25);k=mix(k,vec3(.98,.55,.12),step(35.,dg));k=mix(k,vec3(.90,.16,.18),step(40.,dg));k=mix(k,vec3(.52,.14,.62),step(45.,dg));float gy=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(gy)*vec3(.92,.96,1.),.7*kn);diffuseColor.rgb=mix(diffuseColor.rgb,k,.78*kn*smoothstep(28.5,30.,dg));}`:'')+`}`:`diffuseColor.rgb=mix(c,tw,uTw);}`)+`
if(uC>0.5){float f=vAlt/100.0;float w=max(fwidth(f),1e-4);float l=1.0-smoothstep(0.0,w*1.4,abs(fract(f+0.5)-0.5));float f5=vAlt/500.0;float w5=max(fwidth(f5),1e-4);float l5=1.0-smoothstep(0.0,w5*2.0,abs(fract(f5+0.5)-0.5));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.07,0.06,0.05),max(l*0.42,l5*0.8));}`).replace('#include <tonemapping_fragment>',DEM?`#include <tonemapping_fragment>
{vec3 q=gl_FragColor.rgb;const float a=.58;gl_FragColor.rgb=mix(q,a+(1.-a)*(1.-exp(-(max(q,a)-a)/(1.-a))),step(a,q));}`:'#include <tonemapping_fragment>').replace('#include <fog_fragment>',DEM?`#include <fog_fragment>
{float ed=min(min(vXZ.x-(${(X0*U).toFixed(1)}),${(X1*U).toFixed(1)}-vXZ.x),min(vXZ.y-(${(Z0*U).toFixed(1)}),${(Z1*U).toFixed(1)}-vXZ.y));gl_FragColor.rgb=mix(fogColor,gl_FragColor.rgb,smoothstep(2.,75.,ed));}`:'#include <fog_fragment>').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{float hi=smoothstep(600.,1500.,vAlt);float e=.09;vec2 g2=vec2(hg(vXZ+vec2(e,0.)),hg(vXZ+vec2(0.,e)))-hg(vXZ);g2/=e;vec3 bn=vN0;float bk=`+(DEM?'.05+.12*hi':'.10+.36*hi')+`;`+(HD?`highp vec2 qn=(vM-uMN.zw)*uMN.xy;vec2 en=smoothstep(0.,.04,qn)*(1.-smoothstep(.96,1.,qn));float kn=en.x*en.y;vec2 gr=dg2(texture2D(uN,qn).xy);bn=normalize(mix(vN0,normalize(vec3(-gr.x*2.5,1.,-gr.y*2.5)),kn));bk*=1.-.72*kn;`:'')+`vec3 wn=normalize(bn+vec3(-g2.x,0.,-g2.y)*bk);normal=normalize(mat3(viewMatrix)*wn);}`);};
  const terrain=new T.Mesh(geo,tMat);scene.add(terrain);let hypOn=false,winS=true;
  if(DEM&&window.loadSat){const last=[0,0];window.loadSat((i,o,first)=>{if(first){const t=new T.CanvasTexture(o.c);t.flipY=false;t.anisotropy=8;t.minFilter=T.LinearMipmapLinearFilter;uS[i].value=t;const n=Math.pow(2,o.z);uM[i].value.set(n/o.w,n/o.h,o.x0/n,o.y0/n);}
    const nw=performance.now();if(nw-last[i]>350||first){last[i]=nw;uS[i].value.needsUpdate=true;}clearTimeout(last['t'+i]);last['t'+i]=setTimeout(()=>{uS[i].value.needsUpdate=true;},400);if(i===0)uOn.value.x=1;else uOn.value.y=1;});}
  /* alturas numa textura: servem as sombras e o vento */
  const HBX=(()=>{const a=pk(-7.80,40.47),b=pk(-7.42,40.20);return [a[0]*U,a[1]*U,(b[0]-a[0])*U,(b[1]-a[1])*U];})();
  (()=>{const n=HD?448:256,q=new Uint16Array(n*n),hf=T.DataUtils.toHalfFloat;for(let j=0;j<n;j++)for(let i=0;i<n;i++)q[j*n+i]=hf(altK((HBX[0]+(i+.5)/n*HBX[2])/U,(HBX[1]+(j+.5)/n*HBX[3])/U));const t=new T.DataTexture(q,n,n,T.RedFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;uH.value=t;uBox.value.set(HBX[0],HBX[1],1/HBX[2],1/HBX[3]);})();
  if(HD){const t=new T.DataTexture(HD.n,HD.W,HD.H,T.RGBAFormat);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;uN.value=t;const n=Math.pow(2,HD.z);uMN.value.set(n/HD.w,n/HD.h,HD.x0/n,HD.y0/n);}
  /* vento: fios que seguem a direção prevista por cima do relevo, tudo na placa gráfica */
  const wU={uT:{value:0},uV:{value:0},uD:{value:new T.Vector2(1,0)},uH,uBox,uPx:{value:new T.Vector2(1,1)},uA:{value:0},uW:{value:1.25}};let windM=null,windOn=false;
  function mkWind(){const N=1500,K=12,n=N*(K+1)*2,se=new Float32Array(n*3),kt=new Float32Array(n*2),id=[];let v=0;for(let p=0;p<N;p++){const x=Math.random(),z=Math.random(),f=Math.random();for(let i=0;i<=K;i++)for(let s=-1;s<2;s+=2){se[v*3]=x;se[v*3+1]=z;se[v*3+2]=f;kt[v*2]=i/K;kt[v*2+1]=s;v++;}const b=p*(K+1)*2;for(let i=0;i<K;i++){const a=b+i*2;id.push(a,a+1,a+2,a+1,a+3,a+2);}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(se,3));g.setAttribute('kt',new T.BufferAttribute(kt,2));g.setIndex(id);
    windM=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:wU,vertexShader:`uniform float uT,uV,uW;uniform vec2 uD,uPx;uniform sampler2D uH;uniform vec4 uBox;attribute vec2 kt;varying float vA,vS,vV;
vec3 P(float t){float L=16.+uV*.22;vec2 b=uBox.xy+position.xy/uBox.zw;vec2 q=vec2(-uD.y,uD.x);vec2 p=b+uD*(t-.5)*L+q*(sin(t*5.+position.z*6.28)*.55+sin(t*11.+position.z*40.)*.18);vec2 u=clamp((p-uBox.xy)*uBox.zw,0.,1.);float h=texture2D(uH,u).r;float hu=texture2D(uH,clamp((p-uD*1.6-uBox.xy)*uBox.zw,0.,1.)).r;h=max(h,mix(h,hu,.55));return vec3(p.x,(h-${A0.toFixed(1)})*${VS2.toFixed(5)}+.5+position.z*1.1,p.y);}
void main(){float rate=.045+uV*.0021;float t=fract(uT*rate*(.8+.4*position.z)+position.z*7.);float tl=.16+uV*.0012;float s=max(0.,t-kt.x*tl);vec3 a=P(s),b=P(min(1.,s+.012));vec4 ca=projectionMatrix*modelViewMatrix*vec4(a,1.),cb=projectionMatrix*modelViewMatrix*vec4(b,1.);vec2 d=(cb.xy/cb.w-ca.xy/ca.w)*uPx;float l=length(d);d=l>1e-4?d/l:vec2(1.,0.);vec2 n=vec2(-d.y,d.x);float w=uW*(1.-kt.x*.75);ca.xy+=n*kt.y*w/uPx*ca.w;gl_Position=ca;
vec2 u=(a.xz-uBox.xy)*uBox.zw;vec2 e=smoothstep(0.,.08,u)*(1.-smoothstep(.92,1.,u));float al=a.y/${VS2.toFixed(5)}+${A0.toFixed(1)};vV=uV*mix(.4,1.,smoothstep(500.,1950.,al));vA=sin(3.1416*t)*(1.-kt.x)*e.x*e.y;vS=kt.y;}`,
      fragmentShader:`uniform float uA;varying float vA,vS,vV;vec3 pal(float v){vec3 a=vec3(.78,.93,.98),b=vec3(.18,.83,.75),c=vec3(.98,.84,.25),d=vec3(.97,.45,.13),e=vec3(.86,.12,.30),f=vec3(.62,.20,.80);return v<20.?mix(a,b,v/20.):v<40.?mix(b,c,(v-20.)/20.):v<60.?mix(c,d,(v-40.)/20.):v<80.?mix(d,e,(v-60.)/20.):mix(e,f,clamp((v-80.)/30.,0.,1.));}
void main(){float e=abs(vS);vec3 c=mix(pal(vV),vec3(.02,.05,.08),smoothstep(.45,.95,e)*.75);float a=vA*uA*(1.-smoothstep(.85,1.,e)*.6);if(a<.01)discard;gl_FragColor=vec4(c,min(1.,a*1.25));}`}));windM.frustumCulled=false;windM.renderOrder=8;scene.add(windM);}
  function setWind(o,px){windOn=!!o;if(o){if(!windM)mkWind();const a=((o.dir||0)+180)*Math.PI/180;wU.uV.value=o.v||0;wU.uD.value.set(Math.sin(a),-Math.cos(a));}}
  const setSun=(d,k)=>{uSun.value.copy(d).normalize();uSh.value=k;};
  const snowU=()=>{if(!DEM)return;uSn.value=tw||winS?1:0;if(!tw)uSL.value=1520;uHy.value=hypOn&&!tw?1:0;};
  const floor=new T.Mesh(new T.PlaneGeometry(4000,4000),new T.MeshBasicMaterial({color:0x0a111d}));floor.rotation.x=-Math.PI/2;floor.position.y=-4;scene.add(floor);

  const picks=[],ent={},labels={},groups={roads:new T.Group(),towns:new T.Group(),stays:new T.Group(),nature:new T.Group(),clouds:new T.Group(),est:new T.Group()};
  Object.values(groups).forEach(g=>scene.add(g));
  const addPick=(m,id)=>{m.userData.id=id;picks.push(m);};
  function addLabel(id,g,p,sc,rv){const L=mkLabel();if(DEM)L.sprite.center.set(.5,.12);L.rv=rv||9999;L.sprite.position.copy(p);L.base=sc*.8;L.sprite.scale.set(L.base,L.base*96/380,1);g.add(L.sprite);addPick(L.sprite,id);labels[id]=L;return L;}
  const P3=(lon,lat,up)=>{const [X,Z]=pk(lon,lat);return new T.Vector3(X*U,yK(X,Z)+(up||0),Z*U);};
  const km=(lon,lat)=>pk(lon,lat);

  /* linhas com espessura constante no ecrã, como num mapa profissional */
  function pxLine(pts,half,col,op,bias){const n=pts.length,a=new Float32Array(n*6),b=new Float32Array(n*6),s=new Float32Array(n*2),id=[];for(let i=0;i<n;i++){const p=pts[i],q=pts[Math.max(0,i-1)],r=pts[Math.min(n-1,i+1)];for(let k=0;k<2;k++){const o=i*6+k*3;a[o]=p.x;a[o+1]=p.y;a[o+2]=p.z;b[o]=p.x+(r.x-q.x)*.1;b[o+1]=p.y+(r.y-q.y)*.1;b[o+2]=p.z+(r.z-q.z)*.1;s[i*2+k]=k?1:-1;}if(i<n-1){const v=i*2;id.push(v,v+1,v+2,v+1,v+3,v+2);}}
    const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(a,3));ge.setAttribute('nx',new T.BufferAttribute(b,3));ge.setAttribute('sd',new T.BufferAttribute(s,1));ge.setIndex(id);
    const m=new T.Mesh(ge,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uPx:wU.uPx,uC:{value:new T.Color(col)},uO:{value:op},uH2:{value:half},uB:{value:bias||.0010}},vertexShader:'uniform vec2 uPx;uniform float uH2,uB;attribute vec3 nx;attribute float sd;varying float vD;void main(){vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(nx,1.);vec2 d=(b.xy/b.w-a.xy/a.w)*uPx;float l=length(d);d=l>1e-5?d/l:vec2(1.,0.);vD=a.w;float w=uH2*clamp(130./a.w,.55,1.7);a.xy+=vec2(-d.y,d.x)*sd*w/uPx*a.w;a.z-=uB*a.w;gl_Position=a;}',fragmentShader:'uniform vec3 uC;uniform float uO;varying float vD;void main(){gl_FragColor=vec4(uC,uO*(1.-smoothstep(230.,430.,vD)));}'}));m.renderOrder=3;return m;}
  /* estradas */
  const roadMeta={},cars=[];
  const roadMats={autoestrada:new T.MeshBasicMaterial({color:0xffc857,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:T.DoubleSide}),nacional:new T.MeshBasicMaterial({color:0xf1f5fb,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:T.DoubleSide}),local:new T.MeshBasicMaterial({color:0xa8b6cc,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:T.DoubleSide})};
  if(DEM)Object.values(roadMats).forEach(m=>{m.transparent=true;m.opacity=.72;});const roadW=DEM?{autoestrada:.3,nacional:.22,local:.13}:{autoestrada:.5,nacional:.36,local:.22};const caseMat=new T.MeshBasicMaterial({color:0x0b1220,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:T.DoubleSide});
  ROADS.forEach(r=>{
    const ctrl=r.pts.map(p=>{const [X,Z]=pk(p[0],p[1]);return new T.Vector3(X*U,0,Z*U);});
    const c0=new T.CatmullRomCurve3(ctrl,false,'catmullrom',.5);const len0=c0.getLength();const N=Math.max(40,Math.round(len0*(DEM?4:1.6)));
    const pts=[];for(let i=0;i<=N;i++){const v=c0.getPoint(i/N);pts.push(new T.Vector3(v.x,yK(v.x/U,v.z/U)+(DEM?.07:.25),v.z/U*U));}
    const curve=new T.CatmullRomCurve3(pts);if(DEM){const hw=r.t==='local'?.75:1.15;groups.roads.add(pxLine(pts,hw+.95,0x0b1220,.5,.0009),pxLine(pts,hw,r.t==='local'?0xd9dee6:0xffffff,.92,.0012));}else{groups.roads.add(ribbon(pts,roadW[r.t]+.13,caseMat,.04));groups.roads.add(ribbon(pts,roadW[r.t],roadMats[r.t],.08));}
    const hit=new T.Mesh(new T.TubeGeometry(curve,Math.min(120,N),1.6,4,false),hitMat());groups.roads.add(hit);addPick(hit,'r:'+r.id);
    roadMeta[r.id]={curve,len:curve.getLength(),pts,name:r.n,t:r.t};
    const lp=curve.getPoint(r.id==='en339'?.62:.5).clone();lp.y+=3.2;
    addLabel('r:'+r.id,groups.roads,lp,r.t==='local'?16:19,r.t==='local'?170:r.id==='en339'?9999:300);
    ent['r:'+r.id]={pos:curve.getPoint(.5),dist:140};
    const nc=DEM?0:Math.max(2,Math.round(roadMeta[r.id].len/(r.t==='autoestrada'?22:30)));
    for(let i=0;i<nc;i++)cars.push({r:r.id,t:Math.random(),dir:i%2?1:-1,v:(r.t==='autoestrada'?7:4)*(.8+Math.random()*.5)});
  });
  const carMesh=new T.InstancedMesh(new T.SphereGeometry(.3,6,5),new T.MeshBasicMaterial({color:0xffffff}),Math.max(1,cars.length));carMesh.visible=!DEM;
  cars.forEach((c,i)=>carMesh.setColorAt(i,new T.Color(c.dir>0?0xfff1b8:0xff5a4d)));groups.roads.add(carMesh);
  const dummy=new T.Object3D();

  /* localidades */
  const windows=[];
  PLACES.forEach(p=>{const [X,Z]=pk(p[2],p[3]);const base=new T.Vector3(X*U,yK(X,Z),Z*U);ent['g:'+p[0]]={pos:base,dist:70,name:p[1],alt:p[4],tipo:p[5],lon:p[2],lat:p[3],km:[X,Z]};
    const nb=DEM?0:p[5]==='cidade'?18:p[5]==='vila'?10:6,spread=p[5]==='cidade'?2.2:p[5]==='vila'?1.5:1;let sd=p[0].length*13;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
    const g=new T.Group();g.position.copy(base);
    for(let i=0;i<nb;i++){const w=.5+rn()*.7,h=.35+rn()*.6;const b=new T.Mesh(new T.BoxGeometry(w,h,w*(.8+rn()*.5)),new T.MeshStandardMaterial({color:[0xe8dccb,0xd9c3a5,0xf0ece4,0xc9b79c][i%4],roughness:.9}));b.position.set((rn()-.5)*spread*2,h/2+.1,(rn()-.5)*spread*2);g.add(b);
      const rf=new T.Mesh(new T.ConeGeometry(w*.75,.3,4),new T.MeshStandardMaterial({color:0x9a4a35}));rf.rotation.y=Math.PI/4;rf.position.set(b.position.x,h+.25,b.position.z);g.add(rf);
      const wm=new T.MeshBasicMaterial({color:0x8a7a55});const wn=new T.Mesh(new T.BoxGeometry(.18,.14,.05),wm);wn.position.set(b.position.x,h*.55,b.position.z+w*.42);g.add(wn);windows.push(wm);}
    const isEst=p[5]==='estancia';(isEst?groups.stays:groups.towns).add(g);
    const lp=base.clone();lp.y+=DEM?.5:(p[5]==='cidade'?7:6);
    addLabel('g:'+p[0],isEst?groups.stays:groups.towns,lp,p[5]==='cidade'?30:p[5]==='vila'?25:22,p[5]==='cidade'?9999:p[5]==='vila'?330:p[5]==='estancia'?230:190);});
  /* natureza */
  PEAKS.forEach(p=>{const [X,Z]=pk(p[2],p[3]);const b=new T.Vector3(X*U,yK(X,Z),Z*U);ent['g:'+p[0]]={pos:b,dist:60,name:p[1],alt:p[4],tipo:'pico',km:[X,Z],lon:p[2],lat:p[3]};
    addLabel('g:'+p[0],groups.nature,b.clone().add(new T.Vector3(0,DEM?.4:4.5,0)),p[0]==='torre'?24:20,p[0]==='torre'?9999:150);});
  WATER.forEach(w=>{const [X,Z]=pk(w[2],w[3]);const b=new T.Vector3(X*U,yK(X,Z)+.12,Z*U);
    const m=new T.Mesh(new T.CircleGeometry(.85,24),new T.MeshStandardMaterial({color:0x4aa3e8,roughness:.15,metalness:.2,emissive:0x0b3a66,emissiveIntensity:.5}));m.rotation.x=-Math.PI/2;m.position.copy(b);m.scale.set(1.6,1,.7);if(!DEM)groups.nature.add(m);
    ent['g:'+w[0]]={pos:b,dist:55,name:w[1],alt:w[4],tipo:'agua',km:[X,Z],lon:w[2],lat:w[3]};addLabel('g:'+w[0],groups.nature,b.clone().add(new T.Vector3(0,DEM?.3:3.5,0)),18,150);});
  /* alojamentos */
  Object.keys(STAYS_LL).forEach(id=>{const [lo,la]=STAYS_LL[id];const [X,Z]=pk(lo,la);const b=new T.Vector3(X*U,yK(X,Z),Z*U);
    const m=new T.Mesh(new T.CylinderGeometry(.01,.22,1.8,6),new T.MeshBasicMaterial({color:id==='nave'?0xffa24a:0x38bdf8}));m.position.copy(b).add(new T.Vector3(0,.9,0));groups.stays.add(m);
    ent['s:'+id]={pos:b,dist:50};
    const lp=b.clone();lp.y+=(id==='nave'?7.5:5);addLabel('s:'+id,groups.stays,lp,18,140);});
  /* marcador da estância */
  const eb=P3(ESTANCIA[0],ESTANCIA[1]);ent['g:estancia']={pos:eb,dist:45,name:'Estância de Ski',alt:1851,tipo:'estancia',km:pk(ESTANCIA[0],ESTANCIA[1]),lon:ESTANCIA[0],lat:ESTANCIA[1]};
  const beam=new T.Mesh(new T.CylinderGeometry(.35,.35,22,12,1,true),new T.MeshBasicMaterial({color:0x7cd7ff,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));beam.position.copy(eb).add(new T.Vector3(0,11,0));groups.est.add(beam);
  const ring=new T.Mesh(new T.TorusGeometry(1.4,.07,8,40),new T.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:.9}));ring.rotation.x=Math.PI/2;ring.position.copy(eb).add(new T.Vector3(0,.4,0));groups.est.add(ring);
  addLabel('g:estancia',groups.est,eb.clone().add(new T.Vector3(0,16,0)),40);
  const ehit=new T.Mesh(new T.CylinderGeometry(3,3,24,8),hitMat());ehit.position.copy(eb).add(new T.Vector3(0,12,0));groups.est.add(ehit);addPick(ehit,'g:estancia');
  /* nuvens */
  const ctex=cloudTex(),clouds=[];
  for(let i=0;i<14;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:ctex,transparent:true,opacity:.5,depthWrite:false,fog:false}));const s=60+Math.random()*90;sp.scale.set(s,s*.55,1);sp.position.set((Math.random()-.5)*300,32+Math.random()*10,-40+(Math.random()-.5)*200);groups.clouds.add(sp);clouds.push({sp,v:.8+Math.random()*1.4});}
  /* gémeo digital: mar de nuvens, queda de neve, céu */
  const fx=new T.Group();fx.visible=false;scene.add(fx);const seaU={t:{value:0},op:{value:0},col:{value:new T.Color(0xffffff)}};const seaL=[];
  for(let i=0;i<5;i++){const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:seaU.t,op:seaU.op,col:seaU.col,k:{value:i/4}},
    vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader:`uniform float t,op,k;uniform vec3 col;varying vec3 w;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=w.xz*.045+vec2(t*.02,t*.008);float d=n(p)*.5+n(p*2.3+4.)*.28+n(p*5.1)*.14+n(p*11.)*.08;float a=smoothstep(.22+k*.34,.42+k*.4,d)*op*(.85-.3*k);a*=1.-smoothstep(260.,620.,length(w.xz));gl_FragColor=vec4(col*(.72+.3*k+.18*d),a);}`});
    const q=new T.Mesh(new T.PlaneGeometry(1500,1500),m);q.rotation.x=-Math.PI/2;q.renderOrder=5+i;fx.add(q);seaL.push(q);}
  const FN=1300,fg=new T.BufferGeometry(),fa=new Float32Array(FN*3);for(let i=0;i<FN;i++){fa[i*3]=(Math.random()-.5)*150;fa[i*3+1]=Math.random()*90;fa[i*3+2]=(Math.random()-.5)*150;}fg.setAttribute('position',new T.BufferAttribute(fa,3));
  const flk=new T.Points(fg,new T.PointsMaterial({color:0xffffff,size:.75,transparent:true,opacity:.85,depthWrite:false,fog:false}));flk.frustumCulled=false;fx.add(flk);
  const sg2=new T.BufferGeometry(),sa=[];for(let i=0;i<900;i++){const u=Math.random()*6.283,v=Math.acos(Math.random()*.98);sa.push(1300*Math.sin(v)*Math.cos(u),1300*Math.cos(v),1300*Math.sin(v)*Math.sin(u));}sg2.setAttribute('position',new T.Float32BufferAttribute(sa,3));
  const stars=new T.Points(sg2,new T.PointsMaterial({color:0xffffff,size:1.7,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false,fog:false}));fx.add(stars);
  const orb=c=>{const s=new T.Sprite(new T.SpriteMaterial({map:ctxOrb(),color:c,transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending}));fx.add(s);return s;};
  function ctxOrb(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.14,'rgba(255,255,255,1)');g.addColorStop(.2,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c);}
  const glows=PLACES.map(p=>{const [X,Z]=pk(p[2],p[3]);const s=new T.Sprite(new T.SpriteMaterial({map:cloudTex(),color:0xffb45e,transparent:true,opacity:0,depthWrite:false,depthTest:false,fog:false,blending:T.AdditiveBlending}));const k=p[5]==='cidade'?26:p[5]==='vila'?15:9;s.scale.set(k,k*.42,1);s.position.set(X*U,yK(X,Z)+1.2,Z*U);s.visible=false;fx.add(s);return s;});
  const sunO=orb(0xffe2ad),moonO=orb(0xdfe8ff);
  function setTwin(o,sunDir,moonDir){const sw=!!o!==!!tw;tw=o;snowU();if(sw){Object.values(poiGroups).forEach(g=>{g.userData.t=g.visible;});groups.stays.visible=!o;}
    floor.visible=!o;labels['g:estancia'].hide=!!o;glows.forEach(g=>{g.visible=!!o&&o.light<.45;g.material.opacity=o?(1-o.light/.45)*.75*(1-.6*o.inC):0;});fx.visible=!!o;uTw.value=o?1:0;if(sw){geo.attributes.color.array.set(o?colS:(hypOn?colH:(winS?colW:colS)));geo.attributes.color.needsUpdate=true;}
    clouds.forEach((c,i)=>{const cc=o?o.cc/100:0;c.sp.visible=!o||i<Math.round(cc*clouds.length+.2);c.sp.material.opacity=o?.2+.5*cc:(DEM?.16:winS?.5:.38);c.sp.material.color.setScalar(o?(1-.35*cc)*(.35+.65*o.light):1);c.sp.position.y=(o?44:32)+(i%7)*1.6;});
    if(!o)return;setSun(o.el>-1?sunDir:moonDir,noSh?0:(o.el>-1?1:.45*(o.mk||0))*(1-.85*o.cc/100)*(1-o.inC));uSL.value=o.line;seaU.op.value=o.sea;seaU.col.value.copy(o.seaCol);const y=(o.seaAlt-A0)*VS2;seaL.forEach((q,i)=>{q.position.y=y-2.6+i*1.15;q.visible=o.sea>.03;});
    flk.visible=o.sn>.02||o.rain>.1;flk.material.size=o.sn>.02?.8:.35;fg.setDrawRange(0,Math.round(FN*clamp(.25+(o.sn+o.rain)*.6,0,1)));stars.material.opacity=o.stars;stars.visible=o.stars>.02;
    sunO.visible=sunDir.y>-.06&&o.cc<96;sunO.position.copy(sunDir).multiplyScalar(1150);sunO.scale.setScalar(230);moonO.visible=moonDir.y>-.03&&o.light<.6&&o.cc<96;moonO.position.copy(moonDir).multiplyScalar(1150);moonO.scale.setScalar(150);}
  /* rota destacada */
  let routeObj=null;const routeGroup=new T.Group();scene.add(routeGroup);const pulses=[];
  function showRoute(id){while(routeGroup.children.length)routeGroup.remove(routeGroup.children[0]);pulses.length=0;routeObj=null;if(!id||!ROUTES[id])return null;
    let pts=[];ROUTES[id].roads.forEach(([rid,a,b])=>{const rp=ROADS.find(r=>r.id===rid).pts;const idx=[];const step=a<=b?1:-1;for(let i=a;i!==b+step;i+=step)idx.push(i);
      const seg=idx.map(i=>{const [X,Z]=pk(rp[i][0],rp[i][1]);return new T.Vector3(X*U,0,Z*U);});pts=pts.concat(seg);});
    const c0=new T.CatmullRomCurve3(pts,false,'catmullrom',.5),N=Math.round(c0.getLength()*(DEM?4:1.8)),dp=[];
    for(let i=0;i<=N;i++){const v=c0.getPoint(i/N);dp.push(new T.Vector3(v.x,yK(v.x/U,v.z/U)+(DEM?.2:.6),v.z));}
    const cv=new T.CatmullRomCurve3(dp);const tube=new T.Mesh(new T.TubeGeometry(cv,N,DEM?.13:.32,6,false),new T.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:.95}));routeGroup.add(tube);
    for(let i=0;i<5;i++){const s=new T.Mesh(new T.SphereGeometry(DEM?.26:.7,10,10),new T.MeshBasicMaterial({color:0xffffff}));routeGroup.add(s);pulses.push({s,t:i/5});}
    routeObj={curve:cv,len:cv.getLength()};return routeObj;}

  const poiGroups={},pins=[],pinTex={};
  function pinTexture(col,emo){const k=col+emo;if(pinTex[k])return pinTex[k];const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');
    x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=10;x.beginPath();x.arc(48,48,37,0,7);x.fillStyle='#0B0E11';x.fill();x.shadowBlur=0;x.lineWidth=7;x.strokeStyle=col;x.stroke();
    window.drawIcon(x,emo,48,48,40,col,2.2);
    const t=new T.CanvasTexture(c);t.minFilter=T.LinearFilter;return pinTex[k]=t;}
  function setPois(list){list.forEach(p=>{if(ent['x:'+p.id])return;const gg=poiGroups[p.cat]||(poiGroups[p.cat]=new T.Group());if(!gg.parent)scene.add(gg);
    const [X,Z]=pk(p.lon,p.lat);const b=new T.Vector3(X*U,yK(X,Z),Z*U);
    const sp=new T.Sprite(new T.SpriteMaterial({map:pinTexture(p.color,p.emoji),depthTest:false,depthWrite:false,transparent:true}));sp.renderOrder=19;sp.position.copy(b).add(new T.Vector3(0,1.4,0));gg.add(sp);addPick(sp,'x:'+p.id);pins.push(sp);
    ent['x:'+p.id]={pos:b,dist:60,name:p.n,km:[X,Z]};addLabel('x:'+p.id,gg,b.clone().add(new T.Vector3(0,4.6,0)),16,p.rv||95);});}
  function setCats(m){Object.keys(poiGroups).forEach(c=>poiGroups[c].visible=m[c]===true);}
  let userObj=null;
  function setUser(lon,lat){const [X,Z]=pk(lon,lat);if(!(X>X0&&X<X1&&Z>Z0&&Z<Z1))return false;
    if(!userObj){userObj=new T.Group();const d=new T.Mesh(new T.SphereGeometry(.75,16,12),new T.MeshBasicMaterial({color:0x3b9cff,depthTest:false}));d.renderOrder=22;userObj.add(d);
      const r=new T.Mesh(new T.RingGeometry(1,1.3,32),new T.MeshBasicMaterial({color:0x3b9cff,transparent:true,opacity:.6,side:T.DoubleSide,depthTest:false}));r.rotation.x=-Math.PI/2;r.renderOrder=22;userObj.add(r);userObj.ring=r;scene.add(userObj);}
    const b=new T.Vector3(X*U,yK(X,Z)+.9,Z*U);userObj.position.copy(b);ent['u:me']={pos:b,dist:40};return true;}
  function showPlan(stops){while(routeGroup.children.length)routeGroup.remove(routeGroup.children[0]);pulses.length=0;routeObj=null;if(!stops||stops.length<2)return null;
    const dp=[];for(let i=0;i<stops.length-1;i++){const [x1,z1]=pk(stops[i].lon,stops[i].lat),[x2,z2]=pk(stops[i+1].lon,stops[i+1].lat);const n=Math.max(4,Math.round(Math.hypot(x2-x1,z2-z1)*3));
      for(let j=(i?1:0);j<=n;j++){const X=x1+(x2-x1)*j/n,Z=z1+(z2-z1)*j/n;dp.push(new T.Vector3(X*U,yK(X,Z)+1.3,Z*U));}}
    const cv=new T.CatmullRomCurve3(dp,false,'centripetal');routeGroup.add(new T.Mesh(new T.TubeGeometry(cv,Math.min(900,dp.length*2),.26,6,false),new T.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:.92})));
    stops.forEach((st,i)=>{const L=mkLabel();const [X,Z]=pk(st.lon,st.lat);L.sprite.position.set(X*U,yK(X,Z)+5.5,Z*U);L.sprite.scale.set(19,19*96/380,1);drawLabel(L,{text:(i+1)+' · '+st.name,fill:'rgba(11,14,17,.95)',border:'#38BDF8'},false);routeGroup.add(L.sprite);});
    for(let i=0;i<5;i++){const s=new T.Mesh(new T.SphereGeometry(.6,10,10),new T.MeshBasicMaterial({color:0xffffff}));routeGroup.add(s);pulses.push({s,t:i/5});}
    routeObj={curve:cv,len:cv.getLength()};return routeObj;}
  /* subida de carro: estrada colorida pelo estado previsto e carro a deslizar sobre ela */
  let drv=null;function driveClear(){if(!drv)return;scene.remove(drv.g);drv.g.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose();});drv=null;groups.roads.visible=drvR;groups.towns.traverse(m=>{if(m.isMesh||m.isInstancedMesh)m.visible=true;});}let drvR=true;
  function driveCurve(id,cols){driveClear();const R=ROUTES[id];if(!R)return null;let pts=[];R.roads.forEach(([rid,a,b])=>{const rp=ROADS.find(r=>r.id===rid).pts,st=a<=b?1:-1;for(let i=a;i!==b+st;i+=st){const [X,Z]=pk(rp[i][0],rp[i][1]),l=pts[pts.length-1];if(!l||Math.hypot(l.x-X*U,l.z-Z*U)>.05)pts.push(new T.Vector3(X*U,0,Z*U));}});
    const c0=new T.CatmullRomCurve3(pts,false,'centripetal');c0.arcLengthDivisions=1600;const N=Math.round(c0.getLength()*5),sp=c0.getSpacedPoints(N);let ys=sp.map(v=>yK(v.x/U,v.z/U));for(let k=0;k<3;k++)ys=ys.map((y,i)=>(ys[Math.max(0,i-1)]+y*2+ys[Math.min(N,i+1)])/4);
    const dp=sp.map((v,i)=>new T.Vector3(v.x,Math.max(ys[i],yK(v.x/U,v.z/U))+.1,v.z)),g=new T.Group();
    const n=cols.length;let s=0;for(let i=1;i<=n;i++)if(i===n||cols[i]!==cols[s]){const a=Math.floor(s/n*N),b=Math.floor(i/n*N);if(b-a>1){const cv=new T.CatmullRomCurve3(dp.slice(a,b+1),false,'centripetal'),geo=new T.TubeGeometry(cv,(b-a)*2,.085,6,false);g.add(new T.Mesh(geo,new T.MeshBasicMaterial({color:cols[s],fog:false})));const gh=new T.Mesh(geo,new T.MeshBasicMaterial({color:cols[s],transparent:true,opacity:.2,depthTest:false,fog:false}));gh.renderOrder=5;g.add(gh);}s=i;}
    const car=new T.Group(),bd=new T.Mesh(new T.BoxGeometry(.17,.09,.34),new T.MeshStandardMaterial({color:0x38bdf8,roughness:.35,emissive:0x0c6e9c,emissiveIntensity:.5})),tp=new T.Mesh(new T.BoxGeometry(.14,.07,.17),new T.MeshStandardMaterial({color:0x0b1220,roughness:.2}));bd.position.y=.09;tp.position.set(0,.165,-.02);car.add(bd,tp);
    [[-.055,.18,0xfff3c4],[.055,.18,0xfff3c4],[-.055,-.18,0xff4433],[.055,-.18,0xff4433]].forEach(q=>{const m=new T.Mesh(new T.SphereGeometry(.018,8,8),new T.MeshBasicMaterial({color:q[2],fog:false}));m.position.set(q[0],.095,q[1]);car.add(m);});
    car.scale.setScalar(1.9);car.traverse(m=>{if(m.isMesh){m.renderOrder=6;m.material.transparent=true;}});g.add(car);scene.add(g);groups.towns.traverse(m=>{if(m.isMesh||m.isInstancedMesh)m.visible=false;});drvR=groups.roads.visible;groups.roads.visible=false;drv={g,car};let len=0;const cum=[0];for(let i=1;i<=N;i++)cum.push(len+=dp[i].distanceTo(dp[i-1]));
    const at=t=>{const f=clamp(t,0,1)*N,i=Math.min(N-1,Math.floor(f));return dp[i].clone().lerp(dp[i+1],f-i);};return {at,len,car};}
  let noSh=false,occI=0;
  const api={scene,fog,hemi,sun,picks,ent,labels,groups,U,yK,altK,pk,roadMeta,driveCurve,driveClear,H:{NX,NZ,X0,X1,Z0,Z1},hd:!!HD,setWind,setSun,setSlope(on){uLay.value=on&&HD?1:0;},shadows(on){noSh=!on;if(!on)uSh.value=0;},wU,setPois,setCats,setUser,showPlan,setTwin,
    setContours(on){cU.value=on?1:0;},setHypso(on){hypOn=!!on;snowU();geo.attributes.color.array.set(hypOn?colH:(winS?colW:colS));geo.attributes.color.needsUpdate=true;},
    home:DEM?{th:.62,ph:1.12,r:132,tx:4,tz:-8}:{th:.5,ph:1.02,r:215,tx:8,tz:-22},bounds:[-150,160,-190,75],rmin:22,rmax:560,
    onTod(P){if(!tw)setSun(sun.position,noSh?0:P.night>.5?.35:.8);windows.forEach(m=>m.color.set(P.night>.5?0xffd479:P.night>0?0xc9a860:0x6a5d44));
      carMesh.visible=!DEM;floor.material.color.copy(fog.color);},
    setSeason(winter){winS=winter;snowU();geo.attributes.color.array.set(hypOn?colH:(winter?colW:colS));geo.attributes.color.needsUpdate=true;rockNone();
      floor.material.color.set(winter?0x0a111d:0x5d8cb8);floor.material.color.copy(fog.color);clouds.forEach(c=>c.sp.material.opacity=DEM?.16:winter?.5:.38);},
    setLayers(l){groups.roads.visible=!!l.roads;groups.towns.visible=!!l.towns;groups.stays.visible=!!l.stays;groups.nature.visible=!!l.nature;groups.clouds.visible=!!l.clouds;},
    showRoute,
    update(dt,t,ctx){
      cars.forEach((c,i)=>{const m=roadMeta[c.r];c.t+=c.dir*c.v*dt/m.len;c.t=(c.t%1+1)%1;const p=m.curve.getPoint(c.t);dummy.position.set(p.x,p.y+.35,p.z);dummy.updateMatrix();carMesh.setMatrixAt(i,dummy.matrix);});
      carMesh.instanceMatrix.needsUpdate=true;
      if(windM){const a=wU.uA;a.value+=((windOn?1:0)-a.value)*Math.min(1,dt*3);windM.visible=a.value>.02;wU.uT.value=t%4000;}
      clouds.forEach(c=>{c.sp.position.x+=c.v*dt*(1+ctx.wind/30);if(c.sp.position.x>200)c.sp.position.x=-200;});
      if(tw){seaU.t.value=t;if(flk.visible){const a=fg.attributes.position.array,sp=tw.sn>.02?9:46,wx=tw.w*.35;for(let i=0;i<FN;i++){a[i*3+1]-=sp*dt*(.7+(i%7)*.09);a[i*3]+=wx*dt;if(a[i*3+1]<0){a[i*3+1]=90;}if(a[i*3]>75)a[i*3]-=150;}fg.attributes.position.needsUpdate=true;flk.position.set(ctx.tx||0,(ctx.ty||0)-12,ctx.tz||0);}}
      {const bk=DEM?clamp(ctx.r/190,.12,1):1;beam.visible=ring.visible=!DEM;beam.scale.set(bk,1,bk);ring.scale.setScalar((1+.35*Math.sin(t*2.4))*bk);}ring.material.opacity=.5+.4*Math.sin(t*2.4);beam.material.opacity=ctx.drive?.1:.28+.12*Math.sin(t*3);
      pulses.forEach(p=>{if(!routeObj)return;p.t=(p.t+dt*8/routeObj.len)%1;const v=routeObj.curve.getPoint(p.t);p.s.position.set(v.x,v.y+.3,v.z);});
      /* etiquetas tapadas pela montanha não aparecem */
      if(DEM){const ks=Object.keys(labels);for(let q=0;q<7;q++){occI=(occI+1)%ks.length;const L=labels[ks[occI]],p=L.sprite.position,c=ctx.cam;let oc=false;for(let s=1;s<15;s++){const f=s/15.6,x=p.x+(c.x-p.x)*f*f,z=p.z+(c.z-p.z)*f*f,y=p.y+.55+(c.y-p.y)*f*f;if(yK(x/U,z/U)>y+.25){oc=true;break;}}L.occ=oc;}}
      const lf=ctx.drive?.13:clamp(ctx.r/140,.45,1.25);Object.keys(labels).forEach(id=>{const L=labels[id];const dd=ctx.drive?L.sprite.position.distanceTo(ctx.drive):0;const de=DEM?L.sprite.position.distanceTo(ctx.cam):0;const s=DEM?de*ctx.pxk*clamp(L.base*7.4,108,172)*(id===ctx.selected?1.12:1):ctx.drive?dd*.17:L.base*(id===ctx.selected?1.18:1)*lf;L.sprite.scale.set(s,s*96/380,1);L.sprite.visible=(ctx.r<L.rv||id===ctx.selected)&&!L.hide&&(!ctx.drive||(dd<58&&dd>5))&&(!DEM||id===ctx.selected||(!L.occ&&(L.base>=19||de<ctx.r*1.5+12)))&&!(tw&&(id.charAt(0)==='r'||id.charAt(0)==='x'||id.charAt(0)==='s'));});
      {const pv=!tw&&!ctx.drive&&ctx.r<112;pins.forEach(p=>p.visible=pv);}
      const ps=clamp(ctx.r*.017,1.5,7);pins.forEach(p=>{const z=DEM?p.position.distanceTo(ctx.cam)*ctx.pxk*27:ps;p.scale.set(z,z,1);});
      if(userObj){const k=(t*.8)%1;userObj.ring.scale.setScalar(1+k*3);userObj.ring.material.opacity=.6*(1-k);}}
  };
  function rockNone(){}
  return api;
}

/* ======================= ESTÂNCIA ======================= */
function buildResort(){
  const scene=new T.Scene(),fog=new T.Fog(0x16233b,240,640);scene.fog=fog;
  const hemi=new T.HemisphereLight(0xcfe3ff,0x2a3550,.95);scene.add(hemi);
  const sun=new T.DirectionalLight(0xfff0d8,1.05);scene.add(sun);
  const yAt=yR,alt=altR;
  const SEG=230,SIZE=260;
  const geo=new T.PlaneGeometry(SIZE,SIZE,SEG,SEG);geo.rotateX(-Math.PI/2);
  const pos=geo.attributes.position,n=pos.count;
  for(let i=0;i<n;i++)pos.setY(i,yAt(pos.getX(i),pos.getZ(i)));
  geo.computeVertexNormals();
  const colW=new Float32Array(n*3),colS=new Float32Array(n*3),kA=new Float32Array(n*2);
  for(let i=0;i<n;i++){
    const x=pos.getX(i),z=pos.getZ(i);
    const sx=(yAt(x+2,z)-yAt(x-2,z))/4,sz=(yAt(x,z+2)-yAt(x,z-2))/4,sl=Math.hypot(sx,sz);
    const k=corridor(x,z),r=fbm(x*.08+50,z*.08),p=fbm(x*.15+3,z*.15+11);
    const rock=clamp(smooth(.5,1.05,sl)*.95+smooth(.55,.78,r)*k*.55,0,1);
    const edge=smooth(.78,1,Math.max(Math.abs(x),Math.abs(z))/130);kA[i*2]=1-k;kA[i*2+1]=rock;
    let s=.93+.06*p;let R=mix(s*.92,.40+.1*p,rock),G=mix(s*.96,.42+.1*p,rock),B=mix(s,.47+.1*p,rock);
    colW[i*3]=R;colW[i*3+1]=G;colW[i*3+2]=B;
    const yy=alt(x,z),h=smooth(1850,1990,yy);let gr=mix(.30,.50,h),gg=mix(.36,.44,h),gb=mix(.20,.31,h);
    const heather=smooth(.55,.75,p)*(1-h)*.6;gr=mix(gr,.44,heather);gg=mix(gg,.33,heather);gb=mix(gb,.42,heather);
    gr=mix(gr,.50+.08*p,rock);gg=mix(gg,.49+.08*p,rock);gb=mix(gb,.47+.08*p,rock);
    colS[i*3]=gr;colS[i*3+1]=gg;colS[i*3+2]=gb;}
  geo.setAttribute('color',new T.BufferAttribute(new Float32Array(colW),3));
  /* neve: pistas penteadas, neve solta fora delas, sombras azuladas e luz sem rebentar os brancos */
  geo.setAttribute('aK',new T.BufferAttribute(kA,2));const uWn={value:1};
  const tMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,metalness:0});
  tMat.onBeforeCompile=s=>{s.uniforms.uWn=uWn;
    s.vertexShader='attribute vec2 aK;varying vec2 vK;varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=aK;vW=position;');
    s.fragmentShader=`uniform float uWn;varying vec2 vK;varying vec3 vW;
      float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){return n1(p)*.5+n1(p*2.1+7.)*.27+n1(p*4.3+3.)*.15+n1(p*9.1)*.08;}\n`+s.fragmentShader
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        float gm=smoothstep(.45,.8,vK.x)*(1.-vK.y)*uWn,ds=length(vViewPosition),dt=1.-smoothstep(60.,190.,ds);
        {vec2 q=vW.xz;float e=.35;float a=fb(q*.32),bx=fb((q+vec2(e,0.))*.32),bz=fb((q+vec2(0.,e))*.32);vec2 gd=vec2(bx-a,bz-a)/e*mix(2.7,.6,gm)*mix(.55,1.,uWn)*mix(.55,1.,dt);
        float cw=cos(vW.x*7.5)*(1.-smoothstep(22.,70.,ds))*.22*gm;gd.x+=cw;normal=normalize(normal-(viewMatrix*vec4(gd.x,0.,gd.y,0.)).xyz);}`)
      .replace('#include <fog_fragment>',`{vec3 c=gl_FragColor.rgb;c/=.7;float l=dot(c,vec3(.3,.59,.11));vec3 w=c*(.60+.04*gm);w=mix(w*vec3(.80,.90,1.12),w*vec3(1.03,1.,.96),smoothstep(.42,1.15,l));w=mix(w,1.-exp(-w*1.75),.55);
        float sp=step(.9965,h1(floor(vW.xz*9.)))*(1.-smoothstep(18.,46.,ds))*.45*(1.-vK.y);w+=sp*smoothstep(.8,1.3,l);w*=1.-.05*gm;
        gl_FragColor.rgb=mix(c*.84,w,uWn);
        #ifdef USE_FOG
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(.8,.99,max(abs(vW.x),abs(vW.z))/130.));
        #endif
        }
        #include <fog_fragment>`);};
  const terrain=new T.Mesh(geo,tMat);terrain.castShadow=terrain.receiveShadow=true;scene.add(terrain);
  const floor=new T.Mesh(new T.PlaneGeometry(3000,3000),new T.MeshBasicMaterial({color:0x0a111d}));floor.rotation.x=-Math.PI/2;floor.position.y=-14;scene.add(floor);
  const rockMat=new T.MeshStandardMaterial({color:0x6b7280,roughness:1,flatShading:true});
  const rocks=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),rockMat,90);const dm=new T.Object3D();let ri=0,seed=7;
  const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  while(ri<90){const x=(rnd()-.5)*200,z=-110+rnd()*160;const k=corridor(x,z);if(k<.45&&!(Math.abs(x+4)<30&&z<-60))continue;
    dm.position.set(x,yAt(x,z)+.4,z);dm.scale.set(1+rnd()*3.2,.8+rnd()*2.2,1+rnd()*3);dm.rotation.set(rnd()*3,rnd()*3,rnd()*3);dm.updateMatrix();rocks.setMatrixAt(ri++,dm.matrix);}
  scene.add(rocks);

  const gPistas=new T.Group(),gLifts=new T.Group(),gPois=new T.Group(),gLife=new T.Group(),gRoad=new T.Group();scene.add(gPistas,gLifts,gPois,gLife,gRoad);
  const picks=[],ent={},labels={},tubeMats={},beacons={};
  const windows=[];
  const addPick=(m,id)=>{m.userData.id=id;picks.push(m);};
  function addLabel(id,group,p,sc){const L=mkLabel();L.sprite.position.copy(p);L.base=(sc||26)*.8;L.sprite.scale.set(L.base,L.base*96/380,1);group.add(L.sprite);addPick(L.sprite,id);labels[id]=L;return L;}
  function drape(pts,lift,samples){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],0,p[1])),false,'catmullrom',.5);const out=[];
    for(let i=0;i<=samples;i++){const v=c.getPoint(i/samples);out.push(new T.Vector3(v.x,yAt(v.x,v.z)+lift,v.z));}return new T.CatmullRomCurve3(out);}
  const runCurves={},liftCurves={};
  Object.keys(GEO.pistas).forEach(id=>{
    const curve=drape(GEO.pistas[id],.7,120);runCurves[id]=curve;const d=DIFFOF[id];
    const mat=new T.MeshBasicMaterial({color:DIFF[d],transparent:true,opacity:.62,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});tubeMats['p:'+id]=mat;
    gPistas.add(ribbon(curve.getPoints(200).map(v=>new T.Vector3(v.x,v.y-.45,v.z)),.38,mat,0));
    const hit=new T.Mesh(new T.TubeGeometry(curve,60,2.6,5,false),hitMat());gPistas.add(hit);addPick(hit,'p:'+id);
    const lp=curve.getPoint(id==='pan'?.45:id==='muro'?.5:id==='viriato'?.5:.38).clone();lp.y+=5.5;addLabel('p:'+id,gPistas,lp,24);
    ent['p:'+id]={pos:curve.getPoint(.5),dist:110};});
  const chairs=[],drags=[],liftMeta={};
  const mM=(c,r,m)=>new T.MeshStandardMaterial({color:c,roughness:r==null?.5:r,metalness:m||0});
  const MET=mM(0x9aa3b2,.4,.65),DRK=mM(0x2a2f37,.45,.5),SEAT=mM(0xc92f37,.55),CAB=mM(0x30343b,.35,.75),CONC=mM(0xc9ced6,.85),ROOF=mM(0x262b33,.7),LIME=mM(0x38bdf8,.5);
  const JK=[0xff4d5e,0x3b9cff,0xfbbf24,0x34d399,0xf3f1ec,0xff8a3d,0x8b5cf6].map(c=>mM(c,.75)),HELM=mM(0x111318,.3,.2),SKI=[mM(0x38bdf8,.4),mM(0xff4d5e,.4),mM(0xf3f1ec,.4)],PANTS=mM(0x1d2027,.6),BOOT=mM(0xe8e8ea,.4);
  const skiParts=[];
  function bx(g,w,h,d,m,x,y,z){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o;}
  function cyl(g,r,h,m,x,y,z){const o=new T.Mesh(new T.CylinderGeometry(r,r,h,6),m);o.position.set(x,y,z);g.add(o);return o;}
  function chairMesh(nR,self){const g=new T.Group();
    cyl(g,.06,1.95,DRK,0,-.97,-.35);bx(g,2.7,.09,.09,DRK,0,-1.95,-.45);
    [-1.32,1.32].forEach(x=>{cyl(g,.045,.55,DRK,x,-2.2,-.45);bx(g,.07,.07,.85,DRK,x,-2.18,0);});
    bx(g,2.62,.14,.82,SEAT,0,-2.45,0);bx(g,2.62,.6,.1,SEAT,0,-2.12,-.43);
    bx(g,2.6,.06,.06,DRK,0,-2.0,.62);[-1.3,1.3].forEach(x=>bx(g,.06,.06,1.1,DRK,x,-1.97,.08));
    [-.75,.75].forEach(x=>cyl(g,.03,.95,DRK,x,-2.47,.66));bx(g,2.3,.05,.22,DRK,0,-2.95,.72);
    [-.98,-.33,.33,.98].slice(0,nR).forEach((x,i)=>{const J=JK[(i*3+nR)%JK.length];bx(g,.44,.58,.3,J,x,-2.06,-.18);const h=new T.Mesh(new T.SphereGeometry(.15,10,8),HELM);h.position.set(x,-1.66,-.15);g.add(h);
      bx(g,.38,.17,.55,PANTS,x,-2.33,.28);bx(g,.3,.55,.17,PANTS,x,-2.62,.55);const s=bx(g,.09,.03,1.7,SKI[i%3],x,-2.93,.75);s.rotation.x=.18;skiParts.push(s);});
    if(self){[.17,.5].forEach(x=>{bx(g,.17,.17,.52,PANTS,x,-2.31,.3);bx(g,.16,.5,.17,PANTS,x,-2.62,.57);bx(g,.2,.16,.32,BOOT,x,-2.86,.66);const s=bx(g,.1,.03,2.05,SKI[0],x,-2.97,1.25);s.rotation.x=.14;skiParts.push(s);});
      [.05,.62].forEach(x=>{const gl=new T.Mesh(new T.SphereGeometry(.09,8,6),mM(0x111318,.6));gl.position.set(x,-1.97,.62);g.add(gl);});}
    return g;}
  Object.keys(GEO.lifts).forEach(id=>{
    const {a,b}=GEO.lifts[id];const A=new T.Vector3(a[0],yAt(a[0],a[1]),a[1]),B=new T.Vector3(b[0],yAt(b[0],b[1]),b[1]);
    const isChair=id==='L1',kind=isChair?'chair':id==='L4'?'carpet':'tbar',hs=isChair?6.2:3.4;const pts=[];
    for(let i=0;i<=60;i++){const t=i/60;const p=new T.Vector3().lerpVectors(A,B,t);p.y=Math.max(p.y+hs,yAt(p.x,p.z)+(isChair?3.8:2.4));pts.push(p);}
    const cable=new T.CatmullRomCurve3(pts);liftCurves[id]=cable;const len=cable.getLength();
    const dir=new T.Vector3(B.x-A.x,0,B.z-A.z).normalize(),nrm=new T.Vector3(-dir.z,0,dir.x),off=isChair?1.7:.9,yaw=Math.atan2(dir.x,dir.z);const towers=[];
    if(kind!=='carpet'){
      [1,-1].forEach(sd=>{const ps=pts.map(p=>p.clone().addScaledVector(nrm,off*sd));gLifts.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ps),90,isChair?.07:.05,5,false),CAB));});
      const np=Math.max(2,Math.round(len/(isChair?15:18)));
      for(let i=1;i<np;i++){const tt=i/np;towers.push(tt);const p=cable.getPoint(tt);const gy=yAt(p.x,p.z);const h=p.y-gy+.5;const tw=new T.Group();tw.position.set(p.x,gy,p.z);tw.rotation.y=yaw;gLifts.add(tw);
        cyl(tw,isChair?.26:.18,h,MET,0,h/2,0);cyl(tw,isChair?.4:.28,.5,CONC,0,.25,0);bx(tw,off*2+1.1,.24,.3,MET,0,h-.2,0);
        [1,-1].forEach(sd=>{bx(tw,.26,.22,isChair?1.9:1.2,DRK,sd*off,h-.45,0);(isChair?[-.6,0,.6]:[0]).forEach(zz=>{const w=new T.Mesh(new T.CylinderGeometry(.16,.16,.1,10),MET);w.rotation.z=Math.PI/2;w.position.set(sd*off,h-.62,zz);tw.add(w);});});
        if(isChair)for(let k=0;k<Math.floor(h/1.2);k++)bx(tw,.5,.04,.04,DRK,0,.6+k*1.2,.3);}
      [A,B].forEach((Pp,i)=>{const st=new T.Group();st.position.copy(Pp);st.rotation.y=yaw;gLifts.add(st);const ch=(i?pts[60].y:pts[0].y)-Pp.y,zo=i?-1.5:1.5;
        if(isChair){bx(st,7.5,1.1,8,CONC,0,.55,zo);[-3,3].forEach(x=>[-2.5,2.5].forEach(z=>cyl(st,.18,ch+.6,MET,x,ch/2+.3,z+zo)));
          bx(st,8.4,.35,8.6,ROOF,0,ch+1.3,zo);const bw=new T.Mesh(new T.TorusGeometry(off,.16,8,32),DRK);bw.rotation.x=Math.PI/2;bw.position.set(0,ch,i?-.4:.4);st.add(bw);bx(st,4,.12,1.2,LIME,0,.08,i?2.6:-2.6);}
        else{bx(st,2.6,2.4,2.6,mM(0xdfe6f2,.6),0,1.2,0);bx(st,3,.3,3,ROOF,0,2.55,0);cyl(st,.16,ch,MET,0,ch/2,i?-1.6:1.6);}});
    }else{gLifts.add(ribbon(pts.map(p=>new T.Vector3(p.x,yAt(p.x,p.z)+.25,p.z)),.8,mM(0x2d3035,.6),0));}
    liftMeta[id]={nrm,off,dir,yaw,kind,towers,len};
    const hit=new T.Mesh(new T.TubeGeometry(cable,40,2.8,5,false),hitMat());gLifts.add(hit);addPick(hit,'l:'+id);
    const bc=new T.Mesh(new T.SphereGeometry(.9,12,12),new T.MeshBasicMaterial({color:0x34d399}));bc.position.set(B.x,B.y+(isChair?9:5.6),B.z);gLifts.add(bc);beacons[id]=bc;
    if(isChair){const N=22;for(let i=0;i<N;i++){const up=i%2===0;const g=chairMesh(i%5===4?0:(i%4)+1,false);gLifts.add(g);chairs.push({g,t:i/N,up,cable,nrm,off,len,yaw,ph:i*1.7});}}
    else if(kind==='tbar'){for(let i=0;i<7;i++){const g=new T.Group();cyl(g,.05,2.2,DRK,0,-1.1,0);bx(g,.9,.08,.08,DRK,0,-2.2,0);gLifts.add(g);drags.push({g,t:i/7,cable,len,id,nrm,off});}}
    else{for(let i=0;i<5;i++){const g=new T.Mesh(new T.BoxGeometry(.7,.06,.5),mM(0xfbbf24,.5));gLifts.add(g);drags.push({g,t:i/5,cable,len,id,carpet:1});}}
    ent['l:'+id]={pos:cable.getPoint(.5),dist:100};
    addLabel('l:'+id,gLifts,cable.getPoint(isChair?.97:id==='L4'?.5:.96).clone().add(new T.Vector3(0,9,0)),26);});
  const povChair=chairMesh(0,true);povChair.visible=false;scene.add(povChair);
  const povT=new T.Group();{const pole=cyl(povT,.028,1,DRK,-.32,.5,-.22);pole.name='pole';[.15,.48].forEach(x=>{const s=bx(povT,.1,.03,1.8,SKI[1],x,-1.62,.75);skiParts.push(s);});}povT.visible=false;scene.add(povT);
  let rideInfo=null;
  function box(w,h,d,c,x,y,z,g){const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:.7}));m.position.set(x,y,z);(g||gPois).add(m);return m;}
  {const [x,z]=GEO.pois.base,y=yAt(x,z);const g=new T.Group();g.position.set(x,y,z);gPois.add(g);
    box(14,5,7,0x7a5a3c,0,2.5,0,g);const roof=new T.Mesh(new T.ConeGeometry(9.2,3.8,4),new T.MeshStandardMaterial({color:0x2b3342,roughness:.8}));roof.rotation.y=Math.PI/4;roof.scale.set(1.15,1,.62);roof.position.y=6.9;g.add(roof);
    for(let i=-2;i<=2;i++){const w=box(1.3,1.3,.1,0xffd479,i*2.6,3,3.55,g);const wm=new T.MeshBasicMaterial({color:0xffd479});w.material=wm;windows.push(wm);}
    box(5,3,5,0xdfe6f2,10,1.5,2,g);addLabel('o:base',gPois,new T.Vector3(x,y+13,z),30);ent['o:base']={pos:new T.Vector3(x,y+3,z),dist:80};}
  {const [x,z]=GEO.pois.summit,y=yAt(x,z);const g=new T.Group();g.position.set(x,y,z);gPois.add(g);
    box(9,3.2,7,0xd9e0ec,0,1.6,0,g);const dmat=new T.MeshStandardMaterial({color:0xf7f9fc,roughness:.35,metalness:.05});
    const d1=new T.Mesh(new T.SphereGeometry(3.6,28,16,0,Math.PI*2,0,Math.PI/2),dmat);d1.position.set(-2.4,3.2,0);g.add(d1);
    const d2=new T.Mesh(new T.SphereGeometry(2.7,28,16,0,Math.PI*2,0,Math.PI/2),dmat);d2.position.set(3.2,3.2,.8);g.add(d2);
    const tw=new T.Mesh(new T.CylinderGeometry(.35,.5,9,8),new T.MeshStandardMaterial({color:0xb9c3d3}));tw.position.set(.4,7.5,-2);g.add(tw);
    const lamp=new T.Mesh(new T.SphereGeometry(.45,10,10),new T.MeshBasicMaterial({color:0xff3b3b}));lamp.position.set(.4,12.2,-2);g.add(lamp);beacons.lamp=lamp;
    addLabel('o:summit',gPois,new T.Vector3(x,y+19,z),32);ent['o:summit']={pos:new T.Vector3(x,y+4,z),dist:70};}
  ['p1','p2'].forEach(k=>{const [x,z]=GEO.pois[k],y=yAt(x,z);const g=new T.Group();g.position.set(x,y+.15,z);gPois.add(g);
    g.add(new T.Mesh(new T.BoxGeometry(34,.3,16),new T.MeshStandardMaterial({color:0x2a3140,roughness:.9})));
    for(let i=-7;i<=7;i++){const ln=new T.Mesh(new T.BoxGeometry(.18,.05,6),new T.MeshBasicMaterial({color:0xcbd5e1}));ln.position.set(i*2.2,.2,-3.4);g.add(ln);const l2=ln.clone();l2.position.z=3.4;g.add(l2);}
    for(let i=0;i<9;i++){const c=box(1.8,.9,3.4,[0xe5484d,0x3b9cff,0xf4f4f4,0x2a2f3a,0xfbbf24][i%5],(i-4)*3.6,.7,-3.4,g);}
    addLabel('o:'+k,gPois,new T.Vector3(x,y+9,z),26);ent['o:'+k]={pos:new T.Vector3(x,y,z),dist:80};});
  const parkItems=[];
  {const [x,z]=GEO.pois.park,y=yAt(x,z);const g=new T.Group();g.position.set(x,y,z);gPois.add(g);
    for(let i=0;i<5;i++){const m=new T.Mesh(new T.ConeGeometry(2.1,2.2,5),new T.MeshStandardMaterial({color:0xeaf3ff,roughness:.8}));m.position.set((i-2)*4.2,yAt(x+(i-2)*4.2,z-6+i*3)-y+.9,-6+i*3);m.rotation.y=i;g.add(m);parkItems.push(m);}
    for(let i=0;i<3;i++){const r=new T.Mesh(new T.BoxGeometry(.3,.3,7),new T.MeshStandardMaterial({color:0xfbbf24}));r.position.set(-8+i*7,yAt(x-8+i*7,z+8)-y+1.1,8);g.add(r);parkItems.push(r);}
    addLabel('o:park',gPois,new T.Vector3(x,y+10,z),26);ent['o:park']={pos:new T.Vector3(x,y,z),dist:80};}
  {const [x,z]=GEO.pois.trenos,y=yAt(x,z);const g=new T.Group();g.position.set(x,y,z);gPois.add(g);
    for(let i=0;i<4;i++){const s=box(.9,.3,2.2,[0xe5484d,0x3b9cff,0xfbbf24,0x34d399][i],(i-1.5)*2.4,.3,0,g);}
    addLabel('o:trenos',gPois,new T.Vector3(x,y+8,z),22);ent['o:trenos']={pos:new T.Vector3(x,y,z),dist:70};}
  /* estradas locais + carros */
  const rmat=new T.MeshBasicMaterial({color:0x2b3140,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:T.DoubleSide});const rcars=[],rcurves=[];
  [[GEO.road,'EN339 · Penhas da Saúde'],[GEO.roadTop,'Estrada da Torre']].forEach(([pp,nm],ri2)=>{
    const c0=new T.CatmullRomCurve3(pp.map(p=>new T.Vector3(p[0],0,p[1])),false,'catmullrom',.5),N=120,pts=[];
    for(let i=0;i<=N;i++){const v=c0.getPoint(i/N);pts.push(new T.Vector3(v.x,yAt(v.x,v.z)+.2,v.z));}
    gRoad.add(ribbon(pts,2.2,rmat,.08));const cv=new T.CatmullRomCurve3(pts);rcurves.push(cv);
    const edge=ribbon(pts,2.6,new T.MeshBasicMaterial({color:0x8794ab,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:T.DoubleSide}),.04);gRoad.add(edge);
    const hit=new T.Mesh(new T.TubeGeometry(cv,60,2.6,4,false),hitMat());gRoad.add(hit);addPick(hit,'o:'+(ri2?'estradatorre':'en339'));
    ent['o:'+(ri2?'estradatorre':'en339')]={pos:cv.getPoint(.5),dist:140};addLabel('o:'+(ri2?'estradatorre':'en339'),gRoad,cv.getPoint(ri2?.4:.3).clone().add(new T.Vector3(0,6,0)),ri2?22:22);
    for(let i=0;i<5;i++)rcars.push({c:cv,t:Math.random(),dir:i%2?1:-1,v:5+Math.random()*3,len:cv.getLength()});});
  const rcm=new T.InstancedMesh(new T.BoxGeometry(1.1,.6,2),new T.MeshBasicMaterial({color:0xffffff}),rcars.length);rcars.forEach((c,i)=>rcm.setColorAt(i,new T.Color(c.dir>0?0xfff1b8:0xff5a4d)));gRoad.add(rcm);
  /* vida: esquiadores */
  const SK=110,skiers=[];const ids=Object.keys(GEO.pistas);
  const skm=new T.InstancedMesh(new T.CylinderGeometry(.2,.2,1.3,5),new T.MeshBasicMaterial({color:0xffffff}),SK);
  for(let i=0;i<SK;i++){skiers.push({id:ids[Math.floor(Math.random()*ids.length)],t:Math.random(),v:.035+Math.random()*.05,off:(Math.random()-.5)*1.4});skm.setColorAt(i,new T.Color([0xff4d5e,0x3b9cff,0xfbbf24,0x34d399,0xffffff,0xff8a3d][i%6]));}
  gLife.add(skm);
  const dum=new T.Object3D();
  /* neve */
  const SN=1800,sp=new Float32Array(SN*3),sv=new Float32Array(SN);
  for(let i=0;i<SN;i++){sp[i*3]=(Math.random()-.5)*280;sp[i*3+1]=Math.random()*110;sp[i*3+2]=(Math.random()-.5)*280;sv[i]=4+Math.random()*7;}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));
  const snow=new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:.9,transparent:true,opacity:.85,depthWrite:false}));scene.add(snow);
  let statuses={},winter=true,nameMode=false;
  const api={lk:.7,scene,fog,hemi,sun,picks,ent,labels,runCurves,liftCurves,tubeMats,liftMeta,pov:{chair:povChair,tbar:povT},setRide(r){rideInfo=r;},
    groups:{pistas:gPistas,lifts:gLifts,pois:gPois,life:gLife,road:gRoad},
    home:{th:.3,ph:1.0,r:265,tx:4,tz:-4},bounds:[-110,110,-110,110],rmin:32,rmax:330,
    onTod(P){windows.forEach(m=>m.color.set(P.night>.5?0xffd479:P.night>0?0xe8c47a:0x8a7a55));},
    setSeason(w){winter=w;uWn.value=w?1:0;geo.attributes.color.array.set(w?colW:colS);geo.attributes.color.needsUpdate=true;rockMat.color.set(w?0x6b7280:0x8a8579);
      parkItems.forEach(m=>m.material.color.set(m.geometry.type==='ConeGeometry'?(w?0xeaf3ff:0x8a6a45):0xfbbf24));skiParts.forEach(s=>s.visible=w);},
    setStatus(s){statuses=s;Object.keys(tubeMats).forEach(id=>{const st=s[id];tubeMats[id]._o=tubeMats[id].opacity=st==='closed'?.42:st==='cond'?.75:st==='open'?.95:.7;});
      Object.keys(beacons).forEach(id=>{if(id==='lamp')return;const st=s['l:'+id];beacons[id].material.color.set(st==='open'?0x34d399:st==='cond'?0xfbbf24:st==='closed'?0xf87171:0x8b8f96);});},
    setNames(v){nameMode=!!v;},
    setTwin(o){const w=o?o.base>5:winter;if(w===api._w&&!!o===api._t)return;api._w=w;api._t=!!o;uWn.value=w?1:0;geo.attributes.color.array.set(w?colW:colS);geo.attributes.color.needsUpdate=true;gLife.userData.off=!!o&&!w;skm.visible=!(o&&!w);},
    setLayers(l){gPistas.visible=!!l.pistas;gLifts.visible=!!l.lifts;gPois.visible=!!l.pois;gLife.visible=l.life!==false;gRoad.visible=!!l.pois;},
    update(dt,t,ctx){floor.material.color.copy(fog.color);
      const sp1=st=>st==='open'?1:st==='cond'?.35:0;
      chairs.forEach(c=>{const s=sp1(statuses['l:L1']);c.t+=(c.up?1:-1)*s*dt*6/c.len;c.t=(c.t%1+1)%1;const p=c.cable.getPoint(c.t);c.g.position.copy(p).addScaledVector(c.nrm,c.up?c.off:-c.off);
        const wf=1+ctx.wind/50;c.g.rotation.set(Math.sin(t*1.1+c.ph)*.04*wf,c.yaw+(c.up?0:Math.PI),Math.sin(t*1.3+c.ph)*.03*wf,'YXZ');
        c.g.visible=!(rideInfo&&rideInfo.id==='L1'&&c.up&&Math.abs(((c.t-rideInfo.t)%1+1.5)%1-.5)<.026);});
      drags.forEach(d=>{const s=sp1(statuses['l:'+d.id]);d.t=((d.t+s*dt*4/d.len)%1+1)%1;const p=d.cable.getPoint(d.t);
        if(d.carpet)d.g.position.set(p.x,yAt(p.x,p.z)+.33,p.z);else d.g.position.copy(p).addScaledVector(d.nrm,d.off);d.g.visible=!(rideInfo&&rideInfo.id===d.id&&Math.abs(((d.t-rideInfo.t)%1+1.5)%1-.5)<.07);});
      Object.keys(tubeMats).forEach(id=>{const m=tubeMats[id];m.opacity=id===ctx.selected?.75+.25*Math.sin(t*5):m._o||.7;});
      if(beacons.lamp)beacons.lamp.visible=Math.floor(t*1.5)%2===0;
      for(let i=0;i<SK;i++){const s=skiers[i];const st=statuses['p:'+s.id];if((st!=='open'&&st!=='cond')||!runCurves[s.id]||!gLife.visible){dum.scale.set(0,0,0);dum.position.set(0,-50,0);}else{
        s.t+=s.v*dt*(st==='cond'?.6:1)*(1+ctx.wind/200);if(s.t>1){s.t=0;s.id=ids[Math.floor(Math.random()*ids.length)];}
        const p=runCurves[s.id].getPoint(s.t);dum.position.set(p.x+s.off,p.y+.7,p.z);dum.scale.set(1,1,1);}
        dum.updateMatrix();skm.setMatrixAt(i,dum.matrix);}
      skm.instanceMatrix.needsUpdate=true;
      rcars.forEach((c,i)=>{c.t=((c.t+c.dir*c.v*dt/c.len)%1+1)%1;const p=c.c.getPoint(c.t),q=c.c.getPoint(Math.min(1,c.t+.01));dum.position.set(p.x,p.y+.5,p.z);dum.lookAt(q.x,p.y+.5,q.z);dum.scale.set(1,1,1);dum.updateMatrix();rcm.setMatrixAt(i,dum.matrix);});
      rcm.instanceMatrix.needsUpdate=true;
      snow.visible=winter&&ctx.flake>0;
      if(snow.visible){const a=sg.attributes.position.array,cnt=Math.floor(SN*Math.min(1,.18+ctx.flake));sg.setDrawRange(0,cnt);
        for(let i=0;i<cnt;i++){a[i*3+1]-=sv[i]*dt*(1+ctx.flake);a[i*3]+=ctx.wind*.06*dt*(1+sv[i]*.1);if(a[i*3+1]<-5)a[i*3+1]=105;if(a[i*3]>140)a[i*3]-=280;}
        sg.attributes.position.needsUpdate=true;snow.material.opacity=.55+.3*ctx.flake;}
      Object.keys(labels).forEach(id=>{const L=labels[id];const s=(ctx.cam&&!rideInfo?L.sprite.position.distanceTo(ctx.cam)*ctx.pxk*clamp(L.base*7.2,118,172):L.base)*(id===ctx.selected?1.12:1);L.sprite.scale.set(s,s*96/380,1);L.sprite.visible=id===ctx.selected||nameMode||id.charAt(0)!=='p'||(ctx.r<75);});}
  };
  /* sombras projetadas pelo relevo, edifícios e torres: calculadas só quando o sol muda */
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=sc.bottom=-150;sc.right=sc.top=150;sc.near=1;sc.far=420;sun.shadow.bias=-.0012;sun.shadow.normalBias=.5;
  const mv=new Set(chairs.map(c=>c.g).concat(drags.map(d=>d.g)));const cast=o=>{if(mv.has(o))return;if(o.isMesh&&o.material.type==='MeshStandardMaterial'&&!o.material.transparent)o.castShadow=true;o.children.forEach(cast);};[gLifts,gPois,rocks].forEach(cast);
  return api;
}

/* ======================= MUNDO ======================= */
window.createWorld=function(container,o){
  const W0=container.clientWidth||360,H0=container.clientHeight||520;
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(W0,H0);
  renderer.domElement.style.cssText='display:block;touch-action:none;width:100%;height:100%';container.appendChild(renderer.domElement);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;const shK=new T.Vector3(9,9,9);
  const camera=new T.PerspectiveCamera(42,W0/H0,.6,2200);
  const S={serra:buildSerra(),resort:buildResort()};
  /* céu ancorado ao horizonte, com o clarão do sol na direção certa */
  const skU={a:{value:new T.Color()},b:{value:new T.Color()},c:{value:new T.Color()},f:{value:new T.Color()},s:{value:new T.Vector3(0,1,0)},g:{value:new T.Vector4(1,.6,.3,0)}};
  const domes=['serra','resort'].map(k=>{const m=new T.Mesh(new T.SphereGeometry(1500,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,uniforms:skU,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b,c,f,s;uniform vec4 g;varying vec3 v;float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 d=normalize(v);float e=d.y;vec3 q=mix(f,c,smoothstep(0.,.07,e));q=mix(q,b,smoothstep(.04,.26,e));q=mix(q,a,smoothstep(.2,.8,e));float k=max(dot(d,s),0.);q=mix(q,g.rgb,g.a*(pow(k,7.)*.45+pow(k,60.)*.35)*smoothstep(-.12,.08,e+.06));q+=(n(gl_FragCoord.xy)-.5)/160.;gl_FragColor=vec4(q,1.);}'}));m.renderOrder=-20;m.frustumCulled=false;S[k].scene.add(m);return m;});
  function setSky(sk,fog,sun,col,al){skU.a.value.set(sk[0]);skU.b.value.set(sk[1]);skU.c.value.set(sk[2]);skU.f.value.copy(fog);skU.s.value.copy(sun).normalize();skU.g.value.set(col[0],col[1],col[2],al);}
  let active=true,view='serra',season='inverno',tod='manha',selected=null,wx={wind:16,flake:.2},statuses={},disposed=false,busy=false;
  const cams={};['serra','resort'].forEach(k=>{const h=S[k].home;cams[k]={cur:{th:h.th,ph:h.ph,r:h.r,tx:h.tx,ty:30,tz:h.tz},goal:{th:h.th,ph:h.ph,r:h.r,tx:h.tx,ty:30,tz:h.tz}};});
  const cam=()=>cams[view];
  const _v=new T.Vector3(),_r=new T.Vector3();
  const lpri=id=>id===selected?9:id==='g:estancia'?8:id.indexOf('g:')===0?6:id.charAt(0)==='l'?5:(id.charAt(0)==='s'||id.charAt(0)==='o')?4:id.charAt(0)==='p'?3:id.indexOf('x:')===0?2:1;
  function declutter(sc){const Wd=container.clientWidth||W0,Hd=container.clientHeight||H0;camera.updateMatrixWorld();const items=[];
    Object.keys(sc.labels||{}).forEach(id=>{const L=sc.labels[id];if(!L.sprite.visible)return;L.sprite.getWorldPosition(_v);const p=_v.clone().project(camera);if(p.z>1||p.z<-1||Math.abs(p.x)>1.15||Math.abs(p.y)>1.15)return;
      _r.setFromMatrixColumn(camera.matrixWorld,0).multiplyScalar(L.sprite.scale.x);const q=_v.clone().add(_r).project(camera);const w=Math.abs(q.x-p.x)*Wd/2*.72,h=w*96/380*.9;
      items.push({id,L,x:(p.x*.5+.5)*Wd,y:(1-(p.y*.5+.5))*Hd,w,h,pr:lpri(id)});});
    items.sort((a,b)=>b.pr-a.pr);const placed=[];
    items.forEach(it=>{if(it.id===selected){placed.push(it);return;}const hit=placed.some(o=>Math.abs(o.x-it.x)<(o.w+it.w)*.5&&Math.abs(o.y-it.y)<(o.h+it.h)*.5);if(hit)it.L.sprite.visible=false;else placed.push(it);});}
  const el=renderer.domElement,ptrs=new Map();let down=null,ride=null;
  function setBg(){const P=TOD[season][tod];container.style.background=P.sky[1];setSky(P.sky,S.serra.fog.color,new T.Vector3(...P.sp),[1,.8,.55],P.night>.5?0:.5);}
  let twin=null;const SKY=[[-18,'#04060c','#0a1326','#13213f'],[-7,'#0c1430','#37335f','#8b5875'],[-1,'#22336a','#c2627a','#f5a268'],[7,'#3b66a6','#a3bbdd','#f3d7b4'],[24,'#2f64a8','#86b3e4','#dbe9f7'],[90,'#2a5c9f','#7fafe2','#dbe9f7']];
  const cA=new T.Color(),cB=new T.Color(),cG=new T.Color();
  function skyAt(el,cc,inC){let i=1;while(i<SKY.length-1&&el>SKY[i][0])i++;const p=SKY[i-1],q=SKY[i],k=clamp((el-p[0])/(q[0]-p[0]),0,1),li=smooth(-12,9,el),g=clamp(cc/100*.72+inC,0,1);
    return [1,2,3].map(j=>{cA.set(p[j]).lerp(cB.set(q[j]),k);cG.set(['#5f6b78','#8a95a1','#b4bdc6'][j-1]).multiplyScalar(.1+.9*li);return cA.clone().lerp(cG,g);});}
  const dirOf=(az,el)=>{const a=az*Math.PI/180,e=el*Math.PI/180;return new T.Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e));};
  function applyTwin(){const o=twin,sk=skyAt(o.el,o.cc,o.inC),li=smooth(-9,10,o.el),hz=sk[2];const k0=.93;const sd=dirOf(o.az,o.el),md=dirOf(o.maz,o.mel);
    container.style.background='linear-gradient(180deg,'+sk.map((c,i)=>'#'+c.getHexString()+' '+[0,27,47][i]+'%').join(',')+')';
    const day=o.el>-3,low=1-smooth(2,22,o.el),ml=o.mel>0?o.mk*(1-o.cc/130):0;const sea=new T.Color(0xffffff).lerp(cB.set('#f3b48c'),day?low*.7:0).multiplyScalar(.16+.84*li+.1*ml);
    ['serra','resort'].forEach(k=>{const s=S[k];s.fog.color.copy(hz).multiplyScalar(k0);const kf=k==='serra'?1:.7,vf=smooth(1,45,o.vis==null?40:o.vis);if(k==='serra'){s.fog.near=(45+70*vf)*(1-.7*o.inC);s.fog.far=(265+255*vf)*(1-.42*o.inC);}else{s.fog.near=(150+190*vf)*(1-.6*o.inC);s.fog.far=(520+420*vf)*(1-.35*o.inC);}
      s.hemi.color.copy(sk[1]).lerp(cB.set(0xffffff),.45);s.hemi.groundColor.set(0x5b6270);s.hemi.intensity=.46+.28*li+.16*ml;
      s.sun.color.set(day?0xfff4e0:0x9fb8ff).lerp(cB.set(0xff9a55),day?low*.8:0);s.sun.intensity=day?(1.15*smooth(-3,10,o.el)+.1)*(1-.72*o.cc/100)*(1-.6*o.inC):.12+.34*ml;s.sun.position.copy(day?sd:md).multiplyScalar(160);if(s.sun.position.y<12)s.sun.position.y=12;
      s.hemi.intensity*=s.lk||1;s.sun.intensity*=s.lk||1;s.night=1-li;if(s.onTod)s.onTod({night:o.el<-3?1:o.el<4?.3:0},season);});
    setSky(sk,S.serra.fog.color,o.el>-7?sd:md,o.el>-7?[1,.62+.25*smooth(2,20,o.el),.34+.45*smooth(2,20,o.el)]:[.6,.7,1],(o.el>-7?smooth(-7,0,o.el)*(1-.45*smooth(6,30,o.el)):.25*(o.mk||0))*(1-.9*o.cc/100)*(1-o.inC));
    S.resort.setTwin(o);S.serra.setTwin({...o,light:li,stars:smooth(-6,-13,o.el)*(1-smooth(15,80,o.cc))*(1-.55*ml),seaCol:sea,hz:hz.clone().multiplyScalar(k0)},sd,md);}
  function applyAll(){if(twin){applyTwin();return;}S.serra.fog.near=window.SERRA_DEM?300:430;S.serra.fog.far=window.SERRA_DEM?820:1150;S.resort.fog.near=240;S.resort.fog.far=640;['serra','resort'].forEach(k=>applyTod(S[k],season,tod));setBg();}
  function groundY(){const s=S[view];return view==='serra'?s.yK(cam().cur.tx/s.U,cam().cur.tz/s.U)+2:yR(cam().cur.tx,cam().cur.tz)+4;}
  el.addEventListener('contextmenu',e=>e.preventDefault());
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button});
    if(ptrs.size===1)down={x:e.clientX,y:e.clientY,t:performance.now(),moved:0};if(ptrs.size===2&&down)down.moved=99;});
  el.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;const g=cam().goal;
    if(ride){if(ptrs.size===1){ride.yaw=clamp(ride.yaw-dx*.006,-1.9,1.9);ride.pitch=clamp(ride.pitch-dy*.004,-.9,.9);}p.x=e.clientX;p.y=e.clientY;return;}
    if(ptrs.size===1){down&&(down.moved+=Math.abs(dx)+Math.abs(dy));if(p.b===2||e.shiftKey)pan(dx,dy);else if(mode2D)pan(dx,dy);else{g.th-=dx*.0065;g.ph=clamp(g.ph-dy*.0055,.16,1.48);}p.x=e.clientX;p.y=e.clientY;}
    else if(ptrs.size===2){const oth=[...ptrs.entries()].find(([id])=>id!==e.pointerId)[1];const d0=Math.hypot(p.x-oth.x,p.y-oth.y);p.x=e.clientX;p.y=e.clientY;const d1=Math.hypot(p.x-oth.x,p.y-oth.y);
      if(d0>0)g.r=clamp(g.r*d0/d1,S[view].rmin,S[view].rmax);pan(dx/2,dy/2);}});
  const up=e=>{const had=ptrs.has(e.pointerId);ptrs.delete(e.pointerId);if(had&&down&&ptrs.size===0&&down.moved<7&&performance.now()-down.t<500&&!ride&&!busy)pick(e.clientX,e.clientY);if(ptrs.size===0)down=null;};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('wheel',e=>{e.preventDefault();if(ride)return;cam().goal.r=clamp(cam().goal.r*(1+e.deltaY*.001),S[view].rmin,S[view].rmax);},{passive:false});
  function pan(dx,dy){const c=cam(),g=c.goal,k=c.cur.r*.0017,sn=Math.sin(c.cur.th),cs=Math.cos(c.cur.th),b=S[view].bounds;
    g.tx=clamp(g.tx+(-cs*dx-sn*dy)*k,b[0],b[1]);g.tz=clamp(g.tz+(sn*dx-cs*dy)*k,b[2],b[3]);}
  const ray=new T.Raycaster(),mv=new T.Vector2();
  const vis=ob=>{while(ob){if(!ob.visible)return false;ob=ob.parent;}return true;};
  function pick(cx,cy){const r=el.getBoundingClientRect();mv.set(((cx-r.left)/r.width)*2-1,-((cy-r.top)/r.height)*2+1);ray.setFromCamera(mv,camera);
    const hits=ray.intersectObjects(S[view].picks.filter(vis),false);
    if(hits.length){const lab=hits.find(h=>h.object.isSprite);o.onPick&&o.onPick((lab||hits[0]).object.userData.id);}else o.onPick&&o.onPick(null);}
  const tween=(ms,fn)=>new Promise(res=>{const t0=performance.now();(function st(){const k=clamp((performance.now()-t0)/ms,0,1);fn(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2);if(k<1&&!disposed)requestAnimationFrame(st);else res();})();});
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  /* ---- loop ---- */
  let cine=false,cineK=0,orb=.05,ins=0,insG=0,insX=0,insXG=0,ft=0,fn=0,lvl=0,prev=0;const born=performance.now();
  function viewOff(){const w=container.clientWidth,h=container.clientHeight;if((ins>1||insX>1)&&!ride)camera.setViewOffset(w,h,-insX/2,ins/2,w,h);else camera.clearViewOffset();}
  let raf,last=performance.now(),rideTick=0,camTick=0,mode2D=false;const KXe=proj(E.LON0+1,E.LAT0)[0],KZe=proj(E.LON0,E.LAT0+1)[1];
  function frame(now){
    if(disposed)return;raf=requestAnimationFrame(frame);
    const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;const t=now/1000;
    if(!active)return;const sc=S[view];const c=cam();cineK+=((cine?1:0)-cineK)*Math.min(1,dt*2);const k=1-Math.exp(-dt*mix(9,1.15,cineK));if(cine)c.goal.th+=dt*orb;
    if(!window.E360_HQ&&now-born>4000&&!document.hidden){ft+=(now-prev);if(++fn>=70){const a=ft/fn;ft=0;fn=0;if(a>36&&lvl<3){lvl++;if(lvl===1)S.serra.shadows(false);else renderer.setPixelRatio(Math.max(.9,renderer.getPixelRatio()*.75));}}}prev=now;
    if(Math.abs(insG-ins)>.3||Math.abs(insXG-insX)>.3){ins+=(insG-ins)*Math.min(1,dt*8);insX+=(insXG-insX)*Math.min(1,dt*8);viewOff();}S.serra.wU.uPx.value.set(container.clientWidth*.5,container.clientHeight*.5);
    if(ride){stepRide(dt,t);}
    else{for(const key of['th','ph','r','tx','tz'])c.cur[key]+=(c.goal[key]-c.cur[key])*k;c.cur.ty+=(groundY()-c.cur.ty)*k;
      const sph=Math.sin(c.cur.ph);camera.position.set(c.cur.tx+c.cur.r*sph*Math.sin(c.cur.th),c.cur.ty+c.cur.r*Math.cos(c.cur.ph),c.cur.tz+c.cur.r*sph*Math.cos(c.cur.th));camera.lookAt(c.cur.tx,c.cur.ty-(twin&&!mode2D?c.cur.r*.13:0),c.cur.tz);}
    const drv=ride&&ride.kind==='drive';sc.update(dt,t,{drive:drv&&camera.position,cam:camera.position,pxk:2*Math.tan(camera.fov*Math.PI/360)/(container.clientHeight||H0),selected,wind:wx.wind,flake:wx.flake,r:drv?30:c.cur.r,tx:drv?ride.cp.x:c.cur.tx,ty:drv?ride.cp.y:c.cur.ty,tz:drv?ride.cp.z:c.cur.tz});
    if(!ride||drv)declutter(sc);
    if(view==='resort'&&shK.distanceToSquared(S.resort.sun.position)>4){shK.copy(S.resort.sun.position);renderer.shadowMap.needsUpdate=true;}domes[view==='serra'?0:1].position.copy(camera.position);renderer.render(sc.scene,camera);
    camTick+=dt;if(camTick>.25&&o.onCam){camTick=0;if(view==='serra'){const X=c.cur.tx/sc.U,Z=c.cur.tz/sc.U;o.onCam({view,th:c.cur.th,ph:c.cur.ph,r:c.cur.r,alt:Math.round(sc.altK(X,Z)),lon:E.LON0+X/KXe,lat:E.LAT0+Z/KZe});}
      else o.onCam({view,th:c.cur.th,ph:c.cur.ph,r:c.cur.r,alt:Math.round(altR(c.cur.tx,c.cur.tz))});}}
  function stepDrive(dt){const R=ride,Sr=S.serra;if(!R.paused){R.t+=R.speed*R.mult*dt;}if(R.t>=1){R.t=1;if(!R.done){R.done=true;o.onRideEnd&&o.onRideEnd({kind:'drive',id:R.id});}}
    const p=R.at(R.t),a=R.at(R.t+6/R.len),b=R.at(R.t-4/R.len);const d=a.clone().sub(b);d.y=0;if(d.lengthSq()<1e-6)d.set(0,0,1);d.normalize();const k1=R.fresh?1:1-Math.exp(-dt*1.5*R.mult);R.dir=(R.dir||d.clone()).lerp(d,k1).normalize();
    const cy=Math.cos(R.yaw),sy=Math.sin(R.yaw),fx=R.dir.x*cy+R.dir.z*sy,fz=-R.dir.x*sy+R.dir.z*cy;const back=10,up=3-R.pitch*4;const e=new T.Vector3(p.x-fx*back,p.y+up,p.z-fz*back);e.y=Math.max(e.y,Sr.yK(e.x/Sr.U,e.z/Sr.U)+1.3,Sr.yK((e.x+p.x)/2/Sr.U,(e.z+p.z)/2/Sr.U)+1.2,Sr.yK((e.x*.3+p.x*.7)/Sr.U,(e.z*.3+p.z*.7)/Sr.U)+.7);
    const l=new T.Vector3(p.x+fx*5,p.y+1.5,p.z+fz*5);const k2=R.fresh?1:1-Math.exp(-dt*3.2);R.cp=R.fresh?e:R.cp.lerp(e,k2);R.la=R.fresh?l:R.la.lerp(l,1-Math.exp(-dt*4));R.fresh=false;camera.position.copy(R.cp);camera.lookAt(R.la);
    const q=R.at(R.t+.12/R.len),q0=R.at(R.t-.12/R.len);R.car.position.copy(p);R.car.lookAt(p.x+(q.x-q0.x),p.y+(q.y-q0.y),p.z+(q.z-q0.z));
    if(twin){const al=250+(R.cp.y)/.0112,un=twin.sea>.35?smooth(twin.seaAlt+70,twin.seaAlt-90,al)*twin.sea:0,f=S.serra.fog;if(R.f0==null){R.f0=f.near;R.f1=f.far;}f.near=mix(R.f0,3,un);f.far=mix(R.f1,46,un);}
    rideTick+=dt;if(rideTick>.1){rideTick=0;o.onRide&&o.onRide({kind:'drive',id:R.id,t:R.t,paused:R.paused,mult:R.mult});}}
  function stepRide(dt,t){const R=ride;if(R.kind==='drive'){stepDrive(dt);return;}const L=R.kind==='lift'?S.resort.liftMeta[R.id]:null;
    const sp=R.speed*R.mult;
    if(R.kind==='run'){const slope=Math.abs(R.curve.getTangent(R.t).y);R.v+=(sp*(1+slope*6)-R.v)*Math.min(1,dt*1.5);}else R.v=sp;
    if(!R.paused){R.t+=R.v*dt/R.len;R.el=(R.el||0)+dt;}
    if(R.t>=1){R.t=1;if(!R.done){R.done=true;o.onRideEnd&&o.onRideEnd({kind:R.kind,id:R.id});}}
    const p=R.curve.getPoint(R.t),tg=R.curve.getTangent(Math.min(.999,R.t)).normalize();let eye,tw=0;
    if(L){S.resort.setRide({id:R.id,t:R.t});const PV=S.resort.pov;
      let bump=0;L.towers.forEach(tt=>{const d=(R.t-tt)*L.len;bump+=Math.exp(-d*d/2)*(d<0?1:.6);});tw=L.towers.filter(tt=>tt<R.t).length;
      const sw=(Math.sin(t*1.2)*.03+Math.sin(t*.53)*.02)*(1+wx.wind/45);
      if(L.kind==='chair'){PV.chair.visible=true;PV.tbar.visible=false;PV.chair.position.copy(p).addScaledVector(L.nrm,L.off);PV.chair.position.y-=bump*.1;
        PV.chair.rotation.set(sw*.7+bump*.035,L.yaw,sw,'YXZ');PV.chair.updateMatrixWorld(true);eye=PV.chair.localToWorld(new T.Vector3(.33,-1.36,-.06));}
      else if(L.kind==='tbar'){PV.chair.visible=false;PV.tbar.visible=true;eye=new T.Vector3(p.x,0,p.z).addScaledVector(L.nrm,L.off);eye.y=yR(eye.x,eye.z)+1.7+Math.sin(t*5)*.03;
        PV.tbar.position.copy(eye);PV.tbar.rotation.set(0,L.yaw,0,'YXZ');const pole=PV.tbar.getObjectByName('pole');const hg=Math.max(.6,p.y-eye.y+.75);pole.scale.y=hg;pole.position.y=-.75+hg/2;}
      else{PV.chair.visible=false;PV.tbar.visible=false;eye=new T.Vector3(p.x,yR(p.x,p.z)+1.35,p.z);}
      camera.position.copy(eye);R.cp.copy(eye);
      const yaw=L.yaw+R.yaw,pit=Math.asin(clamp(tg.y,-1,1))*.45+(L.kind==='chair'?-.33:-.16)+R.pitch;
      camera.lookAt(eye.x+Math.sin(yaw)*Math.cos(pit)*20,eye.y+Math.sin(pit)*20,eye.z+Math.cos(yaw)*Math.cos(pit)*20);if(L.kind==='chair')camera.rotateZ(-sw*.6);
      camera.fov+=(72-camera.fov)*Math.min(1,dt*3);camera.updateProjectionMatrix();}
    else{const bob=Math.sin(t*9)*.12+Math.sin(t*4.3)*.08;
      const camPos=new T.Vector3(p.x,p.y+1.9+bob,p.z);
      const fwd=new T.Vector3(tg.x,tg.y*.7,tg.z).normalize();
      const yaw=Math.atan2(fwd.x,fwd.z)+R.yaw,pit=Math.asin(clamp(fwd.y,-1,1))+R.pitch-.18;
      const d=new T.Vector3(Math.sin(yaw)*Math.cos(pit),Math.sin(pit),Math.cos(yaw)*Math.cos(pit));
      R.cp.lerp(camPos,Math.min(1,dt*10));camera.position.copy(R.cp);eye=R.cp;camera.lookAt(R.cp.x+d.x*20,R.cp.y+d.y*20,R.cp.z+d.z*20);
      camera.fov+=(58+R.v*.8-camera.fov)*Math.min(1,dt*3);camera.updateProjectionMatrix();}
    rideTick+=dt;if(rideTick>.12){rideTick=0;const a=1780+(L?eye.y:p.y)/E.VS;o.onRide&&o.onRide({kind:R.kind,id:R.id,t:R.t,alt:Math.round(a),speed:R.kind==='run'?Math.round(Math.min(58,22+R.v*1.1+Math.abs(tg.y)*28)):Math.round(R.v*1.2+3),paused:R.paused,wind:wx.wind,tw,tws:L?L.towers.length:0,el:Math.round(R.el||0)});}}
  raf=requestAnimationFrame(frame);
  const ro=new ResizeObserver(()=>{const w=container.clientWidth,h=container.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();viewOff();});ro.observe(container);

  const api={
    get view(){return view;},get real(){return !!window.SERRA_DEM;},
    altKm(X,Z){return S.serra.altK(X,Z);},
    setActive(a){active=a;},
    setSeason(s){season=s;const w=s==='inverno';S.serra.setSeason(w);S.resort.setSeason(w);if(twin)S.serra.setTwin(null);tod=w?'manha':'dia';applyAll();},
    setTod(k){tod=k;applyAll();},
    setTwin(o){const was=!!twin;twin=o;if(o)applyTwin();else if(was){S.serra.setTwin(null);S.resort.setTwin(null);applyAll();}
      if(o&&!was&&view==='serra'&&!mode2D)Object.assign(cams.serra.goal,{th:.62,ph:1.34,r:128,tx:6,tz:-9});},
    look(p){Object.assign(cam().goal,p);},
    setInset(px,x){insG=px||0;insXG=x||0;},
    setWind(o){S.serra.setWind(o);},get hd(){return S.serra.hd;},
    cine(on,sp){cine=!!on;orb=sp==null?.05:sp;},
    intro(){const c=cams.serra;Object.assign(c.cur,{th:c.goal.th-.9,ph:.85,r:c.goal.r*2.1});cineK=1;},
    point(lon,lat){const X=(lon-E.LON0)*KXe,Z=(lat-E.LAT0)*KZe;return {tx:X*S.serra.U,tz:Z*S.serra.U};},
    /* fotografia da vista atual, com o céu, sem etiquetas */
    snap(w,h){const sc=S[view],hid=[];sc.scene.traverse(m=>{if(m.isSprite&&m.visible&&(m.renderOrder>=19||m.userData.id)){m.visible=false;hid.push(m);}});const pr=renderer.getPixelRatio(),W1=container.clientWidth,H1=container.clientHeight;renderer.setPixelRatio(1);renderer.setSize(w,h,false);camera.clearViewOffset();const as=camera.aspect,fv=camera.fov;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(sc.scene,camera);
      const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');let st;if(twin){const sk=skyAt(twin.el,twin.cc,twin.inC);st=sk.map((q,i)=>['#'+q.getHexString(),[0,.27,.47][i]]);}else{const P=TOD[season][tod];st=[[P.sky[0],0],[P.sky[1],.55],[P.sky[2],1]];}const g=x.createLinearGradient(0,0,0,h);st.forEach(q=>g.addColorStop(q[1],q[0]));x.fillStyle=g;x.fillRect(0,0,w,h);x.drawImage(renderer.domElement,0,0,w,h);
      hid.forEach(m=>m.visible=true);renderer.setPixelRatio(pr);renderer.setSize(W1,H1,false);camera.aspect=as;camera.fov=fv;camera.updateProjectionMatrix();viewOff();return c;},
    get tod(){return tod;},
    setLabels(map){['serra','resort'].forEach(k=>Object.keys(map).forEach(id=>{if(S[k].labels[id])drawLabel(S[k].labels[id],map[id],id===selected);}));api._labels=map;},
    setStatus(s){statuses=s;S.resort.setStatus(s);},
    setLayers(l){S.serra.setLayers(l);S.resort.setLayers(l);S.resort.setNames&&S.resort.setNames(l.names);},
    setWeather(w){wx=w;},
    select(id){const prev=selected;selected=id;[prev,id].forEach(x=>{if(!x||!api._labels||!api._labels[x])return;['serra','resort'].forEach(k=>{if(S[k].labels[x])drawLabel(S[k].labels[x],api._labels[x],x===selected);});});},
    flyTo(id){const e=S[view].ent[id];if(!e)return;const g=cam().goal,b=S[view].bounds;g.tx=clamp(e.pos.x,b[0],b[1]);g.tz=clamp(e.pos.z,b[2],b[3]);g.r=Math.min(g.r,e.dist);if(!mode2D)g.ph=clamp(g.ph,.5,1.15);},
    entInfo(id){return S.serra.ent[id]||S.resort.ent[id];},
    resetView(){Object.assign(cam().goal,S[view].home);if(mode2D){cam().goal.ph=.03;cam().goal.th=0;}},
    showRoute(id){return S.serra.showRoute(id);},
    async enterResort(){if(busy||view==='resort')return;busy=true;const c=cams.serra,a={...c.goal},t=S.serra.ent['g:estancia'].pos;
      await tween(1500,k=>{c.goal.tx=mix(a.tx,t.x,k);c.goal.tz=mix(a.tz,t.z,k);c.goal.r=mix(a.r,34,k);c.goal.ph=mix(a.ph,1.05,k);});
      o.onFade&&o.onFade(1);await wait(380);
      view='resort';const r=cams.resort;Object.assign(r.cur,{th:.9,ph:.72,r:520,tx:4,tz:-4});Object.assign(r.goal,r.cur);o.onView&&o.onView('resort');o.onFade&&o.onFade(0);
      await tween(1700,k=>{r.goal.r=mix(520,S.resort.home.r,k);r.goal.ph=mix(.72,S.resort.home.ph,k);r.goal.th=mix(.9,S.resort.home.th,k);});busy=false;},
    async leaveResort(){if(busy||view==='serra')return;busy=true;if(ride)api.stopRide();const r=cams.resort,a={...r.goal};
      await tween(1300,k=>{r.goal.r=mix(a.r,520,k);r.goal.ph=mix(a.ph,.72,k);});o.onFade&&o.onFade(1);await wait(380);
      view='serra';const c=cams.serra,t=S.serra.ent['g:estancia'].pos;Object.assign(c.cur,{th:.62,ph:1.05,r:34,tx:t.x,tz:t.z});Object.assign(c.goal,c.cur);o.onView&&o.onView('serra');o.onFade&&o.onFade(0);
      await tween(1700,k=>{c.goal.r=mix(34,S.serra.home.r,k);c.goal.ph=mix(1.05,S.serra.home.ph,k);c.goal.tx=mix(t.x,S.serra.home.tx,k);c.goal.tz=mix(t.z,S.serra.home.tz,k);});busy=false;},
    preset(name){if(view!=='resort')return;const g=cams.resort.goal;
      if(name==='base')Object.assign(g,{th:.1,ph:1.3,r:75,tx:30,tz:48});
      else if(name==='cume')Object.assign(g,{th:-.4,ph:1.15,r:70,tx:0,tz:-70});
      else Object.assign(g,S.resort.home);},
    startRide(kind,id){if(view!=='resort')return false;const curve=kind==='lift'?S.resort.liftCurves[id]:S.resort.runCurves[id];if(!curve)return false;
      const cc=kind==='lift'?curve:curve;const sv=statuses['l:'+id];ride={kind,id,curve:cc,len:cc.getLength(),t:0,yaw:0,pitch:0,mult:1,v:0,speed:kind==='lift'?(id==='L1'?6:4)*(sv==='cond'?.35:1):9,paused:false,done:false,el:0,cp:camera.position.clone()};camera.near=.05;camera.updateProjectionMatrix();S.resort.pov.chair.visible=false;S.resort.pov.tbar.visible=false;
      const p=cc.getPoint(0);ride.cp.set(p.x,p.y+3,p.z);return true;},
    startDrive(id,cols){if(view!=='serra')return false;const c=S.serra.driveCurve(id,cols);if(!c)return false;ride={kind:'drive',id,at:c.at,len:c.len,car:c.car,t:0,yaw:0,pitch:0,mult:1,speed:1/52,paused:false,done:false,fresh:true,cp:camera.position.clone()};camera.near=.1;camera.fov=50;camera.updateProjectionMatrix();return true;},
    stopRide(){if(ride&&ride.kind==='drive'){S.serra.driveClear();applyAll();}ride=null;camera.fov=42;camera.near=.6;S.resort.pov.chair.visible=false;S.resort.pov.tbar.visible=false;S.resort.setRide(null);camera.updateProjectionMatrix();Object.keys(cams).forEach(k=>{});},
    rideCtl(c){if(!ride)return;if(typeof c==='number'){if(ride.kind==='drive'){ride.t=c;ride.fresh=true;ride.done=false;}return;}if(c==='pause')ride.paused=!ride.paused;if(c==='fast')ride.mult=ride.mult===1?2.2:1;if(c==='restart'){ride.t=0;ride.done=false;}},
    get riding(){return !!ride;},
    set2D(on){mode2D=!!on;const g=cam().goal;if(mode2D){g.ph=.03;g.th=0;g.r=Math.max(g.r,view==='serra'?240:190);}else{g.ph=S[view].home.ph;}},
    get is2D(){return mode2D;},
    north(){cam().goal.th=0;},
    setPois(list){S.serra.setPois(list);if(api._labels)api.setLabels(api._labels);},
    setCats(m){S.serra.setCats(m);S.serra.setContours(!!m.contours);S.serra.setSlope(!!m.declive);S.serra.setHypso(!!m.hypso);},
    setUser(lon,lat){const ok=S.serra.setUser(lon,lat);if(ok&&view==='serra'){const e2=S.serra.ent['u:me'];const g=cam().goal;g.tx=e2.pos.x;g.tz=e2.pos.z;g.r=Math.min(g.r,90);}return ok;},
    showPlan(stops){return S.serra.showPlan(stops);},
    dispose(){disposed=true;cancelAnimationFrame(raf);ro.disconnect();renderer.dispose();if(el.parentNode)el.parentNode.removeChild(el);}
  };
  api.setSeason('inverno');
  return api;
};
})();
