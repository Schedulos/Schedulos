/* Airports: code, city, lat, lon, time zone, longest runway in metres. Aircraft: figures from makers' data sheets. */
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
/* kmh cruise, km range, m take-off run at full weight, ch cabin height, eur per hour is an example */
export const AC=[
{id:'g700',n:'Gulfstream G700',s:'G700',pax:16,kmh:904,km:14353,m:1905,ch:1.91,eur:14500,g:0,win:'oval',dir:1,w:.98,dw:.56,cy:.5,rows:8,len:33.5,cab:'Suíte com cama, zona de jantar e sala de reuniões'},
{id:'g650',n:'Gulfstream G650',s:'G650',pax:14,kmh:904,km:12964,m:1786,ch:1.91,eur:12500,g:0,win:'oval',dir:-1,w:1.04,dw:.62,cy:.18,rows:7,len:30.4,cab:'Três salas separadas, ar fresco a 100 %'},
{id:'g550',n:'Gulfstream G550',s:'G550',pax:14,kmh:870,km:12501,m:1801,ch:1.83,eur:9800,g:1,win:'oval',dir:-1,w:1.02,dw:.56,cy:.42,rows:7,len:29.4,cab:'Quatro zonas e sofá que se faz cama'},
{id:'cl300',n:'Challenger 300',s:'CL300',pax:9,kmh:850,km:5676,m:1466,ch:1.85,eur:6200,g:2,win:'rect',dir:-1,w:.98,dw:.54,cy:.62,rows:4.5,len:20.9,cab:'Chão plano de ponta a ponta, sofá de três lugares'},
{id:'b200',n:'King Air B200',s:'B200',pax:8,kmh:510,km:2800,m:786,ch:1.45,eur:3100,g:2,win:'round',dir:1,w:1,dw:.56,cy:.62,rows:4,len:13.4,cab:'Aterra em pistas curtas, perto do destino'},
{id:'pc12',n:'Pilatus PC-12',s:'PC-12',pax:7,kmh:500,km:2570,m:758,ch:1.47,eur:2900,g:2,win:'rect',dir:1,w:.94,dw:.5,cy:.62,rows:3.5,len:14.4,bleed:-1,cab:'Porta de carga larga: esquis, bicicletas, pranchas'},
{id:'sf50',n:'Cirrus Vision Jet',s:'SF50',pax:4,kmh:560,km:2361,m:620,ch:1.24,eur:2600,g:2,win:'round',dir:-1,w:.96,dw:.5,cy:.6,rows:2,len:9.4,bleed:1,cab:'Jato pessoal, com paraquedas para o avião inteiro'}];
