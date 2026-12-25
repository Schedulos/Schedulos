/* Sun, tide, light and the example fleet. Times are always Lisbon time, whatever the viewer's clock says. */
const R=Math.PI/180;
export const pad=n=>String(n).padStart(2,'0'),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
export const hm=m=>{m=((Math.round(m)%1440)+1440)%1440;return pad(m/60|0)+':'+pad(m%60)};
export const dur=m=>{m=Math.round(m/5)*5;const h=m/60|0,r=m%60;return h?`${h} h${r?' '+pad(r):''}`:`${r} min`};
export const eur=n=>Math.round(n).toLocaleString('pt-PT').replace(/\u00a0|\u202f/g,' ')+' €';
export const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
export const plus=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return key(d)};
export const dia=(k,o={weekday:'long',day:'numeric',month:'long'})=>new Date(k+'T12:00').toLocaleDateString('pt-PT',o);
const lastSun=(y,m)=>{const d=new Date(Date.UTC(y,m+1,0));return Date.UTC(y,m,d.getUTCDate()-d.getUTCDay(),1)};
const summer=ms=>{const y=new Date(ms).getUTCFullYear();return ms>=lastSun(y,2)&&ms<lastSun(y,9)};
export const at=(k,min)=>{const[y,m,d]=k.split('-').map(Number),t=Date.UTC(y,m-1,d)+min*6e4;return summer(t-36e5)?t-36e5:t};

export function sol(ms,la,lo){const d=(ms-Date.UTC(2000,0,1,12))/864e5,g=(357.529+.98560028*d)*R,q=280.459+.98564736*d,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=23.439*R,ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),de=Math.asin(Math.sin(e)*Math.sin(L)),H=((18.697374558+24.06570982441908*d)*15+lo)*R-ra,f=la*R;return Math.asin(Math.sin(f)*Math.sin(de)+Math.cos(f)*Math.cos(de)*Math.cos(H))/R}
/* the moon: where it stands and how much of it is lit (about a degree, enough for a sky) */
export function lua(ms,la,lo){const d=(ms-Date.UTC(2000,0,1,12))/864e5,M=(134.963+13.064993*d)*R,F=(93.272+13.22935*d)*R,l=(218.316+13.176396*d+6.289*Math.sin(M))*R,b=5.128*Math.sin(F)*R,e=23.439*R,g=(357.529+.98560028*d)*R,ls=(280.459+.98564736*d+1.915*Math.sin(g))*R,ra=Math.atan2(Math.sin(l)*Math.cos(e)-Math.tan(b)*Math.sin(e),Math.cos(l)),de=Math.asin(Math.sin(b)*Math.cos(e)+Math.cos(b)*Math.sin(e)*Math.sin(l)),H=((18.697374558+24.06570982441908*d)*15+lo)*R-ra,f=la*R,alt=Math.asin(Math.sin(f)*Math.sin(de)+Math.cos(f)*Math.cos(de)*Math.cos(H)),az=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(f)-Math.tan(de)*Math.cos(f))/R,el=l-ls;return{alt:alt/R,az:((az+180)%360+360)%360,k:(1-Math.cos(el))/2,cresce:Math.sin(el)>0}}
const cSol={};
export function solDia(k,la,lo){const c=k+la;if(cSol[c])return cSol[c];let up=0,dn=0,p=sol(at(k,180),la,lo)+.83;for(let m=184;m<1435;m+=4){const a=sol(at(k,m),la,lo)+.83;if(p<0&&a>=0)up=m-4*a/(a-p);if(p>=0&&a<0)dn=m-4*a/(a-p);p=a}return cSol[c]={up:Math.round(up),dn:Math.round(dn)}}

/* six harmonic constituents: within minutes of the published tables, but an estimate all the same */
const MC={lisboa:[['M2',.985,63],['S2',.35,91],['N2',.21,46],['K2',.097,88],['K1',.07,51],['O1',.062,323]],algarve:[['M2',.98,57],['S2',.36,84],['N2',.21,41],['K2',.1,81],['K1',.07,46],['O1',.06,315]]};
export function mare(ms,z){const d=(ms-Date.UTC(2000,0,1,12))/864e5,t=(ms%864e5)/36e5*15,s=218.316+13.17639648*d,h=280.466+.98564736*d,p=83.353+.11140353*d,V={M2:2*t-2*s+2*h,S2:2*t,N2:2*t-3*s+2*h+p,K2:2*t+2*h,K1:t+h+90,O1:t-2*s+h-90};return 2.05+MC[z].reduce((a,[k,A,g])=>a+A*Math.cos((V[k]-g)*R),0)}
export function mareTxt(k,m,z){const a=mare(at(k,m),z),b=mare(at(k,m+12),z);let n=m,up=b>a;for(;n<m+400;n+=4){const c=mare(at(k,n+4),z)-mare(at(k,n),z);if((c>0)!==up)break}const ja=n-m<20;let up2=up;if(ja){up2=!up;for(n+=8;n<m+800;n+=4){const c=mare(at(k,n+4),z)-mare(at(k,n),z);if((c>0)!==up2)break}}return{h:a,ja,que:up2?'preia-mar':'baixa-mar',next:n,txt:ja?(up?'Preia-mar agora':'Baixa-mar agora'):up?'Maré a encher':'Maré a vazar'}}

/* the light of the hour, by the height of the sun */
const H=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);
const K=[[-18,'#040914','#0a1830','#1c3350','#0b2636','#061420','#9fb4d4'],[-8,'#0b1631','#2c3a63','#9a6f78','#16364b','#081a28','#d98a62'],[-1,'#1f3259','#7a6a89','#f0a06a','#2a5166','#0a202e','#ff9a4a'],[8,'#2d5680','#8797a8','#f3c78c','#2b6574','#0b2532','#ffd08a'],[25,'#2a6896','#74a5c1','#dde2d6','#1d7182','#0a2b38','#fff0cf'],[45,'#1f6299','#5a9fc9','#d0e4e6','#178191','#09323f','#ffffff']].map(r=>[r[0],...r.slice(1).map(H)]);
export function luz(alt){let i=0;while(i<K.length-2&&alt>K[i+1][0])i++;const a=K[i],b=K[i+1],t=clamp((alt-a[0])/(b[0]-a[0]),0,1),o={};['top','mid','hor','sea','deep','sun'].forEach((n,j)=>o[n]=a[j+1].map((v,q)=>mix(v,b[j+1][q],t)));return o}
export const css=c=>`rgb(${c.map(v=>Math.round(v*255)).join(' ')})`;
export const cor=alt=>alt>14?'#f3eee4':alt>-1?css([.96,mix(.62,.91,(alt+1)/15),mix(.36,.84,(alt+1)/15)]):alt>-8?css([mix(.5,.96,(alt+8)/7),mix(.56,.62,(alt+8)/7),mix(.72,.36,(alt+8)/7)]):'#8090b8';

export const REG={algarve:{n:'Algarve',la:37.08,lo:-8.4,mar:'portimao'},lisboa:{n:'Lisboa',la:38.6,lo:-9.2,mar:'cascais'}};
/* example fleet: names, prices and figures are illustrative */
export const BARCOS=[
{id:'poente',n:'Poente',t:'Iate aberto de 15 metros',m:15,pax:10,cab:1,kn:28,h:520,mi:9,foto:'b-poente',pos:'50% 50%',cut:'poente',ar:2045/480,bow:1,sub:.03,int:['i-dupla'],txt:'Baixo, rápido e quase sem paredes. A popa abre-se para o mar.'},
{id:'sizigia',n:'Sizígia',t:'Iate de 21 metros com flybridge',m:21,pax:12,cab:3,kn:18,h:690,mi:12,foto:'b-sizigia',pos:'46% 50%',cut:'sizigia',ar:1978/609,bow:-1,sub:.03,int:['i-mestre','i-gemea'],txt:'O maior da casa. Três camarotes e um segundo convés para jantar ao ar livre.'},
{id:'preiamar',n:'Preia-mar',t:'Iate de 18 metros',m:18,pax:12,cab:2,kn:26,h:610,mi:11,foto:'b-preiamar',pos:'50% 50%',cut:'preiamar',ar:2120/501,bow:1,sub:.03,int:['i-leme'],txt:'Salão envidraçado ao nível do mar e proa inteira para estar ao sol.'},
{id:'maresia',n:'Maresia',t:'Veleiro de 12 metros',m:12,pax:8,cab:3,kn:6.5,h:160,mi:1.5,foto:'b-maresia',cut:'maresia',ar:1442/1490,bow:-1,sub:.014,pos:'50% 60%',int:['i-beliche'],txt:'Para quem não tem pressa. À vela, só se ouve a água.'},
{id:'vazante',n:'Vazante',t:'Cruzeiro de 9 metros com salão',m:9,pax:8,cab:2,kn:20,h:190,mi:4,foto:'b-vazante',cut:'vazante',ar:2083/583,bow:-1,sub:.03,pos:'50% 50%',int:['i-mesa'],txt:'Cabine fechada e mesa à popa. Bom em qualquer mês do ano.'},
{id:'enseada',n:'Enseada',t:'Lancha de 8 metros',m:8,pax:8,cab:0,kn:26,h:145,mi:3.5,foto:'b-enseada',cut:'enseada',ar:1988/532,bow:1,sub:.05,pos:'50% 50%',int:[],txt:'Entra onde os outros ficam à porta. Solário à frente, sombra atrás.'},
{id:'salina',n:'Salina',t:'Semirrígido de 5,5 metros',m:5.5,pax:6,cab:0,kn:24,h:90,mi:2,foto:'b-salina',cut:'salina',ar:2027/497,bow:1,sub:.05,pos:'50% 50%',int:[],txt:'O mais simples e o mais chegado à água. Feito para grutas e ilhas.'}];
export const EXTRAS={
mota3:{n:'Mota de água desportiva',d:'1 hora, com monitor',p:150},mota2:{n:'Mota de água leve',d:'1 hora, com monitor',p:110},
prancha:{n:'Duas pranchas de remo',d:'todo o passeio',p:40},masc:{n:'Máscaras e barbatanas',d:'para todos a bordo',p:25},
peixe:{n:'Peixe do dia, grelhado a bordo',d:'por pessoa',p:48,pp:1},ostras:{n:'Ostras e espumante',d:'por pessoa',p:34,pp:1},fim:{n:'Petiscos de fim de tarde',d:'por pessoa',p:22,pp:1},
foto:{n:'Fotógrafo',d:'2 horas',p:180},carro:{n:'Carro até à marina',d:'ida e volta, até 30 km',p:70},flores:{n:'Mesa com flores',d:'preparada antes de embarcar',p:60}};
export const SAIDAS={
algarve:[{n:'Grutas ao fim do dia',mar:'portimao',s:['benagil','marinha'],pre:105,b:'poente',d:'Duas paragens nas arribas, regresso com o sol a pôr-se.'},{n:'Almoço na Culatra',mar:'olhao',s:['culatra','deserta'],min:660,b:'vazante',d:'Pelos canais da Ria Formosa até às ilhas.'},{n:'A Piedade logo de manhã',mar:'lagos',s:['piedade','salema'],min:540,b:'enseada',d:'As rochas antes de chegar mais alguém.'}],
lisboa:[{n:'Cascais ao pôr do sol',mar:'cascais',s:['guincho'],pre:120,b:'poente',d:'Dobra-se o cabo Raso e volta-se com luz baixa.'},{n:'Um dia na Arrábida',mar:'setubal',s:['galapos','portinho'],min:600,b:'maresia',d:'À vela, com a serra a cair na água.'},{n:'Do Tejo à Caparica',mar:'belem',s:['paco','caparica'],min:630,b:'preiamar',d:'A cidade vista do rio, depois a barra e o mar.'}]};
export const NOTA={vicente:'O fim da terra, a sudoeste',salema:'Baía larga e abrigada',piedade:'Arcos e passagens de rocha',alvor:'Areal comprido à saída da ria',carvoeiro:'Casas brancas sobre a praia',benagil:'A gruta com a abertura no teto',marinha:'Arribas e água muito clara',armacao:'Baía aberta, fundo de areia',rafael:'Rochedos cor de mel',falesia:'Seis quilómetros de arriba vermelha',deserta:'Só areia e gaivotas',culatra:'Ilha de pescadores, sem carros',armona:'Bancos de areia e água quente',itavira:'Praia de um lado, ria do outro',roca:'O ponto mais ocidental do continente',guincho:'Dunas, vento e a serra ao fundo',caparica:'A praia da cidade, vista do mar',fonte:'Arriba fóssil sobre a areia',espichel:'Paredes de rocha e um farol',cavalo:'Pequena, escondida, de seixos claros',portinho:'Água calma debaixo da serra',galapos:'Areia branca e pinheiros',paco:'Lisboa pela porta de entrada'};
