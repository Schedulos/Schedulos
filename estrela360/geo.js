
/* ============ SE · dados centralizados (estáticos) ============
   Cada registo: id, nome, categoria, coordenadas (q:'aprox' = aproximadas, a validar com OSM/ICNF),
   fonte (src) e data de consulta (upd). Nada aqui é dinâmico. */
(function(){
const UPD='2026-11-19';
const SRC={
  op:{n:'Operador da estância — mapa de pistas',u:'https://skiserradaestrela.com/mapa_pistas/'},
  mapa:{n:'Mapa oficial de pistas (imagem enviada pelo utilizador)',u:'https://skiserradaestrela.com/mapa_pistas/'},
  guia:{n:'Guia mestre do projeto (pesquisa do utilizador)',u:null},
  vaga:{n:'Vagamundos — Rotas e Trilhos da Serra da Estrela',u:'https://www.vagamundos.pt/rotas-trilhos-serra-da-estrela/'},
  geo:{n:'Geopark Estrela',u:'https://www.geoparkestrela.pt/'},
  vp:{n:'Turismo de Portugal — VisitPortugal',u:'https://www.visitportugal.com/pt-pt/destinos/centro-de-portugal/73759'},
  icnf:{n:'ICNF — Parque Natural da Serra da Estrela',u:'https://www.icnf.pt/conservacao/rnapareasprotegidas/parquesnaturais/pnserradaestrela'},
  life:{n:'Lifecooler — Restaurante Nave da Areia',u:'https://lifecooler.com/artigo/dormir/restaurante-nave-da-areia-do-hotel-serra-da-estrela/359978'},
  varanda:{n:'Varanda da Estrela (site oficial)',u:'https://www.varandadaestrela.pt'},
  pousadas:{n:'Pousadas de Portugal',u:'https://pousadas.pt/'},
  wiki:{n:'Wikipedia — Penhas da Saúde',u:'https://en.wikipedia.org/wiki/Penhas_da_Sa%C3%BAde'},
  lp:{n:'Lonely Planet',u:'https://www.lonelyplanet.com/portugal/parque-natural-da-serra-da-estrela/restaurants'},
  timeout:{n:'Time Out',u:'https://www.timeout.pt/lisboa/pt/hoteis/casa-das-penhas-douradas-design-hotel-spa'},
  neve:{n:'Neve na Estrada',u:'https://nevenaestrada.pt/'},
  meteo:{n:'Open-Meteo (modelo de previsão)',u:'https://open-meteo.com/'},
  ipma:{n:'IPMA',u:'https://www.ipma.pt/'},
  cams:{n:'OnTheSnow — webcams da estância',u:'https://www.onthesnow.ca/portugal/serra-da-estrela/webcams'},
  cise:{n:'CISE — Centro de Interpretação da Serra da Estrela',u:'https://www.cise.pt/'},
  seia:{n:'Visit Seia',u:'https://visitseia.pt/'},
  cp:{n:'Centro de Portugal',u:'https://www.visitcentrodeportugal.com.pt/'},
  bird:{n:'Birdingplaces — Torre',u:'https://birdingplaces.eu/pt/birdingplaces/portugal/torre-serra-da-estrela'},
  edit:{n:'Texto editorial da app',u:null}
};
const CATS={
  natureza:{l:'Natureza',e:'🌲',c:'#2DD4BF'},
  lagoa:{l:'Lagoas',e:'💧',c:'#38BDF8'},
  cascata:{l:'Cascatas',e:'🌊',c:'#38BDF8'},
  miradouro:{l:'Miradouros',e:'🔭',c:'#38BDF8'},
  geossitio:{l:'Geossítios',e:'🪨',c:'#2DD4BF'},
  praia:{l:'Praias fluviais',e:'🏖',c:'#2DD4BF'},
  aldeia:{l:'Aldeias',e:'🏘',c:'#F4F7FA'},
  trilho:{l:'Trilhos (início)',e:'🥾',c:'#2DD4BF'},
  comer:{l:'Restaurantes',e:'🍽',c:'#F59E0B'},
  cafe:{l:'Cafés e bares',e:'☕',c:'#F59E0B'},
  dormir:{l:'Alojamento',e:'🏨',c:'#F59E0B'},
  cultura:{l:'Museus e cultura',e:'🏛',c:'#9AA6B2'},
  produtos:{l:'Produtos regionais',e:'🧀',c:'#F59E0B'},
  parque:{l:'Estacionamentos',e:'🅿️',c:'#9AA6B2'},
  emergencia:{l:'Emergência e saúde',e:'🚑',c:'#ef4444'},
  meteo:{l:'Meteorologia',e:'🌡',c:'#38BDF8'}
};
const P=(id,n,cat,lon,lat,o)=>Object.assign({id,n,cat,lon,lat,q:'aprox',upd:UPD,src:['edit']},o||{});
const POIS=[
  /* natureza */
  P('lagoa_comprida','Lagoa Comprida','lagoa',-7.6430,40.3605,{alt:1600,ph:'lagoa',cr:'locationscout.net · Rui Fonseca',d:'Uma das maiores lagoas da serra: uma albufeira com barragem junto à EN339, entre a Torre e o Sabugueiro. É o ponto de partida do trilho do Covão dos Conchos.',acc:'EN339 · estacionamento junto à barragem',src:['vaga','edit']}),
  P('covao_conchos','Covão dos Conchos','geossitio',-7.6250,40.3770,{ph:'conchos',cr:'centerofportugal.com',d:'Lagoa acima dos 1.500 m com um sumidouro circular em forma de funil que conduz a água por um túnel em direção à Lagoa Comprida.',acc:'Só a pé · cerca de 5 km (cada sentido) desde a Lagoa Comprida',src:['vaga','edit']}),
  P('covao_ametade','Covão d’Ametade','natureza',-7.5880,40.3290,{ph:'ametade',cr:'aldeiasdemontanha.pt',d:'Clareira de bétulas no início do vale glaciar do Zêzere, aos pés do Cântaro Magro. Ponto de partida da Rota do Maciço Central (PR5 Manteigas).',acc:'EN338 (Manteigas – Torre)',src:['vaga','edit']}),
  P('poco_inferno','Poço do Inferno','cascata',-7.5160,40.3760,{ph:'inferno',cr:'vortexmag.net',d:'Cascata na Ribeira de Leandres, perto de Manteigas, rodeada de castanheiros, freixos e carvalhos. Faz parte das Rotas do Javali e do Poço do Inferno.',acc:'Estrada a partir de Manteigas · percurso pedestre',src:['vaga']}),
  P('vale_zezere','Vale Glaciário do Zêzere','geossitio',-7.5600,40.3700,{d:'Vale em U esculpido pelos glaciares entre a zona dos Cântaros e Manteigas. Percorrido pela Rota do Vale Glaciar (PR6).',acc:'EN338 atravessa o vale',src:['vaga','vp']}),
  P('vale_loriga','Vale Glaciário de Loriga','geossitio',-7.6550,40.3330,{d:'Vale glaciar que desce do planalto superior até à vila de Loriga, com os covões do Boleiro, do Meio, da Nave e da Areia.',acc:'Rota da Garganta de Loriga (difícil)',src:['vaga']}),
  P('cantaros','Cântaros (Magro, Gordo e Raso)','geossitio',-7.6020,40.3370,{alt:1928,d:'Cumes graníticos que fecham a cabeceira do vale do Zêzere. As paredes do Cântaro Magro veem-se de Covão d’Ametade.',acc:'Rota do Maciço Central',src:['vaga']}),
  P('vale_rossim','Vale do Rossim','praia',-7.6040,40.4040,{d:'Albufeira de altitude com praia fluvial, perto das Penhas Douradas. Início do trilho até à Nave da Mestra.',acc:'EN232 · Penhas Douradas',src:['vaga']}),
  P('mondego','Nascente do Mondego (Mondeguinho)','natureza',-7.5770,40.4250,{d:'Zona da nascente do rio Mondego, o maior rio que corre só em território português.',acc:'Estrada Gouveia – Penhas Douradas',src:['guia','edit']}),
  P('nasc_zezere','Nascente do Zêzere','natureza',-7.6000,40.3260,{d:'O Zêzere nasce junto aos Cântaros e desce pelo vale glaciar até Manteigas.',acc:'Zona dos Cântaros · a pé',src:['guia','edit']}),
  P('cabeca_velha','Cabeça da Velha','geossitio',-7.6880,40.4000,{d:'Formação granítica na Mata da Senhora do Desterro (Seia), com um percurso pedestre fácil de cerca de 2,2 km.',src:['geo']}),
  P('fragao_corvo','Miradouro do Fragão do Corvo','miradouro',-7.5680,40.4100,{d:'Miradouro nas Penhas Douradas sobre o vale de Manteigas. Percurso fácil de cerca de 1,8 km até à Casa Jones.',src:['geo']}),
  P('praia_loriga','Praia fluvial de Loriga','praia',-7.6900,40.3180,{d:'Praia fluvial na vila de Loriga, entre socalcos.',src:['edit']}),
  P('relva_reboleira','Praia fluvial da Relva da Reboleira','praia',-7.5160,40.4190,{d:'Praia fluvial junto à aldeia de Sameiro, no concelho de Manteigas.',src:['geo']}),
  P('caldeirao','Cascata do Caldeirão','cascata',-7.3560,40.5280,{d:'Cascata no percurso dos Passadiços do Mondego, entre a aldeia de Videmonte e a barragem do Caldeirão.',src:['vaga']}),
  P('canica','Cascatas da Caniça','cascata',-7.6640,40.3920,{d:'Quedas de água na Rota da Caniça (PR10 Seia), perto de Lapa dos Dinheiros, junto à formação Cornos do Diabo.',src:['vaga']}),
  /* aldeias */
  P('loriga','Loriga','aldeia',-7.6910,40.3210,{alt:770,d:'Vila de socalcos aos pés do vale glaciar de Loriga, com praia fluvial.',src:['vaga','edit']}),
  P('linhares','Linhares da Beira','aldeia',-7.4610,40.5410,{d:'Aldeia Histórica com castelo medieval, conhecida também pelo voo livre em parapente.',src:['edit']}),
  P('folgosinho','Folgosinho','aldeia',-7.5230,40.5060,{d:'Aldeia de montanha do concelho de Gouveia, com um pequeno castelo sobre um penedo.',src:['edit']}),
  P('alvoco','Alvoco da Serra','aldeia',-7.6800,40.2950,{d:'Aldeia de montanha do concelho de Seia, no vale da ribeira de Alvoco.',src:['edit']}),
  P('vide','Vide','aldeia',-7.7880,40.2820,{d:'Aldeia no sul do concelho de Seia, na encosta sudoeste da serra.',src:['edit']}),
  P('sameiro','Sameiro','aldeia',-7.5130,40.4180,{d:'Aldeia do concelho de Manteigas, junto à praia fluvial da Relva da Reboleira.',src:['geo']}),
  P('valezim','Valezim','aldeia',-7.7330,40.3700,{d:'Aldeia do concelho de Seia, na encosta ocidental da serra.',src:['edit']}),
  P('cabeca','Cabeça','aldeia',-7.7210,40.3000,{d:'Aldeia de montanha do concelho de Seia e ponto de partida da Rota da Levada até Loriga.',src:['vaga']}),
  P('lapa','Lapa dos Dinheiros','aldeia',-7.6630,40.3880,{d:'Aldeia do concelho de Seia e ponto de partida da Rota da Caniça (PR10).',src:['vaga']}),
  /* cultura e produtos */
  P('museu_pao','Museu do Pão','cultura',-7.7010,40.4240,{d:'Museu dedicado ao ciclo do pão, em Seia.',src:['guia','vp']}),
  P('cise','CISE — Centro de Interpretação da Serra da Estrela','cultura',-7.7090,40.4150,{d:'Centro de interpretação ambiental da serra, em Seia.',web:'https://www.cise.pt/',src:['cise']}),
  P('lanificios','Museu de Lanifícios','cultura',-7.5060,40.2770,{d:'Museu da indústria de lanifícios da Covilhã, ligado à Universidade da Beira Interior.',src:['edit']}),
  P('ecola','Ecolã — lanifícios','cultura',-7.5410,40.3990,{d:'Fábrica de lanifícios em Manteigas com visitas guiadas, referida nos percursos pedagógicos do Geopark.',src:['geo']}),
  P('bancas_torre','Bancas de produtos regionais na Torre','produtos',-7.6110,40.3222,{d:'Bancas no cume com queijo da serra, enchidos e sandes de presunto com queijo.',src:['timeout']}),
  /* comer e dormir (verificados) */
  P('varanda','Varanda da Estrela','comer',-7.5630,40.3185,{d:'Restaurante de cozinha regional nas Penhas da Saúde: queijo da serra, javali e arroz em tachos de barro.',addr:'R. Nave da Areia 5, Penhas da Saúde',tel:'+351963447873',telS:'963 447 873',web:'https://www.varandadaestrela.pt',ph:'restaur',phNote:'Foto ilustrativa',src:['varanda','lp']}),
  P('rest_cpd','Restaurante da Casa das Penhas Douradas','comer',-7.5880,40.4052,{d:'Restaurante do hotel Casa das Penhas Douradas, de linha contemporânea.',src:['lp']}),
  P('casa_pd','Casa das Penhas Douradas — Design Hotel & Spa','dormir',-7.5890,40.4045,{d:'Hotel de design com spa nas Penhas Douradas (Manteigas).',addr:'Penhas Douradas, 6260-200 Manteigas',src:['timeout']}),
  P('chalets','Chalés de montanha das Penhas da Saúde','dormir',-7.5610,40.3210,{d:'Chalés de madeira nas Penhas da Saúde, a cerca de 10 minutos da estância.',ph:'chalet',src:['wiki']}),
  /* mobilidade e emergência */
  P('park_torre','Estacionamento da Torre','parque',-7.6105,40.3228,{alt:1993,ph:'torrecume',cr:'getyourguide.com',d:'Estacionamento no cume, junto às cúpulas. Em dias de neve pode encher cedo.',src:['edit']}),
  P('park_est','Estacionamentos da estância (P1 e P2)','parque',-7.6085,40.3240,{d:'Parques assinalados no mapa oficial da estância, com acesso pela estrada da Torre.',src:['mapa']}),
  P('socorro','Primeiros socorros — Estância','emergencia',-7.6075,40.3236,{d:'O mapa oficial assinala um posto de primeiros socorros junto à entrada da estância.',src:['mapa']}),
  P('hosp_covilha','Hospital Pêro da Covilhã (ULS Cova da Beira)','emergencia',-7.4950,40.2690,{d:'Hospital de referência da vertente sul da serra.',tel:'112',telS:'Emergência 112',src:['edit']}),
  P('hosp_seia','Hospital de Seia (ULS da Guarda)','emergencia',-7.7040,40.4200,{d:'Hospital na vertente ocidental.',src:['edit']}),
  P('hosp_guarda','Hospital Sousa Martins (ULS da Guarda)','emergencia',-7.2650,40.5360,{d:'Hospital da cidade da Guarda.',src:['edit']})
];
/* trilhos — dados publicados (sem tracks GPS: não incluídos) */
const TRAILS=[
  {id:'javali',n:'Rotas do Javali e do Poço do Inferno',start:'Manteigas',lon:-7.5380,lat:40.4000,km:14,dur:'Poço do Inferno: ~2 h',dif:'Moderada',circ:'Circular',gain:null,hi:'Florestas de castanheiros, freixos e carvalhos; cascatas da Ribeira de Leandres; Poço do Inferno; vista sobre Manteigas.',note:'14 km no total (Javali 11,5 km + Poço do Inferno 2,5 km).',ph:'inferno',season:'all',src:['vaga']},
  {id:'pr6',n:'Rota do Vale Glaciar (PR6 Manteigas)',start:'Manteigas → Torre',lon:-7.5390,lat:40.3990,km:17,dur:null,dif:'Moderada',circ:'Linear',gain:null,hi:'Pastagens do vale glaciar, Covão d’Ametade, Cântaro Magro e Gordo, Covão Cimeiro, rio Zêzere.',season:'all',src:['vaga']},
  {id:'pr5',n:'Rota do Maciço Central (PR5 Manteigas)',start:'Covão d’Ametade',lon:-7.5880,lat:40.3290,km:12,dur:'~9 h',dif:'Difícil',circ:'Circular',gain:450,hi:'Cântaros Magro, Gordo e Raso; Lagoa dos Cântaros; Lagoa da Paixão; Salgadeiras; sempre acima dos 1.400 m.',note:'Sentido horário recomendado.',ph:'ametade',season:'verao',src:['vaga']},
  {id:'pr13',n:'Rota das Faias (PR13 Manteigas)',start:'Cruz das Jugadas (~7 km de Manteigas)',lon:-7.5180,lat:40.3900,km:5.5,dur:null,dif:'Fácil/Moderada',circ:'Circular',gain:null,hi:'Faial com cores de outono (melhor em novembro); vistas para o vale do Zêzere, Torre e Penhas Douradas.',season:'all',src:['vaga']},
  {id:'levada',n:'Rota da Levada (Cabeça – Loriga)',start:'Aldeia de Cabeça',lon:-7.7210,lat:40.3000,km:16,dur:null,dif:'Moderada',circ:'Circular',gain:null,hi:'Vale da ribeira de Loriga, moinhos, socalcos, cascata do Poço da Broca de Serapitel, marmitas de gigante.',note:'O regresso por estrada não está sinalizado; há um atalho de ~8 km com regresso de táxi.',season:'all',src:['vaga']},
  {id:'conchos',n:'Trilho do Covão dos Conchos',start:'Lagoa Comprida',lon:-7.6430,lat:40.3605,km:10,dur:null,dif:'Fácil',circ:'Ida e volta',gain:null,hi:'Covão dos Conchos acima dos 1.500 m e paisagem de alta montanha.',note:'5 km em cada sentido.',ph:'conchos',season:'verao',src:['vaga']},
  {id:'rossim',n:'Vale do Rossim – Nave da Mestra',start:'Praia fluvial do Vale do Rossim',lon:-7.6040,lat:40.4040,km:14,dur:null,dif:'Moderada',circ:'Circular',gain:null,hi:'Margem da albufeira, Vale das Éguas, fenda da Talisca da Mestra, penedo da Nave da Mestra, Casa do Juiz.',note:'Acima dos 1.500 m e sem sinalização.',season:'verao',src:['vaga']},
  {id:'loriga',n:'Rota da Garganta de Loriga',start:'Salgadeiras / Loriga (EN338 km 27)',lon:-7.6900,lat:40.3220,km:9,dur:null,dif:'Difícil',circ:'Linear',gain:null,hi:'Vale glaciar de Loriga, covões do Boleiro, do Meio, da Nave e da Areia, barragem do Covão do Meio.',note:'A fonte desaconselha de novembro a abril sem experiência de alta montanha.',season:'verao',winterWarn:true,src:['vaga']},
  {id:'mondego',n:'Passadiços do Mondego',start:'Videmonte / Barragem do Caldeirão',lon:-7.3950,lat:40.4990,km:12,dur:null,dif:'Moderada',circ:'Linear',gain:null,hi:'Vale do Mondego, geossítios, ruínas de moinhos e fábricas de lã, três pontes suspensas, Cascata do Caldeirão.',note:'12 km por sentido (24 km ida e volta).',season:'all',src:['vaga']},
  {id:'pr10',n:'Rota da Caniça (PR10 Seia)',start:'Igreja Matriz, Lapa dos Dinheiros',lon:-7.6630,lat:40.3880,km:7,dur:null,dif:'Moderada',circ:'Circular',gain:null,hi:'Souto da Lapa (carvalhal centenário), cascatas da Caniça, Cornos do Diabo, Buraco do Sumo.',season:'all',src:['vaga']},
  {id:'corvo',n:'Fragão do Corvo – Casa Jones',start:'Penhas Douradas',lon:-7.5680,lat:40.4100,km:1.8,dur:null,dif:'Fácil/Moderada',circ:'Linear',gain:null,hi:'Miradouro sobre o vale de Manteigas.',season:'all',src:['geo']},
  {id:'desterro',n:'Mata da Senhora do Desterro – Cabeça da Velha',start:'Senhora do Desterro (Seia)',lon:-7.6880,lat:40.4000,km:2.2,dur:null,dif:'Fácil',circ:'—',gain:null,hi:'Geossítio da Cabeça da Velha.',season:'all',src:['geo']}
];
/* estância — valores de referência do operador (não são estado operacional) */
const SKI={
  topo:1988,base:1851,desnivel:137,
  balizadas:[
    {n:'Torre',len:950,drop:132,d:'preta',id3d:'torre'},
    {n:'Estrela',len:850,drop:108,d:'vermelha',id3d:'covao'},
    {n:'Estádio',len:715,drop:95,d:'vermelha',id3d:'estadio'},
    {n:'Viriato',len:560,drop:80,d:'vermelha',snow:1,id3d:'viriato'},
    {n:'Lagoa',len:403,drop:71,d:'vermelha',snow:1,id3d:'lagoa'},
    {n:'Loriga',len:1664,drop:146,d:'azul',snow:1,id3d:'pan'},
    {n:'Vale',len:610,drop:72,d:'azul',id3d:'muro'},
    {n:'Cântaro',len:155,drop:22,d:'verde',snow:1,id3d:'ini'},
    {n:'Covão',len:229,drop:21,d:'verde',snow:1,id3d:'base'},
    {n:'Grifo',len:229,drop:21,d:'verde',note:'Consta da pesquisa do guia; não aparece no mapa enviado — a confirmar.'},
    {n:'Ligação Lagoa–Covão',len:150,drop:null,d:'azul',note:'Desnível publicado (146 m) é incoerente com 150 m de comprimento — a confirmar com o operador.'}],
  naturais:[{n:'Perdiz',len:610,drop:76,d:'vermelha'},{n:'Raposa',len:810,drop:80,d:'vermelha'},{n:'Truta',len:498,drop:55,d:'vermelha'},{n:'Javali',len:750,drop:92,d:'vermelha'},{n:'Lagartixa',len:550,drop:25,d:'azul'},{n:'Lontra',len:433,drop:85,d:'vermelha'},{n:'Corvo',len:750,drop:92,d:'vermelha'},{n:'Víbora',len:685,drop:51,d:'vermelha'},{n:'Milhafre',len:546,drop:97,d:'azul'}],
  snowpark:[{n:'Linha I',len:350,d:'verde'},{n:'Linha II',len:400,d:'azul'},{n:'Linha III',len:400,d:'vermelha'}],
  lifts:[{id:'L1',n:'Telecadeira Torre',tipo:'Telecadeira de 4 lugares',cap:2000,drop:146,serve:'Torre, Estrela, Estádio, Viriato, Loriga'},
    {id:'L2',n:'Teleski Lagoa',tipo:'Teleski de 1 lugar',cap:600,drop:71,serve:'Lagoa, Vale'},
    {id:'L3',n:'Teleski Covão',tipo:'Teleski de 1 lugar',cap:350,drop:21,serve:'Covão'},
    {id:'L4',n:'Tapete Cântaro',tipo:'Tapete rolante',cap:1200,drop:15,serve:'Cântaro'}]
};
const DIFN={verde:'Muito fácil',azul:'Fácil',vermelha:'Difícil',preta:'Muito difícil'};
const DIFS={verde:'●',azul:'■',vermelha:'▲',preta:'◆'};
const ROAD_SEGS=[
  {id:'cov_pen',n:'Covilhã → Penhas da Saúde',via:'EN339',route:'covilha'},
  {id:'pen_torre',n:'Penhas da Saúde → Torre',via:'EN339',high:1},
  {id:'seia_torre',n:'Seia → Sabugueiro → Torre',via:'EN339',route:'seia',high:1},
  {id:'mant_torre',n:'Manteigas → Torre',via:'EN338 (vale do Zêzere)',route:'manteigas',high:1},
  {id:'lor_torre',n:'Loriga → planalto',via:'estrada de montanha',high:1},
  {id:'gou_pd',n:'Gouveia → Penhas Douradas',via:'EN232'}
];
const WX_LOC=[['torre','Torre',40.3217,-7.6122,1993],['estancia','Estância (base)',40.3236,-7.6080,1851],['penhas','Penhas da Saúde',40.3197,-7.5650,1500],['manteigas','Manteigas',40.4010,-7.5380,750],['seia','Seia',40.4180,-7.7010,530],['covilha','Covilhã',40.2810,-7.5040,700]];
const ATIV={
  inverno:[
    {id:'ski',e:'⛷',n:'Ski e snowboard',d:'18 pistas no mapa oficial (9 balizadas e 9 naturais) e 4 meios mecânicos, entre 1.851 e 1.988 m.',where:['g:estancia'],go:'ski'},
    {id:'snowpark',e:'🏂',n:'Snowpark',d:'Três linhas: I (350 m, muito fácil), II (400 m, fácil) e III (400 m, difícil). Capacete aconselhado.',where:['g:estancia'],go:'ski'},
    {id:'trenos',e:'🛷',n:'Trenós',d:'O mapa oficial assinala uma entrada de trenós separada das pistas, junto ao cume.',where:['g:estancia'],exp:'trenos'},
    {id:'raquetes',e:'🥾',n:'Raquetes de neve',d:'Caminhadas na neve no planalto. Só com guia ou experiência de montanha.',where:['g:torre'],exp:'raquetes'},
    {id:'foto',e:'📸',n:'Fotografia de inverno',d:'Lagoa Comprida, Covão dos Conchos e Torre com neve.',where:['x:lagoa_comprida','x:covao_conchos','g:torre']},
    {id:'cultura',e:'🏛',n:'Museus e cultura',d:'Museu do Pão e CISE em Seia, Museu de Lanifícios na Covilhã.',where:['x:museu_pao','x:cise','x:lanificios']}],
  verao:[
    {id:'caminhada',e:'🥾',n:'Caminhadas',d:'Cerca de 375 km de trilhos marcados no terreno, de vários níveis de dificuldade.',where:['x:covao_ametade','x:lagoa_comprida'],go:'trilhos',src:'vp'},
    {id:'btt',e:'🚵',n:'BTT e ciclismo de estrada',d:'A subida à Torre pela EN339 é uma das estradas mais altas de Portugal continental. No Bike Park há trilhos com shuttle.',where:['g:torre','g:covilha'],exp:'btt'},
    {id:'trail',e:'🏃',n:'Trail running',d:'Percursos exigentes como a Rota do Maciço Central (12 km, ~450 m de subida).',where:['x:covao_ametade']},
    {id:'praias',e:'🏖',n:'Praias fluviais',d:'Vale do Rossim, Loriga e Relva da Reboleira (Sameiro).',where:['x:vale_rossim','x:praia_loriga','x:relva_reboleira']},
    {id:'aves',e:'🦅',n:'Observação de aves',d:'A Torre é referida como local de observação de aves de montanha.',where:['g:torre'],src:'bird'},
    {id:'astro',e:'🌌',n:'Observação astronómica',d:'O planalto superior, longe das luzes das cidades, é procurado para observar o céu.',where:['g:torre'],exp:'estrelas'},
    {id:'foto',e:'📸',n:'Fotografia de natureza',d:'Miradouros, cascatas e geossítios glaciares.',where:['x:fragao_corvo','x:poco_inferno','x:cantaros']},
    {id:'escalada',e:'🧗',n:'Escalada',d:'Apenas em locais e períodos autorizados pelo Parque Natural. Consulta o ICNF antes de ir.',where:[],src:'icnf'},
    {id:'cavalo',e:'🐎',n:'Passeios a cavalo',d:'Ainda não há operadores verificados na app.',where:[]},
    {id:'cultura',e:'🏛',n:'Museus e cultura',d:'Museu do Pão, CISE, Museu de Lanifícios e Ecolã.',where:['x:museu_pao','x:cise','x:lanificios','x:ecola']}]
};
const FACTS=[['89.132 ha','Parque Natural da Serra da Estrela','guia'],['375 km','de trilhos marcados no terreno','vp'],['9','municípios do Geopark Estrela (desde 2020)','vp'],['1.993 m','Torre, ponto mais alto de Portugal continental','edit']];
const GASTRO=[['🧀','Queijo Serra da Estrela DOP','Queijo de ovelha amanteigado, o símbolo da serra.'],['🐐','Cabrito e borrego','Assados à serrana, sobretudo no inverno.'],['🐟','Truta','Clássico dos restaurantes de Manteigas.'],['🌭','Enchidos','Morcela, chouriça e farinheira das aldeias de montanha.']];
/* índice */
const byId={};POIS.forEach(p=>byId['x:'+p.id]=p);TRAILS.forEach(t=>{t.cat='trilho';t.q='aprox';t.upd=UPD;byId['t:'+t.id]=t;});
window.SE={UPD,SRC,CATS,POIS,TRAILS,SKI,DIFN,DIFS,ROAD_SEGS,WX_LOC,ATIV,FACTS,GASTRO,byId};
})();
