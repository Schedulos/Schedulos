function LogoMark({ size = 28, star = true, anim = false, className = "" }) {
  return /* @__PURE__ */ React.createElement("svg", { viewBox: "268 226 396 282", height: size, width: size * 396 / 282, className, "aria-label": "Estrela 360", role: "img", style: { display: "block", flex: "none", overflow: "visible" } }, /* @__PURE__ */ React.createElement("path", { d: "M325 502H304Q272 502 281 468L367 340Q390 314 413 336L432 364L498 359Z", fill: "#38BDF8" }), /* @__PURE__ */ React.createElement("path", { d: "M409 502L506 357L512 293Q516 285 523 293L646 462Q662 502 622 502Z", fill: "#38BDF8" }), /* @__PURE__ */ React.createElement("path", { d: "M435 367L415 401", stroke: "#0B0E11", strokeWidth: "9", strokeLinecap: "round", fill: "none" }), star && /* @__PURE__ */ React.createElement("path", { className: anim ? "logo-star" : "", style: { transformOrigin: "515px 256px" }, d: "M515 235l6.200 13.200 14.300 1.700-10.600 9.800 2.800 14.200L515 266.600l-12.700 7.300 2.800-14.200-10.600-9.800 14.300-1.700z", fill: "#F59E0B", stroke: "#F59E0B", strokeWidth: "3", strokeLinejoin: "round" }));
}
function Logo({ size = 30, word = true, tag, className = "" }) {
  return /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2.5 " + className }, /* @__PURE__ */ React.createElement(LogoMark, { size }), word && /* @__PURE__ */ React.createElement("div", { className: "leading-none" }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--fu),Inter,system-ui,sans-serif", fontWeight: 800, letterSpacing: ".02em", fontSize: size * 0.5, lineHeight: 0.95, color: "#F4F7FA" } }, "ESTRELA", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", { style: { letterSpacing: ".04em" } }, "360")), tag && /* @__PURE__ */ React.createElement("div", { className: "mono text-[8px] tracking-[.2em] uppercase text-[#9AA6B2] mt-1" }, tag)));
}
const { useState, useEffect, useRef, useMemo, useCallback } = React;
const E = window.EST;
const { GEO, alt, hav, PLACES, PEAKS, WATER, ESTANCIA, ROADS, ROUTES } = E;
const eur = (n) => n.toFixed(2).replace(".", ",") + " €";
const eur0 = (n) => (Math.round(n * 100) % 100 === 0 ? String(Math.round(n)) : n.toFixed(2).replace(".", ",")) + " €";
const num = (n) => Math.round(n).toLocaleString("pt-PT");
const pad = (n) => String(n).padStart(2, "0");
const DC = { verde: "#2ecc71", azul: "#3b9cff", vermelha: "#ff4d5e", preta: "#111827" };
const DN = { verde: "Verde", azul: "Azul", vermelha: "Vermelha", preta: "Preta" };
const ST = { open: { t: "Aberto", c: "#2DD4BF" }, cond: { t: "Condicionado", c: "#F59E0B" }, closed: { t: "Fechado", c: "#f87171" }, unknown: { t: "Sem dados", c: "#9AA6B2" } };
const dv = (v) => v == null || v === "" ? "—" : v;
function useNow(ms) {
  const [n, setN] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setN(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return n;
}
function routeKm(id) {
  const R = ROUTES[id];
  if (!R) return null;
  let km = 0;
  R.roads.forEach(([rid, a, b]) => {
    const pts = ROADS.find((r) => r.id === rid).pts;
    const lo = Math.min(a, b), hi = Math.max(a, b);
    for (let i = lo; i < hi; i++) km += hav(pts[i], pts[i + 1]);
  });
  return km * 1.18;
}
const PISTAS = {
  ini: { w: "Pista do Cântaro", s: "Skills Park · Iniciação", diff: "verde", lift: "L4", len: 155, drop: 22, tw: "Pista muito fácil e larga junto ao Chalé e à escola de ski, servida pelo tapete do Cântaro. Ideal para as primeiras descidas.", ts: "Circuito de skills para principiantes e crianças, ao lado do aluguer de BTT." },
  base: { w: "Pista do Covão", s: "Trilho Base Flow", diff: "verde", lift: "L3", len: 229, drop: 21, tw: "Pista muito fácil, com canhões de neve, servida pelo teleski do Covão.", ts: "Trilho flow de regresso à base, sem obstáculos técnicos." },
  lagoa: { w: "Pista da Lagoa", s: "Flow da Lagoa", diff: "vermelha", lift: "L2", len: 403, drop: 71, tw: "Pista difícil servida pelo teleski da Lagoa, com canhões de neve.", ts: "Flow trail com curvas relevadas e pequenos saltos. Acesso por shuttle." },
  pan: { w: "Pista de Loriga", s: "Panorâmica Trail", diff: "azul", lift: "L1", len: 1664, drop: 146, tw: "A pista mais longa da estância: 1,6 km de descida fácil em travessia, do cume até à base.", ts: "Travessia panorâmica desde o cume — a mais fotogénica do bike park." },
  viriato: { w: "Pista do Viriato", s: "Viriato Trail", diff: "vermelha", lift: "L1", len: 560, drop: 80, tw: "Descida difícil pelo lado oeste do cume, com canhões de neve.", ts: "Trilho técnico pelo lado oeste do cume." },
  torre: { w: "Pista da Torre", s: "Descida da Torre", diff: "preta", lift: "L1", len: 950, drop: 132, tw: "A pista mais exigente: muito difícil e muito exposta, a primeira a ser condicionada pelo vento.", ts: "Descida rápida e exposta, com troços de granito. Só para experientes." },
  estadio: { w: "Pista do Estádio", s: "Estádio Enduro", diff: "vermelha", lift: "L1", len: 715, drop: 95, tw: "Pista difícil de pendente regular, ótima para carving.", ts: "Enduro técnico com rocha e curvas apertadas." },
  covao: { w: "Pista da Estrela", s: "Estrela Rocky", diff: "vermelha", lift: "L1", len: 850, drop: 108, tw: "Pista difícil servida pela telecadeira, com ótimas vistas para a base.", ts: "Trilho rochoso na vertente da Estrela." },
  muro: { w: "Pista do Vale", s: "Vale Flow", diff: "azul", lift: "L2", len: 610, drop: 72, tw: "Pista fácil de comprimento médio, servida pelo teleski da Lagoa.", ts: "Linha flow fácil pelo vale, sem saltos." }
};
const LIFTS = {
  L1: { w: "L1 · Telecadeira da Torre", s: "L1 · Teleférico Panorâmico", tipo: "Telecadeira de 4 lugares · 2.000 pax/h · 146 m", tipoS: "Telecadeira panorâmica (leva bikes)", desc: "Acesso principal ao cume e às pistas altas.", descS: "Sobe até ao cume da Torre — vistas de 360° e acesso ao bike park.", emoji: "🚡", windLimit: 60 },
  L2: { w: "L2 · Teleski da Lagoa", s: "L2 · Shuttle Bike Lagoa", tipo: "Teleski · 600 pax/h · 71 m", tipoS: "Shuttle 4×4 com reboque", desc: "Serve a Pista da Lagoa e a Pista do Vale.", descS: "Shuttle para o topo do Flow da Lagoa.", emoji: "🎿", windLimit: 70 },
  L3: { w: "L3 · Teleski do Covão", s: "L3 · Shuttle Bike Covão", tipo: "Teleski · 350 pax/h · 21 m", tipoS: "Shuttle 4×4 com reboque", desc: "Serve a Pista do Covão, mais abrigada.", descS: "Shuttle para o Covão Rocky.", emoji: "🎿", windLimit: 70 },
  L4: { w: "L4 · Tapete do Cântaro", s: "L4 · Tapete Skills Kids", tipo: "Tapete rolante · 1.200 pax/h · 15 m", tipoS: "Tapete rolante", desc: "Junto à base e à escola de ski — serve a Pista do Cântaro.", descS: "Tapete para o skills park das crianças.", emoji: "🧒", windLimit: 90 }
};
const POIS = {
  base: { w: "Base · Chalé de Montanha", alt: "1.851 m", emoji: "🏠", desc: "O ponto de partida: bilheteiras, aluguer de equipamento, cafetaria/restaurante, primeiros socorros e escola de ski.", descS: "Ponto de partida do verão: bilheteiras, aluguer de BTT, cafetaria/restaurante, primeiros socorros e escola de bike.", tags: ["🎟 Bilheteiras", "🎿 Aluguer", "☕ Cafetaria / Restaurante", "⛑ Primeiros socorros", "🧑‍🏫 Escola"] },
  summit: { w: "Cume · Torre", alt: "1.993 m", emoji: "🗼", desc: "O ponto mais alto de Portugal continental. Marcado pelas icónicas cúpulas dos radares. Restaurante panorâmico e loja.", descS: "O ponto mais alto de Portugal continental, com miradouro 360°, restaurante panorâmico e loja.", tags: ["🍽 Restaurante panorâmico", "🛍 Loja", "📷 Miradouro", "🛰 Cúpulas / radares"] },
  p1: { w: "Estacionamento P1", alt: "EN339", emoji: "🅿️", desc: "Parque principal, acesso pela EN339. Chega cedo nos fins de semana de neve.", descS: "Parque principal, acesso pela EN339.", tags: ["🛣 EN339"] },
  p2: { w: "Estacionamento P2", alt: "EN339", emoji: "🅿️", desc: "Parque secundário, a poucos minutos a pé da base.", descS: "Parque secundário junto à base.", tags: ["🛣 EN339", "🚶 5 min a pé"] },
  park: { w: "Snowpark (sazonal)", w2: "Pump Track & Dirt Jumps", alt: "zona central", emoji: "🏂", desc: "Zona de freestyle com saltos e rails. Abre consoante a neve e o vento.", descS: "No verão, converte-se em pump track e dirt jumps.", tags: ["🏂 Saltos", "〰 Rails", "🎶 Sessões de fim de semana"] },
  trenos: { w: "Zona de Trenós", alt: "entrada de trenós", emoji: "🛷", desc: "Zona própria para trenós e famílias, separada das pistas de ski.", descS: "Zona de recreio para famílias.", tags: ["👨‍👩‍👧 Famílias", "🛷 Aluguer de trenós"] },
  en339: { w: "EN339 · acesso à estância", alt: "estrada", emoji: "🛣", desc: "Estrada nacional que liga a Covilhã e Penhas da Saúde à Torre. No inverno, leva correntes e confirma o estado da estrada.", descS: "Estrada nacional que liga a Covilhã e Penhas da Saúde à Torre.", tags: ["🔗 Correntes no inverno"] },
  estradatorre: { w: "Estrada da Torre", alt: "estrada", emoji: "🛣", desc: "Acesso rodoviário ao cume da Torre, sujeito a condicionamentos com neve ou gelo.", descS: "Acesso rodoviário ao cume da Torre.", tags: ["⚠ Condicionada com neve"] }
};
const STAYS = {
  hostel: { w: "HI Serra da Estrela · Pousada de Juventude", cat: "dormir", emoji: "🛏", where: "Penhas da Saúde", desc: "Opção económica junto à estância, em Penhas da Saúde.", q: "Pousada de Juventude Serra da Estrela Penhas da Saúde", short: "Pousada Juventude" },
  pousada: { w: "Pousada da Serra da Estrela", cat: "dormir", emoji: "🏨", where: "Penhas da Saúde · EN339", desc: "Hotel histórico com piscinas interior e exterior e vistas panorâmicas; cerca de 91 quartos.", q: "Pousada da Serra da Estrela Penhas da Saúde", short: "Pousada Serra Estrela" },
  hotelserra: { w: "Hotel Serra da Estrela", cat: "dormir", emoji: "🏨", where: "Penhas da Saúde · EN339", desc: "Hotel na estância das Penhas da Saúde, com restaurante Nave da Areia.", q: "Hotel Serra da Estrela Penhas da Saúde", short: "Hotel Serra da Estrela" },
  nave: { w: "Restaurante Nave da Areia", cat: "comer", emoji: "🍽", where: "Hotel Serra da Estrela · EN339", desc: "Cozinha regional à carta ou buffet: queijo da serra, truta à moda de Manteigas, cabrito assado à serrana e papas de carolo.", q: "Restaurante Nave da Areia Penhas da Saúde", short: "Nave da Areia" },
  carqueijais: { w: "Hotel dos Carqueijais", cat: "dormir", emoji: "🏨", where: "EN339 · Covilhã", desc: "Hotel na estrada para a Torre.", q: "Hotel dos Carqueijais Covilhã", short: "H. Carqueijais" },
  vilagale: { w: "Vila Galé Collection Serra da Estrela", cat: "dormir", emoji: "🏨", where: "Manteigas · Fonte Santa", desc: "Hotel no vale do Zêzere, em Manteigas — boa base para quem chega pelo lado norte.", q: "Vila Galé Collection Serra da Estrela Manteigas", short: "Vila Galé · Manteigas" }
};
const PLACE_INFO = {
  covilha: "Cidade-porta da serra, com ruas em socalcos e a antiga indústria de lanifícios. Ponto de partida mais comum para a Torre pela EN339.",
  guarda: "A cidade mais alta de Portugal, na vertente nordeste da serra. Liga à estância por Manteigas.",
  seia: "Vila do lado oeste da serra, famosa pelo queijo Serra da Estrela. Sobe à Torre pela EN339, via Sabugueiro.",
  gouveia: "Vila a norte da serra, na entrada do vale do Mondego.",
  manteigas: "No coração da serra, junto ao vale glaciar do Zêzere. Boa base para trilhos e termas.",
  belmonte: "Vila na Cova da Beira, a sudeste da serra.",
  celorico: "Vila no norte do território do Parque, na EN17.",
  fornos: "Vila no norte da serra, junto ao Mondego.",
  oliveira: "Vila a oeste da serra, no vale do Alva.",
  unhais: "Aldeia de montanha e antiga estância termal, a sul da Torre.",
  sabugueiro: "Uma das aldeias mais altas de Portugal, no caminho da Torre para Seia.",
  penhassaude: "Estância de montanha a 1.500 m, na EN339. Concentra hotéis e restaurantes a poucos km da estância de ski.",
  penhasdouradas: "Planalto a cerca de 1.500 m, entre Manteigas e a Torre.",
  torre: "O ponto mais alto de Portugal continental (1.993 m), com as cúpulas dos radares.",
  cmagro: "Cântaro Magro: um dos cumes granitóides mais icónicos da serra.",
  cgordo: "Cântaro Gordo: cume vizinho do Cântaro Magro.",
  lagoa: "Lagoa glaciar a cerca de 1.600 m, uma das imagens-postal da serra.",
  covao: "Covão d'Ametade: vale glaciar com acesso por estrada desde Manteigas.",
  estancia: "Estância de Ski da Serra da Estrela, na Torre: 1.851 m (base) a 1.988 m (topo)."
};
const ROAD_INFO = { en339: "Liga a Covilhã a Seia pela Torre, passando por Penhas da Saúde e Sabugueiro. É o eixo principal de acesso à estância.", penhas: "Estrada que liga Manteigas a Penhas Douradas e à zona da Torre.", covaoRd: "Acesso ao Covão d'Ametade a partir de Manteigas.", n232: "Liga Manteigas à Guarda, pela vertente nordeste.", en17: "Eixo oeste–norte: Oliveira do Hospital, Seia, Gouveia e Celorico da Beira.", a23: "Autoestrada Covilhã – Belmonte – Guarda.", a25: "Autoestrada a norte da serra, na zona de Celorico da Beira e Guarda.", unhaisRd: "Liga a Covilhã a Unhais da Serra.", belmonteRd: "Liga a Covilhã a Belmonte." };
const SC = {
  sol: { l: "Dia de sol", ls: "Dia de sol", i: "☀️", temp: -2, tempS: 19, wind: 16, windS: 12, snow: 85, uv: 7, vis: "Excelente", lifts: {}, pistas: {}, park: "open", q: { L1: 9, L2: 4, L3: 3, L4: 2 }, occ: { p1: 78, p2: 55 }, flake: 0.15 },
  vento: { l: "Vento forte", ls: "Vento forte", i: "💨", temp: -6, tempS: 12, wind: 64, windS: 58, snow: 80, uv: 6, vis: "Boa", lifts: { L1: "cond" }, pistas: { torre: "closed", viriato: "cond" }, park: "cond", q: { L1: 0, L2: 7, L3: 5, L4: 3 }, occ: { p1: 62, p2: 40 }, flake: 0.4 },
  nevao: { l: "Nevão", ls: "Nevoeiro", i: "🌨", temp: -5, tempS: 9, wind: 32, windS: 20, snow: 112, uv: 2, vis: "Reduzida", lifts: {}, pistas: { torre: "cond", viriato: "cond" }, park: "open", q: { L1: 5, L2: 3, L3: 2, L4: 1 }, occ: { p1: 90, p2: 72 }, flake: 1 },
  temporal: { l: "Temporal", ls: "Temporal", i: "⛈", temp: -8, tempS: 8, wind: 88, windS: 74, snow: 95, uv: 1, vis: "Muito baixa", lifts: { L1: "closed", L2: "closed", L3: "cond" }, pistas: {}, park: "closed", q: { L1: 0, L2: 0, L3: 0, L4: 1 }, occ: { p1: 25, p2: 12 }, flake: 0.8 }
};
function computeStatus(k, demo, ov) {
  ov = ov || {};
  const sc = SC[k];
  const lifts = {}, pistas = {};
  if (demo === void 0) demo = true;
  Object.keys(LIFTS).forEach((id) => lifts[id] = ov["l:" + id] || (demo ? sc.lifts[id] || "open" : "unknown"));
  Object.keys(PISTAS).forEach((id) => {
    pistas[id] = ov["p:" + id] || (demo ? sc.pistas[id] || lifts[PISTAS[id].lift] : ov["l:" + PISTAS[id].lift] === "closed" ? "closed" : "unknown");
  });
  return { lifts, pistas, park: demo ? sc.park : "unknown" };
}
const TICKETS = {
  inverno: [
    { id: "day", n: "Passe Diário", p: 30, d: "Todos os meios · 1 dia", perks: ["Telecadeira + telesquis", "Válido na data escolhida"] },
    { id: "weekend", n: "Fim de Semana", p: 44, d: "Sábado + Domingo", perks: ["2 dias consecutivos", "Poupas ~12% vs. diário"] },
    { id: "season", n: "Sócio da Montanha", p: 189, d: "Passe de Época 26/27", perks: ["Acesso ilimitado à época", "Pontos a dobrar", "10% em extras e experiências"], star: true }
  ],
  verao: [
    { id: "day", n: "Panorâmico + Bike Park", p: 24, d: "Teleférico + shuttles · 1 dia", perks: ["Subidas ilimitadas no dia", "Trilhos BTT e pedestres"] },
    { id: "weekend", n: "Fim de Semana Trilhos", p: 40, d: "Sábado + Domingo", perks: ["2 dias consecutivos", "Inclui mapa de trilhos"] },
    { id: "season", n: "Sócio da Montanha · Verão", p: 79, d: "Passe de Verão", perks: ["Acesso ilimitado ao verão", "Pontos a dobrar", "10% em extras e experiências"], star: true }
  ]
};
const ADDONS = {
  inverno: [{ id: "fast", n: "Fast-Track", p: 8, i: "⚡", d: "Fila prioritária na telecadeira" }, { id: "seguro", n: "Seguro de neve", p: 3.5, i: "🛡", d: "Assistência e transporte de emergência" }, { id: "aluguer", n: "Aluguer ski / snowboard", p: 24, i: "🎿", d: "Material completo + botas" }, { id: "aula", n: "Aula de ski (1h)", p: 38, i: "🧑‍🏫", d: "Escola de ski, grupo reduzido" }, { id: "parking", n: "Estacionamento P1 reservado", p: 4, i: "🅿️", d: "Lugar garantido até às 11h" }],
  verao: [{ id: "fast", n: "Fast-Track Teleférico", p: 5, i: "⚡", d: "Entrada prioritária" }, { id: "seguro", n: "Seguro outdoor", p: 3, i: "🛡", d: "Assistência em trilhos" }, { id: "aluguer", n: "Aluguer de BTT", p: 38, i: "🚵", d: "BTT de enduro + capacete" }, { id: "aula", n: "Guia de trilhos (2h)", p: 18, i: "🧭", d: "Guia local, grupo reduzido" }, { id: "parking", n: "Estacionamento P1 reservado", p: 4, i: "🅿️", d: "Lugar garantido até às 11h" }]
};
const EXPERIENCES = {
  inverno: [
    { id: "raquetes", ph: "snow", n: "Raquetes de neve ao nascer do sol", p: 45, dur: "3 h", tag: "Aventura", art: "dawn", d: "Caminhada guiada pelo planalto com chocolate quente no fim." },
    { id: "estrelas", ph: "radar", n: "Noite de Estrelas na Torre", p: 28, dur: "2 h", tag: "Noite", art: "stars", d: "Observação do céu com guia, longe das luzes." },
    { id: "privada", ph: "ski", n: "Aula privada 1:1", p: 65, dur: "1 h", tag: "Aprender", art: "peak", d: "Um instrutor só para ti, no teu ritmo." },
    { id: "cabrito", ph: "restaur", n: "Jantar de cabrito na Nave da Areia", p: 38, dur: "2 h", tag: "Sabores", art: "fire", d: "Cabrito assado à serrana e queijo da serra, com parceiros locais." },
    { id: "trenos", ph: "limpa", n: "Trenós em família", p: 12, dur: "1 h", tag: "Família", art: "snow", d: "Aluguer de trenós e acesso à zona de trenós." },
    { id: "safari", ph: "jeep", n: "Safari 4×4 na neve", p: 55, dur: "2,5 h", tag: "Exclusivo", art: "aurora", d: "Passeio de Land Rover pela serra com paragens nos miradouros e chá quente." }
  ],
  verao: [
    { id: "trilho", ph: "estrada", n: "Trilho guiado ao nascer do sol", p: 30, dur: "3 h", tag: "Aventura", art: "dawn", d: "Subida guiada ao cume com pequeno-almoço de montanha." },
    { id: "estrelas", ph: "radar", n: "Noite de Estrelas na Torre", p: 28, dur: "2 h", tag: "Noite", art: "stars", d: "Observação do céu com guia, longe das luzes." },
    { id: "btt", ph: "ciclista", n: "Aula de BTT no Bike Park", p: 40, dur: "2 h", tag: "Aprender", art: "peak", d: "Técnica, travagem e curvas com instrutor." },
    { id: "queijo", ph: "chalet", n: "Rota do Queijo Serra da Estrela", p: 22, dur: "2 h", tag: "Sabores", art: "fire", d: "Visita a uma queijaria e prova de queijo da serra." },
    { id: "piquenique", ph: "mirante", n: "Piquenique panorâmico no cume", p: 26, dur: "1,5 h", tag: "Família", art: "snow", d: "Cesto de piquenique com vista de 360°." },
    { id: "trail", ph: "ciclista", n: "Trail running Torre – Covão", p: 34, dur: "3 h", tag: "Desporto", art: "aurora", d: "Percurso guiado com apoio e abastecimento." }
  ]
};
const CAMPS = {
  inverno: [
    { id: "early", n: "Early Bird Época", big: "−20%", sub: "Passe de Época 26/27", d: "Garante o teu passe de sócio antes de 15 dez.", until: /* @__PURE__ */ new Date("2026-12-15T23:59:00"), art: "aurora", cta: "Aplicar no passe", code: "EARLY20" },
    { id: "familia", n: "Família na Neve", big: "−25%", sub: "4 ou mais pessoas", d: "Passes diários em grupo a partir de 4 pessoas.", until: null, art: "snow", cta: "Montar grupo" },
    { id: "quinta", n: "Quinta-feira Azul", big: "−30%", sub: "Passe diário à quinta", d: "Menos filas, mais neve, melhor preço.", until: null, art: "dawn", cta: "Escolher quinta" },
    { id: "pack", n: "Pack Primeira Neve", big: "−12 €", sub: "Aluguer + Aula", d: "Material e aula de ski com desconto.", until: null, art: "peak", cta: "Aplicar pack" }
  ],
  verao: [
    { id: "early", n: "Passe de Verão", big: "−20%", sub: "Sócio da Montanha · Verão", d: "Subidas ilimitadas durante todo o verão.", until: /* @__PURE__ */ new Date("2027-06-15T23:59:00"), art: "aurora", cta: "Aplicar no passe", code: "EARLY20" },
    { id: "familia", n: "Verão em Família", big: "−25%", sub: "4 ou mais pessoas", d: "Teleférico e trilhos para toda a família.", until: null, art: "snow", cta: "Montar grupo" },
    { id: "quinta", n: "Quinta Trilhos", big: "−30%", sub: "Passe diário à quinta", d: "Os trilhos mais calmos da semana.", until: null, art: "dawn", cta: "Escolher quinta" },
    { id: "pack", n: "Pack BTT", big: "−12 €", sub: "Aluguer + Guia", d: "BTT e guia de trilhos com desconto.", until: null, art: "peak", cta: "Aplicar pack" }
  ]
};
const REWARDS = [{ id: "r1", n: "Café no Chalé", nS: "Café no Chalé", c: 80, i: "☕" }, { id: "r2", n: "Chocolate quente no Chalé", nS: "Limonada fresca no Chalé", c: 120, i: "🍫" }, { id: "r3", n: "10% no aluguer de equipamento", nS: "10% no aluguer de BTT", c: 400, i: "🎿" }, { id: "r4", n: "15% na loja da Torre", nS: "15% na loja da Torre", c: 600, i: "🛍" }, { id: "r5", n: "Aula de grupo oferta", nS: "Guia de trilhos oferta", c: 1500, i: "🏅" }];
const LEVELS = [{ n: "Neve", min: 0 }, { n: "Granito", min: 500 }, { n: "Cume", min: 1500 }];
const EVENTS = {
  inverno: [{ d: "26 dez", n: "Abertura prevista da época", t: "Dia inteiro", i: "🎿" }, { d: "31 dez", n: "Descida de tochas na Torre", t: "18:30", i: "🔥" }, { d: "18 jan", n: "Sessão de snowpark com DJ", t: "14:00", i: "🎧" }, { d: "14 fev", n: "Noite romântica de estrelas", t: "21:00", i: "✨" }],
  verao: [{ d: "20 jun", n: "Abertura do Bike Park", t: "09:00", i: "🚵" }, { d: "12 jul", n: "Trail da Torre", t: "07:30", i: "🏃" }, { d: "8 ago", n: "Chuva de Perseidas na Torre", t: "22:00", i: "🌠" }, { d: "5 set", n: "Festival do Queijo", t: "11:00", i: "🧀" }]
};
const TODS = [["manha", "🌅", "Manhã"], ["dia", "☀️", "Dia"], ["poente", "🌇", "Poente"], ["noite", "🌙", "Noite"]];
function nextThursday() {
  const d = /* @__PURE__ */ new Date();
  let k = (4 - d.getDay() + 7) % 7;
  if (k === 0) k = 0;
  return k;
}
function calcCart(season, cart, passes, code) {
  const tk = TICKETS[season], ad = ADDONS[season], ex = EXPERIENCES[season];
  const lines = [], disc = [];
  const t = tk.find((x) => x.id === cart.ticket);
  const q = t && t.id !== "season" ? cart.qty : 1;
  let tt = 0;
  if (t) {
    tt = t.p * q;
    lines.push({ k: "t", n: `${t.n}${q > 1 ? " × " + q : ""}`, p: tt });
  }
  let extrasSum = 0;
  ad.forEach((a) => {
    if (cart.addons[a.id]) {
      lines.push({ k: a.id, n: a.n, p: a.p });
      extrasSum += a.p;
    }
  });
  ex.forEach((x) => {
    if (cart.exps && cart.exps[x.id]) {
      lines.push({ k: "x" + x.id, n: x.n, p: x.p * (cart.exps[x.id] || 1), x: 1 });
      extrasSum += x.p * (cart.exps[x.id] || 1);
    }
  });
  const now = /* @__PURE__ */ new Date();
  if (t && t.id === "season" && now < CAMPS[season][0].until) disc.push({ k: "early", n: "Early Bird −20%", p: -tt * 0.2 });
  if (t && t.id !== "season" && q >= 4) disc.push({ k: "familia", n: "Família −25%", p: -tt * 0.25 });
  if (t && t.id === "day") {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() + cart.date);
    if (d.getDay() === 4) disc.push({ k: "quinta", n: "Quinta-feira −30%", p: -tt * 0.3 });
  }
  if (cart.addons.aluguer && cart.addons.aula) disc.push({ k: "pack", n: season === "inverno" ? "Pack Primeira Neve" : "Pack BTT", p: -12 });
  const socio = passes.some((p) => p.id && p.name.includes("Sócio")) || t && t.id === "season";
  if (socio && extrasSum > 0) disc.push({ k: "socio", n: "Sócio −10% em extras", p: -extrasSum * 0.1 });
  let sub = lines.reduce((s, l) => s + l.p, 0) + disc.reduce((s, d) => s + d.p, 0);
  if (code === "SERRA10" && sub > 0) disc.push({ k: "code", n: "Código SERRA10 −10%", p: -sub * 0.1 });
  const total = Math.max(0, lines.reduce((s, l) => s + l.p, 0) + disc.reduce((s, d) => s + d.p, 0));
  return { lines, disc, total, count: lines.length };
}
const ART = {
  aurora: ["#0b1d3a", "#1b6b8a", "#7cf0c8"],
  dawn: ["#2b2a5a", "#e0766f", "#ffd9a0"],
  stars: ["#04060f", "#1a1f4a", "#6c63c9"],
  peak: ["#102a4c", "#3b7bbf", "#cfe6ff"],
  fire: ["#2a0d0d", "#b2432a", "#ffb36b"],
  snow: ["#17324f", "#7fb5e6", "#eef6ff"]
};
const PH_W = { aurora: "radar", dawn: "chalet", stars: "radar", peak: "snow", fire: "restaur", snow: "ski" };
const PH_S = { aurora: "ciclista", dawn: "estrada", stars: "radar", peak: "mirante", fire: "restaur", snow: "ciclista" };
const PH_POS = { inferno: "50% 55%", ametade: "50% 55%", conchos: "50% 50%", lagoa: "50% 55%", torrecume: "50% 45%", mirante: "50% 60%", radar: "70% 60%", snow: "55% 55%", aerea: "50% 70%", ski: "55% 45%", restaur: "50% 55%", chalet: "50% 60%", estrada: "50% 60%", ciclista: "45% 60%", limpa: "50% 50%", jeep: "50% 62%" };
function Art({ kind, h = 140, seed = 1, round = 22, children, className = "", photo }) {
  const season = window.__season || "inverno";
  const key = photo || (season === "inverno" ? PH_W : PH_S)[kind] || "mirante";
  const src = window.PHOTOS && window.PHOTOS[key];
  const night = kind === "stars";
  return /* @__PURE__ */ React.createElement("div", { className: `relative overflow-hidden ${className}`, style: { height: h, borderRadius: round, background: "#151A21" } }, src && /* @__PURE__ */ React.createElement("img", { src, alt: "", draggable: "false", className: "absolute inset-0 w-full h-full", style: { objectFit: "cover", objectPosition: PH_POS[key], filter: night ? "brightness(.55) saturate(1.2) hue-rotate(10deg)" : "saturate(1.08)" } }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { background: "linear-gradient(180deg,rgba(11,14,17,.05) 25%,rgba(11,14,17,.78))" } }), children);
}
function CU({ v, dec = 0, suffix = "" }) {
  const [d, setD] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const a = from.current, b = v, t0 = performance.now();
    let r;
    const f = (t) => {
      const k = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - k, 3);
      const x = a + (b - a) * e;
      setD(x);
      from.current = x;
      if (k < 1) r = requestAnimationFrame(f);
    };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, [v]);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, dec ? d.toFixed(dec).replace(".", ",") : num(d), suffix);
}
const Chip = ({ active, onClick, children }) => /* @__PURE__ */ React.createElement("button", { onClick, className: `px-3 h-8 rounded-full text-[12px] font-semibold whitespace-nowrap border transition ${active ? "bg-[#38BDF8] text-[#07131A] border-[#38BDF8]" : "glass text-white/80"}` }, children);
const Badge = ({ st }) => /* @__PURE__ */ React.createElement("span", { className: "inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full", style: { background: ST[st].c + "22", color: ST[st].c } }, /* @__PURE__ */ React.createElement("i", { className: "w-1.5 h-1.5 rounded-full", style: { background: ST[st].c } }), ST[st].t);
const DiffDot = ({ d, s = 12 }) => /* @__PURE__ */ React.createElement("span", { className: "inline-block rounded-full border border-white/70 flex-none", style: { width: s, height: s, background: DC[d] } });
const Btn = ({ children, onClick, kind = "primary", className = "", disabled }) => /* @__PURE__ */ React.createElement("button", { disabled, onClick, className: `h-11 px-4 rounded-2xl text-[14px] font-bold active:scale-[.98] transition disabled:opacity-40 ${kind === "primary" ? "bg-[#F4F7FA] text-[#07131A]" : kind === "ghost" ? "bg-white/[.08] text-white border border-[#262F3A]" : kind === "hot" ? "text-[#07131A]" : "bg-[#3b9cff] text-white"} ${className}`, style: kind === "hot" ? { background: "#38BDF8", boxShadow: "0 8px 30px -8px rgba(56,189,248,.55)" } : null }, children);
const SectionTitle = ({ k, t, right }) => /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-16 mb-5" }, /* @__PURE__ */ React.createElement("div", { className: "kick flex items-center gap-3" }, k, /* @__PURE__ */ React.createElement("i", { className: "flex-1 h-px bg-white/10" })), /* @__PURE__ */ React.createElement("div", { className: "flex items-end justify-between mt-3" }, /* @__PURE__ */ React.createElement("h2", { className: "serif text-[32px] leading-[1.02]" }, t), right));
function QR({ text, size = 168 }) {
  const html = useMemo(() => {
    try {
      const q = window.qrcode(0, "M");
      q.addData(text);
      q.make();
      return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    } catch (e) {
      return null;
    }
  }, [text]);
  if (html) return /* @__PURE__ */ React.createElement("div", { style: { width: size, height: size }, className: "[&>svg]:w-full [&>svg]:h-full", dangerouslySetInnerHTML: { __html: html } });
  let h = 0;
  for (const c of text) h = h * 31 + c.charCodeAt(0) >>> 0;
  const N = 25, cells = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const f = x < 7 && y < 7 || x > N - 8 && y < 7 || x < 7 && y > N - 8;
    const on = f ? x % 6 === 0 || y % 6 === 0 || x > 1 && x < 5 && y > 1 && y < 5 : ((h = h * 1103515245 + 12345 >>> 0) & 65536) > 0;
    if (on) cells.push(/* @__PURE__ */ React.createElement("rect", { key: x + "-" + y, x, y, width: "1", height: "1" }));
  }
  return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: `0 0 ${N} ${N}`, fill: "#0B0E11" }, cells);
}
const HERO = {
  inverno: { manha: { sky: ["#1f2c58", "#d98b7a", "#f7d2a8"], l: ["#e7c4c4", "#a58aa8", "#5a5f8c", "#232b52"], sun: "#fff0c8", sy: 0.5 }, dia: { sky: ["#2f64a8", "#86b3e4", "#dbe9f7"], l: ["#f3f8ff", "#c4d6ec", "#7896bf", "#2f4a78"], sun: "#fffbe8", sy: 0.3 }, poente: { sky: ["#1b1f45", "#c4547a", "#f6a56b"], l: ["#f0a8a0", "#a4678c", "#5a3f78", "#221c44"], sun: "#ffc58a", sy: 0.58 }, noite: { sky: ["#0B0E11", "#0a1530", "#18294d"], l: ["#33466f", "#22335a", "#16213f", "#0a1226"], sun: "#dfe9ff", sy: 0.26, night: 1 } },
  verao: { manha: { sky: ["#33508a", "#f0a98a", "#fbe3b8"], l: ["#e9d8b4", "#b3b184", "#6f8a62", "#2c4a3e"], sun: "#fff0c8", sy: 0.5 }, dia: { sky: ["#2c73c9", "#7db4ea", "#cfe6f8"], l: ["#d9e8c8", "#96b87f", "#527f52", "#25493a"], sun: "#fffbe8", sy: 0.3 }, poente: { sky: ["#2a2150", "#d0607c", "#f9b46c"], l: ["#f0b8a0", "#b07a7a", "#5c4e68", "#241f44"], sun: "#ffc58a", sy: 0.58 }, noite: { sky: ["#0B0E11", "#0b1630", "#1b2c52"], l: ["#334a6a", "#24385a", "#16253f", "#0a1226"], sun: "#dfe9ff", sy: 0.26, night: 1 } }
};
function HeroCanvas({ season, tod }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d");
    let raf, w = 1, h = 1;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = cv.clientWidth || 1;
      h = cv.clientHeight || 1;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const P = HERO[season][tod];
    const winter = season === "inverno";
    const fl = [...Array(winter ? 110 : 24)].map(() => ({ x: Math.random(), y: Math.random(), s: Math.random() * 2.2 + 0.5, v: 0.03 + Math.random() * 0.06 }));
    const st = [...Array(70)].map(() => ({ x: Math.random(), y: Math.random() * 0.55, s: Math.random() * 1.3 + 0.3, p: Math.random() * 6 }));
    const draw = (ms) => {
      raf = requestAnimationFrame(draw);
      const t = ms / 1e3, sc = window.__heroScroll || 0;
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, P.sky[0]);
      g.addColorStop(0.55, P.sky[1]);
      g.addColorStop(1, P.sky[2]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      if (P.night) st.forEach((s) => {
        ctx.globalAlpha = 0.4 + 0.5 * Math.sin(t * 1.4 + s.p);
        ctx.fillStyle = "#fff";
        ctx.fillRect(s.x * w, s.y * h - sc * 0.05, s.s, s.s);
      });
      ctx.globalAlpha = 1;
      const sx = w * (0.7 + 0.03 * Math.sin(t * 0.2)), sy = h * P.sy - sc * 0.12;
      const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, w * 0.5);
      sg.addColorStop(0, P.sun + "ee");
      sg.addColorStop(0.12, P.sun + "66");
      sg.addColorStop(1, P.sun + "00");
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = P.sun;
      ctx.beginPath();
      ctx.arc(sx, sy, P.night ? 10 : 16, 0, 7);
      ctx.fill();
      for (let l = 0; l < 4; l++) {
        const base = h * (0.5 + 0.11 * l) - sc * (0.05 + 0.07 * l), amp = h * (0.16 - 0.02 * l), f = 4e-3 + 2e-3 * l;
        ctx.fillStyle = P.l[l];
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 6) {
          const n = E.fbm(x * f + l * 17 + t * 0.01 * (l + 1), l * 3.1) * 2 - 1;
          const y = base - amp * (0.55 + 0.9 * (n + 0.2) * (1 - Math.abs(x / w - 0.45) * 0.7));
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
        if (l === 1) {
          const gg = ctx.createLinearGradient(0, base - amp, 0, h);
          gg.addColorStop(0, "rgba(255,255,255,.08)");
          gg.addColorStop(1, "rgba(0,0,0,.25)");
          ctx.fillStyle = gg;
          ctx.fill();
        }
      }
      fl.forEach((f) => {
        f.y += f.v * 0.016 * (1 + f.s * 0.4);
        f.x += Math.sin(t + f.s) * 4e-4;
        if (f.y > 1) {
          f.y = -0.02;
          f.x = Math.random();
        }
        ctx.globalAlpha = winter ? 0.8 : 0.35;
        ctx.fillStyle = winter ? "#fff" : "#fff7d6";
        ctx.beginPath();
        ctx.arc(f.x * w, f.y * h, winter ? f.s : f.s * 0.6, 0, 7);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      const vg = ctx.createLinearGradient(0, h * 0.3, 0, h);
      vg.addColorStop(0, "rgba(11,14,17,0)");
      vg.addColorStop(0.55, "rgba(11,14,17,.72)");
      vg.addColorStop(1, "rgba(11,14,17,1)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, h * 0.3, w, h * 0.7);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [season, tod]);
  return /* @__PURE__ */ React.createElement("canvas", { ref, className: "absolute inset-0 w-full h-full" });
}
function StoryViewer({ stories, start, onClose }) {
  const [i, setI] = useState(start);
  const [p, setP] = useState(0);
  useEffect(() => {
    setP(0);
  }, [i]);
  useEffect(() => {
    const id = setInterval(() => setP((x) => {
      if (x >= 100) {
        if (i < stories.length - 1) setI(i + 1);
        else onClose();
        return 0;
      }
      return x + 1.1;
    }), 55);
    return () => clearInterval(id);
  }, [i]);
  const s = stories[i];
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-[70] anim-fade", style: { background: "#0B0E11" } }, /* @__PURE__ */ React.createElement(Art, { kind: s.art, h: "100%", round: 0, seed: i + 3, className: "absolute inset-0" }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { background: "linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,0) 30%,rgba(0,0,0,.2) 60%,rgba(5,5,6,.95))" } }), /* @__PURE__ */ React.createElement("div", { className: "absolute top-0 left-0 right-0 safe-top px-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5" }, stories.map((_, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: "h-[3px] flex-1 rounded-full bg-white/25 overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "h-full bg-white", style: { width: k < i ? "100%" : k === i ? p + "%" : "0%" } })))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mt-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("button", { onClick: onClose, "aria-label": "Voltar", className: "w-9 h-9 rounded-full bg-black/40 grid place-items-center text-[17px] mr-1" }, "←"), /* @__PURE__ */ React.createElement("div", { className: "w-8 h-8 rounded-full grid place-items-center text-[#07131A]", style: { background: "linear-gradient(135deg,#38BDF8,#fff)" } }, "⛰"), /* @__PURE__ */ React.createElement("div", { className: "text-[13px] font-bold" }, "Serra da Estrela")), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "w-9 h-9 rounded-full bg-black/40 text-lg" }, "✕"))), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 flex" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1", onClick: () => i > 0 ? setI(i - 1) : null }), /* @__PURE__ */ React.createElement("div", { className: "flex-1", onClick: () => i < stories.length - 1 ? setI(i + 1) : onClose() })), /* @__PURE__ */ React.createElement("div", { className: "absolute left-0 right-0 bottom-0 px-6 pb-10 pointer-events-none", key: i }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] tracking-[.24em] uppercase text-[#38BDF8] anim-fade" }, s.k), /* @__PURE__ */ React.createElement("h2", { className: "serif text-[40px] leading-[1.02] mt-2 anim-up", style: { animationDuration: ".5s" } }, s.t), /* @__PURE__ */ React.createElement("p", { className: "text-[15px] text-white/80 mt-3 leading-snug anim-fade" }, s.b), s.cta && /* @__PURE__ */ React.createElement("button", { onClick: () => {
    onClose();
    s.cta.fn();
  }, className: "pointer-events-auto mt-5 h-12 px-6 rounded-full bg-white text-[#07131A] font-bold text-[14px]" }, s.cta.l)));
}
function Countdown({ target, label }) {
  const now = useNow(1e3);
  let d = Math.max(0, target - now);
  const D = Math.floor(d / 864e5);
  d %= 864e5;
  const Hh = Math.floor(d / 36e5);
  d %= 36e5;
  const M = Math.floor(d / 6e4);
  const S = Math.floor(d % 6e4 / 1e3);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] tracking-[.22em] uppercase text-white/55" }, label), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-2" }, [[D, "dias"], [Hh, "h"], [M, "min"], [S, "seg"]].map(([v, l]) => /* @__PURE__ */ React.createElement("div", { key: l, className: "flex-1 rounded-2xl bg-white/[.07] border border-[#262F3A] py-2.5 text-center" }, /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[24px] leading-none" }, pad(v)), /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-white/50 mt-1" }, l)))));
}
const HERO_PH = { inverno: ["torrecume", "radar", "lagoa", "snow", "chalet", "ski"], verao: ["ametade", "mirante", "inferno", "ciclista", "estrada"] };
function SnowOverlay({ on }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || !on) return;
    const ctx = cv.getContext("2d");
    let raf, w = 1, h = 1;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rs = () => {
      w = cv.clientWidth || 1;
      h = cv.clientHeight || 1;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    rs();
    const ro = new ResizeObserver(rs);
    ro.observe(cv);
    const f = [...Array(70)].map(() => ({ x: Math.random(), y: Math.random(), s: Math.random() * 1.8 + 0.4, v: 0.04 + Math.random() * 0.07, p: Math.random() * 6 }));
    const draw = (ms) => {
      raf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, w, h);
      const t = ms / 1e3;
      f.forEach((q) => {
        q.y += q.v * 0.016;
        q.x += Math.sin(t * 0.8 + q.p) * 6e-4;
        if (q.y > 1) {
          q.y = -0.02;
          q.x = Math.random();
        }
        ctx.globalAlpha = 0.35 + 0.5 * (q.s / 2.2);
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(q.x * w, q.y * h, q.s, 0, 7);
        ctx.fill();
      });
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [on]);
  return on ? /* @__PURE__ */ React.createElement("canvas", { ref, className: "absolute inset-0 w-full h-full pointer-events-none" }) : null;
}
function PhotoHero({ season, children, scrollRef }) {
  const list = HERO_PH[season];
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
  }, [season]);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % list.length), 6500);
    return () => clearInterval(id);
  }, [season]);
  const [py, setPy] = useState(0);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const f = () => setPy(Math.min(el.scrollTop, 500));
    el.addEventListener("scroll", f, { passive: true });
    return () => el.removeEventListener("scroll", f);
  }, []);
  const sx = useRef(null);
  const swipe = (e) => {
    if (sx.current == null) return;
    const dx = e.changedTouches[0].clientX - sx.current;
    sx.current = null;
    if (Math.abs(dx) > 40) setI((x) => (x + (dx < 0 ? 1 : list.length - 1)) % list.length);
  };
  return /* @__PURE__ */ React.createElement("div", { className: "relative overflow-hidden grain", onTouchStart: (e) => {
    sx.current = e.touches[0].clientX;
  }, onTouchEnd: swipe, style: { height: "min(760px,max(560px,calc(100dvh - 92px)))" } }, /* @__PURE__ */ React.createElement("div", { className: "absolute inset-x-0 -top-10 -bottom-10", style: { transform: `translateY(${py * 0.35}px)` } }, list.map((k, n) => /* @__PURE__ */ React.createElement("img", { key: k, src: window.PHOTOS[k], alt: "", draggable: "false", className: `absolute inset-0 w-full h-full kb ${n === i ? "kb-on" : ""}`, style: { objectFit: "cover", objectPosition: PH_POS[k], opacity: n === i ? 1 : 0, transition: "opacity 1.4s ease" } }))), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { background: "linear-gradient(180deg,rgba(11,14,17,.6) 0%,rgba(11,14,17,0) 24%,rgba(11,14,17,.15) 40%,rgba(11,14,17,.88) 74%,#0B0E11 100%)" } }), /* @__PURE__ */ React.createElement(SnowOverlay, { on: season === "inverno" }), /* @__PURE__ */ React.createElement("div", { className: "absolute right-5 top-24 flex flex-col gap-1.5" }, list.map((_, n) => /* @__PURE__ */ React.createElement("button", { key: n, "aria-label": "Foto " + (n + 1), onClick: () => setI(n), className: "w-1.5 rounded-full transition-all", style: { height: n === i ? 22 : 6, background: n === i ? "#fff" : "rgba(255,255,255,.4)" } }))), children);
}
function OfficialMap({ onClose }) {
  const [z, setZ] = useState(1);
  const box = useRef(null);
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-[75] flex flex-col anim-fade", style: { background: "#050912" } }, /* @__PURE__ */ React.createElement("div", { className: "safe-top px-4 pb-3 flex items-center gap-3" }, /* @__PURE__ */ React.createElement("button", { onClick: onClose, "aria-label": "Voltar", className: "w-10 h-10 rounded-full bg-white/10 grid place-items-center text-lg flex-none" }, "←"), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] tracking-[.2em] uppercase text-[#38BDF8]/80" }, "Referência oficial"), /* @__PURE__ */ React.createElement("div", { className: "serif text-[22px] leading-tight" }, "Mapa das pistas"))), /* @__PURE__ */ React.createElement("div", { ref: box, className: "flex-1 min-h-0 overflow-auto bg-white", style: { WebkitOverflowScrolling: "touch" } }, /* @__PURE__ */ React.createElement("img", { src: window.PHOTOS.mapa, alt: "Mapa oficial das pistas da Serra da Estrela", draggable: "false", onClick: () => setZ(z === 1 ? 2.2 : 1), style: { width: z * 100 + "%", maxWidth: "none", display: "block", cursor: z === 1 ? "zoom-in" : "zoom-out" } })), /* @__PURE__ */ React.createElement("div", { className: "px-4 py-3 safe-bot flex items-center gap-3 text-[11.5px] text-white/60" }, /* @__PURE__ */ React.createElement("span", { className: "flex-1 leading-snug" }, "Toca na imagem para ampliar. Dificuldade: ● muito fácil · ■ fácil · ▲ difícil · ◆ muito difícil."), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => setZ(z === 1 ? 2.2 : 1), className: "!h-9 !px-4 !text-[12px]" }, z === 1 ? "Ampliar" : "Reduzir")));
}
function SeasonToggle({ season, onChange }) {
  return /* @__PURE__ */ React.createElement("div", { className: "flex rounded-full glass p-1" }, [["inverno", "❄", tr("Inverno", "Winter", "Invierno")], ["verao", "☀", tr("Verão", "Summer", "Verano")]].map(([k, i, l]) => /* @__PURE__ */ React.createElement("button", { key: k, "aria-label": l, onClick: () => onChange(k), className: `h-8 px-3 rounded-full text-[12px] font-bold transition-all ${season === k ? "bg-[#38BDF8] text-[#07131A]" : "text-white/70"}` }, i, /* @__PURE__ */ React.createElement("span", { className: "hidden min-[430px]:inline" }, " ", l))));
}
function Tile({ photo, kind = "dawn", h, onClick, kicker, title, sub, className = "", big }) {
  return /* @__PURE__ */ React.createElement("button", { onClick, className: `relative text-left overflow-hidden rounded-[26px] border border-[#262F3A] ${className}`, style: { height: h } }, /* @__PURE__ */ React.createElement(Art, { kind, photo, h: "100%", round: 0 }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 p-4 flex flex-col justify-between", style: { background: "linear-gradient(180deg,rgba(11,14,17,.35),rgba(11,14,17,0) 40%,rgba(11,14,17,.85))" } }, /* @__PURE__ */ React.createElement("span", { className: "kick" }, kicker), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: `serif leading-[1.02] ${big ? "text-[28px]" : "text-[19px]"}` }, title), sub && /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/65 mt-1" }, sub))), /* @__PURE__ */ React.createElement("span", { className: "absolute right-3.5 top-3.5 w-8 h-8 rounded-full bg-white/15 backdrop-blur grid place-items-center text-[13px]" }, "↗"));
}
function Home({ ctx }) {
  const { setOfficial: _so } = ctx;
  const { season, tod, S, wx, occ, queues, scen, setTab, setStory, go3d, actions, cartApply, camps, exps, openExp, feed, challenges, claim, events, passes, points, stats, suggestions, setOfficial, changeSeason } = ctx;
  const W = season === "inverno";
  const openLifts = Object.values(S.lifts).filter((s) => s === "open").length;
  const hr = (/* @__PURE__ */ new Date()).getHours();
  const greet = hr < 6 ? tr("Boa noite", "Good night", "Buenas noches") : hr < 13 ? tr("Bom dia", "Good morning", "Buenos días") : hr < 20 ? tr("Boa tarde", "Good afternoon", "Buenas tardes") : tr("Boa noite", "Good evening", "Buenas noches");
  const openDay = W ? /* @__PURE__ */ new Date("2026-12-26T09:00:00") : /* @__PURE__ */ new Date("2027-06-20T09:00:00");
  const live = useNow(1e3);
  const sref = useRef(null);
  useEffect(() => {
    const root = sref.current;
    if (!root) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("rv-in");
        io.unobserve(e.target);
      }
    }), { root, threshold: 0.06 });
    root.querySelectorAll(".rvg > *").forEach((k) => {
      k.classList.add("rv");
      io.observe(k);
    });
    return () => io.disconnect();
  }, [season]);
  const known = Object.values(S.lifts).some((s) => s !== "unknown");
  const hud = [[dv(W ? wx.temp : wx.tempS), "°C", "Torre"], [dv(wx.wind), "km/h", "Vento"], [dv(W ? wx.snow : wx.uv), W ? "cm" : "UV", W ? "Neve" : "Índice"], [known ? openLifts + "/4" : "—", "", "Meios"]];
  return /* @__PURE__ */ React.createElement("div", { ref: sref, className: "flex-1 min-h-0 scroll relative" }, /* @__PURE__ */ React.createElement(PhotoHero, { season, scrollRef: sref }, /* @__PURE__ */ React.createElement("div", { className: "absolute top-0 inset-x-0 safe-top px-4 flex items-center justify-between z-10" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2.5" }, /* @__PURE__ */ React.createElement(LogoMark, { size: 30 }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "leading-none brandword", style: { fontFamily: "var(--fu),Inter,system-ui,sans-serif", fontWeight: 800, letterSpacing: ".06em", fontSize: 17, whiteSpace: "nowrap" } }, "ESTRELA ", /* @__PURE__ */ React.createElement("span", { style: { color: "#38BDF8" } }, "360")), /* @__PURE__ */ React.createElement(TrackSub, { ctx, cls: "text-white/60" }))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(Bell, { ctx }), /* @__PURE__ */ React.createElement(SeasonToggle, { season, onChange: changeSeason }))), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-x-0 bottom-0 px-5 pb-5" }, /* @__PURE__ */ React.createElement("div", { className: "kick", style: { color: "rgba(255,255,255,.75)" } }, greet, ctx.prof && ctx.prof.name ? ", " + ctx.prof.name : ""), /* @__PURE__ */ React.createElement("h1", { className: "serif mt-3", style: { fontSize: 42, lineHeight: 0.98, fontWeight: 700, textShadow: "0 2px 30px rgba(0,0,0,.5)" } }, W ? window.__lang === "en" ? /* @__PURE__ */ React.createElement(React.Fragment, null, "Portugal’s", /* @__PURE__ */ React.createElement("br", null), "highest ", /* @__PURE__ */ React.createElement("i", null, "point.")) : window.__lang === "es" ? /* @__PURE__ */ React.createElement(React.Fragment, null, "El punto más", /* @__PURE__ */ React.createElement("br", null), "alto de ", /* @__PURE__ */ React.createElement("i", null, "Portugal.")) : /* @__PURE__ */ React.createElement(React.Fragment, null, "O ponto mais", /* @__PURE__ */ React.createElement("br", null), "alto de ", /* @__PURE__ */ React.createElement("i", null, "Portugal.")) : window.__lang === "en" ? /* @__PURE__ */ React.createElement(React.Fragment, null, "The mountain", /* @__PURE__ */ React.createElement("br", null), "without ", /* @__PURE__ */ React.createElement("i", null, "limits.")) : window.__lang === "es" ? /* @__PURE__ */ React.createElement(React.Fragment, null, "La sierra", /* @__PURE__ */ React.createElement("br", null), "sin ", /* @__PURE__ */ React.createElement("i", null, "límites.")) : /* @__PURE__ */ React.createElement(React.Fragment, null, "A serra", /* @__PURE__ */ React.createElement("br", null), "sem ", /* @__PURE__ */ React.createElement("i", null, "limites."))), /* @__PURE__ */ React.createElement("p", { className: "text-[14px] text-white/80 mt-3 max-w-[300px] leading-snug" }, W ? tr("Explora a serra em 3D, sobe de telecadeira e desce a Torre antes de saíres de casa.", "Explore the mountain in 3D, ride the chairlift and run the Torre before you leave home.", "Explora la sierra en 3D, sube en telesilla y baja la Torre antes de salir de casa.") : tr("Teleférico panorâmico, trilhos e miradouros a quase 2.000 m.", "Panoramic cable car, trails and viewpoints at almost 2,000 m.", "Teleférico panorámico, rutas y miradores a casi 2.000 m.")), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2.5 mt-5" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: () => go3d("serra"), className: "flex-1 !h-[52px] !text-[15px]" }, tr("Entrar na serra 3D", "Enter the 3D mountain", "Entrar en la sierra 3D")), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => setTab("bilhetes"), className: "!h-[52px] !px-5" }, tr("Passe", "Pass", "Pase"))), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-4 mt-5 rounded-[22px] overflow-hidden", style: { background: "rgba(11,14,17,.55)", backdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,.12)" } }, hud.map(([v, u, l], i) => /* @__PURE__ */ React.createElement("div", { key: l, className: `py-3 text-center ${i ? "border-l border-[#262F3A]" : ""}` }, /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[20px] leading-none" }, v, /* @__PURE__ */ React.createElement("span", { className: "text-[10px] text-white/50 ml-0.5" }, u)), /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-white/50 mt-1.5 uppercase tracking-wider" }, l)))))), /* @__PURE__ */ React.createElement("div", { className: "bg-[#0B0E11] pb-32 rvg" }, ctx.alerts.length > 0 && /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("cond", "alertas"), className: "mx-5 mt-5 w-[calc(100%-40px)] rounded-[20px] p-3.5 flex items-center gap-3 text-left border", style: { background: ctx.alerts[0].c + "14", borderColor: ctx.alerts[0].c + "44" } }, /* @__PURE__ */ React.createElement("span", { className: "text-xl" }, ctx.alerts[0].i), /* @__PURE__ */ React.createElement("span", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("span", { className: "block font-bold text-[13.5px] leading-tight truncate" }, ctx.alerts[0].t), /* @__PURE__ */ React.createElement("span", { className: "block text-[11.5px] text-white/55 mt-0.5" }, ctx.alerts.length > 1 ? `+${ctx.alerts.length - 1} alertas · ` : "", "Toca para ver condições")), /* @__PURE__ */ React.createElement(Tag, { k: ctx.alerts[0].k })), /* @__PURE__ */ React.createElement("div", { className: "px-5 pt-6" }, /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ React.createElement(Tile, { className: "col-span-2", h: 170, big: true, photo: W ? "aerea" : "ametade", kicker: "Mapa 3D", title: "A serra inteira", sub: "Relevo, estradas, aldeias, trilhos e a estância", onClick: () => go3d("serra") }), /* @__PURE__ */ React.createElement(Tile, { h: 150, photo: W ? "snow" : "ciclista", kicker: "POV 3D", title: "Telecadeira", sub: "Sobe sentado na cadeira", onClick: () => go3d("ride") }), /* @__PURE__ */ React.createElement(Tile, { h: 150, photo: W ? "ski" : "inferno", kicker: W ? "Inverno" : "Verão", title: W ? "Centro de Ski" : "Atividades", sub: W ? "18 pistas · 4 meios" : "Trilhos, BTT, praias", onClick: () => W ? ctx.openPanel("ski") : ctx.goGuide("atividades") })), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-4 gap-2 mt-3" }, [["🌡", tr("Condições", "Weather", "Tiempo"), () => ctx.openPanel("cond")], ["🧭", tr("Planeador", "Planner", "Planificador"), () => ctx.openPanel("plan")], ["🗺", tr("Guia", "Guide", "Guía"), () => ctx.goGuide("tudo")], ["🆘", "SOS", () => ctx.openPanel("sos")], ["📍", W ? "Tracker" : tr("Trilhos", "Trails", "Rutas"), () => ctx.openPanel("tracker")], ["🧑‍🏫", W ? tr("Escola", "School", "Escuela") : tr("Guias", "Guides", "Guías"), () => ctx.openPanel("school")], ["🅿️", tr("Acessos", "Access", "Accesos"), () => ctx.openPanel("access")], ["👥", tr("Grupo", "Group", "Grupo"), () => ctx.openPanel("group")]].map(([e, l, fn]) => /* @__PURE__ */ React.createElement("button", { key: l, onClick: fn, className: "rounded-[20px] py-3.5 flex flex-col items-center gap-1.5 bg-[#151A21] border border-[#262F3A]" }, /* @__PURE__ */ React.createElement("span", { className: "text-[22px]" }, e), /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-bold text-white/85" }, l)))), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-2 mt-2" }, [["📊", W ? tr("Boletim da neve", "Snow report", "Nieve") : tr("Clima", "Weather", "Clima"), "bulletin"], ["🏆", tr("Desafios", "Challenges", "Retos"), "ranking"], ["📥", "Offline", "offline"]].map(([e, l, k]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => ctx.openPanel(k), className: "rounded-[18px] h-12 flex items-center justify-center gap-2 bg-[#151A21] border border-[#262F3A]" }, /* @__PURE__ */ React.createElement("span", { className: "text-[16px]" }, e), /* @__PURE__ */ React.createElement("span", { className: "text-[11.5px] font-bold text-white/80" }, l)))), W && /* @__PURE__ */ React.createElement("button", { onClick: () => setOfficial(true), className: "mt-3 w-full rounded-[22px] border border-[#262F3A] px-4 h-[60px] flex items-center gap-4 bg-[#151A21]" }, /* @__PURE__ */ React.createElement("span", { className: "text-xl" }, "📋"), /* @__PURE__ */ React.createElement("span", { className: "flex-1 text-left" }, /* @__PURE__ */ React.createElement("span", { className: "block text-[14px] font-bold" }, "Mapa oficial das pistas"), /* @__PURE__ */ React.createElement("span", { className: "block text-[11.5px] text-white/50" }, "18 pistas · 4 meios mecânicos")), /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8] font-bold" }, "→"))), /* @__PURE__ */ React.createElement(SectionTitle, { k: "Agora", t: W ? "Abertura da época" : "Abertura do verão" }), /* @__PURE__ */ React.createElement("div", { className: "px-5" }, /* @__PURE__ */ React.createElement(Countdown, { target: openDay, label: W ? "26 dez 2026 · previsão" : "20 jun 2027 · previsão" }), /* @__PURE__ */ React.createElement("div", { className: "mt-6 divide-y divide-white/10 border-y border-[#262F3A]" }, [["Fila na telecadeira", S.lifts.L1 === "open" && queues.L1 != null ? queues.L1 + " min" : "—"], ["Estacionamento P1", occ.p1 == null ? "—" : occ.p1 + "%"], ["Vento no cume", dv(wx.wind) + " km/h"]].map(([k, v]) => /* @__PURE__ */ React.createElement("div", { key: k, className: "flex items-center justify-between py-3.5" }, /* @__PURE__ */ React.createElement("span", { className: "text-[13.5px] text-white/65" }, k), /* @__PURE__ */ React.createElement("span", { className: "mono font-bold text-[16px]" }, v)))), /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex items-center gap-3 text-[13px] text-white/80", key: feed[0] && feed[0].id }, /* @__PURE__ */ React.createElement("i", { className: "w-2 h-2 rounded-full bg-[#38BDF8] pulse flex-none" }), /* @__PURE__ */ React.createElement("span", { className: "anim-fade leading-snug" }, feed[0] && feed[0].m))), /* @__PURE__ */ React.createElement(SectionTitle, { k: tr("Teleféricos · POV 3D", "Lifts · 3D POV", "Remontes · POV 3D"), t: tr("Sobe connosco", "Ride with us", "Sube con nosotros") }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3 overflow-x-auto scroll px-5 snap-x" }, SE.SKI.lifts.map((l, i) => /* @__PURE__ */ React.createElement("button", { key: l.id, onClick: () => ctx.rideFromHome(l.id), className: "flex-none w-[205px] snap-start text-left rounded-[24px] overflow-hidden border border-[#262F3A] bg-[#151A21]" }, /* @__PURE__ */ React.createElement(Art, { kind: "snow", photo: ["torrecume", "ski", "snow", "chalet"][i], h: 118, round: 0 }, /* @__PURE__ */ React.createElement("span", { className: "absolute left-3 top-3 mono text-[11px] px-2 py-0.5 rounded-full bg-black/60 text-[#38BDF8]" }, l.id), /* @__PURE__ */ React.createElement("span", { className: "absolute right-3 bottom-3 w-10 h-10 rounded-full bg-[#38BDF8] text-[#07131A] grid place-items-center text-sm" }, "▶")), /* @__PURE__ */ React.createElement("div", { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[19px] leading-tight" }, l.n), /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-white/50 mt-1" }, num(l.cap), " pax/h · ", l.drop, " m"), /* @__PURE__ */ React.createElement("div", { className: "mt-2.5 flex items-center gap-2" }, /* @__PURE__ */ React.createElement(Badge, { st: S.lifts[l.id] }), /* @__PURE__ */ React.createElement(Tag, { k: "ref", label: "OPERADOR" })))))), /* @__PURE__ */ React.createElement("div", { className: "mt-12 px-5 flex gap-4 overflow-x-auto scroll" }, ctx.stories.map((s, i) => /* @__PURE__ */ React.createElement("button", { key: s.id, onClick: () => setStory(i), className: "flex-none w-[74px] text-center" }, /* @__PURE__ */ React.createElement("div", { className: "w-[74px] h-[74px] rounded-full p-[3px]", style: { background: "conic-gradient(from 200deg,#38BDF8,#fff,#38BDF8,#0C6E9C,#38BDF8)" } }, /* @__PURE__ */ React.createElement("div", { className: "w-full h-full rounded-full overflow-hidden border-[3px] border-[#0B0E11]" }, /* @__PURE__ */ React.createElement(Art, { kind: s.art, h: "100%", round: 0, seed: i + 2 }))), /* @__PURE__ */ React.createElement("div", { className: "text-[11px] mt-2 text-white/75 leading-tight" }, s.short)))), /* @__PURE__ */ React.createElement(SectionTitle, { k: "Campanhas", t: W ? "Aproveita a época" : "Aproveita o verão" }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3 overflow-x-auto scroll px-5 snap-x snap-mandatory" }, camps.map((c, i) => {
    const left = c.until ? Math.max(0, Math.ceil((c.until - live) / 864e5)) : null;
    return /* @__PURE__ */ React.createElement("div", { key: c.id, className: "flex-none w-[84%] snap-center rounded-[28px] overflow-hidden relative border border-[#262F3A]", style: { height: 330 } }, /* @__PURE__ */ React.createElement(Art, { kind: c.art, h: "100%", seed: i + 4, round: 0 }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 p-5 flex flex-col justify-between", style: { background: "linear-gradient(180deg,rgba(11,14,17,.1),rgba(11,14,17,.92) 78%)" } }, /* @__PURE__ */ React.createElement("div", { className: "flex items-start justify-between" }, /* @__PURE__ */ React.createElement("span", { className: "kick" }, c.sub), left !== null && /* @__PURE__ */ React.createElement("span", { className: "mono text-[10px] px-2.5 py-1 rounded-full bg-black/55" }, left, " dias")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "serif text-[64px] leading-[.9] text-[#38BDF8]" }, c.big), /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[18px] mt-2 leading-tight" }, c.n), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] text-white/65 mt-1.5 leading-snug" }, c.d), /* @__PURE__ */ React.createElement(Btn, { onClick: () => cartApply(c.id), className: "w-full mt-4 !h-11 !text-[13px]" }, c.cta))));
  })), /* @__PURE__ */ React.createElement(SectionTitle, { k: "Experiências", t: "Vive a serra" }), /* @__PURE__ */ React.createElement("div", { className: "px-5 grid grid-cols-2 gap-3" }, exps.slice(0, 5).map((x, i) => /* @__PURE__ */ React.createElement(Tile, { key: x.id, className: i === 0 ? "col-span-2" : "", big: i === 0, h: i === 0 ? 260 : 200, photo: x.ph, kind: x.art, kicker: `${x.tag} · ${x.dur}`, title: x.n, sub: eur0(x.p), onClick: () => openExp(x) }))), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-3" }, /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => setTab("bilhetes"), className: "w-full" }, "Ver todas as experiências (", exps.length, ")")), /* @__PURE__ */ React.createElement("div", { className: "mt-16 relative", style: { height: 360 } }, /* @__PURE__ */ React.createElement(Art, { kind: "fire", photo: "restaur", h: "100%", round: 0 }), /* @__PURE__ */ React.createElement("button", { onClick: () => setTab("explorar"), className: "absolute inset-0 p-6 flex flex-col justify-end text-left", style: { background: "linear-gradient(0deg,#0B0E11 4%,rgba(11,14,17,.1) 60%)" } }, /* @__PURE__ */ React.createElement("div", { className: "kick" }, "Sabores da serra"), /* @__PURE__ */ React.createElement("div", { className: "serif text-[34px] leading-[1] mt-3" }, "Almoço acima", /* @__PURE__ */ React.createElement("br", null), "do mar de nuvens."), /* @__PURE__ */ React.createElement("div", { className: "text-[13px] text-white/70 mt-2.5 max-w-[280px]" }, "Restaurantes, chalés e alojamentos à volta da estância."), /* @__PURE__ */ React.createElement("div", { className: "mt-4 text-[13px] font-bold text-[#38BDF8]" }, "Explorar →"))), suggestions.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(SectionTitle, { k: "Para ti", t: "Sugestões" }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3 overflow-x-auto scroll px-5" }, suggestions.map((s) => /* @__PURE__ */ React.createElement("button", { key: s.id, onClick: s.fn, className: "flex-none w-[230px] text-left rounded-[24px] p-5 border border-[#262F3A] bg-[#151A21]" }, /* @__PURE__ */ React.createElement("div", { className: "text-2xl" }, s.i), /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[15px] mt-3 leading-tight" }, s.t), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] text-white/55 mt-1.5 leading-snug" }, s.d), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] font-bold text-[#38BDF8] mt-3" }, s.cta, " →"))))), /* @__PURE__ */ React.createElement(SectionTitle, { k: "Desafios", t: "Conquista a serra", right: /* @__PURE__ */ React.createElement("div", { className: "mono text-[13px] text-[#38BDF8] pb-1" }, /* @__PURE__ */ React.createElement(CU, { v: points }), " pts") }), /* @__PURE__ */ React.createElement("div", { className: "px-5 divide-y divide-white/10 border-y border-[#262F3A] mx-0" }, challenges.map((c) => {
    const pct = Math.min(100, Math.round(c.p * 100));
    return /* @__PURE__ */ React.createElement("div", { key: c.id, className: "flex items-center gap-4 py-4" }, /* @__PURE__ */ React.createElement("div", { className: "relative w-12 h-12 flex-none" }, /* @__PURE__ */ React.createElement("svg", { width: "48", height: "48", viewBox: "0 0 40 40", className: "absolute inset-0" }, /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "17", stroke: "#262F3A", strokeWidth: "3", fill: "none" }), /* @__PURE__ */ React.createElement("circle", { cx: "20", cy: "20", r: "17", stroke: pct >= 100 ? "#2DD4BF" : "#38BDF8", strokeWidth: "3", fill: "none", strokeLinecap: "round", strokeDasharray: `${pct * 1.068} 106.8`, transform: "rotate(-90 20 20)" })), /* @__PURE__ */ React.createElement("span", { className: "absolute inset-0 grid place-items-center text-lg" }, c.i)), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14.5px] leading-tight" }, c.n), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-0.5" }, c.d)), /* @__PURE__ */ React.createElement("button", { disabled: pct < 100 || c.done, onClick: () => claim(c.id), className: `h-9 px-4 rounded-full text-[12px] font-bold flex-none ${pct >= 100 && !c.done ? "bg-[#38BDF8] text-[#07131A]" : "bg-white/[.07] text-white/40"}` }, c.done ? "✓" : pct >= 100 ? `+${c.r}` : `${pct}%`));
  })), /* @__PURE__ */ React.createElement(SectionTitle, { k: "Agenda", t: W ? "Próximos eventos" : "Este verão" }), /* @__PURE__ */ React.createElement("div", { className: "px-5" }, events.map((e, i) => /* @__PURE__ */ React.createElement("div", { key: e.n, className: "flex gap-5" }, /* @__PURE__ */ React.createElement("div", { className: "flex flex-col items-center" }, /* @__PURE__ */ React.createElement("i", { className: "w-2.5 h-2.5 rounded-full bg-[#38BDF8] mt-2" }), i < events.length - 1 && /* @__PURE__ */ React.createElement("i", { className: "flex-1 w-px bg-white/15 my-1" })), /* @__PURE__ */ React.createElement("div", { className: "pb-7 flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-[#38BDF8] uppercase tracking-wider" }, e.d, " · ", e.t), /* @__PURE__ */ React.createElement("div", { className: "serif text-[21px] leading-tight mt-1" }, e.n)), /* @__PURE__ */ React.createElement("div", { className: "text-2xl pt-1" }, e.i)))), /* @__PURE__ */ React.createElement("div", { className: "px-6 mt-6 text-[11px] text-white/30 leading-relaxed" }, "Preços, horários e estados sujeitos a confirmação pela estância. Meteorologia: previsão de modelo (Open-Meteo), não substitui o boletim oficial.")));
}
const PL = {};
PLACES.forEach((p) => PL[p[0]] = { name: p[1], lon: p[2], lat: p[3], alt: p[4], tipo: p[5] });
PEAKS.forEach((p) => PL[p[0]] = { name: p[1], lon: p[2], lat: p[3], alt: p[4], tipo: "pico" });
WATER.forEach((p) => PL[p[0]] = { name: p[1], lon: p[2], lat: p[3], alt: p[4], tipo: "lagoa" });
PL.estancia = { name: "Estância de Ski · Torre", lon: ESTANCIA[0], lat: ESTANCIA[1], alt: 1851, tipo: "estancia" };
const TIPO = { cidade: "Cidade", vila: "Vila", aldeia: "Aldeia", estancia: "Estância de montanha", pico: "Pico", lagoa: "Lagoa" };
function World({ ctx }) {
  const box = useRef(null);
  const cb = useRef(ctx);
  cb.current = ctx;
  const [need, setNeed] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (need) return;
    if (ctx.tab === "mapa" || ctx.panel === "horizon") {
      setNeed(true);
      return;
    }
    if ((window.location.hash || "").toLowerCase() === "#operador") return;
    const t = setTimeout(() => setNeed(true), 3600);
    return () => clearTimeout(t);
  }, [ctx.tab, ctx.panel, need]);
  useEffect(() => {
    if (!need) return;
    let w2, dead = false;
    const init = () => {
      if (dead) return;
      try {
        w2 = window.createWorld(box.current, {
          onPick: (id) => cb.current.setSel(id),
          onView: (v) => cb.current.setViewState(v),
          onFade: (a) => cb.current.setFade(a),
          onRide: (r) => cb.current.setRide(r),
          onRideEnd: (r) => cb.current.setRideEnd(r),
          onCam: (d) => {
            const f = cb.current.onCamRef.current;
            f && f(d);
          }
        });
        ctx.worldRef.current = w2;
        w2.setPois(cb.current.enginePois);
        w2.setSeason(cb.current.season);
        w2.setTod(cb.current.tod);
        w2.setLabels(cb.current.labels);
        w2.setStatus(cb.current.statusMap);
        w2.setLayers(cb.current.layers);
        w2.setCats(cb.current.layers);
        w2.setWeather({ wind: cb.current.wx.wind || 0, flake: cb.current.wx.flake || 0 });
        w2.setActive(cb.current.tab === "mapa");
        if (cb.current.tms != null) w2.setTwin(B.twin(cb.current.F, cb.current.tms));
        setReady(true);
        cb.current.setWReady(true);
      } catch (e) {
        console.error(e);
        ctx.setWebglErr(String(e && e.message || e));
      }
    };
    const go = window.loadSerra ? Promise.race([window.loadSerra(), new Promise((_, n) => setTimeout(() => n(new Error("tempo")), 9e3))]) : Promise.reject();
    go.then(init, () => {
      window.SERRA_DEM = null;
      init();
    });
    return () => {
      dead = true;
      w2 && w2.dispose();
      ctx.worldRef.current = null;
    };
  }, [need]);
  const w = () => ctx.worldRef.current;
  useEffect(() => {
    w() && (w().setSeason(ctx.season), w().setTod(ctx.tod), w().setLabels(ctx.labels));
  }, [ctx.season]);
  useEffect(() => {
    w() && w().setTod(ctx.tod);
  }, [ctx.tod]);
  useEffect(() => {
    w() && w().setLabels(ctx.labels);
  }, [ctx.labels]);
  useEffect(() => {
    w() && w().setStatus(ctx.statusMap);
  }, [ctx.statusMap]);
  useEffect(() => {
    w() && (w().setLayers(ctx.layers), w().setCats(ctx.layers));
  }, [ctx.layers]);
  useEffect(() => {
    w() && w().setWeather({ wind: ctx.wx.wind || 0, flake: ctx.wx.flake || 0 });
  }, [ctx.wx]);
  useEffect(() => {
    w() && w().setActive(ctx.tab === "mapa");
  }, [ctx.tab]);
  useEffect(() => {
    if (!w()) return;
    w().select(ctx.sel);
    if (ctx.sel && !ctx.ride) w().flyTo(ctx.sel);
  }, [ctx.sel]);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { ref: box, className: "absolute inset-0" }), !ready && !ctx.webglErr && /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 grid place-items-center pointer-events-none" }, /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement("i", { className: "inline-block w-9 h-9 rounded-full border-[3px] border-[#262F3A] border-t-[#38BDF8] spin" }), /* @__PURE__ */ React.createElement("div", { className: "serif text-[22px] mt-3" }, "A levantar a serra"))));
}
function describe(sel, ctx) {
  const { season, S, wx, occ, queues, actions, world } = ctx;
  const W = season === "inverno";
  const [kind, id] = sel.split(":");
  let head = {}, rows = [], body = "", tags = [], acts = [];
  if (kind === "x") {
    if (id.startsWith("wx_")) {
      const k = id.slice(3);
      const L = SE.WX_LOC.find((l) => l[0] === k);
      const d = ctx.wxv.data && ctx.wxv.data[k];
      head = { title: "Tempo · " + L[1], sub: num(L[4]) + " m", emoji: "🌡" };
      rows = [["Temp.", d ? fi(d.t) + "°" : "—"], ["Sensação", d ? fi(d.feel) + "°" : "—"], ["Vento", d ? fi(d.wind) + " km/h" : "—"], ["Rajadas", d ? fi(d.gust) + " km/h" : "—"]];
      body = d ? WCODE(d.code)[1] + "." : "Sem dados meteorológicos.";
      acts = [{ l: "🌡 Centro de condições", fn: () => ctx.openPanel("cond") }];
      return { head, rows, body, tags, acts, occ: null, tag: ctx.wxv.kind };
    }
    const isT = id.startsWith("tr_");
    const it = isT ? SE.byId["t:" + id.slice(3)] : SE.byId["x:" + id];
    if (!it) return null;
    const C = SE.CATS[it.cat];
    head = { title: it.n, sub: isT ? "Trilho · " + it.start : C.l + (it.alt ? " · " + num(it.alt) + " m" : ""), emoji: isT ? "🥾" : C.e };
    rows = isT ? [["Distância", f1(it.km) + " km"], ["Dificuldade", it.dif], ["Tipo", it.circ], ["Duração", it.dur || "n/p"]] : [["Dist. Torre", f1(kmTorre(it.lon, it.lat)) + " km"], ["Latitude", it.lat.toFixed(3) + "°"], ["Longitude", Math.abs(it.lon).toFixed(3) + "° W"]];
    body = isT ? it.hi : it.d;
    acts = [{ l: "Ver ficha completa", fn: () => ctx.openDetail(isT ? "t:" + it.id : "x:" + it.id) }, { l: "📍 Direções", k: "ghost", fn: () => actions.maps(it.lat + "," + it.lon) }];
    return { head, rows, body, tags, acts, occ: null, tag: isT ? "ref" : "aprox" };
  }
  if (kind === "g") {
    const p = PL[id];
    if (!p) return null;
    const dist = hav([p.lon, p.lat], ESTANCIA);
    const rk = routeKm(id);
    head = { title: p.name, sub: `${TIPO[p.tipo] || ""} · ${num(p.alt)} m`, emoji: { pico: "🏔", lagoa: "💧", estancia: "⛷", cidade: "🏙", vila: "🏘", aldeia: "🏡" }[p.tipo] || "📍" };
    body = PLACE_INFO[id] || "";
    if (id === "estancia") {
      rows = [["Base", "1.851 m"], ["Topo", "1.988 m"], ["Desnível", "130 m"], ["Meios", Object.values(S.lifts).filter((s) => s === "open").length + "/4"]];
      acts = [{ l: "⛷ Entrar na estância", fn: () => ctx.go3d("resort") }, { l: "🎟 Comprar passe", k: "ghost", fn: () => ctx.setTab("bilhetes") }];
    } else {
      rows = [["Altitude", num(p.alt) + " m"], ["Em linha reta", Math.round(dist) + " km"]];
      if (rk) {
        const sp = id === "guarda" ? 50 : 38;
        rows.push(["Por estrada", "~" + Math.round(rk) + " km"]);
        rows.push(["Tempo (est.)", "~" + Math.round(rk / sp * 60) + " min"]);
        acts = [{ l: ctx.routeId === id ? "✕ Limpar rota" : "🧭 Ver rota 3D", fn: () => actions.route(id) }, { l: "📍 Direções", k: "ghost", fn: () => actions.maps(p.name + " Portugal") }];
      } else acts = [{ l: "📍 Direções", fn: () => actions.maps(p.name + " Portugal") }, { l: "⛷ Ir à estância", k: "ghost", fn: () => ctx.go3d("resort") }];
    }
  }
  if (kind === "r") {
    const r = ROADS.find((x) => x.id === id);
    head = { title: r.n, sub: { autoestrada: "Autoestrada", nacional: "Estrada nacional", local: "Estrada local" }[r.t], emoji: "🛣" };
    body = ROAD_INFO[id] || "";
    rows = [["Tipo", { autoestrada: "Autoestrada", nacional: "Nacional", local: "Local" }[r.t]], ["Neve/gelo", W && r.t === "local" ? "Atenção" : "Normal"], ["Correntes", W && (id === "en339" || id === "penhas") ? "Aconselháveis" : "—"]];
    acts = [{ l: "📍 Direções até à estância", fn: () => actions.maps("Estância de Ski Serra da Estrela Torre") }];
  }
  if (kind === "s") {
    const P = STAYS[id];
    head = { title: P.w, sub: P.where, emoji: P.emoji };
    body = P.desc;
    acts = [{ l: "📍 Direções", fn: () => actions.maps(P.q) }, { l: "🔎 Pesquisar", k: "ghost", fn: () => actions.search(P.q) }];
  }
  if (kind === "p") {
    const P = PISTAS[id], pts = GEO.pistas[id];
    const len = P.len, drop = P.drop;
    tags = ["Traçado esquemático"];
    const st = S.pistas[id], lift = LIFTS[P.lift];
    head = { title: W ? P.w : P.s, sub: `${W ? "Pista" : "Trilho"} ${DN[P.diff].toLowerCase()}`, dot: P.diff, st };
    rows = [["Comprimento", num(len) + " m"], ["Desnível", drop + " m"], ["Acesso", (W ? lift.w : lift.s).split(" · ")[0]], [W ? "Neve" : "Piso", W ? wx.flake > 0.6 ? "Pó fresca" : st === "closed" ? "—" : "Compacta" : st === "closed" ? "—" : "Seco"]];
    body = W ? P.tw : P.ts;
    acts = [{ l: "🎥 Descer em 3D", fn: () => ctx.startRide("run", id) }, { l: "⚡ Fast-Track", k: "ghost", fn: () => actions.add("fast") }];
  }
  if (kind === "l") {
    const L = LIFTS[id], st = S.lifts[id], q = queues[id];
    head = { title: W ? L.w : L.s, sub: W ? L.tipo : L.tipoS, emoji: L.emoji, st };
    rows = [["Fila", st === "open" && q != null ? q + " min" : "—"], ["Vento", dv(wx.wind) + " km/h"], ["Limite do operador", L.windLimit + " km/h"], ["Estado", ST[st].t]];
    body = (W ? L.desc : L.descS) + (st === "cond" ? " Operação condicionada pelo vento." : st === "closed" ? " Encerrado por segurança." : "");
    acts = [{ l: "🎥 Subir em 3D", fn: () => ctx.startRide("lift", id) }, { l: "⚡ Fast-Track", k: "ghost", fn: () => actions.add("fast") }];
  }
  if (kind === "o") {
    const P = POIS[id];
    const isP = id === "p1" || id === "p2";
    head = { title: id === "park" && !W ? P.w2 : P.w, sub: P.alt, emoji: P.emoji, st: id === "park" ? S.park : null };
    body = W ? P.desc : P.descS;
    tags = P.tags || [];
    if (isP) {
      const o = occ[id];
      rows = [["Ocupação", o + "%"], ["Livres (est.)", Math.max(0, Math.round((100 - o) * 3.2))], ["Acesso", "EN339"], ["Pico", "09:30–11:00"]];
      acts = [{ l: "🅿️ Reservar · 4 €", fn: () => actions.add("parking") }, { l: "📍 Direções", k: "ghost", fn: () => actions.maps("Estância de Ski Serra da Estrela estacionamento") }];
    } else if (id === "base") acts = [{ l: W ? "🎿 Reservar aluguer" : "🚵 Reservar BTT", fn: () => actions.add("aluguer") }, { l: W ? "🧑‍🏫 Reservar aula" : "🧭 Reservar guia", k: "ghost", fn: () => actions.add("aula") }];
    else if (id === "summit") acts = [{ l: "🎥 Subir em 3D", fn: () => ctx.startRide("lift", "L1") }, { l: "🎟 Comprar passe", k: "ghost", fn: () => ctx.setTab("bilhetes") }];
    else if (id === "trenos") acts = [{ l: "🛷 Reservar trenós · 12 €", fn: () => ctx.openExp(EXPERIENCES[season].find((x) => x.id === "trenos") || EXPERIENCES[season][4]) }];
    else if (id === "park") acts = [{ l: "🏂 Condições", fn: () => actions.toast("Park: " + ST[S.park].t) }, { l: "🎟 Passe", k: "ghost", fn: () => ctx.setTab("bilhetes") }];
    else acts = [{ l: "📍 Direções", fn: () => actions.maps("Estância de Ski Serra da Estrela Torre") }];
  }
  return { head, rows, body, tags, acts, occ: kind === "o" && (id === "p1" || id === "p2") ? occ[id] : null };
}
function Sheet({ ctx }) {
  const { sel, setSel } = ctx;
  const [dy, setDy] = useState(0);
  const y0 = useRef(null);
  if (!sel || ctx.ride) return null;
  const d = describe(sel, ctx);
  if (!d) return null;
  const { head, rows, body, tags, acts } = d;
  return /* @__PURE__ */ React.createElement("div", { className: "absolute left-0 right-0 bottom-0 z-30 anim-up", style: { transform: `translateY(${dy}px)`, opacity: 1 - dy / 400 } }, /* @__PURE__ */ React.createElement("div", { className: "mx-2 mb-2 rounded-[28px] glass p-4 shadow-2xl", style: { background: "rgba(14,15,17,.95)" } }, /* @__PURE__ */ React.createElement("div", { className: "py-2 -mt-3 mb-1", onTouchStart: (e) => {
    y0.current = e.touches[0].clientY;
  }, onTouchMove: (e) => setDy(Math.max(0, e.touches[0].clientY - y0.current)), onTouchEnd: () => {
    if (dy > 70) setSel(null);
    setDy(0);
  } }, /* @__PURE__ */ React.createElement("div", { className: "w-10 h-1 rounded-full bg-white/30 mx-auto" })), /* @__PURE__ */ React.createElement("div", { className: "flex items-start gap-3" }, /* @__PURE__ */ React.createElement("div", { className: "w-12 h-12 rounded-2xl grid place-items-center bg-white/[.08] flex-none text-[24px]" }, head.dot ? /* @__PURE__ */ React.createElement(DiffDot, { d: head.dot, s: 20 }) : head.emoji), /* @__PURE__ */ React.createElement("div", { className: "min-w-0 flex-1" }, /* @__PURE__ */ React.createElement("h3", { className: "serif text-[22px] leading-[1.05]" }, head.title), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 mt-1.5 flex-wrap" }, /* @__PURE__ */ React.createElement("span", { className: "text-[12px] text-white/60" }, head.sub), head.st && /* @__PURE__ */ React.createElement(Badge, { st: head.st }), d.tag && /* @__PURE__ */ React.createElement(Tag, { k: d.tag }))), /* @__PURE__ */ React.createElement("button", { onClick: () => setSel(null), className: "w-8 h-8 rounded-full bg-white/10 grid place-items-center text-white/70 flex-none", "aria-label": "Fechar" }, "✕")), rows.length > 0 && /* @__PURE__ */ React.createElement("div", { className: `grid gap-2 mt-3 ${rows.length === 3 ? "grid-cols-3" : "grid-cols-4"}` }, rows.map(([k, v]) => /* @__PURE__ */ React.createElement("div", { key: k, className: "rounded-xl bg-white/[.06] px-2 py-2" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[9px] uppercase tracking-wide text-white/45 leading-none" }, k), /* @__PURE__ */ React.createElement("div", { className: "text-[13px] font-bold mt-1 leading-tight" }, v)))), d.occ !== null && /* @__PURE__ */ React.createElement("div", { className: "mt-3 h-2 rounded-full bg-white/10 overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "h-full rounded-full", style: { width: d.occ + "%", background: d.occ > 85 ? "#f87171" : d.occ > 65 ? "#F59E0B" : "#2DD4BF" } })), /* @__PURE__ */ React.createElement("p", { className: "text-[13px] text-white/75 mt-3 leading-snug" }, body), tags.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5 flex-wrap mt-2.5" }, tags.map((t) => /* @__PURE__ */ React.createElement("span", { key: t, className: "text-[11px] px-2 py-1 rounded-full bg-white/[.08] text-white/80" }, t))), acts.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-3.5" }, acts.map((a, i) => /* @__PURE__ */ React.createElement(Btn, { key: i, kind: i === 0 ? "hot" : a.k || "primary", onClick: a.fn, className: "flex-1 !px-2 !text-[13px]" }, a.l)))));
}
function RideHud({ ctx }) {
  const { ride, rideEnd, world } = ctx;
  if (!ride) return null;
  const W = ctx.season === "inverno";
  const lift = ride.kind === "lift";
  const name = lift ? W ? LIFTS[ride.id].w : LIFTS[ride.id].s : W ? PISTAS[ride.id].w : PISTAS[ride.id].s;
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "absolute top-2 left-2 right-2 z-30" }, /* @__PURE__ */ React.createElement("div", { className: "glass rounded-3xl p-3.5" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("div", { className: "min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[9px] tracking-[.22em] uppercase text-[#38BDF8]" }, "● ", lift ? ride.id === "L1" ? "POV · na cadeira" : "A subir" : "A descer", " · ", Math.floor((ride.el || 0) / 60), ":", pad((ride.el || 0) % 60)), /* @__PURE__ */ React.createElement("div", { className: "serif text-[18px] leading-tight truncate" }, name)), /* @__PURE__ */ React.createElement("button", { onClick: ctx.stopRide, className: "w-9 h-9 rounded-full bg-white/10 text-lg flex-none" }, "✕")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-2 mt-3" }, [["Altitude", num(ride.alt) + " m"], ["Vel. (sim.)", ride.speed + " km/h"], lift && ride.tws ? ["Pilones", (ride.tw || 0) + " / " + ride.tws] : ["Vento", (ride.wind || 0) + " km/h"]].map(([k, v]) => /* @__PURE__ */ React.createElement("div", { key: k, className: "rounded-xl bg-white/[.07] px-2.5 py-2" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[9px] uppercase text-white/45" }, k), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[17px] leading-tight" }, v)))), /* @__PURE__ */ React.createElement("div", { className: "mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "h-full rounded-full", style: { width: Math.round(ride.t * 100) + "%", background: "linear-gradient(90deg,#38BDF8,#fff)" } })))), /* @__PURE__ */ React.createElement("div", { className: "absolute left-3 right-3 bottom-3 z-30 flex items-center justify-center gap-2" }, /* @__PURE__ */ React.createElement("button", { onClick: () => world.current && world.current.rideCtl("pause"), className: "glass h-11 px-4 rounded-full text-[13px] font-bold" }, ride.paused ? "▶ Continuar" : "⏸ Pausa"), /* @__PURE__ */ React.createElement("button", { onClick: () => world.current && world.current.rideCtl("fast"), className: "glass h-11 px-4 rounded-full text-[13px] font-bold" }, "⏩ 2×"), /* @__PURE__ */ React.createElement("div", { className: "glass h-11 px-3 rounded-full text-[11px] text-white/70 grid place-items-center" }, "arrasta para olhar")), rideEnd && /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-40 grid place-items-center p-6 anim-fade", style: { background: "rgba(0,0,0,.55)" } }, /* @__PURE__ */ React.createElement("div", { className: "rounded-[28px] glass p-6 text-center max-w-[320px] anim-pop", style: { background: "rgba(14,15,17,.96)" } }, /* @__PURE__ */ React.createElement("div", { className: "text-4xl" }, lift ? "🏔" : "🏁"), /* @__PURE__ */ React.createElement("div", { className: "serif text-[26px] mt-2 leading-tight" }, lift ? "Chegaste ao cume." : "Descida concluída."), /* @__PURE__ */ React.createElement("p", { className: "text-[13px] text-white/65 mt-2" }, lift ? "1.988 m. Queres descer a Pista da Torre?" : "+10 pontos de sócio para a tua conta."), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2 mt-5" }, lift ? /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: () => ctx.startRide("run", "torre") }, "⛷ Descer a Pista da Torre") : /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: () => ctx.startRide("lift", "L1") }, "🚡 Subir outra vez"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: ctx.stopRide }, "Voltar ao mapa")))));
}
const LAYER_SECTIONS = [
  ["Relevo", [["hypso", "🗻", "Altitudes"], ["contours", "〰️", "Curvas de nível"], ["clouds", "☁️", "Nuvens"]]],
  ["Mobilidade", [["roads", "🛣", "Estradas"], ["parque", "🅿️", "Estacionamentos"]]],
  ["Natureza", [["nature", "🏔", "Picos"], ["lagoa", "💧", "Lagoas"], ["cascata", "🌊", "Cascatas"], ["miradouro", "🔭", "Miradouros"], ["geossitio", "🪨", "Geossítios"], ["praia", "🏖", "Praias fluviais"], ["natureza", "🌲", "Nascentes e matas"]]],
  ["Turismo", [["towns", "🏙", "Cidades e vilas"], ["aldeia", "🏘", "Aldeias"], ["trilho", "🥾", "Trilhos"], ["comer", "🍽", "Restaurantes"], ["dormir", "🏨", "Alojamento"], ["cultura", "🏛", "Cultura"], ["produtos", "🧀", "Produtos"], ["cafe", "☕", "Cafés e bares"]]],
  ["Segurança", [["emergencia", "🚑", "Emergência"], ["meteo", "🌡", "Meteorologia"]]]
];
const LAYER_RESORT = [["Estância", [["names", "🏷", "Nomes das pistas"], ["pistas", "⛷", "Pistas"], ["lifts", "🚡", "Meios mecânicos"], ["pois", "📍", "Serviços"], ["life", "👥", "Esquiadores"]]]];
const Round = ({ onClick, children, label, on }) => /* @__PURE__ */ React.createElement("button", { onClick, "aria-label": label, className: `w-11 h-11 rounded-full grid place-items-center text-[17px] ${on ? "bg-[#38BDF8] text-[#07131A]" : "glass"}` }, children);
function MapTab({ ctx }) {
  const { season, S, wx, layers, setLayers, viewState, tod, setTod, ride, routeId, actions, calc, setTab } = ctx;
  const W = season === "inverno";
  const resort = viewState === "resort";
  const [panel, setPanel] = useState(false);
  const [cam, setCam] = useState(null);
  const [is2D, set2D] = useState(false);
  useEffect(() => {
    ctx.onCamRef.current = setCam;
    return () => {
      ctx.onCamRef.current = null;
    };
  }, []);
  const openLifts = Object.values(S.lifts).filter((s) => s === "open").length;
  const known = Object.values(S.lifts).some((s) => s !== "unknown");
  const tg = (k) => setLayers((x) => {
    const n = { ...x, [k]: !x[k] };
    if (k === "dormir" || k === "comer") n.stays = !!(n.dormir || n.comer);
    return n;
  });
  const SECS = resort ? LAYER_RESORT : LAYER_SECTIONS;
  const w = () => ctx.worldRef.current;
  return /* @__PURE__ */ React.createElement("div", { className: "relative flex-1 min-h-0 overflow-hidden" }, /* @__PURE__ */ React.createElement(World, { ctx }), ctx.webglErr && /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 grid place-items-center p-8 text-center text-white/70 text-sm" }, "Não foi possível iniciar o WebGL neste dispositivo.", /* @__PURE__ */ React.createElement("br", null), ctx.webglErr), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 pointer-events-none z-20 transition-opacity duration-300", style: { opacity: ctx.fade, background: "radial-gradient(circle at 50% 50%,#ffffff,#d9e6ff 60%,#a9c4ff)" } }), !ride && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "absolute top-3 left-3 z-20 flex flex-col gap-2 items-start" }, /* @__PURE__ */ React.createElement("div", { className: "flex rounded-full glass p-1" }, [["serra", "Serra"], ["resort", "Estância"]].map(([k, l]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => ctx.go3d(k), className: `h-9 px-4 rounded-full text-[13px] font-bold transition-all ${viewState === k ? "bg-[#38BDF8] text-[#07131A]" : "text-white/75"}` }, l))), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, ctx.tms == null && /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("sos"), className: "h-8 px-3.5 rounded-full bg-[#ef4444] text-white text-[11.5px] font-black tracking-wider shadow-lg" }, "SOS"), routeId && !resort && /* @__PURE__ */ React.createElement("button", { onClick: () => actions.route(routeId), className: "h-8 px-3.5 rounded-full bg-[#38BDF8] text-[#07131A] text-[11.5px] font-bold anim-pop" }, "✕ ", routeId === "plan" ? "Roteiro" : "Rota"), !ctx.sel && ctx.cartCount > 0 && /* @__PURE__ */ React.createElement("button", { onClick: () => setTab("bilhetes"), className: "h-8 px-3.5 rounded-full glass text-[11.5px] font-bold anim-pop" }, "🛒 ", ctx.cartCount, " · ", eur0(calc.total))), resort && ctx.tms == null && /* @__PURE__ */ React.createElement("div", { className: "glass rounded-2xl px-3.5 py-2 flex items-center gap-3 text-[12px]" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", { className: "mono text-[14px]" }, known ? openLifts + "/4" : "—"), " ", /* @__PURE__ */ React.createElement("span", { className: "text-white/55" }, "meios")), /* @__PURE__ */ React.createElement("i", { className: "w-px h-4 bg-white/15" }), /* @__PURE__ */ React.createElement("span", { className: "mono" }, dv(wx.wind), " km/h"), /* @__PURE__ */ React.createElement("i", { className: "w-px h-4 bg-white/15" }), /* @__PURE__ */ React.createElement("span", { className: "mono" }, W ? `${dv(wx.snow)} cm` : `UV ${dv(wx.uv)}`), ctx.demo && /* @__PURE__ */ React.createElement(Tag, { k: "sim", label: "SIM" }))), /* @__PURE__ */ React.createElement("div", { className: "absolute top-3 right-3 z-20 flex flex-col gap-2 items-end" }, /* @__PURE__ */ React.createElement(Round, { label: "Procurar", onClick: () => ctx.openPanel("search") }, "⌕"), /* @__PURE__ */ React.createElement("button", { "aria-label": "Orientar a norte", onClick: () => w() && w().north(), className: "w-11 h-11 rounded-full glass grid place-items-center" }, /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 24 24", style: { transform: `rotate(${cam ? cam.th * 57.2958 : 0}deg)`, transition: "transform .25s" } }, /* @__PURE__ */ React.createElement("path", { d: "M12 2l4.2 10H7.8z", fill: "#ef4444" }), /* @__PURE__ */ React.createElement("path", { d: "M12 22l-4.2-10h8.4z", fill: "#cbd5e1" }))), /* @__PURE__ */ React.createElement(Round, { label: "Camadas e legenda", on: panel, onClick: () => setPanel((p) => !p) }, "⧉"), /* @__PURE__ */ React.createElement("button", { "aria-label": "Vista 2D ou 3D", onClick: () => {
    const v = !is2D;
    set2D(v);
    w() && w().set2D(v);
  }, className: `w-11 h-11 rounded-full grid place-items-center mono text-[12px] font-bold ${is2D ? "bg-[#38BDF8] text-[#07131A]" : "glass"}` }, is2D ? "2D" : "3D"), !resort && /* @__PURE__ */ React.createElement(Round, { label: "A minha localização", onClick: ctx.locate }, "◎"), /* @__PURE__ */ React.createElement(Round, { label: "Ecrã inteiro", on: ctx.immersive, onClick: () => ctx.setImmersive((v) => !v) }, "⛶")), !resort && !ctx.sel && !panel && ctx.tms == null && cam && cam.lat && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none" }, /* @__PURE__ */ React.createElement("svg", { width: "26", height: "26", viewBox: "0 0 26 26" }, /* @__PURE__ */ React.createElement("path", { d: "M13 3v7M13 16v7M3 13h7M16 13h7", stroke: "#fff", strokeOpacity: ".75", strokeWidth: "1.5" }))), /* @__PURE__ */ React.createElement("div", { className: "absolute left-3 bottom-[70px] z-20 glass rounded-xl px-3 py-1.5 mono text-[10.5px] text-white/85 pointer-events-none" }, num(cam.alt), " m · ", cam.lat.toFixed(3), "° N ", Math.abs(cam.lon).toFixed(3), "° W ", /* @__PURE__ */ React.createElement("span", { className: "text-white/40" }, "· ", window.SERRA_DEM ? "relevo real" : "relevo aprox."))), panel && /* @__PURE__ */ React.createElement("div", { className: "absolute left-2 right-2 bottom-2 z-30 rounded-[26px] glass flex flex-col anim-up", style: { background: "rgba(14,15,17,.96)", maxHeight: "74%" } }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between px-5 pt-4 pb-2" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "kick" }, "Camadas"), /* @__PURE__ */ React.createElement("div", { className: "serif text-[20px] leading-tight mt-0.5" }, resort ? "Estância" : "Serra da Estrela")), /* @__PURE__ */ React.createElement("button", { onClick: () => setPanel(false), className: "w-9 h-9 rounded-full bg-white/10" }, "✕")), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-h-0 scroll px-3 pb-4" }, SECS.map(([t, items]) => /* @__PURE__ */ React.createElement("div", { key: t, className: "mt-2" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[9.5px] uppercase tracking-[.18em] text-white/35 px-2 pb-1.5" }, t), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-1.5" }, items.map(([k, i, l]) => {
    const on = !!layers[k];
    const col = SE.CATS[k] ? SE.CATS[k].c : "#ffffff55";
    const nod = k === "cafe";
    return /* @__PURE__ */ React.createElement("button", { key: k, disabled: nod, onClick: () => tg(k), className: `flex items-center gap-2 px-2.5 h-11 rounded-2xl text-left border transition disabled:opacity-35 ${on ? "bg-white/[.08] border-[#262F3A]" : "border-white/[.06]"}` }, /* @__PURE__ */ React.createElement("span", { className: "w-7 h-7 rounded-full grid place-items-center text-[13px] flex-none", style: { background: "#0B0E11", border: `2px solid ${on ? col : "#ffffff22"}` } }, i), /* @__PURE__ */ React.createElement("span", { className: `flex-1 text-[12px] font-semibold leading-tight ${on ? "text-white" : "text-white/55"}` }, l, nod && /* @__PURE__ */ React.createElement("span", { className: "block text-[9.5px] font-normal" }, "sem dados")));
  })))), /* @__PURE__ */ React.createElement("div", { className: "mono text-[9.5px] uppercase tracking-[.18em] text-white/35 px-2 pt-4 pb-1.5" }, "Luz do dia"), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-4 gap-1.5" }, TODS.map(([k, e, l]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => setTod(k), className: `h-10 rounded-2xl text-[12px] font-bold ${tod === k ? "bg-[#38BDF8] text-[#07131A]" : "bg-white/[.06] text-white/70"}` }, e, " ", l))), /* @__PURE__ */ React.createElement("div", { className: "mono text-[9.5px] uppercase tracking-[.18em] text-white/35 px-2 pt-4 pb-1.5" }, "Legenda"), /* @__PURE__ */ React.createElement("div", { className: "px-2 grid grid-cols-2 gap-y-2 text-[11.5px] text-white/75" }, ["verde", "azul", "vermelha", "preta"].map((d) => /* @__PURE__ */ React.createElement("span", { key: d, className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(DiffDot, { d, s: 11 }), SE.DIFN[d])), ["open", "cond", "closed", "unknown"].map((s) => /* @__PURE__ */ React.createElement("span", { key: s, className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("i", { className: "w-2.5 h-2.5 rounded-full", style: { background: ST[s].c } }), ST[s].t))), /* @__PURE__ */ React.createElement("p", { className: "px-2 pt-4 text-[10.5px] text-white/40 leading-snug" }, resort ? "Traçado das pistas esquemático, desenhado a partir do mapa oficial ilustrado." : window.SERRA_DEM ? "Relevo: Terrain Tiles (SRTM, EU-DEM). Imagem: Sentinel-2 cloudless 2016 por EOX, CC BY 4.0, com dados Copernicus modificados. Traçado das estradas aproximado." : "Relevo: modelo aproximado ancorado em altitudes reais. Locais com coordenadas aproximadas."))), ctx.tms != null && !panel && !ctx.sel && /* @__PURE__ */ React.createElement(TimeBar, { ctx }), !ctx.sel && !panel && ctx.tms == null && /* @__PURE__ */ React.createElement("div", { className: "absolute left-0 right-0 bottom-0 z-20 pt-10 pb-3 px-3 pointer-events-none", style: { background: "linear-gradient(0deg,rgba(11,14,17,.7),transparent)" } }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 overflow-x-auto scroll pointer-events-auto" }, resort ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: () => ctx.startRide("lift", "L1"), className: "flex-none !h-11" }, "🚡 POV telecadeira"), ["L2", "L3", "L4"].map((k) => /* @__PURE__ */ React.createElement(Btn, { key: k, kind: "ghost", onClick: () => ctx.startRide("lift", k), className: "flex-none !h-11 glass" }, k, " · ", LIFTS[k].w.split(" · ")[1].replace(" (Iniciação)", ""))), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => ctx.startRide("run", "torre"), className: "flex-none !h-11 glass" }, "⛷ Descer a Torre"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => ctx.openPanel("ski"), className: "flex-none !h-11 glass" }, "📋 Centro de Ski"), W && /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => ctx.setOfficial(true), className: "flex-none !h-11 glass" }, "🗺 Mapa oficial"), [["base", "Base"], ["cume", "Cume"], ["geral", "Geral"]].map(([k, l]) => /* @__PURE__ */ React.createElement(Btn, { key: k, kind: "ghost", onClick: () => w().preset(k), className: "flex-none !h-11 glass" }, l))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: () => ctx.openTwin(null), className: "flex-none !h-11" }, /* @__PURE__ */ React.createElement("span", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(Ic, { n: "clock", s: 17 }), "Máquina do tempo")), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => ctx.go3d("resort"), className: "flex-none !h-11 glass" }, "⛷ Entrar na estância"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => ctx.openPanel("horizon"), className: "flex-none !h-11 glass" }, "🔭 Horizonte 360"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => ctx.openPanel("plan"), className: "flex-none !h-11 glass" }, "🧭 Planear o dia"), ["covilha", "seia", "manteigas", "guarda"].map((k) => /* @__PURE__ */ React.createElement(Btn, { key: k, kind: "ghost", onClick: () => {
    ctx.setSel("g:" + k);
    actions.route(k, true);
  }, className: "flex-none !h-11 glass" }, "Rota · ", PL[k].name)))))), /* @__PURE__ */ React.createElement(Sheet, { ctx }), /* @__PURE__ */ React.createElement(RideHud, { ctx }));
}
function Wallet({ ctx }) {
  const { season, cart, setCart, calc, passes, openCheckout, onGate, gateLog, code, setCode, setExp, openExp } = ctx;
  const W = season === "inverno";
  const nT = passes.length + ctx.tix.length;
  const [sub, setSub] = useState(ctx.draft ? W ? "reservar" : "comprar" : ctx.bookSeg === "extras" ? "comprar" : W ? ctx.tix.length ? "passes" : "reservar" : passes.length ? "passes" : "comprar");
  useEffect(() => {
    if (ctx.walletJump) {
      setSub("passes");
      ctx.setWalletJump(false);
    }
  }, [ctx.walletJump]);
  useEffect(() => {
    if (ctx.draft && W) setSub("reservar");
  }, [ctx.draft]);
  useEffect(() => {
    ctx.setBookSeg(null);
    if (!W && sub === "reservar") setSub("comprar");
  }, [season]);
  const tk = TICKETS[season].filter((t) => !W || t.id === "season"), ad = ADDONS[season].filter((a) => !W || a.id === "fast" || a.id === "parking"), ex = EXPERIENCES[season];
  const days = useMemo(() => {
    const o = [], n = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
    for (let i = 0; i < 7; i++) {
      const d = /* @__PURE__ */ new Date();
      d.setDate(d.getDate() + i);
      o.push({ i, w: i === 0 ? "Hoje" : n[d.getDay()], d: d.getDate(), thu: d.getDay() === 4 });
    }
    return o;
  }, []);
  const sel = tk.find((t) => t.id === cart.ticket);
  return /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-h-0 flex flex-col" }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pt-4 pb-2" }, /* @__PURE__ */ React.createElement("h1", { className: "serif text-[38px] leading-none" }, sub === "reservar" ? "Reservar" : sub === "passes" ? "Os teus passes" : "Experiências"), /* @__PURE__ */ React.createElement("div", { className: "flex rounded-2xl bg-white/[.06] p-1 mt-4" }, [W && ["reservar", "Dia de ski"], ["comprar", W ? "Experiências" : "Comprar"], ["passes", "Passes" + (nT ? ` (${nT})` : "")]].filter(Boolean).map(([k, l]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => setSub(k), className: `flex-1 h-9 rounded-xl text-[13px] font-bold transition ${sub === k ? "bg-[#38BDF8] text-[#07131A]" : "text-white/70"}` }, l)))), DEMO && /* @__PURE__ */ React.createElement(DemoNote, { className: "px-5 pb-1.5" }), sub === "reservar" ? /* @__PURE__ */ React.createElement(BookTab, { ctx }) : sub === "comprar" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-h-0 scroll px-5 pb-4" }, calc.disc.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "rounded-2xl p-3 mb-3 flex items-center gap-3 anim-fade", style: { background: "linear-gradient(135deg,#ff7a4522,#ff3d7f22)", border: "1px solid #ff7a4555" } }, /* @__PURE__ */ React.createElement("span", { className: "text-xl" }, "🎁"), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] leading-snug" }, /* @__PURE__ */ React.createElement("b", null, "Campanhas aplicadas:"), " ", calc.disc.map((d) => d.n).join(" · "))), /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] uppercase tracking-[.2em] text-white/45 mt-2 mb-2" }, W ? "Passe de época" : "Escolhe o passe"), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2.5" }, tk.map((t) => {
    const on = cart.ticket === t.id;
    return /* @__PURE__ */ React.createElement("button", { key: t.id, onClick: () => setCart((c) => ({ ...c, ticket: on ? null : t.id })), className: `relative text-left rounded-[22px] p-4 border transition overflow-hidden ${on ? "border-[#38BDF8] bg-[#0F2A3A]" : "border-[#262F3A] bg-[#151A21]"}` }, t.star && /* @__PURE__ */ React.createElement("div", { className: "shine" }), /* @__PURE__ */ React.createElement("div", { className: "flex items-start justify-between gap-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("span", { className: "serif text-[20px] leading-tight" }, t.n), t.star && /* @__PURE__ */ React.createElement("span", { className: "mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#F59E0B] text-[#07131A]" }, "PREMIUM")), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/60 mt-0.5" }, t.d), /* @__PURE__ */ React.createElement("ul", { className: "mt-2 text-[12px] text-white/75 space-y-0.5" }, t.perks.map((p) => /* @__PURE__ */ React.createElement("li", { key: p }, "• ", p)))), /* @__PURE__ */ React.createElement("div", { className: "text-right flex-none" }, /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[22px]" }, eur0(t.p)), /* @__PURE__ */ React.createElement("div", { className: `mt-2 w-6 h-6 rounded-full border-2 ml-auto grid place-items-center ${on ? "bg-[#38BDF8] border-[#38BDF8] text-[#07131A] text-xs font-black" : "border-white/25"}` }, on && "✓"))));
  })), sel && sel.id !== "season" && /* @__PURE__ */ React.createElement("div", { className: "mt-4 rounded-[22px] bg-[#151A21] border border-[#262F3A] p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "text-[13px] font-bold" }, "Pessoas"), /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-white/50" }, "4+ pessoas: −25% (família)")), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setCart((c) => ({ ...c, qty: Math.max(1, c.qty - 1) })), className: "w-9 h-9 rounded-full bg-white/10 text-lg" }, "−"), /* @__PURE__ */ React.createElement("b", { className: "w-5 text-center mono text-[16px]" }, cart.qty), /* @__PURE__ */ React.createElement("button", { onClick: () => setCart((c) => ({ ...c, qty: Math.min(8, c.qty + 1) })), className: "w-9 h-9 rounded-full bg-white/10 text-lg" }, "+"))), /* @__PURE__ */ React.createElement("div", { className: "text-[13px] font-bold mt-3 mb-2" }, "Data"), /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5 overflow-x-auto scroll -mx-1 px-1" }, days.map((d) => /* @__PURE__ */ React.createElement("button", { key: d.i, onClick: () => setCart((c) => ({ ...c, date: d.i })), className: `flex-none w-12 py-2 rounded-xl text-center border relative ${cart.date === d.i ? "bg-[#38BDF8] text-[#07131A] border-[#38BDF8]" : "border-[#262F3A] bg-white/5"}` }, /* @__PURE__ */ React.createElement("div", { className: "text-[10px] uppercase opacity-70" }, d.w), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[16px]" }, d.d), d.thu && sel.id === "day" && /* @__PURE__ */ React.createElement("i", { className: "absolute -top-1 -right-1 text-[9px] px-1 rounded-full bg-[#ff7a45] text-white not-italic font-bold" }, "−30%"))))), /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] uppercase tracking-[.2em] text-white/45 mt-6 mb-2" }, "Extras"), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] divide-y divide-white/[.08]" }, ad.map((a) => /* @__PURE__ */ React.createElement("label", { key: a.id, className: "flex items-center gap-3 p-3.5 cursor-pointer" }, /* @__PURE__ */ React.createElement("div", { className: "w-10 h-10 rounded-xl bg-white/[.08] grid place-items-center text-lg flex-none" }, a.i), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "text-[14px] font-bold leading-tight" }, a.n), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/55 leading-tight mt-0.5" }, a.d)), /* @__PURE__ */ React.createElement("div", { className: "mono text-[13px] font-bold mr-1" }, eur0(a.p)), /* @__PURE__ */ React.createElement("input", { type: "checkbox", className: "sw", checked: !!cart.addons[a.id], onChange: (e) => setCart((c) => ({ ...c, addons: { ...c.addons, [a.id]: e.target.checked } })) })))), /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] uppercase tracking-[.2em] text-white/45 mt-6 mb-2" }, "Experiências"), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2.5 overflow-x-auto scroll -mx-1 px-1" }, ex.map((x, i) => {
    const on = cart.exps && cart.exps[x.id];
    return /* @__PURE__ */ React.createElement("button", { key: x.id, onClick: () => setExp(x.id, !on), className: `flex-none w-[150px] text-left rounded-2xl overflow-hidden border ${on ? "border-[#38BDF8]" : "border-[#262F3A]"} bg-[#151A21]` }, /* @__PURE__ */ React.createElement(Art, { kind: x.art, photo: x.ph, h: 72, seed: i + 30, round: 0 }, on && /* @__PURE__ */ React.createElement("span", { className: "absolute right-2 top-2 w-6 h-6 rounded-full bg-[#38BDF8] text-[#07131A] grid place-items-center text-xs font-black" }, "✓")), /* @__PURE__ */ React.createElement("div", { className: "p-2.5" }, /* @__PURE__ */ React.createElement("div", { className: "text-[12px] font-bold leading-tight h-[30px] overflow-hidden" }, x.n), /* @__PURE__ */ React.createElement("div", { className: "mono text-[12px] text-[#38BDF8] mt-1" }, eur0(x.p))));
  })), /* @__PURE__ */ React.createElement("div", { className: "mt-6 rounded-[22px] bg-[#151A21] border border-[#262F3A] p-3.5 flex items-center gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-xl" }, "🏷"), /* @__PURE__ */ React.createElement("input", { value: code, onChange: (e) => setCode(e.target.value.toUpperCase()), placeholder: "Código promocional (ex.: SERRA10)", className: "flex-1 h-10 rounded-xl bg-white/[.07] border border-[#262F3A] px-3 text-[14px] text-white outline-none focus:border-[#38BDF8]" }), code === "SERRA10" && /* @__PURE__ */ React.createElement("span", { className: "text-[12px] font-bold text-[#2DD4BF]" }, "−10% ✓")), /* @__PURE__ */ React.createElement("p", { className: "text-[11px] text-white/40 mt-3 leading-snug" }, "Preços e campanhas sujeitos a confirmação pela estância.")), /* @__PURE__ */ React.createElement("div", { className: "px-5 pt-3 pb-3 border-t border-[#262F3A] bg-[#0B0E11] flex items-center gap-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-white/50" }, calc.count, " ", calc.count === 1 ? "item" : "itens", calc.disc.length > 0 && /* @__PURE__ */ React.createElement("span", { className: "text-[#ff9a6b]" }, " · poupas ", eur0(-calc.disc.reduce((s, d) => s + d.p, 0)))), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[24px] leading-none" }, eur(calc.total))), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: openCheckout, disabled: calc.count === 0, className: "!px-6" }, "Finalizar →"))) : /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-h-0 scroll px-5 pb-6" }, (ctx.tix.length > 0 || W) && (ctx.tix.length > 0 || passes.length === 0) && /* @__PURE__ */ React.createElement(TixList, { ctx, onNew: () => setSub("reservar") }), !W && nT === 0 && /* @__PURE__ */ React.createElement("div", { className: "rounded-[26px] bg-[#151A21] border border-[#262F3A] p-8 text-center mt-4" }, /* @__PURE__ */ React.createElement("div", { className: "text-4xl mb-2" }, "🎟"), /* @__PURE__ */ React.createElement("div", { className: "serif text-[22px]" }, "Ainda não tens passes"), /* @__PURE__ */ React.createElement("p", { className: "text-[13px] text-white/60 mt-1" }, "Compra um passe e fica logo com o forfait digital ativo."), /* @__PURE__ */ React.createElement(Btn, { onClick: () => setSub("comprar"), className: "mt-4" }, "Ver passes")), passes.map((p, i) => /* @__PURE__ */ React.createElement(PassCard, { key: p.id, p, first: i === 0, onGate, log: gateLog.filter((g) => g.pass === p.id) }))));
}
function PassCard({ p, first, onGate, log }) {
  const [phase, setPhase] = useState("idle");
  const go = () => {
    if (phase !== "idle") return;
    setPhase("reading");
    setTimeout(() => {
      setPhase("ok");
      onGate(p.id);
      setTimeout(() => setPhase("idle"), 2200);
    }, 1e3);
  };
  return /* @__PURE__ */ React.createElement("div", { className: `mt-3 rounded-[28px] overflow-hidden relative ${first ? "" : "opacity-80"}`, style: { background: "linear-gradient(150deg,#0C6E9C 0%,#0ea5e9 55%,#38BDF8 130%)" } }, /* @__PURE__ */ React.createElement("div", { className: "shine" }), /* @__PURE__ */ React.createElement("div", { className: "p-5 pb-4 text-white" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-start justify-between" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono text-[9.5px] uppercase tracking-[.22em] opacity-80" }, "Forfait digital"), /* @__PURE__ */ React.createElement("div", { className: "serif text-[26px] leading-[1.02] mt-1.5" }, p.name), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] opacity-85 mt-1" }, p.when, " · ", p.qty > 1 ? p.qty + " pessoas" : "1 pessoa")), /* @__PURE__ */ React.createElement("span", { className: "mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#38BDF8] text-[#07131A]" }, "RESERVADO")), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-4 mt-4" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-2xl p-3 flex-none" }, /* @__PURE__ */ React.createElement(QR, { text: `ESTRELA360|PASS|${p.id}|${p.when}`, size: 132 })), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: "2", strokeLinecap: "round" }, /* @__PURE__ */ React.createElement("path", { className: "nfc1", d: "M8.5 8.5a5 5 0 0 1 0 7" }), /* @__PURE__ */ React.createElement("path", { className: "nfc2", d: "M12 6a8.5 8.5 0 0 1 0 12" }), /* @__PURE__ */ React.createElement("path", { className: "nfc3", d: "M15.5 3.5a12 12 0 0 1 0 17" })), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] font-bold leading-tight" }, "Passe digital", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", { className: "opacity-75 font-normal" }, "apresenta o QR no torniquete"))), /* @__PURE__ */ React.createElement("div", { className: "mt-3 text-[11px] opacity-90 space-y-0.5" }, /* @__PURE__ */ React.createElement("div", null, "Nº ", /* @__PURE__ */ React.createElement("b", { className: "mono" }, p.id)), /* @__PURE__ */ React.createElement("div", null, "Titular: ", /* @__PURE__ */ React.createElement("b", null, p.holder)), /* @__PURE__ */ React.createElement("div", null, "Total: ", /* @__PURE__ */ React.createElement("b", null, eur(p.total)))))), p.addons.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5 flex-wrap mt-3" }, p.addons.map((a) => /* @__PURE__ */ React.createElement("span", { key: a, className: "text-[11px] px-2 py-0.5 rounded-full bg-white/20" }, a))), log.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "mt-2 text-[11px] opacity-85" }, "Última passagem: ", log[0].t, " · ", log[0].where, " (+5 pts)")));
}
function Checkout({ ctx, onClose }) {
  const { calc, finalize } = ctx;
  const [step, setStep] = useState("resumo");
  const [pay] = useState("balcao");
  const [done, setDone] = useState(null);
  const pagar = () => {
    setStep("proc");
    setTimeout(() => {
      setDone(finalize(pay));
      setStep("ok");
    }, 1500);
  };
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-[60] flex items-end anim-fade", style: { background: "rgba(0,0,0,.65)" } }, /* @__PURE__ */ React.createElement("div", { className: "w-full rounded-t-[30px] bg-[#151A21] border-t border-[#262F3A] p-5 anim-up max-h-[92%] overflow-y-auto scroll safe-bot" }, step === "resumo" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3 mb-3" }, /* @__PURE__ */ React.createElement("button", { onClick: onClose, "aria-label": "Voltar", className: "w-9 h-9 rounded-full bg-white/10 grid place-items-center text-[17px] flex-none" }, "←"), /* @__PURE__ */ React.createElement("h3", { className: "serif text-[26px] flex-1" }, "Resumo"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, "aria-label": "Fechar", className: "w-8 h-8 rounded-full bg-white/10" }, "✕")), /* @__PURE__ */ React.createElement("div", { className: "rounded-2xl bg-[#181a1e] border border-[#262F3A] divide-y divide-white/[.08]" }, calc.lines.map((l) => /* @__PURE__ */ React.createElement("div", { key: l.k, className: "flex justify-between gap-3 p-3 text-[14px]" }, /* @__PURE__ */ React.createElement("span", { className: "text-white/85" }, l.n), /* @__PURE__ */ React.createElement("b", { className: "mono" }, eur(l.p)))), calc.disc.map((d) => /* @__PURE__ */ React.createElement("div", { key: d.k, className: "flex justify-between gap-3 p-3 text-[13px] text-[#2DD4BF]" }, /* @__PURE__ */ React.createElement("span", null, "🎁 ", d.n), /* @__PURE__ */ React.createElement("b", { className: "mono" }, eur(d.p)))), /* @__PURE__ */ React.createElement("div", { className: "flex justify-between p-3.5 text-[15px] font-bold" }, /* @__PURE__ */ React.createElement("span", null, "Total"), /* @__PURE__ */ React.createElement("span", { className: "mono text-[22px]" }, eur(calc.total)))), /* @__PURE__ */ React.createElement("p", { className: "text-[12px] text-white/55 mt-4 leading-snug" }, "O pagamento é concluído na bilheteira da estância. O forfait fica reservado na tua carteira digital."), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: pagar, className: "w-full mt-4 !h-12" }, "Confirmar pedido · ", eur(calc.total))), step === "proc" && /* @__PURE__ */ React.createElement("div", { className: "py-12 text-center" }, /* @__PURE__ */ React.createElement("i", { className: "inline-block w-10 h-10 rounded-full border-4 border-[#262F3A] border-t-[#38BDF8] spin" }), /* @__PURE__ */ React.createElement("div", { className: "mt-4 serif text-[22px]" }, "A registar o pedido…"), /* @__PURE__ */ React.createElement("div", { className: "text-[13px] text-white/55 mt-1" }, "Um momento")), step === "ok" && done && /* @__PURE__ */ React.createElement("div", { className: "py-6 text-center" }, /* @__PURE__ */ React.createElement("div", { className: "w-16 h-16 rounded-full bg-[#2DD4BF] text-[#04251a] text-3xl font-black grid place-items-center mx-auto anim-pop" }, "✓"), /* @__PURE__ */ React.createElement("h3", { className: "serif text-[30px] mt-4 leading-none" }, "Pedido registado"), /* @__PURE__ */ React.createElement("p", { className: "text-[13px] text-white/65 mt-2" }, "O teu forfait digital já está na carteira; paga na bilheteira para o levantar.", /* @__PURE__ */ React.createElement("br", null), "Ganhaste ", /* @__PURE__ */ React.createElement("b", { className: "text-[#F59E0B]" }, "+", done.points, " pontos"), " de sócio."), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: () => {
    onClose();
    ctx.goPasses();
  }, className: "w-full mt-5 !h-12" }, "Ver o meu passe"))));
}
function ExpSheet({ x, ctx, onClose }) {
  const days = useMemo(() => {
    const o = [], n = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
    for (let i = 1; i < 8; i++) {
      const d2 = /* @__PURE__ */ new Date();
      d2.setDate(d2.getDate() + i);
      o.push({ i, w: n[d2.getDay()], d: d2.getDate() });
    }
    return o;
  }, []);
  const [d, setD] = useState(1), [slot, setSlot] = useState("manha");
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-[60] flex items-end anim-fade", style: { background: "rgba(0,0,0,.65)" }, onClick: onClose }, /* @__PURE__ */ React.createElement("div", { onClick: (e) => e.stopPropagation(), className: "w-full rounded-t-[30px] bg-[#151A21] border-t border-[#262F3A] anim-up overflow-hidden safe-bot" }, /* @__PURE__ */ React.createElement(Art, { kind: x.art, photo: x.ph, h: 190, seed: 21, round: 0 }, /* @__PURE__ */ React.createElement("button", { onClick: onClose, "aria-label": "Voltar", className: "absolute left-3 top-3 w-9 h-9 rounded-full bg-black/45 grid place-items-center text-[17px]" }, "←"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, "aria-label": "Fechar", className: "absolute right-3 top-3 w-9 h-9 rounded-full bg-black/45" }, "✕"), /* @__PURE__ */ React.createElement("span", { className: "absolute left-4 bottom-3 mono text-[10px] px-2 py-1 rounded-full bg-black/45 tracking-widest uppercase" }, x.tag, " · ", x.dur)), /* @__PURE__ */ React.createElement("div", { className: "p-5" }, /* @__PURE__ */ React.createElement("h3", { className: "serif text-[28px] leading-[1.02]" }, x.n), /* @__PURE__ */ React.createElement("p", { className: "text-[13.5px] text-white/70 mt-2 leading-snug" }, x.d), /* @__PURE__ */ React.createElement("p", { className: "text-[11.5px] text-[#F59E0B]/80 mt-2" }, "Confirmação e pagamento na estância."), /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] uppercase tracking-[.2em] text-white/45 mt-4 mb-2" }, "Escolhe o dia"), /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5 overflow-x-auto scroll" }, days.map((o) => /* @__PURE__ */ React.createElement("button", { key: o.i, onClick: () => setD(o.i), className: `flex-none w-12 py-2 rounded-xl text-center border ${d === o.i ? "bg-[#38BDF8] text-[#07131A] border-[#38BDF8]" : "border-[#262F3A] bg-white/5"}` }, /* @__PURE__ */ React.createElement("div", { className: "text-[10px] uppercase opacity-70" }, o.w), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[16px]" }, o.d)))), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-3" }, [["manha", "Manhã"], ["tarde", "Tarde"], ["noite", "Noite"]].map(([k, l]) => /* @__PURE__ */ React.createElement(Chip, { key: k, active: slot === k, onClick: () => setSlot(k) }, l))), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: () => {
    ctx.setExp(x.id, true);
    onClose();
    ctx.actions.toast2(`${x.n} adicionada ao carrinho`, { l: "Ver bilhetes", fn: () => ctx.setTab("bilhetes") });
  }, className: "w-full mt-5 !h-12" }, "Adicionar · ", eur0(x.p)))));
}
function Club({ ctx }) {
  const { season, points, stats, redeem, vouchers, simulate, passes, challenges, claim, stats: st0, tried } = ctx;
  const W = season === "inverno";
  const s = ctx.agg && ctx.agg.n > 0 ? ctx.agg : st0[season];
  const lvl = [...LEVELS].reverse().find((l) => points >= l.min), nxt = LEVELS.find((l) => l.min > points);
  const pct = nxt ? Math.round((points - lvl.min) / (nxt.min - lvl.min) * 100) : 100;
  const weeks = (() => {
    const a = Array(12).fill(0);
    (ctx.agg && ctx.agg.sessions || []).forEach((h) => {
      const i = 11 - Math.floor((Date.now() - h.start) / 6048e5);
      if (i >= 0 && i < 12) a[i] += h.dist / 1e3;
    });
    return a;
  })();
  const mx = Math.max(...weeks, 1);
  const [editN, setEditN] = useState(false);
  const prof = ctx.prof;
  const pname = prof && prof.name || "";
  const memNo = prof && prof.no || null;
  const member = passes.some((p) => p.name.includes("Sócio"));
  return /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-h-0 scroll pb-6" }, /* @__PURE__ */ React.createElement("div", { className: "relative px-5 pt-4 pb-5 overflow-hidden" }, /* @__PURE__ */ React.createElement("img", { src: window.PHOTOS[W ? "ski" : "mirante"], alt: "", className: "absolute inset-0 w-full h-full", style: { objectFit: "cover", opacity: 0.55 } }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { background: "linear-gradient(180deg,rgba(11,14,17,.35),#0B0E11)" } }), /* @__PURE__ */ React.createElement("div", { className: "relative" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] tracking-[.22em] uppercase text-[#38BDF8]/90" }, "Clube Estrela 360"), /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("settings"), "aria-label": "Definições", className: "w-10 h-10 rounded-full glass grid place-items-center text-lg" }, "⚙")), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-4 mt-3" }, /* @__PURE__ */ React.createElement("div", { className: "w-[68px] h-[68px] rounded-full grid place-items-center serif text-[30px] text-[#07131A]", style: { background: "linear-gradient(135deg,#38BDF8,#fff)" } }, pname ? pname[0].toUpperCase() : /* @__PURE__ */ React.createElement(LogoMark, { size: 22, star: false })), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, editN ? /* @__PURE__ */ React.createElement("input", { autoFocus: true, defaultValue: pname, maxLength: 24, placeholder: "O teu nome", onBlur: (e) => {
    const v = e.target.value.trim();
    ctx.setProf({ name: v, no: memNo || String(Math.floor(1e5 + Math.random() * 899999)) });
    setEditN(false);
  }, onKeyDown: (e) => {
    if (e.key === "Enter") e.target.blur();
  }, className: "w-full h-10 rounded-xl bg-white/[.08] border border-[#262F3A] px-3 text-[18px] text-white outline-none focus:border-[#38BDF8]" }) : /* @__PURE__ */ React.createElement("button", { onClick: () => setEditN(true), className: "text-left max-w-full" }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[28px] leading-none truncate" }, pname || "Visitante")), /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-white/55 mt-1" }, memNo ? "nº " + memNo + " · " : "", lvl.n, !pname && !editN ? " · toca para definir o nome" : "")), /* @__PURE__ */ React.createElement("span", { className: "mono text-[10px] font-bold px-2.5 py-1 rounded-full flex-none", style: { display: member ? "inline-block" : "none", background: member ? "#fbbf2422" : "#ffffff14", color: member ? "#F59E0B" : "#cbd5e1" } }, member ? "SÓCIO" : "")), /* @__PURE__ */ React.createElement("div", { className: "flex items-end justify-between mt-5" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] uppercase tracking-widest text-white/50" }, "Pontos"), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[52px] leading-none" }, /* @__PURE__ */ React.createElement(CU, { v: points }))), /* @__PURE__ */ React.createElement("div", { className: "text-right text-[11px] text-white/55" }, nxt ? `Faltam ${num(nxt.min - points)} pts para ${nxt.n}` : "Nível máximo 🏔")), /* @__PURE__ */ React.createElement("div", { className: "mt-3 h-2 rounded-full bg-white/10 overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-white transition-all duration-500", style: { width: pct + "%" } })), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-3" }, LEVELS.map((l) => /* @__PURE__ */ React.createElement("div", { key: l.n, className: `flex-1 rounded-xl px-2 py-1.5 text-center border text-[11px] font-bold ${points >= l.min ? "border-[#38BDF8]/40 bg-[#0F2A3A]" : "border-[#262F3A] opacity-50"}` }, l.n, /* @__PURE__ */ React.createElement("div", { className: "mono text-[9px] font-normal text-white/50" }, l.min, "+ pts")))))), /* @__PURE__ */ React.createElement("div", { className: "px-5" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mt-3 mb-2" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] uppercase tracking-[.2em] text-white/45" }, "Ski Tracker · ", W ? "época 26/27" : "verão"), /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("tracker"), className: "text-[12px] font-bold text-[#38BDF8]" }, "▶ ", tr("Abrir tracker GPS", "Open GPS tracker", "Abrir tracker GPS"))), /* @__PURE__ */ React.createElement("div", { className: "text-[11.5px] text-white/45 mb-2.5 leading-snug" }, ctx.consent ? "Localização autorizada. " : "O tracker GPS precisa da tua autorização. ", !ctx.consent && /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("settings"), className: "text-[#38BDF8] font-bold" }, "Autorizar"), " ", ctx.agg && ctx.agg.n > 0 ? "Números das tuas sessões." : "Faz a tua primeira sessão para veres os números."), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2.5" }, [[W ? "Km esquiados" : "Km percorridos", /* @__PURE__ */ React.createElement(CU, { v: s.km, dec: 1 }), "km", "⛷"], ["Altitude máx.", /* @__PURE__ */ React.createElement(CU, { v: s.altMax }), "m", "🏔"], ["Desnível acumulado", /* @__PURE__ */ React.createElement(CU, { v: s.desc }), "m", "📉"], [W ? "Dias na neve" : "Dias na serra", /* @__PURE__ */ React.createElement(CU, { v: s.dias }), "dias", "📅"]].map(([k, v, u, i]) => /* @__PURE__ */ React.createElement("div", { key: k, className: "rounded-[20px] bg-[#151A21] border border-[#262F3A] p-3.5" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("span", { className: "text-[11px] text-white/50" }, k), /* @__PURE__ */ React.createElement("span", null, i)), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[26px] mt-1 leading-none" }, v, /* @__PURE__ */ React.createElement("span", { className: "text-[12px] font-semibold text-white/50 ml-1" }, u))))), /* @__PURE__ */ React.createElement("div", { className: "rounded-[20px] bg-[#151A21] border border-[#262F3A] p-3.5 mt-2.5" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-2" }, /* @__PURE__ */ React.createElement("span", { className: "text-[12px] font-bold" }, "Km por semana"), /* @__PURE__ */ React.createElement("span", { className: "text-[11px] text-white/45" }, s.runs, " descidas")), /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 240 70", className: "w-full h-[84px]", role: "img", "aria-label": "Km por semana nas últimas 12 semanas" }, weeks.map((v, i) => {
    const h = v / mx * 52;
    return /* @__PURE__ */ React.createElement("g", { key: i }, /* @__PURE__ */ React.createElement("rect", { x: i * 20 + 3, y: 58 - h, width: "14", height: h, rx: "3", fill: i === weeks.length - 1 ? "#38BDF8" : "#262F3A" }), /* @__PURE__ */ React.createElement("text", { x: i * 20 + 10, y: "68", fontSize: "6", fill: "#9AA6B2", textAnchor: "middle" }, "S", i + 1));
  }), /* @__PURE__ */ React.createElement("line", { x1: "0", y1: "58.5", x2: "240", y2: "58.5", stroke: "#262F3A", strokeWidth: ".6" }))), /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("ranking"), className: "mt-4 w-full rounded-[20px] border border-[#38BDF8]/30 bg-[#38BDF8]/[.06] p-3.5 text-left flex items-center gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-xl" }, "🏆"), /* @__PURE__ */ React.createElement("span", { className: "flex-1 font-bold text-[13.5px]" }, tr("Desafio semanal e conquistas", "Weekly challenge & badges", "Reto semanal y logros")), /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8]" }, "›")), /* @__PURE__ */ React.createElement(SectionTitleLocal, { k: "Desafios", t: "Conquistas" }), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2" }, challenges.map((c) => {
    const pc = Math.min(100, Math.round(c.p * 100));
    return /* @__PURE__ */ React.createElement("div", { key: c.id, className: "rounded-[20px] bg-[#151A21] border border-[#262F3A] p-3.5 flex items-center gap-3" }, /* @__PURE__ */ React.createElement("div", { className: "text-2xl w-9 text-center" }, c.i), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "text-[14px] font-bold leading-tight" }, c.n), /* @__PURE__ */ React.createElement("div", { className: "h-1.5 rounded-full bg-white/10 overflow-hidden mt-2" }, /* @__PURE__ */ React.createElement("div", { className: "h-full rounded-full", style: { width: pc + "%", background: pc >= 100 ? "#2DD4BF" : "#38BDF8" } }))), /* @__PURE__ */ React.createElement("button", { disabled: pc < 100 || c.done, onClick: () => claim(c.id), className: `h-8 px-3 rounded-full text-[11px] font-bold ${pc >= 100 && !c.done ? "bg-[#F59E0B] text-[#07131A]" : "bg-white/[.07] text-white/40"}` }, c.done ? "✓" : pc >= 100 ? `+${c.r}` : `${pc}%`));
  })), /* @__PURE__ */ React.createElement(SectionTitleLocal, { k: "Recompensas", t: "Trocar pontos" }), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] divide-y divide-white/[.08]" }, REWARDS.map((r) => {
    const can = points >= r.c;
    return /* @__PURE__ */ React.createElement("div", { key: r.id, className: "flex items-center gap-3 p-3.5" }, /* @__PURE__ */ React.createElement("div", { className: "w-10 h-10 rounded-xl bg-white/[.08] grid place-items-center text-lg flex-none" }, r.i), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "text-[14px] font-bold leading-tight" }, W ? r.n : r.nS), /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-white/50" }, num(r.c), " pts")), /* @__PURE__ */ React.createElement("button", { onClick: () => redeem(r), disabled: !can, className: `h-9 px-4 rounded-full text-[12px] font-bold ${can ? "bg-[#38BDF8] text-[#07131A]" : "bg-white/[.08] text-white/35"}` }, "Trocar"));
  })), vouchers.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(SectionTitleLocal, { k: "Vouchers", t: "Os meus vouchers" }), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2" }, vouchers.map((v) => /* @__PURE__ */ React.createElement("div", { key: v.code, className: "rounded-[20px] bg-[#151A21] border border-[#262F3A] p-3 flex items-center gap-3 anim-pop" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-xl p-1.5" }, /* @__PURE__ */ React.createElement(QR, { text: "VOUCHER|" + v.code, size: 64 })), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "text-[13px] font-bold" }, v.n), /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-white/50 mt-0.5" }, v.code), /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-[#2DD4BF] mt-0.5" }, "Mostra no balcão do Chalé")))))), /* @__PURE__ */ React.createElement(SectionTitleLocal, { k: "Favoritos", t: "Guardados" }), ctx.favs.size === 0 ? /* @__PURE__ */ React.createElement("div", { className: "text-[13px] text-white/50" }, "Ainda sem favoritos. Toca em ♡ numa ficha do guia.") : /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2" }, [...ctx.favs].filter((id) => SE.byId[id]).map((id) => {
    const it = SE.byId[id];
    return /* @__PURE__ */ React.createElement("button", { key: id, onClick: () => ctx.openDetail(id), className: "rounded-[18px] bg-[#151A21] border border-[#262F3A] p-3.5 text-left flex items-center gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-lg" }, (SE.CATS[it.cat] || {}).e), /* @__PURE__ */ React.createElement("span", { className: "flex-1 font-semibold text-[13.5px]" }, it.n), /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8]" }, "♥"));
  })), /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("settings"), className: "mt-6 w-full rounded-[22px] bg-[#151A21] border border-[#262F3A] p-4 text-left flex items-center gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-xl" }, "⚙"), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, /* @__PURE__ */ React.createElement("span", { className: "block font-bold text-[14px]" }, "Definições"), /* @__PURE__ */ React.createElement("span", { className: "block text-[12px] text-white/50" }, "Tipografia, privacidade, dados e painel do operador")), /* @__PURE__ */ React.createElement("span", { className: "text-white/40" }, "›"))));
}
const SectionTitleLocal = ({ k, t }) => /* @__PURE__ */ React.createElement("div", { className: "mt-7 mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] tracking-[.22em] uppercase text-[#38BDF8]/80" }, k), /* @__PURE__ */ React.createElement("h2", { className: "serif text-[24px] leading-[1.05] mt-1" }, t));
const SE = window.SE;
const TORRE_LL = [-7.6122, 40.3217];
const kmTorre = (lon, lat) => hav([lon, lat], TORRE_LL);
const f1 = (n) => n == null || isNaN(n) ? "—" : (Math.round(n * 10) / 10).toString().replace(".", ",");
const fi = (n) => n == null || isNaN(n) ? "—" : String(Math.round(n));
const hhmm = (d) => d ? new Date(d).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" }) : "—";
const WCODE = (c) => c == null ? ["·", "—"] : c === 0 ? ["☀️", "Céu limpo"] : c <= 3 ? ["⛅", "Nublado"] : c <= 48 ? ["🌫", "Nevoeiro"] : c <= 67 ? ["🌧", "Chuva"] : c <= 77 ? ["🌨", "Neve"] : c <= 82 ? ["🌦", "Aguaceiros"] : c <= 86 ? ["🌨", "Aguaceiros de neve"] : ["⛈", "Trovoada"];
const TAGS = { live: ["AO VIVO", "#2DD4BF"], model: ["MODELO", "#38BDF8"], sim: ["SIMULAÇÃO", "#F59E0B"], off: ["SEM DADOS", "#9AA6B2"], ref: ["REFERÊNCIA OFICIAL", "#9AA6B2"], aprox: ["APROXIMADO", "#9AA6B2"], demo: ["DEMO", "#F59E0B"], edit: ["EDITORIAL", "#9AA6B2"], ext: ["FONTE EXTERNA", "#38BDF8"], cache: ["CÓPIA GUARDADA", "#9AA6B2"], gps: ["GPS DO DISPOSITIVO", "#2DD4BF"], gpx: ["FICHEIRO GPX", "#38BDF8"] };
function Tag({ k, label }) {
  const [t, c] = TAGS[k] || TAGS.edit;
  return /* @__PURE__ */ React.createElement("span", { className: "mono inline-flex items-center text-[9px] tracking-[.14em] px-1.5 py-[3px] rounded-md whitespace-nowrap", style: { background: c + "1f", color: c, border: `1px solid ${c}40` } }, label || t);
}
function Sources({ ids, upd, className = "" }) {
  if (!ids || !ids.length) return null;
  return /* @__PURE__ */ React.createElement("div", { className: `text-[11px] text-white/45 leading-relaxed ${className}` }, /* @__PURE__ */ React.createElement("span", { className: "mono uppercase tracking-wider text-[9.5px] text-white/35" }, "Fonte · "), ids.map((k, i) => {
    const s = SE.SRC[k];
    if (!s) return null;
    return /* @__PURE__ */ React.createElement("span", { key: k }, i > 0 && " · ", s.u ? /* @__PURE__ */ React.createElement("a", { href: s.u, target: "_blank", rel: "noreferrer", className: "underline decoration-white/25 underline-offset-2" }, s.n) : s.n);
  }), upd && /* @__PURE__ */ React.createElement("span", null, " · consultado ", new Date(upd).toLocaleDateString("pt-PT")));
}
function useWeather() {
  const [s, setS] = useState({ status: "loading", fetchedAt: null, obsTime: null, data: null, daily: null, hourly: null, err: null });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let dead = false;
    const L = SE.WX_LOC;
    const q = (k) => L.map((l) => l[k]).join(",");
    const run = async () => {
      try {
        const u = `https://api.open-meteo.com/v1/forecast?latitude=${q(2)}&longitude=${q(3)}&elevation=${q(4)}&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,snowfall,weather_code,wind_speed_10m,wind_gusts_10m&hourly=temperature_2m,snowfall,snow_depth,precipitation_probability,wind_speed_10m,visibility&daily=temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_sum,wind_gusts_10m_max,weather_code&forecast_days=5&timezone=Europe%2FLisbon`;
        const ctl = new AbortController();
        const to = setTimeout(() => ctl.abort(), 7e3);
        let r = await fetch(u, { signal: ctl.signal });
        if (!r.ok && r.status === 400) r = await fetch(u.replace("snow_depth,", ""), { signal: ctl.signal });
        clearTimeout(to);
        if (!r.ok) throw new Error("HTTP " + r.status);
        let j = await r.json();
        if (!Array.isArray(j)) j = [j];
        const now = Date.now();
        const data = {};
        L.forEach((l, i) => {
          const c = j[i].current || {}, h = j[i].hourly || {};
          const hi = Math.max(0, (h.time || []).findIndex((t) => new Date(t).getTime() >= now - 36e5));
          data[l[0]] = { t: c.temperature_2m, feel: c.apparent_temperature, hum: c.relative_humidity_2m, precip: c.precipitation, snowf: c.snowfall, code: c.weather_code, wind: c.wind_speed_10m, gust: c.wind_gusts_10m, vis: h.visibility ? h.visibility[hi] / 1e3 : null, sd: h.snow_depth ? h.snow_depth[hi] : null };
        });
        const d0 = j[0].daily || {}, h0 = j[0].hourly || {};
        const hi0 = Math.max(0, (h0.time || []).findIndex((t) => new Date(t).getTime() >= now - 36e5));
        const daily = (d0.time || []).map((t, i) => ({ t, max: d0.temperature_2m_max[i], min: d0.temperature_2m_min[i], snow: d0.snowfall_sum[i], rain: d0.precipitation_sum[i], gust: d0.wind_gusts_10m_max[i], code: d0.weather_code[i] }));
        const hourly = (h0.time || []).slice(hi0, hi0 + 24).map((t, i) => ({ t, temp: h0.temperature_2m[hi0 + i], snow: h0.snowfall[hi0 + i], pp: h0.precipitation_probability[hi0 + i], wind: h0.wind_speed_10m[hi0 + i] }));
        if (!dead) setS({ status: "live", fetchedAt: /* @__PURE__ */ new Date(), obsTime: (j[0].current || {}).time, data, daily, hourly, err: null });
      } catch (err) {
        if (!dead) setS((x) => ({ ...x, status: "offline", fetchedAt: /* @__PURE__ */ new Date(), err: String(err && err.message || err) }));
      }
    };
    run();
    const id = setInterval(run, 15 * 60 * 1e3);
    return () => {
      dead = true;
      clearInterval(id);
    };
  }, [tick]);
  return [s, () => {
    setS((x) => ({ ...x, status: "loading" }));
    setTick((t) => t + 1);
  }];
}
function simWeather(scen, season, jit) {
  const sc = SC[scen], W = season === "inverno";
  const base = W ? sc.temp : sc.tempS, wb = W ? sc.wind : sc.windS;
  const data = {};
  SE.WX_LOC.forEach(([k, , , , alt2], i) => {
    const t = base + (1993 - alt2) * 65e-4 + Math.sin(jit * 0.9 + i) * 0.6;
    const wind = Math.max(2, wb * Math.pow(alt2 / 1993, 0.9) + Math.sin(jit + i) * 2);
    data[k] = { t, feel: t - wind * 0.11, hum: { sol: 58, vento: 66, nevao: 94, temporal: 97 }[scen], precip: { sol: 0, vento: 0, nevao: 2.1, temporal: 4.6 }[scen], snowf: W && alt2 > 1100 ? { sol: 0, vento: 0, nevao: 1.4, temporal: 0.6 }[scen] : 0, code: { sol: 0, vento: 2, nevao: W ? 73 : 45, temporal: W ? 75 : 95 }[scen], wind, gust: wind * 1.45, vis: { sol: 30, vento: 22, nevao: 0.6, temporal: 0.3 }[scen] };
  });
  const daily = [0, 1, 2, 3, 4].map((i) => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() + i);
    const v = Math.sin(i * 1.7 + jit * 0.1);
    return { t: d.toISOString().slice(0, 10), max: base + 3 + v * 2, min: base - 3 + v, snow: W ? Math.max(0, (scen === "nevao" ? 8 : scen === "temporal" ? 5 : 0) - i * 2 + v * 2) : 0, rain: 0, gust: wb * 1.4 + v * 8, code: i === 0 ? data.torre.code : [0, 2, 3, 71, 1][(i + jit) % 5] };
  });
  const hourly = [...Array(24)].map((_, i) => {
    const d = /* @__PURE__ */ new Date();
    d.setMinutes(0);
    d.setHours(d.getHours() + i);
    return { t: d.toISOString(), temp: base + 2 * Math.sin((d.getHours() - 9) / 24 * Math.PI * 2) + Math.sin(i * 0.7) * 0.4, snow: 0, pp: scen === "sol" ? 5 : 70, wind: wb + Math.sin(i * 0.5) * 6 };
  });
  return { data, daily, hourly };
}
function roadStates(scen, season, demo) {
  const W = season === "inverno";
  const M = {};
  SE.ROAD_SEGS.forEach((r) => {
    let s = "open";
    if (!demo) s = "unknown";
    else if (W) {
      if (scen === "vento" && r.high) s = "cond";
      if (scen === "nevao") s = r.high ? r.id === "lor_torre" || r.id === "mant_torre" ? "closed" : "cond" : "open";
      if (scen === "temporal") s = r.high ? "closed" : "cond";
    }
    M[r.id] = s;
  });
  return M;
}
const RS = { open: ["Aberta", "#2DD4BF"], cond: ["Condicionada", "#F59E0B"], closed: ["Fechada", "#f87171"], unknown: ["Informação indisponível", "#9AA6B2"] };
function Panel({ kicker, title, onClose, children, right, photo, photoKind = "peak" }) {
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-[66] flex flex-col bg-[#0B0E11] panel-in" }, photo ? /* @__PURE__ */ React.createElement("div", { className: "relative flex-none", style: { height: 200 } }, /* @__PURE__ */ React.createElement(Art, { kind: photoKind, photo, h: "100%", round: 0 }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { background: "linear-gradient(180deg,rgba(11,14,17,.55),rgba(11,14,17,.2) 40%,#0B0E11)" } }), /* @__PURE__ */ React.createElement("div", { className: "absolute top-0 inset-x-0 safe-top px-4 flex items-center justify-between" }, /* @__PURE__ */ React.createElement("button", { onClick: onClose, "aria-label": "Voltar", className: "w-10 h-10 rounded-full glass grid place-items-center text-lg" }, "←"), right), /* @__PURE__ */ React.createElement("div", { className: "absolute left-5 bottom-3" }, /* @__PURE__ */ React.createElement("div", { className: "kick" }, kicker), /* @__PURE__ */ React.createElement("h2", { className: "serif text-[34px] leading-[1] mt-1.5" }, title))) : /* @__PURE__ */ React.createElement("div", { className: "safe-top px-4 pb-3 flex items-center gap-3 flex-none border-b border-white/[.07]" }, /* @__PURE__ */ React.createElement("button", { onClick: onClose, "aria-label": "Voltar", className: "w-10 h-10 rounded-full bg-white/[.07] grid place-items-center text-lg flex-none" }, "←"), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "kick" }, kicker), /* @__PURE__ */ React.createElement("h2", { className: "serif text-[24px] leading-[1.05] mt-0.5 truncate" }, title)), right), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-h-0 scroll" }, /* @__PURE__ */ React.createElement("div", { className: "pcol" }, children)));
}
const Row = ({ k, v, tag }) => /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between gap-3 py-3 border-b border-white/[.07]" }, /* @__PURE__ */ React.createElement("span", { className: "text-[13px] text-white/55" }, k), /* @__PURE__ */ React.createElement("span", { className: "text-[13.5px] font-semibold text-right flex items-center gap-2" }, v, tag));
const Stat = ({ k, v, u }) => /* @__PURE__ */ React.createElement("div", { className: "rounded-2xl bg-white/[.05] px-3 py-2.5" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[9px] uppercase tracking-wider text-white/45" }, k), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[18px] leading-tight mt-1" }, v, /* @__PURE__ */ React.createElement("span", { className: "text-[10px] text-white/45 ml-1" }, u)));
const H3 = ({ k, t, right }) => /* @__PURE__ */ React.createElement("div", { className: "flex items-end justify-between mt-8 mb-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "kick" }, k), /* @__PURE__ */ React.createElement("h3", { className: "serif text-[22px] leading-tight mt-1" }, t)), right);
const DifPill = ({ d }) => /* @__PURE__ */ React.createElement("span", { className: "inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-0.5 rounded-full", style: { background: DC[d] + "26", color: d === "preta" ? "#e5e7eb" : DC[d], border: `1px solid ${d === "preta" ? "#e5e7eb55" : DC[d] + "55"}` } }, /* @__PURE__ */ React.createElement("span", null, SE.DIFS[d]), SE.DIFN[d]);
const trailDif = (d) => d.startsWith("Difícil") ? "vermelha" : d.startsWith("Fácil/") ? "azul" : d.startsWith("Fácil") ? "verde" : "azul";
function Detail({ id, ctx, onClose }) {
  const it = SE.byId[id];
  if (!it) return null;
  const isT = id.startsWith("t:");
  const C = SE.CATS[it.cat] || {};
  const W = ctx.season === "inverno";
  const fav = ctx.favs.has(id);
  const mapId = isT ? "x:tr_" + it.id : id;
  return /* @__PURE__ */ React.createElement(
    Panel,
    {
      kicker: isT ? "Trilho" : C.l,
      title: it.n,
      photo: it.ph,
      photoKind: "dawn",
      onClose,
      right: /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.toggleFav(id), "aria-label": "Favorito", className: `w-10 h-10 rounded-full grid place-items-center text-lg ${fav ? "bg-[#38BDF8] text-[#07131A]" : "glass"}` }, fav ? "♥" : "♡")
    },
    /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-28" }, it.cr && /* @__PURE__ */ React.createElement("div", { className: "text-[10.5px] text-white/35 mt-1" }, "Foto: ", it.cr, it.phNote ? " · " + it.phNote : ""), isT ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-2 mt-4" }, /* @__PURE__ */ React.createElement(DifPill, { d: trailDif(it.dif) }), /* @__PURE__ */ React.createElement(Tag, { k: "ref", label: "DADOS PUBLICADOS" })), it.winterWarn && W && /* @__PURE__ */ React.createElement("div", { className: "mt-4 rounded-2xl p-3.5 text-[13px] leading-snug", style: { background: "#f8717118", border: "1px solid #f8717155", color: "#fecaca" } }, "⚠️ ", it.note), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-2 mt-4" }, /* @__PURE__ */ React.createElement(Stat, { k: "Distância", v: f1(it.km), u: "km" }), /* @__PURE__ */ React.createElement(Stat, { k: "Dificuldade", v: it.dif.split("/")[0], u: "" }), /* @__PURE__ */ React.createElement(Stat, { k: "Tipo", v: it.circ, u: "" })), /* @__PURE__ */ React.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React.createElement(Row, { k: "Início", v: it.start }), /* @__PURE__ */ React.createElement(Row, { k: "Duração", v: it.dur || "Não publicada" }), /* @__PURE__ */ React.createElement(Row, { k: "Desnível positivo", v: it.gain ? `~${it.gain} m` : "Não publicado" }), /* @__PURE__ */ React.createElement(Row, { k: "Track GPS (GPX)", v: "Não incluído", tag: /* @__PURE__ */ React.createElement(Tag, { k: "off" }) }), /* @__PURE__ */ React.createElement(Row, { k: "Perfil altimétrico", v: "Indisponível sem GPX validado" })), /* @__PURE__ */ React.createElement("p", { className: "text-[14px] text-white/80 mt-5 leading-relaxed" }, it.hi), it.note && !(it.winterWarn && W) && /* @__PURE__ */ React.createElement("p", { className: "text-[13px] text-white/55 mt-3 leading-relaxed" }, it.note), /* @__PURE__ */ React.createElement("div", { className: "mt-5 rounded-2xl bg-white/[.04] p-4 text-[12.5px] text-white/65 leading-relaxed" }, /* @__PURE__ */ React.createElement("b", { className: "text-white/85" }, "Antes de ir:"), " confirma a meteorologia, leva água, agasalho e telemóvel carregado, avisa alguém do percurso e não saias dos trilhos. Em emergência liga 112.")) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-2 mt-4" }, /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-bold px-2 py-0.5 rounded-full", style: { background: (C.c || "#fff") + "22", color: C.c } }, C.e, " ", C.l), /* @__PURE__ */ React.createElement(Tag, { k: "aprox", label: "COORDENADAS APROX." })), /* @__PURE__ */ React.createElement("p", { className: "text-[14.5px] text-white/85 mt-4 leading-relaxed" }, it.d), /* @__PURE__ */ React.createElement("div", { className: "mt-4" }, it.alt && /* @__PURE__ */ React.createElement(Row, { k: "Altitude", v: num(it.alt) + " m" }), /* @__PURE__ */ React.createElement(Row, { k: "Distância à Torre", v: f1(kmTorre(it.lon, it.lat)) + " km", tag: /* @__PURE__ */ React.createElement("span", { className: "text-[10px] text-white/35" }, "linha reta") }), /* @__PURE__ */ React.createElement(Row, { k: "Coordenadas", v: /* @__PURE__ */ React.createElement("span", { className: "mono text-[12px]" }, it.lat.toFixed(3), "° N · ", Math.abs(it.lon).toFixed(3), "° W") }), it.acc && /* @__PURE__ */ React.createElement(Row, { k: "Acesso", v: it.acc }), it.addr && /* @__PURE__ */ React.createElement(Row, { k: "Morada", v: it.addr }), (it.cat === "comer" || it.cat === "dormir" || it.cat === "cultura") && /* @__PURE__ */ React.createElement(Row, { k: "Horário", v: it.h || "Não confirmado" }), it.tel && /* @__PURE__ */ React.createElement(Row, { k: "Contacto", v: /* @__PURE__ */ React.createElement("a", { href: "tel:" + it.tel, className: "text-[#38BDF8]" }, it.telS || it.tel) }), it.web && /* @__PURE__ */ React.createElement(Row, { k: "Website", v: /* @__PURE__ */ React.createElement("a", { href: it.web, target: "_blank", rel: "noreferrer", className: "text-[#38BDF8]" }, "Abrir ↗") }))), /* @__PURE__ */ React.createElement(Sources, { ids: it.src, upd: it.upd, className: "mt-5" }), /* @__PURE__ */ React.createElement("p", { className: "text-[11px] text-white/35 mt-2 leading-relaxed" }, "Coordenadas aproximadas para orientação no mapa; valida no local antes de navegar.")),
    /* @__PURE__ */ React.createElement("div", { className: "absolute left-0 right-0 bottom-0 px-4 pt-3 safe-bot flex gap-2 bg-gradient-to-t from-[#0B0E11] via-[#0B0E11] to-transparent" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "flex-1", onClick: () => {
      onClose();
      ctx.actions.openOnMap(mapId);
    } }, "Ver no mapa 3D"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => ctx.actions.maps(`${it.lat},${it.lon}`) }, "Direções"))
  );
}
const GCHIPS = [["tudo", "Tudo"], ["atividades", "Atividades"], ["trilhos", "Trilhos"], ["natureza", "Natureza"], ["aldeias", "Aldeias"], ["comer", "Comer"], ["dormir", "Dormir"], ["cultura", "Cultura"]];
const NAT = ["natureza", "lagoa", "cascata", "miradouro", "geossitio", "praia"];
function GuideCard({ id, ctx, big }) {
  const it = SE.byId[id];
  const isT = id.startsWith("t:");
  const C = SE.CATS[it.cat] || {};
  const fav = ctx.favs.has(id);
  return /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openDetail(id), className: `relative text-left rounded-[24px] overflow-hidden border border-[#262F3A] bg-[#151A21] flex-none ${big ? "w-[78%]" : "w-full"}` }, it.ph ? /* @__PURE__ */ React.createElement(Art, { kind: "dawn", photo: it.ph, h: big ? 230 : 130, round: 0 }) : /* @__PURE__ */ React.createElement("div", { className: "h-[70px] relative overflow-hidden", style: { background: `linear-gradient(135deg,${C.c || "#38BDF8"}33,#151A21)` } }, /* @__PURE__ */ React.createElement("span", { className: "absolute right-4 top-3 text-[40px] opacity-60" }, C.e)), fav && /* @__PURE__ */ React.createElement("span", { className: "absolute right-3 top-3 w-7 h-7 rounded-full bg-[#38BDF8] text-[#07131A] grid place-items-center text-xs" }, "♥"), /* @__PURE__ */ React.createElement("div", { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("span", { className: "kick", style: { color: C.c } }, isT ? "Trilho" : C.l), isT && /* @__PURE__ */ React.createElement(DifPill, { d: trailDif(it.dif) })), /* @__PURE__ */ React.createElement("div", { className: "serif text-[19px] leading-[1.08] mt-1.5" }, it.n), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-1.5 mono" }, isT ? `${f1(it.km)} km · ${it.circ}${it.dur ? " · " + it.dur : ""}` : `${f1(kmTorre(it.lon, it.lat))} km da Torre${it.alt ? " · " + num(it.alt) + " m" : ""}`)));
}
function Explore2({ ctx }) {
  const { season } = ctx;
  const W = season === "inverno";
  const [chip, setChip] = useState(ctx.guideChip || "tudo");
  const [q, setQ] = useState("");
  const all = useMemo(() => [...SE.POIS.filter((p) => !["parque", "emergencia"].includes(p.cat)).map((p) => "x:" + p.id), ...SE.TRAILS.map((t) => "t:" + t.id)], []);
  const filt = (id) => {
    const it = SE.byId[id];
    const c = it.cat;
    if (q && !(it.n + " " + (it.d || it.hi || "") + " " + (it.start || "")).toLowerCase().includes(q.toLowerCase())) return false;
    return chip === "tudo" || chip === "trilhos" && c === "trilho" || chip === "natureza" && NAT.includes(c) || chip === "aldeias" && c === "aldeia" || chip === "comer" && (c === "comer" || c === "produtos" || c === "cafe") || chip === "dormir" && c === "dormir" || chip === "cultura" && c === "cultura";
  };
  const list = all.filter(filt);
  const stays = Object.keys(STAYS).filter((k) => chip === "dormir" ? STAYS[k].cat === "dormir" : chip === "comer" ? STAYS[k].cat === "comer" : false).filter((k) => !q || STAYS[k].w.toLowerCase().includes(q.toLowerCase()));
  const feat = ["x:lagoa_comprida", "x:covao_conchos", "x:poco_inferno", "x:covao_ametade", "x:park_torre"];
  return /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-h-0 scroll pb-32" }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pt-4" }, /* @__PURE__ */ React.createElement("div", { className: "kick" }, "Guia da Serra · 12 meses"), /* @__PURE__ */ React.createElement("h1", { className: "serif text-[40px] leading-[.95] mt-2" }, "Explorar"), /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex items-center gap-2 rounded-2xl bg-white/[.06] border border-[#262F3A] px-4 h-12" }, /* @__PURE__ */ React.createElement("span", { className: "text-white/40" }, "⌕"), /* @__PURE__ */ React.createElement("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Lagoas, aldeias, trilhos, restaurantes…", className: "flex-1 bg-transparent outline-none text-[14.5px] text-white placeholder:text-white/35" }), q && /* @__PURE__ */ React.createElement("button", { onClick: () => setQ(""), className: "text-white/50" }, "✕"))), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 overflow-x-auto scroll px-5 mt-4" }, GCHIPS.map(([k, l]) => /* @__PURE__ */ React.createElement(Chip, { key: k, active: chip === k, onClick: () => setChip(k) }, l))), chip === "tudo" && !q && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-6 grid grid-cols-2 gap-2.5" }, [["⛷", "Centro de Ski", "Pistas, meios e neve", () => ctx.openPanel("ski")], ["🌡", "Condições", "Tempo, estradas, alertas", () => ctx.openPanel("cond")], ["🧭", "Planeador", "Roteiro do teu dia", () => ctx.openPanel("plan")], ["🆘", "Segurança", "SOS e contactos", () => ctx.openPanel("sos")], ["📍", W ? "Tracker GPS" : "Trilhos GPS", "Grava e exporta GPX", () => ctx.openPanel("tracker")], ["👥", "Grupo", "Combinar e reencontrar", () => ctx.openPanel("group")], ["🅿️", "Acessos", "Estradas e parques", () => ctx.openPanel("access")], ["🏆", "Desafios", "Pontos e níveis", () => ctx.openPanel("ranking")], ["📥", "Offline", "Usar sem rede", () => ctx.openPanel("offline")], W ? ["📋", "Mapa oficial", "Pistas e meios", () => ctx.setOfficial(true)] : ["🧑‍🏫", "Guias", "Marcar atividade", () => ctx.openPanel("school")]].map(([e, t, s, fn]) => /* @__PURE__ */ React.createElement("button", { key: t, onClick: fn, className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] p-4 text-left" }, /* @__PURE__ */ React.createElement("div", { className: "text-[24px]" }, e), /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14.5px] mt-2" }, t), /* @__PURE__ */ React.createElement("div", { className: "text-[11.5px] text-white/50 mt-0.5" }, s)))), /* @__PURE__ */ React.createElement(H3k, { k: "Destaques", t: "Lugares que não podes perder" }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3 overflow-x-auto scroll px-5 snap-x" }, feat.map((id) => /* @__PURE__ */ React.createElement(GuideCard, { key: id, id, ctx, big: true }))), /* @__PURE__ */ React.createElement("div", { className: "px-5" }, /* @__PURE__ */ React.createElement(H3, { k: "O território", t: "Serra da Estrela em números" }), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2.5" }, SE.FACTS.map(([v, l, s]) => /* @__PURE__ */ React.createElement("div", { key: l, className: "rounded-[20px] bg-[#151A21] border border-[#262F3A] p-4" }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[30px] leading-none text-[#38BDF8]" }, v), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/60 mt-2 leading-snug" }, l), /* @__PURE__ */ React.createElement("div", { className: "mt-2" }, /* @__PURE__ */ React.createElement(Tag, { k: s === "edit" ? "edit" : "ref", label: s === "vp" ? "VISITPORTUGAL" : s === "guia" ? "ICNF · VIA GUIA" : "EDITORIAL" }))))), /* @__PURE__ */ React.createElement(H3, { k: "Gastronomia", t: "Sabores da Beira" }), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] divide-y divide-white/[.07]" }, SE.GASTRO.map(([e, t, d]) => /* @__PURE__ */ React.createElement("div", { key: t, className: "flex gap-3 p-4" }, /* @__PURE__ */ React.createElement("span", { className: "text-[24px]" }, e), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px]" }, t), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] text-white/55 mt-0.5" }, d))))), /* @__PURE__ */ React.createElement("div", { className: "mt-2" }, /* @__PURE__ */ React.createElement(Tag, { k: "edit" })), /* @__PURE__ */ React.createElement("div", { className: "mt-6 rounded-[24px] p-5 border border-[#262F3A]", style: { background: "linear-gradient(150deg,#2a2140,#151A21)" } }, /* @__PURE__ */ React.createElement("div", { className: "kick", style: { color: "#9AA6B2" } }, "Geopark Estrela · UNESCO"), /* @__PURE__ */ React.createElement("div", { className: "serif text-[24px] leading-tight mt-2" }, "Uma montanha moldada pelo gelo."), /* @__PURE__ */ React.createElement("p", { className: "text-[13px] text-white/65 mt-2 leading-relaxed" }, "Vales em U, moreias, lagoas e granitos marcados pela última glaciação. Desde 2020, nove municípios em torno da serra formam o Geopark Estrela."), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-4 flex-wrap" }, ["x:vale_zezere", "x:covao_conchos", "x:cantaros", "x:cabeca_velha"].map((id) => /* @__PURE__ */ React.createElement("button", { key: id, onClick: () => ctx.openDetail(id), className: "text-[12px] font-semibold px-3 h-8 rounded-full bg-white/10" }, SE.byId[id].n.split(" (")[0]))), /* @__PURE__ */ React.createElement(Sources, { ids: ["vp", "geo"], className: "mt-3" })))), chip === "atividades" ? /* @__PURE__ */ React.createElement(Activities, { ctx }) : /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-6" }, chip !== "tudo" || q ? /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/45 mb-3 mono" }, list.length + stays.length, " resultados") : /* @__PURE__ */ React.createElement(H3, { k: "Tudo", t: "Natureza, aldeias, trilhos e mesa" }), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 gap-3" }, list.map((id) => /* @__PURE__ */ React.createElement(GuideCard, { key: id, id, ctx })), stays.map((k) => {
    const s = STAYS[k];
    return /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => ctx.actions.openStay(k), className: "rounded-[24px] overflow-hidden bg-[#151A21] border border-[#262F3A] text-left" }, /* @__PURE__ */ React.createElement(Art, { kind: "dawn", photo: s.cat === "comer" ? "restaur" : "chalet", h: 110, round: 0 }), /* @__PURE__ */ React.createElement("div", { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "kick", style: { color: s.cat === "comer" ? "#fb7185" : "#F59E0B" } }, s.cat === "comer" ? "Restaurante" : "Alojamento"), /* @__PURE__ */ React.createElement("div", { className: "serif text-[19px] leading-tight mt-1.5" }, s.w), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-1" }, s.where), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] text-white/65 mt-1.5 leading-snug" }, s.desc)));
  })), (chip === "comer" || chip === "dormir") && /* @__PURE__ */ React.createElement("p", { className: "text-[11.5px] text-white/40 mt-4 leading-relaxed" }, "Só listamos estabelecimentos confirmados em fontes públicas. Horários, preços e avaliações aparecem quando houver fonte. Cafés e bares: ainda sem registos verificados."), list.length + stays.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "text-center text-white/50 py-10" }, "Sem resultados.")));
}
const H3k = ({ k, t }) => /* @__PURE__ */ React.createElement("div", { className: "px-5" }, /* @__PURE__ */ React.createElement(H3, { k, t }));
function Activities({ ctx }) {
  const W = ctx.season === "inverno";
  const L = SE.ATIV[ctx.season];
  const nm = (id) => {
    if (id.startsWith("x:")) return SE.byId[id].n.split(" (")[0].split(" —")[0];
    const p = PL[id.slice(2)];
    return p ? p.name : id;
  };
  return /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-6" }, /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] text-white/55 leading-relaxed mb-4" }, W ? "Atividades de inverno" : "Atividades de verão", " com local verificado. Onde ainda não há operador confirmado, dizemo-lo."), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-3" }, L.map((a) => {
    const ex = a.exp && EXPERIENCES[ctx.season].find((x) => x.id === a.exp);
    return /* @__PURE__ */ React.createElement("div", { key: a.id, className: "rounded-[24px] bg-[#151A21] border border-[#262F3A] p-5" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-start gap-4" }, /* @__PURE__ */ React.createElement("div", { className: "w-12 h-12 rounded-2xl bg-white/[.07] grid place-items-center text-[24px] flex-none" }, a.e), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[21px] leading-tight" }, a.n), /* @__PURE__ */ React.createElement("p", { className: "text-[13px] text-white/65 mt-1.5 leading-snug" }, a.d))), a.where.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5 flex-wrap mt-3.5" }, a.where.map((w) => /* @__PURE__ */ React.createElement("button", { key: w, onClick: () => w.startsWith("x:") ? ctx.openDetail(w) : ctx.actions.openOnMap(w), className: "text-[11.5px] font-semibold px-2.5 h-7 rounded-full bg-white/[.08]" }, "📍 ", nm(w)))), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-4" }, a.go === "ski" && /* @__PURE__ */ React.createElement(Btn, { className: "!h-10 !text-[13px] flex-1", onClick: () => ctx.openPanel("ski") }, "Centro de Ski"), ex && /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", className: "!h-10 !text-[13px] flex-1", onClick: () => ctx.openExp(ex) }, "Experiência · ", eur0(ex.p)), !a.go && !ex && /* @__PURE__ */ React.createElement("div", { className: "text-[11.5px] text-white/40" }, "Sem reservas integradas — contacta operadores licenciados.")), a.src && /* @__PURE__ */ React.createElement(Sources, { ids: [a.src], className: "mt-3" }));
  })));
}
function SkiCenter({ ctx, onClose }) {
  const { S, wxv, demo, season } = ctx;
  const W = season === "inverno";
  const K = SE.SKI;
  const tw = wxv.data && wxv.data.torre, bs = wxv.data && wxv.data.estancia;
  const st3 = { torre: "torre", covao: "covao", estadio: "estadio", viriato: "viriato", lagoa: "lagoa", pan: "pan", muro: "muro", ini: "ini", base: "base" };
  const PR = ({ p, nat }) => {
    const st = p.id3d ? S.pistas[p.id3d] : null;
    return /* @__PURE__ */ React.createElement("div", { className: "py-3.5 border-b border-white/[.07]" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "w-7 h-7 rounded-lg grid place-items-center text-[12px] font-black flex-none", style: { background: p.d === "preta" ? "#e5e7eb" : DC[p.d], color: p.d === "preta" ? "#0B0E11" : "#0B0E11" } }, SE.DIFS[p.d]), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14.5px] leading-tight" }, p.n, p.snow && /* @__PURE__ */ React.createElement("span", { className: "ml-1.5 text-[11px]", title: "Canhões de neve" }, "❄")), /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-white/45 mt-0.5" }, num(p.len), " m · ", p.drop ? p.drop + " m desnível" : "desnível a confirmar", " · ", SE.DIFN[p.d])), st && /* @__PURE__ */ React.createElement(Badge, { st }), nat && !st && /* @__PURE__ */ React.createElement("span", { className: "text-[10.5px] text-white/40" }, "com neve suficiente")), p.note && /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-[#F59E0B]/80 mt-1.5 pl-10 leading-snug" }, p.note), p.id3d && W && /* @__PURE__ */ React.createElement("button", { onClick: () => {
      onClose();
      ctx.startRide("run", p.id3d);
    }, className: "ml-10 mt-2 text-[12px] font-bold text-[#38BDF8]" }, "🎥 Descer em 3D (traçado esquemático) →"));
  };
  return /* @__PURE__ */ React.createElement(Panel, { kicker: "Inverno · 1.851 – 1.988 m", title: "Centro de Ski", photo: "ski", photoKind: "snow", onClose }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 flex-wrap mt-2" }, /* @__PURE__ */ React.createElement(Tag, { k: "ref", label: "VALORES DE REFERÊNCIA DO OPERADOR" }), demo ? /* @__PURE__ */ React.createElement(Tag, { k: "sim", label: "ESTADOS SIMULADOS" }) : /* @__PURE__ */ React.createElement(Tag, { k: "off", label: "ESTADOS SEM FONTE" })), /* @__PURE__ */ React.createElement("p", { className: "text-[12px] text-white/45 mt-2 leading-relaxed" }, "Comprimentos, desníveis e dificuldades vêm do mapa oficial. Não representam o estado operacional atual."), /* @__PURE__ */ React.createElement(H3, { k: "Condições", t: "Neve e tempo na estância", right: /* @__PURE__ */ React.createElement(Tag, { k: wxv.kind }) }), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-2" }, /* @__PURE__ */ React.createElement(Stat, { k: "Torre", v: fi(tw && tw.t), u: "°C" }), /* @__PURE__ */ React.createElement(Stat, { k: "Base", v: fi(bs && bs.t), u: "°C" }), /* @__PURE__ */ React.createElement(Stat, { k: "Sensação", v: fi(tw && tw.feel), u: "°C" }), /* @__PURE__ */ React.createElement(Stat, { k: "Vento", v: fi(tw && tw.wind), u: "km/h" }), /* @__PURE__ */ React.createElement(Stat, { k: "Visib.", v: tw && tw.vis != null ? f1(tw.vis) : "—", u: "km" }), /* @__PURE__ */ React.createElement(Stat, { k: "Neve acum.", v: demo && W ? fi(SC[ctx.scen].snow) : "—", u: "cm" })), /* @__PURE__ */ React.createElement("p", { className: "text-[11px] text-white/40 mt-2 leading-relaxed" }, wxv.kind === "cache" ? "Última cópia guardada (sem ligação à fonte). Não é medição no local." : wxv.kind === "model" ? "Previsão de modelo meteorológico, não é medição no local." : "Sem fonte meteorológica disponível.", " A neve acumulada só aparece com medição do operador. Atualizado ", hhmm(wxv.at), "."), /* @__PURE__ */ React.createElement(H3, { k: "Teleféricos", t: "Meios mecânicos" }), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-3" }, K.lifts.map((l) => {
    const st = S.lifts[l.id];
    return /* @__PURE__ */ React.createElement("div", { key: l.id, className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-start justify-between gap-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-[#38BDF8]" }, l.id), /* @__PURE__ */ React.createElement("div", { className: "serif text-[21px] leading-tight mt-0.5" }, l.n), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-1" }, l.tipo)), /* @__PURE__ */ React.createElement(Badge, { st })), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-2 mt-3" }, /* @__PURE__ */ React.createElement(Stat, { k: "Capacidade", v: num(l.cap), u: "pax/h" }), /* @__PURE__ */ React.createElement(Stat, { k: "Desnível", v: l.drop, u: "m" }), /* @__PURE__ */ React.createElement(Stat, { k: "Fila", v: demo && st === "open" ? ctx.queues[l.id] : "—", u: "min" })), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/55 mt-3" }, /* @__PURE__ */ React.createElement("b", { className: "text-white/75" }, "Pistas servidas:"), " ", l.serve, " ", /* @__PURE__ */ React.createElement("span", { className: "text-white/35" }, "(lido no mapa oficial)")), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/45 mt-1" }, "Horário: não publicado na app — confirmar com o operador."), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "w-full mt-3 !h-11", onClick: () => {
      onClose();
      ctx.startRide("lift", l.id);
    } }, l.id === "L1" ? "🚡 POV da telecadeira em 3D" : l.id === "L4" ? "🎥 Subir no tapete em 3D" : "🎥 Subir no teleski em 3D"));
  })), /* @__PURE__ */ React.createElement(H3, { k: "Pistas balizadas", t: `${K.balizadas.length} pistas` }), /* @__PURE__ */ React.createElement("div", null, K.balizadas.map((p) => /* @__PURE__ */ React.createElement(PR, { key: p.n, p }))), /* @__PURE__ */ React.createElement(H3, { k: "Pistas naturais", t: "Abrem com neve suficiente" }), /* @__PURE__ */ React.createElement("div", null, K.naturais.map((p) => /* @__PURE__ */ React.createElement(PR, { key: p.n, p, nat: true }))), /* @__PURE__ */ React.createElement(H3, { k: "Snowpark", t: "Três linhas" }), /* @__PURE__ */ React.createElement("div", null, K.snowpark.map((p) => /* @__PURE__ */ React.createElement(PR, { key: p.n, p: { ...p, drop: null }, nat: true }))), /* @__PURE__ */ React.createElement("p", { className: "text-[11.5px] text-white/45 mt-2" }, "No snowpark aconselha-se o uso de capacete."), /* @__PURE__ */ React.createElement(H3, { k: "Serviços", t: "Escola, aluguer e apoio" }), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] divide-y divide-white/[.07]" }, [["🧑‍🏫", "Escola de ski e snowboard", "Aulas individuais e de grupo"], ["🎿", "Aluguer de equipamento", "Ski, snowboard e trenós"], ["🛷", "Zona de trenós", "Entrada própria, separada das pistas"], ["☕", "Restauração", "Base e cume (assinalados no mapa oficial)"], ["➕", "Primeiros socorros", "Junto à entrada da estância"]].map(([e, t, d]) => /* @__PURE__ */ React.createElement("div", { key: t, className: "flex gap-3 p-4 items-center" }, /* @__PURE__ */ React.createElement("span", { className: "text-xl w-7 text-center" }, e), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px]" }, t), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50" }, d))))), /* @__PURE__ */ React.createElement("p", { className: "text-[12px] text-white/50 mt-3 leading-relaxed" }, "Sem reservas integradas com o operador: as marcações de aulas e aluguer fazem-se diretamente com a estância."), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", className: "w-full mt-3", onClick: () => openUrl(SE.SRC.op.u) }, "Abrir site do operador ↗"), /* @__PURE__ */ React.createElement(Sources, { ids: ["mapa", "op", "guia"], upd: SE.UPD, className: "mt-4" })));
}
function CondCenter({ ctx, onClose }) {
  const { wxv, roads, demo, season, alerts } = ctx;
  const [t, setT] = useState(ctx.panelArg || "meteo");
  const W = season === "inverno";
  return /* @__PURE__ */ React.createElement(Panel, { kicker: "Condições da montanha", title: "Hoje na serra", onClose, right: /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("sos"), className: "h-10 px-4 rounded-full font-black text-[13px] bg-[#ef4444] text-white" }, "SOS") }, /* @__PURE__ */ React.createElement("div", { className: "sticky top-0 z-10 bg-[#0B0E11] px-4 pt-3 pb-3 border-b border-white/[.06]" }, /* @__PURE__ */ React.createElement("div", { className: "flex rounded-2xl bg-white/[.06] p-1" }, [["meteo", "Tempo"], ["estradas", "Estradas"], ["cams", "Webcams"], ["alertas", "Alertas" + (alerts.length ? ` · ${alerts.length}` : "")]].map(([k, l]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => setT(k), className: `flex-1 h-9 rounded-xl text-[12.5px] font-bold transition ${t === k ? "bg-[#38BDF8] text-[#07131A]" : "text-white/65"}` }, l)))), /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, t === "meteo" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "mt-4 rounded-[20px] p-3.5 flex items-start gap-3 text-[12.5px] leading-snug", style: { background: wxv.kind === "model" || wxv.kind === "cache" ? "#7dd3fc14" : "#fbbf2414", border: `1px solid ${wxv.kind === "model" || wxv.kind === "cache" ? "#7dd3fc44" : "#fbbf2444"}` } }, /* @__PURE__ */ React.createElement(Tag, { k: wxv.kind }), /* @__PURE__ */ React.createElement("div", { className: "flex-1 text-white/75" }, wxv.kind === "cache" ? /* @__PURE__ */ React.createElement(React.Fragment, null, "Sem ligação à fonte: a mostrar a última cópia, de ", hhmm(wxv.at), ". Não é medição no local.") : wxv.kind === "model" ? /* @__PURE__ */ React.createElement(React.Fragment, null, "Open-Meteo · previsão de modelo por altitude. Observação ", hhmm(ctx.wxs.obsTime), ", consulta ", hhmm(ctx.wxs.fetchedAt), ". Não é medição no local.") : /* @__PURE__ */ React.createElement(React.Fragment, null, "Ligação a Open-Meteo ", ctx.wxs.status === "loading" ? "em curso…" : "indisponível neste ambiente", ctx.wxs.err ? ` (${ctx.wxs.err})` : "", ". ", demo ? "A mostrar valores simulados, identificados como tal." : "Sem dados para mostrar."), /* @__PURE__ */ React.createElement("button", { onClick: ctx.retryWx, className: "block mt-1.5 font-bold text-[#38BDF8]" }, "Tentar novamente"))), wxv.data ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(H3, { k: "Por local e altitude", t: "Agora" }), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] overflow-hidden" }, SE.WX_LOC.filter((l) => wxv.data[l[0]]).map(([k, n, , , alt2]) => {
    const d = wxv.data[k];
    const [e, l] = WCODE(d.code);
    return /* @__PURE__ */ React.createElement("div", { key: k, className: "flex items-center gap-3 px-4 py-3 border-b border-white/[.06] last:border-0" }, /* @__PURE__ */ React.createElement("span", { className: "text-[22px] w-8 text-center" }, e), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px] leading-tight" }, n), /* @__PURE__ */ React.createElement("div", { className: "mono text-[10.5px] text-white/45" }, num(alt2), " m · ", l)), /* @__PURE__ */ React.createElement("div", { className: "text-right" }, /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[20px] leading-none" }, fi(d.t), "°"), /* @__PURE__ */ React.createElement("div", { className: "mono text-[10.5px] text-white/50 mt-1" }, "💨 ", fi(d.wind), "–", fi(d.gust), " km/h")));
  })), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-2 mt-3" }, (() => {
    const d = wxv.data.torre;
    return [["Sensação", fi(d.feel), "°C"], ["Humidade", fi(d.hum), "%"], ["Precip.", f1(d.precip), "mm"], ["Neve (h)", f1(d.snowf), "cm"], ["Visib.", d.vis != null ? f1(d.vis) : "—", "km"], ["Rajadas", fi(d.gust), "km/h"]].map(([k, v, u]) => /* @__PURE__ */ React.createElement(Stat, { key: k, k: k + " · Torre", v, u }));
  })()), /* @__PURE__ */ React.createElement(H3, { k: "Próximas horas", t: "Torre · 24 h" }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 overflow-x-auto scroll -mx-1 px-1" }, wxv.hourly.slice(0, 24).filter((_, i) => i % 2 === 0).map((h) => /* @__PURE__ */ React.createElement("div", { key: h.t, className: "flex-none w-[58px] rounded-2xl bg-[#151A21] border border-[#262F3A] py-2.5 text-center" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] text-white/45" }, new Date(h.t).getHours(), "h"), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[16px] mt-1" }, fi(h.temp), "°"), /* @__PURE__ */ React.createElement("div", { className: "mono text-[9.5px] text-white/45 mt-1" }, fi(h.wind), "km/h")))), /* @__PURE__ */ React.createElement(H3, { k: "Previsão", t: "Próximos dias" }), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] divide-y divide-white/[.06]" }, wxv.daily.map((d, i) => {
    const [e] = WCODE(d.code);
    return /* @__PURE__ */ React.createElement("div", { key: d.t, className: "flex items-center gap-3 px-4 py-3" }, /* @__PURE__ */ React.createElement("span", { className: "w-16 text-[13px] font-semibold" }, i === 0 ? "Hoje" : new Date(d.t).toLocaleDateString("pt-PT", { weekday: "short", day: "numeric" })), /* @__PURE__ */ React.createElement("span", { className: "text-[20px]" }, e), /* @__PURE__ */ React.createElement("span", { className: "flex-1 mono text-[11px] text-white/50" }, d.snow > 0 ? `❄ ${f1(d.snow)} cm` : "", " ", d.gust ? `· rajadas ${fi(d.gust)}` : ""), /* @__PURE__ */ React.createElement("span", { className: "mono text-[13px]" }, /* @__PURE__ */ React.createElement("b", null, fi(d.max), "°"), " ", /* @__PURE__ */ React.createElement("span", { className: "text-white/45" }, fi(d.min), "°")));
  }))) : /* @__PURE__ */ React.createElement("div", { className: "text-center text-white/50 py-12" }, "Sem dados meteorológicos."), /* @__PURE__ */ React.createElement(Sources, { ids: ["meteo", "ipma"], className: "mt-4" })), t === "estradas" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex items-center gap-2 flex-wrap" }, demo ? /* @__PURE__ */ React.createElement(Tag, { k: "sim", label: "ESTADOS SIMULADOS" }) : /* @__PURE__ */ React.createElement(Tag, { k: "off" }), /* @__PURE__ */ React.createElement("span", { className: "text-[12px] text-white/50" }, "Sem ligação a uma fonte oficial em direto.")), /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex flex-col gap-2.5" }, SE.ROAD_SEGS.map((r) => {
    const [l, c] = RS[roads[r.id]];
    return /* @__PURE__ */ React.createElement("div", { key: r.id, className: "rounded-[20px] bg-[#151A21] border border-[#262F3A] p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-start justify-between gap-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14.5px] leading-tight" }, r.n), /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-white/45 mt-1" }, r.via)), /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap", style: { background: c + "22", color: c } }, l)), r.route && /* @__PURE__ */ React.createElement("button", { onClick: () => {
      onClose();
      ctx.openRoute(r.route);
    }, className: "mt-2.5 text-[12px] font-bold text-[#38BDF8]" }, "Ver percurso no mapa 3D →"));
  })), W && /* @__PURE__ */ React.createElement("div", { className: "mt-4 rounded-[20px] p-4 text-[12.5px] leading-relaxed text-white/70 bg-white/[.04]" }, "No inverno leva correntes, confirma o estado dos acessos antes de sair e não assumas que um troço está aberto com base em informação antiga."), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "w-full mt-4", onClick: () => openUrl(SE.SRC.neve.u) }, "Ver estado oficial em Neve na Estrada ↗"), /* @__PURE__ */ React.createElement(Sources, { ids: ["neve"], className: "mt-3" })), t === "cams" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "mt-4 rounded-[24px] overflow-hidden border border-[#262F3A] relative" }, /* @__PURE__ */ React.createElement(Art, { kind: "aurora", photo: "torrecume", h: 200, round: 0 }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 p-5 flex flex-col justify-end", style: { background: "linear-gradient(0deg,rgba(11,14,17,.92),transparent 60%)" } }, /* @__PURE__ */ React.createElement(Tag, { k: "ext" }), /* @__PURE__ */ React.createElement("div", { className: "serif text-[22px] mt-2 leading-tight" }, "Webcams da estância"), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] text-white/65 mt-1" }, "Imagens disponibilizadas pela estância a sites de neve."))), /* @__PURE__ */ React.createElement("p", { className: "text-[12.5px] text-white/55 mt-3 leading-relaxed" }, "Não incorporamos imagens sem autorização e não simulamos transmissões. Abre a fonte para ver as imagens atuais e a hora de cada uma."), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "w-full mt-3", onClick: () => openUrl(SE.SRC.cams.u) }, "Abrir webcams ↗"), /* @__PURE__ */ React.createElement(Sources, { ids: ["cams"], className: "mt-3" })), t === "alertas" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex flex-col gap-2.5" }, alerts.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "text-center text-white/50 py-8" }, "Sem alertas ativos."), alerts.map((a) => /* @__PURE__ */ React.createElement("div", { key: a.id, className: "rounded-[20px] p-4 border", style: { background: a.c + "12", borderColor: a.c + "44" } }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("span", { className: "text-lg" }, a.i), /* @__PURE__ */ React.createElement("span", { className: "font-bold text-[14px] flex-1" }, a.t), /* @__PURE__ */ React.createElement(Tag, { k: a.k })), /* @__PURE__ */ React.createElement("p", { className: "text-[12.5px] text-white/70 mt-1.5 leading-snug" }, a.d)))), /* @__PURE__ */ React.createElement(H3, { k: "Recomendações", t: "Segurança na montanha" }), /* @__PURE__ */ React.createElement("ul", { className: "text-[13px] text-white/70 leading-relaxed space-y-2" }, ["Consulta a meteorologia e os avisos do IPMA antes de sair.", "Avisa alguém do percurso e da hora prevista de regresso.", "Leva água, agasalho, proteção solar e telemóvel carregado.", "Não saias dos trilhos sinalizados; acima dos 1.500 m o tempo muda depressa.", "No verão, respeita os avisos de risco de incêndio e as restrições do Parque Natural."].map((x) => /* @__PURE__ */ React.createElement("li", { key: x, className: "flex gap-2" }, /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8]" }, "—"), x))), /* @__PURE__ */ React.createElement(Sources, { ids: ["ipma", "icnf"], className: "mt-4" }))));
}
function SOS({ ctx, onClose }) {
  const [loc, setLoc] = useState(null);
  const [msg, setMsg] = useState("");
  const share = () => {
    if (!ctx.consent) {
      setMsg("Ativa primeiro a partilha de localização nas Definições.");
      return;
    }
    if (!navigator.geolocation) {
      setMsg("Este dispositivo não permite obter a localização.");
      return;
    }
    setMsg("A obter localização…");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const { latitude: la, longitude: lo, accuracy: ac } = p.coords;
        setLoc({ la, lo, ac });
        const url = `https://maps.google.com/?q=${la.toFixed(5)},${lo.toFixed(5)}`;
        const text = `Preciso de ajuda. A minha localização: ${la.toFixed(5)}, ${lo.toFixed(5)} (±${Math.round(ac)} m) ${url}`;
        if (navigator.share) navigator.share({ title: "A minha localização", text: window.stripEmoji(text) }).then(() => setMsg("Partilhado com o contacto que escolheste.")).catch(() => setMsg("Partilha cancelada. Podes copiar as coordenadas abaixo."));
        else if (navigator.clipboard) navigator.clipboard.writeText(window.stripEmoji(text)).then(() => setMsg("Coordenadas copiadas. Cola-as numa mensagem.")).catch(() => setMsg("Copia as coordenadas abaixo."));
      },
      (e) => setMsg("Não foi possível obter a localização (" + (e.message || "sem permissão") + ")."),
      { enableHighAccuracy: true, timeout: 12e3 }
    );
  };
  return /* @__PURE__ */ React.createElement(Panel, { kicker: "Segurança", title: "SOS e emergência", onClose }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement("a", { href: "tel:112", className: "mt-5 flex items-center gap-4 rounded-[26px] p-5 bg-[#ef4444] text-white" }, /* @__PURE__ */ React.createElement("span", { className: "text-[34px]" }, "📞"), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[34px] leading-none" }, "Ligar 112"), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] opacity-90 mt-1" }, "Número europeu de emergência")), /* @__PURE__ */ React.createElement("span", { className: "text-2xl" }, "→")), /* @__PURE__ */ React.createElement("button", { onClick: share, className: "mt-3 w-full flex items-center gap-4 rounded-[22px] p-4 bg-[#151A21] border border-[#262F3A] text-left" }, /* @__PURE__ */ React.createElement("span", { className: "text-[26px]" }, "📍"), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[15px]" }, "Partilhar a minha localização"), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-0.5" }, "Envia as coordenadas a um contacto à tua escolha"))), msg && /* @__PURE__ */ React.createElement("div", { className: "mt-3 text-[12.5px] text-white/70" }, msg), loc && /* @__PURE__ */ React.createElement("div", { className: "mt-2 mono text-[13px] rounded-xl bg-white/[.06] px-3 py-2 select-all" }, loc.la.toFixed(5), ", ", loc.lo.toFixed(5), " (±", Math.round(loc.ac), " m)"), /* @__PURE__ */ React.createElement("div", { className: "mt-4 rounded-[18px] p-3.5 text-[12px] leading-snug", style: { background: "#fbbf2414", border: "1px solid #fbbf2444", color: "#fde68a" } }, "A app não contacta automaticamente os serviços de emergência. Usa o botão 112 ou partilha a localização com quem escolheres."), /* @__PURE__ */ React.createElement(H3, { k: "Contactos", t: "Números úteis" }), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] divide-y divide-white/[.07]" }, [["112", "Emergência (ambulância, bombeiros, polícia)", "112"], ["SNS 24", "Linha de saúde", "808242424"]].map(([n, d, t]) => /* @__PURE__ */ React.createElement("a", { key: n, href: "tel:" + t, className: "flex items-center gap-3 p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[15px]" }, n), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50" }, d)), /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8] font-bold text-[13px]" }, "Ligar")))), /* @__PURE__ */ React.createElement(H3, { k: "Perto de ti", t: "Socorro e saúde" }), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2" }, SE.POIS.filter((p) => p.cat === "emergencia").map((p) => /* @__PURE__ */ React.createElement("button", { key: p.id, onClick: () => ctx.openDetail("x:" + p.id), className: "rounded-[18px] bg-[#151A21] border border-[#262F3A] p-3.5 text-left flex items-center gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-xl" }, "🚑"), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[13.5px]" }, p.n), /* @__PURE__ */ React.createElement("div", { className: "text-[11.5px] text-white/45" }, f1(kmTorre(p.lon, p.lat)), " km da Torre (linha reta)")))))));
}
const STARTS = { covilha: "Covilhã", seia: "Seia", manteigas: "Manteigas", guarda: "Guarda", gouveia: "Gouveia", penhassaude: "Penhas da Saúde" };
const VISIT = { lagoa: 45, cascata: 60, miradouro: 20, geossitio: 40, natureza: 50, praia: 90, aldeia: 50, comer: 90, produtos: 20, cultura: 75, ski: 180 };
const INTS = [["neve", "❄", "Neve e ski"], ["natureza", "🌲", "Natureza"], ["aventura", "🥾", "Trilhos"], ["gastronomia", "🧀", "Gastronomia"], ["cultura", "🏛", "Cultura e aldeias"], ["familia", "👨‍👩‍👧", "Família"]];
function planTrip({ start, dur, ints, season, roadsBad }) {
  const s0 = PL[start];
  const budget = { meio: 240, dia: 480, dois: 960 }[dur];
  const W = season === "inverno";
  let C = [];
  const add = (id, n, lon, lat, alt2, cat, visit, score) => C.push({ id, n, lon, lat, alt: alt2, cat, visit, score });
  SE.POIS.forEach((p) => {
    let s = 0;
    const c = p.cat;
    if (ints.natureza && NAT.includes(c)) s += 3;
    if (ints.cultura && (c === "cultura" || c === "aldeia")) s += 3;
    if (ints.gastronomia && (c === "comer" || c === "produtos")) s += 3;
    if (ints.familia && (c === "praia" || c === "lagoa" || c === "natureza")) s += 1.5;
    if (c === "praia" && W) s -= 4;
    if (["parque", "emergencia", "dormir", "meteo"].includes(c)) s = 0;
    if (s > 0) add("x:" + p.id, p.n, p.lon, p.lat, p.alt, c, VISIT[c] || 45, s + (p.ph ? 1 : 0));
  });
  if (ints.neve && W) add("g:estancia", "Estância de Ski", ESTANCIA[0], ESTANCIA[1], 1851, "ski", 180, 6);
  if (ints.neve || ints.natureza) add("g:torre", "Torre", TORRE_LL[0], TORRE_LL[1], 1993, "miradouro", 35, ints.neve ? 4.5 : 2.5);
  if (ints.aventura) SE.TRAILS.filter((t) => !W || t.season === "all").forEach((t) => {
    const m = Math.round(t.km / 3.2 * 60 * (t.dif.startsWith("Difícil") ? 1.4 : 1));
    if (m <= budget * 0.65) add("t:" + t.id, t.n, t.lon, t.lat, null, "trilho", m, 3 + (t.km < 8 ? 1 : 0));
  });
  const excluded = [];
  const HIGH = ["g:estancia", "g:torre", "x:lagoa_comprida", "x:covao_conchos", "t:conchos", "x:cantaros", "x:bancas_torre", "t:pr5", "x:covao_ametade", "x:nasc_zezere", "t:loriga"];
  if (roadsBad) C = C.filter((c) => {
    const bad = HIGH.includes(c.id) || c.alt && c.alt >= 1500;
    if (bad) excluded.push(c.n);
    return !bad;
  });
  const out = [];
  let cur = { lon: s0.lon, lat: s0.lat }, tm = 0;
  const used = /* @__PURE__ */ new Set();
  const maxN = dur === "meio" ? 3 : dur === "dia" ? 5 : 9;
  while (out.length < maxN) {
    let best = null, bs = -1e9;
    C.forEach((c) => {
      if (used.has(c.id)) return;
      const km = hav([cur.lon, cur.lat], [c.lon, c.lat]) * 1.4;
      const dr = km / 38 * 60;
      if (tm + dr + c.visit > budget) return;
      const sc = c.score * 10 - dr * 0.32;
      if (sc > bs) {
        bs = sc;
        best = { c, km, dr };
      }
    });
    if (!best) break;
    used.add(best.c.id);
    out.push({ ...best.c, km: best.km, drive: Math.round(best.dr), at: Math.round(tm + best.dr) });
    tm += best.dr + best.c.visit;
    cur = best.c;
  }
  if (dur !== "meio" && !out.some((o) => o.cat === "comer") && out.length) {
    const k = out.findIndex((o) => o.at >= 180);
    const ref = out[Math.max(0, k < 0 ? out.length - 1 : k - 1)];
    const rs = SE.POIS.filter((p) => p.cat === "comer").map((p) => ({ p, d: hav([ref.lon, ref.lat], [p.lon, p.lat]) })).sort((a, b) => a.d - b.d)[0];
    if (rs && rs.d < 25 && !(roadsBad && rs.p.alt >= 1500)) {
      const ins = k < 0 ? out.length : k;
      out.splice(ins, 0, { id: "x:" + rs.p.id, n: rs.p.n, lon: rs.p.lon, lat: rs.p.lat, cat: "comer", visit: 75, km: rs.d * 1.4, drive: Math.round(rs.d * 1.4 / 38 * 60), lunch: 1 });
      let t2 = 0, c2 = { lon: s0.lon, lat: s0.lat };
      out.forEach((o) => {
        const km = hav([c2.lon, c2.lat], [o.lon, o.lat]) * 1.4;
        o.km = km;
        o.drive = Math.round(km / 38 * 60);
        o.at = Math.round(t2 + o.drive);
        t2 = o.at + o.visit;
        c2 = o;
      });
      tm = t2;
    }
  }
  return { stops: out, excluded, total: Math.round(tm), start: s0 };
}
function Planner({ ctx, onClose }) {
  const { season, roads, demo } = ctx;
  const W = season === "inverno";
  const [start, setStart] = useState("covilha");
  const [dur, setDur] = useState("dia");
  const [ints, setInts] = useState(W ? { neve: 1, gastronomia: 1 } : { natureza: 1, aventura: 1 });
  const [res, setRes] = useState(null);
  const roadsBad = W && demo && ["pen_torre", "seia_torre"].some((k) => roads[k] === "closed");
  const resRef = useRef(null);
  const go = () => {
    setRes(planTrip({ start, dur, ints, season, roadsBad }));
    setTimeout(() => {
      resRef.current && resRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };
  const clock = (m) => {
    const d = /* @__PURE__ */ new Date();
    d.setHours(9, 0, 0, 0);
    d.setMinutes(d.getMinutes() + m);
    return d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
  };
  return /* @__PURE__ */ React.createElement(Panel, { kicker: "Planeador inteligente", title: "Planeia o teu dia", onClose }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement(H3, { k: "1 · Partida", t: "De onde sais?" }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 flex-wrap" }, Object.keys(STARTS).map((k) => /* @__PURE__ */ React.createElement(Chip, { key: k, active: start === k, onClick: () => setStart(k) }, STARTS[k]))), /* @__PURE__ */ React.createElement(H3, { k: "2 · Tempo", t: "Quanto tempo tens?" }), /* @__PURE__ */ React.createElement("div", { className: "flex rounded-2xl bg-white/[.06] p-1" }, [["meio", "Meio dia"], ["dia", "Um dia"], ["dois", "Dois dias"]].map(([k, l]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => setDur(k), className: `flex-1 h-10 rounded-xl text-[13px] font-bold ${dur === k ? "bg-[#38BDF8] text-[#07131A]" : "text-white/65"}` }, l))), /* @__PURE__ */ React.createElement(H3, { k: "3 · Interesses", t: "O que te apetece?" }), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-2" }, INTS.filter(([k]) => W || k !== "neve").map(([k, e, l]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => setInts((x) => ({ ...x, [k]: !x[k] })), className: `rounded-2xl py-3 px-2 border text-center transition ${ints[k] ? "border-[#38BDF8] bg-[#38BDF8] text-[#07131A]" : "border-[#262F3A] bg-[#151A21]"}` }, /* @__PURE__ */ React.createElement("div", { className: "text-[22px]" }, e), /* @__PURE__ */ React.createElement("div", { className: "text-[11.5px] font-bold mt-1 leading-tight" }, l)))), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "w-full mt-6 !h-[52px] !text-[15px]", onClick: go, disabled: !Object.values(ints).some(Boolean) }, "Gerar roteiro"), res && /* @__PURE__ */ React.createElement("div", { ref: resRef, className: "mt-8 anim-up scroll-mt-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-end justify-between" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "kick" }, "O teu roteiro"), /* @__PURE__ */ React.createElement("div", { className: "serif text-[28px] leading-tight mt-1" }, res.stops.length, " paragens")), /* @__PURE__ */ React.createElement("div", { className: "mono text-[12px] text-white/55 text-right" }, "~", Math.floor(res.total / 60), " h ", res.total % 60, " min", /* @__PURE__ */ React.createElement("br", null), "a partir das 9:00")), roadsBad && /* @__PURE__ */ React.createElement("div", { className: "mt-3 rounded-[18px] p-3.5 text-[12.5px] leading-snug", style: { background: "#f8717114", border: "1px solid #f8717144", color: "#fecaca" } }, "Acessos à Torre fechados: excluímos ", res.excluded.length, " locais acima dos 1.500 m."), res.stops.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "text-white/55 text-[13px] mt-4" }, "Não encontrámos paragens compatíveis. Experimenta outros interesses ou mais tempo."), /* @__PURE__ */ React.createElement("div", { className: "mt-5" }, [{ n: res.start.name, start: 1 }, ...res.stops].map((s, i, arr) => /* @__PURE__ */ React.createElement("div", { key: s.id || "s", className: "flex gap-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex flex-col items-center" }, /* @__PURE__ */ React.createElement("span", { className: `w-8 h-8 rounded-full grid place-items-center mono text-[12px] font-bold ${s.start ? "bg-white/10" : "bg-[#38BDF8] text-[#07131A]"}` }, s.start ? "⌂" : i), i < arr.length - 1 && /* @__PURE__ */ React.createElement("i", { className: "flex-1 w-px bg-white/15 my-1" })), /* @__PURE__ */ React.createElement("div", { className: "pb-6 flex-1 min-w-0" }, s.start ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-white/45" }, "09:00 · partida"), /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[15px]" }, s.n)) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-[#38BDF8]" }, clock(s.at), " · ", s.drive, " min de carro · ~", fi(s.km), " km"), /* @__PURE__ */ React.createElement("button", { onClick: () => s.id.startsWith("x:") || s.id.startsWith("t:") ? ctx.openDetail(s.id) : ctx.actions.openOnMap(s.id), className: "font-bold text-[15px] text-left leading-tight mt-0.5" }, s.lunch ? "🍽 Almoço · " : "", s.n), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-0.5" }, s.cat === "trilho" ? `Trilho · ~${Math.round(s.visit / 60 * 10) / 10} h (estimativa)` : `Visita ~${s.visit} min`, s.alt ? ` · ${num(s.alt)} m` : "")))))), /* @__PURE__ */ React.createElement("p", { className: "text-[11px] text-white/40 leading-relaxed" }, "Distâncias e tempos são estimativas da app (linha reta × 1,4 a 38 km/h), não um cálculo de navegação. Horários dos locais não confirmados."), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-4" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "flex-1", onClick: () => {
    onClose();
    ctx.showPlan(res);
  } }, "Ver roteiro no mapa 3D"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => {
    res.stops.forEach((s) => s.id.startsWith("x:") || s.id.startsWith("t:") ? ctx.addFav(s.id) : null);
    ctx.actions.toast("Paragens guardadas nos favoritos");
  } }, "♡ Guardar")))));
}
function MapSearch({ ctx, onClose }) {
  const [q, setQ] = useState("");
  const ref = useRef(null);
  useEffect(() => {
    ref.current && ref.current.focus();
  }, []);
  const items = useMemo(() => {
    const o = [];
    Object.keys(PL).forEach((k) => o.push(["g:" + k, PL[k].name, TIPO[PL[k].tipo] || "Local", "📍"]));
    SE.POIS.forEach((p) => o.push(["x:" + p.id, p.n, SE.CATS[p.cat].l, SE.CATS[p.cat].e]));
    SE.TRAILS.forEach((t) => o.push(["x:tr_" + t.id, t.n, "Trilho · " + f1(t.km) + " km", "🥾"]));
    Object.keys(PISTAS).forEach((k) => o.push(["p:" + k, PISTAS[k].w, "Pista · estância", "⛷"]));
    Object.keys(LIFTS).forEach((k) => o.push(["l:" + k, LIFTS[k].w, "Meio mecânico", "🚡"]));
    return o;
  }, []);
  const L = items.filter((i) => !q || (i[1] + " " + i[2]).toLowerCase().includes(q.toLowerCase())).slice(0, 60);
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-[66] bg-[#0B0E11]/97 backdrop-blur flex flex-col panel-in" }, /* @__PURE__ */ React.createElement("div", { className: "safe-top px-4 pb-3 flex items-center gap-2" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1 flex items-center gap-2 rounded-2xl bg-white/[.08] px-4 h-12" }, /* @__PURE__ */ React.createElement("span", { className: "text-white/45" }, "⌕"), /* @__PURE__ */ React.createElement("input", { ref, value: q, onChange: (e) => setQ(e.target.value), placeholder: "Procurar na serra", className: "flex-1 bg-transparent outline-none text-[15px] text-white placeholder:text-white/35" })), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "h-12 px-3 text-[14px] font-bold text-white/70" }, "Fechar")), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-h-0 scroll px-2 pb-10" }, L.map(([id, n, s, e]) => /* @__PURE__ */ React.createElement("button", { key: id, onClick: () => {
    onClose();
    ctx.actions.openOnMap(id);
  }, className: "w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-left active:bg-white/5" }, /* @__PURE__ */ React.createElement("span", { className: "w-10 h-10 rounded-xl bg-white/[.07] grid place-items-center text-lg flex-none" }, e), /* @__PURE__ */ React.createElement("div", { className: "min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "font-semibold text-[14.5px] truncate" }, n), /* @__PURE__ */ React.createElement("div", { className: "text-[11.5px] text-white/45" }, s))))));
}
const FONT_THEMES = [["desporto", "Desporto", "Big Shoulders · Inter Tight", "Condensada e forte, como nas apps de clubes."], ["editorial", "Editorial", "Instrument Serif · Inter Tight", "Elegante, de revista de viagem."], ["moderno", "Moderno", "Bricolage · Geist", "A versão anterior."]];
function Settings({ ctx, onClose }) {
  return /* @__PURE__ */ React.createElement(Panel, { kicker: "Conta", title: "Definições", onClose }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement(H3, { k: "Aparência", t: "Tipografia" }), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2.5" }, FONT_THEMES.map(([k, n, f, d]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => ctx.setTheme(k), "data-ft-preview": k, className: `rounded-[22px] p-4 border text-left ${ctx.theme === k ? "border-[#38BDF8] bg-[#38BDF8]/[.06]" : "border-[#262F3A] bg-[#151A21]"}` }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("span", { className: `fprev-${k} text-[30px] leading-none` }, "Estrela 360"), ctx.theme === k && /* @__PURE__ */ React.createElement("span", { className: "w-6 h-6 rounded-full bg-[#38BDF8] text-[#07131A] grid place-items-center text-xs font-black" }, "✓")), /* @__PURE__ */ React.createElement("div", { className: "text-[13px] font-bold mt-2" }, n, " ", /* @__PURE__ */ React.createElement("span", { className: "mono text-[10.5px] text-white/45 font-normal" }, "· ", f)), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50" }, d)))), /* @__PURE__ */ React.createElement(H3, { k: "Dados", t: "Fontes e fiabilidade" }), /* @__PURE__ */ React.createElement(H3, { k: "Privacidade", t: "Localização" }), /* @__PURE__ */ React.createElement("label", { className: "flex items-center gap-4 rounded-[22px] bg-[#151A21] border border-[#262F3A] p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px]" }, "Permitir usar a minha localização"), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-0.5 leading-snug" }, "Usada só para te mostrar no mapa, partilhar no SOS e no tracker. Não é guardada nem enviada para servidores.")), /* @__PURE__ */ React.createElement("input", { type: "checkbox", className: "sw", checked: ctx.consent, onChange: (e) => ctx.setConsent(e.target.checked) })), /* @__PURE__ */ React.createElement(SettingsExtras, { ctx }), /* @__PURE__ */ React.createElement(H3, { k: "Transparência", t: "Fontes de dados" }), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] divide-y divide-white/[.07]" }, [["Relevo 3D", "Modelo aproximado ancorado em altitudes reais (Torre, cidades, lagoas). DEM oficial ainda não integrado.", "aprox"], ["Pistas e meios", "Valores de referência do mapa oficial do operador.", "ref"], ["Traçado das pistas", "Esquemático, desenhado a partir do mapa ilustrado — não georreferenciado.", "aprox"], ["Meteorologia", "Open-Meteo (previsão de modelo).", "model"], ["Estradas", "Sem fonte em direto integrada. Ligação a Neve na Estrada.", "off"], ["Locais, trilhos e restaurantes", "Fontes públicas indicadas em cada ficha; coordenadas aproximadas.", "ref"], ["Bilhetes, campanhas e experiências", "Preços sujeitos a confirmação pela estância; pagamento na bilheteira.", "ref"], ["Ski Tracker e GPX", "GPS do teu dispositivo (watchPosition). Altitude e descidas são estimativas; nada sai do telemóvel.", "gps"], ["Offline", "Dados guardados no navegador (localStorage). Funciona com os últimos dados recebidos.", "aprox"], ["Aulas, material, acessos e boleias", "Pedidos guardados neste dispositivo; confirmação pela estância.", "aprox"], ["Boletim da neve", "Indicadores derivados do modelo Open-Meteo; não é boletim oficial.", "model"]].map(([t, d, k]) => /* @__PURE__ */ React.createElement("div", { key: t, className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ React.createElement("span", { className: "font-bold text-[13.5px]" }, t), /* @__PURE__ */ React.createElement(Tag, { k })), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-1 leading-snug" }, d)))), /* @__PURE__ */ React.createElement("div", { className: "mt-4 rounded-[22px] bg-[#151A21] border border-[#262F3A] p-4" }, /* @__PURE__ */ React.createElement("div", { className: "kick mb-2" }, "Todas as fontes"), Object.keys(SE.SRC).filter((k) => SE.SRC[k].u).map((k) => /* @__PURE__ */ React.createElement("a", { key: k, href: SE.SRC[k].u, target: "_blank", rel: "noreferrer", className: "block text-[12.5px] text-white/70 py-1.5 underline decoration-white/20 underline-offset-2" }, SE.SRC[k].n))), (window.location.hash || "").toLowerCase() === "#operador" && /* @__PURE__ */ React.createElement("button", { onClick: () => {
    onClose();
    ctx.openPanel("op");
  }, className: "mt-6 w-full rounded-[22px] border border-[#262F3A] p-4 text-left" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px]" }, "🛠 Painel do operador"), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-0.5" }, "Publicar alertas e atualizar estados de pistas e meios"))));
}
function Operator({ ctx, onClose }) {
  const { scen, setScen, season, ov, setOv, S } = ctx;
  const W = season === "inverno";
  const [txt, setTxt] = useState("");
  const [lvl, setLvl] = useState("aviso");
  const cyc = (s) => s === "open" ? "cond" : s === "cond" ? "closed" : "open";
  return /* @__PURE__ */ React.createElement(Panel, { kicker: "Equipa da estância", title: "Centro de operação", onClose }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement(OpCenter, { ctx }), /* @__PURE__ */ React.createElement(H3, { k: "Estados", t: "Pistas e meios" }), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] divide-y divide-white/[.07]" }, Object.keys(LIFTS).map((k) => /* @__PURE__ */ React.createElement("div", { key: k, className: "flex items-center gap-3 px-4 py-3" }, /* @__PURE__ */ React.createElement("span", { className: "flex-1 text-[13.5px] font-semibold" }, LIFTS[k].w), /* @__PURE__ */ React.createElement("button", { onClick: () => setOv((o) => ({ ...o, ["l:" + k]: cyc(S.lifts[k]) })) }, /* @__PURE__ */ React.createElement(Badge, { st: S.lifts[k] })))), Object.keys(PISTAS).map((k) => /* @__PURE__ */ React.createElement("div", { key: k, className: "flex items-center gap-3 px-4 py-3" }, /* @__PURE__ */ React.createElement(DiffDot, { d: PISTAS[k].diff }), /* @__PURE__ */ React.createElement("span", { className: "flex-1 text-[13.5px] font-semibold" }, PISTAS[k].w), /* @__PURE__ */ React.createElement("button", { onClick: () => setOv((o) => ({ ...o, ["p:" + k]: cyc(S.pistas[k]) })) }, /* @__PURE__ */ React.createElement(Badge, { st: S.pistas[k] }))))), /* @__PURE__ */ React.createElement("button", { onClick: () => setOv({}), className: "mt-2 text-[12px] font-bold text-white/55" }, "Repor estados automáticos"), /* @__PURE__ */ React.createElement(H3, { k: "Comunicação", t: "Publicar alerta" }), /* @__PURE__ */ React.createElement("textarea", { value: txt, onChange: (e) => setTxt(e.target.value), rows: 3, placeholder: "Ex.: Telecadeira com abertura às 10:30 por gelo nos cabos.", className: "w-full rounded-2xl bg-white/[.06] border border-[#262F3A] p-3 text-[14px] text-white outline-none focus:border-[#38BDF8]" }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-2" }, [["info", "Informação"], ["aviso", "Aviso"], ["perigo", "Perigo"]].map(([k, l]) => /* @__PURE__ */ React.createElement(Chip, { key: k, active: lvl === k, onClick: () => setLvl(k) }, l))), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "w-full mt-3", disabled: !txt.trim(), onClick: () => {
    ctx.setOpAlerts((a) => [{ id: "op" + Date.now(), t: txt.trim(), lvl, at: /* @__PURE__ */ new Date() }, ...a]);
    ctx.net.put("dy", "_msg", { t: txt.trim(), lvl, at: Date.now() });
    setTxt("");
    ctx.actions.toast("Alerta publicado na app");
  } }, "Publicar"), /* @__PURE__ */ React.createElement("div", { className: "mt-3 flex flex-col gap-2" }, ctx.opAlerts.map((a) => /* @__PURE__ */ React.createElement("div", { key: a.id, className: "rounded-2xl bg-white/[.05] p-3 flex gap-3 items-start" }, /* @__PURE__ */ React.createElement("span", { className: "text-[12.5px] flex-1" }, a.t, /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] text-white/40 mt-1" }, a.lvl, " · ", hhmm(a.at))), /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.setOpAlerts((x) => x.filter((y) => y.id !== a.id)), className: "text-white/50 text-sm" }, "✕")))), /* @__PURE__ */ React.createElement(OperatorExtras, { ctx })));
}
const store = { get(k, d) {
  try {
    const v = localStorage.getItem("se_" + k);
    return v == null ? d : JSON.parse(v);
  } catch (e) {
    return d;
  }
}, set(k, v) {
  try {
    localStorage.setItem("se_" + k, JSON.stringify(v));
    return true;
  } catch (e) {
    return false;
  }
}, del(k) {
  try {
    localStorage.removeItem("se_" + k);
  } catch (e) {
  }
} };
const LANGS = [["pt", "Português", "PT"], ["en", "English", "EN"], ["es", "Español", "ES"]];
window.__lang = (() => {
  const s = store.get("lang", null);
  return s || "pt";
})();
const tr = (pt, en, es) => {
  const l = window.__lang;
  return l === "en" && en != null ? en : l === "es" && es != null ? es : pt;
};
const buzz = (p) => {
  try {
    if (window.__haptics !== false && navigator.vibrate) navigator.vibrate(p || 12);
  } catch (e) {
  }
};
const hvKm = (la1, lo1, la2, lo2) => {
  const r = Math.PI / 180, dl = (la2 - la1) * r, dn = (lo2 - lo1) * r;
  const x = Math.sin(dl / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(dn / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
};
const fmtDur = (s) => {
  s = Math.max(0, Math.round(s || 0));
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return (h ? h + ":" : "") + String(m).padStart(h ? 2 : 1, "0") + ":" + String(x).padStart(2, "0");
};
const agoTxt = (t) => {
  const m = Math.round((Date.now() - t) / 6e4);
  if (m < 1) return tr("agora", "now", "ahora");
  if (m < 60) return tr("há " + m + " min", m + " min ago", "hace " + m + " min");
  const h = Math.round(m / 60);
  if (h < 24) return tr("há " + h + " h", h + " h ago", "hace " + h + " h");
  const d = Math.round(h / 24);
  return tr("há " + d + " d", d + " d ago", "hace " + d + " d");
};
const decim = (a, n) => {
  if (a.length <= n) return a.slice();
  const k = (a.length - 1) / (n - 1);
  const o = [];
  for (let i = 0; i < n; i++) o.push(a[Math.round(i * k)]);
  return o;
};
const download = (name, text, mime) => {
  const fallback = () => {
    try {
      const bl = new Blob([text], { type: mime || "text/plain" });
      const u = URL.createObjectURL(bl);
      const a = document.createElement("a");
      a.href = u;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(u);
        a.remove();
      }, 500);
    } catch (e) {
    }
  };
  try {
    if (window.claude && window.claude.use) {
      window.claude.use("downloads").then((d) => {
        if (d && d.save) {
          d.save({ filename: name, data: text }).catch((e) => {
            if (!(e && /declin|cancel|denied/i.test(String(e.code || e.message || e)))) fallback();
          });
        } else fallback();
      }).catch(fallback);
      return true;
    }
  } catch (e) {
  }
  fallback();
  return true;
};
function analyzeTrack(pts) {
  const o = { dist: 0, up: 0, down: 0, maxAlt: null, minAlt: null, maxV: 0, secs: 0, runs: [], n: pts.length, avgV: 0 };
  if (pts.length < 2) return o;
  let last = pts[0], ref = null;
  const sm = [], A = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (i > 0) {
      const d = hvKm(last.lat, last.lon, p.lat, p.lon) * 1e3;
      if (d >= 3) {
        o.dist += d;
        last = p;
      }
    }
    if (p.v != null && p.v > o.maxV && p.v < 150) o.maxV = p.v;
    if (p.alt != null && !isNaN(p.alt)) {
      sm.push(p.alt);
      if (sm.length > 5) sm.shift();
      const a = sm.reduce((x, y) => x + y, 0) / sm.length;
      A.push(a);
      if (o.maxAlt == null || a > o.maxAlt) o.maxAlt = a;
      if (o.minAlt == null || a < o.minAlt) o.minAlt = a;
      if (ref == null) ref = a;
      else if (Math.abs(a - ref) >= 3) {
        if (a > ref) o.up += a - ref;
        else o.down += ref - a;
        ref = a;
      }
    }
  }
  const t0 = pts[0].t, t1 = pts[pts.length - 1].t;
  o.secs = t0 != null && t1 != null ? Math.round((t1 - t0) / 1e3) : 0;
  let mode = "up", peak = null, trough = null;
  for (const a of A) {
    if (peak == null) {
      peak = a;
      trough = a;
      continue;
    }
    if (mode === "up") {
      if (a > peak) peak = a;
      else if (peak - a >= 25) {
        mode = "down";
        trough = a;
      }
    } else {
      if (a < trough) trough = a;
      else if (a - trough >= 15) {
        o.runs.push(peak - trough);
        mode = "up";
        peak = a;
      }
    }
  }
  if (mode === "down" && peak != null && peak - trough >= 25) o.runs.push(peak - trough);
  o.avgV = o.secs > 0 ? o.dist / o.secs * 3.6 : 0;
  return o;
}
function toGPX(name, pts) {
  const e = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return '<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Estrela 360" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>' + e(name) + "</name><trkseg>" + pts.map((p) => '<trkpt lat="' + p.lat.toFixed(6) + '" lon="' + p.lon.toFixed(6) + '">' + (p.alt != null ? "<ele>" + (+p.alt).toFixed(1) + "</ele>" : "") + (p.t != null ? "<time>" + new Date(p.t).toISOString() + "</time>" : "") + "</trkpt>").join("") + "</trkseg></trk></gpx>";
}
function parseGPX(txt) {
  const d = new DOMParser().parseFromString(txt, "application/xml");
  if (d.getElementsByTagName("parsererror").length) throw new Error(tr("Ficheiro GPX inválido", "Invalid GPX file", "Archivo GPX no válido"));
  let list = [...d.getElementsByTagName("trkpt")];
  if (!list.length) list = [...d.getElementsByTagName("rtept")];
  if (list.length < 2) throw new Error(tr("O GPX não tem pontos suficientes", "The GPX has too few points", "El GPX tiene pocos puntos"));
  const nm = d.getElementsByTagName("name")[0];
  const pts = list.map((n) => {
    const el = n.getElementsByTagName("ele")[0], tm = n.getElementsByTagName("time")[0];
    const t = tm ? Date.parse(tm.textContent) : NaN;
    return { lat: +n.getAttribute("lat"), lon: +n.getAttribute("lon"), alt: el && !isNaN(+el.textContent) ? +el.textContent : null, t: isNaN(t) ? null : t, v: null };
  }).filter((p) => !isNaN(p.lat) && !isNaN(p.lon));
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    if (a.t != null && b.t != null && b.t > a.t) {
      const v = hvKm(a.lat, a.lon, b.lat, b.lon) / ((b.t - a.t) / 36e5);
      b.v = v < 150 ? v : null;
    }
  }
  return { name: nm && nm.textContent || tr("Trilho importado", "Imported track", "Ruta importada"), pts: decim(pts, 1500) };
}
function aggSessions(hist, demo) {
  const l = (hist || []).filter((h) => !h.sim || demo);
  const days = new Set(l.map((h) => new Date(h.start).toDateString()));
  const ws = Date.now() - 7 * 864e5;
  const w = l.filter((h) => h.start >= ws);
  return {
    n: l.length,
    km: l.reduce((a, h) => a + h.dist / 1e3, 0),
    desc: l.reduce((a, h) => a + h.down, 0),
    altMax: l.reduce((a, h) => Math.max(a, h.maxAlt || 0), 0),
    runs: l.reduce((a, h) => a + h.runs, 0),
    dias: days.size,
    maxV: l.reduce((a, h) => Math.max(a, h.maxV || 0), 0),
    wKm: w.reduce((a, h) => a + h.dist / 1e3, 0),
    wDesc: w.reduce((a, h) => a + h.down, 0),
    early: l.some((h) => new Date(h.start).getHours() < 9 && !h.sim),
    sessions: l
  };
}
function useTracker({ consent, toast, openSettings, onSaved }) {
  const [sess, setSess] = useState(null);
  const sessRef = useRef(null);
  const ptsRef = useRef([]);
  const [tick, setTick] = useState(0);
  const [hist, setHist] = useState(() => store.get("sessions", []));
  const wid = useRef(null), timer = useRef(null), wl = useRef(null);
  const [draft, setDraftS] = useState(() => store.get("trkdraft", null));
  useEffect(() => {
    sessRef.current = sess;
  }, [sess]);
  useEffect(() => {
    store.set("sessions", hist);
  }, [hist]);
  const add = (p) => {
    const a = ptsRef.current;
    const prev = a[a.length - 1];
    if (prev && p.v == null) {
      const d = hvKm(prev.lat, prev.lon, p.lat, p.lon) * 1e3, dt = (p.t - prev.t) / 1e3;
      if (dt > 0) p.v = d / dt * 3.6;
    }
    if (p.v != null && p.v > 150) p.v = null;
    a.push(p);
    if (a.length > 6e3) a.splice(1, 1);
    if (a.length % 12 === 0 && sessRef.current && !sessRef.current.sim) store.set("trkdraft", { s: sessRef.current, pts: a.slice(-3e3) });
    setTick((x) => x + 1);
  };
  const release = () => {
    if (wid.current != null) {
      try {
        navigator.geolocation.clearWatch(wid.current);
      } catch (e) {
      }
      wid.current = null;
    }
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
    try {
      wl.current && wl.current.release && wl.current.release();
    } catch (e) {
    }
    wl.current = null;
  };
  const stop = (save = true) => {
    release();
    store.del("trkdraft");
    setDraftS(null);
    const s = sessRef.current;
    const pts = ptsRef.current;
    sessRef.current = null;
    setSess(null);
    if (!s) return;
    if (save && pts.length >= 3) {
      const an2 = analyzeTrack(pts);
      const rec = { id: s.id, start: s.start, end: pts[pts.length - 1].t, sim: s.sim, dist: an2.dist, up: an2.up, down: an2.down, maxV: an2.maxV, maxAlt: an2.maxAlt, runs: an2.runs.length, secs: an2.secs, track: decim(pts, 500) };
      setHist((h) => [rec, ...h].slice(0, 30));
      onSaved && onSaved(rec);
      toast(tr("Sessão guardada · ", "Session saved · ", "Sesión guardada · ") + (an2.dist / 1e3).toFixed(1).replace(".", ",") + " km");
    } else if (save) toast(tr("Sessão demasiado curta para guardar", "Session too short to save", "Sesión demasiado corta"));
    ptsRef.current = [];
    setTick((x) => x + 1);
  };
  const startReal = () => {
    if (sessRef.current) return;
    if (!consent) {
      toast(tr("Autoriza a localização nas Definições", "Allow location in Settings", "Autoriza la ubicación en Ajustes"), { l: tr("Abrir", "Open", "Abrir"), fn: openSettings });
      return;
    }
    if (!navigator.geolocation) {
      toast(tr("Localização indisponível neste dispositivo", "Location unavailable on this device", "Ubicación no disponible"));
      return;
    }
    ptsRef.current = [];
    try {
      wid.current = navigator.geolocation.watchPosition(
        (pos) => {
          const c = pos.coords;
          if (c.accuracy > 50) return;
          add({ t: pos.timestamp, lat: c.latitude, lon: c.longitude, alt: c.altitude, v: c.speed != null && !isNaN(c.speed) ? c.speed * 3.6 : null, acc: c.accuracy });
        },
        (e) => toast(tr("Sem sinal GPS · ", "No GPS signal · ", "Sin señal GPS · ") + (e && e.message || "")),
        { enableHighAccuracy: true, maximumAge: 2e3, timeout: 25e3 }
      );
    } catch (e) {
      toast(String(e));
      return;
    }
    try {
      if (navigator.wakeLock) navigator.wakeLock.request("screen").then((l) => {
        wl.current = l;
      }).catch(() => {
      });
    } catch (e) {
    }
    const s = { id: Date.now(), start: Date.now(), sim: false };
    sessRef.current = s;
    setSess(s);
    buzz(30);
  };
  const startSim = () => {
    if (sessRef.current) return;
    ptsRef.current = [];
    const B2 = [40.3262, -7.607, 1851], T = [40.3217, -7.6122, 1988];
    const seq = [];
    for (let c = 0; c < 3; c++) {
      for (let k = 0; k < 22; k++) seq.push([1, k / 21]);
      for (let k = 0; k < 12; k++) seq.push([0, k / 11]);
    }
    let i = 0, t = Date.now() - 54e5;
    const s = { id: Date.now(), start: t, sim: true };
    sessRef.current = s;
    setSess(s);
    timer.current = setInterval(() => {
      if (i >= seq.length) {
        stop(true);
        return;
      }
      const [up, f] = seq[i++];
      const e = up ? f : 1 - f;
      const ease = e * e * (3 - 2 * e);
      const wig = up ? 0 : Math.sin(f * Math.PI * 3) * 35e-5 + Math.sin(f * Math.PI) * 8e-4;
      const nz = () => Math.random() - 0.5;
      t += up ? 9e3 : 7e3;
      add({ t, lat: B2[0] + (T[0] - B2[0]) * ease + nz() * 3e-5, lon: B2[1] + (T[1] - B2[1]) * ease + wig + nz() * 3e-5, alt: B2[2] + (T[2] - B2[2]) * ease + nz() * 2.4, v: null });
    }, 380);
    buzz(20);
  };
  const saveDraft = () => {
    const d = store.get("trkdraft", null);
    if (!d || !d.pts || d.pts.length < 3) {
      store.del("trkdraft");
      setDraftS(null);
      return;
    }
    const an2 = analyzeTrack(d.pts);
    const rec = { id: d.s.id, start: d.s.start, end: d.pts[d.pts.length - 1].t, sim: false, dist: an2.dist, up: an2.up, down: an2.down, maxV: an2.maxV, maxAlt: an2.maxAlt, runs: an2.runs.length, secs: an2.secs, track: decim(d.pts, 500) };
    setHist((h) => [rec, ...h].slice(0, 30));
    onSaved && onSaved(rec);
    store.del("trkdraft");
    setDraftS(null);
    toast(tr("Sessão recuperada", "Session recovered", "Sesión recuperada"));
  };
  const dropDraft = () => {
    store.del("trkdraft");
    setDraftS(null);
  };
  useEffect(() => () => release(), []);
  const an = useMemo(() => sess ? analyzeTrack(ptsRef.current) : null, [tick, sess]);
  const last = ptsRef.current[ptsRef.current.length - 1] || null;
  return { sess, pts: ptsRef.current, an, last, hist, setHist, startReal, startSim, stop, tick, draft, saveDraft, dropDraft };
}
function Bell({ ctx }) {
  const n = ctx.inbox.filter((x) => !x.read).length;
  return /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("inbox"), "aria-label": tr("Notificações", "Notifications", "Notificaciones"), className: "relative w-9 h-9 rounded-full glass grid place-items-center flex-none" }, /* @__PURE__ */ React.createElement("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" })), n > 0 && /* @__PURE__ */ React.createElement("i", { className: "absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#38BDF8] text-[#07131A] text-[9px] font-black grid place-items-center not-italic anim-pop" }, n));
}
function OfflineBar({ ctx }) {
  if (ctx.online) return null;
  return /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("offline"), className: "offbar flex-none w-full px-4 py-1.5 text-[11.5px] font-semibold flex items-center gap-2 text-left z-30", style: { background: "#2a2412", color: "#F59E0B" } }, /* @__PURE__ */ React.createElement("i", { className: "w-1.5 h-1.5 rounded-full bg-[#F59E0B] pulse" }), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, tr("Sem ligação · a usar dados guardados no dispositivo", "Offline · using data saved on this device", "Sin conexión · usando datos guardados")), /* @__PURE__ */ React.createElement("span", { className: "mono text-[10px] opacity-70" }, "›"));
}
const NCATS = [["estradas", "🛣", ["Estradas", "Roads", "Carreteras"], ["Fecho ou condicionamento de acessos", "Closures and restrictions", "Cierres y restricciones"]], ["meios", "🚡", ["Meios e pistas", "Lifts and slopes", "Remontes y pistas"], ["Aberturas e fechos", "Openings and closures", "Aperturas y cierres"]], ["tempo", "🌨", ["Tempo severo", "Severe weather", "Tiempo severo"], ["Vento, neve, gelo, nevoeiro", "Wind, snow, ice, fog", "Viento, nieve, hielo, niebla"]], ["comunicados", "📣", ["Comunicados da estância", "Resort notices", "Avisos de la estación"], ["Alertas publicados pela equipa", "Alerts posted by the team", "Alertas del equipo"]]];
const catOf = (id) => /^op/.test(id) ? "comunicados" : /^r/.test(id) ? "estradas" : /^[pl]/.test(id) ? "meios" : "tempo";
function Inbox({ ctx, onClose }) {
  const L = ctx.inbox;
  useEffect(() => {
    const t = setTimeout(() => ctx.setInbox((x) => x.map((n) => ({ ...n, read: true }))), 1200);
    return () => clearTimeout(t);
  }, []);
  const sys = typeof Notification !== "undefined" ? Notification.permission : "unsupported";
  return /* @__PURE__ */ React.createElement(Panel, { kicker: tr("Alertas", "Alerts", "Alertas"), title: tr("Notificações", "Notifications", "Notificaciones"), onClose, right: L.length > 0 && /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.setInbox([]), className: "text-[12px] font-bold text-white/55 px-2" }, tr("Limpar", "Clear", "Borrar")) }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement("div", { className: "mt-3 rounded-[20px] p-3.5 text-[12px] leading-snug text-white/65 bg-[#151A21] border border-[#262F3A] flex items-start gap-3" }, /* @__PURE__ */ React.createElement(Tag, { k: ctx.nprefs.system && sys === "granted" ? "live" : "ref", label: ctx.nprefs.system && sys === "granted" ? tr("SISTEMA ATIVO", "SYSTEM ON", "SISTEMA ACTIVO") : tr("AVISOS NA APP", "IN-APP ALERTS", "AVISOS EN LA APP") }), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, tr("Recebes aqui avisos de estradas, meios, tempo severo e comunicados. As notificações do telemóvel (com a app fechada) precisam da app instalada ou de um domínio próprio.", "You get road, lift, severe-weather and resort alerts here. Phone push notifications (app closed) need the app installed or hosted on its own domain.", "Aquí recibes avisos de carreteras, remontes, tiempo severo y comunicados. Las notificaciones push (app cerrada) requieren la app instalada o un dominio propio."))), L.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "mt-10 text-center" }, /* @__PURE__ */ React.createElement("div", { className: "text-4xl" }, "🔔"), /* @__PURE__ */ React.createElement("div", { className: "font-bold mt-3" }, tr("Sem notificações", "No notifications", "Sin notificaciones")), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] text-white/50 mt-1 leading-snug max-w-[280px] mx-auto" }, tr("Quando uma estrada fechar, um meio parar ou a equipa publicar um aviso, aparece aqui. Experimenta no Painel do operador.", "When a road closes, a lift stops or the team posts a notice, it shows up here. Try it in the Operator panel.", "Cuando se cierre una carretera, pare un remonte o el equipo publique un aviso, aparecerá aquí. Pruébalo en el Panel del operador.")), /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex gap-2 justify-center" }, /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => {
    onClose();
    ctx.openPanel("op");
  } }, "🛠 ", tr("Painel do operador", "Operator panel", "Panel del operador")))) : /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex flex-col gap-2" }, L.map((n) => {
    const c = NCATS.find((x) => x[0] === n.c) || NCATS[2];
    return /* @__PURE__ */ React.createElement("div", { key: n.id, className: "rounded-[20px] bg-[#151A21] border border-[#262F3A] p-3.5 flex gap-3 items-start anim-up", style: { borderColor: n.read ? void 0 : "#d4ff3a55" } }, /* @__PURE__ */ React.createElement("span", { className: "text-xl mt-0.5" }, n.i || c[1]), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[13.5px] leading-snug" }, n.t), n.d && /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/55 mt-0.5 leading-snug" }, n.d), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 mt-2" }, /* @__PURE__ */ React.createElement("span", { className: "mono text-[10px] uppercase tracking-wider text-white/40" }, c[2][{ pt: 0, en: 1, es: 2 }[window.__lang]], " · ", agoTxt(n.at)), n.k && /* @__PURE__ */ React.createElement(Tag, { k: n.k }))));
  })), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    onClose();
    ctx.openPanel("settings");
  }, className: "mt-5 w-full rounded-[20px] border border-dashed border-[#262F3A] p-3.5 text-left text-[13px] font-bold" }, "⚙ ", tr("Escolher que alertas receber", "Choose which alerts to receive", "Elegir qué alertas recibir"))));
}
function OfflineCenter({ ctx, onClose }) {
  const off = store.get("offline", null);
  const wc = store.get("wxcache", null);
  const items = [[tr("Bilhetes e QR", "Tickets & QR", "Entradas y QR"), ctx.passes.length + " " + tr("passes", "passes", "pases"), true], [tr("Mapa 3D da serra", "3D map", "Mapa 3D"), tr("gerado no dispositivo", "generated on device", "generado en el dispositivo"), true], [tr("Guia, trilhos e fichas", "Guide, trails & listings", "Guía, rutas y fichas"), tr("dentro da app", "inside the app", "dentro de la app"), true], [tr("SOS e contactos 112", "SOS & 112 contacts", "SOS y contactos 112"), tr("sempre disponível", "always available", "siempre disponible"), true], [tr("Meteorologia", "Weather", "Tiempo"), wc ? tr("guardada ", "saved ", "guardado ") + agoTxt(wc.at) : tr("ainda sem cópia", "no copy yet", "sin copia"), !!wc], [tr("Alertas", "Alerts", "Alertas"), off ? off.alerts.length + " · " + agoTxt(off.at) : tr("não guardados", "not saved", "no guardados"), !!off], [tr("Sessões do tracker", "Tracker sessions", "Sesiones del tracker"), ctx.trk.hist.length + "", true]];
  return /* @__PURE__ */ React.createElement(Panel, { kicker: tr("Montanha sem rede", "Mountain, no signal", "Montaña sin cobertura"), title: tr("Modo offline", "Offline mode", "Modo sin conexión"), onClose }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement("div", { className: "mt-3 rounded-[24px] p-4 border flex items-center gap-4", style: { background: ctx.online ? "#0f2a1d" : "#2a2412", borderColor: ctx.online ? "#34d39955" : "#fbbf2455" } }, /* @__PURE__ */ React.createElement("div", { className: "text-3xl" }, ctx.online ? "📶" : "✈️"), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[15px]" }, ctx.online ? tr("Ligado", "Online", "Conectado") : tr("Sem ligação", "Offline", "Sin conexión")), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/60 leading-snug mt-0.5" }, ctx.online ? tr("A app usa dados vivos sempre que a fonte responde.", "Live data is used whenever the source responds.", "Se usan datos en vivo cuando la fuente responde.") : tr("A mostrar a última cópia guardada, com a hora.", "Showing the last saved copy, with its time.", "Mostrando la última copia guardada.")))), /* @__PURE__ */ React.createElement(H3, { k: tr("Pacote", "Pack", "Paquete"), t: tr("O que funciona sem rede", "What works offline", "Qué funciona sin red") }), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] divide-y divide-white/[.07]" }, items.map(([k, v, ok]) => /* @__PURE__ */ React.createElement("div", { key: k, className: "flex items-center gap-3 px-4 py-3" }, /* @__PURE__ */ React.createElement("span", { className: "w-5 h-5 rounded-full grid place-items-center text-[11px] font-black flex-none", style: { background: ok ? "#38BDF8" : "#262F3A", color: ok ? "#0B0E11" : "#9AA6B2" } }, ok ? "✓" : "·"), /* @__PURE__ */ React.createElement("span", { className: "flex-1 text-[13.5px] font-semibold" }, k), /* @__PURE__ */ React.createElement("span", { className: "text-[12px] text-white/50 text-right" }, v)))), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "w-full mt-4", onClick: () => {
    ctx.snapshot();
    ctx.actions.toast(tr("Pacote offline atualizado", "Offline pack updated", "Paquete offline actualizado"));
  } }, tr("Guardar dados agora", "Save data now", "Guardar datos ahora")), off && off.alerts.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(H3, { k: tr("Última cópia", "Last copy", "Última copia"), t: tr("Alertas guardados", "Saved alerts", "Alertas guardados") }), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2" }, off.alerts.map((a, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "rounded-2xl bg-white/[.05] p-3 text-[12.5px] flex gap-2" }, /* @__PURE__ */ React.createElement("span", null, a.i), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, a.t)))), /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] text-white/40 mt-2" }, tr("Guardado", "Saved", "Guardado"), " ", agoTxt(off.at), " · ", hhmm(off.at))), /* @__PURE__ */ React.createElement("div", { className: "mt-6 rounded-[20px] p-4 text-[12px] text-white/55 leading-relaxed bg-[#151A21] border border-[#262F3A]" }, /* @__PURE__ */ React.createElement(Tag, { k: "aprox", label: tr("LIMITAÇÃO", "LIMITATION", "LIMITACIÓN") }), /* @__PURE__ */ React.createElement("p", { className: "mt-2" }, tr("Nesta pré-visualização os dados ficam guardados no navegador. Para abrir a app de raiz sem rede, ela tem de ser instalada como PWA (com service worker) ou como app nativa; isso faz-se na fase de produção.", "In this preview data is stored in the browser. Opening the app from scratch with no signal requires installing it as a PWA (service worker) or native app, which is part of the production phase.", "En esta vista previa los datos se guardan en el navegador. Abrir la app sin cobertura desde cero requiere instalarla como PWA o app nativa, algo de la fase de producción."))), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    ["offline", "wxcache"].forEach(store.del);
    ctx.actions.toast(tr("Cópias apagadas", "Copies deleted", "Copias borradas"));
    onClose();
  }, className: "mt-4 text-[12px] font-bold text-white/50" }, tr("Apagar cópias guardadas", "Delete saved copies", "Borrar copias guardadas"))));
}
function SettingsExtras({ ctx }) {
  const np = ctx.nprefs;
  const ix = { pt: 0, en: 1, es: 2 }[window.__lang];
  const askSys = async () => {
    if (typeof Notification === "undefined") {
      ctx.actions.toast(tr("Notificações do sistema indisponíveis aqui; ficam como avisos na app", "System notifications unavailable here; alerts stay in-app", "Notificaciones del sistema no disponibles; quedan en la app"));
      return;
    }
    try {
      const r = await Notification.requestPermission();
      ctx.setNprefs((p) => ({ ...p, system: r === "granted" }));
      if (r !== "granted") ctx.actions.toast(tr("Permissão não concedida", "Permission not granted", "Permiso no concedido"));
      else {
        try {
          new Notification(tr("Notificações ativas", "Notifications on", "Notificaciones activas"), { body: tr("Vais receber alertas da serra.", "You will receive mountain alerts.", "Recibirás alertas de la sierra.") });
        } catch (e) {
        }
      }
    } catch (e) {
      ctx.actions.toast(tr("Não foi possível pedir permissão neste ecrã", "Could not request permission here", "No se pudo pedir permiso"));
    }
  };
  const exportData = () => {
    const o = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf("se_") === 0) {
          try {
            o[k] = JSON.parse(localStorage.getItem(k));
          } catch (e) {
            o[k] = localStorage.getItem(k);
          }
        }
      }
    } catch (e) {
    }
    download("serra-estrela-os-meus-dados.json", JSON.stringify(o, null, 1), "application/json");
  };
  const wipe = () => {
    try {
      Object.keys(localStorage).filter((k) => k.indexOf("se_") === 0).forEach((k) => localStorage.removeItem(k));
    } catch (e) {
    }
    ctx.actions.toast(tr("Dados apagados. A reiniciar…", "Data deleted. Restarting…", "Datos borrados. Reiniciando…"));
    setTimeout(() => {
      try {
        location.reload();
      } catch (e) {
      }
    }, 900);
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(H3, { k: tr("Idioma", "Language", "Idioma"), t: tr("Língua da app", "App language", "Idioma de la app") }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, LANGS.map(([k, n, f]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => ctx.setLang(k), className: `flex-1 rounded-[18px] py-3 border text-center ${window.__lang === k ? "border-[#38BDF8] bg-[#38BDF8]/[.08]" : "border-[#262F3A] bg-[#151A21]"}` }, /* @__PURE__ */ React.createElement("div", { className: "text-xl" }, f), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] font-bold mt-1" }, n)))), /* @__PURE__ */ React.createElement("p", { className: "text-[11.5px] text-white/40 mt-2 leading-snug" }, tr("Navegação, ecrãs novos e definições traduzidos. As fichas de conteúdo do guia continuam em português por agora.", "Navigation, new screens and settings are translated. Guide listing content stays in Portuguese for now.", "Navegación, pantallas nuevas y ajustes traducidos. Las fichas de la guía siguen en portugués por ahora.")), /* @__PURE__ */ React.createElement(H3, { k: tr("Alertas", "Alerts", "Alertas"), t: tr("Notificações", "Notifications", "Notificaciones") }), /* @__PURE__ */ React.createElement("div", { className: "rounded-[22px] bg-[#151A21] border border-[#262F3A] divide-y divide-white/[.07]" }, NCATS.map(([k, e, n, d]) => /* @__PURE__ */ React.createElement("label", { key: k, className: "flex items-center gap-3 px-4 py-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-xl" }, e), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, /* @__PURE__ */ React.createElement("span", { className: "block font-bold text-[13.5px]" }, n[ix]), /* @__PURE__ */ React.createElement("span", { className: "block text-[11.5px] text-white/45" }, d[ix])), /* @__PURE__ */ React.createElement("input", { type: "checkbox", className: "sw", checked: !!np[k], onChange: (e2) => ctx.setNprefs((p) => ({ ...p, [k]: e2.target.checked })) }))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3 px-4 py-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-xl" }, "📲"), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, /* @__PURE__ */ React.createElement("span", { className: "block font-bold text-[13.5px]" }, tr("Notificações do telemóvel", "Phone notifications", "Notificaciones del móvil")), /* @__PURE__ */ React.createElement("span", { className: "block text-[11.5px] text-white/45" }, np.system ? tr("Ativas neste dispositivo", "On for this device", "Activas en este dispositivo") : tr("Pede permissão ao sistema", "Asks the system for permission", "Pide permiso al sistema"))), /* @__PURE__ */ React.createElement("button", { onClick: askSys, className: "h-8 px-3 rounded-full text-[12px] font-bold", style: { background: np.system ? "#0F2A3A" : "#38BDF8", color: np.system ? "#38BDF8" : "#0B0E11" } }, np.system ? "✓" : tr("Ativar", "Enable", "Activar")))), /* @__PURE__ */ React.createElement(H3, { k: tr("Acessibilidade", "Accessibility", "Accesibilidad"), t: tr("Movimento", "Motion", "Movimiento") }), /* @__PURE__ */ React.createElement("label", { className: "flex items-center gap-4 rounded-[22px] bg-[#151A21] border border-[#262F3A] p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px]" }, tr("Reduzir animações", "Reduce motion", "Reducir animaciones")), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-0.5 leading-snug" }, tr("Menos movimento nas transições e nas fotos.", "Less movement in transitions and photos.", "Menos movimiento en transiciones y fotos."))), /* @__PURE__ */ React.createElement("input", { type: "checkbox", className: "sw", checked: ctx.rm, onChange: (e) => ctx.setRm(e.target.checked) })), /* @__PURE__ */ React.createElement("label", { className: "mt-2.5 flex items-center gap-4 rounded-[22px] bg-[#151A21] border border-[#262F3A] p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px]" }, tr("Vibração (háptica)", "Haptics", "Vibración")), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/50 mt-0.5 leading-snug" }, tr("Feedback ao iniciar o tracker e em alertas.", "Feedback when starting the tracker and on alerts.", "Respuesta al iniciar el tracker y en alertas."))), /* @__PURE__ */ React.createElement("input", { type: "checkbox", className: "sw", checked: ctx.haptics, onChange: (e) => ctx.setHaptics(e.target.checked) })), /* @__PURE__ */ React.createElement(H3, { k: tr("Dados", "Data", "Datos"), t: tr("Offline e privacidade", "Offline & privacy", "Sin conexión y privacidad") }), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    ctx.openPanel("offline");
  }, className: "w-full rounded-[22px] bg-[#151A21] border border-[#262F3A] p-4 text-left flex items-center gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-xl" }, "📥"), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, /* @__PURE__ */ React.createElement("span", { className: "block font-bold text-[14px]" }, tr("Modo offline", "Offline mode", "Modo sin conexión")), /* @__PURE__ */ React.createElement("span", { className: "block text-[12px] text-white/50" }, tr("O que fica guardado no dispositivo", "What stays on this device", "Qué se guarda en el dispositivo"))), /* @__PURE__ */ React.createElement("span", { className: "text-white/40" }, "›")), /* @__PURE__ */ React.createElement("div", { className: "mt-2.5 grid grid-cols-2 gap-2.5" }, /* @__PURE__ */ React.createElement("button", { onClick: exportData, className: "rounded-[18px] bg-white/[.06] border border-[#262F3A] py-3 text-[12.5px] font-bold" }, "⬇ ", tr("Exportar os meus dados", "Export my data", "Exportar mis datos")), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    if (ctx.confirmWipe) {
      wipe();
    } else {
      ctx.setConfirmWipe(true);
      setTimeout(() => ctx.setConfirmWipe(false), 4e3);
    }
  }, className: "rounded-[18px] border py-3 text-[12.5px] font-bold", style: { background: ctx.confirmWipe ? "#3a1414" : "transparent", borderColor: ctx.confirmWipe ? "#f87171" : "rgba(255,255,255,.1)", color: ctx.confirmWipe ? "#f87171" : "rgba(255,255,255,.75)" } }, ctx.confirmWipe ? tr("Toca para confirmar", "Tap to confirm", "Toca para confirmar") : "🗑 " + tr("Apagar tudo", "Delete all", "Borrar todo"))), /* @__PURE__ */ React.createElement("p", { className: "text-[11.5px] text-white/40 mt-2 leading-snug" }, tr("Tracker, favoritos, passes e preferências ficam só neste dispositivo.", "Tracker, favourites, passes and preferences stay on this device only.", "Tracker, favoritos, pases y preferencias se quedan solo en este dispositivo.")));
}
function TrackSub({ ctx, cls }) {
  const t = ctx.trk;
  useNow(2e3);
  if (!t.sess) return /* @__PURE__ */ React.createElement("div", { className: `mono text-[9px] tracking-[.2em] uppercase mt-1 whitespace-nowrap ${cls}` }, "Torre · 1.993 m");
  const an = t.an || { dist: 0 };
  return /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("tracker"), className: "mono text-[10px] tracking-[.12em] uppercase mt-1 flex items-center gap-1.5 text-[#38BDF8]", "aria-label": "Tracker" }, /* @__PURE__ */ React.createElement("i", { className: "w-1.5 h-1.5 rounded-full bg-[#f87171] pulse" }), tr("a gravar", "recording", "grabando"), " · ", (an.dist / 1e3).toFixed(2).replace(".", ","), " km", t.last && t.last.v != null ? " · " + Math.round(t.last.v) + " km/h" : "", t.sess.sim ? " · SIM" : "");
}
const SX = window.SE;
const PNAME = { tracker: "Tracker", ranking: tr("Desafios", "Challenges", "Retos"), group: tr("Grupo", "Group", "Grupo"), access: tr("Acessos", "Access", "Accesos"), school: tr("Escola e material", "School & rental", "Escuela"), bulletin: tr("Boletim", "Report", "Boletín"), inbox: tr("Notificações", "Notifications", "Notificaciones"), offline: "Offline", settings: tr("Definições", "Settings", "Ajustes"), op: tr("Operador", "Operator", "Operador"), ski: tr("Centro de Ski", "Ski centre", "Centro de esquí"), cond: tr("Condições", "Conditions", "Condiciones"), plan: tr("Planeador", "Planner", "Planificador"), sos: "SOS" };
const Sec = ({ children }) => /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] uppercase tracking-[.2em] text-white/45 mt-6 mb-2" }, children);
const Card = ({ children, className = "", style }) => /* @__PURE__ */ React.createElement("div", { className: `rounded-[22px] bg-[#151A21] border border-[#262F3A] ${className}`, style }, children);
function TrackMap({ pts, h = 190 }) {
  const P = pts.filter((p) => p.lat != null && !isNaN(p.lat));
  if (P.length < 2) return /* @__PURE__ */ React.createElement("div", { className: "h-[110px] grid place-items-center text-[12px] text-white/40 text-center px-6" }, tr("À espera de pontos GPS…", "Waiting for GPS points…", "Esperando puntos GPS…"));
  let mnA = 90, mxA = -90, mnO = 180, mxO = -180;
  P.forEach((p) => {
    if (p.lat < mnA) mnA = p.lat;
    if (p.lat > mxA) mxA = p.lat;
    if (p.lon < mnO) mnO = p.lon;
    if (p.lon > mxO) mxO = p.lon;
  });
  const k = Math.cos((mnA + mxA) / 2 * Math.PI / 180);
  const w = Math.max((mxO - mnO) * k, 1e-5), hh2 = Math.max(mxA - mnA, 1e-5);
  const W = 320, H = h, pad2 = 16;
  const s = Math.min((W - 2 * pad2) / w, (H - 2 * pad2) / hh2);
  const ox = (W - w * s) / 2, oy = (H - hh2 * s) / 2;
  const X = (p) => ox + (p.lon - mnO) * k * s, Y = (p) => H - (oy + (p.lat - mnA) * s);
  const a = P[0], b = P[P.length - 1];
  return /* @__PURE__ */ React.createElement("svg", { viewBox: `0 0 ${W} ${H}`, className: "w-full", style: { height: h, background: "radial-gradient(circle at 50% 40%,#1a1d22,#0B0E11)", borderRadius: 18 }, role: "img", "aria-label": tr("Mapa do percurso", "Route map", "Mapa de la ruta") }, [0.25, 0.5, 0.75].map((f) => /* @__PURE__ */ React.createElement("line", { key: f, x1: W * f, y1: "0", x2: W * f, y2: H, stroke: "#ffffff0d" })), [0.33, 0.66].map((f) => /* @__PURE__ */ React.createElement("line", { key: f, y1: H * f, x1: "0", y2: H * f, x2: W, stroke: "#ffffff0d" })), P.slice(1).map((p, i) => {
    const q = P[i];
    return /* @__PURE__ */ React.createElement("line", { key: i, x1: X(q), y1: Y(q), x2: X(p), y2: Y(p), stroke: p.v == null ? "#9AA6B2" : `hsl(${200 - 135 * Math.min(1, p.v / 45)} 90% 60%)`, strokeWidth: "2.8", strokeLinecap: "round" });
  }), /* @__PURE__ */ React.createElement("circle", { cx: X(a), cy: Y(a), r: "5", fill: "#0B0E11", stroke: "#2DD4BF", strokeWidth: "2.5" }), /* @__PURE__ */ React.createElement("circle", { cx: X(b), cy: Y(b), r: "6", fill: "#38BDF8", stroke: "#0B0E11", strokeWidth: "2" }), /* @__PURE__ */ React.createElement("g", { transform: `translate(${W - 34},${H - 14})` }, /* @__PURE__ */ React.createElement("text", { fontSize: "7", fill: "#9AA6B2", textAnchor: "end", x: "30" }, tr("lento", "slow", "lento"), " → ", tr("rápido", "fast", "rápido"))));
}
function Profile({ pts }) {
  const D = [];
  let d = 0;
  for (let i = 0; i < pts.length; i++) {
    if (i > 0) d += hvKm(pts[i - 1].lat, pts[i - 1].lon, pts[i].lat, pts[i].lon);
    if (pts[i].alt != null && !isNaN(pts[i].alt)) D.push([d, pts[i].alt]);
  }
  if (D.length < 3) return /* @__PURE__ */ React.createElement("div", { className: "py-6 text-center text-[12px] text-white/40" }, tr("Este dispositivo/ficheiro não tem altitude.", "This device/file has no altitude data.", "Este dispositivo/archivo no tiene altitud."));
  const mx = Math.max(D[D.length - 1][0], 0.01);
  let mn = 1e9, Mx = -1e9;
  D.forEach((x) => {
    if (x[1] < mn) mn = x[1];
    if (x[1] > Mx) Mx = x[1];
  });
  const r = Math.max(Mx - mn, 10);
  const W = 320, H = 112, L = 36, B2 = 16;
  const X = (v) => L + v / mx * (W - L - 6), Y = (a) => H - B2 - (a - mn) / r * (H - B2 - 10);
  const path = D.map((p, i) => (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join("");
  return /* @__PURE__ */ React.createElement("svg", { viewBox: `0 0 ${W} ${H}`, className: "w-full", role: "img", "aria-label": tr("Perfil de altitude", "Elevation profile", "Perfil de altitud") }, /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("linearGradient", { id: "pf", x1: "0", x2: "0", y1: "0", y2: "1" }, /* @__PURE__ */ React.createElement("stop", { offset: "0", stopColor: "#38BDF8", stopOpacity: ".45" }), /* @__PURE__ */ React.createElement("stop", { offset: "1", stopColor: "#38BDF8", stopOpacity: "0" }))), /* @__PURE__ */ React.createElement("line", { x1: L, x2: W - 6, y1: Y(Mx), y2: Y(Mx), stroke: "#ffffff14" }), /* @__PURE__ */ React.createElement("line", { x1: L, x2: W - 6, y1: H - B2, y2: H - B2, stroke: "#ffffff22" }), /* @__PURE__ */ React.createElement("path", { d: path + `L${X(D[D.length - 1][0])} ${H - B2}L${X(0)} ${H - B2}Z`, fill: "url(#pf)" }), /* @__PURE__ */ React.createElement("path", { d: path, fill: "none", stroke: "#38BDF8", strokeWidth: "1.8", strokeLinejoin: "round" }), /* @__PURE__ */ React.createElement("text", { x: "2", y: Y(Mx) + 3, fontSize: "8", fill: "#9AA6B2", className: "mono" }, Math.round(Mx), " m"), /* @__PURE__ */ React.createElement("text", { x: "2", y: H - B2 + 3, fontSize: "8", fill: "#9AA6B2", className: "mono" }, Math.round(mn), " m"), /* @__PURE__ */ React.createElement("text", { x: L, y: H - 3, fontSize: "8", fill: "#9AA6B2", className: "mono" }, "0"), /* @__PURE__ */ React.createElement("text", { x: W - 6, y: H - 3, fontSize: "8", fill: "#9AA6B2", textAnchor: "end", className: "mono" }, f1(mx), " km"));
}
function StatGrid({ an }) {
  const g = [[tr("Distância", "Distance", "Distancia"), f1(an.dist / 1e3), "km"], [tr("Tempo", "Time", "Tiempo"), fmtDur(an.secs), ""], [tr("Desnível ↓", "Descent ↓", "Desnivel ↓"), an.maxAlt != null ? fi(an.down) : "—", "m"], [tr("Desnível ↑", "Ascent ↑", "Desnivel ↑"), an.maxAlt != null ? fi(an.up) : "—", "m"], [tr("Altitude máx.", "Max altitude", "Altitud máx."), an.maxAlt != null ? fi(an.maxAlt) : "—", "m"], [tr("Velocidade máx.", "Max speed", "Velocidad máx."), an.maxV ? fi(an.maxV) : "—", "km/h"], [tr("Velocidade média", "Avg speed", "Velocidad media"), an.avgV ? f1(an.avgV) : "—", "km/h"], [tr("Descidas", "Runs", "Bajadas"), an.maxAlt != null ? an.runs.length : "—", ""]];
  return /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2" }, g.map(([k, v, u]) => /* @__PURE__ */ React.createElement(Stat, { key: k, k, v, u })));
}
function SessionDetail({ title, pts, an, tagK, ctx, onDelete }) {
  const msg = () => `⛷ ${title}
${f1(an.dist / 1e3)} km · ${an.maxAlt != null ? fi(an.down) + " m ↓ · " : ""}${an.maxV ? fi(an.maxV) + " km/h máx · " : ""}${an.runs.length} ${tr("descidas", "runs", "bajadas")}
— Estrela 360 · Serra da Estrela`;
  const share = async () => {
    const text = msg();
    try {
      if (navigator.share) {
        await navigator.share({ title, text: window.stripEmoji(text) });
        return;
      }
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(window.stripEmoji(text));
      ctx.actions.toast(tr("Resumo copiado", "Summary copied", "Resumen copiado"));
    } catch (e) {
      ctx.actions.toast(text);
    }
  };
  const gpx = () => {
    if (!download((title || "percurso").replace(/[^\w\-]+/g, "_") + ".gpx", toGPX(title, pts), "application/gpx+xml")) ctx.actions.toast(tr("Não foi possível exportar aqui", "Could not export here", "No se pudo exportar"));
  };
  return /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement("div", { className: "mt-3 flex items-center gap-2" }, /* @__PURE__ */ React.createElement(Tag, { k: tagK }), /* @__PURE__ */ React.createElement("span", { className: "text-[11.5px] text-white/45" }, an.n, " ", tr("pontos", "points", "puntos"))), /* @__PURE__ */ React.createElement("div", { className: "mt-3" }, /* @__PURE__ */ React.createElement(TrackMap, { pts, h: 210 })), /* @__PURE__ */ React.createElement(Sec, null, tr("Perfil de altitude", "Elevation profile", "Perfil de altitud")), /* @__PURE__ */ React.createElement(Card, { className: "p-3" }, /* @__PURE__ */ React.createElement(Profile, { pts })), /* @__PURE__ */ React.createElement(Sec, null, tr("Resumo", "Summary", "Resumen")), /* @__PURE__ */ React.createElement(StatGrid, { an }), an.runs.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Sec, null, tr("Descidas detetadas", "Detected runs", "Bajadas detectadas")), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-1.5" }, an.runs.map((r, i) => /* @__PURE__ */ React.createElement("span", { key: i, className: "mono text-[11px] px-2.5 py-1 rounded-full bg-white/[.07]" }, "#", i + 1, " · ", fi(r), " m")))), /* @__PURE__ */ React.createElement("p", { className: "text-[11px] text-white/40 mt-4 leading-relaxed" }, tr("Altitude e descidas são estimativas: o GPS de telemóvel varia ±10–30 m na vertical. Descidas = quedas contínuas ≥25 m.", "Altitude and runs are estimates: phone GPS varies ±10–30 m vertically. Runs = continuous drops ≥25 m.", "Altitud y bajadas son estimaciones: el GPS del móvil varía ±10–30 m. Bajadas = descensos continuos ≥25 m.")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2.5 mt-4" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: share }, "↗ ", tr("Partilhar", "Share", "Compartir")), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: gpx }, "⬇ GPX")), onDelete && /* @__PURE__ */ React.createElement("button", { onClick: onDelete, className: "mt-3 text-[12px] font-bold text-[#f87171]/80" }, tr("Apagar sessão", "Delete session", "Borrar sesión")));
}
function TrackerPanel({ ctx, onClose }) {
  const t = ctx.trk, W = ctx.season === "inverno";
  const [view, setView] = useState(null);
  const [err, setErr] = useState("");
  const fileRef = useRef(null);
  const now = useNow(1e3);
  const recording = !!t.sess;
  const an = t.an || analyzeTrack([]);
  const onFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setErr("");
    const r = new FileReader();
    r.onload = () => {
      try {
        const g = parseGPX(String(r.result));
        setView({ title: g.name, pts: g.pts, gpx: true });
      } catch (x) {
        setErr(x.message || String(x));
      }
    };
    r.onerror = () => setErr(tr("Não consegui ler o ficheiro", "Could not read the file", "No pude leer el archivo"));
    r.readAsText(f);
    e.target.value = "";
  };
  if (view) {
    const a = analyzeTrack(view.pts);
    return /* @__PURE__ */ React.createElement(Panel, { kicker: view.gpx ? tr("Ficheiro GPX", "GPX file", "Archivo GPX") : view.sim ? tr("Sessão simulada", "Simulated session", "Sesión simulada") : tr("Sessão GPS", "GPS session", "Sesión GPS"), title: view.title, onClose: () => setView(null) }, /* @__PURE__ */ React.createElement(SessionDetail, { title: view.title, pts: view.pts, an: a, tagK: view.gpx ? "gpx" : view.sim ? "sim" : "gps", ctx, onDelete: view.id ? () => {
      t.setHist((h) => h.filter((x) => x.id !== view.id));
      setView(null);
    } : null }));
  }
  const last = t.last;
  const secs = recording ? Math.round((t.sess.sim ? t.pts.length ? t.pts[t.pts.length - 1].t - t.sess.start : 0 : now - t.sess.start) / 1e3) : 0;
  return /* @__PURE__ */ React.createElement(Panel, { kicker: W ? tr("Ski Tracker", "Ski Tracker", "Ski Tracker") : tr("Tracker de trilhos", "Trail tracker", "Tracker de rutas"), title: recording ? tr("A gravar…", "Recording…", "Grabando…") : tr("Regista a tua serra", "Log your mountain", "Registra tu sierra"), onClose, right: recording && /* @__PURE__ */ React.createElement(Tag, { k: t.sess.sim ? "sim" : "gps" }) }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, recording ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "mt-4 rounded-[28px] p-5 border border-[#262F3A] relative overflow-hidden", style: { background: "linear-gradient(160deg,#0C2230,#0f1114 60%)" } }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] uppercase tracking-[.2em] text-white/50" }, tr("Velocidade", "Speed", "Velocidad")), /* @__PURE__ */ React.createElement("div", { className: "flex items-end gap-2" }, /* @__PURE__ */ React.createElement("span", { className: "mono font-bold leading-none", style: { fontSize: 84, letterSpacing: "-.05em" } }, last && last.v != null ? Math.round(last.v) : "—"), /* @__PURE__ */ React.createElement("span", { className: "mono text-[16px] text-white/50 pb-3" }, "km/h")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-2 mt-2" }, [[tr("Distância", "Distance", "Distancia"), f1(an.dist / 1e3), "km"], [tr("Tempo", "Time", "Tiempo"), fmtDur(secs), ""], [tr("Descidas", "Runs", "Bajadas"), an.maxAlt != null ? an.runs.length : "—", ""]].map(([k, v, u]) => /* @__PURE__ */ React.createElement("div", { key: k, className: "rounded-2xl bg-black/30 px-3 py-2" }, /* @__PURE__ */ React.createElement("div", { className: "text-[10px] text-white/45" }, k), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[18px]" }, v, /* @__PURE__ */ React.createElement("span", { className: "text-[10px] text-white/45 ml-0.5" }, u))))), last && last.acc != null && /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] text-white/40 mt-3" }, "GPS ±", Math.round(last.acc), " m")), /* @__PURE__ */ React.createElement("div", { className: "mt-3" }, /* @__PURE__ */ React.createElement(TrackMap, { pts: t.pts, h: 180 })), /* @__PURE__ */ React.createElement(Sec, null, tr("Perfil de altitude", "Elevation profile", "Perfil de altitud")), /* @__PURE__ */ React.createElement(Card, { className: "p-3" }, /* @__PURE__ */ React.createElement(Profile, { pts: t.pts })), /* @__PURE__ */ React.createElement(Sec, null, tr("Em direto", "Live", "En directo")), /* @__PURE__ */ React.createElement(StatGrid, { an: { ...an, secs } }), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2.5 mt-5" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: () => t.stop(true), className: "!bg-[#f87171] !text-white" }, "■ ", tr("Parar e guardar", "Stop & save", "Parar y guardar")), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => t.stop(false) }, tr("Descartar", "Discard", "Descartar"))), !t.sess.sim && /* @__PURE__ */ React.createElement("p", { className: "text-[11.5px] text-white/40 mt-3 leading-snug" }, tr("Mantém o ecrã ligado (já pedimos que não se apague) e a app aberta. Sem rede, o GPS continua a funcionar.", "Keep the screen on and the app open. GPS keeps working without a data signal.", "Mantén la pantalla encendida y la app abierta. El GPS funciona sin datos."))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "mt-4 rounded-[28px] overflow-hidden relative border border-[#262F3A]" }, /* @__PURE__ */ React.createElement(Art, { kind: "snow", photo: W ? "ski" : "ametade", h: 190, round: 0 }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { background: "linear-gradient(180deg,rgba(11,14,17,.1),rgba(11,14,17,.92))" } }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-x-0 bottom-0 p-5" }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[28px] leading-[1.02]" }, W ? tr("Cada descida, contada.", "Every run, counted.", "Cada bajada, contada.") : tr("Cada trilho, medido.", "Every trail, measured.", "Cada ruta, medida.")), /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] text-white/70 mt-1.5 leading-snug" }, tr("GPS do teu telemóvel: distância, desnível, velocidade máxima e descidas. Fica só no teu dispositivo.", "Your phone GPS: distance, vertical, top speed and runs. Stays on your device only.", "GPS de tu móvil: distancia, desnivel, velocidad máxima y bajadas. Solo en tu dispositivo.")))), t.draft && t.draft.pts && t.draft.pts.length > 2 && /* @__PURE__ */ React.createElement(Card, { className: "mt-3 p-4", style: { borderColor: "#fbbf2466" } }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px]" }, "⚠️ ", tr("Sessão interrompida", "Interrupted session", "Sesión interrumpida")), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/55 mt-1 leading-snug" }, tr("A gravação anterior não foi guardada (" + f1(analyzeTrack(t.draft.pts).dist / 1e3) + " km).", "The previous recording was not saved (" + f1(analyzeTrack(t.draft.pts).dist / 1e3) + " km).", "La grabación anterior no se guardó (" + f1(analyzeTrack(t.draft.pts).dist / 1e3) + " km).")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2 mt-3" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: t.saveDraft }, tr("Guardar", "Save", "Guardar")), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: t.dropDraft }, tr("Descartar", "Discard", "Descartar")))), !ctx.consent && /* @__PURE__ */ React.createElement(Card, { className: "mt-3 p-4 flex items-center gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-2xl" }, "📍"), /* @__PURE__ */ React.createElement("span", { className: "flex-1 text-[12.5px] text-white/65 leading-snug" }, tr("Precisamos da tua autorização para usar a localização.", "We need your permission to use location.", "Necesitamos tu permiso para usar la ubicación.")), /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.setConsent(true), className: "h-9 px-3.5 rounded-full bg-[#38BDF8] text-[#07131A] text-[12.5px] font-bold" }, tr("Autorizar", "Allow", "Permitir"))), /* @__PURE__ */ React.createElement("div", { className: "mt-3" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "w-full !h-[54px] !text-[15px]", onClick: t.startReal }, "● ", tr("Iniciar sessão", "Start session", "Iniciar sesión"))), /* @__PURE__ */ React.createElement("p", { className: "text-[11px] text-white/40 mt-2 leading-snug" }, tr("Usa o GPS do telemóvel. A sessão fica guardada só neste dispositivo.", "Uses your phone GPS. The session is stored only on this device.", "Usa el GPS del móvil. La sesión se guarda solo en este dispositivo.")), /* @__PURE__ */ React.createElement(Sec, null, tr("Os meus números", "My numbers", "Mis números")), ctx.agg.n > 0 ? /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2" }, /* @__PURE__ */ React.createElement(Stat, { k: tr("Distância total", "Total distance", "Distancia total"), v: f1(ctx.agg.km), u: "km" }), /* @__PURE__ */ React.createElement(Stat, { k: tr("Desnível ↓ total", "Total descent ↓", "Desnivel ↓ total"), v: fi(ctx.agg.desc), u: "m" }), /* @__PURE__ */ React.createElement(Stat, { k: tr("Descidas", "Runs", "Bajadas"), v: ctx.agg.runs }), /* @__PURE__ */ React.createElement(Stat, { k: tr("Dias", "Days", "Días"), v: ctx.agg.dias })) : /* @__PURE__ */ React.createElement(Card, { className: "p-4 text-[12.5px] text-white/50 leading-snug" }, tr("Ainda sem sessões. Inicia a primeira.", "No sessions yet. Start your first one.", "Aún sin sesiones. Inicia la primera.")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2.5 mt-3" }, /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("ranking"), className: "rounded-[20px] bg-[#151A21] border border-[#262F3A] p-3.5 text-left" }, /* @__PURE__ */ React.createElement("div", { className: "text-xl" }, "🏆"), /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[13.5px] mt-1" }, tr("Desafios e ranking", "Challenges & ranking", "Retos y ranking"))), /* @__PURE__ */ React.createElement("button", { onClick: () => fileRef.current && fileRef.current.click(), className: "rounded-[20px] bg-[#151A21] border border-[#262F3A] p-3.5 text-left" }, /* @__PURE__ */ React.createElement("div", { className: "text-xl" }, "📂"), /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[13.5px] mt-1" }, tr("Importar GPX", "Import GPX", "Importar GPX")))), /* @__PURE__ */ React.createElement("input", { ref: fileRef, type: "file", accept: ".gpx,application/gpx+xml,text/xml,application/xml", className: "hidden", onChange: onFile }), err && /* @__PURE__ */ React.createElement("div", { className: "mt-2 text-[12.5px] text-[#f87171]" }, err), /* @__PURE__ */ React.createElement("p", { className: "text-[11px] text-white/40 mt-2 leading-snug" }, tr("Importa qualquer GPX (trilho ou percurso) para veres o mapa, a altimetria e o desnível. Não guardamos o ficheiro.", "Import any GPX (trail or route) to see the map, elevation and gain. We do not store the file.", "Importa cualquier GPX para ver el mapa, la altimetría y el desnivel. No guardamos el archivo.")), /* @__PURE__ */ React.createElement(Sec, null, tr("Histórico", "History", "Historial")), t.hist.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] text-white/40" }, "—") : /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2" }, t.hist.map((h) => /* @__PURE__ */ React.createElement("button", { key: h.id, onClick: () => setView({ id: h.id, title: new Date(h.start).toLocaleDateString(window.__lang === "pt" ? "pt-PT" : window.__lang === "es" ? "es-ES" : "en-GB", { weekday: "short", day: "numeric", month: "short" }) + " · " + new Date(h.start).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" }), pts: h.track, sim: h.sim }), className: "rounded-[20px] bg-[#151A21] border border-[#262F3A] p-3.5 flex items-center gap-3 text-left" }, /* @__PURE__ */ React.createElement("div", { className: "w-11 h-11 rounded-xl bg-white/[.07] grid place-items-center text-lg" }, h.sim ? "🧪" : "⛷"), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px]" }, f1(h.dist / 1e3), " km · ", h.runs, " ", tr("descidas", "runs", "bajadas")), /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-white/50" }, fi(h.down), " m ↓ · ", h.maxV ? fi(h.maxV) + " km/h · " : "", fmtDur(h.secs))), /* @__PURE__ */ React.createElement(Tag, { k: h.sim ? "sim" : "gps" })))))));
}
function RankingPanel({ ctx, onClose }) {
  const a = ctx.agg;
  const W = ctx.season === "inverno";
  const goal = W ? 5e3 : 1500;
  const pr = Math.min(1, a.wDesc / goal);
  const B2 = [["first", "🎿", tr("Primeira descida", "First run", "Primera bajada"), a.runs >= 1, tr("Regista 1 descida", "Log 1 run", "Registra 1 bajada")], ["d1", "📉", "1.000 m", a.desc >= 1e3, tr("1.000 m de desnível ↓", "1,000 m descent ↓", "1.000 m de desnivel ↓")], ["d5", "🧗", "5.000 m", a.desc >= 5e3, tr("5.000 m de desnível ↓", "5,000 m descent ↓", "5.000 m de desnivel ↓")], ["km10", "🛤", "10 km", a.km >= 10, tr("10 km acumulados", "10 km total", "10 km acumulados")], ["cume", "🏔", tr("Cume 1.900", "Summit 1,900", "Cumbre 1.900"), a.altMax >= 1900, tr("Chega acima dos 1.900 m", "Reach above 1,900 m", "Llega por encima de 1.900 m")], ["v50", "⚡", "50 km/h", a.maxV >= 50, tr("Velocidade máx. ≥ 50 km/h", "Top speed ≥ 50 km/h", "Velocidad máx. ≥ 50 km/h")], ["early", "🌅", tr("Madrugador", "Early bird", "Madrugador"), a.early, tr("Sessão real antes das 9h", "Real session before 9am", "Sesión real antes de las 9h")], ["d3", "📅", tr("3 dias na serra", "3 days out", "3 días en la sierra"), a.dias >= 3, tr("3 dias com sessão", "3 days with a session", "3 días con sesión")]];
  const got = B2.filter((b) => b[3]).length;
  const rows = [[tr("Tu", "You", "Tú"), a.wKm]];
  return /* @__PURE__ */ React.createElement(Panel, { kicker: tr("Clube", "Club", "Club"), title: tr("Desafios e ranking", "Challenges & ranking", "Retos y ranking"), onClose }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement("div", { className: "mt-3 rounded-[26px] p-5 border border-[#38BDF8]/30", style: { background: "linear-gradient(160deg,#0C2230,#101216 70%)" } }, /* @__PURE__ */ React.createElement("div", { className: "kick" }, tr("Desafio da semana", "Weekly challenge", "Reto semanal")), /* @__PURE__ */ React.createElement("div", { className: "serif text-[26px] leading-tight mt-1" }, num(goal), " m ", tr("de desnível", "of vertical", "de desnivel")), /* @__PURE__ */ React.createElement("div", { className: "h-2.5 rounded-full bg-white/10 overflow-hidden mt-3" }, /* @__PURE__ */ React.createElement("div", { className: "h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-white transition-all duration-700", style: { width: Math.round(pr * 100) + "%" } })), /* @__PURE__ */ React.createElement("div", { className: "mono text-[12px] text-white/60 mt-2" }, num(a.wDesc), " / ", num(goal), " m · ", Math.round(pr * 100), "%"), pr >= 1 ? /* @__PURE__ */ React.createElement("div", { className: "mt-2 text-[13px] font-bold text-[#38BDF8]" }, "🎉 ", tr("Concluído!", "Completed!", "¡Completado!")) : /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", className: "mt-3 !h-10", onClick: () => ctx.openPanel("tracker") }, tr("Registar uma sessão", "Log a session", "Registrar una sesión"))), /* @__PURE__ */ React.createElement("p", { className: "text-[11px] text-white/40 mt-2" }, tr("Conta as sessões GPS dos últimos 7 dias.", "Counts GPS sessions from the last 7 days.", "Cuenta las sesiones GPS de los últimos 7 días.")), /* @__PURE__ */ React.createElement(H3, { k: tr("Conquistas", "Badges", "Logros"), t: got + "/" + B2.length }), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-4 gap-2" }, B2.map(([id, e, n, ok, d]) => /* @__PURE__ */ React.createElement("div", { key: id, className: "rounded-[18px] py-3 px-1.5 text-center border", style: { background: ok ? "#0F2A3A" : "#151A21", borderColor: ok ? "#d4ff3a55" : "rgba(255,255,255,.08)", opacity: ok ? 1 : 0.55 }, title: d }, /* @__PURE__ */ React.createElement("div", { className: "text-[24px]", style: { filter: ok ? "none" : "grayscale(1)" } }, e), /* @__PURE__ */ React.createElement("div", { className: "text-[10.5px] font-bold mt-1 leading-tight" }, n)))), /* @__PURE__ */ React.createElement("div", { className: "mt-2 text-[11px] text-white/40 leading-snug" }, B2.filter((b) => !b[3]).slice(0, 2).map((b) => b[4]).join(" · ")), /* @__PURE__ */ React.createElement(H3, { k: tr("Esta semana", "This week", "Esta semana"), t: tr("Ranking de sócios", "Member ranking", "Ranking de socios") }), /* @__PURE__ */ React.createElement(Card, { className: "divide-y divide-white/[.07]" }, rows.map(([n, v], i) => {
    const me = n === tr("Tu", "You", "Tú");
    return /* @__PURE__ */ React.createElement("div", { key: n, className: `flex items-center gap-3 p-3 ${me ? "bg-[#0F2A3A]" : ""}` }, /* @__PURE__ */ React.createElement("div", { className: "mono w-6 text-center text-white/50 font-bold" }, i + 1), /* @__PURE__ */ React.createElement("div", { className: "flex-1 text-[14px] font-bold" }, n), /* @__PURE__ */ React.createElement("div", { className: "mono text-[13px]" }, f1(v), " km"));
  })), /* @__PURE__ */ React.createElement("p", { className: "text-[11px] text-white/40 mt-2 leading-snug" }, tr("O ranking de sócios fica ativo quando houver sócios com conta. Por agora vês o teu resultado da semana.", "The member ranking goes live once members have accounts. For now you see your own weekly result.", "El ranking de socios se activa cuando haya socios con cuenta. Por ahora ves tu resultado semanal."))));
}
function GroupPanel({ ctx, onClose }) {
  const spots = useMemo(() => [["torre", tr("Torre (1.993 m)", "Torre (1,993 m)", "Torre (1.993 m)"), 40.3217, -7.6122], ["penhas", "Penhas da Saúde", 40.3197, -7.565], ...SX.POIS.map((p) => [p.id, p.n.split(" (")[0], p.lat, p.lon])], []);
  const [sp, setSp] = useState("torre");
  const [tm, setTm] = useState(() => {
    const d = new Date(Date.now() + 36e5);
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  });
  const [me, setMe] = useState(null);
  const j = useNow(2500);
  const k = Math.floor(j / 2500);
  const S = spots.find((x) => x[0] === sp) || spots[0];
  const link = (la, lo) => "https://www.google.com/maps/search/?api=1&query=" + la + "," + lo;
  const send = async (text, title) => {
    try {
      if (navigator.share) {
        await navigator.share({ title, text: window.stripEmoji(text) });
        return;
      }
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(window.stripEmoji(text));
      ctx.actions.toast(tr("Mensagem copiada", "Message copied", "Mensaje copiado"));
    } catch (e) {
      ctx.actions.toast(tr("Partilha indisponível", "Sharing unavailable", "Compartir no disponible"));
    }
  };
  const shareMeet = () => send(`📍 ${S[1]}
🕒 ${tm}
${link(S[2], S[3])}`, tr("Ponto de encontro", "Meeting point", "Punto de encontro"));
  const shareMe = () => {
    if (!ctx.consent) {
      ctx.actions.toast2(tr("Autoriza a localização nas Definições", "Allow location in Settings", "Autoriza la ubicación en Ajustes"), { l: tr("Abrir", "Open", "Abrir"), fn: () => ctx.openPanel("settings") });
      return;
    }
    if (!navigator.geolocation) {
      ctx.actions.toast(tr("Localização indisponível", "Location unavailable", "Ubicación no disponible"));
      return;
    }
    navigator.geolocation.getCurrentPosition((p) => {
      setMe([p.coords.latitude, p.coords.longitude]);
      send(`📍 ${tr("Estou aqui", "I am here", "Estoy aquí")} (±${Math.round(p.coords.accuracy)} m)
${link(p.coords.latitude, p.coords.longitude)}`, tr("A minha localização", "My location", "Mi ubicación"));
    }, (e) => ctx.actions.toast(tr("Sem acesso à localização", "No location access", "Sin acceso a la ubicación")), { timeout: 1e4 });
  };
  const F = [["A", 24, 150], ["B", 140, 270], ["C", 250, 410]].map(([n, b, d], i) => ({ n, b: (b + k * 6 + i * 3) % 360, d: d + Math.sin(k * 0.5 + i * 2) * 45, i }));
  const R = 118;
  return /* @__PURE__ */ React.createElement(Panel, { kicker: tr("Juntos na serra", "Together on the mountain", "Juntos en la sierra"), title: tr("Grupo e encontro", "Group & meet-up", "Grupo y encuentro"), onClose }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement(Sec, null, tr("Ponto de encontro", "Meeting point", "Punto de encuentro")), /* @__PURE__ */ React.createElement(Card, { className: "p-4" }, /* @__PURE__ */ React.createElement("select", { value: sp, onChange: (e) => setSp(e.target.value), className: "w-full h-11 rounded-xl bg-white/[.07] border border-[#262F3A] px-3 text-[14px] text-white outline-none", style: { colorScheme: "dark" } }, spots.map((x) => /* @__PURE__ */ React.createElement("option", { key: x[0], value: x[0] }, x[1]))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3 mt-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-[13px] text-white/60 flex-1" }, tr("Hora", "Time", "Hora")), /* @__PURE__ */ React.createElement("input", { type: "time", value: tm, onChange: (e) => setTm(e.target.value), className: "h-11 rounded-xl bg-white/[.07] border border-[#262F3A] px-3 text-[15px] mono text-white outline-none", style: { colorScheme: "dark" } })), /* @__PURE__ */ React.createElement("div", { className: "mono text-[10.5px] text-white/40 mt-2" }, S[2].toFixed(4), ", ", S[3].toFixed(4), " · ", tr("coordenadas aproximadas", "approximate coordinates", "coordenadas aproximadas")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2.5 mt-3" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: shareMeet }, "↗ ", tr("Enviar ao grupo", "Send to group", "Enviar al grupo")), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: shareMe }, "📍 ", tr("Onde estou", "Where I am", "Dónde estoy")))), /* @__PURE__ */ React.createElement("p", { className: "text-[12px] text-white/50 mt-5 leading-snug" }, tr("Para saberem onde estão, partilha o teu ponto de encontro ou a tua localização por WhatsApp ou SMS. Só partilhas quando tu carregas no botão.", "To find each other, share the meeting point or your location via WhatsApp or SMS. You only share when you tap the button.", "Para encontraros, comparte el punto de encuentro o tu ubicación por WhatsApp o SMS. Solo compartes cuando pulsas el botón."))));
}
function AccessPanel({ ctx, onClose }) {
  const { roads, occ, wxv, season, demo } = ctx;
  const W = season === "inverno";
  const d = wxv.data && wxv.data.torre;
  const bad = SX.ROAD_SEGS.some((r) => roads[r.id] === "closed" || roads[r.id] === "cond");
  const snow = d && (d.snowf > 0 || d.t <= 1);
  const chain = !demo && !wxv.data ? ["unknown"] : (bad || snow) && W ? ["warn"] : ["ok"];
  const CH = { ok: ["#2DD4BF", tr("Sem restrições indicadas", "No restrictions indicated", "Sin restricciones indicadas")], warn: ["#F59E0B", tr("Leva correntes/pneus de neve", "Carry chains / snow tyres", "Lleva cadenas / neumáticos de nieve")], unknown: ["#9AA6B2", tr("Sem informação", "No information", "Sin información")] }[chain[0]];
  const [rides, setRides] = useState(() => store.get("rides", []));
  const [from, setFrom] = useState("covilha");
  const [seats, setSeats] = useState(3);
  const [tm, setTm] = useState("08:30");
  useEffect(() => {
    store.set("rides", rides);
  }, [rides]);
  const Park = ({ n, v }) => /* @__PURE__ */ React.createElement(Card, { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("span", { className: "font-bold text-[14px]" }, n), /* @__PURE__ */ React.createElement(Tag, { k: demo ? "sim" : "off" })), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[30px] leading-none mt-3" }, v == null ? "—" : v + "%"), /* @__PURE__ */ React.createElement("div", { className: "h-1.5 rounded-full bg-white/10 mt-3 overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "h-full rounded-full transition-all duration-700", style: { width: (v || 0) + "%", background: v > 85 ? "#f87171" : v > 65 ? "#F59E0B" : "#2DD4BF" } })), /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-white/45 mt-1.5" }, v == null ? tr("Sem dados", "No data", "Sin datos") : v > 85 ? tr("Quase cheio", "Almost full", "Casi lleno") : v > 65 ? tr("A encher", "Filling up", "Llenándose") : tr("Há lugares", "Spaces available", "Hay plazas")));
  return /* @__PURE__ */ React.createElement(Panel, { kicker: tr("Chegar à serra", "Getting there", "Llegar a la sierra"), title: tr("Acessos e parques", "Access & parking", "Accesos y parking"), onClose }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, /* @__PURE__ */ React.createElement("div", { className: "mt-3 rounded-[22px] p-4 flex items-center gap-3 border", style: { background: CH[0] + "14", borderColor: CH[0] + "55" } }, /* @__PURE__ */ React.createElement("span", { className: "text-3xl" }, "⛓"), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px]" }, CH[1]), /* @__PURE__ */ React.createElement("div", { className: "text-[11.5px] text-white/55 leading-snug mt-0.5" }, tr("Indicador derivado do tempo e do estado das estradas. A obrigatoriedade é dada pela sinalização e pelas autoridades.", "Indicator derived from weather and road status. Requirements are set by signage and the authorities.", "Indicador derivado del tiempo y las carreteras. La obligatoriedad la fija la señalización y las autoridades."))), /* @__PURE__ */ React.createElement(Tag, { k: wxv.kind === "off" ? "off" : wxv.kind })), /* @__PURE__ */ React.createElement(Sec, null, tr("Estacionamento", "Parking", "Aparcamiento")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2.5" }, /* @__PURE__ */ React.createElement(Park, { n: "P1", v: occ.p1 }), /* @__PURE__ */ React.createElement(Park, { n: "P2", v: occ.p2 })), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", className: "w-full mt-2.5", onClick: () => ctx.actions.add("parking") }, "🅿️ ", tr("Reservar lugar no P1 (4 €)", "Reserve a P1 space (€4)", "Reservar plaza en P1 (4 €)")), /* @__PURE__ */ React.createElement(Sec, null, tr("Estradas de acesso", "Access roads", "Carreteras de acceso")), /* @__PURE__ */ React.createElement(Card, { className: "divide-y divide-white/[.07]" }, SX.ROAD_SEGS.map((r) => {
    const st = roads[r.id] || "unknown";
    const R2 = RS[st] || RS.unknown;
    return /* @__PURE__ */ React.createElement("div", { key: r.id, className: "px-4 py-3 flex items-center gap-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[13.5px] leading-tight" }, r.n), /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-white/45 truncate" }, r.via)), /* @__PURE__ */ React.createElement("span", { className: "text-[11.5px] font-bold px-2 py-0.5 rounded-full", style: { background: R2[1] + "22", color: R2[1] } }, R2[0]));
  })), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-2.5" }, /* @__PURE__ */ React.createElement(Tag, { k: demo ? "sim" : "off" }), /* @__PURE__ */ React.createElement("a", { href: "https://nevenaestrada.pt/", target: "_blank", rel: "noreferrer", className: "text-[12px] font-bold text-[#38BDF8] underline decoration-[#38BDF8]/30 underline-offset-2" }, "Neve na Estrada ↗")), /* @__PURE__ */ React.createElement(Sec, null, tr("Navegar até lá", "Navigate there", "Navegar hasta allí")), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2.5" }, /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => ctx.actions.maps("Penhas da Saúde, Covilhã") }, "🧭 Penhas da Saúde"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => ctx.actions.maps("Torre, Serra da Estrela") }, "🧭 Torre")), /* @__PURE__ */ React.createElement(Sec, null, tr("Shuttle", "Shuttle", "Lanzadera"), " · ", tr("conceito", "concept", "concepto")), /* @__PURE__ */ React.createElement(Card, { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(Tag, { k: "off", label: tr("EM BREVE", "COMING SOON", "PRÓXIMAMENTE") }), /* @__PURE__ */ React.createElement("span", { className: "text-[12px] text-white/50" }, tr("A ativar com o operador", "To be enabled with the operator", "A activar con el operador"))), /* @__PURE__ */ React.createElement("p", { className: "text-[12.5px] text-white/65 mt-2 leading-snug" }, tr("O transporte entre as vilas e a estância será anunciado pela estância, com horários e lugares.", "Transfers between the towns and the resort will be announced by the resort, with times and seats.", "El transporte entre los pueblos y la estación será anunciado por la estación, con horarios y plazas."))), /* @__PURE__ */ React.createElement(Sec, null, tr("Boleia partilhada", "Ride sharing", "Coche compartido")), /* @__PURE__ */ React.createElement(Card, { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-3 gap-2" }, /* @__PURE__ */ React.createElement("select", { value: from, onChange: (e) => setFrom(e.target.value), className: "col-span-3 h-11 rounded-xl bg-white/[.07] border border-[#262F3A] px-3 text-[14px] text-white outline-none", style: { colorScheme: "dark" } }, Object.keys(STARTS).filter((k) => k !== "penhassaude").map((k) => /* @__PURE__ */ React.createElement("option", { key: k, value: k }, tr("Saio de ", "Leaving from ", "Salgo de "), STARTS[k]))), /* @__PURE__ */ React.createElement("input", { type: "time", value: tm, onChange: (e) => setTm(e.target.value), className: "h-11 rounded-xl bg-white/[.07] border border-[#262F3A] px-3 mono text-white outline-none", style: { colorScheme: "dark" } }), /* @__PURE__ */ React.createElement("div", { className: "col-span-2 flex items-center justify-between rounded-xl bg-white/[.07] border border-[#262F3A] px-3 h-11" }, /* @__PURE__ */ React.createElement("span", { className: "text-[12.5px] text-white/60" }, tr("Lugares", "Seats", "Plazas")), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setSeats((s) => Math.max(1, s - 1)), className: "w-7 h-7 rounded-full bg-white/10" }, "−"), /* @__PURE__ */ React.createElement("span", { className: "mono font-bold w-4 text-center" }, seats), /* @__PURE__ */ React.createElement("button", { onClick: () => setSeats((s) => Math.min(6, s + 1)), className: "w-7 h-7 rounded-full bg-white/10" }, "+")))), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "w-full mt-3", onClick: () => {
    setRides((r) => [{ id: Date.now(), from, tm, seats }, ...r].slice(0, 5));
    buzz(15);
  } }, tr("Publicar oferta de boleia", "Post a ride offer", "Publicar oferta de viaje")), rides.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "mt-3 flex flex-col gap-1.5" }, rides.map((r) => /* @__PURE__ */ React.createElement("div", { key: r.id, className: "rounded-xl bg-white/[.05] px-3 py-2 flex items-center gap-2 text-[12.5px]" }, /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, "🚗 ", STARTS[r.from], " → ", tr("Serra", "Mountain", "Sierra"), " · ", r.tm, " · ", r.seats, " ", tr("lugares", "seats", "plazas")), /* @__PURE__ */ React.createElement("button", { onClick: () => setRides((x) => x.filter((y) => y.id !== r.id)), className: "text-white/40" }, "✕")))), /* @__PURE__ */ React.createElement("div", { className: "mt-2 text-[11px] text-white/40 leading-snug" }, tr("As ofertas ficam guardadas neste dispositivo.", "Offers are stored on this device.", "Las ofertas se guardan en este dispositivo.")))));
}
function SchoolPanel({ ctx, onClose }) {
  const { season, bookings, setBookings } = ctx;
  const W = season === "inverno";
  const AD = ADDONS[season];
  const aula = AD.find((a) => a.id === "aula"), alug = AD.find((a) => a.id === "aluguer");
  const priv = EXPERIENCES[season].find((x) => x.id === "privada");
  const [tab, setTab] = useState(ctx.panelArg || "aulas");
  const [dayI, setDayI] = useState(1);
  const [slot, setSlot] = useState(null);
  const [typ, setTyp] = useState("grupo");
  const [pax, setPax] = useState(2);
  const [gear, setGear] = useState(W ? "ski" : "btt");
  const [h, setH] = useState(172);
  const [shoe, setShoe] = useState(42);
  const [lvl, setLvl] = useState("ini");
  const slots = ["10:00", "11:30", "14:00", "15:30"];
  const days = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() + i);
    return d;
  });
  const avail = (i, s) => (i * 7 + s * 3 + (typ === "privada" ? 2 : 0) + (tab === "material" ? 1 : 0)) % 5;
  const types = W ? [["grupo", tr("Iniciação em grupo", "Group beginner lesson", "Clase de iniciación en grupo"), aula.p, "1 h"], ["privada", tr("Aula privada 1:1", "Private 1:1 lesson", "Clase privada 1:1"), priv ? priv.p : 65, "1 h"]] : [["grupo", aula.n, aula.p, "2 h"]];
  const T = types.find((x) => x[0] === typ) || types[0];
  const fmtD = (d) => d.toLocaleDateString(window.__lang === "pt" ? "pt-PT" : window.__lang === "es" ? "es-ES" : "en-GB", { weekday: "short", day: "numeric" });
  const size = useMemo(() => {
    const foot = shoe / 1.5 - 1.5;
    const mondo = Math.round(foot * 2) / 2;
    const a = lvl === "ini" ? [h - 15, h - 10] : lvl === "int" ? [h - 10, h - 5] : [h - 5, h];
    const frame = h < 165 ? "S" : h < 178 ? "M" : h < 190 ? "L" : "XL";
    return { mondo, ski: a.map(Math.round), board: [Math.round(h * 0.86), Math.round(h * 0.9)], frame };
  }, [h, shoe, lvl]);
  const book = (kind) => {
    if (slot == null) {
      ctx.actions.toast(tr("Escolhe um horário", "Pick a time slot", "Elige un horario"));
      return;
    }
    const n = kind === "aula" ? T[1] : W ? gear === "ski" ? tr("Aluguer de ski", "Ski rental", "Alquiler de esquí") : tr("Aluguer de snowboard", "Snowboard rental", "Alquiler de snowboard") : alug.n;
    const price = (kind === "aula" ? T[2] : alug.p) * pax;
    setBookings((b) => [{ id: "B" + Math.random().toString(36).slice(2, 7).toUpperCase(), kind, n, date: days[dayI].toISOString().slice(0, 10), slot: slots[slot], pax, price, created: Date.now() }, ...b]);
    setSlot(null);
    buzz([15, 30, 15]);
    ctx.actions.toast2(tr("Reserva registada", "Booking saved", "Reserva registrada"), { l: tr("Pagar", "Pay", "Pagar"), fn: () => {
      ctx.actions.add(kind === "aula" ? "aula" : "aluguer");
    } });
  };
  return /* @__PURE__ */ React.createElement(Panel, { kicker: tr("Aprender e equipar", "Learn & gear up", "Aprender y equiparse"), title: W ? tr("Escola e material", "School & rental", "Escuela y material") : tr("Guias e bicicletas", "Guides & bikes", "Guías y bicis"), onClose, photo: W ? "ski" : "ciclista" }, /* @__PURE__ */ React.createElement("div", { className: "sticky top-0 z-10 bg-[#0B0E11] px-4 pt-3 pb-3 border-b border-white/[.06]" }, /* @__PURE__ */ React.createElement("div", { className: "flex rounded-2xl bg-white/[.06] p-1" }, [["aulas", W ? tr("Aulas", "Lessons", "Clases") : tr("Guias", "Guides", "Guías")], ["material", tr("Material", "Gear", "Material")], ["minhas", tr("Reservas", "Bookings", "Reservas") + (bookings.length ? " · " + bookings.length : "")]].map(([k, l]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => setTab(k), className: `flex-1 h-9 rounded-xl text-[12.5px] font-bold transition ${tab === k ? "bg-[#38BDF8] text-[#07131A]" : "text-white/65"}` }, l)))), /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, tab !== "minhas" && /* @__PURE__ */ React.createElement(React.Fragment, null, tab === "aulas" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Sec, null, tr("Tipo", "Type", "Tipo")), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2" }, types.map((x) => /* @__PURE__ */ React.createElement("button", { key: x[0], onClick: () => {
    setTyp(x[0]);
    setSlot(null);
  }, className: `rounded-[20px] p-3.5 text-left border flex items-center gap-3 ${typ === x[0] ? "border-[#38BDF8] bg-[#38BDF8]/[.06]" : "border-[#262F3A] bg-[#151A21]"}` }, /* @__PURE__ */ React.createElement("span", { className: "text-2xl" }, x[0] === "privada" ? "🧑‍🏫" : W ? "⛷" : "🧭"), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, /* @__PURE__ */ React.createElement("span", { className: "block font-bold text-[14px]" }, x[1]), /* @__PURE__ */ React.createElement("span", { className: "block text-[11.5px] text-white/50" }, x[3], " · ", tr("instrutor atribuído à chegada", "instructor assigned on arrival", "instructor asignado a la llegada"))), /* @__PURE__ */ React.createElement("span", { className: "mono font-bold" }, x[2], " €"))))), tab === "material" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Sec, null, tr("Material", "Gear", "Material")), W ? /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, [["ski", "🎿", tr("Ski", "Ski", "Esquí")], ["board", "🏂", "Snowboard"]].map(([k, e, l]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => setGear(k), className: `flex-1 rounded-[20px] py-3 border text-center ${gear === k ? "border-[#38BDF8] bg-[#38BDF8]/[.06]" : "border-[#262F3A] bg-[#151A21]"}` }, /* @__PURE__ */ React.createElement("div", { className: "text-2xl" }, e), /* @__PURE__ */ React.createElement("div", { className: "text-[13px] font-bold mt-1" }, l)))) : /* @__PURE__ */ React.createElement(Card, { className: "p-3.5 flex items-center gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-2xl" }, "🚵"), /* @__PURE__ */ React.createElement("span", { className: "flex-1 font-bold text-[14px]" }, alug.n)), /* @__PURE__ */ React.createElement(Sec, null, tr("Calculadora de tamanhos", "Size calculator", "Calculadora de tallas"), " ", /* @__PURE__ */ React.createElement("span", { className: "ml-1" }, /* @__PURE__ */ React.createElement(Tag, { k: "aprox", label: tr("INDICATIVO", "INDICATIVE", "INDICATIVO") }))), /* @__PURE__ */ React.createElement(Card, { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ React.createElement("label", { className: "text-[11px] text-white/50" }, tr("Altura", "Height", "Altura"), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 mt-1" }, /* @__PURE__ */ React.createElement("input", { type: "range", min: "100", max: "205", value: h, onChange: (e) => setH(+e.target.value), className: "flex-1", style: { accentColor: "#38BDF8" } }), /* @__PURE__ */ React.createElement("span", { className: "mono text-white font-bold text-[13px] w-12 text-right" }, h, " cm"))), /* @__PURE__ */ React.createElement("label", { className: "text-[11px] text-white/50" }, tr("Calçado (EU)", "Shoe (EU)", "Calzado (EU)"), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 mt-1" }, /* @__PURE__ */ React.createElement("input", { type: "range", min: "28", max: "49", value: shoe, onChange: (e) => setShoe(+e.target.value), className: "flex-1", style: { accentColor: "#38BDF8" } }), /* @__PURE__ */ React.createElement("span", { className: "mono text-white font-bold text-[13px] w-8 text-right" }, shoe)))), W && /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-3" }, [["ini", tr("Iniciante", "Beginner", "Principiante")], ["int", tr("Intermédio", "Intermediate", "Intermedio")], ["av", tr("Avançado", "Advanced", "Avanzado")]].map(([k, l]) => /* @__PURE__ */ React.createElement(Chip, { key: k, active: lvl === k, onClick: () => setLvl(k) }, l))), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2 mt-3" }, W ? [[gear === "ski" ? tr("Comprimento ski", "Ski length", "Largo esquí") : tr("Comprimento prancha", "Board length", "Largo tabla"), (gear === "ski" ? size.ski : size.board).join("–"), "cm"], [tr("Botas (mondo)", "Boots (mondo)", "Botas (mondo)"), size.mondo, "cm"]] : [[tr("Quadro BTT", "MTB frame", "Cuadro BTT"), size.frame, ""], [tr("Calçado", "Shoe", "Calzado"), shoe, "EU"]].map(([k, v, u]) => /* @__PURE__ */ React.createElement(Stat, { key: k, k, v, u }))), /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-white/40 mt-2 leading-snug" }, tr("Regras gerais. O técnico confirma e ajusta no balcão.", "General rules. A technician confirms and adjusts at the counter.", "Reglas generales. El técnico confirma y ajusta en el mostrador.")))), /* @__PURE__ */ React.createElement(Sec, null, tr("Dia e hora", "Day & time", "Día y hora")), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 overflow-x-auto scroll -mx-1 px-1" }, days.map((d, i) => /* @__PURE__ */ React.createElement("button", { key: i, onClick: () => {
    setDayI(i);
    setSlot(null);
  }, className: `flex-none w-[58px] rounded-2xl py-2.5 text-center border ${dayI === i ? "bg-[#38BDF8] text-[#07131A] border-[#38BDF8]" : "bg-[#151A21] border-[#262F3A]"}` }, /* @__PURE__ */ React.createElement("div", { className: "text-[10px] uppercase opacity-70" }, fmtD(d).split(" ")[0]), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[18px]" }, d.getDate())))), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-4 gap-2 mt-2.5" }, slots.map((s, i) => {
    const v = avail(dayI, i);
    const full = v === 0;
    return /* @__PURE__ */ React.createElement("button", { key: s, disabled: full, onClick: () => setSlot(i), className: `rounded-2xl py-2.5 text-center border disabled:opacity-35 ${slot === i ? "bg-[#38BDF8] text-[#07131A] border-[#38BDF8]" : "bg-[#151A21] border-[#262F3A]"}` }, /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[14px]" }, s), /* @__PURE__ */ React.createElement("div", { className: "text-[9.5px] opacity-70" }, full ? tr("esgotado", "full", "agotado") : v + " " + (v === 1 ? tr("vaga", "spot", "plaza") : tr("vagas", "spots", "plazas"))));
  })), /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between rounded-2xl bg-[#151A21] border border-[#262F3A] px-4 h-12 mt-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-[13px] text-white/60" }, tr("Pessoas", "People", "Personas")), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-4" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setPax((p) => Math.max(1, p - 1)), className: "w-8 h-8 rounded-full bg-white/10 text-lg" }, "−"), /* @__PURE__ */ React.createElement("span", { className: "mono font-bold w-4 text-center" }, pax), /* @__PURE__ */ React.createElement("button", { onClick: () => setPax((p) => Math.min(8, p + 1)), className: "w-8 h-8 rounded-full bg-white/10 text-lg" }, "+"))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mt-4" }, /* @__PURE__ */ React.createElement("span", { className: "text-[13px] text-white/60" }, "Total"), /* @__PURE__ */ React.createElement("span", { className: "mono font-bold text-[26px]" }, ((tab === "aulas" ? T[2] : alug.p) * pax).toLocaleString("pt-PT"), " €")), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "w-full mt-2 !h-[52px] !text-[15px]", onClick: () => book(tab === "aulas" ? "aula" : "material") }, tr("Reservar", "Book", "Reservar")), /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-white/40 mt-2 leading-snug" }, tr('Preços do catálogo da estância. "Pagar" adiciona ao carrinho; a confirmação é feita pela estância.', 'Resort catalogue prices. "Pay" adds to the cart; the resort confirms.', 'Precios del catálogo de la estación. "Pagar" añade al carrito; la estación confirma.'))), tab === "minhas" && /* @__PURE__ */ React.createElement(React.Fragment, null, bookings.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "mt-10 text-center text-white/50" }, /* @__PURE__ */ React.createElement("div", { className: "text-4xl" }, "🗓"), /* @__PURE__ */ React.createElement("div", { className: "font-bold mt-3" }, tr("Sem reservas", "No bookings", "Sin reservas"))) : /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex flex-col gap-2.5" }, bookings.map((b) => /* @__PURE__ */ React.createElement(Card, { key: b.id, className: "p-4 flex items-center gap-3 anim-up" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-xl p-1.5" }, /* @__PURE__ */ React.createElement(QR, { text: "RESERVA|" + b.id, size: 62 })), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[14px] leading-tight" }, b.n), /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-white/55 mt-1" }, (/* @__PURE__ */ new Date(b.date + "T12:00")).toLocaleDateString("pt-PT", { day: "2-digit", month: "short" }), " · ", b.slot, " · ", b.pax, " ", tr("pax", "pax", "pax"), " · ", b.price, " €"), /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] text-white/35 mt-0.5" }, b.id)), /* @__PURE__ */ React.createElement("button", { onClick: () => setBookings((x) => x.filter((y) => y.id !== b.id)), className: "text-white/40 text-sm self-start" }, "✕")))))));
}
function BulletinPanel({ ctx, onClose }) {
  const { wxv, season, demo } = ctx;
  const W = season === "inverno";
  const d = wxv.data && wxv.data.torre;
  const lv = (c) => ({ g: ["#2DD4BF", tr("Baixo", "Low", "Bajo")], y: ["#F59E0B", tr("Atenção", "Caution", "Atención")], r: ["#f87171", tr("Elevado", "High", "Alto")] })[c];
  const ind = !d ? [] : W ? [
    ["💨", tr("Vento nos meios", "Wind on lifts", "Viento en remontes"), d.gust >= 70 ? "r" : d.gust >= 50 ? "y" : "g", tr("Rajadas até " + fi(d.gust) + " km/h. Acima de ~50–70 km/h os meios costumam ser condicionados.", "Gusts up to " + fi(d.gust) + " km/h. Lifts are often restricted above ~50–70 km/h.", "Rachas hasta " + fi(d.gust) + " km/h. Los remontes suelen limitarse por encima de ~50–70 km/h.")],
    ["🌫", tr("Visibilidade (whiteout)", "Visibility (whiteout)", "Visibilidad (whiteout)"), d.vis != null && d.vis < 0.2 ? "r" : d.vis != null && d.vis < 1 ? "y" : "g", d.vis != null ? tr("Visibilidade estimada " + f1(d.vis) + " km.", "Estimated visibility " + f1(d.vis) + " km.", "Visibilidad estimada " + f1(d.vis) + " km.") : tr("Sem dado de visibilidade.", "No visibility data.", "Sin dato de visibilidad.")],
    ["🧊", tr("Gelo nas estradas", "Ice on roads", "Hielo en carreteras"), d.t <= 1 && (d.precip > 0 || d.snowf > 0) ? "r" : d.t <= 1 ? "y" : "g", tr("Temperatura " + fi(d.t) + "°C" + (d.snowf > 0 ? " com neve" : "") + ".", "Temperature " + fi(d.t) + "°C" + (d.snowf > 0 ? " with snow" : "") + ".", "Temperatura " + fi(d.t) + "°C" + (d.snowf > 0 ? " con nieve" : "") + ".")],
    ["🥶", tr("Frio / sensação térmica", "Cold / wind chill", "Frío / sensación térmica"), d.feel < -15 ? "r" : d.feel < -8 ? "y" : "g", tr("Sensação " + fi(d.feel) + "°C.", "Feels like " + fi(d.feel) + "°C.", "Sensación " + fi(d.feel) + "°C.")]
  ] : [["⛈", tr("Trovoada", "Thunderstorm", "Tormenta"), d.code >= 95 ? "r" : "g", tr("Código de tempo " + d.code + ".", "Weather code " + d.code + ".", "Código de tiempo " + d.code + ".")], ["🌡", tr("Calor", "Heat", "Calor"), d.t >= 30 ? "r" : d.t >= 26 ? "y" : "g", tr("Temperatura " + fi(d.t) + "°C no cume.", "Temperature " + fi(d.t) + "°C at the summit.", "Temperatura " + fi(d.t) + "°C en la cumbre.")], ["💨", tr("Vento", "Wind", "Viento"), d.gust >= 70 ? "r" : d.gust >= 50 ? "y" : "g", tr("Rajadas até " + fi(d.gust) + " km/h.", "Gusts up to " + fi(d.gust) + " km/h.", "Rachas hasta " + fi(d.gust) + " km/h.")], ["🔥", tr("Incêndio", "Wildfire", "Incendio"), "y", tr("Consulta o risco no IPMA antes de caminhar.", "Check the risk on IPMA before hiking.", "Consulta el riesgo en IPMA antes de caminar.")]];
  const sd = d && d.sd != null ? Math.round(d.sd * 100) : null;
  const daily = wxv.daily || [];
  const mxS = Math.max(1, ...daily.map((x) => x.snow || 0));
  const hr = (wxv.hourly || []).slice(0, 24);
  return /* @__PURE__ */ React.createElement(Panel, { kicker: W ? tr("Neve e segurança", "Snow & safety", "Nieve y seguridad") : tr("Segurança e clima", "Safety & weather", "Seguridad y clima"), title: W ? tr("Boletim da neve", "Snow report", "Boletín de nieve") : tr("Boletim da serra", "Mountain report", "Boletín de la sierra"), onClose, photo: W ? "snow" : "torrecume" }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-16" }, !d ? /* @__PURE__ */ React.createElement("div", { className: "mt-6 rounded-[22px] bg-[#151A21] border border-[#262F3A] p-5 text-center" }, /* @__PURE__ */ React.createElement(Tag, { k: "off" }), /* @__PURE__ */ React.createElement("p", { className: "text-[13px] text-white/60 mt-3 leading-snug" }, tr("Sem dados meteorológicos. Liga-te à internet para ver o boletim.", "No weather data. Go online.", "Sin datos meteorológicos. Conéctate."))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "mt-3 flex items-center justify-between" }, /* @__PURE__ */ React.createElement("div", { className: "mono text-[10.5px] text-white/45 uppercase tracking-wider" }, tr("Torre · 1.993 m", "Torre · 1,993 m", "Torre · 1.993 m"), wxv.at ? " · " + hhmm(wxv.at) : ""), /* @__PURE__ */ React.createElement(Tag, { k: wxv.kind })), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2 mt-2.5" }, [[tr("Temperatura", "Temperature", "Temperatura"), fi(d.t), "°C"], [tr("Sensação", "Feels like", "Sensación"), fi(d.feel), "°C"], [tr("Vento / rajadas", "Wind / gusts", "Viento / rachas"), fi(d.wind) + " / " + fi(d.gust), "km/h"], [W ? tr("Neve no solo", "Snow depth", "Nieve en suelo") : tr("Visibilidade", "Visibility", "Visibilidad"), W ? sd != null ? sd : "—" : d.vis != null ? f1(d.vis) : "—", W ? "cm" : "km"]].map(([k, v, u]) => /* @__PURE__ */ React.createElement(Stat, { key: k, k, v, u }))), W && sd == null && /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-white/40 mt-1.5 leading-snug" }, tr("A espessura de neve só aparece com a fonte real ativa (modelo). Não estimamos esse valor.", "Snow depth only shows with the live model source. In simulation we do not invent it.", "El espesor de nieve solo aparece con la fuente real. En simulación no lo inventamos.")), /* @__PURE__ */ React.createElement(H3, { k: tr("Indicadores", "Indicators", "Indicadores"), t: tr("Risco agora", "Risk now", "Riesgo ahora") }), /* @__PURE__ */ React.createElement(Card, { className: "divide-y divide-white/[.07]" }, ind.map(([e, n, c, t]) => {
    const L = lv(c);
    return /* @__PURE__ */ React.createElement("div", { key: n, className: "px-4 py-3 flex items-start gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-xl mt-0.5" }, e), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "font-bold text-[13.5px]" }, n), /* @__PURE__ */ React.createElement("div", { className: "text-[11.5px] text-white/50 leading-snug mt-0.5" }, t)), /* @__PURE__ */ React.createElement("span", { className: "text-[11px] font-bold px-2.5 py-1 rounded-full flex-none", style: { background: L[0] + "22", color: L[0] } }, L[1]));
  })), W && daily.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(H3, { k: tr("Próximos dias", "Next days", "Próximos días"), t: tr("Neve prevista", "Forecast snowfall", "Nieve prevista") }), /* @__PURE__ */ React.createElement(Card, { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-end gap-2 h-[110px]" }, daily.map((x, i) => /* @__PURE__ */ React.createElement("div", { key: x.t, className: "flex-1 flex flex-col items-center justify-end gap-1.5 h-full" }, /* @__PURE__ */ React.createElement("span", { className: "mono text-[10.5px] text-white/70" }, x.snow > 0 ? f1(x.snow) : ""), /* @__PURE__ */ React.createElement("div", { className: "w-full rounded-t-lg transition-all", style: { height: Math.max(3, (x.snow || 0) / mxS * 70) + "px", background: x.snow > 0 ? "linear-gradient(#e8f0ff,#38BDF8)" : "#262F3A" } }), /* @__PURE__ */ React.createElement("span", { className: "text-[10px] text-white/45" }, i === 0 ? tr("Hoje", "Today", "Hoy") : new Date(x.t).toLocaleDateString("pt-PT", { weekday: "short" }).slice(0, 3))))), /* @__PURE__ */ React.createElement("div", { className: "text-[10.5px] text-white/40 mt-2" }, "cm · ", tr("soma diária", "daily total", "total diario")))), hr.length > 1 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(H3, { k: "24 h", t: tr("Temperatura e vento", "Temperature & wind", "Temperatura y viento") }), /* @__PURE__ */ React.createElement(Card, { className: "p-3" }, (() => {
    const T = hr.map((x) => x.temp), Wd = hr.map((x) => x.wind);
    const mn = Math.min(...T), mx = Math.max(...T), mw = Math.max(...Wd, 10);
    const w = 300, h = 90, X = (i) => 6 + i / (hr.length - 1) * (w - 12), YT = (v) => 8 + (1 - (v - mn) / Math.max(mx - mn, 1)) * (h - 22), YW = (v) => h - 6 - v / mw * (h - 24);
    return /* @__PURE__ */ React.createElement("svg", { viewBox: `0 0 ${w} ${h + 8}`, className: "w-full" }, /* @__PURE__ */ React.createElement("path", { d: Wd.map((v, i) => (i ? "L" : "M") + X(i) + " " + YW(v)).join(""), fill: "none", stroke: "#38BDF8", strokeWidth: "1.5", strokeDasharray: "3 3", opacity: ".8" }), /* @__PURE__ */ React.createElement("path", { d: T.map((v, i) => (i ? "L" : "M") + X(i) + " " + YT(v)).join(""), fill: "none", stroke: "#38BDF8", strokeWidth: "2.2", strokeLinejoin: "round" }), /* @__PURE__ */ React.createElement("text", { x: "6", y: h + 6, fontSize: "8", fill: "#9AA6B2", className: "mono" }, new Date(hr[0].t).getHours(), "h"), /* @__PURE__ */ React.createElement("text", { x: w - 6, y: h + 6, fontSize: "8", fill: "#9AA6B2", textAnchor: "end", className: "mono" }, new Date(hr[hr.length - 1].t).getHours(), "h"), /* @__PURE__ */ React.createElement("text", { x: "8", y: "9", fontSize: "8", fill: "#38BDF8", className: "mono" }, fi(mx), "°"), /* @__PURE__ */ React.createElement("text", { x: "8", y: h - 8, fontSize: "8", fill: "#38BDF8", className: "mono" }, fi(mn), "°"));
  })(), /* @__PURE__ */ React.createElement("div", { className: "flex gap-4 text-[10.5px] text-white/45 mt-1" }, /* @__PURE__ */ React.createElement("span", { style: { color: "#38BDF8" } }, "— ", tr("temperatura", "temperature", "temperatura")), /* @__PURE__ */ React.createElement("span", { style: { color: "#38BDF8" } }, "- - ", tr("vento", "wind", "viento")))))), /* @__PURE__ */ React.createElement(H3, { k: tr("Segurança", "Safety", "Seguridad"), t: tr("Antes de subir", "Before you go up", "Antes de subir") }), /* @__PURE__ */ React.createElement(Card, { className: "p-4 text-[13px] text-white/70 leading-relaxed flex flex-col gap-2" }, [tr("Avisa alguém do teu percurso e hora de regresso.", "Tell someone your route and return time.", "Avisa a alguien de tu ruta y hora de regreso."), tr("Leva água, agasalho extra e bateria no telemóvel.", "Carry water, an extra layer and a charged phone.", "Lleva agua, abrigo extra y batería en el móvil."), tr("Fora das pistas balizadas não há patrulha nem recolha.", "Off marked runs there is no patrol or rescue.", "Fuera de pistas balizadas no hay patrulla ni rescate."), tr("Em caso de emergência liga 112 (botão SOS).", "In an emergency call 112 (SOS button).", "En emergencia llama al 112 (botón SOS).")].map((t, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "flex gap-2.5" }, /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8]" }, "•"), /* @__PURE__ */ React.createElement("span", null, t)))), /* @__PURE__ */ React.createElement("div", { className: "mt-3 rounded-[20px] p-4 text-[12px] text-white/55 leading-relaxed border border-[#262F3A] bg-[#151A21]" }, /* @__PURE__ */ React.createElement(Tag, { k: "aprox", label: tr("IMPORTANTE", "IMPORTANT", "IMPORTANTE") }), /* @__PURE__ */ React.createElement("p", { className: "mt-2" }, tr("Os indicadores são calculados a partir do modelo meteorológico e não substituem a decisão do operador, a sinalização local nem o IPMA. Nesta app não está integrado nenhum boletim oficial de avalanches.", "Indicators are computed from the weather model and do not replace the operator’s decision, local signage or IPMA. No official avalanche bulletin is integrated in this app.", "Los indicadores se calculan con el modelo meteorológico y no sustituyen la decisión del operador, la señalización ni IPMA. No hay boletín oficial de aludes integrado.")), /* @__PURE__ */ React.createElement("div", { className: "flex gap-4 mt-2.5" }, /* @__PURE__ */ React.createElement("a", { href: "https://www.ipma.pt/", target: "_blank", rel: "noreferrer", className: "font-bold text-[#38BDF8]" }, "IPMA ↗"), /* @__PURE__ */ React.createElement("a", { href: "https://nevenaestrada.pt/", target: "_blank", rel: "noreferrer", className: "font-bold text-[#38BDF8]" }, "Neve na Estrada ↗")))));
}
function OperatorExtras({ ctx }) {
  const [code, setCode] = useState("");
  const [res, setRes] = useState(null);
  const W = ctx.season === "inverno";
  const validate = () => {
    const c = code.trim();
    const p = ctx.passes.find((x) => x.id === c);
    if (!p) {
      setRes({ ok: false, m: tr("QR inválido ou desconhecido", "Invalid or unknown QR", "QR no válido o desconocido") });
      buzz([40, 60, 40]);
      return;
    }
    const multi = /Época|Verão|Sócio|season/i.test(p.name + " " + p.when);
    const prev = ctx.gateLog.find((g) => g.pass === p.id);
    if (prev && !multi) {
      setRes({ ok: false, m: tr("Já validado às ", "Already validated at ", "Ya validado a las ") + prev.t + " · " + prev.where });
      buzz([40, 60, 40]);
      return;
    }
    ctx.onGate(p.id);
    setRes({ ok: true, m: p.name + " · " + p.qty + " pax" });
    buzz(25);
    setCode("");
  };
  const sc = ctx.scen;
  const f = { sol: 1, vento: 0.7, nevao: 0.85, temporal: 0.45 }[sc] || 1;
  const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
  const flow = hours.map((h) => Math.round(520 * f * Math.exp(-Math.pow((h - 11.8) / 2.6, 2))));
  const mxF = Math.max(...flow, 1);
  const prod = [[W ? tr("Passes", "Passes", "Pases") : tr("Entradas", "Tickets", "Entradas"), 58], [tr("Aulas / guias", "Lessons / guides", "Clases / guías"), 16], [tr("Aluguer", "Rental", "Alquiler"), 13], [tr("Restauração", "F&B", "Restauración"), 9], [tr("Outros", "Other", "Otros"), 4]];
  const lifts = SX.SKI.lifts.map((l, i) => ({ id: l.id, n: l.n, u: ctx.S.lifts[l.id] === "open" ? Math.min(98, Math.round((58 + i * 9) * f)) : 0 }));
  const M = ctx.metrics || {};
  const mk = Object.keys(M).sort((a, b) => M[b] - M[a]);
  const csv = () => {
    const rows = [["tipo", "nome", "valor"]].concat(mk.map((k) => ["uso_real_dispositivo", k, M[k]]), (ctx.gateLog || []).map((g) => ["validacao_real", g.pass, g.t]));
    download("estrela360-utilizacao.csv", rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(",")).join("\n"), "text/csv");
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(H3, { k: tr("Este dispositivo", "This device", "Este dispositivo"), t: tr("Utilização real", "Real usage", "Uso real"), right: /* @__PURE__ */ React.createElement(Tag, { k: "live", label: tr("REAL · LOCAL", "REAL · LOCAL", "REAL · LOCAL") }) }), /* @__PURE__ */ React.createElement(Card, { className: "p-4" }, mk.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "text-[12.5px] text-white/45" }, tr("Ainda sem eventos. Navega na app.", "No events yet. Use the app.", "Aún sin eventos. Usa la app.")) : /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-1.5" }, mk.slice(0, 8).map((k) => /* @__PURE__ */ React.createElement("div", { key: k, className: "flex items-center gap-3 text-[12.5px]" }, /* @__PURE__ */ React.createElement("span", { className: "flex-1 text-white/70" }, k.indexOf("panel:") === 0 ? "🪟 " + (PNAME[k.slice(6)] || k.slice(6)) : k === "ride" ? "🚡 POV 3D" : k === "purchase" ? "🛒 " + tr("Compras", "Purchases", "Compras") : k === "tracker" ? "📍 " + tr("Sessões guardadas", "Saved sessions", "Sesiones guardadas") : k), /* @__PURE__ */ React.createElement("span", { className: "mono font-bold" }, M[k])))), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", className: "w-full mt-3", onClick: csv }, "⬇ ", tr("Exportar CSV", "Export CSV", "Exportar CSV")), /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-white/40 mt-2 leading-snug" }, tr("Estatísticas medidas neste dispositivo. A análise de toda a estância requer ligação ao servidor do operador.", "Statistics measured on this device. Resort-wide analytics require a connection to the operator server.", "Estadísticas medidas en este dispositivo. El análisis de toda la estación requiere conexión al servidor del operador."))));
}
function Splash() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    let r;
    const f = (t) => {
      const k = Math.min(1, (t - t0) / 1700);
      setN(Math.round(1993 * (1 - Math.pow(1 - k, 3))));
      if (k < 1) r = requestAnimationFrame(f);
    };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, []);
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-[90] splash flex flex-col justify-between p-8 grain", style: { background: "#0B0E11" } }, /* @__PURE__ */ React.createElement("div", { className: "kick anim-fade" }, "Serra da Estrela · 40°19′N 7°36′W"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "anim-pop mb-7 flex items-center gap-4" }, /* @__PURE__ */ React.createElement(LogoMark, { size: 64, anim: true }), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--fu),Inter,system-ui,sans-serif", fontWeight: 800, letterSpacing: ".04em", fontSize: 34, lineHeight: 0.95 } }, "ESTRELA", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", { style: { color: "#38BDF8" } }, "360"))), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold leading-none", style: { fontSize: 72, letterSpacing: "-.05em" } }, num(n), /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8] text-[34px] ml-2" }, "m")), /* @__PURE__ */ React.createElement("div", { className: "serif text-[34px] leading-[1] mt-4 anim-up" }, "Ponto mais alto de", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("i", null, "Portugal continental."))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "h-[2px] bg-white/10 overflow-hidden rounded-full" }, /* @__PURE__ */ React.createElement("div", { className: "h-full bg-[#38BDF8] splashbar" })), /* @__PURE__ */ React.createElement("div", { className: "mono text-[10px] tracking-[.22em] uppercase text-white/40 mt-3" }, "A carregar o relevo 3D…")));
}
const STORIES = (setTab, go3d) => [
  { id: "s1", short: "Neve", art: "aurora", k: "Época 26/27", t: "A neve está a chegar.", b: "Contagem decrescente para a abertura prevista da estância a 26 de dezembro.", cta: { l: "Ver passes", fn: () => setTab("bilhetes") } },
  { id: "s2", short: "3D", art: "peak", k: "Novo", t: "Sobe em 3D.", b: "Entra na serra inteira, aproxima-te da estância e sobe de telecadeira em primeira pessoa.", cta: { l: "Entrar na serra", fn: () => go3d("serra") } },
  { id: "s3", short: "Early Bird", art: "dawn", k: "Campanha", t: "−20% no passe de época.", b: "Até 15 de dezembro. Aplicado automaticamente no carrinho.", cta: { l: "Aproveitar", fn: () => setTab("bilhetes") } },
  { id: "s4", short: "Estrelas", art: "stars", k: "Experiência", t: "Uma noite sob as estrelas.", b: "Observação do céu na Torre, longe de qualquer luz.", cta: null },
  { id: "s5", short: "Sabores", art: "fire", k: "Sabores da serra", t: "Queijo, cabrito e lareira.", b: "Descobre onde comer à volta da estância.", cta: { l: "Explorar", fn: () => setTab("explorar") } }
];
function App() {
  const [splash, setSplash] = useState(true);
  const [season, setSeason] = useState("inverno");
  const [tab, setTab] = useState("inicio");
  const [tod, setTod] = useState("dia");
  const [scen, setScen] = useState("sol");
  const [jit, setJit] = useState(0);
  const [sel, setSel] = useState(null);
  const [viewState, setViewState] = useState("serra");
  const [fade, setFade] = useState(0);
  const [ride, setRide] = useState(null);
  const [rideEnd, setRideEnd] = useState(null);
  const [routeId, setRouteId] = useState(null);
  const [webglErr, setWebglErr] = useState(null);
  const [layers, setLayers] = useState({ roads: true, towns: true, stays: true, nature: true, clouds: true, pistas: true, lifts: true, pois: true, life: true, names: false, lagoa: true, cascata: true, miradouro: true, geossitio: true, praia: true, natureza: true, aldeia: true, trilho: true, comer: true, dormir: true, cultura: false, produtos: false, parque: false, emergencia: false, meteo: false, cafe: false, contours: false, hypso: false });
  const [cart, setCart] = useState({ ticket: null, qty: 1, date: 0, addons: {}, exps: {} });
  const [code, setCode] = useState("");
  const [passes, setPasses] = useState(() => store.get("passes", []));
  const [gateLog, setGateLog] = useState(() => store.get("gatelog", []));
  const [points, setPoints] = useState(() => store.get("points", 0));
  const [prof, setProfS] = useState(() => store.get("prof", null));
  const setProf = (p) => {
    setProfS(p);
    store.set("prof", p);
  };
  const [stats, setStats] = useState({ inverno: { km: 0, altMax: 0, desc: 0, dias: 0, runs: 0 }, verao: { km: 0, altMax: 0, desc: 0, dias: 0, runs: 0 } });
  const [vouchers, setVouchers] = useState(() => store.get("vouchers", []));
  const [tried, setTried] = useState({});
  const [done, setDone] = useState({});
  const [toast, setToast] = useState(null);
  const [checkout, setCheckout] = useState(false);
  const [expSheet, setExpSheet] = useState(null);
  const [story, setStory] = useState(null);
  const [walletJump, setWalletJump] = useState(false);
  const [bookSeg, setBookSeg] = useState(null);
  const [official, setOfficial] = useState(false);
  const [feed, setFeed] = useState([]);
  const [demo, setDemo] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("se_theme") || "desporto";
    } catch (e) {
      return "desporto";
    }
  });
  const [fontTick, setFontTick] = useState(0);
  const [consent, setConsent] = useState(false);
  const [favs, setFavs] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem("se_favs") || "[]"));
    } catch (e) {
      return /* @__PURE__ */ new Set();
    }
  });
  const [panel, setPanel] = useState(null);
  const [panelArg, setPanelArg] = useState(null);
  const [detail, setDetail] = useState(null);
  const [ov, setOv] = useState({});
  const [opAlerts, setOpAlerts] = useState([]);
  const [immersive, setImmersive] = useState(false);
  const [guideChip, setGuideChip] = useState("tudo");
  const onCamRef = useRef(null);
  const [lang, setLangS] = useState(window.__lang);
  const setLang = (k) => {
    window.__lang = k;
    store.set("lang", k);
    setLangS(k);
    try {
      document.documentElement.lang = k === "pt" ? "pt-PT" : k;
    } catch (e) {
    }
  };
  const [inbox, setInbox] = useState(() => store.get("inbox", []));
  const [nprefs, setNprefs] = useState(() => store.get("nprefs", { estradas: true, meios: true, tempo: true, comunicados: true, system: false }));
  const [fakeOff, setFakeOff] = useState(false);
  const [netOn, setNetOn] = useState(typeof navigator === "undefined" || navigator.onLine !== false);
  const online = netOn && !fakeOff;
  const [rm, setRm] = useState(() => store.get("rm", false));
  const [haptics, setHaptics] = useState(() => store.get("haptics", true));
  window.__haptics = haptics;
  const [confirmWipe, setConfirmWipe] = useState(false);
  const [bookings, setBookings] = useState(() => store.get("bookings", []));
  const [metrics, setMetrics] = useState(() => store.get("metrics", {}));
  const track = (k) => setMetrics((m) => ({ ...m, [k]: (m[k] || 0) + 1 }));
  const [wxs, retryWx] = useWeather();
  const F = useForecast(), net = useNet();
  const resort = useMemo(() => ({ open: (net.dy._estado || {}).open === true ? true : void 0 }), [(net.dy._estado || {}).open]);
  const [wReady, setWReady] = useState(false);
  const [tms, setTms] = useState(null);
  const [draft, setDraft] = useState(null);
  const [askText, setAskText] = useState("");
  const [tix, setTixS] = useState(() => B.LS.g("tix", []));
  const setTix = (f) => setTixS((t) => {
    const n = f(t);
    B.LS.s("tix", n);
    return n;
  });
  const [rules, setRules] = useState(() => B.LS.g("rules", []));
  const worldRef = useRef(null);
  const W = season === "inverno";
  window.__season = season;
  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 2300);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const id = setInterval(() => setJit((j) => j + 1), 6e3);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 3400);
      return () => clearTimeout(t);
    }
  }, [toast]);
  const S = useMemo(() => computeStatus(scen, demo, ov), [scen, demo, ov]);
  const sc = SC[scen];
  const wxBase = useMemo(() => {
    const r = (n) => Math.round(Math.sin(jit * 1.7 + n) * 2);
    return { temp: sc.temp + (r(1) >> 1), tempS: sc.tempS + (r(2) >> 1), wind: Math.max(0, (W ? sc.wind : sc.windS) + r(3) * 2), snow: sc.snow + (jit % 3 === 0 ? 1 : 0), uv: sc.uv, vis: sc.vis, flake: W ? sc.flake : 0 };
  }, [scen, jit, W]);
  const simW = useMemo(() => simWeather(scen, season, jit), [scen, season, jit]);
  const wxCache = useMemo(() => {
    const c = store.get("wxcache", null);
    return c && Date.now() - c.at < 48 * 36e5 ? c : null;
  }, [wxs.status, wxs.fetchedAt]);
  useEffect(() => {
    if (wxs.status === "live" && wxs.data) store.set("wxcache", { at: Date.now(), data: wxs.data, daily: wxs.daily, hourly: wxs.hourly });
  }, [wxs]);
  const wxF = useMemo(() => {
    const o = B.at(F, Date.now()), code2 = (q) => q.sn > 0.05 ? 73 : q.P > 0.15 ? 61 : q.vis < 1 ? 45 : q.cc < 20 ? 0 : q.cc < 70 ? 2 : 3, mk = (q, dt) => ({ t: q.T + dt, feel: q.feel + dt, hum: q.RH, precip: q.P, snowf: q.sn, code: code2(q), wind: q.w, gust: q.g, vis: q.vis, sd: q.base / 100 });
    const daily = B.days(F).slice(0, 7).map((d) => {
      const h = F.h.filter((q) => q.ms >= d && q.ms < B.addDays(d, 1));
      const mx = (k, f) => f(...h.map((q) => q[k]));
      const noon = B.at(F, d + 13 * 36e5);
      return { t: B.iso(d), max: mx("T", Math.max), min: mx("T", Math.min), snow: h.reduce((a, q) => a + q.sn, 0), rain: h.reduce((a, q) => a + q.P, 0), gust: mx("g", Math.max), code: code2(noon) };
    });
    const i = Math.max(0, F.h.indexOf(o));
    return { kind: "cache", data: { torre: mk(o, 0), estancia: mk(o, 0.9) }, daily, hourly: F.h.slice(i, i + 24).map((q) => ({ t: new Date(q.ms).toISOString(), temp: q.T, snow: q.sn, pp: q.P > 0.15 ? 80 : q.P > 0 ? 40 : 5, wind: q.w })), at: new Date(F.at) };
  }, [F]);
  const wxv = useMemo(() => wxs.status === "live" && !fakeOff ? { kind: "model", data: wxs.data, daily: wxs.daily, hourly: wxs.hourly, at: wxs.fetchedAt } : wxCache ? { kind: "cache", data: wxCache.data, daily: wxCache.daily, hourly: wxCache.hourly, at: new Date(wxCache.at) } : demo ? { kind: "sim", ...simW, at: /* @__PURE__ */ new Date() } : wxF, [wxs, demo, simW, fakeOff, wxCache, wxF]);
  const wx = useMemo(() => {
    if (wxv.kind === "model" || wxv.kind === "cache") {
      const d = wxv.data.torre;
      const vis = d.vis == null ? "—" : d.vis > 10 ? "Excelente" : d.vis > 4 ? "Boa" : d.vis > 1 ? "Reduzida" : "Muito baixa";
      return { ...wxBase, temp: Math.round(d.t), tempS: Math.round(d.t), wind: Math.round(d.wind), vis, flake: W && d.snowf > 0 ? Math.min(1, 0.3 + d.snowf) : 0, snow: d.sd != null ? Math.round(d.sd * 100) : demo ? wxBase.snow : null, uv: demo ? wxBase.uv : null };
    }
    if (!demo) return { temp: null, tempS: null, wind: null, snow: null, uv: null, vis: "—", flake: 0 };
    return wxBase;
  }, [wxv, wxBase, demo, W]);
  const occ = useMemo(() => !demo ? { p1: null, p2: null } : { p1: Math.min(99, Math.max(5, sc.occ.p1 + Math.round(Math.sin(jit) * 3))), p2: Math.min(99, Math.max(5, sc.occ.p2 + Math.round(Math.cos(jit) * 3))) }, [scen, jit, demo]);
  const queues = useMemo(() => {
    const o = {};
    Object.keys(sc.q).forEach((k) => o[k] = demo ? Math.max(0, sc.q[k] + (jit % 2 ? 1 : 0)) : null);
    return o;
  }, [scen, jit, demo]);
  const calc = useMemo(() => calcCart(season, cart, passes, code), [season, cart, passes, code]);
  const cartCount = calc.count;
  const labels = useMemo(() => {
    const m = {};
    Object.keys(PL).forEach((id) => {
      const p = PL[id];
      if (id === "estancia") {
        m["g:estancia"] = { text: "Estância de Ski", sub: "1.851–1.988 m", emoji: "⛷", border: "#38BDF8" };
        return;
      }
      const em = { pico: "🏔", lagoa: "💧", cidade: "", vila: "", aldeia: "" }[p.tipo];
      m["g:" + id] = { text: p.name, sub: p.tipo === "pico" ? num(p.alt) + " m" : null, emoji: em || null };
    });
    ROADS.forEach((r) => {
      m["r:" + r.id] = { text: r.n, emoji: "🛣", fill: "rgba(20,30,52,.92)" };
    });
    Object.keys(STAYS).forEach((k) => {
      m["s:" + k] = { text: STAYS[k].short || STAYS[k].w, emoji: STAYS[k].emoji, border: "#F59E0B" };
    });
    Object.keys(PISTAS).forEach((k) => {
      const P = PISTAS[k];
      m["p:" + k] = { text: W ? P.w.replace(/^Pista (d[aoe]s? )?/, "") : P.s.split(" ")[0], dot: DC[P.diff] };
    });
    Object.keys(LIFTS).forEach((k) => {
      const L = LIFTS[k];
      m["l:" + k] = { text: (W ? L.w : L.s).split(" · ")[0] + " " + (W ? L.w : L.s).split(" · ")[1].replace(/^(Telecadeira da |Telesqui da |Telesqui do |Teleférico |Shuttle Bike |Tapete Rolante)/, ""), emoji: L.emoji };
    });
    Object.keys(POIS).forEach((k) => {
      const P = POIS[k];
      m["o:" + k] = { text: (k === "park" && !W ? P.w2 : P.w).replace("Estacionamento ", "").replace(" · acesso à estância", ""), emoji: P.emoji };
    });
    SE.POIS.forEach((p) => {
      m["x:" + p.id] = { text: p.n.split(" (")[0].split(" —")[0], emoji: SE.CATS[p.cat].e };
    });
    SE.TRAILS.forEach((t) => {
      m["x:tr_" + t.id] = { text: t.n.replace(/ \(.*\)/, ""), sub: f1(t.km) + " km", emoji: "🥾" };
    });
    SE.WX_LOC.forEach((l) => {
      if (l[0] === "estancia") return;
      const d = wxv.data && wxv.data[l[0]];
      m["x:wx_" + l[0]] = { text: l[1] + " " + (d ? fi(d.t) + "°" : "—"), sub: d ? fi(d.wind) + "km/h" : null, emoji: "🌡", border: "#38BDF8" };
    });
    return m;
  }, [season, wxv, theme, fontTick]);
  const enginePois = useMemo(() => [
    ...SE.POIS.map((p) => ({ id: p.id, n: p.n, cat: p.cat, lon: p.lon, lat: p.lat, emoji: SE.CATS[p.cat].e, color: SE.CATS[p.cat].c, rv: p.cat === "aldeia" ? 150 : 95 })),
    ...SE.TRAILS.map((t) => ({ id: "tr_" + t.id, n: t.n, cat: "trilho", lon: t.lon + 12e-4, lat: t.lat - 9e-4, emoji: "🥾", color: SE.CATS.trilho.c, rv: 80 })),
    ...SE.WX_LOC.filter((l) => l[0] !== "estancia").map((l) => ({ id: "wx_" + l[0], n: l[1], cat: "meteo", lon: l[3], lat: l[2], emoji: "🌡", color: SE.CATS.meteo.c, rv: 9999 }))
  ], []);
  const roads = useMemo(() => roadStates(scen, season, demo), [scen, season, demo]);
  const alerts = useMemo(() => {
    const a = [];
    opAlerts.forEach((o) => a.push({ id: o.id, i: o.lvl === "perigo" ? "⛔" : o.lvl === "aviso" ? "⚠️" : "ℹ️", t: o.t, d: "Publicado pela equipa da estância às " + hhmm(o.at) + ".", k: "ref", c: o.lvl === "perigo" ? "#f87171" : o.lvl === "aviso" ? "#F59E0B" : "#38BDF8" }));
    if (wxv.data) {
      const d = wxv.data.torre, k = wxv.kind;
      if (d.gust > 60 || d.wind > 45) a.push({ id: "w1", i: "💨", t: "Vento forte no cume", d: "Rajadas até " + fi(d.gust) + " km/h na Torre. Os meios mecânicos podem ser condicionados.", k, c: "#F59E0B" });
      if (d.snowf > 0) a.push({ id: "w2", i: "🌨", t: "Queda de neve", d: "Neve acima dos 1.100 m. Correntes aconselháveis.", k, c: "#38BDF8" });
      if (W && d.t < -4) a.push({ id: "w3", i: "🧊", t: "Risco de gelo", d: "Temperaturas negativas: gelo provável nas estradas de montanha.", k, c: "#38BDF8" });
      if (d.vis != null && d.vis < 1) a.push({ id: "w4", i: "🌫", t: "Visibilidade reduzida", d: "Visibilidade estimada de " + f1(d.vis) + " km na Torre.", k, c: "#F59E0B" });
    }
    SE.ROAD_SEGS.forEach((r) => {
      const st2 = roads[r.id];
      if (st2 === "closed" || st2 === "cond") a.push({ id: "r" + r.id, i: st2 === "closed" ? "⛔" : "⚠️", t: r.n + ": " + RS[st2][0].toLowerCase(), d: r.via + " · confirma em Neve na Estrada antes de sair.", k: "sim", c: RS[st2][1] });
    });
    Object.keys(S.pistas).forEach((k) => {
      if (S.pistas[k] === "closed") a.push({ id: "p" + k, i: "⛷", t: PISTAS[k].w + " fechada", d: "Estado da pista.", k: "ref", c: "#f87171" });
    });
    Object.keys(S.lifts).forEach((k) => {
      if (S.lifts[k] === "closed") a.push({ id: "l" + k, i: "🚡", t: LIFTS[k].w + " " + tr("parado", "stopped", "parado"), d: tr("Estado do meio mecânico.", "Lift status.", "Estado del remonte."), k: "ref", c: "#f87171" });
    });
    if (!W) a.push({ id: "fire", i: "🔥", t: "Época de incêndios", d: "Consulta o risco de incêndio do IPMA e as restrições em vigor antes de caminhar.", k: "edit", c: "#fb923c" });
    return a;
  }, [opAlerts, wxv, roads, S, W, ov]);
  const pushNotif = (a, extra, silent) => {
    const c = catOf(a.id);
    if (!nprefs[c]) return false;
    const n = { id: a.id + "_" + Date.now() + Math.random().toString(36).slice(2, 5), t: a.t, d: a.d, i: a.i, c, at: Date.now(), read: false, k: a.k };
    setInbox((x) => [n, ...x].slice(0, 40));
    if (silent) return true;
    setToast({ m: a.i + " " + a.t + (extra ? " · +" + extra : ""), a: { l: tr("Ver", "View", "Ver"), fn: () => openPanel("inbox") } });
    buzz([20, 40, 20]);
    if (nprefs.system && typeof Notification !== "undefined" && Notification.permission === "granted") {
      try {
        new Notification(a.t, { body: a.d, tag: a.id });
      } catch (e) {
      }
    }
    return true;
  };
  const seenA = useRef(null);
  useEffect(() => {
    const ids = new Set(alerts.map((a) => a.id));
    if (seenA.current === null) {
      seenA.current = ids;
      return;
    }
    const fresh = alerts.filter((a) => !seenA.current.has(a.id)).sort((x, y) => (/^(op|l|r)/.test(y.id) ? 1 : 0) - (/^(op|l|r)/.test(x.id) ? 1 : 0));
    fresh.forEach((a, i) => pushNotif(a, i === 0 ? fresh.length - 1 : 0, i > 0));
    seenA.current = ids;
  }, [alerts]);
  const snapshot = () => store.set("offline", { at: Date.now(), alerts: alerts.map((a) => ({ t: a.t, i: a.i })) });
  useEffect(() => {
    if (!online) return;
    const t = setTimeout(snapshot, 2500);
    return () => clearTimeout(t);
  }, [alerts, online]);
  useEffect(() => {
    const a = () => setNetOn(true), b = () => setNetOn(false);
    window.addEventListener("online", a);
    window.addEventListener("offline", b);
    return () => {
      window.removeEventListener("online", a);
      window.removeEventListener("offline", b);
    };
  }, []);
  useEffect(() => {
    store.set("inbox", inbox);
  }, [inbox]);
  useEffect(() => {
    store.set("nprefs", nprefs);
  }, [nprefs]);
  useEffect(() => {
    store.set("passes", passes);
  }, [passes]);
  useEffect(() => {
    store.set("points", points);
  }, [points]);
  useEffect(() => {
    store.set("vouchers", vouchers);
  }, [vouchers]);
  useEffect(() => {
    store.set("gatelog", gateLog);
  }, [gateLog]);
  useEffect(() => {
    store.set("bookings", bookings);
  }, [bookings]);
  useEffect(() => {
    store.set("metrics", metrics);
  }, [metrics]);
  useEffect(() => {
    store.set("haptics", haptics);
  }, [haptics]);
  useEffect(() => {
    document.documentElement.dataset.rm = rm ? "on" : "off";
    store.set("rm", rm);
  }, [rm]);
  useEffect(() => {
    try {
      document.documentElement.lang = window.__lang === "pt" ? "pt-PT" : window.__lang;
    } catch (e) {
    }
  }, []);
  const trk = useTracker({ consent, toast: (m, a) => setToast({ m, a }), openSettings: () => openPanel("settings"), onSaved: (rec) => {
    if (!rec.sim) setPoints((p) => p + Math.min(100, rec.runs * 10));
    track("tracker");
  } });
  const agg = useMemo(() => aggSessions(trk.hist, demo), [trk.hist, demo]);
  useEffect(() => {
    const FT = { desporto: ["Inter Tight", "JetBrains Mono"], editorial: ["Inter Tight", "JetBrains Mono"], moderno: ["Geist", "Geist Mono"] }[theme] || ["Inter Tight", "JetBrains Mono"];
    document.documentElement.dataset.ft = theme;
    window.__fontUI = FT[0];
    window.__fontMono = FT[1];
    try {
      localStorage.setItem("se_theme", theme);
    } catch (e) {
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setFontTick((x) => x + 1));
    setFontTick((x) => x + 1);
  }, [theme]);
  useEffect(() => {
    try {
      localStorage.setItem("se_favs", JSON.stringify([...favs]));
    } catch (e) {
    }
  }, [favs]);
  const statusMap = useMemo(() => {
    const m = {};
    Object.keys(S.pistas).forEach((k) => m["p:" + k] = S.pistas[k]);
    Object.keys(S.lifts).forEach((k) => m["l:" + k] = S.lifts[k]);
    return m;
  }, [S]);
  useEffect(() => {
    const pool = [["🚡", "L1 sem espera — 2 min de fila."], ["❄️", "Neve fresca no Muro: 3 cm esta manhã."], ["🅿️", "P2 com lugares livres."], ["☕", "Chocolate quente a 2 € no Chalé até às 11h."], ["🌬", "Vento a subir no cume."], ["🎿", "Pista da Torre preparada."], ["📸", "Fotógrafo da serra no cume até às 15h."], ["🧊", "Gelo em curvas da EN339 junto ao Sabugueiro."]];
    const mk = (i) => ({ id: "f" + i + Date.now(), i: pool[i % pool.length][0], m: pool[i % pool.length][1], t: i === 0 ? "agora" : "há " + i * 3 + " min" });
    setFeed([0, 1, 2, 3].map(mk));
    let n = 4;
    const id = setInterval(() => {
      setFeed((f) => [{ ...mk(n++ % pool.length), t: "agora" }, ...f.slice(0, 3).map((x) => ({ ...x, t: x.t === "agora" ? "há 1 min" : x.t }))]);
    }, 9e3);
    return () => clearInterval(id);
  }, [season]);
  const st = stats[season];
  const challenges = useMemo(() => [
    { id: "cume", i: "🏔", n: W ? "Chega ao cume" : "Sobe à Torre", d: "Faz uma subida 3D até ao topo", p: tried.lift ? 1 : 0, r: 50, done: done.cume },
    { id: "des", i: "📉", n: "1.000 m de desnível", d: "Acumula desnível", p: Math.min(1, st.desc / 1e3), r: 80, done: done.des },
    { id: "verm", i: "🔴", n: "3 pistas vermelhas", d: "Desce 3 pistas diferentes em 3D", p: Math.min(1, Object.keys(tried.runs || {}).length / 3), r: 120, done: done.verm },
    { id: "first", i: "🎥", n: "Primeira descida 3D", d: "Experimenta uma descida virtual", p: Object.keys(tried.runs || {}).length > 0 ? 1 : 0, r: 30, done: done.first }
  ], [tried, done, st, W]);
  const claim = (id) => {
    const c = challenges.find((x) => x.id === id);
    if (!c || c.done || c.p < 1) return;
    setDone((d) => ({ ...d, [id]: 1 }));
    setPoints((p) => p + c.r);
    setToast({ m: `+${c.r} pontos · ${c.n}` });
  };
  const actions = {
    toast: (m) => setToast({ m }),
    toast2: (m, a) => setToast({ m, a }),
    maps: (q) => openUrl("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q)),
    search: (q) => openUrl("https://www.google.com/search?q=" + encodeURIComponent(q)),
    add: (id) => {
      if (season === "inverno" && (id === "aula" || id === "aluguer")) {
        startBook({});
        return;
      }
      setBookSeg("extras");
      setCart((c) => ({ ...c, addons: { ...c.addons, [id]: true } }));
      setToast({ m: "Adicionado ao carrinho", a: { l: "Ver", fn: () => setTab("bilhetes") } });
    },
    route: (id, keep) => {
      const w = worldRef.current;
      if (!w) return;
      if (routeId === id && !keep) {
        w.showRoute(null);
        setRouteId(null);
      } else {
        w.showRoute(id);
        setRouteId(id);
      }
    },
    openOnMap: (id) => {
      setPanel(null);
      setDetail(null);
      setTab("mapa");
      if (id.startsWith("x:")) {
        const r = id.slice(2);
        const cat = r.startsWith("tr_") ? "trilho" : r.startsWith("wx_") ? "meteo" : (SE.byId[id] || {}).cat;
        if (cat) setLayers((l) => l[cat] ? l : { ...l, [cat]: true, stays: cat === "dormir" || cat === "comer" ? true : l.stays });
      }
      setTimeout(async () => {
        const k = id.split(":")[0];
        const w = await world();
        if (k === "o" || k === "p" || k === "l") await go3dA("resort");
        else if (w && w.view !== "serra") await go3dA("serra");
        setSel(id);
      }, 160);
    },
    openStay: (k) => {
      setTab("mapa");
      setTimeout(() => {
        if (viewState !== "serra") go3d("serra");
        setSel("s:" + k);
      }, 120);
    }
  };
  const world = async () => {
    for (let i = 0; i < 130 && !worldRef.current; i++) await new Promise((r) => setTimeout(r, 100));
    return worldRef.current;
  };
  const go3dA = async (mode) => {
    const w = await world();
    if (!w) return;
    if (mode === "resort" && w.view !== "resort") await w.enterResort();
    if (mode === "serra" && w.view !== "serra") await w.leaveResort();
  };
  const openPanel = (k, arg) => {
    if (k === "school" && season === "inverno") {
      startBook({});
      return;
    }
    setPanelArg(arg || null);
    setPanel(k);
    track("panel:" + k);
  };
  const openDetail = (id) => setDetail(id);
  const toggleFav = (id) => setFavs((f) => {
    const n = new Set(f);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });
  const addFav = (id) => setFavs((f) => {
    const n = new Set(f);
    n.add(id);
    return n;
  });
  const goGuide = (chip) => {
    setGuideChip(chip);
    setTab("explorar");
  };
  const locate = () => {
    if (!consent) {
      setToast({ m: "Autoriza a localização nas Definições", a: { l: "Abrir", fn: () => openPanel("settings") } });
      return;
    }
    if (!navigator.geolocation) {
      setToast({ m: "Localização indisponível neste dispositivo" });
      return;
    }
    navigator.geolocation.getCurrentPosition((p) => {
      const w = worldRef.current;
      const ok = w && w.setUser(p.coords.longitude, p.coords.latitude);
      setToast({ m: ok ? "Estás aqui (±" + Math.round(p.coords.accuracy) + " m)" : "Estás fora da área do mapa da serra" });
    }, (e) => setToast({ m: "Sem acesso à localização (" + (e.message || "negado") + ")" }), { timeout: 1e4 });
  };
  const showPlan = (res) => {
    setTab("mapa");
    setTimeout(async () => {
      await go3dA("serra");
      const w = worldRef.current;
      if (!w) return;
      w.showPlan([{ lon: res.start.lon, lat: res.start.lat, name: res.start.name }, ...res.stops.map((x) => ({ lon: x.lon, lat: x.lat, name: x.n.split(" (")[0] }))]);
      setRouteId("plan");
    }, 350);
  };
  const rideFromHome = (id) => {
    setTab("mapa");
    setTimeout(async () => {
      await go3dA("resort");
      startRide("lift", id);
    }, 350);
  };
  const go3d = async (mode) => {
    if (mode === "ride") {
      setTab("mapa");
      setTimeout(async () => {
        const w = await world();
        if (!w) return;
        if (w.view !== "resort") await w.enterResort();
        startRide("lift", "L1");
      }, 350);
      return;
    }
    setTab("mapa");
    setSel(null);
    setTimeout(async () => {
      const w = await world();
      if (!w) return;
      if (mode === "resort" && w.view !== "resort") await w.enterResort();
      if (mode === "serra" && w.view !== "serra") await w.leaveResort();
    }, 300);
  };
  const startRide = (kind, id) => {
    const w = worldRef.current;
    if (!w) return;
    track("ride");
    setSel(null);
    setRideEnd(null);
    setTried((t) => kind === "lift" ? { ...t, lift: 1 } : { ...t, runs: { ...t.runs || {}, [id]: 1 } });
    const go = () => w.startRide(kind, id);
    if (w.riding) w.stopRide();
    if (w.view !== "resort") {
      w.enterResort().then(go);
    } else go();
  };
  const stopRide = () => {
    const w = worldRef.current;
    w && w.stopRide();
    setRide(null);
    setRideEnd(null);
  };
  useEffect(() => {
    if (rideEnd) {
      const r = rideEnd;
      if (r.kind === "run") {
        setPoints((p) => p + 10);
        setStats((s) => ({ ...s, [season]: { ...s[season], runs: s[season].runs + 1, km: s[season].km + 1.1 } }));
      }
    }
  }, [rideEnd]);
  useEffect(() => {
    if (tab !== "mapa" && worldRef.current && worldRef.current.riding) {
      worldRef.current.stopRide();
      setRide(null);
      setRideEnd(null);
    }
  }, [tab]);
  const startBook = (dr) => {
    setPanel(null);
    setDetail(null);
    if (season !== "inverno") setSeason("inverno");
    setDraft(dr || {});
    setBookSeg("reservar");
    setTab("bilhetes");
  };
  const openTwin = (ms) => {
    setPanel(null);
    setSel(null);
    const n = Date.now(), lo = Math.max(F.t0, n), dl = B.events(F).find((e) => e.k === "sunrise");
    setTms(Math.max(lo, Math.min(F.t1 - 36e5, ms && ms > n ? ms : dl ? dl.ms : n)));
    setTab("mapa");
    setTimeout(async () => {
      await go3dA("serra");
    }, 200);
    track("twin");
  };
  const closeTwin = () => {
    setTms(null);
    const w = worldRef.current;
    if (w) {
      w.setTwin(null);
      w.resetView && w.resetView();
    }
  };
  const openAsk = (t) => {
    setAskText(t || "");
    openPanel("ask");
  };
  const openAskAct = (alt2, p, setQ) => setQ({ ski: "Esquiar", vista: "Ver a vista da Torre", nuvens: "Ver o mar de nuvens", estrelas: "Ver as estrelas", trilho: "Caminhar" }[alt2.a] + " dia " + new Date(p.d).getDate() + " " + MS[new Date(p.d).getMonth()] + ", " + p.ad + (p.ad === 1 ? " adulto" : " adultos") + (p.kids.length ? " e " + p.kids.length + (p.kids.length === 1 ? " criança" : " crianças") + " de " + p.kids.join(" e ") + " anos" : "") + (p.city ? ", de " + p.city[1] : ""));
  const toggleRule = (a) => {
    const on = rules.some((r) => r.a === a);
    const n = on ? rules.filter((r) => r.a !== a) : [...rules, { a, min: 50, seen: [] }];
    setRules(n);
    B.LS.s("rules", n);
    setToast({ m: on ? "Aviso desligado" : "Avisamos quando " + B.ACT[a].n.toLowerCase() + " passar de 50, sempre que abrires a app" });
  };
  useEffect(() => {
    if (!rules.length) return;
    let ch = false;
    const n = rules.map((r) => {
      const d = B.days(F).map((x) => B.day(F, r.a, x, resort)).find((q) => q && q.s >= r.min && q.d0 > B.day0(Date.now()));
      if (d && !r.seen.includes(B.iso(d.d0))) {
        ch = true;
        setInbox((x) => [{ id: "rule" + Date.now() + r.a, t: B.ACT[r.a].n + ": bom dia a " + dFull(d.d0), d: "Índice " + d.s + ", melhor entre as " + hh(d.from) + " e as " + hh(d.to) + ".", i: "🔔", c: "tempo", at: Date.now(), read: false, k: "cache" }, ...x].slice(0, 40));
        return { ...r, seen: [...r.seen, B.iso(d.d0)] };
      }
      return r;
    });
    if (ch) {
      setRules(n);
      B.LS.s("rules", n);
    }
  }, [rules.length, F]);
  useEffect(() => {
    const f = () => {
      const h = (window.location.hash || "").slice(1);
      if (h.toLowerCase() === "operador") openPanel("op");
      else if (/^ligar-/i.test(h)) {
        B.net.link(h.slice(6));
        setToast({ m: "Telemóvel ligado à estância" });
      }
    };
    const t = setTimeout(f, 2300);
    window.addEventListener("hashchange", f);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", f);
    };
  }, []);
  const isOp = panel === "op";
  useEffect(() => {
    if (isOp) return;
    const sn = B.LS.g("seen", {});
    let ch = false;
    const say = (id, i, t, d, go) => {
      ch = true;
      sn[id] = 1;
      setInbox((x) => [{ id, t, d, i, c: "comunicados", at: Date.now(), read: false, k: "live" }, ...x].slice(0, 40));
      setToast({ m: i + " " + t, a: { l: "Ver", fn: go } });
      buzz([40, 60, 40]);
    };
    const ids = new Set(tix.map((t) => t.bid));
    ids.forEach((b) => {
      const q = net.bk[b], dy = q && net.dy[q.d];
      if (q && dy && dy.closed && !sn["f" + b + dy._t]) say("f" + b + dy._t, "⚠️", "Estância fechada " + dFull(B.fromIso(q.d)), "O teu passe voltou à carteira. Escolhe outro dia.", () => {
        setPanel(null);
        setTab("bilhetes");
        setWalletJump(true);
      });
    });
    const m = net.dy._msg;
    if (m && m.t && Date.now() - m.at < 36e5 && !sn["m" + m.at]) say("m" + m.at, m.lvl === "perigo" ? "⛔" : m.lvl === "aviso" ? "⚠️" : "ℹ️", m.t, "Aviso da equipa da estância às " + hhmm(m.at) + ".", () => openPanel("inbox"));
    if (ch) B.LS.s("seen", sn);
  }, [net.v, tix.length, isOp]);
  const gen = useRef(net.gen);
  useEffect(() => {
    if (gen.current !== net.gen) {
      gen.current = net.gen;
      setTix(() => []);
    }
  }, [net.v]);
  window.E360 = { ask: openAsk, book: startBook, tab: (k) => {
    setPanel(null);
    setTab(k);
  }, passes: () => {
    setPanel(null);
    setTab("bilhetes");
    setWalletJump(true);
  }, twin: (ms) => openTwin(ms), panel: openPanel, home: () => {
    setPanel(null);
    if (tms != null) closeTwin();
    setTab("inicio");
  } };
  const setExp = (id, on) => setCart((c) => ({ ...c, exps: { ...c.exps, [id]: on ? 1 : 0 } }));
  const cartApply = (id) => {
    if (id === "early") {
      setCart((c) => ({ ...c, ticket: "season" }));
    } else if (id === "familia") {
      setCart((c) => ({ ...c, ticket: "day", qty: Math.max(4, c.qty) }));
    } else if (id === "quinta") {
      const k = nextThursday();
      setCart((c) => ({ ...c, ticket: "day", date: Math.min(6, k) }));
    } else if (id === "pack") {
      setCart((c) => ({ ...c, addons: { ...c.addons, aluguer: true, aula: true } }));
    }
    setTab("bilhetes");
    setToast({ m: "Campanha aplicada ao carrinho" });
  };
  const openExp = (x) => setExpSheet(x);
  const changeSeason = (k) => {
    setSeason(k);
    setCart({ ticket: null, qty: 1, date: 0, addons: {}, exps: {} });
  };
  const finalize = (pay) => {
    track("purchase");
    const t = TICKETS[season].find((x) => x.id === cart.ticket);
    const pts = Math.round(calc.total * 2 * (t && t.id === "season" ? 2 : 1));
    const dd = /* @__PURE__ */ new Date();
    dd.setDate(dd.getDate() + cart.date);
    const id = String(Math.floor(1e5 + Math.random() * 9e5));
    if (t) {
      const ad = ADDONS[season].filter((a) => cart.addons[a.id]).map((a) => a.n);
      const ex = EXPERIENCES[season].filter((x) => cart.exps[x.id]).map((x) => x.n);
      setPasses((p) => [{ id, name: t.n, when: t.id === "season" ? W ? "Época 26/27" : "Verão 2027" : dd.toLocaleDateString("pt-PT", { day: "2-digit", month: "short" }), qty: t.id === "season" ? 1 : cart.qty, holder: prof && prof.name || "Titular", total: calc.total, addons: [...ad, ...ex] }, ...p]);
    }
    setPoints((p) => p + pts);
    setCart({ ticket: null, qty: 1, date: 0, addons: {}, exps: {} });
    setCode("");
    return { points: pts };
  };
  const onGate = (pid) => {
    setPoints((p) => p + 5);
    setGateLog((g) => [{ pass: pid, t: (/* @__PURE__ */ new Date()).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" }), where: "Torniquete T2" }, ...g]);
    setStats((s) => ({ ...s, [season]: { ...s[season], dias: s[season].dias + 1 } }));
  };
  const redeem = (r) => {
    if (points < r.c) return;
    setPoints((p) => p - r.c);
    setVouchers((v) => [{ code: "SE-" + Math.random().toString(36).slice(2, 8).toUpperCase(), n: W ? r.n : r.nS }, ...v]);
    setToast({ m: "Voucher criado" });
  };
  const simulate = () => {
    const k = +(Math.random() * 3 + 1).toFixed(1), d = Math.round(k * 140);
    setStats((s) => ({ ...s, [season]: { ...s[season], km: s[season].km + k, desc: s[season].desc + d, runs: s[season].runs + 1 } }));
    setPoints((p) => p + 10);
    setToast({ m: `Descida registada · +${k} km · +10 pts` });
  };
  const suggestions = useMemo(() => {
    const a = [];
    if (!passes.length) a.push({ id: "a", i: "🎟", t: W ? "Garante o teu passe" : "Compra o teu passe", d: "Campanhas aplicadas automaticamente no carrinho.", cta: "Ver passes", fn: () => setTab("bilhetes") });
    if (occ.p1 > 70) a.push({ id: "b", i: "🅿️", t: "P1 quase cheio", d: "Reserva já lugar ou usa o P2.", cta: "Ver parques", fn: () => actions.openOnMap("o:p1") });
    if (sc.wind > 50) a.push({ id: "c", i: "💨", t: "Vento forte no cume", d: "Alguns meios podem estar condicionados.", cta: "Ver estado", fn: () => actions.openOnMap("l:L1") });
    a.push({ id: "d", i: "🧭", t: "Planeia a viagem", d: "Rota 3D desde a Covilhã até à estância.", cta: "Ver rota", fn: () => {
      setTab("mapa");
      setTimeout(() => {
        go3d("serra");
        setTimeout(() => {
          worldRef.current && worldRef.current.showRoute("covilha");
          setRouteId("covilha");
        }, 900);
      }, 0);
    } });
    a.push({ id: "e", i: "🏨", t: "Onde dormir", d: "Pousada, hotéis e hostel junto à estância.", cta: "Explorar", fn: () => setTab("explorar") });
    return a;
  }, [passes, occ, sc, season]);
  const openRoute = (k) => {
    setTab("mapa");
    setTimeout(async () => {
      const w = await world();
      if (!w) return;
      if (w.view !== "serra") await w.leaveResort();
      w.showRoute(k);
      setRouteId(k);
      setSel("g:" + k);
    }, 400);
  };
  const anyOverlay = !!(panel || detail || story !== null || checkout || expSheet || official);
  const closeTop = () => {
    if (story !== null) {
      setStory(null);
      return true;
    }
    if (expSheet) {
      setExpSheet(null);
      return true;
    }
    if (checkout) {
      setCheckout(false);
      return true;
    }
    if (detail) {
      setDetail(null);
      return true;
    }
    if (panel) {
      setPanel(null);
      return true;
    }
    if (official) {
      setOfficial(false);
      return true;
    }
    if (tab === "mapa" && worldRef.current && worldRef.current.riding) {
      stopRide();
      return true;
    }
    if (tab === "mapa" && sel) {
      setSel(null);
      return true;
    }
    if (tab === "mapa" && tms != null) {
      closeTwin();
      return true;
    }
    if (immersive) {
      setImmersive(false);
      return true;
    }
    return false;
  };
  const closeRef = useRef(closeTop);
  closeRef.current = closeTop;
  const depth = (panel ? 1 : 0) + (detail ? 1 : 0) + (story !== null ? 1 : 0) + (checkout ? 1 : 0) + (expSheet ? 1 : 0) + (official ? 1 : 0) + (tab === "mapa" && (ride || sel) ? 1 : 0) + (tab === "mapa" && immersive ? 1 : 0) + (tab === "mapa" && tms != null ? 1 : 0);
  const hist = useRef({ n: 0, skip: 0 });
  useEffect(() => {
    const h = hist.current;
    try {
      if (depth > h.n) {
        for (let i = h.n; i < depth; i++) window.history.pushState({ se: 1 }, "");
        h.n = depth;
      } else if (depth < h.n) {
        const d = h.n - depth;
        h.n = depth;
        h.skip++;
        window.history.go(-d);
      }
    } catch (e) {
      h.n = depth;
    }
  }, [depth]);
  useEffect(() => {
    const pop = () => {
      const h = hist.current;
      if (h.skip > 0) {
        h.skip--;
        return;
      }
      if (h.n > 0) {
        h.n--;
        closeRef.current();
      }
    };
    const key = (e) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("popstate", pop);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("popstate", pop);
      window.removeEventListener("keydown", key);
    };
  }, []);
  const ctx = {
    season,
    tod,
    setTod,
    S,
    wx,
    occ,
    queues,
    scen,
    setScen,
    tab,
    setTab,
    setStory,
    go3d,
    actions,
    cartApply,
    camps: CAMPS[season],
    exps: EXPERIENCES[season],
    openExp,
    feed,
    challenges,
    claim,
    events: EVENTS[season],
    passes,
    points,
    stats,
    suggestions,
    stories: STORIES(setTab, go3d),
    sel,
    setSel,
    viewState,
    setViewState,
    fade,
    setFade,
    ride,
    setRide,
    rideEnd,
    setRideEnd,
    worldRef,
    webglErr,
    setWebglErr,
    labels,
    statusMap,
    layers,
    setLayers,
    routeId,
    startRide,
    stopRide,
    cartCount,
    calc,
    world: worldRef,
    cart,
    setCart,
    openCheckout: () => setCheckout(true),
    onGate,
    gateLog,
    code,
    setCode,
    setExp,
    walletJump,
    setWalletJump,
    finalize,
    goPasses: () => {
      setTab("bilhetes");
      setWalletJump(true);
    },
    redeem,
    vouchers,
    simulate,
    tried,
    openRoute,
    setOfficial,
    changeSeason,
    prof,
    setProf,
    demo,
    setDemo,
    theme,
    setTheme,
    consent,
    setConsent,
    favs,
    toggleFav,
    addFav,
    openPanel,
    panelArg,
    openDetail,
    wxs,
    wxv,
    retryWx,
    roads,
    alerts,
    ov,
    setOv,
    opAlerts,
    setOpAlerts,
    enginePois,
    onCamRef,
    showPlan,
    rideFromHome,
    goGuide,
    guideChip,
    locate,
    immersive,
    setImmersive,
    anyOverlay,
    F,
    net,
    resort,
    wReady,
    setWReady,
    tms,
    setTms,
    openTwin,
    closeTwin,
    startBook,
    draft,
    setDraft,
    askText,
    openAsk,
    openAskAct,
    tix,
    setTix,
    rules,
    toggleRule,
    track,
    bookSeg,
    setBookSeg,
    online,
    fakeOff,
    setFakeOff,
    inbox,
    setInbox,
    nprefs,
    setNprefs,
    lang,
    setLang,
    rm,
    setRm,
    haptics,
    setHaptics,
    confirmWipe,
    setConfirmWipe,
    bookings,
    setBookings,
    metrics,
    trk,
    agg,
    snapshot,
    panel
  };
  const tabs = [["inicio", tr("Início", "Home", "Inicio"), "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"], ["mapa", tr("Mapa 3D", "3D map", "Mapa 3D"), "M12 2l9 5v10l-9 5-9-5V7zM12 12l9-5M12 12v10M12 12L3 7"], ["bilhetes", tr("Bilhetes", "Tickets", "Entradas"), "M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM14 6v12"], ["clube", tr("Clube", "Club", "Club"), "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"], ["explorar", tr("Explorar", "Explore", "Explorar"), "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z"]];
  const fullMap = tab === "mapa" && (ride || immersive);
  return /* @__PURE__ */ React.createElement("div", { className: "frame" }, splash && /* @__PURE__ */ React.createElement(Splash, null), !fullMap && tab !== "inicio" && /* @__PURE__ */ React.createElement("header", { className: "safe-top px-4 pb-2 flex items-center gap-3 z-30 relative", style: { background: "#0B0E11" } }, /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2.5" }, /* @__PURE__ */ React.createElement(LogoMark, { size: 30 }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "leading-none brandword", style: { fontFamily: "var(--fu),Inter,system-ui,sans-serif", fontWeight: 800, letterSpacing: ".06em", fontSize: 17, whiteSpace: "nowrap" } }, "ESTRELA ", /* @__PURE__ */ React.createElement("span", { style: { color: "#38BDF8" } }, "360")), /* @__PURE__ */ React.createElement(TrackSub, { ctx, cls: "text-white/45" })))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(Bell, { ctx }), /* @__PURE__ */ React.createElement("div", { className: "flex rounded-full glass p-0.5" }, [["inverno", "❄", tr("Inverno", "Winter", "Invierno")], ["verao", "☀", tr("Verão", "Summer", "Verano")]].map(([k, i, l]) => /* @__PURE__ */ React.createElement("button", { key: k, "aria-label": l, onClick: () => {
    setSeason(k);
    setCart({ ticket: null, qty: 1, date: 0, addons: {}, exps: {} });
  }, className: `h-8 px-3 rounded-full text-[12px] font-bold transition ${season === k ? "bg-[#38BDF8] text-[#07131A]" : "text-white/70"}` }, i, /* @__PURE__ */ React.createElement("span", { className: "hidden min-[430px]:inline" }, " ", l)))))), /* @__PURE__ */ React.createElement(OfflineBar, { ctx }), /* @__PURE__ */ React.createElement("main", { className: "flex-1 min-h-0 flex flex-col relative" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-h-0 flex-col", style: { display: tab === "mapa" ? "flex" : "none" } }, /* @__PURE__ */ React.createElement(MapTab, { ctx })), tab !== "mapa" && /* @__PURE__ */ React.createElement("div", { key: tab, className: "flex-1 min-h-0 flex flex-col tabin" }, tab === "inicio" && /* @__PURE__ */ React.createElement(Today, { ctx }), tab === "bilhetes" && /* @__PURE__ */ React.createElement(Wallet, { ctx }), tab === "clube" && /* @__PURE__ */ React.createElement(Club, { ctx }), tab === "explorar" && /* @__PURE__ */ React.createElement(Explore2, { key: guideChip, ctx }))), official && /* @__PURE__ */ React.createElement(OfficialMap, { onClose: () => setOfficial(false) }), panel === "ask" && /* @__PURE__ */ React.createElement(AskPanel, { ctx, onClose: () => setPanel(null) }), panel === "horizon" && /* @__PURE__ */ React.createElement(Horizon, { ctx, onClose: () => setPanel(null) }), panel === "ski" && /* @__PURE__ */ React.createElement(SkiCenter, { ctx, onClose: () => setPanel(null) }), panel === "cond" && /* @__PURE__ */ React.createElement(CondCenter, { ctx, onClose: () => setPanel(null) }), panel === "plan" && /* @__PURE__ */ React.createElement(Planner, { ctx, onClose: () => setPanel(null) }), panel === "sos" && /* @__PURE__ */ React.createElement(SOS, { ctx, onClose: () => setPanel(null) }), panel === "settings" && /* @__PURE__ */ React.createElement(Settings, { ctx, onClose: () => setPanel(null) }), panel === "op" && /* @__PURE__ */ React.createElement(Operator, { ctx, onClose: () => setPanel(null) }), panel === "tracker" && /* @__PURE__ */ React.createElement(TrackerPanel, { ctx, onClose: () => setPanel(null) }), panel === "ranking" && /* @__PURE__ */ React.createElement(RankingPanel, { ctx, onClose: () => setPanel(null) }), panel === "group" && /* @__PURE__ */ React.createElement(GroupPanel, { ctx, onClose: () => setPanel(null) }), panel === "access" && /* @__PURE__ */ React.createElement(AccessPanel, { ctx, onClose: () => setPanel(null) }), panel === "school" && /* @__PURE__ */ React.createElement(SchoolPanel, { ctx, onClose: () => setPanel(null) }), panel === "bulletin" && /* @__PURE__ */ React.createElement(BulletinPanel, { ctx, onClose: () => setPanel(null) }), panel === "inbox" && /* @__PURE__ */ React.createElement(Inbox, { ctx, onClose: () => setPanel(null) }), panel === "offline" && /* @__PURE__ */ React.createElement(OfflineCenter, { ctx, onClose: () => setPanel(null) }), panel === "search" && /* @__PURE__ */ React.createElement(MapSearch, { ctx, onClose: () => setPanel(null) }), detail && /* @__PURE__ */ React.createElement(Detail, { id: detail, ctx, onClose: () => setDetail(null) }), story !== null && /* @__PURE__ */ React.createElement(StoryViewer, { stories: ctx.stories, start: story, onClose: () => setStory(null) }), checkout && /* @__PURE__ */ React.createElement(Checkout, { ctx, onClose: () => setCheckout(false) }), expSheet && /* @__PURE__ */ React.createElement(ExpSheet, { x: expSheet, ctx, onClose: () => setExpSheet(null) }), toast && /* @__PURE__ */ React.createElement("div", { className: "absolute left-4 right-4 z-[95] anim-up", style: { bottom: anyOverlay ? 16 : 92 } }, /* @__PURE__ */ React.createElement("div", { className: "rounded-2xl px-4 py-3 text-[13px] font-semibold flex items-center gap-3 shadow-2xl", style: { background: "#f4f8ff", color: "#0B0E11" } }, /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, toast.m), toast.a && /* @__PURE__ */ React.createElement("button", { onClick: () => {
    toast.a.fn();
    setToast(null);
  }, className: "font-bold text-[#0C6E9C]" }, toast.a.l), /* @__PURE__ */ React.createElement("button", { onClick: () => setToast(null), "aria-label": "Fechar", className: "text-[#07131A]/40 text-sm" }, "✕"))), !fullMap && /* @__PURE__ */ React.createElement("nav", { className: "px-3 pt-1.5 safe-bot z-40" }, /* @__PURE__ */ React.createElement("div", { className: "side-logo" }, /* @__PURE__ */ React.createElement(LogoMark, { size: 30 })), /* @__PURE__ */ React.createElement("div", { className: "relative flex rounded-[28px] glass p-1 navbox", style: { "--i": tabs.findIndex((t) => t[0] === tab) } }, /* @__PURE__ */ React.createElement("i", { className: "absolute top-1 bottom-1 rounded-[23px]", style: { left: `calc(${tabs.findIndex((t) => t[0] === tab) * 20}% + 4px)`, width: "calc(20% - 8px)", background: "#38BDF8", transition: "left .45s cubic-bezier(.3,1.35,.5,1)", boxShadow: "0 6px 24px -6px rgba(56,189,248,.6)" } }), tabs.map(([k, l, d]) => /* @__PURE__ */ React.createElement("button", { key: k, onClick: () => {
    if (k !== tab) buzz(8);
    setTab(k);
  }, className: `relative flex-1 pt-2.5 pb-2 flex flex-col items-center gap-1 text-[10px] font-bold tracking-wide transition-colors ${tab === k ? "text-[#07131A]" : "text-white/55"}` }, /* @__PURE__ */ React.createElement("svg", { width: "21", height: "21", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d })), l, k === "bilhetes" && cartCount > 0 && /* @__PURE__ */ React.createElement("i", { className: "absolute top-1 right-3 w-4 h-4 rounded-full bg-[#0B0E11] text-[#38BDF8] text-[9px] grid place-items-center not-italic" }, cartCount))))));
}
