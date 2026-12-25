/* The live over-and-under scene. One full-resolution pass; all noise comes from a small texture, so it stays sharp and light on phones. */
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec2 R;uniform float px,t,wl,sh,day,low,sx,sy,coast,dk,sub,al;uniform vec3 cT,cM,cH,cS,cD,cU;uniform sampler2D B,N,E;uniform vec4 br,mo;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
vec4 nz(vec2 u){return texture2D(N,u);}
vec3 dome(vec2 p,float hz){float y=clamp(p.y/hz,0.,1.);vec3 c=mix(cT,cM,smoothstep(0.,.62,y));c=mix(c,cH,smoothstep(.42,1.,y));
 vec2 d=p-vec2(sx,sy);float r=length(d);float v=smoothstep(-46.,24.,hz-sy+30.);c+=cU*(exp(-r/170.)*.3+exp(-r/52.)*.26)*(.22+.78*low)*v;
 if(mo.w>0.){float m=length(p-mo.xy);c+=vec3(.55,.66,.85)*(exp(-m/60.)*.17+exp(-m/16.)*.16)*mo.w;}return c;}
vec3 sky(vec2 p,float hz){vec3 c=dome(p,hz);float y=clamp(p.y/hz,0.,1.);
 float k=nz(vec2(p.x*.00105+t*.0009,p.y*.0052)).r*.62+nz(vec2(p.x*.0031-t*.0006,p.y*.0125+.37)).g*.38;k=smoothstep(.5,.78,k)*smoothstep(.02,.4,y)*(1.-smoothstep(.8,.98,y));
 vec2 d=p-vec2(sx,sy);vec3 cl=mix(mix(cM,vec3(1.),.42),mix(cH,cU,.55),low);cl=mix(cM*1.25,cl,day);c=mix(c,cl+cU*exp(-length(d)/150.)*.2*low,k*(.18+.34*day));
 float nt=1.-smoothstep(0.,.5,day);if(nt>.01){vec2 g=p/19.;vec2 id=floor(g);float q=h1(id+3.);if(q>.62){vec2 o=vec2(h1(id+11.7),h1(id+27.1))*.7+.15;float r=mix(.42,1.05,pow(h1(id+5.3),4.));float b=(1.-smoothstep(r-.35,r+.75,length((g-id-o)*19.)))*mix(.28,1.,h1(id+8.9));b*=.8+.2*sin(t*1.7+q*90.);c+=vec3(.86,.9,1.)*b*nt*smoothstep(1.,.45,y)*(1.-k)*.95;}}
 return c;}
vec3 above(vec2 p,float hz,float L){vec3 c;float W=R.x,aa=1./px,nt=1.-smoothstep(0.,.5,day);
 if(p.y<hz){c=sky(p,hz);
  float r=length(p-vec2(sx,sy));vec3 dc=mix(cU,vec3(1.),.35+.4*(1.-low));c=mix(c,max(c,dc*1.12)+vec3(.06,.07,.08),(1.-smoothstep(15.-aa,15.+aa,r))*dk*step(.02,day+low*.5));
  if(mo.w>0.){vec2 q=(p-mo.xy)/9.5;float e=length(q);if(e<1.15){float lit=smoothstep(-.09,.09,sign(mo.z)*q.x-(1.-2.*abs(mo.z))*sqrt(max(0.,1.-q.y*q.y)));float cr=.86+.14*nz(q*.11+.3).r-.13*smoothstep(.5,.66,nz(q*.06+.61).g);c=mix(c,vec3(.93,.95,1.)*cr,(1.-smoothstep(1.-aa*.12,1.+aa*.12,e))*max(lit,.05)*mo.w);}}
  float f=smoothstep(W*coast+110.,W*coast-150.,p.x),h=(nz(vec2(p.x*.0011,.13)).r-.25)*26.*f,h2=(nz(vec2(p.x*.0023,.71)).g-.3)*17.*smoothstep(W*coast+20.,W*coast-190.,p.x);
  c=mix(c,mix(cH,cT,.5)*.9,smoothstep(-aa,aa,p.y-hz+h)*step(.4,h));c=mix(c,mix(cH,cT,.78)*.72,smoothstep(-aa,aa,p.y-hz+h2)*step(.4,h2));
  if(nt>.01&&p.y>hz-9.){float id=floor(p.x/6.5),q=h1(vec2(id,4.));vec2 o=vec2((id+.2+.6*h1(vec2(id,9.)))*6.5,hz-1.2-h1(vec2(id,2.))*5.*f);c+=vec3(1.,.72,.38)*exp(-dot(p-o,p-o)/.9)*step(.45,q)*step(.25,f)*nt*(.35+.65*q);}
 }else{float d=(p.y-hz)/max(wl-hz,1.),z=1./(d+.07);vec2 q=vec2((p.x-W*.5)*z*.00125,z*.115+t*.011);float fd=smoothstep(0.,.3,d);
  float n=(nz(q).r+nz(q*2.17+vec2(t*.014,-t*.009)).g-1.)*fd,n2=(nz(q*vec2(3.3,4.6)-vec2(t*.021,t*.013)).r-.5)*fd;
  vec3 s=dome(vec2(p.x+n*120.,hz*(1.-d*.5-abs(n+n2*.5)*.5)),hz);c=mix(cS*(.26+.62*day),s*.94,mix(.92,.5,smoothstep(0.,1.,d)));c*=1.+n*.55+n2*.35;
  float w=9.+70.*d,g=exp(-pow((p.x-sx+n2*60.*d)/w,2.));c+=cU*g*(smoothstep(.02,.26,n+n2)*(.9*low+.22*day)+.16*low);
  if(mo.w>0.){float gm=exp(-pow((p.x-mo.x+n2*60.*d)/(7.+46.*d),2.));c+=vec3(.7,.8,1.)*gm*(smoothstep(.02,.22,n+n2)*.6+.07)*mo.w;}
  float by=br.y,k=p.y-by;vec2 u=vec2((p.x-br.x+(n+n2)*22.)/br.z,(k+n2*12.)/br.w+sub);if(u.y>sub-.03&&u.y<1.&&abs(u.x)<.5){vec2 v=vec2(u.x+.5,clamp(u.y,0.,1.));vec4 b=texture2D(B,v);vec3 e=texture2D(E,v).rgb;vec3 rb=b.rgb*mix(vec3(.12,.15,.22),mix(vec3(.62),cU*.6,low*.4),day)+vec3(1.,.66,.3)*(e.r*.8+e.g*.25)*nt;c=mix(c,rb+(1.-b.a)*c,.62*(1.-smoothstep(sub,sub+.8,u.y))*al*step(0.,k));}
  float ux=abs((p.x-br.x)/br.z);c*=1.-.5*exp(-max(k,0.)/6.)*(1.-smoothstep(.4,.49,ux))*step(-2.,k)*al;
 }
 float bob=sin(t*.8)*1.5+sin(t*.53)*1.,an=sin(t*.61)*.0052;vec2 e=p-vec2(br.x,br.y+bob);e=vec2(e.x*cos(an)+e.y*sin(an),e.y*cos(an)-e.x*sin(an));vec2 u=vec2(e.x/br.z+.5,-e.y/br.w+sub);
 if(al>.0&&u.x>0.&&u.x<1.&&u.y>sub-.02&&u.y<1.){vec4 b=texture2D(B,u);vec3 em=texture2D(E,u).rgb;float wv=(nz(vec2(p.x*.006+t*.02,t*.01)).r-.5)*5.;float ed=smoothstep(-aa,aa,-(e.y)-wv);
  float lm=dot(b.rgb,vec3(.3,.55,.15));vec3 dy=b.rgb*mix(vec3(1.),mix(vec3(1.),cU,.55)*1.04,low*.8);vec3 q=mix(vec3(lm)*b.a,b.rgb,.5);q=q/(1.+q*1.15);vec3 ng=q*(vec3(.27,.36,.54)+vec3(.16,.19,.24)*mo.w*u.y);
  vec3 lt=mix(ng,dy,smoothstep(0.,.92,day));float tw=smoothstep(.0,.55,1.-day);lt=mix(lt,(vec3(1.,.73,.42)*(.42+.95*lm))*b.a,em.r*tw*.93);lt+=vec3(1.,.6,.26)*em.g*tw*.3*b.a;
  c=mix(c,lt+(1.-b.a)*c,ed*al);c+=vec3(1.,.6,.26)*em.g*tw*.12*(1.-b.a)*al*ed;
  c+=mix(cS,vec3(1.),.5)*exp(-abs(e.y+wv)/1.1)*.22*b.a*(.25+.75*day)*al;}
 c*=1.-.32*smoothstep(9.,0.,L-p.y)*(.45+.55*day);return c;}
vec3 below(vec2 p,float L){float W=R.x,Hh=R.y,e=max(p.y-L,0.),dd=e/max(Hh-wl,1.),dn=.16+.9*day,nt=1.-smoothstep(0.,.5,day);vec3 lit=mix(cS,cU,.4);
 vec3 c=mix(cD,cS*dn*1.1,exp(-dd*3.3));
 float s=(p.x-mix(W*.5,sx,.8))/(e+260.);float r=nz(vec2(s*.42+t*.0035,.2+t*.0011)).r*.6+nz(vec2(s*1.15-t*.005,.63)).g*.4;c+=lit*smoothstep(.5,.78,r)*exp(-dd*2.9)*(day*.34+low*.13);
 vec2 q=vec2((p.x-W*.5)*.0021+.5,e*.0062);float k=min(nz(q+vec2(t*.009,t*.005)).b,nz(q*1.37+vec2(-t*.0075,.41-t*.004)).b);k=pow(k,1.35);c+=mix(cS,cU,.45)*k*exp(-e/44.)*1.15*dn;
 if(nt>.01&&al>.01){float g=0.;for(int i=0;i<4;i++){float x=br.x+br.z*(-.36+float(i)*.215),w=(p.x-x)/(15.+e*.62);g+=exp(-w*w)*exp(-e/62.)*(i==0?1.:.72);}c+=vec3(.10,.60,.70)*g*nt*al*(.42+.95*k)*.85;}
 vec2 g=(p+vec2(sin(p.y*.02+t*.2)*5.,-t*3.))/34.,id=floor(g);float h=h1(id+1.7);if(h>.72){vec2 o=vec2(h1(id+4.),h1(id+7.))*.7+.15;c+=lit*(1.-smoothstep(.3,1.35,length((g-id-o)*34.)))*.16*exp(-dd*2.)*(.35+.65*day);}
 c+=mix(cS,vec3(1.),.6)*(exp(-e/1.3)*.62+exp(-e/7.)*.16)*(.2+.8*day);
 return mix(c,cD,smoothstep(.66,1.,p.y/Hh));}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y*px-gl_FragCoord.y)/px;float aa=.8/px,L=wl+4.2*sin(p.x*.0115+t*.62)+2.4*sin(p.x*.026-t*.94)+1.*sin(p.x*.058+t*1.7);vec3 a=vec3(0.),b=vec3(0.);float k=smoothstep(-aa,aa,p.y-L);
 if(k<1.)a=above(p,wl-sh,L);if(k>0.)b=below(p,L);vec3 c=mix(a,b,k);c+=(h1(gl_FragCoord.xy*.71)-.5)/190.;gl_FragColor=vec4(c,1.);}`;
/* tileable noise: two fractal fields and one caustic web */
function ruido(){const n=256,d=new Uint8Array(n*n*4),mk=s=>{const g=[],o=new Float32Array(n*n);let r=s;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let k=0,f=5,a=.52;k<5;k++,f*=2,a*=.5){const l=new Float32Array(f*f).map(rnd);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*f,v=y/n*f,i=u|0,j=v|0,p=u-i,q=v-j,P=p*p*(3-2*p),Q=q*q*(3-2*q),i1=(i+1)%f,j1=(j+1)%f;o[y*n+x]+=a*((l[j*f+i]*(1-P)+l[j*f+i1]*P)*(1-Q)+(l[j1*f+i]*(1-P)+l[j1*f+i1]*P)*Q)}}return o},A=mk(7919),B=mk(104729),T=6.28318;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=(y*n+x)*4;d[k]=Math.min(255,A[k/4]*258);d[k+1]=Math.min(255,B[k/4]*258);const px=x/n*T-250,py=y/n*T-250;let ix=px,iy=py,c=1;for(let i=0;i<5;i++){const t=3.2*(1-3.5/(i+1));const a=px+Math.cos(t-ix)+Math.sin(t+iy),b=py+Math.sin(t-iy)+Math.cos(t+ix);ix=a;iy=b;c+=1/Math.hypot(px/(Math.sin(ix+t)/.005),py/(Math.cos(iy+t)/.005))}c=1.17-Math.pow(c/5,1.4);d[k+2]=255*Math.min(1,Math.pow(Math.abs(c),7));d[k+3]=255}return d}
export class Mar{
 constructor(cv){this.cv=cv;this.t0=performance.now();this.on=false;this.tex={};this.u={al:1};this.q=1;const o={antialias:false,alpha:false,powerPreference:'high-performance'},g=this.g=cv.getContext('webgl2',o)||cv.getContext('webgl',o);if(!g)return this.plano();this.g2=typeof WebGL2RenderingContext!=='undefined'&&g instanceof WebGL2RenderingContext;this.nd=ruido();this.init();if(!this.ok)return this.plano();
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.ok=false;clearTimeout(this.esp);this.esp=setTimeout(()=>this.plano(),1200)});cv.addEventListener('webglcontextrestored',()=>{if(this.c2)return;clearTimeout(this.esp);this.tex={};this.init();if(this.id){const i=this.id;this.id=null;this.boat(i,this.ar)}});new ResizeObserver(()=>{this.size();this.draw()}).observe(cv)}
 /* no usable WebGL (old or managed computers): the same scene, painted flat on a 2D canvas */
 plano(){let c=this.cv.getContext('2d');if(!c){const n=this.cv.cloneNode();this.cv.replaceWith(n);this.cv=n;c=n.getContext('2d')}this.c2=c;this.ok=true;new ResizeObserver(()=>{this.size();this.draw()}).observe(this.cv);this.size();const i=this.id;if(i){this.tex={};this.b=this.id=null;this.boat(i,this.arq)}if(this.on){this.on=false;this.play(true)}}
 init(){const g=this.g,mk=(k,s)=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},p=g.createProgram();try{g.attachShader(p,mk(g.VERTEX_SHADER,VS));g.attachShader(p,mk(g.FRAGMENT_SHADER,FS))}catch(e){console.warn(String(e));return}g.bindAttribLocation(p,0,'a');g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  this.l={};for(let i=0,n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<n;i++){const q=g.getActiveUniform(p,i).name;this.l[q]=g.getUniformLocation(p,q)}['B','N','E'].forEach((n,i)=>g.uniform1i(this.l[n],i));
  const T=(w,h,d)=>{const x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,d);return x};g.activeTexture(g.TEXTURE1);this.nt=T(256,256,this.nd);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.activeTexture(g.TEXTURE0);this.vazio=T(1,1,new Uint8Array(4));this.ok=true;this.size()}
 size(){const c=this.cv,w=c.clientWidth,h=c.clientHeight;if(!w||!this.ok)return;const r=this.c2?Math.min(devicePixelRatio||1,1.5):Math.max(1,Math.min(devicePixelRatio||1,3,Math.sqrt(2.7e6/(w*h)))*this.q),W=Math.round(w*r),H=Math.round(h*r);if(c.width!==W||c.height!==H){c.width=W;c.height=H;this.c2||this.g.viewport(0,0,W,H)}this.px=W/w;this.W=w;this.H=h}
 /* the cost of a frame is measured, not guessed from the frame rate: phones often hold embedded pages at 30 */
 mede(){if(this.c2||this.medido||!this.ok||!this.W||!this.u.L)return;this.medido=true;const g=this.g,b=new Uint8Array(4),um=()=>{this.draw();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b)};um();const t=performance.now();um();um();const ms=(performance.now()-t)/2;this.ms=ms;if(ms>26){if(ms>130)return this.plano();this.q=clampq(20/ms);this.size();this.draw()}}
 pega(src,mip){if(this.c2)return pega2(src,mip);return new Promise((ok,no)=>{const i=new Image;i.onload=()=>{const g=this.g,x=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,x);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);const m=mip&&this.g2;if(m)g.generateMipmap(g.TEXTURE_2D);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,m?g.LINEAR_MIPMAP_LINEAR:g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);ok(x)};i.onerror=no;i.src=src})}
 async boat(id,ar,dir=0){if(!this.ok||this.id===id)return;this.id=id;this.arq=ar;const T=this.tex[id]||(this.tex[id]=Promise.all([this.pega(`/v/marola/img/c-${id}.webp`,1),this.pega(`/v/marola/img/l-${id}.webp`)]));let x;try{x=await T}catch{return}if(this.id!==id)return;const troca=()=>{this.b=x;this.ar=ar;this.aoTrocar?.()};
  if(!this.b||!dir||this.still){troca();this.fx={k:0,t0:performance.now(),ent:1,d:0};if(!this.on)this.draw();return}this.fx={k:0,t0:performance.now(),d:dir,troca}}
 set(o){Object.assign(this.u,o);if(!this.on)this.draw()}
 play(v){if(v===this.on)return;this.on=v;if(v){const f=()=>{if(!this.on)return;this.draw();requestAnimationFrame(f)},f2=()=>{if(!this.on)return;const n=performance.now();if(this.fx||n-(this.ult||0)>45){this.ult=n;this.draw()}requestAnimationFrame(f2)};requestAnimationFrame(this.c2?f2:f)}}
 draw(){const{g,l,u}=this;if(!this.ok||!this.W||!u.L)return;const W=this.W,H=this.H,t=this.still?4:(performance.now()-this.t0)/1000,f=(n,...v)=>l[n]&&g['uniform'+v.length+'f'](l[n],...v),wl=u.wl,sh=Math.min(70,H*.09);
  let bx=u.bx,al=this.b?1:0;const F=this.fx;if(F&&this.b){const k=(performance.now()-F.t0)/1000;if(F.ent){al=this.still?1:Math.min(1,k/.5);if(k>.5)this.fx=null}else{const T=.5;if(k<T){const e=k/T;bx-=F.d*e*e*W*1.25}else{if(F.troca){F.troca();F.troca=null}const e=Math.min(1,(k-T)/.8);bx=u.bx+F.d*Math.pow(1-e,3)*W*1.25;if(e>=1)this.fx=null}}}
  if(this.c2)return pinta2(this,t,bx,al,wl,sh);
  const[bt,et]=this.b||[this.vazio,this.vazio];g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,bt);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,et);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.nt);
  f('R',W,H);f('px',this.px);f('t',t%4000);f('wl',wl);f('sh',sh);f('day',u.day);f('low',u.low);f('sx',u.sx*W);f('sy',(wl-sh)*(1-u.sh));f('coast',u.coast);f('dk',u.dk);f('sub',u.sub||0);f('al',al);const m=u.mo||[0,0,0,0];f('mo',m[0]*W,(wl-sh)*(1-m[1]),m[2],m[3]);for(const[k,n]of[['cT','top'],['cM','mid'],['cH','hor'],['cS','sea'],['cD','deep'],['cU','sun']])f(k,...u.L[n]);f('br',bx,wl-sh*.36,u.bw,u.bw/(this.ar||3));g.drawArrays(g.TRIANGLES,0,3)}
}
const clampq=v=>Math.max(.62,Math.min(1,v));
/* ---------- flat version ---------- */
const rgb=(v,a=1)=>`rgb(${v.map(x=>Math.round(Math.max(0,Math.min(1,x))*255)).join(' ')}/${a})`;
function pega2(src,barco){return new Promise((ok,no)=>{const i=new Image;i.onload=()=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=i.naturalWidth;c.height=i.naturalHeight;x.drawImage(i,0,0);if(!barco){const d=x.getImageData(0,0,c.width,c.height),a=d.data;for(let k=0;k<a.length;k+=4){const m=a[k],h=a[k+1]*.28;a[k]=255;a[k+1]=190;a[k+2]=112;a[k+3]=Math.max(m*.92,h)}x.putImageData(d,0,0)}ok(c)};i.onerror=no;i.src=src})}
function noite2(m,b){const n=Math.round((1-m.u.day)*12)/12;if(b.n===n)return b.t;const[f,l]=b,c=b.t=b.t||document.createElement('canvas'),e=Math.min(1,1100/f.width);c.width=f.width*e;c.height=f.height*e;const x=c.getContext('2d');x.drawImage(f,0,0,c.width,c.height);x.globalCompositeOperation='source-atop';x.fillStyle=`rgb(13 26 48/${(.8*n).toFixed(2)})`;x.fillRect(0,0,c.width,c.height);x.globalAlpha=Math.min(1,n*1.6);x.drawImage(l,0,0,c.width,c.height);b.n=n;return c}
function pinta2(m,t,bx,al,wl,sh){const c=m.c2,W=m.W,H=m.H,u=m.u,L=u.L,hz=wl-sh;c.setTransform(m.px,0,0,m.px,0,0);c.globalAlpha=1;
 const G=(y0,y1,...s)=>{const g=c.createLinearGradient(0,y0,0,y1);s.forEach(([k,v])=>g.addColorStop(k,v));return g},onda=(x)=>wl+4.2*Math.sin(x*.0115+t*.62)+2.4*Math.sin(x*.026-t*.94)+Math.sin(x*.058+t*1.7);
 c.fillStyle=G(0,hz,[0,rgb(L.top)],[.62,rgb(L.mid)],[1,rgb(L.hor)]);c.fillRect(0,0,W,hz+1);
 const sx=u.sx*W,sy=hz*(1-u.sh);if(u.day>.05){const g=c.createRadialGradient(sx,sy,0,sx,sy,W*.5);g.addColorStop(0,rgb(L.sun,.5*u.day));g.addColorStop(1,rgb(L.sun,0));c.fillStyle=g;c.fillRect(0,0,W,hz);if(sy<hz+16){c.save();c.beginPath();c.rect(0,0,W,hz);c.clip();c.fillStyle=rgb(L.sun.map(v=>v*.4+.6),.95);c.beginPath();c.arc(sx,sy,15,0,7);c.fill();c.restore()}}
 const o=u.mo||[0,0,0,0];if(o[3]>.02){c.globalAlpha=Math.min(1,o[3]+.2);c.fillStyle='#e9edf4';c.beginPath();c.arc(o[0]*W,hz*(1-o[1]),9,0,7);c.fill();c.globalAlpha=1}
 c.fillStyle=rgb(L.hor.map((v,i)=>v*.45+L.sea[i]*.4));c.beginPath();c.moveTo(0,hz);for(let x=0;x<=W;x+=6)c.lineTo(x,hz-Math.max(0,(7+5*Math.sin(x*.011+1)+3*Math.sin(x*.027))*(1-x/(W*(u.coast||.4)*1.6))));c.lineTo(W,hz);c.fill();
 c.fillStyle=G(hz,wl+6,[0,rgb(L.hor.map((v,i)=>v*.62+L.sea[i]*.38))],[1,rgb(L.sea.map((v,i)=>v*.8+L.deep[i]*.2))]);c.fillRect(0,hz,W,sh+12);
 if(m.b&&al>0){const b=noite2(m,m.b),bw=u.bw,bh=bw/(m.ar||3),y=wl-sh*.36,s=u.sub||0,x=bx-bw/2;c.globalAlpha=al*.34;c.save();c.beginPath();c.rect(0,y,W,wl+9-y);c.clip();c.translate(0,2*y);c.scale(1,-1);c.drawImage(b,0,0,b.width,b.height*(1-s),x,y-bh*(1-s),bw,bh*(1-s));c.restore();c.globalAlpha=al;const yy=y+Math.sin(t*.8)*.8;c.drawImage(b,0,0,b.width,b.height*(1-s),x,yy-bh*(1-s),bw,bh*(1-s));c.globalAlpha=al*.35;c.fillStyle=rgb(L.deep);c.fillRect(x+bw*.05,y-.6,bw*.9,1.8);c.globalAlpha=1}
 c.beginPath();c.moveTo(0,onda(0));for(let x=0;x<=W+8;x+=8)c.lineTo(x,onda(x));c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.save();c.clip();c.fillStyle=G(wl-6,H,[0,rgb(L.sea.map(v=>v*1.12+.03))],[.42,rgb(L.sea.map((v,i)=>v*.62+L.deep[i]*.38))],[1,rgb(L.deep)]);c.fillRect(0,wl-12,W,H-wl+12);
 c.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=W*(i+.4)/7+Math.sin(t*.13+i*2.1)*18,w=16+10*Math.sin(i*1.7),d=(a-sx)*.32;c.fillStyle=G(wl,H*.94,[0,rgb(L.sun,(.10+.03*Math.sin(t*.5+i))*u.day)],[1,rgb(L.sun,0)]);c.beginPath();c.moveTo(a-w*.4,wl-8);c.lineTo(a+w*.4,wl-8);c.lineTo(a+d+w*1.5,H);c.lineTo(a+d-w*1.5,H);c.fill()}c.restore();
 c.lineWidth=2.2;c.strokeStyle=rgb(L.sea.map(v=>v*.45+.55),.2+.7*u.day);c.beginPath();for(let x=0;x<=W+8;x+=8)c[x?'lineTo':'moveTo'](x,onda(x));c.stroke()}
