/* ============ SERRA REAL · relevo e imagem de satélite, carregados em direto ============
   Relevo: Terrain Tiles (AWS Open Data; SRTM, EU-DEM). Imagem: Sentinel-2 cloudless 2016 by EOX, CC BY 4.0
   (contém dados Copernicus Sentinel 2016 modificados). Sem rede ou sem permissão, a app usa o modelo aproximado. */
(function(){
const PI=Math.PI,tx=(lon,z)=>(lon+180)/360*Math.pow(2,z),ty=(lat,z)=>(1-Math.log(Math.tan(lat*PI/180)+1/Math.cos(lat*PI/180))/PI)/2*Math.pow(2,z);
const img=u=>new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';const t=setTimeout(()=>{i.src='';no(new Error('tempo'));},9000);i.onload=()=>{clearTimeout(t);ok(i);};i.onerror=()=>{clearTimeout(t);no(new Error('tile'));};i.src=u;});
async function mosaic(box,z,url,lim,onTile){const x0=Math.floor(tx(box[0],z)),x1=Math.floor(tx(box[2],z)),y0=Math.floor(ty(box[3],z)),y1=Math.floor(ty(box[1],z)),w=x1-x0+1,h=y1-y0+1;
  const c=document.createElement('canvas');c.width=w*256;c.height=h*256;const g=c.getContext('2d',{willReadFrequently:!onTile});const o={c,g,x0,y0,w,h,z};let bad=0;const L=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)L.push([x,y]);
  const cx=(x0+x1)/2,cy=(y0+y1)/2;L.sort((a,b)=>Math.hypot(a[0]-cx,a[1]-cy)-Math.hypot(b[0]-cx,b[1]-cy));if(onTile)onTile(o,true);
  const run=async()=>{while(L.length){const [x,y]=L.shift();try{const i=await img(url(z,x,y));g.drawImage(i,(x-x0)*256,(y-y0)*256);if(onTile)onTile(o);}catch(e){if(++bad>lim)throw e;}}};
  await Promise.all([1,2,3,4,5,6,7,8].map(run));return o;}
const BOX=[-8.35,39.88,-6.78,40.96],IN=[-7.83,40.17,-7.36,40.53];
let p=null;
window.loadSerra=()=>p||(p=(async()=>{
  if(window.claude||window.E360_SEM_SATELITE)throw new Error('sem acesso');
  const o=await mosaic(BOX,10,(z,x,y)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`,0);
  const W=o.c.width,Hh=o.c.height,d=o.g.getImageData(0,0,W,Hh).data,a=new Float32Array(W*Hh);let mx=-9999;for(let i=0;i<a.length;i++){const v=d[i*4]*256+d[i*4+1]+d[i*4+2]/256-32768;a[i]=v<-50||v>3000?0:v;if(a[i]>mx)mx=a[i];}
  if(mx<1500)throw new Error('relevo inválido');o.c.width=1;
  const at=(lon,lat)=>{const fx=Math.max(0,Math.min(W-1.001,(tx(lon,10)-o.x0)*256-.5)),fy=Math.max(0,Math.min(Hh-1.001,(ty(lat,10)-o.y0)*256-.5)),i=fx|0,j=fy|0,u=fx-i,v=fy-j,k=j*W+i;return (a[k]*(1-u)+a[k+1]*u)*(1-v)+(a[k+W]*(1-u)+a[k+W+1]*u)*v;};
  window.SERRA_DEM={at,max:mx};return window.SERRA_DEM;})());
const S2=(z,x,y)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${z}/${y}/${x}.jpg`;
let sat=null;
window.loadSat=cb=>sat||(sat=(async()=>{const lite=navigator.connection&&navigator.connection.saveData;await mosaic(BOX,lite?10:11,S2,12,(o,n)=>cb(0,o,n));if(!lite)await mosaic(IN,13,S2,12,(o,n)=>cb(1,o,n));})().catch(()=>{}));
window.serraUV={tx,ty};
})();
