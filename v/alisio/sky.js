/* The live sky: one fragment shader draws sky, clouds, sun, moon, stars and what lies below
   (sea, a cloud deck or an airport apron). Colours come from the real height of the sun. */
const KEYS=[ // sun altitude, top, middle, horizon, far ground, near ground, sun, light on the jet, night, sun strength
[-18,'#060c1e','#0e1a38','#24345c','#16233f','#060b16','#ffb070','#7086bd',1,0],
[-9,'#0c1a40','#2f3a70','#7d5b82','#2b3557','#0b1226','#ff9a66','#9297c4',.6,.12],
[-3,'#1c3a74','#6a6aa6','#f08f6a','#7f6684','#1a2038','#ff8a50','#cda9b2',.12,.6],
[1,'#2c5590','#bd8f94','#ffb574','#c08a5c','#3a2c2a','#ffb060','#ffcf9c',0,1],
[7,'#3a78b4','#c6bcb9','#ffd9ae','#c9a06a','#4a3a28','#ffc98a','#ffe6c2',0,1],
[16,'#2a78bf','#7fb3dc','#e6d3b4','#6d9db4','#123f5c','#fff0cc','#fff5e8',0,.9],
[40,'#0f5aa8','#4793d6','#9ccbea','#3f88b0','#08355a','#fffaf0','#ffffff',0,.8]];
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const KR=KEYS.map(k=>k.map((v,i)=>i>0&&i<8?rgb(v):v));
export const css=c=>`rgb(${c.map(v=>Math.round(v*255)).join(' ')})`;
export function light(alt){
  let i=0;while(i<KR.length-2&&alt>KR[i+1][0])i++;
  const a=KR[i],b=KR[i+1],t=Math.min(1,Math.max(0,(alt-a[0])/(b[0]-a[0]))),m=(x,y)=>x+(y-x)*t;
  const o=a.map((v,j)=>Array.isArray(v)?v.map((x,q)=>m(x,b[j][q])):m(v,b[j]));
  return{top:o[1],mid:o[2],hor:o[3],far:o[4],near:o[5],sun:o[6],jet:o[7],night:o[8],power:o[9]};
}
const FS=`precision highp float;
uniform vec2 R,sun,moon;uniform float T,H,N,P,C,F;uniform vec3 top,mid,hor,far,near,sunc,G;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
void main(){
 vec2 p=gl_FragCoord.xy/R;float as=R.x/R.y;vec2 a=vec2((p.x-.5)*as,p.y),s=vec2((sun.x-.5)*as,sun.y);
 vec3 c;float up=step(H,p.y);
 float t=clamp((p.y-H)/max(1.-H,.05),0.,1.);
 c=mix(hor,mid,smoothstep(0.,.42,t));c=mix(c,top,smoothstep(.22,1.,t));
 float dx=abs(a.x-s.x);
 c+=sunc*P*.26*exp(-dx*2.6)*exp(-t*6.);
 float d=distance(a,s);
 c+=sunc*P*(.26*exp(-d*7.)+.5*exp(-d*24.));
 c=mix(c,max(c,vec3(1.,.985,.93)),smoothstep(.021,.017,d)*step(.01,P)*up);
 if(up>.5){
  if(N>.02){vec2 g=a*90.;vec2 id=floor(g);float r=h1(id);vec2 o=vec2(h1(id+3.1),h1(id+7.7))*.6+.2;
   c+=N*step(.93,r)*smoothstep(.13,.0,length(fract(g)-o))*(.45+.55*sin(T*1.3+r*90.))*smoothstep(.02,.3,t)*vec3(.9,.95,1.);
   vec2 mo=vec2((moon.x-.5)*as,moon.y);float md=distance(a,mo);
   c+=N*vec3(.55,.62,.8)*(.16*exp(-md*9.)+.95*smoothstep(.0175,.0155,md)*(.8+.2*ns(a*160.)));}
  float z=1./(t+.13);vec2 q=vec2(a.x*z*1.25+T*.012,z*1.9);
  float n=fb(q*1.25),n2=fb(q*1.25+normalize(vec2(s.x-a.x,.25))*.16);
  float dn=smoothstep(.47,.78,n)*smoothstep(0.,.1,t)*(1.-smoothstep(.45,1.,t)*.75)*C;
  float li=clamp((n-n2)*3.2+.55,0.,1.);
  vec3 sh=mix(mid,hor,.35)*.82,hi=mix(mix(hor,vec3(1),.5*(1.-N)),sunc,.18*P);
  c=mix(c,mix(sh,hi,li),dn*.85);
 }else{
  float e=(H-p.y)/max(H,.05);vec3 g=vec3(0);
  float z=1./(e*.9+.035);vec2 q=vec2(a.x*z,z*1.4);
  if(G.x>.01){
   float w=fb(q*3.+vec2(T*.05,T*.22)),w2=ns(q*vec2(9.,16.)+vec2(-T*.3,T*.9));
   vec3 b=mix(far,near,smoothstep(0.,.75,e));b*=.8+.42*w;
   b=mix(hor,b,smoothstep(0.,.07,e));
   float k=(a.x-s.x)/(.07+e*.42),gl=exp(-k*k)*P;
   b+=sunc*gl*(.16+1.05*pow(w2,5.)*smoothstep(.35,.7,w))*(1.-.45*e);
   float m=(a.x-(moon.x-.5)*as)/(.05+e*.3);b+=vec3(.5,.58,.75)*N*exp(-m*m)*pow(w2,4.)*.7;
   g+=G.x*b;}
  if(G.y>.01){
   float zz=1./(e*1.15+.09);vec2 k=vec2(a.x*zz*1.5+T*.012,zz*1.15+T*.02);float n=fb(k*1.1),n2=fb(k*1.1+vec2(clamp((s.x-a.x)*2.,-1.,1.),.8)*.17);
   float li=clamp((n-n2)*3.6+.52,0.,1.),pf=smoothstep(.3,.66,n);
   vec3 b=mix(mix(mid,near,.3)*.78,mix(mix(hor,vec3(1),.6*(1.-N)),sunc,.2*P),clamp(li*.6+pf*.5,0.,1.));
   b=mix(hor,b,smoothstep(0.,.2,e));g+=G.y*b;}
  if(G.z>.01){
   float lum=dot(mix(hor,mid,.5),vec3(.3,.6,.1));
   vec3 b=mix(vec3(.30,.32,.35)*(lum*1.25+.12),mid*.55+hor*.12,.32);b*=.86+.2*fb(q*2.4)+.1*ns(a*420.);
   float ln=min(abs(fract(a.x*z*.55)-.5),abs(fract(z*.5)-.5));b*=.9+.1*smoothstep(0.,.03,ln);
   b+=hor*.22*exp(-e*5.)+sunc*P*.2*exp(-pow((a.x-s.x)/(.1+e*.5),2.))*(1.-e);
   g+=G.z*b;}
  c=g;
 }
 if(G.z>.01){float x=a.x*16.;float th=.006+.013*ns(vec2(x,1.))+.006*ns(vec2(x*5.,4.));float y=p.y-H;
  float tr=smoothstep(th,th-.002,y)*step(-.001,y);c=mix(c,mix(near*.45,mid,.12),tr*G.z);
  float lx=floor(a.x*70.);c+=G.z*N*vec3(1.,.75,.42)*step(.6,h1(vec2(lx,3.)))*smoothstep(.0028,.0,length(vec2((fract(a.x*70.)-.5)/70.,y-.004)))*1.2;}
 if(F>.004){float f=fb(vec2(a.x*2.2,a.y*1.7)+vec2(T*.05,-T*.32)),m=smoothstep(1.02-F*1.25,1.42-F*1.25,f+F*.42);c=mix(c,mix(hor,vec3(1),.62)*(.84+.24*f),m);}
 float mx=max(c.r,max(c.g,c.b));if(mx>1.)c=mix(c/mx,vec3(1),clamp((mx-1.)*1.1,0.,1.));
 c+=(h1(gl_FragCoord.xy+T)-.5)/140.;
 gl_FragColor=vec4(c,1.);
}`;
export function makeSky(cv){
  const gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
  if(!gl)return null;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
  const pr=gl.createProgram();
  try{gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr)}catch(e){console.error(e);return null}
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
  const U={},u=n=>U[n]??(U[n]=gl.getUniformLocation(pr,n));let q=1;
  return{
    quality(v){q=v},get q(){return q},
    size(){const s=Math.min(devicePixelRatio||1,1.25)*q,w=Math.round(cv.clientWidth*s),h=Math.round(cv.clientHeight*s);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}},
    /* draws one fixed picture of the sky, w by h pixels, for a section of the page */
    still(w,h,o){cv.width=w;cv.height=h;this.paint(o);return cv},
    draw(o){this.size();this.paint(o)},
    paint(o){gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(u('R'),cv.width,cv.height);
      gl.uniform1f(u('T'),o.t);gl.uniform1f(u('H'),1-o.hz);gl.uniform2f(u('sun'),o.sx,1-o.sy);gl.uniform2f(u('moon'),o.mx,1-o.my);
      gl.uniform1f(u('N'),o.L.night);gl.uniform1f(u('P'),o.L.power*(o.dim??1));gl.uniform1f(u('C'),o.clouds??1);gl.uniform1f(u('F'),o.fog||0);gl.uniform3fv(u('G'),o.g);
      for(const k of['top','mid','hor','far','near'])gl.uniform3fv(u(k),o.L[k]);gl.uniform3fv(u('sunc'),o.L.sun);
      gl.drawArrays(gl.TRIANGLES,0,3)}
  };
}
