
/* Biblioteca de símbolos (SVG, 24×24, traço) — substitui todos os emojis da app.
   Usada por React (<Ic/>) e pelo canvas do motor 3D (drawIcon). */
(function(){
const C=(x,y,r)=>'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0';
const I={
 pin:'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.800 12 21 12 21z'+C(12,9.5,2.5),
 locate:C(12,12,5.5)+C(12,12,1.2)+'M12 2v3.500M12 18.500V22M2 12h3.500M18.500 12H22',
 ski:C(16,4.200,1.800)+'M13 8l-3.500 4.500 4 2.500-1 5M13 8l3.500 2.500 2.500-.5M9.500 12.500L6 13M3 21l17-6',
 board:C(15.500,4.200,1.800)+'M12.500 8l-2 4.500 4 2.500-.5 4M12.500 8l3.500 2 2.500-.5M3 19.500l18-6.500',
 lift:'M2 5l20 4M12 7v3M7 10h10v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1zM7 14h10',
 compass:C(12,12,9.500)+'M15.800 8.200l-2.100 5.500-5.500 2.100 2.100-5.500z',
 parking:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9.500 17V7H13a3 3 0 0 1 0 6H9.500',
 thermo:'M14 14.800V5a2 2 0 0 0-4 0v9.800a4 4 0 1 0 4 0zM12 9v7',
 road:'M7.500 3L4 21M16.500 3L20 21M12 4v3M12 10.500v3M12 17v3',
 mountain:'M2.500 20L9 8.500l4 6.500 2.500-3.500L21.500 20zM9 8.500l1.800 2.200',
 hiker:C(13.500,4,1.800)+'M10.500 21l1.800-6.500 3 2.500V21M8.500 12.500l2.500-3.500 3.500 1 1.800 3.500M12.300 14.500L10 11.500M18 8l-1.500 8',
 hotel:'M3 19V6M3 14h18v5M21 14v-2.500A3 3 0 0 0 18 8.500h-7V14M7.500 12.500a1.600 1.600 0 1 0 0-.01',
 camera:'M4 7.500h3l2-3h6l2 3h3a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.500a1 1 0 0 1 1-1z'+C(12,13.500,3.500),
 snow:'M12 2.500v19M4 7.200l16 9.600M4 16.800l16-9.600M9.500 4l2.500 2 2.500-2M9.500 20l2.500-2 2.500 2',
 teacher:C(9,7,3)+'M3 20.500v-1a6 6 0 0 1 12 0v1M16.500 6h4.500v6h-4.500M18.700 12v3',
 bike:C(6,16,3.500)+C(18,16,3.500)+'M6 16l4-8h5.500l2.500 8M10 8l3 8M9 5h3',
 ticket:'M3 8.500a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 3.500v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-3.500zM14.500 6.500v11',
 coffee:'M4 8.500h13v5.500a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10.500h1.500a2.500 2.500 0 0 1 0 5H17M7.500 3v2.500M11 3v2.500M14.500 3v2.500',
 wind:'M3 8.500h10.500a2.800 2.800 0 1 0-2.800-2.800M3 12.500h15.500a3 3 0 1 1-3 3M3 16.500h7',
 sun:C(12,12,4)+'M12 2.500v2M12 19.500v2M4.600 4.600L6 6M18 18l1.400 1.400M2.500 12h2M19.500 12h2M4.600 19.400L6 18M18 6l1.400-1.400',
 utensils:'M7 3v7.500M4 3v5a3 3 0 0 0 3 3 3 3 0 0 0 3-3V3M7 11v10M17 21V3c-2.200 1-3.500 4-3.500 8H17',
 sled:'M3 17h15a3 3 0 0 0 3-3M5.500 12.500h11L19 7M6.500 12.500V17M13.500 12.500V17',
 warning:'M10.300 3.900L2.200 18a2 2 0 0 0 1.700 3h16.200a2 2 0 0 0 1.700-3L13.700 3.900a2 2 0 0 0-3.400 0zM12 9.500v4M12 17.200v.01',
 bolt:'M13 2.500L4.500 14H11l-1 7.500 8.500-11.500H12z',
 cheese:'M3 17.500l18-3.500v-4L3 6.500zM3 17.500v-3M8 11.500v.01M13.500 12.500v.01M17 11v.01',
 museum:'M3 21h18M5.500 21V10.500M9.800 21V10.500M14.200 21V10.500M18.500 21V10.500M2.500 10l9.500-6.500 9.500 6.500z',
 house:'M3 11.500L12 3.500l9 8M5.500 10v10.500h13V10M10 20.500V14h4v6.500',
 village:'M2.500 20.500V12l4-3 4 3v8.500M10.500 20.500V9l5.500-4.500L21.500 9v11.500M5 20.500v-4h3v4M14 20.500v-4h4v4',
 drop:'M12 3s6.500 6.500 6.500 11a6.500 6.500 0 0 1-13 0C5.500 9.500 12 3 12 3z',
 map:'M9 4.500L3 6.500v14l6-2 6 2 6-2v-14l-6 2zM9 4.500v14M15 6.500v14',
 users:C(9,8,3.200)+'M3 20.500a6 6 0 0 1 12 0M16 4.900a3.200 3.200 0 0 1 0 6.200M17.500 14.500a6 6 0 0 1 3.500 6',
 trophy:'M7 4h10v5.500a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14.500v4M8 21h8M10 18.500h4',
 tag:'M3 12.500V4h8.500l9.500 9.500-8.500 8.500zM7.500 8v.01',
 cart:'M3 4h2.200l2.300 11.500h10l2-8H6M9.500 20a1 1 0 1 0 0-.01M17 20a1 1 0 1 0 0-.01',
 telescope:'M3 13l14-6 2 5-14 6zM10.500 17l-2 4.500M14.500 15l3 6.500M19.500 6l1.500 3.500',
 star:'M12 3l2.600 5.800 6.200.6-4.700 4.200 1.400 6.200L12 16.700 6.500 19.800l1.400-6.200L3.200 9.400l6.200-.6z',
 radio:'M4.900 19.100a10 10 0 0 1 0-14.200M8.500 15.500a5 5 0 0 1 0-7M12 12v.01M15.500 8.500a5 5 0 0 1 0 7M19.100 4.900a10 10 0 0 1 0 14.200',
 storm:'M17 17.500h1a4 4 0 0 0 .5-8A6 6 0 0 0 6.500 8.500 4.500 4.500 0 0 0 7 17.500M12.500 11l-3 5h4l-3 5',
 cloud:'M17.500 19a4.500 4.500 0 1 0-1-8.900A6 6 0 1 0 5 15.500 3.500 3.500 0 0 0 6.500 19z',
 rain:'M17 15.500h.5a4 4 0 0 0 .5-8A6 6 0 0 0 6.500 6.500 4.500 4.500 0 0 0 7 15.500M8 19l-1 2.500M12.500 19l-1 2.500M17 19l-1 2.500',
 fog:'M3.500 8h17M2.500 12h19M5 16h14M8.500 20h7',
 fire:'M12 22a7 7 0 0 0 7-7c0-4-3-6.500-4-9.500-2.200 1-3 3.200-3 5.200-1.300-1-2-2.200-2-4.200-3 3-5 6.500-5 8.500a7 7 0 0 0 7 7z',
 gear:C(12,12,3)+'M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100',
 download:'M12 4v12M7 11.500l5 5 5-5M4 20h16',
 heart:'M12 20.500S3.500 15 3.500 9a4.600 4.600 0 0 1 8.500-2.400A4.600 4.600 0 0 1 20.500 9c0 6-8.500 11.500-8.500 11.500z',
 heartFill:'M12 20.500S3.500 15 3.500 9a4.600 4.600 0 0 1 8.500-2.400A4.600 4.600 0 0 1 20.500 9c0 6-8.500 11.500-8.500 11.500z',
 search:C(10.500,10.500,6.500)+'M20.500 20.500l-5.400-5.400',
 medical:'M5 3.500h14a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 19V5A1.500 1.500 0 0 1 5 3.500zM12 8v8M8 12h8',
 tree:'M12 2.500l5.500 7.500h-3l4.500 6.500H5l4.500-6.500h-3zM12 16.500v5',
 ban:C(12,12,9.500)+'M5.300 5.300l13.400 13.400',
 check:'M4.500 12.500l5 5 10-11',
 dot:C(12,12,5),
 waves:'M2.500 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2.500 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M12 3v5',
 lifebuoy:C(12,12,9.500)+C(12,12,3.800)+'M5.300 5.300l4 4M14.700 14.700l4 4M18.700 5.300l-4 4M9.300 14.700l-4 4',
 inbox:'M21.500 12.500h-5.500l-2 3h-4l-2-3H2.500M5.700 5.300L2.500 12.500V18a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-5.500l-3.200-7.200a2 2 0 0 0-1.800-1.100H7.500a2 2 0 0 0-1.800 1.100z',
 clipboard:'M9 3h6v3H9zM7 4.500H6a2 2 0 0 0-2 2V20a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6.500a2 2 0 0 0-2-2h-1M8 12h8M8 16h6',
 tower:'M12 2.500v4M8.500 21.500l2.300-15h2.400l2.300 15M7.500 21.500h9M9.800 14.500h4.400',
 shield:'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z',
 sunrise:'M12 3v3M5.500 8.500l1.500 1.500M18.500 8.500L17 10M3 16.500h18M7 16.500a5 5 0 0 1 10 0M5 20.500h14',
 wrench:'M14.500 6.500a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.700-3.700a6 6 0 0 1-8 8L6 20.500a2.100 2.100 0 0 1-3-3l6.700-6.600a6 6 0 0 1 8-8z',
 send:'M21.500 2.500L10.500 13.500M21.500 2.500l-7 19-4-8.500-8.500-4z',
 bell:'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.700 21a2 2 0 0 1-3.400 0',
 signal:'M4 20v-3M9 20v-7M14 20V9M19 20V4',
 phone:'M7 2.500h10a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1zM11 18h2',
 call:'M21.500 16.900v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.600 4.200 2 2 0 0 1 4.600 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.600 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.3 1.800.6 2.800.7a2 2 0 0 1 1.700 2z',
 trash:'M3.500 6h17M8.500 6V3.500h7V6M6 6l1 14.500h10L18 6M10 10.500v6M14 10.500v6',
 folder:'M3 7.500a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
 flask:'M9 3h6M10 3v6L4.800 18a2 2 0 0 0 1.800 3h10.800a2 2 0 0 0 1.800-3L14 9V3M7.500 15h9',
 gift:'M20 12v9H4v-9M2.500 7.500h19V12h-19zM12 21V7.500M12 7.500a3 3 0 1 0-3-3c0 1.700 3 3 3 3zm0 0a3 3 0 1 1 3-3c0 1.700-3 3-3 3z',
 clock:C(12,12,9.500)+'M12 6.500V12l3.500 2',
 car:'M3 13l2-5.500A2 2 0 0 1 6.900 6h10.200a2 2 0 0 1 1.900 1.500L21 13v5H3zM3 13h18M7 18v2M17 18v2M7.500 15.500v.01M16.500 15.500v.01',
 calendar:'M4 5.500h16V21H4zM4 10h16M8 3v4M16 3v4',
 window:'M4 4h16v16H4zM12 4v16M4 12h16',
 chart:'M4.500 20V10.500M10.500 20V4M16.500 20v-7M21.500 20.500h-19',
 trend:'M3 7l6 6 4-4 8 8M21 11.500V17h-5.500',
 leaf:'M11 20.500A7 7 0 0 1 4 13.500c0-5 4-9 16.500-9.500 0 12.500-4 16.500-9.500 16.500zM4 21c4-6 7-9 12-12',
 rock:'M3.500 20l3-8.500 5-4 6.500 3 2.500 9.500z',
 moon:'M20.500 14.500A8.500 8.500 0 1 1 9.500 3.500a7 7 0 0 0 11 11z',
 headphones:'M4 15.500v-3.500a8 8 0 0 1 16 0v3.500M4 15.500h3v5H5.500A1.500 1.500 0 0 1 4 19zM20 15.500h-3v5h1.500a1.500 1.500 0 0 0 1.500-1.500z',
 music:'M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z',
 link:'M10 13.500a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10.500a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
 flag:'M5 21.500v-18M5 4h13l-2 4 2 4H5',
 pause:'M8 5v14M16 5v14',
 ff:'M4 5.500l8 6.500-8 6.500zM13 5.500l8 6.500-8 6.500z',
 door:'M6 21V4h10v17M3 21h18M13 12.500v.01',
 card:'M3 6h18v12H3zM3 10.500h18M6.500 15h3',
 plus:'M12 5v14M5 12h14',
 info:C(12,12,9.500)+'M12 11v6M12 7.500v.01',
 expand:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
 x:'M5.500 5.500l13 13M18.500 5.500l-13 13',
 arrowL:'M19.500 12h-15M11 5.500L4.500 12l6.500 6.500',
 arrowR:'M4.500 12h15M13 5.500l6.500 6.500-6.500 6.500',
 arrowUp:'M12 19.500v-15M5.500 11L12 4.500l6.500 6.500',
 arrowDown:'M12 4.500v15M5.500 13l6.500 6.500 6.500-6.500',
 arrowUR:'M7 17L17 7M8 7h9v9',
 play:'M7 4.500l13 7.500-13 7.500z',
 stop:'M6 6h12v12H6z',
 square:'M6.500 6.500h11v11h-11z',
 tri:'M12 5l8 14H4z',
 diamond:'M12 3.500l8.500 8.500-8.500 8.500L3.500 12z',
 gps:C(12,12,3)+C(12,12,8)+'M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3'
};
const FILL={heartFill:1,dot:1,play:1,stop:1,square:1,tri:1,diamond:1,ff:1};
/* emoji -> símbolo */
const M={
 '📍':'pin','⌖':'locate','◎':'locate','◉':'dot','●':'dot','🔴':'dot',
 '⛷':'ski','🎿':'ski','🏂':'board','🚡':'lift','🧭':'compass','🅿':'parking',
 '🌡':'thermo','🛣':'road','🛤':'road','🏔':'mountain','⛰':'mountain','🗻':'mountain',
 '🥾':'hiker','🚶':'hiker','🏃':'hiker','🧗':'hiker','🏨':'hotel','🛏':'hotel',
 '🎥':'camera','📷':'camera','📸':'camera','❄':'snow','🌨':'snow','🧊':'snow','🥶':'snow',
 '🧑‍🏫':'teacher','🚵':'bike','🎟':'ticket','☕':'coffee','🍫':'coffee','💨':'wind','🌬':'wind',
 '☀':'sun','🍽':'utensils','🌭':'utensils','🛷':'sled','⚠':'warning','⚡':'bolt','🧀':'cheese','🏛':'museum',
 '🏠':'house','🏡':'house','🏘':'village','🏙':'village','⌂':'house','💧':'drop','🗺':'map',
 '👥':'users','👨‍👩‍👧':'users','🧒':'users','🏆':'trophy','🏅':'trophy','🏷':'tag','🛒':'cart','🛍':'cart',
 '🔭':'telescope','✨':'star','🌠':'star','🌌':'star','🎉':'star','🛰':'radio','⛈':'storm','☁':'cloud','⛅':'cloud','🌧':'rain','🌦':'rain',
 '🌫':'fog','〰':'fog','🔥':'fire','⚙':'gear','⬇':'download','♥':'heartFill','♡':'heart','⌕':'search','🔎':'search',
 '🚑':'medical','⛑':'medical','🌲':'tree','⛔':'ban','✅':'check','✔':'check','✓':'check','🆘':'lifebuoy','🌊':'waves','🏖':'waves',
 '📥':'inbox','📋':'clipboard','🗼':'tower','🛡':'shield','🌅':'sunrise','🌇':'sunrise','🛠':'wrench','✈':'send',
 '🔔':'bell','📶':'signal','📲':'phone','📱':'phone','📞':'call','🗑':'trash','📂':'folder','🧪':'flask','🎁':'gift',
 '🕒':'clock','🚗':'car','🗓':'calendar','📅':'calendar','🪟':'window','📊':'chart','📉':'trend','🦅':'leaf','🐎':'leaf','🐐':'leaf','🐟':'leaf',
 '🪨':'rock','🌙':'moon','🎧':'headphones','🎶':'music','🔗':'link','⛓':'link','🏁':'flag','⏸':'pause','⏩':'ff','🚪':'door','💳':'card',
 '➕':'plus','ℹ':'info','⛶':'expand','✕':'x','←':'arrowL','→':'arrowR','↑':'arrowUp','↓':'arrowDown','↗':'arrowUR','▶':'play','■':'square','▲':'tri','◆':'diamond','📣':'bell'
};
const keys=Object.keys(M).sort((a,b)=>b.length-a.length);
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const RE=new RegExp('('+keys.map(esc).join('|')+')\\uFE0F?','g');
window.ICONS=I;window.ICON_FILL=FILL;window.EMO=M;window.EMO_RE=RE;
window.iconName=e=>M[String(e||'').replace(/️/g,'')]||null;
/* desenha um símbolo num canvas 2D, centrado em (cx,cy) com tamanho s */
window.drawIcon=function(c,emoji,cx,cy,s,color,lw){const n=window.iconName(emoji);if(!n||!I[n])return false;
  c.save();c.translate(cx-s/2,cy-s/2);c.scale(s/24,s/24);c.lineWidth=lw||1.9;c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.fillStyle=color;
  try{const p=new Path2D(I[n]);if(FILL[n]){c.fill(p);}else c.stroke(p);}catch(e){}c.restore();return true;};
/* remove emojis de texto simples (para mensagens partilhadas) */
window.stripEmoji=t=>String(t).replace(RE,'').replace(/\s{2,}/g,' ').trim();
})();

/* componente + interceptor: qualquer emoji numa string filha vira símbolo SVG */
(function(){
const R=window.React;if(!R)return;
function Ic({n,s,c,w,style,className}){const p=window.ICONS[n];if(!p)return null;const f=window.ICON_FILL[n];
 return R.createElement('svg',{viewBox:'0 0 24 24',width:s||'1.05em',height:s||'1.05em',fill:f?(c||'currentColor'):'none',stroke:f?'none':(c||'currentColor'),strokeWidth:w||1.8,strokeLinecap:'round',strokeLinejoin:'round',className,'aria-hidden':true,style:Object.assign({display:'inline-block',verticalAlign:'-.14em',flex:'none'},style||{})},R.createElement('path',{d:p}));}
window.Ic=Ic;
const orig=R.createElement;
function conv(ch){if(typeof ch!=='string')return ch;window.EMO_RE.lastIndex=0;if(!window.EMO_RE.test(ch))return ch;window.EMO_RE.lastIndex=0;
 const out=[];let last=0,m,k=0;while((m=window.EMO_RE.exec(ch))){if(m.index>last)out.push(ch.slice(last,m.index));const nm=window.iconName(m[1]);out.push(orig(Ic,{n:nm,key:'e'+(k++)}));last=m.index+m[0].length;}
 if(last<ch.length)out.push(ch.slice(last));return out;}
R.createElement=function(t,p){const a=arguments;let ch=false;for(let i=2;i<a.length;i++)if(typeof a[i]==='string'){ch=true;break;}
 if(!ch&&!(p&&typeof p.children==='string'))return orig.apply(R,a);
 const args=[t,p];for(let i=2;i<a.length;i++){const c=conv(a[i]);if(Array.isArray(c)&&typeof a[i]==='string')args.push(orig(R.Fragment,null,...c));else args.push(c);}
 if(p&&typeof p.children==='string'){const c=conv(p.children);if(Array.isArray(c)){const np=Object.assign({},p);delete np.children;args[1]=np;args.push(orig(R.Fragment,null,...c));}}
 return orig.apply(R,args);};
})();
