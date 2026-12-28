/* Airports: code, city, lat, lon, time zone, longest runway in metres. Aircraft: an invented fleet; every figure is an example, typical of its class. */
export const AP=Object.fromEntries(`LIS|Lisboa|38.774|-9.134|Europe/Lisbon|3705
CAT|Cascais|38.725|-9.355|Europe/Lisbon|1700
PSO|Ponte de Sor|39.212|-8.057|Europe/Lisbon|1800
OPO|Porto|41.248|-8.681|Europe/Lisbon|3480
FAO|Faro|37.014|-7.966|Europe/Lisbon|2490
FNC|Funchal|32.694|-16.778|Atlantic/Madeira|2781
PDL|Ponta Delgada|37.741|-25.698|Atlantic/Azores|2497
MAD|Madrid|40.472|-3.561|Europe/Madrid|4100
BCN|Barcelona|41.297|2.078|Europe/Madrid|3352
AGP|Málaga|36.675|-4.499|Europe/Madrid|3200
IBZ|Ibiza|38.873|1.373|Europe/Madrid|2800
PMI|Palma|39.552|2.739|Europe/Madrid|3270
LBG|Paris|48.969|2.441|Europe/Paris|3000
NCE|Nice|43.658|7.216|Europe/Paris|2960
GVA|Genebra|46.238|6.109|Europe/Zurich|3900
SIR|Sion|46.219|7.327|Europe/Zurich|2000
SMV|St. Moritz|46.534|9.884|Europe/Zurich|1800
ZRH|Zurique|47.458|8.548|Europe/Zurich|3700
FAB|Londres|51.276|-0.776|Europe/London|2440
LIN|Milão|45.445|9.277|Europe/Rome|2442
CIA|Roma|41.799|12.595|Europe/Rome|2203
OLB|Olbia|40.899|9.518|Europe/Rome|2745
MUC|Munique|48.354|11.786|Europe/Berlin|4000
BER|Berlim|52.366|13.503|Europe/Berlin|4000
VIE|Viena|48.110|16.570|Europe/Vienna|3600
AMS|Amesterdão|52.309|4.764|Europe/Amsterdam|3800
BRU|Bruxelas|50.901|4.484|Europe/Brussels|3638
CPH|Copenhaga|55.618|12.656|Europe/Copenhagen|3600
ARN|Estocolmo|59.652|17.919|Europe/Stockholm|3301
KEF|Reiquiavique|63.985|-22.606|Atlantic/Reykjavik|3065
ATH|Atenas|37.936|23.944|Europe/Athens|4000
JMK|Míconos|37.435|25.348|Europe/Athens|1902
IST|Istambul|41.261|28.742|Europe/Istanbul|4100
RAK|Marraquexe|31.607|-8.036|Africa/Casablanca|3100
SID|Ilha do Sal|16.741|-22.949|Atlantic/Cape_Verde|3272
DSS|Dacar|14.671|-17.073|Africa/Dakar|3500
DWC|Dubai|24.896|55.161|Asia/Dubai|4500
MLE|Malé|4.192|73.529|Indian/Maldives|3400
HND|Tóquio|35.553|139.781|Asia/Tokyo|3360
TEB|Nova Iorque|40.850|-74.061|America/New_York|2134
OPF|Miami|25.907|-80.278|America/New_York|2438
GRU|São Paulo|-23.432|-46.470|America/Sao_Paulo|3700
GIG|Rio de Janeiro|-22.810|-43.251|America/Sao_Paulo|4000`.split('\n').map(l=>{const[id,n,la,lo,tz,rw]=l.split('|');return[id,{id,n,la:+la,lo:+lo,tz,rw:+rw}]}));
export const ALIAS={'nova york':'TEB','new york':'TEB','london':'FAB','geneve':'GVA','milano':'LIN','munich':'MUC','mykonos':'JMK','maldivas':'MLE','sardenha':'OLB','acores':'PDL','madeira':'FNC','algarve':'FAO','cabo verde':'SID','samedan':'SMV','cote d azur':'NCE','monaco':'NCE','islandia':'KEF','cannes':'NCE'};
/* extra places, only to say where the aircraft is */
export const PL=`Badajoz,38.88,-6.97;Salamanca,40.97,-5.66;Bilbau,43.26,-2.93;Bordéus,44.84,-.58;Lyon,45.76,4.84;Toulouse,43.6,1.44;Nantes,47.22,-1.55;Brest,48.39,-4.49;Corunha,43.36,-8.41;Valência,39.47,-.38;Sevilha,37.39,-5.98;Argel,36.75,3.06;Tunes,36.81,10.18;Nápoles,40.85,14.27;Zagreb,45.81,15.98;Belgrado,44.79,20.45;Praga,50.08,14.44;Frankfurt,50.11,8.68;Cork,51.9,-8.47;Halifax,44.65,-63.57;Boston,42.36,-71.06;St. John’s,47.56,-52.71;Recife,-8.05,-34.9;Salvador,-12.97,-38.5;Brasília,-15.79,-47.88;Agadir,30.42,-9.6;Tenerife,28.29,-16.63;Cairo,30.04,31.24;Riade,24.71,46.68;Ancara,39.93,32.86;Tbilissi,41.72,44.79;Teerão,35.69,51.39;Bombaim,19.08,72.88;Astana,51.17,71.43;Moscovo,55.76,37.62;Pequim,39.9,116.4;Novosibirsk,55.03,82.92;Seul,37.57,126.98;Bermudas,32.3,-64.78`.split(';').map(s=>{const[n,a,b]=s.split(',');return{n,la:+a,lo:+b}});
/* Twelve aircraft named after winds. k group, kmh cruise, km range, m take-off run at full weight, ch cabin height,
   eur per hour, por baggage in m3, z cabin zones from nose to tail (see ficha.js), int cabin photograph */
export const GR={longo:'Longo curso',medio:'Médio curso',curto:'Curto curso',helice:'Hélice e rotor'};
export const AC=[
{id:'moncao',n:'Monção',fo:0,k:'longo',t:'Avião para comitivas',pax:19,kmh:880,km:11800,m:2150,ch:2.18,eur:19800,g:0,win:'rect',dir:-1,w:1.02,dw:.62,cy:.5,rows:10,por:14,z:'oqqjmlcw',int:'i-sala',ip:'50% 60%',vento:'O vento que traz as chuvas ao Índico',cab:'Salas com portas, quarto e lugar para toda a comitiva.'},
{id:'boreas',n:'Bóreas',fo:96,k:'longo',t:'Ultralongo curso',pax:16,kmh:904,km:14000,m:1850,ch:1.91,eur:14500,g:1,win:'oval',dir:1,w:1.03,dw:.6,cy:.5,rows:8,por:5.5,z:'oqqjlcw',int:'p-cama',ip:'50% 58%',vento:'O vento norte dos gregos',cab:'Quatro salas e um quarto. Atravessa meio mundo sem parar.'},
{id:'austro',n:'Austro',fo:0,k:'longo',t:'Longo curso',pax:14,kmh:890,km:12200,m:1780,ch:1.88,eur:11800,g:1,win:'oval',dir:-1,w:1.06,dw:.66,cy:.5,rows:7,por:5.1,z:'oqjlpw',int:'p-jantar',ip:'50% 62%',vento:'O vento quente do sul',cab:'Mesa de jantar, sala com sofá e silêncio de biblioteca.'},
{id:'siroco',n:'Siroco',fo:34,k:'longo',t:'Longo curso',pax:12,kmh:870,km:10400,m:1650,ch:1.88,eur:9900,g:1,win:'oval',dir:-1,w:1.0,dw:.52,cy:.46,rows:6,por:4.8,z:'oqjlw',int:'i-grande',ip:'50% 50%',vento:'O vento que sai do Sara',cab:'Três zonas claras e um corredor largo de ponta a ponta.'},
{id:'mistral',n:'Mistral',fo:6,k:'medio',t:'Cabine larga',pax:10,kmh:850,km:7400,m:1550,ch:1.85,eur:7900,g:2,win:'oval',dir:-1,w:1.0,dw:.56,cy:.6,rows:5,por:4,z:'oqlpw',int:'i-sala',ip:'42% 66%',vento:'O vento frio que limpa o céu da Provença',cab:'Uma sala a sério, num avião que cabe em quase todas as pistas.'},
{id:'zefiro',n:'Zéfiro',fo:60,k:'medio',t:'Supermédio',pax:8,kmh:860,km:6100,m:1430,ch:1.83,eur:6200,g:0,win:'rect',dir:1,w:1.02,dw:.58,cy:.5,rows:4,por:3,z:'oqlw',int:'p-reuniao',ip:'50% 60%',vento:'A brisa branda do oeste',cab:'Chão plano, sofá e mesa. Lisboa a Istambul sem escala.'},
{id:'abrego',n:'Ábrego',fo:24,k:'medio',t:'Médio',pax:8,kmh:800,km:4600,m:1300,ch:1.75,eur:4900,g:1,win:'rect',dir:-1,w:1.0,dw:.52,cy:.46,rows:4,por:2.4,z:'oqqw',int:'p-reuniao',ip:'50% 74%',vento:'O vento de sudoeste que chega com a chuva',cab:'Dois grupos de poltronas, para trabalhar e descansar ao mesmo tempo.'},
{id:'suao',n:'Suão',fo:95,k:'curto',t:'Ligeiro',pax:6,kmh:780,km:3500,m:1020,ch:1.5,eur:3700,g:2,win:'rect',dir:1,w:1.0,dw:.56,cy:.6,rows:3,por:1.8,z:'oqpw',int:'i-ligeiro',ip:'56% 50%',vento:'O vento seco do Alentejo',cab:'Rápido e discreto. Lisboa a Paris em cerca de duas horas.'},
{id:'brisa',n:'Brisa',fo:3,k:'curto',t:'Muito ligeiro',pax:4,kmh:640,km:2200,m:880,ch:1.42,eur:2500,g:2,win:'round',dir:-1,w:.98,dw:.5,cy:.6,rows:2,por:1,z:'qb',int:'i-ligeiro',ip:'50% 46%',vento:'O ar fresco que vem do mar',cab:'Quatro lugares e duas janelas grandes. O preço mais baixo da frota.'},
{id:'nortada',n:'Nortada',fo:95,k:'helice',t:'Dois motores a hélice',pax:8,kmh:520,km:2900,m:790,ch:1.46,eur:3000,g:2,win:'round',dir:1,w:1.02,dw:.58,cy:.62,rows:4,por:1.6,z:'qqwb',int:'i-helice',ip:'50% 50%',vento:'O vento do verão na costa portuguesa',cab:'Usa pistas curtas, mais perto de onde quer chegar.'},
{id:'terral',n:'Terral',fo:4,k:'helice',t:'Um motor a hélice',pax:6,kmh:510,km:2700,m:760,ch:1.47,eur:2700,g:2,win:'rect',dir:-1,w:1.0,dw:.56,cy:.62,rows:3,por:2.1,z:'qpwb',int:'i-helice',ip:'36% 60%',vento:'A brisa que sopra da terra para o mar',cab:'Pousa em relva e gravilha. Leva esquis, bicicletas e pranchas.'},
{id:'virazao',n:'Virazão',fo:50,k:'helice',t:'Helicóptero',pax:6,kmh:285,km:800,m:0,ch:1.38,eur:3900,g:0,win:'rect',dir:1,w:.94,dw:.48,cy:.72,rows:3,por:1.1,z:'qpb',int:'i-heli',ip:'50% 50%',vento:'O vento do mar que entra a meio do dia',cab:'Do aeroporto ao hotel, à quinta ou ao barco, sem estrada.'}];
