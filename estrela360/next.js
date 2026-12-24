const B = window.BR, HR = B.H;
const DW = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"], DWL = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"], MS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const dLbl = (ms, long) => {
  const d = new Date(ms), k = Math.round((B.day0(ms) - B.day0(Date.now())) / B.D);
  return k === 0 ? "Hoje" : k === 1 ? "Amanhã" : long ? DWL[d.getDay()] : DW[d.getDay()] + " " + d.getDate();
};
const dFull = (ms) => {
  const d = new Date(ms);
  return DW[d.getDay()] + ", " + d.getDate() + " " + MS[d.getMonth()];
};
const hh = (ms) => new Date(ms).getHours() + "h";
const DEMO = !!window.E360_DEMO;
const DemoNote = ({ className = "" }) => DEMO ? /* @__PURE__ */ React.createElement("p", { className: "text-[12.5px] leading-snug text-[#F59E0B] " + className }, "Demonstração da Schedulos, sem ligação à estância. As reservas não são válidas para entrar nem são cobradas.") : null;
const card = "rounded-[22px] bg-[#151A21] border border-[#262F3A]";
function useForecast() {
  const init = () => {
    const c = B.LS.g("fc", null);
    const snap = B.build(B.SNAP, "snap");
    if (c && c.at > B.SNAP.at && c.T && c.t0 + c.T.length * c.step * HR > Date.now() + B.D) {
      try {
        return B.build(c, "cache");
      } catch (e) {
      }
    }
    return snap;
  };
  const [F, setF] = useState(init);
  useEffect(() => {
    let dead = false;
    const go = () => B.fetchLive().then((r) => {
      if (dead) return;
      B.LS.s("fc", r);
      setF(B.build(r, "live"));
    }).catch(() => {
    });
    go();
    const id = setInterval(go, 30 * 6e4);
    return () => {
      dead = true;
      clearInterval(id);
    };
  }, []);
  return F;
}
function useNet() {
  const [, f] = useState(0);
  useEffect(() => {
    const s = () => f((x) => x + 1);
    B.net.subs.add(s);
    return () => B.net.subs.delete(s);
  }, []);
  return B.net;
}
const srcTxt = (F) => F.kind === "live" ? "Previsão atualizada às " + B.hm(F.at) + " · Open-Meteo" : "Previsão de " + new Date(F.at).toLocaleDateString("pt-PT", { day: "numeric", month: "short" }) + ", " + B.hm(F.at) + " · Open-Meteo";
function Ridge({ data, sel, onSel, color, best }) {
  const ref = useRef(null);
  const [w, setW] = useState(350);
  useEffect(() => {
    const ro = new ResizeObserver(() => ref.current && setW(ref.current.clientWidth || 350));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const Hh = 168, top = 30, base = Hh - 26, N = data.length, cw = w / N;
  const X = (i) => cw * (i + 0.5), Y = (s) => base - 8 - (base - top - 8) * (s / 100);
  const bi = best;
  const pts = useMemo(() => {
    const p = [[0, Y(data[0] ? data[0].s * 0.45 : 0)]];
    data.forEach((d, i) => {
      const s = d ? d.s : 0, nx = data[i + 1] ? data[i + 1].s : s * 0.5;
      const j = (k) => (Math.sin(i * 12.9 + k * 78.2) * 43758.5 % 1 + 1) % 1;
      p.push([X(i) - cw * 0.24, Y(s * 0.72) + (j(1) - 0.5) * 9], [X(i), Y(s)], [X(i) + cw * 0.13, Y(s * 0.84) + (j(2) - 0.5) * 6], [X(i) + cw * 0.27, Y(s * 0.66 + nx * 0.06) + (j(3) - 0.5) * 8], [X(i) + cw * 0.5, Y(Math.min(s, nx) * 0.55 + j(4) * 5)]);
    });
    return p;
  }, [data, w]);
  const path = "M0 " + base + " L" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L") + " L" + w + " " + base + "Z";
  return /* @__PURE__ */ React.createElement("div", { ref, className: "relative select-none", style: { height: Hh } }, /* @__PURE__ */ React.createElement("svg", { width: w, height: Hh, className: "block", role: "img", "aria-label": "Índice por dia" }, /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("linearGradient", { id: "rg", x1: "0", y1: "0", x2: "0", y2: "1" }, /* @__PURE__ */ React.createElement("stop", { offset: "0", stopColor: color }), /* @__PURE__ */ React.createElement("stop", { offset: "1", stopColor: color, stopOpacity: ".16" })), /* @__PURE__ */ React.createElement("clipPath", { id: "rc" }, /* @__PURE__ */ React.createElement("path", { d: path, style: { transition: "d .5s" } }))), /* @__PURE__ */ React.createElement("path", { d: path, fill: "url(#rg)", opacity: ".92", style: { transition: "d .55s cubic-bezier(.2,.8,.2,1)" } }), /* @__PURE__ */ React.createElement("g", { clipPath: "url(#rc)" }, data.map((d, i) => d && d.s >= 50 && /* @__PURE__ */ React.createElement("path", { key: i, d: `M${X(i) - cw * 0.5} ${Y(d.s) - 6} H${X(i) + cw * 0.5} V${Y(d.s * 0.86)} l${-cw * 0.14} -7 l${-cw * 0.12} 9 l${-cw * 0.16} -10 l${-cw * 0.16} 8 l${-cw * 0.14} -6 l${-cw * 0.28} 7Z`, fill: "#F4F7FA", opacity: ".93" }))), data[sel] && /* @__PURE__ */ React.createElement("line", { x1: X(sel), x2: X(sel), y1: Y(data[sel].s), y2: base, stroke: "#fff", strokeOpacity: ".8", strokeDasharray: "2 4" }), data[bi] && data[bi].s >= 25 && /* @__PURE__ */ React.createElement("g", { transform: `translate(${X(bi)} ${Y(data[bi].s) - 15}) scale(.68) translate(-515 -256)` }, /* @__PURE__ */ React.createElement("path", { d: "M515 235l6.200 13.200 14.300 1.700-10.600 9.800 2.800 14.200L515 266.600l-12.700 7.300 2.800-14.200-10.600-9.800 14.300-1.700z", fill: "#F59E0B" }))), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 flex" }, data.map((d, i) => /* @__PURE__ */ React.createElement("button", { key: i, "aria-label": d ? dFull(d.d0) + ", índice " + d.s : "", "aria-pressed": sel === i, onClick: () => {
    buzz(6);
    onSel(i);
  }, className: "flex-1 min-w-0 flex flex-col justify-end items-center" }, /* @__PURE__ */ React.createElement("span", { className: `text-[10.5px] leading-none ${sel === i ? "text-[#F4F7FA] font-bold" : "text-white/55"}` }, d ? DW[new Date(d.d0).getDay()] : ""), /* @__PURE__ */ React.createElement("span", { className: `mono text-[11px] leading-none mt-1 px-1.5 py-[3px] rounded-md ${sel === i ? "bg-[#F4F7FA] text-[#07131A] font-bold" : "text-white/75"}` }, d ? new Date(d.d0).getDate() : "")))));
}
const HERO_ACT = { ski: ["ski", "snow"], vista: ["mirante", "lagoa", "radar"], nuvens: ["aerea", "radar"], estrelas: ["radar", "lagoa"], trilho: ["ametade", "inferno", "mirante"] };
function verdict(a, r) {
  const d = dLbl(r.d0, true);
  const ok = r.s >= 45;
  if (a === "ski") return r.fs.find((f) => f.k === "neve").f < 0.3 ? ["Ainda sem neve", "para esquiar."] : ok ? [d + ":", "dia de ski."] : [d + ":", "pistas difíceis."];
  if (a === "vista") return ok ? [d + ":", "vê-se até " + Math.round(r.mid.vis) + " km."] : [d + ":", "pouca vista."];
  if (a === "nuvens") return ok ? [d + ":", "acima das nuvens."] : ["Sem mar de nuvens", "neste dia."];
  if (a === "estrelas") return ok ? [d + ":", "noite de estrelas."] : [d + ":", "pouco céu."];
  return ok ? [d + ":", "bom para caminhar."] : [d + ":", "melhor abrigado."];
}
function Today({ ctx }) {
  const { F, season, setTab, openPanel, go3d } = ctx;
  const W = season === "inverno";
  const acts = Object.keys(B.ACT).filter((a) => W || a !== "ski");
  const ox = ctx.resort;
  const ds = useMemo(() => B.days(F).slice(0, 12), [F]);
  const all = useMemo(() => {
    const o = {};
    acts.forEach((a) => o[a] = ds.map((d) => B.day(F, a, d, ox)));
    return o;
  }, [F, ds, season, ox.open]);
  const first = useMemo(() => {
    const mx = (a) => Math.max(...all[a].map((r2) => r2 ? r2.s : 0));
    return W && mx("ski") >= 30 ? "ski" : "vista";
  }, [all]);
  const [act, setAct] = useState(null);
  const A = act && all[act] ? act : first;
  const rows = all[A];
  const bi = rows.reduce((b, r2, i) => r2 && (i > 0 || r2.to > Date.now()) && r2.s > ((rows[b] || {}).s || -1) ? i : b, rows.length > 1 ? 1 : 0);
  const [pick, setPick] = useState(null);
  const si = pick != null && rows[pick] ? pick : bi;
  const r = rows[si];
  const [vt, vb] = r ? verdict(A, r) : ["", ""];
  const [lv, lc] = B.lvl(r ? r.s : 0);
  const sref = useRef(null);
  const ph = HERO_ACT[A][0];
  const rule = ctx.rules.find((q) => q.a === A);
  return /* @__PURE__ */ React.createElement("div", { ref: sref, className: "flex-1 min-h-0 scroll relative" }, /* @__PURE__ */ React.createElement("div", { className: "relative overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "absolute inset-x-0 top-0", style: { height: 470 } }, Object.keys(HERO_ACT).map((a) => /* @__PURE__ */ React.createElement("img", { key: a, src: window.PHOTOS[HERO_ACT[a][0]], alt: "", draggable: "false", className: "absolute inset-0 w-full h-full", style: { objectFit: "cover", objectPosition: PH_POS[HERO_ACT[a][0]], opacity: a === A ? 1 : 0, transition: "opacity .8s ease", filter: a === "estrelas" ? "brightness(.42) saturate(1.25) hue-rotate(12deg)" : "none" } })), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0", style: { background: "linear-gradient(180deg,rgba(11,14,17,.62) 0%,rgba(11,14,17,.12) 24%,rgba(11,14,17,.42) 52%,#0B0E11 100%)" } }), /* @__PURE__ */ React.createElement(SnowOverlay, { on: W && r && r.mid.sn > 0.05 })), /* @__PURE__ */ React.createElement("div", { className: "relative safe-top px-4 flex items-center justify-between z-10" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2.5" }, /* @__PURE__ */ React.createElement(LogoMark, { size: 30 }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "leading-none brandword", style: { fontFamily: "var(--fu),Inter,system-ui,sans-serif", fontWeight: 800, letterSpacing: ".06em", fontSize: 17, whiteSpace: "nowrap" } }, "ESTRELA ", /* @__PURE__ */ React.createElement("span", { style: { color: "#38BDF8" } }, "360")), /* @__PURE__ */ React.createElement(TrackSub, { ctx, cls: "text-white/70" }))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(Bell, { ctx }), /* @__PURE__ */ React.createElement(SeasonToggle, { season, onChange: ctx.changeSeason }))), /* @__PURE__ */ React.createElement("div", { className: "relative px-5", style: { paddingTop: "clamp(48px,11dvh,104px)" } }, /* @__PURE__ */ React.createElement("div", { key: A + si, className: "anim-fade" }, /* @__PURE__ */ React.createElement("h1", { className: "serif", style: { fontSize: "clamp(38px,11.4vw,54px)", lineHeight: 0.96, textWrap: "balance", textShadow: "0 2px 26px rgba(0,0,0,.55)" } }, vt, /* @__PURE__ */ React.createElement("br", null), vb), r && /* @__PURE__ */ React.createElement("div", { className: "mt-3 flex items-center gap-2.5 text-[13.5px] text-white/85" }, /* @__PURE__ */ React.createElement("span", { className: "mono font-bold text-[15px] px-2 py-0.5 rounded-lg text-[#07131A]", style: { background: lc } }, r.s), /* @__PURE__ */ React.createElement("span", { className: "font-bold" }, lv), /* @__PURE__ */ React.createElement("span", { className: "text-white/60" }, r.s >= 25 ? "melhor entre as " + hh(r.from) + " e as " + hh(r.to) : r.worst.t))), /* @__PURE__ */ React.createElement("div", { className: "mt-3" }, /* @__PURE__ */ React.createElement(Ridge, { data: rows, best: bi, sel: si, onSel: setPick, color: lc === "#7c8894" ? "#38BDF8" : "#38BDF8" }))), /* @__PURE__ */ React.createElement("div", { className: "relative flex gap-2 overflow-x-auto scroll px-5 mt-4" }, acts.map((a) => {
    const m = all[a][si];
    return /* @__PURE__ */ React.createElement("button", { key: a, onClick: () => {
      setAct(a);
    }, "aria-pressed": A === a, className: `flex-none h-11 pl-3 pr-3.5 rounded-full flex items-center gap-2 text-[13px] font-bold border ${A === a ? "bg-[#F4F7FA] text-[#07131A] border-[#F4F7FA]" : "bg-[#151A21] border-[#262F3A] text-white/85"}` }, /* @__PURE__ */ React.createElement(Ic, { n: B.ACT[a].i, s: 17 }), B.ACT[a].n, /* @__PURE__ */ React.createElement("span", { className: "mono text-[11px]", style: { color: A === a ? "#0C6E9C" : B.lvl(m ? m.s : 0)[1] } }, m ? m.s : "—"));
  })), /* @__PURE__ */ React.createElement("div", { className: "relative px-5 mt-3" }, /* @__PURE__ */ React.createElement("button", { onClick: () => openPanel("ask"), className: "w-full h-[58px] rounded-[20px] pl-4 pr-2 flex items-center gap-3 text-left bg-[#38BDF8] text-[#07131A]" }, /* @__PURE__ */ React.createElement(Ic, { n: "send", s: 19 }), /* @__PURE__ */ React.createElement("span", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("span", { className: "block font-bold text-[15px] leading-tight" }, "Diz como é o teu dia"), /* @__PURE__ */ React.createElement("span", { className: "block text-[12px] opacity-75 truncate" }, "“Sábado, 2 crianças, nunca esquiámos”")), /* @__PURE__ */ React.createElement("span", { className: "w-11 h-11 rounded-[14px] bg-[#07131A] text-[#38BDF8] grid place-items-center" }, /* @__PURE__ */ React.createElement(Ic, { n: "arrowR", s: 18 }))))), /* @__PURE__ */ React.createElement("div", { className: "pb-32 pcol" }, /* @__PURE__ */ React.createElement(TripCard, { ctx }), r && /* @__PURE__ */ React.createElement(DayCard, { r, a: A, ctx, rule }), r && /* @__PURE__ */ React.createElement(RoadCard, { ctx, ms: Math.max(Date.now(), r.from - HR) }), W && /* @__PURE__ */ React.createElement(SnowCard, { ctx }), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-10 grid gap-3 min-[700px]:grid-cols-2" }, /* @__PURE__ */ React.createElement(FeatTile, { photo: "aerea", t: "Máquina do tempo", d: "Arrasta a hora e vê a serra em 3D com a luz, as nuvens e a neve previstas", onClick: () => ctx.openTwin(r ? r.mid.ms : null), i: "clock" }), /* @__PURE__ */ React.createElement(FeatTile, { photo: "mirante", t: "Horizonte 360", d: "Que serras se veem hoje da Torre, a que distância e onde nasce o sol", onClick: () => openPanel("horizon"), i: "telescope" })), /* @__PURE__ */ React.createElement(SectionTitle, { k: tr("Teleféricos em 3D", "Lifts in 3D", "Remontes en 3D"), t: tr("Sobe antes de ires", "Ride before you go", "Sube antes de ir") }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3 overflow-x-auto scroll px-5 snap-x" }, SE.SKI.lifts.map((l, i) => /* @__PURE__ */ React.createElement("button", { key: l.id, onClick: () => ctx.rideFromHome(l.id), className: "flex-none w-[205px] snap-start text-left rounded-[24px] overflow-hidden border border-[#262F3A] bg-[#151A21]" }, /* @__PURE__ */ React.createElement(Art, { kind: "snow", photo: ["torrecume", "ski", "snow", "chalet"][i], h: 118, round: 0 }, /* @__PURE__ */ React.createElement("span", { className: "absolute right-3 bottom-3 w-10 h-10 rounded-full bg-[#38BDF8] text-[#07131A] grid place-items-center" }, /* @__PURE__ */ React.createElement(Ic, { n: "play", s: 15 }))), /* @__PURE__ */ React.createElement("div", { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[19px] leading-tight" }, l.n), /* @__PURE__ */ React.createElement("div", { className: "mono text-[11px] text-white/50 mt-1" }, num(l.cap), " pax/h · ", l.drop, " m"))))), /* @__PURE__ */ React.createElement(SectionTitle, { k: tr("Experiências", "Experiences", "Experiencias"), t: tr("Quando não há ski", "When there’s no skiing", "Cuando no hay esquí") }), /* @__PURE__ */ React.createElement("div", { className: "px-5 grid grid-cols-2 gap-3" }, ctx.exps.slice(0, 5).map((x, i) => /* @__PURE__ */ React.createElement(Tile, { key: x.id, className: i === 0 ? "col-span-2" : "", big: i === 0, h: i === 0 ? 230 : 190, photo: x.ph, kind: x.art, kicker: x.dur, title: x.n, sub: eur0(x.p), onClick: () => ctx.openExp(x) }))), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-10 text-[12px] text-white/45 leading-relaxed" }, srcTxt(F), ". Previsão de modelo para 1.993 m, não substitui o aviso do IPMA nem a informação da estância.", DEMO && /* @__PURE__ */ React.createElement(DemoNote, { className: "mt-3" }))));
}
function FeatTile({ photo, t, d, onClick, i }) {
  return /* @__PURE__ */ React.createElement("button", { onClick, className: "relative text-left overflow-hidden rounded-[26px] border border-[#262F3A]", style: { height: 196 } }, /* @__PURE__ */ React.createElement(Art, { photo, h: "100%", round: 0 }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 p-5 flex flex-col justify-end", style: { background: "linear-gradient(180deg,rgba(11,14,17,.05),rgba(11,14,17,.9) 88%)" } }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[28px] leading-[1]" }, t), /* @__PURE__ */ React.createElement("div", { className: "text-[13px] text-white/75 mt-1.5 leading-snug max-w-[300px]" }, d)), /* @__PURE__ */ React.createElement("span", { className: "absolute right-4 top-4 w-11 h-11 rounded-full bg-[#0B0E11]/70 grid place-items-center text-[#38BDF8]" }, /* @__PURE__ */ React.createElement(Ic, { n: i, s: 20 })));
}
function TripCard({ ctx }) {
  const net = useNet();
  const now = useNow(3e4);
  const { F, tix } = ctx;
  const td = B.iso(now);
  const by = {};
  tix.forEach((t) => (by[t.bid] = by[t.bid] || []).push(t));
  const [cid, setCid] = useState(() => B.LS.g("city", ""));
  const L = Object.keys(by).map((b) => ({ b, q: net.bk[b], p: by[b] })).filter((x) => x.q && x.q.d >= td).sort((a, b) => a.q.d < b.q.d ? -1 : 1);
  const it = L[0] || null, d0 = it ? B.fromIso(it.q.d) : 0, inF = !!it && d0 + 16 * HR <= F.t1;
  const r = useMemo(() => inF ? B.day(F, "ski", d0, ctx.resort) : null, [F, d0, inF, ctx.resort.open]);
  const city = B.CITY.find((c) => c[0] === cid) || null, aula = it ? it.p[0].aula : null;
  const plan = useMemo(() => it ? B.trip({ act: "ski", d: d0, city, aula: false, inF, sun: null, eat: false, sleep: false }, F, ctx.resort) : null, [F, d0, cid, inF]);
  const go = plan && city ? plan.L[0].t : null, arr = d0 + 8.75 * HR;
  const rd = useMemo(() => r ? B.road(F, city ? city[4] : B.LS.g("road", "covilha"), arr - 15 * 6e4) : null, [r, cid]);
  const cl = it ? net.dayOf(it.q.d).closed : false, ref = useMemo(() => {
    if (!it || !r || cl) return null;
    const k2 = "ref_" + it.b, v = B.LS.g(k2, null);
    if (v) return v;
    const n = { T: r.mid.T, g: r.mid.g, s: r.mid.base, t: Date.now() };
    B.LS.s(k2, n);
    return n;
  }, [it && it.b, !!r, cl]);
  if (!it) return null;
  const { p } = it, today = it.q.d === td, k = Math.round((d0 - B.day0(now)) / B.D), sun = B.sunTimes(d0), nowH = B.at(F, now);
  const risk = r && r.hs.find((h) => h.g > 60 && h.ms >= now);
  const dur = (ms) => {
    const m = Math.max(0, Math.round(ms / 6e4));
    return m < 60 ? m + " min" : Math.floor(m / 60) + "h" + (m % 60 ? String(m % 60).padStart(2, "0") : "");
  };
  const S = [go && [go, "Sair"], [arr, "Chegar"], [d0 + 9 * HR, "Pistas"], aula && [d0 + +aula.slice(0, 2) * HR + (+aula.slice(3, 5) || 0) * 6e4, "Aula"], [sun.set, "Pôr do sol"]].filter(Boolean).sort((a, b) => a[0] - b[0]);
  const nx = S.findIndex((q) => q[0] > now), pr = nx < 0 ? 1 : nx === 0 ? 0 : (nx - 1 + (now - S[nx - 1][0]) / (S[nx][0] - S[nx - 1][0])) / (S.length - 1);
  const head = cl ? "Estância fechada" : go && go > now && go - now < 14 * HR ? "Sai daqui a " + dur(go - now) : today ? nx > 0 ? S[nx][1] + " daqui a " + dur(S[nx][0] - now) : nx === 0 ? "É hoje" : "Bom regresso" : k === 1 ? "É amanhã" : "Faltam " + k + " dias";
  const ch = ref && r ? [Math.abs(r.mid.g - ref.g) >= 8 && ["Rajadas", ref.g, r.mid.g, "km/h", r.mid.g > ref.g], Math.abs(r.mid.T - ref.T) >= 3 && ["Torre", ref.T, r.mid.T, "°C", r.mid.T > 1 && r.mid.T > ref.T], Math.abs(r.mid.base - ref.s) >= 3 && ["Neve", ref.s, r.mid.base, "cm", r.mid.base < ref.s]].filter(Boolean) : [];
  return /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-7" }, /* @__PURE__ */ React.createElement("section", { "aria-label": "O teu dia marcado", className: "rounded-[26px] overflow-hidden text-white", style: { background: cl ? "#3a2a10" : "linear-gradient(155deg,#0A5B82,#0C7FB4 60%,#0ea5e9)" } }, /* @__PURE__ */ React.createElement("div", { className: "p-5 pb-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-baseline justify-between gap-3 text-[13.5px]" }, /* @__PURE__ */ React.createElement("span", { className: "opacity-85" }, dFull(d0)), /* @__PURE__ */ React.createElement("span", { className: "opacity-85 whitespace-nowrap" }, p.length, " ", p.length === 1 ? "passe" : "passes")), /* @__PURE__ */ React.createElement("h2", { className: "serif text-[34px] leading-[.98] mt-1.5" }, head), cl ? /* @__PURE__ */ React.createElement("p", { className: "text-[14px] mt-2 opacity-85" }, "Não perdes nada: escolhe outra data para os mesmos passes.") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "relative mt-6 mx-1", style: { height: 50 } }, /* @__PURE__ */ React.createElement("i", { className: "absolute left-0 right-0 h-[3px] rounded-full bg-white/25", style: { top: 5 } }), /* @__PURE__ */ React.createElement("i", { className: "absolute left-0 h-[3px] rounded-full bg-white", style: { top: 5, width: pr * 100 + "%" } }), S.map(([t, n], i) => {
    const x = i / (S.length - 1) * 100, e = i === 0 ? 0 : i === S.length - 1 ? 100 : 50;
    return /* @__PURE__ */ React.createElement("span", { key: n }, /* @__PURE__ */ React.createElement("i", { className: "absolute w-[13px] h-[13px] rounded-full border-[3px]", style: { left: `calc(${x}% - ${x * 0.13}px)`, top: 0, background: t <= now ? "#fff" : "#0C6E9C", borderColor: "#fff" } }), /* @__PURE__ */ React.createElement("span", { className: "absolute whitespace-nowrap", style: { left: x + "%", top: 19, transform: `translateX(-${e}%)`, textAlign: e === 0 ? "left" : e === 100 ? "right" : "center" } }, /* @__PURE__ */ React.createElement("b", { className: "mono block text-[14px] leading-none" }, B.hm(t)), /* @__PURE__ */ React.createElement("span", { className: "block text-[11.5px] opacity-80 mt-1" }, n)));
  }), today && pr > 0 && pr < 1 && /* @__PURE__ */ React.createElement("i", { className: "absolute w-[21px] h-[21px] rounded-full bg-[#FFD166] border-[4px] border-[#07131A]", style: { left: `calc(${pr * 100}% - 10px)`, top: -4 } })))), !cl && /* @__PURE__ */ React.createElement("div", { className: "bg-[#07131A]/45 px-5 py-1 divide-y divide-white/10" }, /* @__PURE__ */ React.createElement("label", { className: "flex items-center gap-3 min-h-[50px] text-[14px]" }, /* @__PURE__ */ React.createElement(Ic, { n: "car", s: 18 }), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, city ? "Sais de" : "De onde sais?"), /* @__PURE__ */ React.createElement("span", { className: "relative font-bold flex items-center gap-1" }, city ? city[1] : "Escolher", /* @__PURE__ */ React.createElement(Ic, { n: "arrowDown", s: 13 }), /* @__PURE__ */ React.createElement("select", { "aria-label": "Cidade de partida", value: cid, onChange: (e) => {
    setCid(e.target.value);
    B.LS.s("city", e.target.value);
  }, className: "absolute inset-0 opacity-0 w-full h-full" }, /* @__PURE__ */ React.createElement("option", { value: "" }, "Escolher"), B.CITY.map((c) => /* @__PURE__ */ React.createElement("option", { key: c[0], value: c[0], style: { color: "#000" } }, c[1]))))), rd && /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("access", { id: rd.id, ms: arr }), className: "w-full flex items-center gap-3 min-h-[50px] text-left text-[14px]" }, /* @__PURE__ */ React.createElement("i", { className: "w-[18px] grid place-items-center" }, /* @__PURE__ */ React.createElement("i", { className: "w-2.5 h-2.5 rounded-full", style: { background: B.RLV[rd.mx][1] } })), /* @__PURE__ */ React.createElement("span", { className: "flex-1 leading-snug" }, B.roadSay(rd), rd.extra ? ", mais " + rd.extra + " min" : ""), /* @__PURE__ */ React.createElement(Ic, { n: "arrowR", s: 15 })), r ? /* @__PURE__ */ React.createElement("div", { className: "flex items-start gap-3 min-h-[50px] py-3 text-[14px]" }, /* @__PURE__ */ React.createElement(Ic, { n: ch.length ? "bell" : "thermo", s: 18 }), /* @__PURE__ */ React.createElement("div", { className: "flex-1 leading-snug" }, ch.length ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "opacity-75" }, "Mudou desde ", ref.t && now - ref.t > 20 * HR ? dLbl(ref.t).toLowerCase() : "a reserva"), ch.map(([n, a, b, u, bad]) => /* @__PURE__ */ React.createElement("span", { key: n, className: "flex items-baseline gap-2 mt-1" }, /* @__PURE__ */ React.createElement("span", { className: "w-[68px]" }, n), /* @__PURE__ */ React.createElement("s", { className: "mono opacity-60" }, Math.round(a)), /* @__PURE__ */ React.createElement("b", { className: "mono", style: { color: bad ? "#FFD166" : "#7CF0D0" } }, Math.round(b), " ", u)))) : /* @__PURE__ */ React.createElement(React.Fragment, null, "Torre a ", Math.round(r.mid.T), " °C, rajadas de ", Math.round(r.mid.g), " km/h, ", Math.round(r.mid.base), " cm de neve"), today && (nowH.g > 60 || risk) && /* @__PURE__ */ React.createElement("span", { className: "block mt-1 text-[#FFD166]" }, nowH.g > 60 ? "Rajadas de " + Math.round(nowH.g) + " km/h agora: telecadeira em risco." : "Vento forte a partir das " + hh(risk.ms) + ". Faz já as pistas de cima."))) : /* @__PURE__ */ React.createElement("p", { className: "py-3.5 text-[14px] opacity-85" }, "A previsão abre quando faltarem dez dias.")), /* @__PURE__ */ React.createElement("div", { className: "p-4 flex gap-2" }, /* @__PURE__ */ React.createElement("button", { onClick: ctx.goPasses, className: "flex-1 h-12 rounded-[16px] bg-white text-[#07131A] font-bold text-[15px]" }, cl ? "Mudar de dia" : "Mostrar passes"), !cl && plan && /* @__PURE__ */ React.createElement("button", { onClick: () => planIcs({ act: "ski", d: d0, city }, plan), "aria-label": "Pôr no calendário", className: "w-12 h-12 rounded-[16px] bg-[#07131A]/45 grid place-items-center" }, /* @__PURE__ */ React.createElement(Ic, { n: "calendar", s: 19 })))));
}
const FI = { neve: "snow", vento: "wind", vis: "fog", temp: "thermo", chuva: "rain", nuvem: "cloud", camada: "cloud", ceu: "star", lua: "moon", nevoa: "fog" };
function DayCard({ r, a, ctx, rule }) {
  const d0 = r.d0, F = ctx.F;
  const hs = useMemo(() => {
    const o = [];
    for (let k = a === "estrelas" ? 16 : 6; k <= (a === "estrelas" ? 27 : 21); k++) {
      const ms = d0 + k * HR;
      if (ms >= F.t0 && ms <= F.t1) {
        const q = B.at(F, ms);
        o.push({ q, s: B.score(a, q, ctx.resort) });
      }
    }
    return o;
  }, [d0, a, F, ctx.resort.open]);
  const st = B.sunTimes(d0);
  const fs = r.fs.filter((f) => !["luz", "noite"].includes(f.k));
  return /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-7" }, /* @__PURE__ */ React.createElement("div", { className: card + " overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "px-4 pt-4 flex items-baseline justify-between" }, /* @__PURE__ */ React.createElement("h2", { className: "serif text-[24px] leading-none" }, dFull(d0)), /* @__PURE__ */ React.createElement("span", { className: "mono text-[11px] text-white/55 flex items-center gap-1.5" }, /* @__PURE__ */ React.createElement(Ic, { n: "sunrise", s: 14 }), B.hm(st.rise), "–", B.hm(st.set))), /* @__PURE__ */ React.createElement("div", { className: "px-4 mt-4 flex items-end gap-[3px]", style: { height: 64 } }, hs.map(({ q, s }) => /* @__PURE__ */ React.createElement("div", { key: q.ms, className: "flex-1 rounded-[4px]", title: hh(q.ms) + " · " + s, style: { height: Math.max(4, s * 0.6 + 3), background: q.ms >= r.from && q.ms < r.to && r.s >= 25 ? "#F4F7FA" : s >= 50 ? "#38BDF8" : s >= 25 ? "#2b6f92" : "#2a333e" } }))), /* @__PURE__ */ React.createElement("div", { className: "px-4 mt-1.5 flex justify-between mono text-[10.5px] text-white/50" }, hs.filter((_, i) => i % 3 === 0).map(({ q }) => /* @__PURE__ */ React.createElement("span", { key: q.ms }, hh(q.ms)))), /* @__PURE__ */ React.createElement("div", { className: "px-4 mt-4 grid grid-cols-4 gap-2 text-center" }, [["Torre", Math.round(r.mid.T) + "°"], ["Sente-se", Math.round(r.mid.feel) + "°"], ["Rajadas", Math.round(r.mid.g)], ["Vê-se", r.mid.vis < 1 ? "<1" : Math.round(r.mid.vis)]].map(([k, v], i) => /* @__PURE__ */ React.createElement("div", { key: k }, /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[20px] leading-none" }, v, i > 1 && /* @__PURE__ */ React.createElement("span", { className: "text-[10px] text-white/50 ml-0.5" }, i === 2 ? "km/h" : "km")), /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-white/50 mt-1.5" }, k)))), /* @__PURE__ */ React.createElement("ul", { className: "px-4 mt-4 space-y-2" }, fs.slice(0, 4).map((f) => /* @__PURE__ */ React.createElement("li", { key: f.k, className: "flex items-center gap-2.5 text-[13.5px]" }, /* @__PURE__ */ React.createElement("span", { style: { color: f.f > 0.7 ? "#2DD4BF" : f.f > 0.35 ? "#F59E0B" : "#f87171" } }, /* @__PURE__ */ React.createElement(Ic, { n: f.f > 0.7 ? "check" : FI[f.k] || "warning", s: 16 })), /* @__PURE__ */ React.createElement("span", { className: "text-white/85" }, f.t)))), /* @__PURE__ */ React.createElement("div", { className: "p-4 pt-5 flex gap-2" }, a === "ski" ? /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "flex-1", onClick: () => ctx.startBook({ d: B.iso(d0) }) }, "Reservar") : /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "flex-1", onClick: () => ctx.openAsk((a === "estrelas" ? "Ver as estrelas " : a === "nuvens" ? "Ver o mar de nuvens " : a === "vista" ? "Ver a vista da Torre " : "Caminhar na serra ") + "dia " + new Date(d0).getDate() + " " + MS[new Date(d0).getMonth()]) }, "Planear"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", className: "flex-1", onClick: () => ctx.openTwin(r.mid.ms) }, "Ver em 3D"), /* @__PURE__ */ React.createElement("button", { "aria-label": "Avisar-me", "aria-pressed": !!rule, onClick: () => ctx.toggleRule(a), className: `w-11 h-11 rounded-2xl grid place-items-center flex-none ${rule ? "bg-[#F59E0B] text-[#07131A]" : "bg-white/[.08] border border-[#262F3A]"}` }, /* @__PURE__ */ React.createElement(Ic, { n: "bell", s: 18 })))));
}
function SnowCard({ ctx }) {
  const { F } = ctx;
  const o = useMemo(() => B.snowOutlook(F), [F]);
  const ds = B.days(F).slice(0, 12);
  const w = o.w[0];
  const t0 = ds[0], t1 = B.addDays(ds[ds.length - 1], 1), px = (ms) => Math.max(0, Math.min(100, (ms - t0) / (t1 - t0) * 100));
  const open = ctx.resort.open === true;
  const sn = ds.map((d) => F.h.filter((h) => h.ms >= d && h.ms < B.addDays(d, 1)).reduce((s, h) => s + h.sn, 0));
  const mx = Math.max(4, ...sn);
  return /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-3" }, /* @__PURE__ */ React.createElement("div", { className: card + " p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-start justify-between gap-3" }, /* @__PURE__ */ React.createElement("h2", { className: "serif text-[24px] leading-[1.02]" }, open ? "A estância está aberta" : w ? "O frio chega " + (dLbl(w.from) === "Amanhã" ? "amanhã" : dLbl(w.from) === "Hoje" ? "hoje" : DWL[new Date(w.from).getDay()].toLowerCase() + ", " + new Date(w.from).getDate()) : "Ainda sem frio para fazer neve"), /* @__PURE__ */ React.createElement("span", { className: "mono text-[11px] font-bold px-2 py-1 rounded-md flex-none", style: { background: open ? "#2DD4BF" : "#262F3A", color: open ? "#07131A" : "#F4F7FA" } }, open ? "ABERTA" : "FECHADA")), /* @__PURE__ */ React.createElement("p", { className: "text-[13.5px] text-white/70 mt-2 leading-snug" }, open ? "Capacidade do dia e reservas em tempo real no separador Bilhetes." : w ? `A estância abre assim que houver neve suficiente. Há ${o.cold} horas frias para os canhões até ${dFull(F.t1)} e ${B.f1(o.sum)} cm de neve natural previstos na Torre.` : "A estância abre assim que houver neve suficiente, natural ou produzida."), /* @__PURE__ */ React.createElement("div", { className: "mt-5 relative", style: { height: 62 } }, /* @__PURE__ */ React.createElement("div", { className: "absolute inset-x-0 bottom-0 flex gap-[3px] items-end", style: { height: 44 } }, sn.map((v, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "flex-1 rounded-t-[4px] bg-[#F4F7FA]", title: B.f1(v) + " cm", style: { height: Math.max(v > 0.05 ? 4 : 1, v / mx * 42), opacity: v > 0.05 ? 1 : 0.18 } }))), o.w.map((q, i) => /* @__PURE__ */ React.createElement("i", { key: i, className: "absolute top-0 h-[10px] rounded-full bg-[#38BDF8]", style: { left: px(q.from) + "%", width: Math.max(1.5, px(q.to) - px(q.from)) + "%" } }))), /* @__PURE__ */ React.createElement("div", { className: "flex mt-1.5 gap-[3px] mono text-[10.5px] text-white/50 text-center" }, ds.map((d) => /* @__PURE__ */ React.createElement("span", { key: d, className: "flex-1" }, new Date(d).getDate()))), /* @__PURE__ */ React.createElement("div", { className: "mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-white/65" }, /* @__PURE__ */ React.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ React.createElement("i", { className: "w-4 h-2 rounded-full bg-[#38BDF8]" }), "Frio para os canhões"), /* @__PURE__ */ React.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ React.createElement("i", { className: "w-2.5 h-2.5 rounded-[3px] bg-[#F4F7FA]" }), "Neve natural")), !open && /* @__PURE__ */ React.createElement("p", { className: "text-[12px] text-white/45 mt-3" }, "Estado oficial: fechada, atualizado a 21 dez às 07:57.")));
}
const planTxt = (p, plan) => dFull(p.d) + " na Serra da Estrela\n" + plan.L.map((l) => B.hm(l.t) + " " + l.n + " (" + l.d + ")").join("\n") + (plan.bag.length ? "\nLevar: " + plan.bag.join(", ") : "");
function sharePlan(p, plan, ctx) {
  const text = planTxt(p, plan);
  if (navigator.share) {
    navigator.share({ title: "Estrela 360", text }).catch(() => {
    });
    return;
  }
  openUrl("https://wa.me/?text=" + encodeURIComponent(text));
}
function planIcs(p, plan) {
  const f = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, ""), es = (t) => t.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  const a = plan.L[0].t, z = plan.L[plan.L.length - 1].t + HR;
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Estrela 360//PT", "BEGIN:VEVENT", "UID:" + B.rid(12) + "@estrela360", "DTSTAMP:" + f(Date.now()), "DTSTART:" + f(a), "DTEND:" + f(z), "SUMMARY:" + es(B.ACT[p.act].q + " na Serra da Estrela"), "LOCATION:" + es(p.act === "ski" ? "Estância de Ski da Serra da Estrela" : "Torre, Serra da Estrela"), "DESCRIPTION:" + es(planTxt(p, plan)), "BEGIN:VALARM", "TRIGGER:-PT12H", "ACTION:DISPLAY", "DESCRIPTION:" + es("Vê a estrada e o tempo antes de sair"), "END:VALARM", "END:VEVENT", "END:VCALENDAR"];
  const u = URL.createObjectURL(new Blob([L.join("\r\n")], { type: "text/calendar" }));
  const e = document.createElement("a");
  e.href = u;
  e.download = "serra-" + B.iso(p.d) + ".ics";
  document.body.appendChild(e);
  e.click();
  e.remove();
  setTimeout(() => URL.revokeObjectURL(u), 4e3);
}
const SR = DEMO && (window.SpeechRecognition || window.webkitSpeechRecognition);
function Mic({ onText, ctx }) {
  const [on, setOn] = useState(false);
  const ref = useRef(null);
  useEffect(() => () => {
    ref.current && ref.current.abort();
  }, []);
  if (!SR) return null;
  const go = () => {
    if (on) {
      ref.current.stop();
      return;
    }
    const r = new SR();
    ref.current = r;
    r.lang = "pt-PT";
    r.interimResults = true;
    r.onresult = (e) => onText([...e.results].map((x) => x[0].transcript).join(" "));
    r.onend = () => setOn(false);
    r.onerror = (e) => {
      setOn(false);
      if (e.error === "not-allowed") ctx.actions.toast("Autoriza o microfone para ditar");
      else if (e.error !== "aborted" && e.error !== "no-speech") ctx.actions.toast("Não foi possível ouvir. Escreve o pedido.");
    };
    try {
      r.start();
      setOn(true);
      buzz(10);
    } catch (x) {
      setOn(false);
    }
  };
  return /* @__PURE__ */ React.createElement("button", { onClick: go, "aria-label": on ? "Parar de ouvir" : "Ditar", "aria-pressed": on, className: `absolute right-2.5 bottom-3.5 w-11 h-11 rounded-full grid place-items-center ${on ? "bg-[#f87171] text-[#07131A]" : "bg-[#38BDF8] text-[#07131A]"}` }, /* @__PURE__ */ React.createElement("svg", { width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "9", y: "3", width: "6", height: "11", rx: "3", fill: on ? "currentColor" : "none" }), /* @__PURE__ */ React.createElement("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" })));
}
const EXS = ["Sábado com 2 crianças de 6 e 9 anos, nunca esquiámos, saímos de Coimbra", "Eu e a minha namorada queremos ver as estrelas", "Amanhã do Porto para fotografar o nascer do sol", "Família de 4 de Lisboa no fim de semana, caminhar e almoçar"];
function AskPanel({ ctx, onClose }) {
  const [q, setQ] = useState(ctx.askText || "");
  const [t, setT] = useState(ctx.askText || "");
  useEffect(() => {
    if (ctx.askText && ctx.askText !== q) setQ(ctx.askText);
  }, [ctx.askText]);
  useEffect(() => {
    const id = setTimeout(() => setT(q), 220);
    return () => clearTimeout(id);
  }, [q]);
  const { F } = ctx;
  const ok = t.trim().length > 5;
  const p = useMemo(() => ok ? B.parse(t, F, ctx.resort) : null, [t, F, ctx.resort.open]);
  const plan = useMemo(() => p ? B.trip(p, F, ctx.resort) : null, [p]);
  const ppl = useMemo(() => p ? B.people(p) : [], [p]);
  const isSki = p && p.act === "ski";
  const quote = isSki ? B.quote(ppl) : null;
  const s = plan && plan.q ? plan.q.s : null;
  const alt = useMemo(() => {
    if (!p || !p.inF) return null;
    const o = Object.keys(B.ACT).filter((a) => a !== p.act && a !== "estrelas").map((a) => B.day(F, a, p.d, ctx.resort)).filter(Boolean).sort((x, y) => y.s - x.s)[0];
    return o && o.s >= 45 ? o : null;
  }, [p]);
  const bestD = useMemo(() => p ? B.best(F, p.act, ctx.resort) : null, [p]);
  useEffect(() => {
    if (p && p.city) B.LS.s("city", p.city[0]);
  }, [p && p.city && p.city[0]]);
  const chips = p ? [[p.ad + (p.ad === 1 ? " adulto" : " adultos") + (p.kids.length ? " e " + p.kids.length + (p.kids.length === 1 ? " criança" : " crianças") : ""), "users", p.pGot], [dFull(p.d) + (p.how ? " (" + p.how + ")" : ""), "calendar", p.dGot], [B.ACT[p.act].n, B.ACT[p.act].i, !p.aAuto], p.city && ["De " + p.city[1], "car", 1], p.first && ["Primeira vez", "teacher", 1], p.own && ["Material próprio", "check", 1], p.max && ["Até " + p.max + " €", "card", 1]].filter(Boolean) : [];
  return /* @__PURE__ */ React.createElement(Panel, { kicker: "", title: "Diz como é o teu dia", onClose }, /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-24" }, /* @__PURE__ */ React.createElement("div", { className: "relative" }, /* @__PURE__ */ React.createElement("textarea", { id: "ask-text", autoFocus: !ctx.askText, value: q, onChange: (e) => setQ(e.target.value), rows: 3, placeholder: "Quem vai, quando, de onde e o que querem fazer", className: "mt-4 w-full rounded-[20px] bg-[#151A21] border border-[#38BDF8]/60 p-4 text-[17px] leading-snug text-white outline-none focus:border-[#38BDF8] placeholder:text-white/35", style: { resize: "none", paddingRight: SR ? 62 : 16, display: "block" } }), /* @__PURE__ */ React.createElement(Mic, { onText: setQ, ctx })), !ok && /* @__PURE__ */ React.createElement("div", { className: "mt-3 flex flex-col gap-2" }, EXS.map((e) => /* @__PURE__ */ React.createElement("button", { key: e, onClick: () => setQ(e), className: card + " text-left px-4 py-3 text-[14px] text-white/80 leading-snug" }, e))), p && /* @__PURE__ */ React.createElement("div", { className: "anim-fade", key: p.d + p.act }, /* @__PURE__ */ React.createElement("div", { className: "mt-3 flex flex-wrap gap-2" }, chips.map(([l, i, g]) => /* @__PURE__ */ React.createElement("span", { key: l, className: `h-8 px-3 rounded-full inline-flex items-center gap-1.5 text-[12.5px] font-semibold ${g ? "bg-[#0F2A3A] text-[#7dd3fc]" : "bg-white/[.06] text-white/60"}` }, /* @__PURE__ */ React.createElement(Ic, { n: i, s: 14 }), l))), !p.inF ? /* @__PURE__ */ React.createElement("div", { className: card + " p-4 mt-5 text-[14px] text-white/80" }, "Ainda não há previsão para ", dFull(p.d), ". O roteiro abaixo conta com tempo normal.") : s != null && /* @__PURE__ */ React.createElement("div", { className: card + " p-4 mt-5 flex items-start gap-4" }, /* @__PURE__ */ React.createElement("span", { className: "mono font-bold text-[30px] leading-none px-2.5 py-2 rounded-xl text-[#07131A]", style: { background: B.lvl(s)[1] } }, s), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[22px] leading-tight" }, verdict(p.act, plan.q).join(" ")), /* @__PURE__ */ React.createElement("div", { className: "text-[13px] text-white/65 mt-1 leading-snug" }, plan.q.fs.filter((f) => !["luz", "noite"].includes(f.k)).slice(0, 2).map((f) => f.t).join(". "), "."))), s != null && s < 45 && (alt || bestD && bestD.s > s + 15) && /* @__PURE__ */ React.createElement("div", { className: "mt-2.5 flex flex-col gap-2" }, bestD && bestD.s > s + 15 && bestD.s >= 30 && /* @__PURE__ */ React.createElement("button", { onClick: () => setQ(q.replace(/\s*$/, "") + ", dia " + new Date(bestD.d0).getDate() + " " + MS[new Date(bestD.d0).getMonth()]), className: "rounded-[18px] border border-[#38BDF8]/50 px-4 py-3 text-left text-[14px]" }, /* @__PURE__ */ React.createElement("b", { className: "text-[#38BDF8]" }, "Muda para ", dFull(bestD.d0)), /* @__PURE__ */ React.createElement("span", { className: "text-white/65" }, ", índice ", bestD.s)), alt && /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openAskAct(alt, p, setQ), className: "rounded-[18px] border border-[#F59E0B]/50 px-4 py-3 text-left text-[14px]" }, /* @__PURE__ */ React.createElement("b", { className: "text-[#F59E0B]" }, B.ACT[alt.a].q, " nesse dia"), /* @__PURE__ */ React.createElement("span", { className: "text-white/65" }, ", índice ", alt.s))), /* @__PURE__ */ React.createElement("h3", { className: "serif text-[24px] mt-8" }, "O teu dia"), /* @__PURE__ */ React.createElement("ol", { className: "mt-3 relative" }, plan.L.map((l, i) => /* @__PURE__ */ React.createElement("li", { key: i, className: "flex gap-3.5 pb-5 relative" }, /* @__PURE__ */ React.createElement("span", { className: "mono text-[13px] font-bold w-[46px] flex-none pt-2" }, B.hm(l.t)), /* @__PURE__ */ React.createElement("span", { className: "relative flex-none" }, /* @__PURE__ */ React.createElement("span", { className: "w-9 h-9 rounded-full bg-[#0F2A3A] text-[#38BDF8] grid place-items-center" }, /* @__PURE__ */ React.createElement(Ic, { n: l.i, s: 17 })), i < plan.L.length - 1 && /* @__PURE__ */ React.createElement("i", { className: "absolute left-1/2 top-10 w-px bg-[#262F3A]", style: { height: "calc(100% + 2px)" } })), /* @__PURE__ */ React.createElement("span", { className: "pt-1" }, /* @__PURE__ */ React.createElement("b", { className: "block text-[15px] leading-tight" }, l.n), /* @__PURE__ */ React.createElement("span", { className: "text-[13px] text-white/60" }, l.d))))), plan.bag.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h3", { className: "serif text-[24px] mt-3" }, "Leva"), /* @__PURE__ */ React.createElement("ul", { className: "mt-2 space-y-1.5 text-[14px] text-white/80" }, plan.bag.map((b) => /* @__PURE__ */ React.createElement("li", { key: b, className: "flex gap-2.5" }, /* @__PURE__ */ React.createElement("span", { className: "text-[#2DD4BF] pt-0.5" }, /* @__PURE__ */ React.createElement(Ic, { n: "check", s: 15 })), b)))), quote && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h3", { className: "serif text-[24px] mt-8" }, "Quanto custa"), /* @__PURE__ */ React.createElement(Quote, { q: quote }), p.max && quote.t > p.max && /* @__PURE__ */ React.createElement("p", { className: "text-[13.5px] text-[#F59E0B] mt-2 leading-snug" }, "Passa ", eur0(quote.t - p.max), " do teu limite.", ppl.some((x) => x.aula) ? ` Sem aulas fica em ${eur0(B.quote(ppl.map((x) => ({ ...x, aula: false }))).t)}.` : "")), /* @__PURE__ */ React.createElement("div", { className: "mt-7 flex gap-2" }, isSki ? /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "flex-1 !h-12", onClick: () => {
    onClose();
    ctx.startBook({ d: B.iso(p.d), P: ppl });
  } }, "Continuar para a reserva") : /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "flex-1 !h-12", onClick: () => {
    onClose();
    ctx.openTwin(plan.q ? plan.q.mid.ms : null);
  } }, "Ver esse momento em 3D"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", className: "!h-12", onClick: () => sharePlan(p, plan, ctx) }, "Enviar")), /* @__PURE__ */ React.createElement("div", { className: "mt-1 flex gap-5" }, /* @__PURE__ */ React.createElement("button", { onClick: () => planIcs(p, plan), className: "h-11 text-[14px] font-bold text-[#38BDF8] flex items-center gap-1.5" }, /* @__PURE__ */ React.createElement(Ic, { n: "calendar", s: 16 }), "Pôr no calendário"), plan.rid && p.inF && /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("access", { id: plan.rid, ms: plan.L[0].t + HR }), className: "h-11 text-[14px] font-bold text-[#38BDF8] flex items-center gap-1.5" }, /* @__PURE__ */ React.createElement(Ic, { n: "car", s: 16 }), "Ver o caminho")), /* @__PURE__ */ React.createElement("p", { className: "text-[12px] text-white/45 mt-4 leading-relaxed" }, "Tempos de viagem sem trânsito. Confirma o estado oficial das estradas antes de sair. ", srcTxt(F), "."))));
}
const Quote = ({ q }) => /* @__PURE__ */ React.createElement("div", { className: card + " divide-y divide-white/[.07] mt-3" }, q.L.map((l) => /* @__PURE__ */ React.createElement("div", { key: l.k, className: "flex justify-between gap-3 px-4 py-3 text-[14px]" }, /* @__PURE__ */ React.createElement("span", { className: "text-white/80" }, l.q, " × ", l.l), /* @__PURE__ */ React.createElement("b", { className: "mono whitespace-nowrap" }, eur0(l.t)))), /* @__PURE__ */ React.createElement("div", { className: "flex justify-between px-4 py-3.5 font-bold" }, /* @__PURE__ */ React.createElement("span", null, "Total"), /* @__PURE__ */ React.createElement("span", { className: "mono text-[20px]" }, eur0(q.t))));
const newP = (age, x) => ({ id: B.rid(5), nm: "", age, lvl: age < 18 ? "ini" : "med", mod: "ski", rent: true, aula: false, ...x });
function BookTab({ ctx }) {
  const net = useNet();
  const { F } = ctx;
  const now = useNow(3e4);
  const dr = ctx.draft || {};
  const ds = useMemo(() => [...Array(15)].map((_, i) => B.addDays(B.day0(Date.now()), i)).filter((d2) => d2 > B.day0(Date.now())), [B.day0(now)]);
  const okD = (d2) => B.canBook(d2, now) && !net.dayOf(B.iso(d2)).closed;
  const [d, setD] = useState(() => dr.d && okD(B.fromIso(dr.d)) ? dr.d : B.iso(ds.find(okD) || ds[0]));
  const [P, setP] = useState(() => dr.P || [newP(30)]);
  const [slot, setSlot] = useState("10:00");
  const [open, setOpen] = useState(null);
  const [done, setDone] = useState(null);
  useEffect(() => {
    if (ctx.draft) {
      if (ctx.draft.d) {
        const q2 = B.fromIso(ctx.draft.d);
        if (okD(q2)) setD(ctx.draft.d);
        else ctx.actions.toast(q2 <= B.addDays(B.day0(now), 1) ? "Reservas fecham às 09:00 da véspera" : "Esse dia ainda não aceita reservas");
      }
      if (ctx.draft.P) setP(ctx.draft.P);
      ctx.setDraft(null);
    }
  }, [ctx.draft]);
  const q = B.quote(P), G = B.lessonGroups(P);
  const cap = net.cap(d), used = net.used(d), left = Math.max(0, cap - used);
  const val = P.filter((p) => p.age >= 4);
  const minor = P.filter((p) => p.age < 18).length, adults = P.length - minor;
  const up = (id, x) => setP((a) => a.map((p) => p.id === id ? { ...p, ...x } : p));
  const sc = B.fromIso(d) <= F.t1 ? B.day(F, "ski", B.fromIso(d), ctx.resort) : null;
  const tooMany = val.length > left;
  const stRef = useRef(null);
  useEffect(() => {
    const e = stRef.current && stRef.current.querySelector("[aria-pressed=true]");
    if (e) stRef.current.scrollTo({ left: e.offsetLeft - 150, behavior: "smooth" });
  }, [d]);
  const go = () => {
    const bid = B.rid(6), ps = val.map((p, i) => ({ id: bid + i, bid, d, nm: p.nm || (p.age < 12 ? "Criança" : p.age < 18 ? "Jovem" : "Adulto") + " " + (i + 1), age: p.age, kind: p.rent ? "Pack equipamento + passe" : "Passe diário", mod: p.mod, rent: p.rent, aula: p.aula ? slot : null, key: B.rid(10) }));
    net.put("bk", bid, { d, a: val.filter((p) => p.age >= 12).length, c: val.filter((p) => p.age < 12).length, r: val.filter((p) => p.rent).length, l: G.g.length, lp: val.filter((p) => p.aula).length, s: slot, t: q.t, at: Date.now(), st: "ok", k: ps.map((p) => p.key), u: [] });
    ctx.setTix((t) => [...ps, ...t]);
    ctx.track("purchase");
    buzz([15, 40, 15]);
    setDone({ bid, n: ps.length, d });
  };
  if (done) return /* @__PURE__ */ React.createElement("div", { className: "px-5 py-14 text-center anim-fade" }, /* @__PURE__ */ React.createElement("div", { className: "w-20 h-20 rounded-full bg-[#2DD4BF] text-[#04251a] grid place-items-center mx-auto anim-pop" }, /* @__PURE__ */ React.createElement(Ic, { n: "check", s: 38 })), /* @__PURE__ */ React.createElement("h2", { className: "serif text-[38px] leading-none mt-6" }, "Está marcado."), /* @__PURE__ */ React.createElement("p", { className: "text-[15px] text-white/70 mt-3" }, dFull(B.fromIso(done.d)), ", ", done.n, " ", done.n === 1 ? "pessoa" : "pessoas", ". Referência ", /* @__PURE__ */ React.createElement("b", { className: "mono text-white" }, done.bid), "."), /* @__PURE__ */ React.createElement(DemoNote, { className: "mt-3 max-w-[310px] mx-auto" }), /* @__PURE__ */ React.createElement("p", { className: "text-[13.5px] text-white/55 mt-2 max-w-[310px] mx-auto leading-snug" }, "Ainda não foi cobrado nada. Se a estância fechar nesse dia, o passe volta à carteira e escolhes outra data."), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "mt-7 !h-12 !px-8", onClick: () => ctx.goPasses() }, "Ver os passes"));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-h-0 scroll pb-6" }, /* @__PURE__ */ React.createElement("div", { className: "pcol" }, /* @__PURE__ */ React.createElement("h3", { className: "serif text-[24px] px-5 mt-3" }, "Que dia"), /* @__PURE__ */ React.createElement("div", { ref: stRef, className: "relative flex gap-2 overflow-x-auto scroll px-5 mt-3" }, ds.map((x) => {
    const k = B.iso(x), c = net.dayOf(k).closed, ok = okD(x), on = k === d, u = net.used(k) / net.cap(k), s = x + 16 * HR <= F.t1 ? B.day(F, "ski", x, ctx.resort) : null;
    return /* @__PURE__ */ React.createElement("button", { key: k, disabled: !ok, onClick: () => {
      buzz(6);
      setD(k);
    }, "aria-pressed": on, className: `flex-none w-[66px] rounded-[18px] pt-2.5 pb-2 text-center border snap-start disabled:opacity-40 ${on ? "bg-[#38BDF8] border-[#38BDF8] text-[#07131A]" : "bg-[#151A21] border-[#262F3A]"}` }, /* @__PURE__ */ React.createElement("span", { className: "block text-[11.5px]" }, DW[new Date(x).getDay()]), /* @__PURE__ */ React.createElement("b", { className: "mono text-[22px] leading-tight block" }, new Date(x).getDate()), /* @__PURE__ */ React.createElement("span", { className: "mx-2.5 mt-1 h-1.5 rounded-full block overflow-hidden", style: { background: on ? "#07131a33" : "#262F3A" } }, /* @__PURE__ */ React.createElement("i", { className: "block h-full rounded-full", style: { width: Math.max(3, u * 100) + "%", background: u > 0.85 ? "#F59E0B" : on ? "#07131A" : "#2DD4BF" } })), /* @__PURE__ */ React.createElement("span", { className: "block mono text-[10.5px] mt-1.5 opacity-75" }, c ? "fechado" : !ok || !s ? "—" : s.mid.base < 4 && !ctx.resort.open ? "sem neve" : "índice " + s.s));
  })), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-3 flex items-baseline justify-between text-[13.5px]" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", { className: "mono text-[17px]" }, num(left)), " ", /* @__PURE__ */ React.createElement("span", { className: "text-white/65" }, "lugares livres de ", cap)), /* @__PURE__ */ React.createElement("span", { className: "text-white/50 text-[12.5px]" }, "fecha ", dLbl(B.deadline(B.fromIso(d))) === "Hoje" ? "hoje" : dFull(B.deadline(B.fromIso(d))), " às 09:00")), sc && sc.s < 30 && /* @__PURE__ */ React.createElement("div", { className: "mx-5 mt-3 rounded-[18px] px-4 py-3 text-[13.5px] leading-snug border border-[#F59E0B]/40 text-white/85", style: { background: "#F59E0B14" } }, sc.worst.t, ". Podes reservar na mesma: se a estância não abrir, o passe fica válido até ", new Date(B.validUntil(now)).toLocaleDateString("pt-PT", { month: "long", year: "numeric" }), "."), /* @__PURE__ */ React.createElement("h3", { className: "serif text-[24px] px-5 mt-8" }, "Quem vem"), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-3 flex flex-col gap-2.5" }, P.map((p, i) => {
    const ex = open === p.id, bad = p.age < 4;
    return /* @__PURE__ */ React.createElement("div", { key: p.id, className: card + " " + (bad ? "!border-[#f87171]/60" : "") }, /* @__PURE__ */ React.createElement("button", { onClick: () => setOpen(ex ? null : p.id), "aria-expanded": ex, className: "w-full p-4 flex items-center gap-3.5 text-left" }, /* @__PURE__ */ React.createElement("span", { className: "mono font-bold text-[17px] w-12 h-12 rounded-full grid place-items-center flex-none", style: { background: p.age < 12 ? "#F59E0B" : "#0F2A3A", color: p.age < 12 ? "#07131A" : "#7dd3fc" } }, p.age), /* @__PURE__ */ React.createElement("span", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("b", { className: "block text-[15px] leading-tight" }, p.nm || (p.age < 12 ? "Criança" : p.age < 18 ? "Jovem" : "Adulto")), /* @__PURE__ */ React.createElement("span", { className: "block text-[12.5px] text-white/60 mt-0.5" }, bad ? "Idade mínima: 4 anos" : [p.mod === "ski" ? "Ski" : "Snowboard", p.rent ? "aluga material" : "material próprio", p.aula ? "com aula" : null].filter(Boolean).join(", "))), /* @__PURE__ */ React.createElement("b", { className: "mono text-[15px]" }, bad ? "—" : eur0(B.quote([p]).t))), ex && /* @__PURE__ */ React.createElement("div", { className: "px-4 pb-4 anim-fade" }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 items-end" }, /* @__PURE__ */ React.createElement("label", { className: "flex-1 text-[12px] text-white/55" }, "Nome", /* @__PURE__ */ React.createElement("input", { id: "nm-" + p.id, value: p.nm, maxLength: 24, onChange: (e) => up(p.id, { nm: e.target.value }), placeholder: "Opcional", className: "mt-1 w-full h-11 rounded-xl bg-white/[.07] border border-[#262F3A] px-3 text-[16px] text-white outline-none focus:border-[#38BDF8]" })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "text-[12px] text-white/55" }, "Idade"), /* @__PURE__ */ React.createElement("div", { className: "flex items-center mt-1 h-11 rounded-xl bg-white/[.07] border border-[#262F3A]" }, /* @__PURE__ */ React.createElement("button", { "aria-label": "Menos", onClick: () => up(p.id, { age: Math.max(1, p.age - 1) }), className: "w-11 h-11 text-[20px]" }, "−"), /* @__PURE__ */ React.createElement("b", { className: "mono w-8 text-center" }, p.age), /* @__PURE__ */ React.createElement("button", { "aria-label": "Mais", onClick: () => up(p.id, { age: Math.min(90, p.age + 1) }), className: "w-11 h-11 text-[20px]" }, "+")))), [["Modalidade", "mod", [["ski", "Ski"], ["snow", "Snowboard"]]], ["Nível", "lvl", [["ini", "1.ª vez"], ["med", "Já desci"], ["exp", "Experiente"]]], ["Material", "rent", [[true, "Alugar"], [false, "Tenho"]]], ["Aula de 55 min", "aula", [[false, "Não"], [true, "Sim, +55 €"]]]].map(([l, k, o]) => /* @__PURE__ */ React.createElement("div", { key: k, className: "mt-3 flex items-center justify-between gap-3" }, /* @__PURE__ */ React.createElement("span", { className: "text-[13px] text-white/65" }, l), /* @__PURE__ */ React.createElement("span", { className: "flex rounded-xl bg-white/[.06] p-1" }, o.map(([v, t]) => /* @__PURE__ */ React.createElement("button", { key: t, "aria-pressed": p[k] === v, onClick: () => up(p.id, { [k]: v }), className: `h-9 px-3 rounded-[9px] text-[12.5px] font-bold ${p[k] === v ? "bg-[#F4F7FA] text-[#07131A]" : "text-white/65"}` }, t))))), P.length > 1 && /* @__PURE__ */ React.createElement("button", { onClick: () => {
      setP((a) => a.filter((z) => z.id !== p.id));
      setOpen(null);
    }, className: "mt-4 h-10 text-[13px] font-bold text-[#f87171] flex items-center gap-1.5" }, /* @__PURE__ */ React.createElement(Ic, { n: "trash", s: 15 }), "Remover")));
  }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, [["Adulto", 30], ["Criança", 8]].map(([l, a]) => /* @__PURE__ */ React.createElement("button", { key: l, onClick: () => {
    const n = newP(a, P[0] ? { rent: P[0].rent, mod: P[0].mod } : {});
    setP((x) => [...x, n]);
    if (a < 18) setOpen(n.id);
    buzz(8);
  }, className: "flex-1 h-12 rounded-[18px] border border-dashed border-[#3a4756] text-[14px] font-bold flex items-center justify-center gap-2" }, /* @__PURE__ */ React.createElement(Ic, { n: "plus", s: 15 }), l)))), G.g.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h3", { className: "serif text-[24px] px-5 mt-8" }, G.g.length === 1 ? "Uma aula" : G.g.length + " aulas"), /* @__PURE__ */ React.createElement("p", { className: "px-5 text-[13.5px] text-white/65 mt-1.5 leading-snug" }, G.why.length ? "Separámos pelas regras da escola: " + G.why.join("; ") + "." : "Todos juntos no mesmo grupo."), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-3 flex flex-col gap-2" }, G.g.map((g, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: card + " px-4 py-3 flex items-center gap-3 text-[14px]" }, /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8]" }, /* @__PURE__ */ React.createElement(Ic, { n: "teacher", s: 18 })), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, g.m.map((p) => p.nm || p.age + " anos").join(", ")), /* @__PURE__ */ React.createElement("span", { className: "text-white/55 text-[12.5px]" }, g.mod === "ski" ? "Ski" : "Snowboard")))), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-3 flex gap-1.5" }, B.RULE.slots.map((s) => /* @__PURE__ */ React.createElement("button", { key: s, "aria-pressed": slot === s, onClick: () => setSlot(s), className: `flex-1 h-11 rounded-xl mono text-[13px] font-bold ${slot === s ? "bg-[#F4F7FA] text-[#07131A]" : "bg-[#151A21] border border-[#262F3A]"}` }, s)))), (minor > 0 || P.some((p) => p.age < 4)) && /* @__PURE__ */ React.createElement("ul", { className: "px-5 mt-6 space-y-2 text-[13.5px] text-white/70" }, P.some((p) => p.age < 12) && /* @__PURE__ */ React.createElement("li", { className: "flex gap-2.5" }, /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8] pt-0.5" }, /* @__PURE__ */ React.createElement(Ic, { n: "info", s: 15 })), "Capacete obrigatório até aos 12 anos, incluído no aluguer."), minor > 0 && adults === 0 && /* @__PURE__ */ React.createElement("li", { className: "flex gap-2.5" }, /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8] pt-0.5" }, /* @__PURE__ */ React.createElement(Ic, { n: "info", s: 15 })), "Menores podem ter até 2 acompanhantes, só até ao edifício principal.")), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-8" }, /* @__PURE__ */ React.createElement(Quote, { q }), /* @__PURE__ */ React.createElement("p", { className: "text-[12px] text-white/45 mt-3 leading-snug" }, "Tabela oficial da estância, 2026/27. O passe inclui pistas, meios mecânicos e seguro de acidente.")))), /* @__PURE__ */ React.createElement("div", { className: "px-5 pt-3 pb-3 border-t border-[#262F3A] bg-[#0B0E11] flex items-center gap-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/55" }, dFull(B.fromIso(d)), ", ", val.length, " ", val.length === 1 ? "pessoa" : "pessoas"), /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[24px] leading-none mt-0.5" }, eur0(q.t))), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "!px-7 !h-12", disabled: !val.length || tooMany || !okD(B.fromIso(d)), onClick: go }, tooMany ? "Sem lugar" : "Reservar")));
}
function TixList({ ctx, onNew }) {
  const net = useNet();
  const now = useNow(1e3);
  const T = ctx.tix;
  const [re, setRe] = useState(null);
  const today = B.iso(now);
  if (!T.length) return /* @__PURE__ */ React.createElement("div", { className: card + " p-8 text-center mt-4" }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[26px] leading-tight" }, "Ainda não tens passes"), /* @__PURE__ */ React.createElement("p", { className: "text-[14px] text-white/60 mt-2" }, "Reserva em menos de um minuto, sem email nem telefone."), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: onNew, className: "mt-5" }, "Reservar um dia"));
  const by = {};
  T.forEach((p) => (by[p.bid] = by[p.bid] || []).push(p));
  return /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-6 mt-3 pb-10" }, Object.keys(by).map((bid) => {
    const L = by[bid], b = net.bk[bid] || { d: L[0].d, u: [] };
    const dy = net.dayOf(b.d), cl = !!dy.closed, past = b.d < today;
    const days = B.days(ctx.F).filter((x) => B.canBook(x, now) && B.iso(x) !== b.d && !net.dayOf(B.iso(x)).closed).map((x) => B.day(ctx.F, "ski", x, { open: true })).filter(Boolean).sort((x, y) => y.s - x.s).slice(0, 3);
    return /* @__PURE__ */ React.createElement("section", { key: bid }, /* @__PURE__ */ React.createElement("div", { className: "flex items-end justify-between" }, /* @__PURE__ */ React.createElement("h3", { className: "serif text-[26px] leading-none" }, dFull(B.fromIso(b.d))), /* @__PURE__ */ React.createElement("span", { className: "mono text-[12px] text-white/50" }, bid)), cl && /* @__PURE__ */ React.createElement("div", { className: "mt-3 rounded-[20px] p-4 border border-[#F59E0B]/50", style: { background: "#F59E0B14" } }, /* @__PURE__ */ React.createElement("b", { className: "text-[15px]" }, "A estância fechou neste dia", dy.why ? " por " + ({ Neve: "falta de neve" }[dy.why] || dy.why.toLowerCase()) : "", "."), /* @__PURE__ */ React.createElement("p", { className: "text-[13.5px] text-white/75 mt-1 leading-snug" }, "Os teus passes voltaram à carteira e valem até ", new Date(B.validUntil(now)).toLocaleDateString("pt-PT", { month: "long", year: "numeric" }), ". Melhores dias a seguir:"), /* @__PURE__ */ React.createElement(Rebook, { days, net, bid, b, ctx })), !cl && /* @__PURE__ */ React.createElement("div", { className: "flex gap-3 overflow-x-auto scroll -mx-5 px-5 mt-3 snap-x snap-mandatory" }, L.map((p) => /* @__PURE__ */ React.createElement(LiveTix, { key: p.id, p, b, now, past, used: (b.u || []).includes(p.key), one: L.length === 1 }))), !cl && !past && !(b.u || []).length && /* @__PURE__ */ React.createElement(React.Fragment, null, re === bid ? /* @__PURE__ */ React.createElement("div", { className: "mt-3" }, /* @__PURE__ */ React.createElement(Rebook, { days, net, bid, b, ctx, done: () => setRe(null) })) : /* @__PURE__ */ React.createElement("button", { onClick: () => setRe(bid), disabled: !B.canBook(B.fromIso(b.d), now), className: "mt-3 h-11 text-[14px] font-bold text-[#38BDF8] disabled:text-white/35" }, B.canBook(B.fromIso(b.d), now) ? "Mudar de dia" : "A data já não pode ser alterada")));
  }));
}
function Rebook({ days, net, bid, b, ctx, done }) {
  if (!days.length) return /* @__PURE__ */ React.createElement("p", { className: "text-[13.5px] text-white/60 mt-3" }, "Sem dias disponíveis na previsão. Volta a ver amanhã.");
  return /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-3" }, days.map((r) => /* @__PURE__ */ React.createElement("button", { key: r.d0, onClick: () => {
    const k = B.iso(r.d0);
    if (net.cap(k) - net.used(k) < b.a + b.c) {
      ctx.actions.toast("Sem lugares nesse dia");
      return;
    }
    net.put("bk", bid, { ...b, d: k, mv: (b.mv || 0) + 1 });
    ctx.actions.toast("Mudado para " + dFull(r.d0));
    buzz([15, 30]);
    done && done();
  }, className: "flex-1 rounded-[16px] bg-[#F4F7FA] text-[#07131A] py-2.5 text-center" }, /* @__PURE__ */ React.createElement("b", { className: "block text-[14px]" }, DW[new Date(r.d0).getDay()], " ", new Date(r.d0).getDate()), /* @__PURE__ */ React.createElement("span", { className: "block text-[11.5px] opacity-70" }, "tempo ", r.s), /* @__PURE__ */ React.createElement("span", { className: "block text-[11.5px] opacity-70" }, "neve ", Math.round(r.mid.base), " cm"))));
}
function LiveTix({ p, b, now, past, used, one }) {
  const code = B.live(p.key, now), left = 30 - Math.floor(now / 1e3) % 30;
  const off = past || used;
  return /* @__PURE__ */ React.createElement("article", { className: "flex-none snap-center rounded-[28px] overflow-hidden relative", style: { width: one ? "100%" : "86%", maxWidth: 380, background: off ? "#1c232c" : "linear-gradient(160deg,#0C6E9C,#0ea5e9 60%,#38BDF8)" } }, /* @__PURE__ */ React.createElement("div", { className: "p-5 text-white" }, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-start gap-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "serif text-[28px] leading-none" }, p.nm), /* @__PURE__ */ React.createElement("div", { className: "text-[13px] opacity-85 mt-1.5" }, p.age, " anos, ", p.mod === "ski" ? "ski" : "snowboard")), /* @__PURE__ */ React.createElement("span", { className: "mono text-[11px] font-bold px-2 py-1 rounded-md bg-[#07131A] text-white" }, used ? "USADO" : past ? "PASSADO" : dFull(B.fromIso(b.d)).toUpperCase())), /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex gap-4 items-center" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-[18px] p-3 relative", style: { filter: off ? "grayscale(1) opacity(.35)" : "none" } }, /* @__PURE__ */ React.createElement(QR, { text: "E360|" + p.id + "|" + code, size: 126 })), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[21px] leading-none whitespace-nowrap" }, code), /* @__PURE__ */ React.createElement("div", { className: "mt-3 h-1.5 rounded-full bg-black/25 overflow-hidden" }, /* @__PURE__ */ React.createElement("i", { className: "block h-full bg-white rounded-full", style: { width: left / 30 * 100 + "%", transition: "width 1s linear" } })), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] opacity-85 mt-2 leading-snug" }, "O código muda a cada 30 s. Uma captura de ecrã não entra.")))), /* @__PURE__ */ React.createElement("div", { className: "px-5 py-3.5 bg-black/20 text-[13px] text-white/90 flex flex-wrap gap-x-4 gap-y-1" }, DEMO && /* @__PURE__ */ React.createElement("b", { className: "text-[#07131A] bg-[#F59E0B] rounded px-1.5" }, "Demonstração"), /* @__PURE__ */ React.createElement("span", null, p.kind), p.aula && /* @__PURE__ */ React.createElement("span", null, "Aula às ", p.aula), p.rent && p.age < 12 && /* @__PURE__ */ React.createElement("span", null, "Capacete incluído")));
}
function TimeBar({ ctx }) {
  const { F, tms, setTms } = ctx;
  const [play, setPlay] = useState(false);
  const cur = useRef(tms);
  cur.current = tms;
  const t0 = Math.max(F.t0, Math.floor(Date.now() / HR) * HR), t1 = F.t1 - HR;
  const [sim, setSim] = useState(null);
  const o = useMemo(() => ({ ...B.twin(F, tms), ...sim ? SIMS[sim].o : null }), [F, tms, sim]);
  const ev = useMemo(() => B.events(F), [F]);
  useEffect(() => {
    const w = ctx.worldRef.current;
    w && w.setTwin(o);
  }, [o]);
  useEffect(() => {
    if (!play) return;
    let r, l = performance.now(), acc = 0;
    const f = (t) => {
      const dt = t - l;
      l = t;
      acc += dt;
      if (acc > 32) {
        let n = cur.current + acc * HR / 520;
        acc = 0;
        if (n >= t1) {
          n = t1;
          setPlay(false);
        }
        setTms(n);
      }
      r = requestAnimationFrame(f);
    };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, [play]);
  const jump = (ms) => {
    setPlay(false);
    const a = cur.current, b = ms, s = performance.now();
    const f = () => {
      const k = Math.min(1, (performance.now() - s) / 900), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      setTms(a + (b - a) * e);
      if (k < 1) requestAnimationFrame(f);
    };
    f();
  };
  const strip = useMemo(() => {
    const n = 96;
    return [...Array(n)].map((_, i) => {
      const ms = t0 + (t1 - t0) * i / (n - 1), q = B.at(F, ms);
      const li = B.sm(-8, 8, q.el);
      const c = q.sn > 0.05 ? "#F4F7FA" : q.P > 0.15 ? "#5b7fa8" : `rgb(${Math.round(16 + li * (q.cc > 70 ? 120 : 56))},${Math.round(24 + li * (q.cc > 70 ? 132 : 150))},${Math.round(38 + li * (q.cc > 70 ? 142 : 200))})`;
      return c;
    });
  }, [F]);
  const txt = o.inC > 0.55 ? "Torre dentro da nuvem" : o.sn > 0.05 ? "Neva na Torre" : o.rain > 0.15 ? "Chuva na serra" : o.sea > 0.45 ? "Mar de nuvens nos vales" : o.el < -6 ? o.cc < 30 ? "Noite limpa" : "Noite com nuvens" : o.cc < 20 ? "Céu limpo" : o.cc < 70 ? "Algumas nuvens" : "Céu encoberto";
  const st0 = (v, k) => /* @__PURE__ */ React.createElement("span", { key: k, className: "whitespace-nowrap" }, /* @__PURE__ */ React.createElement("b", { className: "mono text-[14.5px]" }, v), " ", /* @__PURE__ */ React.createElement("span", { className: "text-[12px] text-white/55" }, k));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "absolute left-3.5 top-[66px] z-20 pointer-events-none" }, /* @__PURE__ */ React.createElement("div", { className: "serif leading-[.95]", style: { fontSize: 46, textShadow: "0 2px 18px rgba(0,0,0,.6)" } }, B.hm(Math.round(tms / 6e5) * 6e5)), /* @__PURE__ */ React.createElement("div", { className: "text-[14.5px] font-bold", style: { textShadow: "0 1px 10px rgba(0,0,0,.85)" } }, dFull(tms), ". ", sim ? SIMS[sim].n : txt), sim && /* @__PURE__ */ React.createElement("span", { className: "mono text-[11px] font-bold inline-block mt-1.5 px-2 py-1 rounded-md bg-[#F59E0B] text-[#07131A]" }, "SIMULAÇÃO")), /* @__PURE__ */ React.createElement("div", { className: "timebar absolute left-2 right-2 bottom-2 z-30 rounded-[24px] pl-3 pr-3.5 pt-3 pb-3 anim-up", style: { background: "rgba(11,14,17,.94)", border: "1px solid #262F3A" } }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1 flex justify-between gap-2 pl-1" }, [st0(Math.round(o.T) + "°", "Torre"), st0(Math.round(o.g), "km/h"), st0(o.vis < 1 ? "<1" : Math.round(o.vis), "km vista"), st0(Math.round(o.base), "cm neve")]), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setPlay(false);
    ctx.closeTwin();
  }, "aria-label": "Sair da máquina do tempo", className: "w-9 h-9 rounded-full bg-white/10 grid place-items-center flex-none" }, /* @__PURE__ */ React.createElement(Ic, { n: "x", s: 14 }))), /* @__PURE__ */ React.createElement("div", { className: "mt-1.5 flex items-center gap-3" }, /* @__PURE__ */ React.createElement("button", { onClick: () => {
    if (!play && tms >= t1 - HR) setTms(t0);
    setPlay((p) => !p);
  }, "aria-label": play ? "Pausa" : "Reproduzir", className: "w-11 h-11 rounded-full bg-[#38BDF8] text-[#07131A] grid place-items-center flex-none" }, /* @__PURE__ */ React.createElement(Ic, { n: play ? "pause" : "play", s: 17 })), /* @__PURE__ */ React.createElement("div", { className: "flex-1 relative h-11 flex items-center" }, /* @__PURE__ */ React.createElement("div", { className: "absolute inset-x-0 h-6 rounded-md overflow-hidden flex" }, strip.map((c, i) => /* @__PURE__ */ React.createElement("i", { key: i, className: "flex-1", style: { background: c } }))), /* @__PURE__ */ React.createElement("input", { id: "twin-time", type: "range", min: t0, max: t1, step: HR / 6, value: tms, "aria-label": "Hora", onChange: (e) => {
    setPlay(false);
    setTms(+e.target.value);
  }, className: "trange relative w-full" }))), /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5 overflow-x-auto scroll mt-1 -mx-1 px-1" }, ev.map((e) => /* @__PURE__ */ React.createElement("button", { key: e.l, onClick: () => {
    setSim(null);
    jump(e.ms);
  }, className: "flex-none h-9 px-3 rounded-full bg-white/[.08] text-[12.5px] font-semibold flex items-center gap-1.5" }, /* @__PURE__ */ React.createElement(Ic, { n: e.k, s: 14 }), e.l, /* @__PURE__ */ React.createElement("span", { className: "mono text-[11px] text-white/50" }, DW[new Date(e.ms).getDay()], " ", hh(e.ms)))), Object.keys(SIMS).map((k) => /* @__PURE__ */ React.createElement("button", { key: k, "aria-pressed": sim === k, onClick: () => {
    setPlay(false);
    setSim(sim === k ? null : k);
  }, className: `flex-none h-9 px-3 rounded-full text-[12.5px] font-semibold flex items-center gap-1.5 border ${sim === k ? "bg-[#F59E0B] text-[#07131A] border-[#F59E0B]" : "border-[#F59E0B]/50 text-[#F59E0B]"}` }, /* @__PURE__ */ React.createElement(Ic, { n: SIMS[k].i, s: 14 }), "Simular ", SIMS[k].n.toLowerCase())))));
}
const SIMS = { nuvens: { n: "Mar de nuvens", i: "cloud", o: { sea: 0.98, seaAlt: 1420, cc: 6, inC: 0, vis: 60, sn: 0, rain: 0, P: 0, c9: 95, c85: 90 } }, nevao: { n: "Nevão", i: "snow", o: { sn: 2.4, rain: 0, cc: 100, inC: 0.12, vis: 4, line: 1050, base: 48, T: -5, g: 46, w: 22, sea: 0 } }, branca: { n: "Serra branca", i: "mountain", o: { line: 1120, base: 62, cc: 8, inC: 0, vis: 70, sn: 0, rain: 0, T: -4, g: 18, sea: 0 } } };
const FAR = [["Serra da Lousã", -8.183, 40.087, 1205], ["Picoto da Cebola", -7.836, 40.178, 1418], ["Caramulinho", -8.202, 40.549, 1076], ["Montemuro", -8, 40.966, 1381], ["Marofa", -6.987, 40.866, 977], ["Serra da Malcata", -7.04, 40.28, 1075], ["Pico Jálama", -6.76, 40.29, 1492], ["Peña de Francia", -6.17, 40.513, 1727], ["Candelario", -5.74, 40.33, 2401], ["Gredos (Almanzor)", -5.298, 40.246, 2592], ["Gardunha", -7.52, 40.085, 1227], ["Monsanto", -7.115, 40.039, 758], ["São Mamede", -7.36, 39.315, 1027], ["Penhas Douradas", -7.592, 40.4045, 1500], ["Cântaro Magro", -7.5985, 40.335, 1928], ["Guarda", -7.267, 40.538, 1056], ["Covilhã", -7.504, 40.281, 700], ["Seia", -7.701, 40.418, 530], ["Viseu", -7.914, 40.657, 480], ["Castelo Branco", -7.491, 39.822, 470], ["Fundão", -7.501, 40.14, 500], ["Belmonte", -7.35, 40.359, 600]];
const CARD = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
function Horizon({ ctx, onClose }) {
  const cv = useRef(null);
  const { F } = ctx;
  const obsR = useRef(null);
  const [cam, setCam] = useState(false), [pit, setPit] = useState(0), [obs, setObs] = useState(null);
  obsR.current = obs;
  const pts = useMemo(() => {
    const ob = obsR.current, O = ob ? [ob.lo, ob.la] : TORRE_LL, [ox, oz] = ob ? E.proj(ob.lo, ob.la) : [0, 0], oa = ob ? ob.a + 2 : 2e3;
    const src = ob ? FAR.concat([["Torre", TORRE_LL[0], TORRE_LL[1], 1993]]) : FAR;
    return src.map(([n, lo, la, a]) => {
      const [x0, z0] = E.proj(lo, la), x = x0 - ox, z = z0 - oz, d = hav([lo, la], O), az2 = (Math.atan2(x, -z) * 57.29578 + 360) % 360, drop = d * d / (2 * 6371 * 1.15) * 1e3;
      return { n, a, d, az: az2, el: Math.atan((a - drop - oa) / (d * 1e3)) * 57.29578, town: /^(Guarda|Covilhã|Seia|Viseu|Castelo|Fundão|Belmonte)/.test(n) };
    }).filter((p) => {
      if (p.d <= 0.3) return false;
      const W = window.SERRA_DEM;
      if (!ob || !W || !W.at) return true;
      const S = Math.sin(p.az / 57.29578), C = -Math.cos(p.az / 57.29578), kx = E.proj(E.LON0 + 1, E.LAT0)[0], ky = E.proj(E.LON0, E.LAT0 + 1)[1];
      for (let d = 0.4; d < Math.min(60, p.d - 0.6); d += 0.3) {
        const X = ox + S * d, Z = oz + C * d;
        if (X < -61 || X > 69 || Z < -69 || Z > 47) break;
        if (Math.atan((W.at(E.LON0 + X / kx, E.LAT0 + Z / ky) - d * d / 14.65 - oa) / (d * 1e3)) * 57.29578 > p.el + 0.2) return false;
      }
      return true;
    });
  }, [obsR.current]);
  const d0 = useMemo(() => {
    const t = B.day0(Date.now());
    return Date.now() > B.sunTimes(t).set ? B.addDays(t, 1) : t;
  }, []);
  const [di, setDi] = useState(0);
  const day = B.addDays(d0, di);
  const st = B.sunTimes(day);
  const [mins, setMins] = useState(() => Math.round((st.rise - day) / 6e4) + 25);
  const ms = day + mins * 6e4;
  const o = B.twin(F, ms);
  const [az, setAz] = useState(() => B.sunPos(st.rise).az - 8);
  const [sel, setSel] = useState(null);
  const drag = useRef(null), v = useRef(0), azR = useRef(az);
  azR.current = az;
  const [gyro, setGyro] = useState(false);
  const DEM = window.SERRA_DEM;
  const prof = useMemo(() => {
    const w = ctx.worldRef.current;
    if (DEM) {
      const N2 = 1440, kx = E.proj(E.LON0 + 1, E.LAT0)[0], ky = E.proj(E.LON0, E.LAT0 + 1)[1];
      return [[0.25, 1.6], [1.6, 5.5], [5.5, 13], [13, 30], [30, 60]].map(([r0, r1], b) => {
        const q = new Float32Array(N2), n = [16, 30, 44, 60, 64][b];
        for (let i = 0; i < N2; i++) {
          const a = i / N2 * Math.PI * 2, s = Math.sin(a), c = -Math.cos(a);
          let m = -30;
          for (let k = 0; k <= n; k++) {
            const r = r0 + (r1 - r0) * k / n, X = s * r, Z = c * r;
            if (X < -61 || X > 69 || Z < -69 || Z > 47) break;
            const e = Math.atan((DEM.at(E.LON0 + X / kx, E.LAT0 + Z / ky) - r * r / 14.65 - 2003) / (r * 1e3)) * 57.29578;
            if (e > m) m = e;
          }
          q[i] = b === 0 ? Math.min(m, -3.4) : m;
        }
        return q;
      });
    }
    const bands = [[0.4, 2.2, -4.4], [2.2, 6.5, -2.5], [6.5, 14, -1.95], [14, 33, -1.5]], N = 720;
    if (!w || !w.altKm) return bands.map(() => new Float32Array(N).fill(-12));
    return bands.map(([r0, r1, top], b) => {
      const q = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const a = i / N * Math.PI * 2, s = Math.sin(a), c = -Math.cos(a);
        let m = -30;
        for (let k = 0; k <= 18; k++) {
          const r = r0 + (r1 - r0) * k / 18;
          const e = Math.atan((w.altKm(s * r, c * r) - r * r / 14.65 - 2e3) / (r * 1e3)) * 57.29578;
          if (e > m) m = e;
        }
        q[i] = m;
      }
      const z = new Float32Array(N), W = b ? 7 : 12;
      let hi = -30;
      for (let i = 0; i < N; i++) {
        let t = 0;
        for (let k = -W; k <= W; k++) t += q[(i + k + N) % N];
        z[i] = t / (2 * W + 1);
        hi = Math.max(hi, z[i]);
      }
      for (let i = 0; i < N; i++) z[i] = top + (z[i] - hi) * (b ? 0.75 : 0.5);
      return z;
    });
  }, [ctx.wReady, DEM]);
  const [box, setBox] = useState([390, 500]);
  useEffect(() => {
    const c = cv.current;
    const ro = new ResizeObserver(() => setBox([c.clientWidth, c.clientHeight]));
    ro.observe(c);
    return () => ro.disconnect();
  }, []);
  const vis = o.inC > 0.6 ? 0.3 : o.vis;
  const seen = pts.filter((p) => p.d <= vis && !p.town).sort((a, b) => b.d - a.d);
  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const x = c.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
    const W = c.clientWidth, H2 = c.clientHeight;
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H2 * dpr)) {
      c.width = W * dpr;
      c.height = H2 * dpr;
    }
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const fov = cam ? 52 : W > 700 ? 110 : 66, ppd = W / fov, V = 30, hy = H2 * 0.66;
    if (cam) x.clearRect(0, 0, W, H2);
    const sx = (a) => {
      let d = (a - az + 540) % 360 - 180;
      return W / 2 + d * ppd;
    };
    const ey = (e) => cam ? H2 / 2 + (pit - e) * ppd : e > 1.5 ? hy - 1.5 * V - (e - 1.5) * 5.4 : hy - Math.max(-14, e) * V * (e < -1.5 ? 0.62 : 1) - (e < -1.5 ? 1.5 * V * 0.38 * -1 : 0);
    const li = B.sm(-10, 8, o.el), lo = 1 - B.sm(2, 20, Math.abs(o.el)), g = Math.min(1, o.cc / 100 * 0.75 + o.inC), mixc = (a, b, k) => a.map((q, i) => q + (b[i] - q) * k), rgb = (a) => "rgb(" + a.map(Math.round).join(",") + ")";
    let s0 = mixc([5, 8, 18], [52, 104, 172], li), s1 = mixc(mixc([18, 30, 62], [150, 186, 226], li), [214, 120, 120], lo * (li > 0.05 ? 1 : 0.3) * 0.8), s2 = mixc(mixc([32, 46, 84], [222, 234, 246], li), [250, 176, 110], lo * (li > 0.05 ? 1 : 0.4));
    const gr = mixc([16, 20, 26], [176, 186, 194], li);
    s0 = mixc(s0, gr, g * 0.8);
    s1 = mixc(s1, gr, g * 0.8);
    s2 = mixc(s2, gr, g * 0.75);
    const G = x.createLinearGradient(0, 0, 0, hy + 20);
    G.addColorStop(0, rgb(s0));
    G.addColorStop(0.62, rgb(s1));
    G.addColorStop(1, rgb(s2));
    x.fillStyle = G;
    if (!cam) x.fillRect(0, 0, W, H2);
    if (!cam && o.el < -6) {
      let r = 7;
      const rn = () => {
        r = r * 16807 % 2147483647;
        return r / 2147483647;
      };
      x.fillStyle = "#fff";
      const al = B.sm(-6, -13, o.el) * (1 - g);
      for (let i = 0; i < 420; i++) {
        const a = rn() * 360, y = rn() * hy, q = rn();
        const px = sx(a);
        if (px > 0 && px < W) {
          x.globalAlpha = al * (0.25 + 0.75 * q);
          x.fillRect(px, y, q > 0.93 ? 2 : 1.2, q > 0.93 ? 2 : 1.2);
        }
      }
      x.globalAlpha = 1;
    }
    x.fillStyle = "rgba(255,226,170,.75)";
    for (let h = 0; h < 24; h += 0.5) {
      const p = B.sunPos(day + h * HR);
      if (p.el < -1) continue;
      const px = sx(p.az), py = ey(p.el);
      if (px < -10 || px > W + 10) continue;
      x.beginPath();
      x.arc(px, py, h % 1 ? 1.2 : 2.2, 0, 7);
      x.fill();
      if (!(h % 1)) {
        x.font = '600 10px "JetBrains Mono",monospace';
        x.fillText(h + "h", px + 5, py - 5);
      }
    }
    const orb = (p, c1, r) => {
      const px = sx(p.az), py = ey(p.el);
      if (p.el < -1.2 || px < -140 || px > W + 140) return;
      const q = x.createRadialGradient(px, py, 0, px, py, r * 8);
      q.addColorStop(0, c1);
      q.addColorStop(0.12, c1.replace("1)", ".75)"));
      q.addColorStop(1, c1.replace("1)", "0)"));
      x.globalAlpha = 1 - g * 0.75;
      x.fillStyle = q;
      x.fillRect(px - r * 8, py - r * 8, r * 16, r * 16);
      x.beginPath();
      x.arc(px, py, r, 0, 7);
      x.fillStyle = c1;
      x.fill();
      x.globalAlpha = 1;
    };
    if (cam) {
      x.strokeStyle = "rgba(255,255,255,.45)";
      x.lineWidth = 1;
      x.setLineDash([3, 5]);
      x.beginPath();
      x.moveTo(0, ey(0));
      x.lineTo(W, ey(0));
      x.stroke();
      x.setLineDash([]);
    }
    if (o.el < 4 && !cam) orb({ az: o.maz, el: o.mel }, "rgba(226,234,255,1)", 8);
    orb({ az: o.az, el: o.el }, "rgba(255,226,160,1)", 12);
    if (!cam) {
      const hz = s2;
      const fade = (d) => Math.max(0, Math.min(1, d / Math.max(8, vis * 1.05)));
      const dark = mixc([10, 14, 24], [58, 82, 112], li);
      const far = (lo2, hi2, dd) => {
        x.beginPath();
        x.moveTo(0, H2);
        for (let px = 0; px <= W; px += 2) {
          const a = (az + (px - W / 2) / ppd + 720) % 360;
          let e = -1.36;
          pts.forEach((p) => {
            if (p.town || p.d < (DEM ? 58 : 34) || p.d < lo2 || p.d >= hi2) return;
            let dz = Math.abs((a - p.az + 540) % 360 - 180);
            const wd = Math.max(2.2, 540 / p.d);
            const nz = 0.82 + 0.18 * E.fbm(a * 0.9, p.d);
            const q = -1.42 + (p.el + 1.42) * Math.exp(-(dz / wd) * (dz / wd) * 0.9) * nz;
            if (q > e) e = q;
          });
          e += 0.05 * (E.fbm(a * 1.7, dd) - 0.5);
          x.lineTo(px, ey(e));
        }
        x.lineTo(W, H2);
        x.closePath();
        x.fillStyle = rgb(mixc(dark, hz, Math.min(0.93, 0.34 + fade(dd) * 0.62)));
        x.fill();
      };
      far(120, 999, 150);
      far(66, 120, 90);
      far(34, 66, 48);
      (DEM ? [4, 3, 2, 1, 0] : [3, 2, 1, 0]).forEach((b) => {
        const NN = DEM ? 1440 : 720, d = [1, 3.2, 8, 22, 44][b];
        x.beginPath();
        x.moveTo(0, H2);
        for (let px = 0; px <= W; px += 2) {
          const a = (az + (px - W / 2) / ppd + 720) % 360, q = a / 360 * NN, i = Math.floor(q), f = q - i, e = prof[b][i % NN] * (1 - f) + prof[b][(i + 1) % NN] * f + (DEM ? [0.5, 0.12, 0.03, 0.01, 0] : [1.5, 0.7, 0.3, 0.16])[b] * (E.fbm(a * [0.8, 1.3, 1.9, 2.6, 3][b], b * 7) - 0.5) + (b < (DEM ? 1 : 2) ? 0.22 * (E.fbm(a * 5, b * 3) - 0.5) : 0);
          x.lineTo(px, ey(e));
        }
        x.lineTo(W, H2);
        x.closePath();
        const snow = o.base > 5 && b < 2;
        const cc = snow ? mixc([44, 54, 76], [226, 236, 248], li) : mixc([12, 15, 22], [[66, 68, 62], [70, 80, 74], [72, 92, 100], [84, 108, 130], [96, 122, 146]][b], li);
        const c1 = mixc(cc, hz, Math.min(0.95, fade(d) * 0.75 + [0.02, 0.1, 0.26, 0.42, 0.56][b])), lg = x.createLinearGradient(0, ey([-3.4, -1.2, -1, -0.9, -0.9][b]), 0, ey([-12, -7, -5, -3.6, -2.6][b]));
        lg.addColorStop(0, rgb(c1));
        lg.addColorStop(1, rgb(mixc(c1, b ? hz : [8, 11, 14], b ? 0.28 : 0.72)));
        x.fillStyle = lg;
        x.fill();
      });
      if (o.sea > 0.15) {
        const q = x.createLinearGradient(0, ey(-1), 0, ey(-7));
        q.addColorStop(0, "rgba(255,255,255,0)");
        q.addColorStop(0.35, `rgba(${mixc([70, 80, 104], [255, 255, 255], li).map(Math.round)},${0.9 * o.sea})`);
        q.addColorStop(1, `rgba(${mixc([70, 80, 104], [240, 244, 250], li).map(Math.round)},${o.sea})`);
        x.fillStyle = q;
        x.fillRect(0, ey(-1), W, H2);
      }
      if (o.inC > 0.05) {
        x.fillStyle = `rgba(${gr.map(Math.round)},${o.inC * 0.9})`;
        x.fillRect(0, 0, W, H2);
      }
    }
    x.textAlign = "center";
    for (let a = 0; a < 360; a += 15) {
      const px = sx(a);
      if (px < -20 || px > W + 20) continue;
      const m = a % 45 === 0;
      x.fillStyle = m ? "#fff" : "rgba(255,255,255,.5)";
      x.fillRect(px - 0.5, H2 - 34, 1, m ? 10 : 6);
      if (m) {
        x.font = '700 13px "Inter Tight",sans-serif';
        x.fillText(CARD[a / 45], px, H2 - 10);
      } else {
        x.font = '500 10px "JetBrains Mono",monospace';
        x.fillText(a + "°", px, H2 - 12);
      }
    }
    x.textAlign = "left";
  }, [az, o.ms, prof, F, box, cam, pit]);
  const L = useMemo(() => {
    const [W, H2] = box, fov = cam ? 52 : W > 700 ? 110 : 66, ppd = W / fov, hy = H2 * 0.66;
    const rows = [-99, -99, -99, -99, -99];
    return pts.map((p) => ({ p, x: W / 2 + ((p.az - az + 540) % 360 - 180) * ppd })).filter((q) => q.x > -60 && q.x < W + 60).sort((a, b) => a.x - b.x).map((q) => {
      const w = q.p.n.length * 6.9 + 16;
      let r = rows.findIndex((e2) => q.x - w / 2 > e2 + 6);
      if (r < 0) return null;
      rows[r] = q.x + w / 2;
      const e = q.p.d < 34 && !cam ? -1.6 : q.p.el;
      const y = cam ? H2 / 2 + (pit - e) * ppd : hy - e * 30;
      return { ...q, w, r, y, top: cam ? Math.min(y - 14, Math.max(250, Math.min(H2 - 40, H2 / 2 + pit * ppd)) - 84 - r * 38) : hy - 74 - r * 36 };
    }).filter(Boolean);
  }, [az, box, pts, cam, pit]);
  const inertia = () => {
    if (Math.abs(v.current) < 0.04) return;
    v.current *= 0.94;
    setAz((a) => (a - v.current + 360) % 360);
    requestAnimationFrame(inertia);
  };
  const dn = (e) => {
    drag.current = { x: e.clientX, m: 0 };
    v.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  }, mv = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    d.x = e.clientX;
    d.m += Math.abs(dx);
    const k = (box[0] > 700 ? 110 : 66) / box[0];
    v.current = dx * k;
    if (cam) {
      off.current -= dx * 52 / box[0];
      v.current = 0;
    }
    setAz((a) => (a - dx * k + 360) % 360);
  }, up = () => {
    if (drag.current) {
      drag.current = null;
      inertia();
    }
  };
  useEffect(() => {
    if (!gyro) return;
    let got = false;
    const f = (e) => {
      const h = e.webkitCompassHeading != null ? e.webkitCompassHeading : e.absolute && e.alpha != null ? 360 - e.alpha : null;
      if (h == null) return;
      got = true;
      if (e.beta != null && Math.abs(e.gamma || 0) < 60) setPit((p) => p + (Math.max(-60, Math.min(60, e.beta - 90)) - p) * 0.25);
      const h2 = (h + off.current + 360) % 360;
      setAz((a) => {
        const d = (h2 - a + 540) % 360 - 180;
        return (a + d * 0.25 + 360) % 360;
      });
    };
    window.addEventListener("deviceorientationabsolute", f);
    window.addEventListener("deviceorientation", f);
    const t = setTimeout(() => {
      if (!got) {
        setGyro(false);
        ctx.actions.toast("Bússola indisponível neste dispositivo");
      }
    }, 1800);
    return () => {
      clearTimeout(t);
      window.removeEventListener("deviceorientationabsolute", f);
      window.removeEventListener("deviceorientation", f);
    };
  }, [gyro]);
  const vid = useRef(null), str = useRef(null), off = useRef(0);
  const canC = DEMO && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && "ontouchstart" in window;
  const stopC = () => {
    if (str.current) str.current.getTracks().forEach((t) => t.stop());
    str.current = null;
    setCam(false);
    setObs(null);
    off.current = 0;
  };
  useEffect(() => () => {
    if (str.current) str.current.getTracks().forEach((t) => t.stop());
  }, []);
  const startC = async () => {
    if (cam) {
      stopC();
      setGyro(false);
      return;
    }
    try {
      if (typeof DeviceOrientationEvent !== "undefined" && DeviceOrientationEvent.requestPermission) {
        await DeviceOrientationEvent.requestPermission().catch(() => {
        });
      }
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 } }, audio: false });
      str.current = s;
      setCam(true);
      setDi(0);
      setMins(Math.round((Date.now() - B.day0(Date.now())) / 6e4));
      setGyro(true);
      setTimeout(() => {
        if (vid.current) {
          vid.current.srcObject = s;
          vid.current.play().catch(() => {
          });
        }
      }, 30);
      if (navigator.geolocation) navigator.geolocation.getCurrentPosition((p) => {
        const lo = p.coords.longitude, la = p.coords.latitude, d = hav([lo, la], TORRE_LL);
        if (d < 45 && d > 0.4) setObs({ lo, la, a: DEM && DEM.at ? DEM.at(lo, la) : p.coords.altitude || 1200 });
      }, () => {
      }, { timeout: 9e3, maximumAge: 6e4 });
    } catch (e) {
      ctx.actions.toast(e && e.name === "NotAllowedError" ? "Autoriza a câmara para veres os nomes por cima da paisagem" : "Câmara indisponível neste dispositivo");
    }
  };
  const canG = typeof DeviceOrientationEvent !== "undefined" && "ontouchstart" in window && !window.claude;
  const startG = async () => {
    try {
      if (DeviceOrientationEvent.requestPermission) {
        const r = await DeviceOrientationEvent.requestPermission();
        if (r !== "granted") return;
      }
      setGyro((g) => !g);
    } catch (e) {
    }
  };
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-[66] flex flex-col bg-[#0B0E11] panel-in" }, /* @__PURE__ */ React.createElement("div", { className: "relative flex-1 min-h-0 overflow-hidden" }, cam && /* @__PURE__ */ React.createElement("video", { ref: vid, playsInline: true, muted: true, autoPlay: true, className: "absolute inset-0 w-full h-full", style: { objectFit: "cover" } }), /* @__PURE__ */ React.createElement("canvas", { ref: cv, tabIndex: 0, "aria-label": "Horizonte visto da Torre, arrasta para rodar", onKeyDown: (e) => {
    if (e.key === "ArrowLeft") setAz((a) => (a + 355) % 360);
    if (e.key === "ArrowRight") setAz((a) => (a + 5) % 360);
  }, onPointerDown: dn, onPointerMove: mv, onPointerUp: up, onPointerCancel: up, className: "absolute inset-0 w-full h-full", style: { touchAction: "none", cursor: "grab" } }), L.map(({ p, x, w, y, top }) => {
    const ok = p.d <= vis, on = sel && sel.n === p.n;
    return /* @__PURE__ */ React.createElement("button", { key: p.n, onClick: () => setSel(on ? null : p), className: "absolute text-center", style: { left: x - w / 2, top, width: w, opacity: ok ? 1 : 0.42 } }, /* @__PURE__ */ React.createElement("span", { className: "block text-[12.5px] font-bold whitespace-nowrap leading-none", style: { textShadow: "0 1px 6px #000c", color: on ? "#F59E0B" : "#fff" } }, p.n), /* @__PURE__ */ React.createElement("span", { className: "block mono text-[10.5px] leading-none mt-1 text-white/80 whitespace-nowrap", style: { textShadow: "0 1px 5px #000c" } }, ok ? Math.round(p.d) + " km" : "fora de vista"), /* @__PURE__ */ React.createElement("i", { className: "absolute left-1/2 w-px bg-white/45", style: { top: 30, height: Math.max(0, y - top - 32) } }));
  }), /* @__PURE__ */ React.createElement("div", { className: "absolute top-0 inset-x-0 safe-top px-4 flex items-start gap-3 pointer-events-none" }, /* @__PURE__ */ React.createElement("button", { onClick: onClose, "aria-label": "Voltar", className: "pointer-events-auto w-11 h-11 rounded-full bg-[#0B0E11]/70 grid place-items-center flex-none" }, /* @__PURE__ */ React.createElement(Ic, { n: "arrowL", s: 18 })), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("h2", { className: "serif text-[26px] leading-none", style: { textShadow: "0 1px 14px #000a" } }, cam ? "Que serra é aquela?" : "Horizonte da Torre"), /* @__PURE__ */ React.createElement("p", { className: "text-[13.5px] mt-1.5", style: { textShadow: "0 1px 8px #000c" } }, cam ? obs ? "Nomes calculados a partir de onde estás. Arrasta para acertar." : "Como se estivesses na Torre. Arrasta para acertar a bússola." : o.inC > 0.6 ? "Dentro da nuvem: não se vê nada" : seen.length ? "Vê-se até " + Math.round(vis) + " km. A mais longe: " + seen[0].n : "Vê-se até " + Math.round(vis) + " km")), canC && /* @__PURE__ */ React.createElement("button", { onClick: startC, "aria-label": cam ? "Fechar a câmara" : "Ver na câmara", "aria-pressed": cam, className: `pointer-events-auto w-11 h-11 rounded-full grid place-items-center flex-none ${cam ? "bg-[#38BDF8] text-[#07131A]" : "bg-[#0B0E11]/70"}` }, /* @__PURE__ */ React.createElement(Ic, { n: "camera", s: 19 })), canG && !cam && /* @__PURE__ */ React.createElement("button", { onClick: startG, "aria-label": "Apontar o telemóvel", className: `pointer-events-auto w-11 h-11 rounded-full grid place-items-center flex-none ${gyro ? "bg-[#38BDF8] text-[#07131A]" : "bg-[#0B0E11]/70"}` }, /* @__PURE__ */ React.createElement(Ic, { n: "compass", s: 19 })))), /* @__PURE__ */ React.createElement("div", { className: "px-5 pt-4 safe-bot pb-5 bg-[#0B0E11] border-t border-[#262F3A]" }, sel ? /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3 pb-3 anim-fade" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("b", { className: "text-[17px]" }, sel.n), /* @__PURE__ */ React.createElement("div", { className: "text-[13.5px] text-white/65" }, num(sel.a), " m, a ", Math.round(sel.d), " km para ", ["norte", "nordeste", "este", "sudeste", "sul", "sudoeste", "oeste", "noroeste"][Math.round(sel.az / 45) % 8], ". ", sel.d <= vis ? "Visível a esta hora." : "Precisas de " + Math.round(sel.d) + " km de visibilidade.")), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", onClick: () => {
    const b = B.days(F).map((d) => B.day(F, "vista", d)).filter(Boolean).find((r) => r.hs.some((h) => h.vis >= sel.d && h.el > 0 && h.inC < 0.4));
    if (b) {
      const h = b.hs.find((h2) => h2.vis >= sel.d && h2.el > 0 && h2.inC < 0.4);
      setDi(Math.round((b.d0 - d0) / B.D));
      setMins((h.ms - b.d0) / 6e4);
      setAz(sel.az);
    } else ctx.actions.toast("Sem visibilidade para " + sel.n + " nos próximos dias");
  } }, "Quando se vê?")) : null, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("button", { "aria-label": "Dia anterior", disabled: di <= 0, onClick: () => setDi((d) => d - 1), className: "w-11 h-11 grid place-items-center disabled:opacity-25" }, /* @__PURE__ */ React.createElement(Ic, { n: "arrowL", s: 18 })), /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement("b", { className: "mono text-[22px] leading-none" }, B.hm(ms)), /* @__PURE__ */ React.createElement("span", { className: "block text-[13px] text-white/60 mt-1" }, dFull(day))), /* @__PURE__ */ React.createElement("button", { "aria-label": "Dia seguinte", disabled: day + 2 * B.D > F.t1, onClick: () => setDi((d) => d + 1), className: "w-11 h-11 grid place-items-center disabled:opacity-25" }, /* @__PURE__ */ React.createElement(Ic, { n: "arrowR", s: 18 }))), /* @__PURE__ */ React.createElement("input", { id: "hz-time", type: "range", min: 0, max: 1435, step: 5, value: mins, "aria-label": "Hora do dia", onChange: (e) => setMins(+e.target.value), className: "trange plain w-full mt-1" }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-2" }, [["Nascer do sol", st.rise + 15 * 6e4, "sunrise"], ["Pôr do sol", st.set - 15 * 6e4, "sunrise"], ["Noite", st.dark + 30 * 6e4, "star"]].map(([l, t, i]) => /* @__PURE__ */ React.createElement("button", { key: l, onClick: () => {
    setMins(Math.round((t - day) / 6e4));
    setAz(l === "Noite" ? B.moonPos(t).az : B.sunPos(t).az);
  }, className: "flex-auto h-11 px-2 rounded-xl bg-white/[.07] text-[12.5px] font-bold whitespace-nowrap flex items-center justify-center gap-1" }, /* @__PURE__ */ React.createElement(Ic, { n: i, s: 14 }), l))), /* @__PURE__ */ React.createElement("p", { className: "text-[11.5px] text-white/45 mt-3" }, "Direções, distâncias e sol calculados para a Torre. ", DEM ? "Serras até 60 km com relevo real, ampliado na vertical; mais longe, silhueta aproximada." : "Silhuetas aproximadas, com o relevo ampliado na vertical.")));
}
const HOL = ["1-1", "4-25", "5-1", "6-10", "8-15", "10-5", "11-1", "12-1", "12-8", "12-25"];
function OpCenter({ ctx }) {
  const net = useNet();
  const { F } = ctx;
  const now = useNow(5e3);
  const [code, setCode] = useState("");
  const [res, setRes] = useState(null);
  const [cl, setCl] = useState(null);
  const ds = [...Array(14)].map((_, i) => B.addDays(B.day0(now), i));
  const bks = Object.values(net.bk).filter(Boolean);
  const os = net.dy._estado || {};
  const row = (d) => {
    const k = B.iso(d), b = bks.filter((x) => x.d === k && x.st !== "cred");
    const dt = new Date(d), wd = dt.getDay(), hol = HOL.includes(dt.getMonth() + 1 + "-" + dt.getDate()), va = dt.getMonth() === 11 && dt.getDate() >= 19 || dt.getMonth() === 0 && dt.getDate() <= 3;
    const sk = B.day(F, "ski", d, ctx.resort), vs = B.day(F, "vista", d);
    const cal = hol ? 0.9 : wd === 6 ? 1 : wd === 0 ? 0.85 : wd === 5 ? 0.55 : 0.35;
    const dem = sk ? Math.round(100 * Math.min(1, cal + (va ? 0.22 : 0)) * (0.25 + 0.75 * Math.max(sk.s, vs ? vs.s * 0.6 : 0) / 100)) : null;
    return { d, k, n: b.reduce((s, x) => s + x.a + x.c, 0), r: b.reduce((s, x) => s + (x.r || 0), 0), l: b.reduce((s, x) => s + (x.l || 0), 0), t: b.reduce((s, x) => s + (x.t || 0), 0), in_: b.reduce((s, x) => s + (x.u || []).length, 0), dem, sk };
  };
  const R = ds.map(row);
  const T = R.reduce((s, r) => ({ n: s.n + r.n, t: s.t + r.t, l: s.l + r.l }), { n: 0, t: 0, l: 0 });
  const o = B.snowOutlook(F, now);
  const chk = () => {
    const c = code.toUpperCase().replace(/[^A-Z2-9]/g, "");
    const f = c.slice(0, 3) + "-" + c.slice(3, 6);
    for (const id in net.bk) {
      const b = net.bk[id];
      for (const k of b.k || []) {
        if ([0, 3e4].some((q) => B.live(k, Date.now() - q) === f)) {
          const td = B.iso(Date.now());
          if ((b.u || []).includes(k)) {
            setRes([0, "Já entrou", "Reserva " + id]);
            return;
          }
          if (b.d !== td) {
            setRes([0, "Passe para " + dFull(B.fromIso(b.d)), "Hoje é " + dFull(Date.now())]);
            return;
          }
          if (net.dayOf(b.d).closed) {
            setRes([0, "Dia encerrado", "Reserva " + id]);
            return;
          }
          net.put("bk", id, { ...b, u: [...b.u || [], k] });
          setRes([1, "Pode entrar", "Reserva " + id]);
          setCode("");
          buzz(25);
          return;
        }
      }
    }
    setRes([0, "Código inválido ou expirado", "Pede para abrir a app de novo"]);
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "mt-5 grid grid-cols-3 gap-2" }, [[num(T.n), "pessoas em 14 dias"], [num(T.t) + " €", "reservado"], [T.l, "aulas a dar"]].map(([v, k]) => /* @__PURE__ */ React.createElement("div", { key: k, className: card + " p-3.5" }, /* @__PURE__ */ React.createElement("div", { className: "mono font-bold text-[20px] leading-none whitespace-nowrap" }, v), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-white/55 mt-1.5 leading-tight" }, k)))), net.can ? /* @__PURE__ */ React.createElement("div", { className: card + " p-4 mt-3 flex gap-4 items-center" }, net.code ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-[14px] p-2.5 flex-none" }, /* @__PURE__ */ React.createElement(QR, { text: window.location.origin + "/estrela360#ligar-" + net.code, size: 104 })), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("b", { className: "text-[16px] leading-tight block" }, net.peers ? net.peers + (net.peers === 1 ? " aparelho ligado" : " aparelhos ligados") : net.mode === "shared" ? "À espera de um telemóvel" : "A ligar"), /* @__PURE__ */ React.createElement("p", { className: "text-[13px] text-white/60 mt-1 leading-snug" }, "Aponta a câmara do telemóvel ao código. O que reservares lá aparece aqui na hora."), /* @__PURE__ */ React.createElement("button", { onClick: () => net.unlink(), className: "h-9 text-[13px] font-bold text-white/60" }, "Desligar"))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("b", { className: "text-[16px]" }, "Ligar um telemóvel"), /* @__PURE__ */ React.createElement("p", { className: "text-[13px] text-white/60 mt-1 leading-snug" }, "Vê as reservas chegarem em tempo real.")), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", onClick: () => net.link(B.rid(6)) }, "Mostrar código"))) : /* @__PURE__ */ React.createElement("p", { className: "text-[12.5px] text-white/50 mt-2.5" }, net.mode === "shared" ? "Reservas ligadas em tempo real entre dispositivos." : "Reservas guardadas neste dispositivo."), /* @__PURE__ */ React.createElement(H3, { k: "", t: "Estado da estância" }), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, [[true, "Aberta"], [false, "Fechada"]].map(([v, l]) => /* @__PURE__ */ React.createElement("button", { key: l, "aria-pressed": os.open === true === v, onClick: () => net.put("dy", "_estado", { open: v, at: Date.now() }), className: `flex-1 h-12 rounded-[16px] font-bold text-[15px] ${os.open === true === v ? v ? "bg-[#2DD4BF] text-[#07131A]" : "bg-[#F4F7FA] text-[#07131A]" : "bg-[#151A21] border border-[#262F3A] text-white/65"}` }, l))), /* @__PURE__ */ React.createElement(H3, { k: "", t: "Próximos 14 dias" }), /* @__PURE__ */ React.createElement("div", { className: card + " divide-y divide-white/[.07]" }, R.map((r) => {
    const c = net.dayOf(r.k), cap = net.cap(r.k), ex = cl === r.k;
    return /* @__PURE__ */ React.createElement("div", { key: r.k, "data-day": r.k, style: { transition: "background .6s" } }, /* @__PURE__ */ React.createElement("button", { onClick: () => setCl(ex ? null : r.k), "aria-expanded": ex, className: "w-full px-4 py-3 flex items-center gap-3 text-left" }, /* @__PURE__ */ React.createElement("span", { className: "w-[52px] text-[13.5px] font-bold" }, DW[new Date(r.d).getDay()], " ", new Date(r.d).getDate()), /* @__PURE__ */ React.createElement("span", { className: "flex-1" }, /* @__PURE__ */ React.createElement("span", { className: "block h-2 rounded-full bg-[#262F3A] overflow-hidden relative" }, /* @__PURE__ */ React.createElement("i", { className: "absolute inset-y-0 left-0 rounded-full bg-[#38BDF8]", style: { width: Math.min(100, r.n / cap * 100) + "%" } })), /* @__PURE__ */ React.createElement("span", { className: "block text-[12px] text-white/55 mt-1.5" }, c.closed ? /* @__PURE__ */ React.createElement("b", { className: "text-[#F59E0B]" }, "Fechado", c.why ? ": " + c.why.toLowerCase() : "") : r.n + " de " + cap + (r.t ? ", " + num(r.t) + " €" : ""))), /* @__PURE__ */ React.createElement("span", { className: "text-right" }, /* @__PURE__ */ React.createElement("b", { className: "mono text-[15px]", style: { color: r.dem == null ? "#7c8894" : r.dem >= 60 ? "#F59E0B" : "#F4F7FA" } }, r.dem == null ? "—" : r.dem), /* @__PURE__ */ React.createElement("span", { className: "block text-[11px] text-white/45" }, "procura"))), ex && /* @__PURE__ */ React.createElement("div", { className: "px-4 pb-4 anim-fade" }, /* @__PURE__ */ React.createElement("div", { className: "text-[13.5px] text-white/70 leading-snug" }, r.r, " para levantar material, ", r.l, " aulas, ", r.in_, " já entraram.", r.sk ? ` Rajadas de ${Math.round(r.sk.mid.g)} km/h e ${Math.round(r.sk.mid.T)} °C.` : "", r.sk && r.sk.mid.g > 60 ? " Telecadeira em risco." : "", r.dem >= 60 ? " Reforça a receção e o aluguer." : ""), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-3" }, c.closed ? /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "flex-1", onClick: () => net.put("dy", r.k, { ...c, closed: false, why: null }) }, "Reabrir") : [/* @__PURE__ */ React.createElement("span", { key: "l", className: "text-[13px] text-white/60 self-center" }, "Fechar por"), ...["Vento", "Estrada", "Neve"].map((w) => /* @__PURE__ */ React.createElement(Btn, { key: w, kind: "ghost", className: "flex-1 !px-2 !text-[13px]", onClick: () => {
      net.put("dy", r.k, { ...c, closed: true, why: w, at: Date.now() });
      ctx.actions.toast(r.n ? r.n + " pessoas com passe devolvido à carteira" : "Dia fechado");
    } }, w))]), /* @__PURE__ */ React.createElement("button", { onClick: () => net.put("dy", r.k, { ...c, lift: c.lift === false }), className: "mt-3 h-10 text-[13px] font-bold text-[#38BDF8]" }, c.lift === false ? "Telecadeira volta a funcionar (lotação 750)" : "Sem telecadeira (lotação baixa para 400)")));
  })), /* @__PURE__ */ React.createElement("p", { className: "text-[12px] text-white/45 mt-2 leading-snug" }, "Procura: estimativa de 0 a 100 a partir do calendário, das férias e da previsão. Não usa histórico de vendas."), /* @__PURE__ */ React.createElement(H3, { k: "", t: "Entrada na pista" }), /* @__PURE__ */ React.createElement("div", { className: card + " p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ React.createElement("input", { id: "op-code", value: code, onChange: (e) => setCode(e.target.value.toUpperCase()), onKeyDown: (e) => e.key === "Enter" && chk(), placeholder: "ABC-123", autoCapitalize: "characters", autoComplete: "off", className: "flex-1 min-w-0 h-12 rounded-xl bg-white/[.07] border border-[#262F3A] px-4 mono text-[19px] text-white outline-none focus:border-[#38BDF8]" }), /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "!h-12", disabled: code.replace(/[^A-Z0-9]/g, "").length < 6, onClick: chk }, "Validar")), res && /* @__PURE__ */ React.createElement("div", { className: "mt-3 rounded-2xl px-4 py-3.5 flex items-center gap-3 anim-pop text-[#07131A]", style: { background: res[0] ? "#2DD4BF" : "#f87171" } }, /* @__PURE__ */ React.createElement(Ic, { n: res[0] ? "check" : "ban", s: 24 }), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", { className: "block text-[17px] leading-tight" }, res[1]), /* @__PURE__ */ React.createElement("span", { className: "text-[13px]" }, res[2])))), /* @__PURE__ */ React.createElement(H3, { k: "", t: "Produzir neve" }), /* @__PURE__ */ React.createElement("div", { className: card + " p-4 text-[14px] text-white/80 leading-relaxed" }, o.w.length ? o.w.slice(0, 5).map((w, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "flex justify-between gap-3 py-1.5" }, /* @__PURE__ */ React.createElement("span", null, dFull(w.from), ", ", hh(w.from), " até ", dFull(w.to), ", ", hh(w.to)), /* @__PURE__ */ React.createElement("b", { className: "mono whitespace-nowrap" }, w.h, " h · ", B.f1(w.min), "°"))) : "Sem janelas frias nos próximos dias.", /* @__PURE__ */ React.createElement("p", { className: "text-[12px] text-white/45 mt-2" }, "Horas com temperatura de bolbo húmido igual ou inferior a −2 °C.")));
}
const RD_ID = ["covilha", "seia", "manteigas"];
const deg = (t) => Math.round(t) + "°";
function Climb({ r, h = 196, pos, mini }) {
  const W = 350, T = mini ? 8 : 46, Bt = mini ? 6 : 46, x = (i) => 6 + i / 55 * (W - 12), y = (a) => h - Bt - (a - 450) / (2020 - 450) * (h - T - Bt), L = r.L;
  const line = L.map((p, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(p.a).toFixed(1)).join("");
  const z = r.zero, zy = y(Math.max(450, Math.min(2020, z)));
  const sea = r.x.sea > 0.4, sy = y(Math.max(500, Math.min(1950, r.tw.seaAlt)));
  const gid = "cl" + r.id + (mini ? "m" : "f");
  return /* @__PURE__ */ React.createElement("svg", { viewBox: `0 0 ${W} ${h}`, className: "w-full block", role: "img", "aria-label": "Perfil da subida por " + r.R.n + ": " + B.roadSay(r) }, /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("clipPath", { id: gid }, /* @__PURE__ */ React.createElement("path", { d: line + `L${x(55)} ${h}L${x(0)} ${h}Z` }))), /* @__PURE__ */ React.createElement("g", { clipPath: `url(#${gid})` }, /* @__PURE__ */ React.createElement("rect", { width: W, height: h, fill: "#222c37" }), z < 2e3 && /* @__PURE__ */ React.createElement("rect", { width: W, height: Math.max(0, zy), fill: "#7dd3fc", opacity: ".2" })), sea && !mini && /* @__PURE__ */ React.createElement("rect", { x: "0", y: sy - 7, width: W, height: "14", rx: "7", fill: "#fff", opacity: ".14" }), !mini && z < 2e3 && z > 520 && /* @__PURE__ */ React.createElement("g", null, /* @__PURE__ */ React.createElement("line", { x1: "0", x2: W, y1: zy, y2: zy, stroke: "#7dd3fc", strokeWidth: "1", strokeDasharray: "3 4", opacity: ".8" }), /* @__PURE__ */ React.createElement("text", { x: "6", y: zy - 6, fontSize: "11", fontWeight: "600", fill: "#7dd3fc", className: "mono" }, "0 °C aos ", num(Math.round(z / 50) * 50), " m")), r.S.map((s, i) => /* @__PURE__ */ React.createElement("path", { key: i, d: L.slice(s.s, Math.min(55, s.b + 1) + 1).map((p, k) => (k ? "L" : "M") + x(p.i).toFixed(1) + " " + y(p.a).toFixed(1)).join(""), fill: "none", stroke: B.RLV[s.lv][1], strokeWidth: mini ? 3.5 : 5, strokeLinecap: "round", strokeLinejoin: "round" })), !mini && r.R.m.filter((m) => m[2]).map((m, i, A) => {
    const X = x(m[0]), Y = y(L[m[0]].a), end = i === A.length - 1, st = i === 0;
    const cr = !st && !end && A[i + 1] && A[i + 1][0] - m[0] < 11 && i + 1 < A.length - 1, an = st ? "start" : end || cr ? "end" : "middle", dxx = cr ? 8 : 0;
    return /* @__PURE__ */ React.createElement("g", { key: m[1] }, /* @__PURE__ */ React.createElement("circle", { cx: X, cy: Y, r: "4.5", fill: "#0B0E11", stroke: "#F4F7FA", strokeWidth: "2" }), /* @__PURE__ */ React.createElement("text", { x: st ? 6 : end ? W - 1 : X + dxx, y: st ? Y + 21 : Y - 25, textAnchor: an, fontSize: "11.5", fontWeight: "600", fill: "#F4F7FA" }, m[1]), /* @__PURE__ */ React.createElement("text", { x: st ? 6 : end ? W - 1 : X + dxx, y: st ? Y + 36 : Y - 12, textAnchor: an, fontSize: "11", className: "mono", fill: "#9fb0c0" }, deg(L[m[0]].T)));
  }), pos != null && /* @__PURE__ */ React.createElement("circle", { cx: x(pos * 55), cy: y(L[Math.round(pos * 55)].a), r: "6", fill: "#fff", stroke: "#0B0E11", strokeWidth: "2.5" }));
}
const segTxt = (r, s) => {
  const R = r.R, A = R.m.filter((m) => m[0] <= s.s + 1).pop(), Z = R.m.find((m) => m[0] >= s.b - 1) || R.m[R.m.length - 1];
  return A === Z ? A[1] : A[1] + " → " + Z[1];
};
function RoadCard({ ctx, ms }) {
  const { F } = ctx;
  const rs = useMemo(() => RD_ID.map((id2) => B.road(F, id2, ms)), [F, ms]);
  const [id, setId] = useState(() => B.LS.g("road", "covilha"));
  const r = rs.find((q) => q.id === id) || rs[0];
  return /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-3" }, /* @__PURE__ */ React.createElement("div", { className: card + " overflow-hidden" }, /* @__PURE__ */ React.createElement("button", { onClick: () => ctx.openPanel("access", { id, ms }), className: "block w-full text-left px-4 pt-4" }, /* @__PURE__ */ React.createElement("span", { className: "flex items-start justify-between gap-3" }, /* @__PURE__ */ React.createElement("b", { className: "serif font-normal text-[24px] leading-[1.02]" }, B.roadSay(r)), /* @__PURE__ */ React.createElement("span", { className: "mono text-[11px] text-white/55 pt-1 whitespace-nowrap" }, hh(ms), ", ", dLbl(ms).toLowerCase())), /* @__PURE__ */ React.createElement("span", { className: "block mt-2", style: { maxWidth: 520 } }, /* @__PURE__ */ React.createElement(Climb, { r, h: 84, mini: true }))), /* @__PURE__ */ React.createElement("div", { className: "px-3 pb-3 pt-1 flex gap-1.5" }, rs.map((q) => /* @__PURE__ */ React.createElement("button", { key: q.id, "aria-pressed": q.id === id, onClick: () => {
    setId(q.id);
    B.LS.s("road", q.id);
    buzz(6);
  }, className: `flex-1 h-12 rounded-[14px] text-[13px] font-bold leading-tight ${q.id === id ? "bg-[#262F3A] text-white" : "text-white/60"}` }, /* @__PURE__ */ React.createElement("span", { className: "flex items-center justify-center gap-1.5" }, /* @__PURE__ */ React.createElement("i", { className: "w-2 h-2 rounded-full", style: { background: B.RLV[q.mx][1] } }), q.R.n), /* @__PURE__ */ React.createElement("span", { className: "block mono text-[11px] font-normal text-white/55 mt-0.5" }, q.min, " min"))))));
}
function RoadPanel({ ctx, onClose }) {
  const { F } = ctx;
  const now = useNow(6e4), arg = ctx.panelArg || {};
  const ds = useMemo(() => B.days(F).slice(0, 11), [F]);
  const [id, setId] = useState(arg.id || B.LS.g("road", "covilha"));
  const m0 = arg.ms && arg.ms > now ? arg.ms : B.addDays(B.day0(now), 1) + 9 * HR;
  const [d, setD] = useState(B.day0(m0));
  const [hr, setHr] = useState(Math.max(5, Math.min(22, new Date(m0).getHours())));
  const hrs = [...Array(18)].map((_, i) => i + 5);
  const by = useMemo(() => hrs.map((h) => {
    const ms = d + h * HR;
    return ms < F.t0 - HR || ms > F.t1 ? null : B.road(F, id, ms);
  }), [F, id, d]);
  const cur = by[hr - 5] || by.find(Boolean);
  const dl = useMemo(() => ds.map((x) => Math.max(...[8, 12, 17].map((h) => {
    const ms = x + h * HR;
    return ms > F.t1 || ms < F.t0 - HR ? 0 : B.road(F, id, ms).mx;
  }))), [F, id]);
  const all = useMemo(() => RD_ID.map((k) => B.road(F, k, d + hr * HR)), [F, d, hr]);
  const best = all.slice().sort((a, b) => a.mx - b.mx || a.extra - b.extra || a.min - b.min)[0];
  const back = hr < 15 ? by[17 - 5] : null;
  const stRef = useRef(null);
  useEffect(() => {
    const e = stRef.current && stRef.current.querySelector("[aria-pressed=true]");
    if (e) stRef.current.scrollTo({ left: e.offsetLeft - 150 });
  }, []);
  if (!cur) return null;
  const lv = B.RLV[cur.mx], bad = cur.mx >= 2;
  const NAV = { covilha: "Covilhã", seia: "Seia", manteigas: "Manteigas" };
  return /* @__PURE__ */ React.createElement(Panel, { kicker: "", title: "O caminho", onClose }, /* @__PURE__ */ React.createElement("div", { className: "pb-24" }, /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-3 flex rounded-2xl mx-5 bg-white/[.06] p-1", style: { paddingLeft: 4, paddingRight: 4 } }, all.map((q) => /* @__PURE__ */ React.createElement("button", { key: q.id, "aria-pressed": q.id === id, onClick: () => {
    setId(q.id);
    B.LS.s("road", q.id);
  }, className: `flex-1 h-11 rounded-xl text-[13.5px] font-bold flex items-center justify-center gap-1.5 ${q.id === id ? "bg-[#F4F7FA] text-[#07131A]" : "text-white/70"}` }, /* @__PURE__ */ React.createElement("i", { className: "w-2 h-2 rounded-full", style: { background: B.RLV[q.mx][1], boxShadow: q.id === id ? "0 0 0 1.5px #07131a55" : "none" } }), q.R.n))), /* @__PURE__ */ React.createElement("div", { ref: stRef, className: "relative flex gap-1.5 overflow-x-auto scroll px-5 mt-3" }, ds.map((x, i) => /* @__PURE__ */ React.createElement("button", { key: x, "aria-pressed": x === d, onClick: () => {
    setD(x);
    buzz(6);
  }, className: `flex-none w-[52px] h-[62px] rounded-[16px] text-center ${x === d ? "bg-[#38BDF8] text-[#07131A]" : "bg-[#151A21] border border-[#262F3A]"}` }, /* @__PURE__ */ React.createElement("span", { className: "block text-[11px]" }, DW[new Date(x).getDay()]), /* @__PURE__ */ React.createElement("b", { className: "mono text-[17px] block leading-tight" }, new Date(x).getDate()), /* @__PURE__ */ React.createElement("i", { className: "block w-2 h-2 rounded-full mx-auto mt-1", style: { background: B.RLV[dl[i]][1], boxShadow: x === d ? "0 0 0 1.5px #07131a66" : "none" } })))), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-6" }, /* @__PURE__ */ React.createElement("h2", { className: "serif text-[34px] leading-[.98]" }, B.roadSay(cur)), /* @__PURE__ */ React.createElement("p", { className: "text-[14.5px] text-white/70 mt-2" }, cur.R.km.toString().replace(".", ","), " km pela ", cur.R.v, ", ", cur.min, " min às ", pad(hr), ":00", cur.extra ? `, mais ${cur.extra} que com piso seco` : "", ". ", cur.wind > 60 ? `Rajadas de ${Math.round(cur.wind)} km/h no alto.` : "")), /* @__PURE__ */ React.createElement("div", { className: "px-4 mt-4", style: { maxWidth: 600 } }, /* @__PURE__ */ React.createElement(Climb, { r: cur, h: 212 })), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-[3px]", role: "group", "aria-label": "Hora de passagem" }, hrs.map((h, i) => {
    const q = by[i];
    return /* @__PURE__ */ React.createElement("button", { key: h, disabled: !q, "aria-label": pad(h) + ":00, " + (q ? B.RLV[q.mx][0] : "sem previsão"), "aria-pressed": h === hr, onClick: () => {
      setHr(h);
      buzz(5);
    }, className: "flex-1 h-12 flex items-end" }, /* @__PURE__ */ React.createElement("i", { className: "block w-full rounded-[5px]", style: { height: h === hr ? 44 : 26, background: q ? B.RLV[q.mx][1] : "#262F3A", opacity: h === hr ? 1 : q ? 0.55 : 0.4, transition: "height .18s" } }));
  })), /* @__PURE__ */ React.createElement("div", { className: "flex mono text-[11px] text-white/55 mt-1.5" }, hrs.map((h) => /* @__PURE__ */ React.createElement("span", { key: h, className: `flex-1 text-center ${h === hr ? "text-white font-bold" : ""}` }, h === hr || h % 3 === 0 && Math.abs(h - hr) > 1 ? h : ""))), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-x-3.5 gap-y-1 mt-3 text-[12px] text-white/65" }, B.RLV.map(([n, c]) => /* @__PURE__ */ React.createElement("span", { key: n, className: "flex items-center gap-1.5" }, /* @__PURE__ */ React.createElement("i", { className: "w-2.5 h-2.5 rounded-full", style: { background: c } }), n)))), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-6 flex gap-2" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "flex-1 !h-12", onClick: () => ctx.startDrive(id, cur.ms) }, "Subir em 3D"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", className: "flex-1 !h-12", onClick: () => openUrl("https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(NAV[id]) + "&destination=40.3217,-7.6122&travelmode=driving") }, "Navegar")), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-7" }, /* @__PURE__ */ React.createElement("div", { className: card + " divide-y divide-white/[.07]" }, cur.S.map((s, i) => {
    const a = cur.L[s.s], b = cur.L[s.b];
    return /* @__PURE__ */ React.createElement("div", { key: i, className: "px-4 py-3 flex items-center gap-3" }, /* @__PURE__ */ React.createElement("i", { className: "w-1.5 self-stretch rounded-full", style: { background: B.RLV[s.lv][1] } }), /* @__PURE__ */ React.createElement("span", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("b", { className: "block text-[14px] leading-tight" }, segTxt(cur, s)), /* @__PURE__ */ React.createElement("span", { className: "block text-[12.5px] text-white/60 mt-0.5" }, B.RLV[s.lv][0], ", ", num(a.a), " a ", num(b.a), " m")), /* @__PURE__ */ React.createElement("span", { className: "mono text-[13px] text-white/75 whitespace-nowrap" }, deg(a.T), deg(a.T) !== deg(b.T) ? " a " + deg(b.T) : ""));
  }), cur.fog && /* @__PURE__ */ React.createElement("div", { className: "px-4 py-3 flex items-center gap-3 text-[13.5px]" }, /* @__PURE__ */ React.createElement("span", { className: "text-white/60" }, /* @__PURE__ */ React.createElement(Ic, { n: "fog", s: 17 })), "Nevoeiro ", cur.x.inC > 0.5 ? "no planalto" : "perto dos " + num(Math.round(cur.tw.seaAlt / 50) * 50) + " m"), back && /* @__PURE__ */ React.createElement("div", { className: "px-4 py-3 flex items-center gap-3 text-[13.5px]" }, /* @__PURE__ */ React.createElement("i", { className: "w-2.5 h-2.5 rounded-full flex-none", style: { background: B.RLV[back.mx][1], marginLeft: -2 } }), /* @__PURE__ */ React.createElement("span", null, "À descida, às 17:00: ", B.roadSay(back).replace(/^./, (c) => c.toLowerCase()))))), best.id !== id && (best.mx < cur.mx || best.min < cur.min - 5) && /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-3" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setId(best.id), className: "w-full rounded-[18px] border border-[#38BDF8]/50 px-4 py-3 text-left text-[14px]" }, /* @__PURE__ */ React.createElement("b", { className: "text-[#38BDF8]" }, "Por ", best.R.n, " está melhor"), /* @__PURE__ */ React.createElement("span", { className: "text-white/65" }, ", ", B.roadSay(best).toLowerCase()))), bad && /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-7" }, /* @__PURE__ */ React.createElement("h3", { className: "serif text-[24px]" }, "Antes de sair"), /* @__PURE__ */ React.createElement("ul", { className: "mt-2 space-y-1.5 text-[14px] text-white/80" }, ["Correntes de neve à mão, já experimentadas", "Depósito acima de meio e manta no carro", cur.mx >= 4 ? "Plano B: o troço alto costuma ser cortado ao trânsito com este tempo" : "Mudança baixa a descer, sem travagens longas"].map((t) => /* @__PURE__ */ React.createElement("li", { key: t, className: "flex gap-2.5" }, /* @__PURE__ */ React.createElement("span", { className: "text-[#2DD4BF] pt-0.5" }, /* @__PURE__ */ React.createElement(Ic, { n: "check", s: 15 })), t)))), /* @__PURE__ */ React.createElement("div", { className: "px-5 mt-7" }, /* @__PURE__ */ React.createElement("a", { href: "https://nevenaestrada.pt/", target: "_blank", rel: "noreferrer", className: card + " block px-4 py-3.5 text-[14px]" }, /* @__PURE__ */ React.createElement("b", null, "Ver o estado oficial"), /* @__PURE__ */ React.createElement("span", { className: "block text-[12.5px] text-white/60 mt-0.5" }, "Neve na Estrada, cortes e limpeza em curso")), /* @__PURE__ */ React.createElement("p", { className: "text-[12px] text-white/50 mt-4 leading-relaxed" }, "Estimativa calculada com a previsão, a altitude e a hora, sem contar com a limpeza de neve. Não substitui a sinalização nem as autoridades. Tempos sem trânsito. Estradas © OpenStreetMap contributors, altitudes EU-DEM. ", srcTxt(F), "."))));
}
function DriveHud({ ctx }) {
  const { ride, rideEnd, world } = ctx, q = ctx.driveArg;
  if (!q || !ride) return null;
  const r = q.r, i = Math.min(55, Math.round(ride.t * 55)), p = r.L[i], w = B.where(r.R, i);
  const place = w.at ? w.p[1] : w.nx ? "A caminho " + ({ da: "da", das: "das", dos: "dos", do: "do", de: "de" }[B.ART[w.nx[1]]] || "de") + " " + w.nx[1] : w.p[1];
  const un = r.x.sea > 0.4;
  const ctl = (c) => world.current && world.current.rideCtl(c);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "absolute top-2 left-2 right-2 z-30 safe-top" }, /* @__PURE__ */ React.createElement("div", { className: "glass rounded-[24px] p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-start justify-between gap-3" }, /* @__PURE__ */ React.createElement("div", { className: "min-w-0" }, /* @__PURE__ */ React.createElement("div", { key: place, className: "serif text-[24px] leading-none anim-fade" }, place), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-1.5 text-[13px] mt-1.5" }, /* @__PURE__ */ React.createElement("i", { className: "w-2.5 h-2.5 rounded-full", style: { background: B.RLV[p.lv][1] } }), B.RLV[p.lv][0], p.fog ? ", nevoeiro" : un && p.a > r.tw.seaAlt + 130 ? ", acima das nuvens" : un ? ", debaixo das nuvens" : "")), /* @__PURE__ */ React.createElement("button", { onClick: ctx.stopDrive, "aria-label": "Fechar", className: "w-10 h-10 rounded-full bg-white/10 grid place-items-center flex-none" }, /* @__PURE__ */ React.createElement(Ic, { n: "x", s: 17 }))), /* @__PURE__ */ React.createElement("div", { className: "flex gap-6 mt-3" }, [[num(p.a), "m"], [deg(p.T), "C"], [p.k.toFixed(1).replace(".", ","), "km"]].map(([v, u]) => /* @__PURE__ */ React.createElement("div", { key: u, className: "mono font-bold text-[24px] leading-none" }, v, /* @__PURE__ */ React.createElement("span", { className: "text-[12px] text-white/60 font-normal ml-0.5" }, u)))), /* @__PURE__ */ React.createElement("div", { className: "mt-2 -mx-1 cursor-pointer", title: "Saltar para este ponto", onClick: (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    ctl(Math.max(0, Math.min(0.99, ((e.clientX - b.left) / b.width * 350 - 6) / 338)));
    ctx.setRideEnd(null);
  } }, /* @__PURE__ */ React.createElement(Climb, { r, h: 62, mini: true, pos: ride.t })))), /* @__PURE__ */ React.createElement("div", { className: "absolute left-3 right-3 bottom-4 z-30 flex justify-center gap-2" }, /* @__PURE__ */ React.createElement("button", { onClick: () => ctl("pause"), className: "glass h-12 px-5 rounded-full text-[14px] font-bold" }, ride.paused ? "Continuar" : "Pausa"), /* @__PURE__ */ React.createElement("button", { onClick: () => ctl("fast"), "aria-pressed": ride.mult > 1, className: `h-12 px-5 rounded-full text-[14px] font-bold ${ride.mult > 1 ? "bg-[#38BDF8] text-[#07131A]" : "glass"}` }, "Mais rápido")), rideEnd && /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-40 grid place-items-center p-6 anim-fade", style: { background: "rgba(0,0,0,.55)" } }, /* @__PURE__ */ React.createElement("div", { className: "rounded-[28px] p-6 w-full max-w-[330px]", style: { background: "#0E1217" } }, /* @__PURE__ */ React.createElement("div", { className: "serif text-[34px] leading-none" }, "Estás na Torre."), /* @__PURE__ */ React.createElement("p", { className: "text-[14.5px] text-white/70 mt-3 leading-snug" }, dFull(r.ms), ", ", hh(r.ms), ": ", deg(r.x.T), "C, rajadas de ", Math.round(r.wind), " km/h. De carro são ", r.min, " min."), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-2 mt-5" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "!h-12", onClick: () => {
    ctx.stopDrive();
    ctx.go3d("resort");
  } }, "Entrar na estância"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", className: "!h-12", onClick: ctx.stopDrive }, "Ver a serra a esta hora")))));
}
let BIP = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  BIP = e;
  window.dispatchEvent(new Event("e360bip"));
});
function useSW() {
  const [s, setS] = useState("");
  useEffect(() => {
    if (!("serviceWorker" in navigator) || !DEMO) return;
    let ok = true;
    navigator.serviceWorker.getRegistration("/estrela360").then((r) => {
      if (!ok) return;
      setS(r && r.active ? "on" : r ? "wait" : "");
      if (r && !r.active) navigator.serviceWorker.ready.then(() => ok && setS("on"));
    }).catch(() => {
    });
    return () => {
      ok = false;
    };
  }, []);
  return s;
}
function InstallCard({ ctx }) {
  const sw = useSW();
  const [, f] = useState(0);
  useEffect(() => {
    const h = () => f((x) => x + 1);
    window.addEventListener("e360bip", h);
    return () => window.removeEventListener("e360bip", h);
  }, []);
  const inst = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone, ios = /iP(hone|ad)/.test(navigator.userAgent);
  return /* @__PURE__ */ React.createElement("div", { className: card + " p-4 mt-6" }, /* @__PURE__ */ React.createElement("h3", { className: "serif text-[22px] leading-tight" }, sw === "on" ? "Abre mesmo sem rede" : sw === "wait" ? "A guardar para abrir sem rede" : "Dados guardados neste navegador"), /* @__PURE__ */ React.createElement("p", { className: "text-[13.5px] text-white/70 mt-1.5 leading-snug" }, sw ? "A app, os passes e o relevo que já viste ficam no telemóvel. Na Torre, com sinal fraco, o passe abre na mesma." : "Abre schedulos.com/estrela360 no telemóvel para a teres também sem rede."), sw && !inst && (BIP ? /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "mt-4 w-full", onClick: () => {
    BIP.prompt();
    BIP.userChoice.finally(() => {
      BIP = null;
      f((x) => x + 1);
    });
  } }, "Instalar no telemóvel") : ios ? /* @__PURE__ */ React.createElement("p", { className: "text-[13.5px] text-white/85 mt-3 leading-snug" }, "No Safari, toca em Partilhar e depois em ", /* @__PURE__ */ React.createElement("b", null, "Adicionar ao ecrã principal"), ".") : null));
}
function MapSheet({ peek, onSize, head, children, label }) {
  const box = useRef(null), body = useRef(null), st = useRef({ i: 0, y: 0, d: null });
  const [i, setI] = useState(0);
  const wide = () => window.innerWidth >= 900;
  const H = () => box.current ? box.current.parentElement.clientHeight : 600, stop = (k) => {
    const h = H();
    return [h - peek, Math.round(h * 0.46), 58][k];
  };
  const put = (y, an) => {
    const e = box.current;
    if (!e) return;
    st.current.y = y;
    e.style.transition = an ? "transform .42s cubic-bezier(.22,1,.36,1)" : "none";
    e.style.transform = `translate3d(0,${y}px,0)`;
    if (body.current) body.current.style.height = Math.max(0, H() - y - (e.firstChild ? e.firstChild.offsetHeight : 0)) + "px";
  };
  const go = (k) => {
    st.current.i = k;
    setI(k);
    put(stop(k), true);
    onSize && onSize(wide() ? 0 : k === 2 ? peek : H() - stop(k), wide() ? 400 : 0);
  };
  useEffect(() => {
    put(H() + 20, false);
    const t = requestAnimationFrame(() => go(wide() ? 1 : 0));
    const ro = new ResizeObserver(() => go(st.current.i));
    ro.observe(box.current.parentElement);
    return () => {
      cancelAnimationFrame(t);
      ro.disconnect();
      onSize && onSize(0);
    };
  }, [peek]);
  const dn = (e) => {
    if (e.target.closest("[data-nodrag]")) return;
    st.current.d = { y0: e.clientY, s: st.current.y, t: performance.now(), ly: e.clientY, v: 0, m: 0 };
  }, mv = (e) => {
    const d = st.current.d;
    if (!d) return;
    const dy = e.clientY - d.y0, n = performance.now();
    d.v = 0.6 * d.v + 0.4 * ((e.clientY - d.ly) / Math.max(1, n - d.t));
    d.ly = e.clientY;
    d.t = n;
    d.m = Math.max(d.m, Math.abs(dy));
    if (d.m > 5) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch (x) {
      }
      let y = d.s + dy;
      const lo = stop(2), hi = stop(0);
      if (y < lo) y = lo - (lo - y) * 0.2;
      if (y > hi) y = hi + (y - hi) * 0.25;
      put(y, false);
    }
  }, up = (e) => {
    const d = st.current.d;
    st.current.d = null;
    if (!d) return;
    if (d.m <= 5) {
      if (!e.target.closest("button,a,input")) go((st.current.i + 1) % 3);
      return;
    }
    const y = st.current.y + d.v * 190;
    let b = 0, bd = 1e9;
    [0, 1, 2].forEach((k) => {
      const q = Math.abs(stop(k) - y);
      if (q < bd) {
        bd = q;
        b = k;
      }
    });
    buzz(6);
    go(b);
  };
  return /* @__PURE__ */ React.createElement("div", { ref: box, className: "absolute left-0 right-0 top-0 bottom-0 z-20 rounded-t-[26px] sheet", role: "region", "aria-label": label }, /* @__PURE__ */ React.createElement("div", { className: "cursor-grab", style: { touchAction: "none" }, onPointerDown: dn, onPointerMove: mv, onPointerUp: up, onPointerCancel: up }, /* @__PURE__ */ React.createElement("button", { "data-nodrag": true, onClick: () => go((i + 1) % 3), "aria-label": i === 2 ? "Recolher painel" : "Abrir painel", className: "block w-full pt-2.5 pb-2" }, /* @__PURE__ */ React.createElement("i", { className: "block mx-auto w-9 h-[5px] rounded-full bg-white/30" })), head), /* @__PURE__ */ React.createElement("div", { ref: body, className: i === 0 ? "overflow-hidden" : "scroll", style: { overflowY: i === 0 ? "hidden" : "auto" } }, children));
}
const Quick = ({ i, t, on, onClick }) => /* @__PURE__ */ React.createElement("button", { "data-nodrag": true, onClick, "aria-pressed": on, className: `flex-1 h-[62px] rounded-[18px] flex flex-col items-center justify-center gap-1.5 text-[12px] font-bold ${on ? "bg-[#38BDF8] text-[#07131A]" : "bg-white/[.08]"}` }, /* @__PURE__ */ React.createElement(Ic, { n: i, s: 19 }), t);
const skyTxt = (o) => o.inC > 0.55 ? "dentro da nuvem" : o.sn > 0.05 ? "a nevar" : o.P > 0.15 ? "com chuva" : o.sea > 0.45 ? "mar de nuvens" : o.el < -6 ? o.cc < 30 ? "noite limpa" : "noite com nuvens" : o.cc < 20 ? "céu limpo" : o.cc < 70 ? "algumas nuvens" : "céu encoberto";
const Arrow = ({ d, s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", "aria-hidden": "true", style: { transform: `rotate(${(d + 180) % 360}deg)` } }, /* @__PURE__ */ React.createElement("path", { d: "M12 2l6.5 18L12 15.6 5.5 20z", fill: "currentColor" }));
function WindKey({ o, bottom, dk }) {
  if (o.wd == null) return null;
  return /* @__PURE__ */ React.createElement("div", { className: (dk ? "mapkey " : "") + "absolute left-3 z-20 rounded-[18px] px-3.5 py-2.5 anim-fade", style: { bottom, background: "rgba(11,14,17,.86)", border: "1px solid #262F3A" } }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 text-[13.5px] font-bold" }, /* @__PURE__ */ React.createElement("span", { className: "text-[#38BDF8]" }, /* @__PURE__ */ React.createElement(Arrow, { d: o.wd })), Math.round(o.w), " km/h de ", B.rose(o.wd), /* @__PURE__ */ React.createElement("span", { className: "font-normal text-white/60" }, "rajadas ", Math.round(o.g))), /* @__PURE__ */ React.createElement("div", { className: "h-1.5 rounded-full mt-2", style: { background: "linear-gradient(90deg,#c7edfa,#2dd4bf 20%,#fad640 40%,#f77321 60%,#db1f4d 80%,#9e33cc)" } }), /* @__PURE__ */ React.createElement("div", { className: "flex justify-between mono text-[10.5px] text-white/55 mt-1" }, [0, 20, 40, 60, 80, "100+"].map((x) => /* @__PURE__ */ React.createElement("span", { key: x }, x))));
}
function SlopeKey({ bottom, dk }) {
  return /* @__PURE__ */ React.createElement("div", { className: (dk ? "mapkey " : "") + "absolute left-3 z-20 rounded-[18px] px-3.5 py-2.5 anim-fade", style: { bottom, background: "rgba(11,14,17,.86)", border: "1px solid #262F3A", maxWidth: 290 } }, /* @__PURE__ */ React.createElement("b", { className: "text-[13.5px]" }, "Declive do terreno"), /* @__PURE__ */ React.createElement("div", { className: "flex gap-1 mt-2" }, [["30°", "#fadb40"], ["35°", "#fa8c1f"], ["40°", "#e6292e"], ["45°+", "#85249e"]].map(([t, c]) => /* @__PURE__ */ React.createElement("span", { key: t, className: "flex-1 min-w-[46px]" }, /* @__PURE__ */ React.createElement("i", { className: "block h-1.5 rounded-full", style: { background: c } }), /* @__PURE__ */ React.createElement("span", { className: "mono text-[10.5px] text-white/65" }, t)))), /* @__PURE__ */ React.createElement("p", { className: "text-[11.5px] text-white/60 mt-1.5 leading-snug" }, "Pontos a cada 29 m: não mostra ressaltos pequenos. Não é um boletim de avalanches."));
}
const FLY = [["Torre", "O ponto mais alto de Portugal continental, a 1993 m.", -7.6122, 40.3217, 46, 1.2, 0.6], ["Cântaro Magro", "Agulha de granito a 1928 m, sobre o Covão d’Ametade.", -7.5985, 40.329, 26, 1.24, 1.5], ["Vale do Zêzere", "Vale glaciar em U, aberto pelo gelo até Manteigas.", -7.57, 40.356, 52, 1.27, 0.25], ["Covão dos Conchos", "A lagoa com o túnel que leva água à Lagoa Comprida.", -7.6099, 40.364, 26, 1.12, -0.5], ["Lagoa Comprida", "A maior lagoa da serra, represada a 1600 m.", -7.6454, 40.3615, 34, 1.15, -0.9], ["Penhas Douradas", "Fragas viradas a Manteigas e ao vale.", -7.5643, 40.4075, 40, 1.2, 2.4]];
function Fly({ ctx, onEnd }) {
  const [k, setK] = useState(0);
  const w = ctx.worldRef.current;
  useEffect(() => {
    if (!w) return;
    w.showRoute(null);
    w.cine(true, 0.055);
    return () => {
      w.cine(false);
    };
  }, []);
  useEffect(() => {
    if (!w) return;
    const s2 = FLY[k];
    w.look({ ...w.point(s2[2], s2[3]), r: s2[4], ph: s2[5], th: s2[6] });
    const t = setTimeout(() => {
      if (k < FLY.length - 1) setK(k + 1);
      else onEnd();
    }, k ? 7800 : 8600);
    return () => clearTimeout(t);
  }, [k]);
  const s = FLY[k];
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-30 flex flex-col justify-end", onClick: () => k < FLY.length - 1 ? setK(k + 1) : onEnd() }, /* @__PURE__ */ React.createElement("button", { onClick: (e) => {
    e.stopPropagation();
    onEnd();
  }, "aria-label": "Terminar o voo", className: "absolute right-3 w-11 h-11 rounded-full glass grid place-items-center", style: { top: "max(12px,env(safe-area-inset-top))" } }, /* @__PURE__ */ React.createElement(Ic, { n: "x", s: 17 })), /* @__PURE__ */ React.createElement("div", { className: "px-5 pb-6 pt-24", style: { background: "linear-gradient(0deg,rgba(6,9,12,.88),transparent)" } }, /* @__PURE__ */ React.createElement("div", { key: k, className: "anim-up" }, /* @__PURE__ */ React.createElement("h2", { className: "serif text-[42px] leading-[.95]" }, s[0]), /* @__PURE__ */ React.createElement("p", { className: "text-[15.5px] text-white/80 mt-2 leading-snug", style: { maxWidth: 420 } }, s[1])), /* @__PURE__ */ React.createElement("div", { className: "flex gap-1.5 mt-5" }, FLY.map((x, i) => /* @__PURE__ */ React.createElement("i", { key: i, className: "flex-1 h-[3px] rounded-full overflow-hidden bg-white/25" }, /* @__PURE__ */ React.createElement("b", { className: "block h-full bg-white", style: { width: i < k ? "100%" : i > k ? 0 : void 0, animation: i === k ? "flybar " + (k ? 7.8 : 8.6) + "s linear both" : "none" } }))))));
}
async function makeCard(ctx, ms) {
  const w = ctx.worldRef.current, W = 1080, H = 1350, c = w.snap(W, H), x = c.getContext("2d"), o = B.twin(ctx.F, ms);
  const fam = getComputedStyle(document.querySelector(".serif") || document.body).fontFamily, cond = /Shoulders|Antonio|Condensed/i.test(fam), fu = (window.__fontUI || "Inter Tight") + ",sans-serif";
  try {
    await Promise.all([document.fonts.load("800 100px " + fam.split(",")[0]), document.fonts.load("600 30px " + fu.split(",")[0])]);
  } catch (e) {
  }
  let g = x.createLinearGradient(0, 0, 0, 360);
  g.addColorStop(0, "rgba(5,8,12,.62)");
  g.addColorStop(1, "rgba(5,8,12,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, W, 360);
  g = x.createLinearGradient(0, H - 620, 0, H);
  g.addColorStop(0, "rgba(5,8,12,0)");
  g.addColorStop(0.6, "rgba(5,8,12,.72)");
  g.addColorStop(1, "rgba(5,8,12,.94)");
  x.fillStyle = g;
  x.fillRect(0, H - 620, W, 620);
  x.textBaseline = "alphabetic";
  x.fillStyle = "#fff";
  x.font = "800 38px " + fu;
  x.fillText("ESTRELA", 64, 100);
  const ew = x.measureText("ESTRELA ").width;
  x.fillStyle = "#38BDF8";
  x.fillText("360", 64 + ew, 100);
  x.fillStyle = "rgba(255,255,255,.82)";
  x.textAlign = "right";
  x.font = "600 30px " + fu;
  x.fillText("Torre, 1993 m", W - 64, 99);
  x.textAlign = "left";
  const d = new Date(ms), big = skyTxt(o).replace(/^./, (q) => q.toUpperCase()), up = cond ? big.toUpperCase() : big;
  let fs = cond ? 170 : 128;
  do {
    x.font = "800 " + fs + "px " + fam;
    fs -= 4;
  } while (x.measureText(up).width > W - 128 && fs > 60);
  x.fillStyle = "#fff";
  x.fillText(up, 60, H - 268);
  x.font = "600 40px " + fu;
  x.fillStyle = "rgba(255,255,255,.88)";
  x.fillText(DWL[d.getDay()] + ", " + d.getDate() + " de " + ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"][d.getMonth()] + ", às " + B.hm(Math.round(ms / 6e5) * 6e5), 64, H - 196);
  const L = [[Math.round(o.T) + "°", "na Torre"], [Math.round(o.g) + " km/h", "de rajada"], [(o.vis < 1 ? "<1" : Math.round(o.vis)) + " km", "de vista"], [Math.round(o.base) + " cm", "de neve"]];
  const cw = (W - 128) / 4;
  L.forEach(([a, b], i) => {
    x.font = "800 46px " + fu;
    x.fillStyle = "#fff";
    x.fillText(a, 64 + i * cw, H - 108);
    x.font = "500 27px " + fu;
    x.fillStyle = "rgba(255,255,255,.66)";
    x.fillText(b, 64 + i * cw, H - 68);
  });
  x.font = "500 21px " + fu;
  x.fillStyle = "rgba(255,255,255,.5)";
  x.fillText("Previsão Open-Meteo. Relevo SRTM e EU-DEM. Imagem Sentinel-2 cloudless por EOX.", 64, H - 26);
  return c;
}
function Postal({ ctx, ms, onClose }) {
  const [u, setU] = useState(null), bl = useRef(null);
  useEffect(() => {
    let ok = true;
    (async () => {
      try {
        const c = await makeCard(ctx, ms);
        c.toBlob((b) => {
          if (!ok || !b) return;
          bl.current = b;
          setU(URL.createObjectURL(b));
        }, "image/jpeg", 0.92);
      } catch (e) {
        console.error(e);
        ctx.actions.toast("Não foi possível criar o postal");
        onClose();
      }
    })();
    return () => {
      ok = false;
    };
  }, []);
  useEffect(() => () => {
    u && URL.revokeObjectURL(u);
  }, [u]);
  const nm = "estrela360-" + B.iso(ms) + ".jpg";
  const save = () => {
    const a = document.createElement("a");
    a.href = u;
    a.download = nm;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };
  const send = () => {
    const f = new File([bl.current], nm, { type: "image/jpeg" });
    if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: "Serra da Estrela" }).catch(() => {
    });
    else save();
  };
  const can = typeof navigator.canShare === "function" && "ontouchstart" in window;
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 z-[70] flex flex-col items-center justify-center p-5 anim-fade", style: { background: "rgba(4,6,9,.86)" }, onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "w-full flex flex-col items-center", style: { maxWidth: 420 }, onClick: (e) => e.stopPropagation() }, u ? /* @__PURE__ */ React.createElement("img", { src: u, alt: "Postal da Serra da Estrela", className: "rounded-[22px] anim-pop", style: { maxHeight: "66dvh", boxShadow: "0 30px 80px #000" } }) : /* @__PURE__ */ React.createElement("div", { className: "grid place-items-center", style: { height: "50dvh" } }, /* @__PURE__ */ React.createElement("i", { className: "inline-block w-9 h-9 rounded-full border-[3px] border-[#262F3A] border-t-[#38BDF8] spin" })), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-5 w-full" }, /* @__PURE__ */ React.createElement(Btn, { kind: "hot", className: "flex-1 !h-12", onClick: can ? send : save }, can ? "Partilhar" : "Guardar imagem"), /* @__PURE__ */ React.createElement(Btn, { kind: "ghost", className: "flex-1 !h-12", onClick: onClose }, "Fechar"))));
}
