/* Schedulos · Painel das clínicas
   Front-end sem dependências. Autenticação: Supabase Auth (REST). Dados: edge function painel-api. */
'use strict';
{
const SB = 'https://xfvjmaorzxnfsxkpzbuj.supabase.co';
const KEY = 'sb_publishable_By9DihQ6Jbc1H9K6oCDgaw_r6qlDT9Y';
const API = SB + '/functions/v1/painel-api';

/* ---------- utilitários ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.addEventListener('click', (e) => { if (e.target.closest('[data-recarregar]')) location.reload(); });
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* idem */ } },
};
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
function atraso(fn, ms = 300) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
function aviso(msg, tipo = 'ok') {
  const el = document.createElement('div');
  el.className = 'aviso ' + tipo; el.textContent = msg;
  $('#avisos').append(el); setTimeout(() => el.remove(), tipo === 'mal' ? 6000 : 3500);
}
function lerForm(f) {
  const o = {};
  for (const el of f.elements) {
    if (!el.name || el.disabled) continue;
    if (el.type === 'checkbox') { if (el.dataset.lista) { (o[el.name] ||= []); if (el.checked) o[el.name].push(el.value); } else o[el.name] = el.checked; }
    else o[el.name] = el.value.trim();
  }
  return o;
}
async function ocupado(btn, fn) {
  const t = btn?.innerHTML; if (btn) { btn.disabled = true; btn.innerHTML = 'A guardar…'; }
  try { return await fn(); } finally { if (btn) { btn.disabled = false; btn.innerHTML = t; } }
}

const ICONES = {
  inicio: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
  agenda: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  pacientes: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.8a3.4 3.4 0 0 1 0 6.4M18.5 14.8c1.7.8 2.8 2.5 3 5.2"/>',
  conversas: '<path d="M4 5h16v11H9l-5 4z"/>',
  chamadas: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  definicoes: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  plataforma: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  fechar: '<path d="M6 6l12 12M18 6L6 18"/>',
  esq: '<path d="M15 5l-7 7 7 7"/>', dir: '<path d="M9 5l7 7-7 7"/>',
};
const ico = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[n] ?? ''}</svg>`;

// rótulos das tabelas empilhadas em ecrãs estreitos
new MutationObserver(() => { for (const c of document.querySelectorAll('.stack td:not([data-l])')) { let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; } })
  .observe(document.documentElement, { childList: true, subtree: true });

/* ---------- estado ---------- */
const S = { user: null, sup: false, clinicas: [], cid: null, clinica: null, tz: 'Europe/Lisbon', papel: 'staff', base: null, rota: 0, timers: [] };
const ehAdmin = () => S.papel === 'owner' || S.papel === 'admin';
const ehVet = () => S.clinica?.tipo === 'veterinaria';
const ESTADOS = { pendente: 'Pendente', confirmada: 'Confirmada', concluida: 'Concluída', faltou: 'Faltou', cancelada: 'Cancelada' };
const ORIGENS = { whatsapp: 'WhatsApp', voz: 'Chamada', manual: 'Equipa', web: 'Site' };
const PAPEIS = { owner: 'Responsável', admin: 'Administrador', staff: 'Equipa' };
const TIPOS = { dentaria: 'Clínica dentária', estetica: 'Clínica de estética', veterinaria: 'Clínica veterinária', fisioterapia: 'Fisioterapia', geral: 'Clínica geral' };
const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const ORDEM_DIAS = [1, 2, 3, 4, 5, 6, 0];

/* ---------- datas (sempre no fuso da clínica) ---------- */
const fmt = (iso, o) => new Intl.DateTimeFormat('pt-PT', { timeZone: S.tz, ...o }).format(new Date(iso));
const hm = (iso) => fmt(iso, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const dataHora = (iso) => iso ? fmt(iso, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }) : '—';
const dataCurta = (iso) => iso ? fmt(iso, { weekday: 'short', day: 'numeric', month: 'short' }) : '—';
const ymd = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: S.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const minDia = (iso) => { const [h, m] = hm(iso).split(':'); return +h * 60 + +m; };
const addDias = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const dow = (d) => new Date(d + 'T12:00:00Z').getUTCDay();
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const rotuloDia = (d, o = { weekday: 'long', day: 'numeric', month: 'long' }) => cap(new Intl.DateTimeFormat('pt-PT', { timeZone: 'UTC', ...o }).format(new Date(d + 'T12:00:00Z')));
const paraInput = (iso) => ymd(new Date(iso)) + 'T' + hm(iso);
const hhmm = (min) => String(Math.floor(min / 60)).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0');
const tMin = (t) => { const [h, m] = String(t).split(':'); return +h * 60 + +m; };
const duracao = (s) => s == null ? '—' : s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;
function relativo(iso) {
  if (!iso) return '';
  const d = (Date.now() - new Date(iso).getTime()) / 1000;
  if (d < 60) return 'agora';
  if (d < 3600) return `${Math.floor(d / 60)} min`;
  if (ymd(new Date(iso)) === ymd()) return hm(iso);
  if (d < 6 * 86400) return fmt(iso, { weekday: 'short' });
  return fmt(iso, { day: '2-digit', month: '2-digit' });
}
const telFmt = (t) => { const s = String(t ?? ''); return s.startsWith('+351') && s.length === 13 ? `+351 ${s.slice(4, 7)} ${s.slice(7, 10)} ${s.slice(10)}` : s; };
const euros = (v) => v == null ? '' : new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(v);

/* ---------- autenticação ---------- */
class SemSessao extends Error {}
function traduzAuth(j) {
  const m = String(j?.msg ?? j?.error_description ?? j?.message ?? j?.error ?? '');
  if (/invalid login/i.test(m)) return 'Email ou palavra-passe incorretos.';
  if (/expired|invalid/i.test(m) && /token|otp/i.test(m)) return 'Código inválido ou expirado. Peça um código novo.';
  if (/at least/i.test(m)) return 'A palavra-passe tem de ter pelo menos 8 caracteres.';
  if (/different from the old/i.test(m)) return 'A nova palavra-passe tem de ser diferente da anterior.';
  if (/rate limit|too many/i.test(m)) return 'Demasiadas tentativas. Aguarde um minuto e tente de novo.';
  if (/weak|pwned/i.test(m)) return 'Essa palavra-passe é demasiado fraca. Escolha outra.';
  return m || 'Não foi possível concluir. Tente novamente.';
}
const Auth = {
  s: ls.get('sch_sessao'), renovar: null,
  guardar(j) {
    this.s = { access_token: j.access_token, refresh_token: j.refresh_token, email: j.user?.email ?? this.s?.email,
      expires_at: j.expires_at || Math.floor(Date.now() / 1000) + (j.expires_in || 3600) };
    ls.set('sch_sessao', this.s);
  },
  async pedido(path, body, metodo = 'POST', token) {
    const r = await fetch(`${SB}/auth/v1/${path}`, { method: metodo,
      headers: { apikey: KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
      body: body ? JSON.stringify(body) : undefined });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(traduzAuth(j));
    return j;
  },
  async entrar(email, password) { this.guardar(await this.pedido('token?grant_type=password', { email, password })); },
  async codigo(email, token) {
    let j;
    try { j = await this.pedido('verify', { type: 'email', email, token }); }
    catch (e) { try { j = await this.pedido('verify', { type: 'magiclink', email, token }); } catch { throw e; } }
    this.guardar(j);
  },
  async token() {
    if (!this.s) throw new SemSessao();
    if (this.s.expires_at - 90 < Date.now() / 1000) {
      this.renovar ||= this.pedido('token?grant_type=refresh_token', { refresh_token: this.s.refresh_token })
        .then((j) => this.guardar(j)).finally(() => { this.renovar = null; });
      try { await this.renovar; } catch { this.limpar(); throw new SemSessao(); }
    }
    return this.s.access_token;
  },
  async password(p) { await this.pedido('user', { password: p }, 'PUT', await this.token()); },
  async sair() { try { await this.pedido('logout', null, 'POST', this.s?.access_token); } catch { /* ignora */ } this.limpar(); },
  limpar() { this.s = null; ls.del('sch_sessao'); },
};

async function api(acao, dados = {}, comClinica = true) {
  let tok;
  try { tok = await Auth.token(); } catch { mostrarLogin('A sessão terminou. Entre novamente.'); throw new Error('Sessão terminada'); }
  const body = { acao, ...(comClinica && S.cid ? { clinica_id: S.cid } : {}), ...dados };
  let r;
  try { r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(body) }); }
  catch { throw new Error('Sem ligação. Verifique a internet e tente de novo.'); }
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) { Auth.limpar(); mostrarLogin('A sessão terminou. Entre novamente.'); throw new Error('Sessão terminada'); }
  if (!r.ok) throw new Error(j.mensagem || 'Ocorreu um erro. Tente novamente.');
  return j;
}

/* ---------- modais ---------- */
function modal({ titulo, corpo, pe = '', largura = '', id = 'modal' }) {
  const dlg = $('#' + id); const inn = $('#' + id + '-in');
  dlg.className = 'modal ' + largura;
  inn.innerHTML = `<div class="modal-cab"><h2>${esc(titulo)}</h2><button class="icone" data-fechar aria-label="Fechar">${ico('fechar')}</button></div>
    <div class="modal-corpo">${corpo}</div>${pe ? `<div class="modal-pe">${pe}</div>` : ''}`;
  $$('[data-fechar]', inn).forEach((b) => b.addEventListener('click', () => dlg.close()));
  if (!dlg.open) dlg.showModal();
  return inn;
}
const fecharModal = (id = 'modal') => { const d = $('#' + id); if (d.open) d.close(); };
function confirmar(titulo, texto, { perigo = false, ok = 'Confirmar', escrever = '' } = {}) {
  return new Promise((res) => {
    const inn = modal({ id: 'modal2', largura: 'pequeno', titulo,
      corpo: `<p style="margin:0">${texto}</p>${escrever ? `<label>Escreva ${esc(escrever)} para confirmar<input id="c-escrever" autocomplete="off"></label>` : ''}`,
      pe: `<button class="btn" data-fechar>Cancelar</button><button class="btn ${perigo ? 'perigo' : 'primario'}" id="c-ok">${esc(ok)}</button>` });
    const dlg = $('#modal2'); let feito = false;
    const fim = (v) => { if (!feito) { feito = true; res(v); } };
    $('#c-ok', inn).addEventListener('click', () => {
      if (escrever && $('#c-escrever', inn).value.trim().toUpperCase() !== escrever) { $('#c-escrever', inn).focus(); return; }
      fim(true); dlg.close();
    });
    dlg.addEventListener('close', () => fim(false), { once: true });
  });
}
async function copiar(texto, btn) {
  try { await navigator.clipboard.writeText(texto); if (btn) { const t = btn.textContent; btn.textContent = 'Copiado'; setTimeout(() => (btn.textContent = t), 1500); } }
  catch { aviso('Não foi possível copiar. Selecione o texto e copie manualmente.', 'mal'); }
}

/* ---------- marca e tema por clínica ---------- */
const CONTACTO_SCHEDULOS = 'joao@schedulos.com';
const PRESETS = ['#ff7a12', '#e5484d', '#d6409f', '#8e4ec6', '#3e63dd', '#0090ff', '#00a2c7', '#12a594', '#30a46c', '#5c6b73'];
const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const rgb2hex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const lumin = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const contraste = (a, b) => { const x = lumin(a), y = lumin(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
function rgb2hsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; }
  return [h, s, l];
}
function hsl2rgb([h, s, l]) {
  if (!s) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = (t) => { t = (t + 1) % 1; return 255 * (t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p); };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)];
}
// aproxima a cor do fundo (clareando ou escurecendo) até haver contraste suficiente para ler
function ajustarCor(hex, fundo, min) {
  const fr = hex2rgb(fundo); const claro = lumin(fr) > 0.4; const hsl = rgb2hsl(hex2rgb(hex));
  for (let i = 0; i < 60 && contraste(hsl2rgb(hsl), fr) < min; i++) hsl[2] = Math.max(0, Math.min(1, hsl[2] + (claro ? -0.02 : 0.02)));
  return rgb2hex(hsl2rgb(hsl));
}
const textoSobre = (hex) => (contraste(hex2rgb(hex), [255, 255, 255]) >= contraste(hex2rgb(hex), [17, 17, 17]) ? '#ffffff' : '#111111');
const escuroAgora = () => matchMedia('(prefers-color-scheme: dark)').matches;
function temaDaCor(cor) {
  const fundo = escuroAgora() ? '#151517' : '#ffffff';
  const acc = ajustarCor(cor, fundo, 3), acc2 = ajustarCor(cor, fundo, 4.5);
  return { '--acc': acc, '--acc-tx': textoSobre(acc), '--acc2': acc2, '--acc2-tx': textoSobre(acc2), '--acc-s': `color-mix(in srgb, ${acc} ${escuroAgora() ? 20 : 12}%, var(--sup))` };
}
const TEMA_VARS = ['--acc', '--acc-tx', '--acc2', '--acc2-tx', '--acc-s', '--lg1', '--lg2'];
function aplicarTemaCor(cor, alvo = document.documentElement) {
  TEMA_VARS.forEach((p) => alvo.style.removeProperty(p));
  if (!cor) return;
  Object.entries(temaDaCor(cor)).forEach(([k, v]) => alvo.style.setProperty(k, v));
}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (!$('#app').hidden) aplicarMarca(); else marcaLogin(); });

function elementoLogo(src, alt = '') {
  const i = document.createElement('img'); i.className = 'logo-img'; i.alt = alt;
  if (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(src || '')) i.src = src;
  return i;
}
function preencherMarca(el, { logo, nome, cheio }) {
  el.replaceChildren();
  if (!logo && !nome) { el.className = el.className.replace(' marca-clinica', ''); el.innerHTML = cheio; return; }
  if (!el.className.includes('marca-clinica')) el.className += ' marca-clinica';
  if (logo) el.append(elementoLogo(logo, nome || ''));
  if (nome) { const s = document.createElement('span'); s.className = 'nome-marca'; s.textContent = nome; el.append(s); }
}
const marcaAtiva = () => (S.sup && location.hash.slice(1) === 'plataforma' ? null : S.marca);
const temMarca = () => { const m = marcaAtiva(); return !!(m && (m.logo || m.nome_exibicao)); };
function desenharPor() {
  $('#lado .por')?.remove(); if (temMarca()) { const d = document.createElement('div'); d.className = 'por'; d.innerHTML = 'Powered by <b>schedulos.</b>'; $('#lado').append(d); }
}
function aplicarMarca() {
  const m = marcaAtiva();
  aplicarTemaCor(m?.cor_primaria);
  preencherMarca($('#logo-topo'), { logo: m?.logo, nome: m?.nome_exibicao || (m?.logo ? '' : null), cheio: 'schedulos<i>.</i>' });
  document.title = temMarca() ? `Painel · ${m.nome_exibicao || S.clinica?.nome || ''}` : 'Painel · Schedulos';
  desenharPor();
  desenharAviso();
}
const AVISOS_TXT = {
  trial_a_terminar: (c) => [`O período de teste termina a ${dataSimples(c.trial_fim)}. Escolha o seu pacote para o assistente não parar.`, 'av', 'Ver pacote'],
  trial_terminado: (c) => [`O período de teste terminou a ${dataSimples(c.trial_fim)}. Escolha o seu pacote para continuar.`, 'mal', 'Ver pacote'],
  em_atraso: () => ['Tem pagamentos em atraso. Regularize para evitar a suspensão do serviço.', 'mal', 'Ver cobranças'],
  suspensa: () => ['A subscrição desta clínica está suspensa. Fale com a Schedulos para a reativar.', 'mal', 'Ver pacote'],
  cancelada: () => ['A subscrição desta clínica foi cancelada.', 'mal', 'Ver pacote'],
};
function desenharAviso() {
  const el = $('#aviso-fat'); const c = S.clinica; const fn = c?.aviso && ehAdmin() ? AVISOS_TXT[c.aviso] : null;
  if (!fn) { el.hidden = true; el.replaceChildren(); return; }
  const [msg, tom, rot] = fn(c);
  el.className = 'aviso-fat' + (tom === 'mal' ? ' mal' : ''); el.hidden = false;
  const t = document.createElement('span'); t.textContent = msg;
  const b = document.createElement('button'); b.className = 'btn pequeno'; b.textContent = rot;
  b.onclick = () => { tabAtual = 'plano'; if (location.hash === '#definicoes') rota(); else location.hash = 'definicoes'; };
  el.replaceChildren(t, b);
}
const dataSimples = (d) => (d ? new Intl.DateTimeFormat('pt-PT', { timeZone: 'UTC', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(d + 'T12:00:00Z')) : '—');
const mesLabel = (m) => cap(new Intl.DateTimeFormat('pt-PT', { timeZone: 'UTC', month: 'long', year: 'numeric' }).format(new Date(m + '-15T12:00:00Z')));

// marca no ecrã de entrada (?c=slug-da-clinica); sem o parâmetro mostra a marca Schedulos
const LOGIN_ORIG = { marca: $('.login-marca').innerHTML, frase: $('.login-frase').innerHTML, mob: $('.logo-mob').innerHTML };
const marcasPublicas = new Map();
async function marcaLogin() {
  const slug = new URLSearchParams(location.search).get('c');
  const repor = () => {
    aplicarTemaCor(null); $('.login-marca').innerHTML = LOGIN_ORIG.marca; $('.login-frase').innerHTML = LOGIN_ORIG.frase;
    $('.logo-mob').className = 'logo logo-mob'; $('.logo-mob').innerHTML = LOGIN_ORIG.mob; document.title = 'Painel · Schedulos';
  };
  if (!slug || !/^[a-z0-9-]{1,80}$/i.test(slug)) return repor();
  let m = marcasPublicas.get(slug);
  if (!m) {
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ acao: 'marca_publica', slug }) });
      if (!r.ok) return repor();
      m = await r.json(); marcasPublicas.set(slug, m);
    } catch { return repor(); }
  }
  const nome = m.nome_exibicao || m.nome;
  aplicarTemaCor(m.cor_primaria);
  if (m.cor_primaria) { const a = ajustarCor(m.cor_primaria, '#0b0b0c', 4.5); document.documentElement.style.setProperty('--lg1', a); document.documentElement.style.setProperty('--lg2', rgb2hex(hex2rgb(a).map((v) => v * 0.7))); }
  const tmp = { logo: m.logo, nome: m.logo && !m.nome_exibicao ? '' : nome };
  preencherMarca($('.login-marca'), { ...tmp, cheio: LOGIN_ORIG.marca });
  const frase = $('.login-frase'); frase.textContent = ''; frase.append('Bem-vindo ao painel', document.createElement('br'), 'da ' + nome);
  const mob = $('.logo-mob'); preencherMarca(mob, { ...tmp, cheio: LOGIN_ORIG.mob }); if (mob.className.includes('marca-clinica')) mob.className = 'logo logo-mob marca-clinica';
  document.title = 'Painel · ' + nome;
}

/* ---------- login ---------- */
let modoLogin = 'pass';
function mostrarLogin(msg = '') {
  limparTimers();
  $('#arranque').hidden = true; $('#app').hidden = true; $('#login').hidden = false;
  $('#login-erro').textContent = msg;
  marcaLogin();
  const pedido = new URLSearchParams(location.search);
  if (pedido.get('email')) $('#f-login').email.value = pedido.get('email');
  if (pedido.get('codigo') === '1') definirModo('codigo');
}
function definirModo(m) {
  modoLogin = m;
  $$('.seg [data-modo]', $('#login')).forEach((b) => b.setAttribute('aria-selected', String(b.dataset.modo === m)));
  $$('[data-so]', $('#login')).forEach((el) => (el.hidden = el.dataset.so !== m));
}
$$('.seg [data-modo]', $('#login')).forEach((b) => b.addEventListener('click', () => definirModo(b.dataset.modo)));
$('#f-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target; const email = f.email.value.trim().toLowerCase(); const erro = $('#login-erro'); erro.textContent = '';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { erro.textContent = 'Indique um email válido.'; return; }
  const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'A entrar…';
  try {
    if (modoLogin === 'pass') {
      if (!f.password.value) { erro.textContent = 'Indique a palavra-passe.'; return; }
      await Auth.entrar(email, f.password.value);
      await arrancar();
    } else {
      const cod = f.codigo.value.replace(/\s/g, '');
      if (!/^\d{6,10}$/.test(cod)) { erro.textContent = 'O código tem 6 dígitos.'; return; }
      await Auth.codigo(email, cod);
      await arrancar();
      pedirPassword();
    }
    f.reset();
  } catch (x) { erro.textContent = x.message; }
  finally { btn.disabled = false; btn.textContent = 'Entrar'; }
});
$('#pedir-cod').addEventListener('click', async (e) => {
  const f = $('#f-login'); const email = f.email.value.trim().toLowerCase(); const erro = $('#login-erro'); erro.textContent = '';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { erro.textContent = 'Indique primeiro o seu email.'; return; }
  const b = e.currentTarget; b.disabled = true; const txt0 = b.textContent; b.textContent = 'A enviar…';
  try {
    await Auth.pedido('otp', { email, create_user: false });
    erro.textContent = ''; b.textContent = 'Enviado. Veja o seu email'; setTimeout(() => { b.disabled = false; b.textContent = txt0; }, 30000);
  } catch (x) {
    b.disabled = false; b.textContent = txt0;
    erro.textContent = /rate|seconds|limit/i.test(x.message) ? 'Aguarde um minuto antes de pedir outro código.' : 'Não foi possível enviar o código. Peça-o à equipa Schedulos ou ao responsável da clínica.';
  }
});
function pedirPassword(obrigatorio = true) {
  const inn = modal({ titulo: obrigatorio ? 'Defina a sua palavra-passe' : 'Mudar palavra-passe', largura: 'pequeno',
    corpo: `<p style="margin:0" class="dim">${obrigatorio ? 'Para as próximas vezes, entre com o seu email e esta palavra-passe.' : 'Escolha uma palavra-passe nova.'}</p>
      <form id="f-pass" class="grelha" novalidate>
        <label>Nova palavra-passe<input type="password" name="p1" autocomplete="new-password" minlength="8" required></label>
        <label>Repetir<input type="password" name="p2" autocomplete="new-password" minlength="8" required></label>
        <p class="erro" id="pass-erro"></p></form>`,
    pe: `<button class="btn" data-fechar>${obrigatorio ? 'Mais tarde' : 'Cancelar'}</button><button class="btn primario" form="f-pass">Guardar</button>` });
  $('#f-pass', inn).addEventListener('submit', async (e) => {
    e.preventDefault();
    const { p1, p2 } = e.target; const err = $('#pass-erro', inn);
    if (p1.value.length < 8) { err.textContent = 'Use pelo menos 8 caracteres.'; return; }
    if (p1.value !== p2.value) { err.textContent = 'As palavras-passe não coincidem.'; return; }
    try { await Auth.password(p1.value); fecharModal(); aviso('Palavra-passe guardada.'); } catch (x) { err.textContent = x.message; }
  });
}

/* ---------- arranque e navegação ---------- */
async function arrancar() {
  if (!Auth.s) return mostrarLogin();
  try {
    const j = await api('sessao', {}, false);
    S.user = j.user; S.sup = j.super_admin; S.clinicas = j.clinicas;
  } catch (x) { if (Auth.s) mostrarLogin(x.message); return; }
  $('#arranque').hidden = true; $('#login').hidden = true; $('#app').hidden = false;
  $('#topo-user').textContent = S.user.email;
  if (!S.clinicas.length && !S.sup) {
    $('#lado').innerHTML = '';
    $('#vista').innerHTML = `<div class="cartao vazio"><h2>Ainda não tem acesso a nenhuma clínica</h2><p>Peça ao responsável da clínica para o adicionar à equipa.</p></div>`;
    $('#sel-clinica').innerHTML = ''; return;
  }
  const sel = $('#sel-clinica');
  sel.innerHTML = S.clinicas.map((c) => `<option value="${esc(c.id)}">${esc(c.nome)}${c.ativa ? '' : ' (inativa)'}</option>`).join('')
    || '<option value="">Sem clínicas</option>';
  const guardada = ls.get('sch_clinica');
  const cid = S.clinicas.some((c) => c.id === guardada) ? guardada : S.clinicas[0]?.id ?? null;
  await escolherClinica(cid);
}
async function escolherClinica(cid) {
  S.cid = cid; S.clinica = S.clinicas.find((c) => c.id === cid) ?? null;
  S.tz = S.clinica?.timezone || 'Europe/Lisbon'; S.papel = S.clinica?.papel || 'staff';
  if (cid) { ls.set('sch_clinica', cid); $('#sel-clinica').value = cid; }
  S.base = cid ? await api('base').catch(() => null) : null;
  S.marca = cid ? await api('marca').then((j) => j.marca).catch(() => null) : null;
  desenharNav();
  aplicarMarca();
  if (!cid && S.sup) location.hash = 'plataforma';
  rota();
  atualizarBadges();
}
$('#sel-clinica').addEventListener('change', (e) => escolherClinica(e.target.value));
$('#b-sair').addEventListener('click', async () => { await Auth.sair(); S.cid = null; mostrarLogin(); });
$('#b-menu').addEventListener('click', () => alternarMenu());
function alternarMenu(abrir) {
  const lado = $('#lado'); const ab = abrir ?? !lado.classList.contains('aberto');
  lado.classList.toggle('aberto', ab);
  $('.fundo-mob')?.remove();
  if (ab) { const f = document.createElement('div'); f.className = 'fundo-mob'; f.onclick = () => alternarMenu(false); document.body.append(f); }
}
const NAV = [
  ['inicio', 'Início'], ['agenda', 'Agenda'], ['pacientes', 'Pacientes'], ['conversas', 'Conversas'], ['chamadas', 'Chamadas'], ['definicoes', 'Definições'],
];
function desenharNav() {
  const itens = S.cid ? NAV.map(([k, t]) => `<a href="#${k}" data-rota="${k}">${ico(k)}<span>${t}</span>${k === 'conversas' ? '<span class="badge" id="badge-conv" hidden></span>' : ''}</a>`).join('') : '';
  $('#lado').innerHTML = itens + (S.sup ? `<div class="sep"></div><a href="#plataforma" data-rota="plataforma">${ico('plataforma')}<span>Plataforma</span></a>` : '')
    + `<div class="sep"></div><a href="#conta" data-rota="conta">${ico('pacientes')}<span>A minha conta</span></a>`
    ;
  desenharPor();
}
function limparTimers() { S.timers.forEach(clearInterval); S.timers = []; }
function rota() {
  limparTimers(); alternarMenu(false);
  let nome = location.hash.slice(1) || 'inicio';
  if (S.sup && S.cid) aplicarMarca();
  if (!VISTAS[nome] || (nome === 'plataforma' && !S.sup) || (!S.cid && nome !== 'plataforma' && nome !== 'conta')) nome = S.cid ? 'inicio' : (S.sup ? 'plataforma' : 'conta');
  $$('#lado a').forEach((a) => { if (a.dataset.rota === nome) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const id = ++S.rota; const v = $('#vista');
  v.innerHTML = '<div class="carregar"></div>'; v.scrollTop = 0;
  VISTAS[nome](v, () => id === S.rota).catch((x) => { if (id === S.rota) v.innerHTML = `<div class="cartao vazio"><h3>Não foi possível carregar</h3><p>${esc(x.message)}</p><button class="btn" data-recarregar>Tentar de novo</button></div>`; });
}
window.addEventListener('hashchange', rota);
async function atualizarBadges() {
  if (!S.cid) return;
  try {
    const j = await api('conversas', { filtro: 'todas' });
    const n = j.conversas.filter((c) => c.nao_lida || c.estado === 'handoff').length;
    const b = $('#badge-conv'); if (b) { b.hidden = !n; b.textContent = n; }
    document.title = (n ? `(${n}) ` : '') + 'Painel · Schedulos';
  } catch { /* silencioso */ }
}
setInterval(() => { if (!document.hidden && S.cid && !$('#app').hidden) atualizarBadges(); }, 60000);

/* =================================================================== VISTAS */
const VISTAS = {};

/* ---------- Início ---------- */
VISTAS.inicio = async (v, ativo) => {
  const j = await api('resumo'); if (!ativo()) return;
  const k = j.kpi;
  const taxaAss = k.marc_total_7d ? Math.round((k.marc_assistente_7d / k.marc_total_7d) * 100) : 0;
  const faltas = k.realizadas_30d ? Math.round((k.faltas_30d / k.realizadas_30d) * 100) : 0;
  const hora = Number(fmt(new Date(), { hour: '2-digit', hourCycle: 'h23' }));
  const ola = hora < 13 ? 'Bom dia' : hora < 20 ? 'Boa tarde' : 'Boa noite';
  const max = Math.max(1, ...j.serie.map((d) => d.assistente + d.equipa));
  const ativas = j.hoje.filter((m) => m.estado !== 'cancelada');
  const ACOES = { marcacao_criada: 'Nova marcação', marcacao_cancelada: 'Marcação cancelada', marcacao_remarcada: 'Marcação remarcada', presenca_confirmada: 'Presença confirmada', handoff: 'Conversa passada à equipa' };
  v.innerHTML = `
  <div class="cab"><div><h1>${ola}</h1><p>${esc(S.clinica.nome)} · ${esc(rotuloDia(ymd()))}</p></div>
    <div class="linha"><a class="btn" href="#conversas">Ver conversas</a><button class="btn primario" id="b-nova">Nova marcação</button></div></div>
  <div class="kpis">
    <div class="kpi destaque"><span>Marcações hoje</span><b>${ativas.length}</b></div>
    <div class="kpi"><span>Próximos 7 dias</span><b>${k.proximos_7d}</b></div>
    <div class="kpi"><span>Marcadas pelo assistente (7 dias)</span><b>${k.marc_assistente_7d}</b><span>${taxaAss}% do total</span></div>
    <div class="kpi"><span>Conversas à espera da equipa</span><b style="color:${k.handoff ? 'var(--acc2)' : 'inherit'}">${k.handoff}</b><span>${k.nao_lidas} por ler</span></div>
    <div class="kpi"><span>Chamadas atendidas (7 dias)</span><b>${k.chamadas_7d}</b></div>
    <div class="kpi"><span>Faltas (30 dias)</span><b>${faltas}%</b><span>${k.faltas_30d} de ${k.realizadas_30d}</span></div>
  </div>
  <div class="duas">
    <section class="cartao"><div class="linha entre"><h3>Hoje</h3><a class="btn fantasma pequeno" href="#agenda">Abrir agenda</a></div>
      <div class="lista">${ativas.length ? ativas.map((m) => `
        <button class="item" data-marc="${esc(m.id)}"><span class="hora">${hm(m.inicio)}</span>
          <span class="meio"><b>${esc(m.paciente)}${m.animal ? ` · ${esc(m.animal)}` : ''}</b><span>${esc(m.servico)} · ${esc(m.profissional)} · ${esc(ORIGENS[m.origem] ?? m.origem)}</span></span>
          <span class="etq ${m.estado}">${ESTADOS[m.estado]}</span></button>`).join('') : '<div class="vazio">Sem marcações para hoje.</div>'}</div></section>
    <div class="grelha">
      <section class="cartao"><h3>Marcações criadas · últimos 14 dias</h3>
        <div class="legenda"><span><i style="background:var(--acc)"></i>Assistente</span><span><i style="background:var(--linha2)"></i>Equipa</span></div>
        <div class="barras">${j.serie.map((d) => `<div class="barra" title="${esc(rotuloDia(d.dia, { day: 'numeric', month: 'short' }))}: ${d.assistente} pelo assistente, ${d.equipa} pela equipa">
          <i class="a" style="height:${(d.assistente / max) * 100}%"></i><i style="height:${(d.equipa / max) * 100}%"></i></div>`).join('')}</div>
        <div class="barras-eixo">${j.serie.map((d, i) => `<span>${i % 2 ? '' : esc(d.dia.slice(8))}</span>`).join('')}</div></section>
      <section class="cartao"><h3>Atividade recente</h3><div class="lista">${j.atividade.length ? j.atividade.map((a) => `
        <div class="item" style="cursor:default"><span class="meio"><b>${esc(ACOES[a.acao] ?? a.acao)}</b>
          <span>${esc(String(a.ator).replace('painel:', ''))} · ${relativo(a.criado_em)}</span></span></div>`).join('') : '<div class="vazio">Ainda sem atividade.</div>'}</div></section>
    </div>
  </div>`;
  $('#b-nova', v).onclick = () => novaMarcacao({}, () => rota());
  $$('[data-marc]', v).forEach((b) => (b.onclick = () => abrirMarcacao(j.hoje.find((m) => m.id === b.dataset.marc), () => rota())));
};

/* ---------- Agenda ---------- */
const AG = { dia: null, modo: null, prof: '' };
VISTAS.agenda = async (v, ativo) => {
  AG.dia ||= ymd(); AG.modo ||= (innerWidth < 700 ? 'lista' : 'dia');
  const profs = (S.base?.profissionais ?? []).filter((p) => p.ativo);
  v.innerHTML = `
    <div class="cab"><div><h1>Agenda</h1></div><button class="btn primario" id="b-nova">Nova marcação</button></div>
    <div class="agenda-barra">
      <button class="icone" id="ag-ant" aria-label="Anterior">${ico('esq')}</button>
      <button class="btn pequeno" id="ag-hoje">Hoje</button>
      <button class="icone" id="ag-seg" aria-label="Seguinte">${ico('dir')}</button>
      <span class="titulo-dia" id="ag-titulo"></span>
      <input type="date" id="ag-data" value="${AG.dia}" style="width:auto;min-height:38px;font-size:14px">
      <span style="flex:1"></span>
      <select id="ag-prof"><option value="">Todos os profissionais</option>${profs.map((p) => `<option value="${esc(p.id)}">${esc(p.nome)}</option>`).join('')}</select>
      <div class="seg" role="tablist">${[['dia', 'Dia'], ['semana', 'Semana'], ['lista', 'Lista']].map(([m, t]) => `<button data-m="${m}" aria-selected="${AG.modo === m}">${t}</button>`).join('')}</div>
    </div>
    <div id="ag-corpo"><div class="carregar"></div></div>`;
  $('#ag-prof', v).value = AG.prof;
  const passo = () => (AG.modo === 'dia' ? 1 : 7);
  $('#ag-ant', v).onclick = () => { AG.dia = addDias(AG.dia, -passo()); desenhar(); };
  $('#ag-seg', v).onclick = () => { AG.dia = addDias(AG.dia, passo()); desenhar(); };
  $('#ag-hoje', v).onclick = () => { AG.dia = ymd(); desenhar(); };
  $('#ag-data', v).onchange = (e) => { if (e.target.value) { AG.dia = e.target.value; desenhar(); } };
  $('#ag-prof', v).onchange = (e) => { AG.prof = e.target.value; desenhar(); };
  $$('.seg button', v).forEach((b) => (b.onclick = () => { AG.modo = b.dataset.m; $$('.seg button', v).forEach((x) => x.setAttribute('aria-selected', String(x === b))); desenhar(); }));
  $('#b-nova', v).onclick = () => novaMarcacao({ data: AG.dia, profissional_id: AG.prof }, desenhar);

  async function desenhar() {
    $('#ag-data', v).value = AG.dia;
    let de = AG.dia, ate = AG.dia;
    if (AG.modo === 'semana') { de = addDias(AG.dia, -((dow(AG.dia) + 6) % 7)); ate = addDias(de, 6); }
    if (AG.modo === 'lista') ate = addDias(AG.dia, 6);
    $('#ag-titulo', v).textContent = AG.modo === 'dia' ? rotuloDia(AG.dia) : `${rotuloDia(de, { day: 'numeric', month: 'short' })} – ${rotuloDia(ate, { day: 'numeric', month: 'short' })}`;
    const corpo = $('#ag-corpo', v);
    const j = await api('agenda', { de, ate });
    if (!ativo()) return;
    const marc = j.marcacoes.filter((m) => !AG.prof || m.profissional_id === AG.prof);
    const recarregar = () => desenhar();
    if (AG.modo === 'lista') return listaAgenda(corpo, marc, de, ate, recarregar);
    const cols = AG.modo === 'dia'
      ? profs.filter((p) => !AG.prof || p.id === AG.prof).map((p) => ({ chave: p.id, rotulo: p.nome, sub: p.especialidade ?? '', dia: AG.dia, prof: p }))
      : Array.from({ length: 7 }, (_, i) => addDias(de, i)).map((d) => ({ chave: d, rotulo: rotuloDia(d, { weekday: 'short' }), sub: rotuloDia(d, { day: 'numeric', month: 'short' }), dia: d }));
    grelhaAgenda(corpo, cols, marc, j.bloqueios, recarregar);
  }
  await desenhar();
};

function intervalosDoDia(dia, prof) {
  const d = dow(dia);
  const ph = (prof?.horarios ?? []).filter((h) => h.dia_semana === d).map((h) => [tMin(h.inicio), tMin(h.fim)]);
  if (prof && (prof.horarios ?? []).length) return ph;
  return (S.base?.horario ?? []).filter((h) => h.dia_semana === d).map((h) => [tMin(h.abre), tMin(h.fecha)]);
}
function grelhaAgenda(corpo, cols, marc, bloq, recarregar) {
  if (!cols.length) { corpo.innerHTML = '<div class="cartao vazio">Não há profissionais ativos. Adicione-os em Definições.</div>'; return; }
  let ini = 24 * 60, fim = 0;
  for (const c of cols) for (const [a, b] of intervalosDoDia(c.dia, c.prof)) { ini = Math.min(ini, a); fim = Math.max(fim, b); }
  for (const m of marc) { ini = Math.min(ini, minDia(m.inicio)); fim = Math.max(fim, minDia(m.fim) || 24 * 60); }
  if (ini >= fim) { ini = 8 * 60; fim = 20 * 60; }
  ini = Math.floor(ini / 60) * 60; fim = Math.min(24 * 60, Math.ceil(fim / 60) * 60);
  const px = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pxmin')) || 1.15;
  const altura = (fim - ini) * px; const hoje = ymd();
  const colMin = cols.length === 7 ? 118 : cols.length > 4 ? 150 : 180;
  let html = `<div class="cal"><div class="cal-grelha" style="grid-template-columns:56px repeat(${cols.length},minmax(${colMin}px,1fr))">
    <div class="cal-cab" style="left:0;z-index:4;position:sticky"></div>
    ${cols.map((c) => `<div class="cal-cab ${c.dia === hoje && cols.length === 7 ? 'hoje' : ''}">${esc(c.rotulo)}<small>${esc(c.sub)}</small></div>`).join('')}
    <div class="cal-horas" style="height:${altura}px;position:sticky">${Array.from({ length: (fim - ini) / 60 + 1 }, (_, i) => `<div style="top:${i * 60 * px}px">${hhmm(ini + i * 60)}</div>`).join('').replace('<div style="top:0px">', '<div style="top:8px">')}</div>`;
  for (const c of cols) {
    const doCol = marc.filter((m) => (cols.length === 7 && !c.prof ? ymd(new Date(m.inicio)) === c.dia : m.profissional_id === c.chave && ymd(new Date(m.inicio)) === c.dia));
    // faixas para marcações sobrepostas
    const ord = doCol.map((m) => ({ m, a: minDia(m.inicio), b: Math.max(minDia(m.inicio) + 10, ymd(new Date(m.fim)) === c.dia ? minDia(m.fim) : 24 * 60) })).sort((x, y) => x.a - y.a);
    let grupo = [], fimGrupo = -1; const grupos = [];
    for (const e of ord) { if (e.a >= fimGrupo && grupo.length) { grupos.push(grupo); grupo = []; } grupo.push(e); fimGrupo = Math.max(fimGrupo, e.b); }
    if (grupo.length) grupos.push(grupo);
    for (const g of grupos) { const faixas = []; for (const e of g) { let i = faixas.findIndex((f) => f <= e.a); if (i < 0) { i = faixas.length; faixas.push(0); } faixas[i] = e.b; e.f = i; } g.forEach((e) => (e.n = faixas.length)); }
    const abertos = intervalosDoDia(c.dia, c.prof).map(([a, b]) => `<div class="cal-aberto" style="top:${(a - ini) * px}px;height:${(b - a) * px}px"></div>`).join('');
    const bl = bloq.filter((b) => b.tipo === 'encerramento' || (c.prof ? b.profissional_id === c.chave : (!AG.prof || b.profissional_id === AG.prof))).map((b) => {
      const dIni = ymd(new Date(b.inicio)), dFim = ymd(new Date(b.fim));
      if (c.dia < dIni || c.dia > dFim) return '';
      const a = dIni === c.dia ? minDia(b.inicio) : 0; const z = dFim === c.dia ? minDia(b.fim) : 24 * 60;
      const t = Math.max(a, ini), u = Math.min(z, fim); if (u <= t) return '';
      return `<div class="cal-bloq" style="top:${(t - ini) * px}px;height:${(u - t) * px}px">${esc(b.motivo || (b.tipo === 'encerramento' ? 'Clínica fechada' : 'Ausência'))}</div>`;
    }).join('');
    const agora = c.dia === hoje ? (() => { const n = minDia(new Date().toISOString()); return n >= ini && n <= fim ? `<div class="cal-agora" style="top:${(n - ini) * px}px"></div>` : ''; })() : '';
    const evs = ord.map((e) => {
      const m = e.m; const top = (e.a - ini) * px; const h = Math.max(22, (e.b - e.a) * px - 2);
      const larg = 100 / e.n;
      const ass = m.origem === 'whatsapp' || m.origem === 'voz';
      return `<div class="ev ${m.estado} ${ass ? 'assistente' : ''}" data-id="${esc(m.id)}" style="top:${top}px;height:${h}px;left:calc(${e.f * larg}% + 3px);width:calc(${larg}% - 6px)" title="${esc(`${hm(m.inicio)} ${m.paciente} · ${m.servico}`)}">
        <b>${hm(m.inicio)} ${esc(m.paciente)}</b><span>${esc(m.servico)}${cols.length === 7 && !c.prof ? ` · ${esc(m.profissional)}` : ''}</span></div>`;
    }).join('');
    html += `<div class="cal-col" data-dia="${esc(c.dia)}" data-prof="${esc(c.prof?.id ?? '')}" style="height:${altura}px">${abertos}${bl}${agora}${evs}</div>`;
  }
  html += '</div></div>';
  corpo.innerHTML = html;
  $$('.ev', corpo).forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); abrirMarcacao(marc.find((m) => m.id === el.dataset.id), recarregar); }));
  $$('.cal-col', corpo).forEach((col) => col.addEventListener('click', (e) => {
    if (e.target !== col && !e.target.classList.contains('cal-aberto')) return;
    const r = col.getBoundingClientRect(); const min = ini + Math.floor((e.clientY - r.top) / px / 15) * 15;
    novaMarcacao({ data: col.dataset.dia, hora: hhmm(min), profissional_id: col.dataset.prof || AG.prof }, recarregar);
  }));
  const agora = $('.cal-agora', corpo); if (agora) $('.cal', corpo).scrollTop = Math.max(0, agora.offsetTop - 120);
}
function listaAgenda(corpo, marc, de, ate, recarregar) {
  const dias = []; for (let d = de; d <= ate; d = addDias(d, 1)) dias.push(d);
  corpo.innerHTML = `<div class="cartao dia-lista">${dias.map((d) => {
    const doDia = marc.filter((m) => ymd(new Date(m.inicio)) === d);
    return `<h3>${esc(rotuloDia(d))}</h3>${doDia.length ? `<div class="lista">${doDia.map((m) => `
      <button class="item" data-id="${esc(m.id)}"><span class="hora">${hm(m.inicio)}</span>
        <span class="meio"><b>${esc(m.paciente)}${m.animal ? ` · ${esc(m.animal)}` : ''}</b><span>${esc(m.servico)} · ${esc(m.profissional)}</span></span>
        <span class="etq ${m.estado}">${ESTADOS[m.estado]}</span></button>`).join('')}</div>` : '<p class="dim" style="margin:4px 0 10px">Sem marcações.</p>'}`;
  }).join('')}</div>`;
  $$('[data-id]', corpo).forEach((b) => (b.onclick = () => abrirMarcacao(marc.find((m) => m.id === b.dataset.id), recarregar)));
}

/* ---------- marcação: nova e detalhe ---------- */
function opcoesServico(sel = '') {
  return (S.base?.servicos ?? []).filter((s) => s.ativo || s.id === sel).map((s) => `<option value="${esc(s.id)}" ${s.id === sel ? 'selected' : ''}>${esc(s.nome)} · ${s.duracao_min} min${s.preco != null ? ' · ' + euros(s.preco) : ''}</option>`).join('');
}
function opcoesProf(servico, sel = '') {
  const ps = (S.base?.profissionais ?? []).filter((p) => (p.ativo || p.id === sel) && (!servico || (p.servicos ?? []).includes(servico) || p.id === sel));
  return ps.map((p) => `<option value="${esc(p.id)}" ${p.id === sel ? 'selected' : ''}>${esc(p.nome)}</option>`).join('');
}
function novaMarcacao(pre = {}, depois) {
  const inn = modal({ titulo: 'Nova marcação', corpo: `
    <form id="f-marc" class="grelha" novalidate>
      <div><label>Paciente<input id="m-busca" placeholder="Pesquisar por nome ou telefone" autocomplete="off" value="${esc(pre.pacienteNome ?? '')}"></label>
        <div id="m-sug"></div>
        <input type="hidden" name="paciente_id" value="${esc(pre.paciente_id ?? '')}">
        <button type="button" class="btn fantasma pequeno" id="m-novo" style="margin-top:6px">+ Paciente novo</button></div>
      <div id="m-novo-campos" class="grelha g2" hidden>
        <label>Nome<input name="p_nome" autocomplete="off"></label>
        <label>Telemóvel<input name="p_tel" inputmode="tel" placeholder="912 345 678"></label>
        <label>Email (opcional)<input name="p_email" type="email"></label>
        <label class="chk" style="align-self:end"><input type="checkbox" name="p_rgpd"> Consentiu o tratamento dos dados (RGPD)</label>
      </div>
      <div class="grelha g2">
        <label>Serviço<select name="servico_id" required><option value="">Escolher…</option>${opcoesServico(pre.servico_id)}</select></label>
        <label>Profissional<select name="profissional_id" required>${opcoesProf(pre.servico_id, pre.profissional_id)}</select></label>
        <label>Dia<input type="date" name="data" value="${esc(pre.data ?? ymd())}" required></label>
        <label>Hora<input type="time" name="hora" step="300" value="${esc(pre.hora ?? '')}" required></label>
      </div>
      <div><span class="dim" style="font-size:13px">Horários livres</span><div class="chips" id="m-slots" style="margin-top:6px"><span class="dim" style="font-size:13px">Escolha o serviço para ver os horários livres.</span></div></div>
      <label id="m-animal-l" hidden>Animal<select name="animal_id"><option value="">—</option></select></label>
      <label>Notas<textarea name="notas" rows="2" placeholder="Motivo ou observações"></textarea></label>
      <p class="erro" id="m-erro"></p>
    </form>`, pe: '<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-marc" id="m-ok">Marcar</button>' });
  const f = $('#f-marc', inn);
  const sug = $('#m-sug', inn);
  let novo = false;
  $('#m-novo', inn).onclick = () => { novo = !novo; $('#m-novo-campos', inn).hidden = !novo; $('#m-busca', inn).disabled = novo; f.paciente_id.value = ''; $('#m-novo', inn).textContent = novo ? 'Escolher paciente existente' : '+ Paciente novo'; if (novo) f.p_nome.focus(); };
  const buscar = atraso(async (q) => {
    if (q.length < 2) { sug.innerHTML = ''; return; }
    const j = await api('pacientes', { q }).catch(() => ({ pacientes: [] }));
    sug.innerHTML = j.pacientes.length ? `<div class="sugestoes">${j.pacientes.slice(0, 8).map((p) => `<button type="button" data-id="${esc(p.id)}" data-n="${esc(p.nome)}"><b>${esc(p.nome)}</b> <span class="dim">${esc(telFmt(p.telefone))}</span></button>`).join('')}</div>`
      : '<p class="nota">Nenhum paciente encontrado. Use "+ Paciente novo".</p>';
    $$('button', sug).forEach((b) => (b.onclick = () => { f.paciente_id.value = b.dataset.id; $('#m-busca', inn).value = b.dataset.n; sug.innerHTML = ''; carregarAnimais(b.dataset.id); }));
  });
  $('#m-busca', inn).addEventListener('input', (e) => { f.paciente_id.value = ''; buscar(e.target.value.trim()); });
  async function carregarAnimais(pid) {
    if (!ehVet() || !pid) return;
    const j = await api('paciente', { id: pid }).catch(() => null);
    if (!j?.animais?.length) return;
    $('#m-animal-l', inn).hidden = false;
    f.animal_id.innerHTML = '<option value="">—</option>' + j.animais.map((a) => `<option value="${esc(a.id)}">${esc(a.nome)}${a.especie ? ' · ' + esc(a.especie) : ''}</option>`).join('');
  }
  if (pre.paciente_id) carregarAnimais(pre.paciente_id);
  const slots = async () => {
    const box = $('#m-slots', inn);
    if (!f.servico_id.value || !f.data.value) return;
    box.innerHTML = '<span class="dim" style="font-size:13px">A procurar…</span>';
    const j = await api('slots', { servico_id: f.servico_id.value, data: f.data.value, profissional_id: f.profissional_id.value || null }).catch(() => ({ slots: [] }));
    const vistos = new Set(); const l = j.slots.filter((s) => (f.profissional_id.value ? s.profissional_id === f.profissional_id.value : true)).filter((s) => !vistos.has(s.inicio) && vistos.add(s.inicio));
    box.innerHTML = l.length ? l.slice(0, 48).map((s) => `<button type="button" data-h="${hm(s.inicio)}" data-p="${esc(s.profissional_id)}">${hm(s.inicio)}</button>`).join('') : '<span class="dim" style="font-size:13px">Sem horários livres neste dia. Pode escolher outra hora manualmente.</span>';
    $$('button', box).forEach((b) => (b.onclick = () => { f.hora.value = b.dataset.h; if (!f.profissional_id.value) f.profissional_id.value = b.dataset.p; $$('button', box).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }));
  };
  f.servico_id.onchange = () => { const atual = f.profissional_id.value; f.profissional_id.innerHTML = opcoesProf(f.servico_id.value, atual); slots(); };
  f.profissional_id.onchange = slots; f.data.onchange = slots;
  if (pre.servico_id) slots();
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); const d = lerForm(f); const err = $('#m-erro', inn); err.textContent = '';
    if (!novo && !d.paciente_id) { err.textContent = 'Escolha um paciente ou crie um novo.'; return; }
    if (novo && (!d.p_nome || !d.p_tel)) { err.textContent = 'Indique o nome e o telemóvel do paciente.'; return; }
    if (!d.servico_id || !d.profissional_id || !d.data || !d.hora) { err.textContent = 'Preencha serviço, profissional, dia e hora.'; return; }
    await ocupado($('#m-ok', inn), async () => {
      try {
        await api('marcacao_criar', { servico_id: d.servico_id, profissional_id: d.profissional_id, inicio: `${d.data}T${d.hora}`, notas: d.notas, animal_id: d.animal_id || null,
          ...(novo ? { paciente: { nome: d.p_nome, telefone: d.p_tel, email: d.p_email, consentimento_rgpd: d.p_rgpd } } : { paciente_id: d.paciente_id }) });
        fecharModal(); aviso('Marcação criada.'); depois?.();
      } catch (x) { err.textContent = x.message; }
    });
  });
}
function abrirMarcacao(m, depois) {
  if (!m) return;
  const assistente = m.origem === 'whatsapp' || m.origem === 'voz';
  const inn = modal({ titulo: `${m.paciente}`, corpo: `
    <dl class="info">
      <dt>Quando</dt><dd><b>${esc(fmt(m.inicio, { weekday: 'long', day: 'numeric', month: 'long' }))}</b>, ${hm(m.inicio)}–${hm(m.fim)}</dd>
      <dt>Serviço</dt><dd>${esc(m.servico)}${m.preco != null ? ' · ' + euros(m.preco) : ''}</dd>
      <dt>Profissional</dt><dd>${esc(m.profissional)}</dd>
      ${m.animal ? `<dt>Animal</dt><dd>${esc(m.animal)}</dd>` : ''}
      <dt>Telemóvel</dt><dd><a href="tel:${esc(m.telefone)}">${esc(telFmt(m.telefone))}</a></dd>
      <dt>Estado</dt><dd><span class="etq ${m.estado}">${ESTADOS[m.estado]}</span>${m.confirmada_paciente_em ? ' <span class="dim">· presença confirmada pelo paciente</span>' : ''}</dd>
      <dt>Origem</dt><dd>${esc(ORIGENS[m.origem] ?? m.origem)}${assistente ? ' (assistente)' : ''} · ${dataHora(m.criado_em)}</dd>
      <dt>Lembrete</dt><dd>${m.lembrete_enviado_em ? 'Enviado ' + dataHora(m.lembrete_enviado_em) : 'Ainda não enviado'}</dd>
    </dl>
    <div class="linha">${['confirmada', 'concluida', 'faltou'].filter((e) => e !== m.estado).map((e) => `<button class="btn pequeno" data-estado="${e}">Marcar como ${ESTADOS[e].toLowerCase()}</button>`).join('')}
      ${m.estado !== 'cancelada' ? '<button class="btn pequeno perigo" data-estado="cancelada">Cancelar marcação</button>' : ''}</div>
    <form id="f-rem" class="grelha" style="border-top:1px solid var(--linha);padding-top:16px" novalidate>
      <h3>Alterar</h3>
      <div class="grelha g2">
        <label>Dia<input type="date" name="data" value="${esc(ymd(new Date(m.inicio)))}"></label>
        <label>Hora<input type="time" name="hora" step="300" value="${hm(m.inicio)}"></label>
        <label>Profissional<select name="profissional_id">${opcoesProf(null, m.profissional_id)}</select></label>
        <label>Serviço<select name="servico_id">${opcoesServico(m.servico_id)}</select></label>
      </div>
      <label>Notas<textarea name="notas" rows="2">${esc(m.notas ?? '')}</textarea></label>
      <p class="erro" id="r-erro"></p>
    </form>`,
  pe: `<a class="btn fantasma" href="#pacientes" id="r-ficha">Ficha do paciente</a><span style="flex:1"></span><button class="btn" data-fechar>Fechar</button><button class="btn primario" form="f-rem" id="r-ok">Guardar alterações</button>` });
  $('#r-ficha', inn).onclick = (e) => { e.preventDefault(); fichaPaciente(m.paciente_id, depois); };
  $$('[data-estado]', inn).forEach((b) => (b.onclick = async () => {
    const e = b.dataset.estado;
    if (e === 'cancelada' && !(await confirmar('Cancelar marcação', `Cancelar a marcação de ${esc(m.paciente)} às ${hm(m.inicio)}? O paciente não é avisado automaticamente.`, { perigo: true, ok: 'Cancelar marcação' }))) return;
    try { await api('marcacao_atualizar', { id: m.id, estado: e }); fecharModal(); aviso('Marcação atualizada.'); depois?.(); } catch (x) { aviso(x.message, 'mal'); }
  }));
  $('#f-rem', inn).addEventListener('submit', async (e) => {
    e.preventDefault(); const d = lerForm(e.target);
    const mudouHora = `${d.data}T${d.hora}` !== paraInput(m.inicio);
    await ocupado($('#r-ok', inn), async () => {
      try {
        await api('marcacao_atualizar', { id: m.id, notas: d.notas, profissional_id: d.profissional_id, servico_id: d.servico_id, ...(mudouHora ? { inicio: `${d.data}T${d.hora}` } : {}) });
        fecharModal(); aviso(mudouHora ? 'Marcação remarcada. O paciente não é avisado automaticamente.' : 'Alterações guardadas.'); depois?.();
      } catch (x) { $('#r-erro', inn).textContent = x.message; }
    });
  });
}

/* ---------- Pacientes ---------- */
VISTAS.pacientes = async (v, ativo) => {
  v.innerHTML = `<div class="cab"><div><h1>Pacientes</h1><p id="p-total"></p></div><button class="btn primario" id="b-novo">Novo paciente</button></div>
    <div class="cartao"><input id="p-busca" placeholder="Pesquisar por nome, telefone ou email" style="margin-bottom:12px" autocomplete="off">
    <div id="p-lista"><div class="carregar"></div></div></div>`;
  let pagina = 0; let todos = [];
  const carregar = async (mais = false) => {
    if (!mais) { pagina = 0; todos = []; }
    const j = await api('pacientes', { q: $('#p-busca', v).value.trim(), pagina }); if (!ativo()) return;
    todos = todos.concat(j.pacientes);
    $('#p-total', v).textContent = `${j.total} pacientes`;
    $('#p-lista', v).innerHTML = todos.length ? `<div class="scroll"><table class="tabela stack"><thead><tr><th>Nome</th><th>Telemóvel</th><th>Marcações</th><th>Próxima</th><th>Última</th><th>RGPD</th></tr></thead><tbody>
      ${todos.map((p) => `<tr class="clicavel" data-id="${esc(p.id)}"><td><b>${esc(p.nome)}</b></td><td>${esc(telFmt(p.telefone))}</td><td class="num">${p.marcacoes}</td>
        <td>${p.proxima ? dataCurta(p.proxima) + ' ' + hm(p.proxima) : '—'}</td><td>${p.ultima ? dataCurta(p.ultima) : '—'}</td><td>${p.consentimento_rgpd ? 'Sim' : '<span class="dim">Não</span>'}</td></tr>`).join('')}
      </tbody></table></div>${j.pacientes.length === 50 ? '<div class="linha" style="justify-content:center;margin-top:12px"><button class="btn" id="p-mais">Carregar mais</button></div>' : ''}`
      : '<div class="vazio">Nenhum paciente encontrado.</div>';
    $$('tr[data-id]', v).forEach((tr) => (tr.onclick = () => fichaPaciente(tr.dataset.id, () => carregar())));
    const mais_ = $('#p-mais', v); if (mais_) mais_.onclick = () => { pagina++; carregar(true); };
  };
  $('#p-busca', v).addEventListener('input', atraso(() => carregar(), 300));
  $('#b-novo', v).onclick = () => editarPaciente(null, () => carregar());
  await carregar();
  if (S.abrirPaciente) { const id = S.abrirPaciente; S.abrirPaciente = null; fichaPaciente(id, () => carregar()); }
};
function editarPaciente(p, depois) {
  const inn = modal({ titulo: p ? 'Editar paciente' : 'Novo paciente', corpo: `
    <form id="f-pac" class="grelha" novalidate>
      <div class="grelha g2">
        <label>Nome<input name="nome" value="${esc(p?.nome ?? '')}" required></label>
        <label>Telemóvel<input name="telefone" inputmode="tel" value="${esc(p?.telefone ?? '')}" required></label>
        <label>Email<input type="email" name="email" value="${esc(p?.email ?? '')}"></label>
        <label>Data de nascimento<input type="date" name="data_nascimento" value="${esc(p?.data_nascimento ? String(p.data_nascimento).slice(0, 10) : '')}"></label>
      </div>
      <label>Notas internas<textarea name="notas" rows="3">${esc(p?.notas ?? '')}</textarea></label>
      <label class="chk"><input type="checkbox" name="consentimento_rgpd" ${p?.consentimento_rgpd ? 'checked' : ''}> O paciente consentiu o tratamento dos dados (RGPD)</label>
      <p class="erro" id="pac-erro"></p></form>`,
  pe: '<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-pac" id="pac-ok">Guardar</button>' });
  $('#f-pac', inn).addEventListener('submit', async (e) => {
    e.preventDefault(); const d = lerForm(e.target);
    if (!d.nome || !d.telefone) { $('#pac-erro', inn).textContent = 'Nome e telemóvel são obrigatórios.'; return; }
    await ocupado($('#pac-ok', inn), async () => {
      try { const r = await api('paciente_guardar', { id: p?.id ?? null, ...d }); fecharModal(); aviso('Paciente guardado.'); depois?.(r.id); }
      catch (x) { $('#pac-erro', inn).textContent = x.message; }
    });
  });
}
async function fichaPaciente(id, depois) {
  modal({ titulo: 'Paciente', corpo: '<div class="carregar"></div>', largura: 'largo' });
  const j = await api('paciente', { id }).catch((x) => { aviso(x.message, 'mal'); fecharModal(); return null; });
  if (!j) return;
  const p = j.paciente; const futuras = j.marcacoes.filter((m) => new Date(m.inicio) > new Date() && ['pendente', 'confirmada'].includes(m.estado));
  const inn = modal({ titulo: p.nome, largura: 'largo', corpo: `
    <div class="duas">
      <section class="grelha">
        <dl class="info">
          <dt>Telemóvel</dt><dd><a href="tel:${esc(p.telefone)}">${esc(telFmt(p.telefone))}</a></dd>
          <dt>Email</dt><dd>${esc(p.email ?? '—')}</dd>
          <dt>Nascimento</dt><dd>${p.data_nascimento ? esc(new Date(p.data_nascimento).toLocaleDateString('pt-PT', { timeZone: 'UTC' })) : '—'}</dd>
          <dt>RGPD</dt><dd>${p.consentimento_rgpd ? 'Consentiu em ' + dataHora(p.consentimento_em) : 'Sem consentimento registado'}</dd>
          <dt>Origem</dt><dd>${esc(ORIGENS[p.origem] ?? p.origem ?? '—')} · desde ${dataCurta(p.criado_em)}</dd>
          ${p.notas ? `<dt>Notas</dt><dd style="white-space:pre-wrap">${esc(p.notas)}</dd>` : ''}
        </dl>
        <h3>Marcações</h3>
        <div class="lista">${j.marcacoes.length ? j.marcacoes.map((m) => `<button class="item" data-m="${esc(m.id)}"><span class="meio"><b>${esc(dataCurta(m.inicio))} · ${hm(m.inicio)}</b><span>${esc(m.servico)} · ${esc(m.profissional)}${m.animal ? ' · ' + esc(m.animal) : ''}</span></span><span class="etq ${m.estado}">${ESTADOS[m.estado]}</span></button>`).join('') : '<p class="dim">Sem marcações.</p>'}</div>
      </section>
      <section class="grelha" style="align-content:start">
        <div class="cartao"><h3>Próximas</h3>${futuras.length ? futuras.map((m) => `<p style="margin:4px 0"><b>${esc(dataCurta(m.inicio))} ${hm(m.inicio)}</b> · ${esc(m.servico)}</p>`).join('') : '<p class="dim" style="margin:0">Nenhuma.</p>'}</div>
        ${ehVet() ? `<div class="cartao"><div class="linha entre"><h3 style="margin:0">Animais</h3><button class="btn pequeno" id="b-animal">Adicionar</button></div>
          ${j.animais.length ? j.animais.map((a) => `<p style="margin:8px 0 0"><b>${esc(a.nome)}</b> <span class="dim">${esc([a.especie, a.raca].filter(Boolean).join(' · '))}</span></p>`).join('') : '<p class="dim" style="margin:8px 0 0">Sem animais registados.</p>'}</div>` : ''}
        <div class="cartao"><h3>Contactos com o assistente</h3>
          ${j.conversas.map((c) => `<button class="item" data-conv="${esc(c.id)}"><span class="meio"><b>WhatsApp · ${dataCurta(c.criado_em)}</b><span>${c.estado === 'handoff' ? 'À espera da equipa' : c.estado === 'aberta' ? 'Ativa' : 'Fechada'}</span></span></button>`).join('')}
          ${j.chamadas.map((c) => `<button class="item" data-cham="${esc(c.id)}"><span class="meio"><b>Chamada · ${dataCurta(c.iniciada_em)}</b><span>${esc(c.resumo ?? duracao(c.duracao_s))}</span></span></button>`).join('')}
          ${!j.conversas.length && !j.chamadas.length ? '<p class="dim" style="margin:0">Sem contactos registados.</p>' : ''}</div>
      </section>
    </div>`,
  pe: `${ehAdmin() ? '<button class="btn perigo" id="b-apagar">Apagar dados (RGPD)</button>' : ''}<span style="flex:1"></span><button class="btn" id="b-editar">Editar</button><button class="btn primario" id="b-marcar">Nova marcação</button>` });
  $('#b-editar', inn).onclick = () => editarPaciente(p, () => { fichaPaciente(id, depois); depois?.(); });
  $('#b-marcar', inn).onclick = () => novaMarcacao({ paciente_id: p.id, pacienteNome: p.nome }, () => fichaPaciente(id, depois));
  $$('[data-m]', inn).forEach((b) => (b.onclick = () => abrirMarcacao(j.marcacoes.find((m) => m.id === b.dataset.m), () => fichaPaciente(id, depois))));
  $$('[data-conv]', inn).forEach((b) => (b.onclick = () => { S.abrirConversa = b.dataset.conv; fecharModal(); location.hash = 'conversas'; if (location.hash === '#conversas') rota(); }));
  $$('[data-cham]', inn).forEach((b) => (b.onclick = () => verChamada(b.dataset.cham)));
  const ba = $('#b-animal', inn); if (ba) ba.onclick = () => editarAnimal(p.id, () => fichaPaciente(id, depois));
  const bap = $('#b-apagar', inn);
  if (bap) bap.onclick = async () => {
    if (!(await confirmar('Apagar dados do paciente', `Isto anonimiza o nome, telefone, email, notas, conversas e transcrições de <b>${esc(p.nome)}</b> e cancela as marcações futuras. Não é possível desfazer.`, { perigo: true, ok: 'Apagar dados', escrever: 'APAGAR' }))) return;
    try { await api('paciente_apagar', { id: p.id }); fecharModal(); aviso('Dados do paciente apagados.'); depois?.(); } catch (x) { aviso(x.message, 'mal'); }
  };
}
function editarAnimal(pid, depois) {
  const inn = modal({ id: 'modal2', largura: 'pequeno', titulo: 'Novo animal', corpo: `<form id="f-an" class="grelha" novalidate>
    <label>Nome<input name="nome" required></label><div class="grelha g2"><label>Espécie<input name="especie" placeholder="Cão, gato…"></label><label>Raça<input name="raca"></label></div>
    <label>Data de nascimento<input type="date" name="data_nascimento"></label><label>Notas<textarea name="notas" rows="2"></textarea></label><p class="erro" id="an-erro"></p></form>`,
  pe: '<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-an">Guardar</button>' });
  $('#f-an', inn).addEventListener('submit', async (e) => {
    e.preventDefault(); const d = lerForm(e.target);
    try { await api('animal_guardar', { paciente_id: pid, ...d }); fecharModal('modal2'); depois?.(); } catch (x) { $('#an-erro', inn).textContent = x.message; }
  });
}

/* ---------- Conversas ---------- */
const CV = { filtro: 'todas', aberta: null };
VISTAS.conversas = async (v, ativo) => {
  if (S.abrirConversa) { CV.aberta = S.abrirConversa; S.abrirConversa = null; CV.filtro = 'todas'; }
  v.innerHTML = `<div class="cab"><div><h1>Conversas</h1><p>WhatsApp do assistente. Quando uma conversa passa à equipa, o assistente deixa de responder até a devolver.</p></div></div>
    <div class="conv" id="conv">
      <div class="conv-lista">
        <div class="conv-filtros">
          <div class="seg">${[['todas', 'Ativas'], ['handoff', 'Equipa'], ['fechada', 'Fechadas']].map(([k, t]) => `<button data-f="${k}" aria-selected="${CV.filtro === k}">${t}</button>`).join('')}</div>
          <input id="cv-busca" placeholder="Pesquisar nome ou número" autocomplete="off">
        </div>
        <div class="conv-itens" id="cv-itens"><div class="carregar"></div></div>
      </div>
      <div class="fio" id="cv-fio"><div class="vazio" style="margin:auto">Escolha uma conversa.</div></div>
    </div>`;
  let lista = [];
  const desenharLista = async () => {
    const j = await api('conversas', { filtro: CV.filtro, q: $('#cv-busca', v).value.trim() }); if (!ativo()) return;
    lista = j.conversas;
    $('#cv-itens', v).innerHTML = lista.length ? lista.map((c) => `
      <button class="conv-item" data-id="${esc(c.id)}" aria-current="${c.id === CV.aberta}">
        <b>${esc(c.nome || telFmt(c.contacto))}</b><small>${relativo(c.ultima_mensagem_em)}</small>
        <p>${c.ultima ? (c.ultima.direcao === 'saida' ? (c.ultima.autor === 'humano' ? 'Equipa: ' : 'Assistente: ') : '') + esc(c.ultima.conteudo) : ''}</p>
        <span class="marcas">${c.nao_lida ? '<span class="ponto" title="Por ler"></span>' : ''}${c.estado === 'handoff' ? '<span class="etq handoff">Equipa</span>' : ''}${c.estado === 'fechada' ? '<span class="etq">Fechada</span>' : ''}${c.canal === 'voz' ? '<span class="etq">Voz</span>' : ''}</span>
      </button>`).join('') : '<div class="vazio">Sem conversas.</div>';
    $$('.conv-item', v).forEach((b) => (b.onclick = () => { CV.aberta = b.dataset.id; $$('.conv-item', v).forEach((x) => x.setAttribute('aria-current', String(x === b))); abrirFio(); }));
  };
  let ultimaAssinatura = '';
  const abrirFio = async (silencioso = false) => {
    const fio = $('#cv-fio', v); if (!CV.aberta) return;
    $('#conv', v).classList.add('com-fio');
    if (!silencioso) { fio.innerHTML = '<div class="carregar" style="margin:auto"></div>'; ultimaAssinatura = ''; }
    const j = await api('conversa', { id: CV.aberta }).catch((x) => { fio.innerHTML = `<div class="vazio">${esc(x.message)}</div>`; return null; });
    if (!j || !ativo()) return;
    const assin = j.mensagens.length + ':' + (j.mensagens.at(-1)?.id ?? '') + ':' + j.conversa.estado + ':' + JSON.stringify(j.mensagens.at(-1)?.meta ?? {});
    if (silencioso && assin === ultimaAssinatura) return;
    ultimaAssinatura = assin;
    const c = j.conversa; const caixa = $('.fio-msgs', fio); const noFim = !caixa || caixa.scrollHeight - caixa.scrollTop - caixa.clientHeight < 60;
    const rascunho = $('#cv-txt', fio)?.value ?? ''; const focado = document.activeElement?.id === 'cv-txt';
    let diaAnt = '';
    const msgs = j.mensagens.map((m) => {
      const d = ymd(new Date(m.criado_em)); const sep = d !== diaAnt ? `<div class="msg-dia">${esc(rotuloDia(d, { weekday: 'short', day: 'numeric', month: 'short' }))}</div>` : ''; diaAnt = d;
      const autor = m.direcao === 'entrada' ? '' : m.autor === 'humano' ? `Equipa${m.meta?.por ? ' · ' + m.meta.por : ''}` : m.autor === 'sistema' ? 'Automático' : 'Assistente';
      const est = m.direcao === 'saida' ? ({ sent: ' · enviada', delivered: ' · entregue', read: ' · lida', failed: ' · falhou' }[m.meta?.estado] ?? '') : '';
      return `${sep}<div class="msg ${m.direcao} ${m.autor}">${m.conteudo ? esc(m.conteudo) : `<i>[${esc(m.tipo)}]</i>`}<small>${autor ? esc(autor) + ' · ' : ''}${hm(m.criado_em)}${est}</small></div>`;
    }).join('');
    fio.innerHTML = `
      <div class="fio-cab"><button class="icone so-mob" id="cv-voltar" aria-label="Voltar">${ico('esq')}</button>
        <div class="quem"><b>${esc(c.nome || telFmt(c.contacto))}</b><span>${esc(telFmt(c.contacto))}${c.motivo_handoff ? ' · ' + esc(c.motivo_handoff) : ''}</span></div>
        <span class="etq ${c.estado}">${c.estado === 'handoff' ? 'Com a equipa' : c.estado === 'aberta' ? 'Assistente ativo' : 'Fechada'}</span>
        ${c.pac_id ? '<button class="btn pequeno" id="cv-ficha">Ficha</button>' : ''}
        ${c.estado === 'handoff' ? '<button class="btn pequeno" data-e="aberta">Devolver ao assistente</button>' : c.estado === 'aberta' ? '<button class="btn pequeno" data-e="handoff">Assumir conversa</button>' : ''}
        ${c.estado !== 'fechada' ? '<button class="btn pequeno fantasma" data-e="fechada">Fechar</button>' : ''}
      </div>
      <div class="fio-msgs">${msgs || '<div class="vazio">Sem mensagens.</div>'}</div>
      ${c.estado === 'fechada' ? '<div class="fio-aviso">Conversa fechada. Se a pessoa voltar a escrever, abre-se uma conversa nova.</div>'
        : j.janela_aberta ? `<form class="fio-escrever" id="cv-form"><textarea id="cv-txt" rows="1" placeholder="Escrever como equipa… (Enter envia, Shift+Enter muda de linha)">${esc(rascunho)}</textarea><button class="btn primario" id="cv-env">Enviar</button></form>`
        : '<div class="fio-aviso">Passaram mais de 24 horas desde a última mensagem da pessoa: o WhatsApp não permite responder com texto livre. Ligue-lhe ou espere que volte a escrever.</div>'}`;
    const cx = $('.fio-msgs', fio); if (noFim || !silencioso) cx.scrollTop = cx.scrollHeight;
    const tx = $('#cv-txt', fio); if (tx && focado) { tx.focus(); tx.setSelectionRange(tx.value.length, tx.value.length); }
    $('#cv-voltar', fio).onclick = () => { $('#conv', v).classList.remove('com-fio'); CV.aberta = null; };
    const bf = $('#cv-ficha', fio); if (bf) bf.onclick = () => fichaPaciente(c.pac_id);
    $$('[data-e]', fio).forEach((b) => (b.onclick = async () => {
      try { await api('conversa_estado', { id: c.id, estado: b.dataset.e }); aviso(b.dataset.e === 'aberta' ? 'O assistente volta a responder.' : b.dataset.e === 'handoff' ? 'Conversa assumida pela equipa.' : 'Conversa fechada.'); abrirFio(); desenharLista(); }
      catch (x) { aviso(x.message, 'mal'); }
    }));
    const form = $('#cv-form', fio);
    if (form) {
      const txt = $('#cv-txt', form);
      txt.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
      form.addEventListener('submit', async (e) => {
        e.preventDefault(); const t = txt.value.trim(); if (!t) return;
        await ocupado($('#cv-env', form), async () => {
          try { await api('conversa_responder', { id: c.id, texto: t }); txt.value = ''; abrirFio(); desenharLista(); } catch (x) { aviso(x.message, 'mal'); }
        });
      });
    }
    atualizarBadges();
  };
  $$('.conv-filtros .seg button', v).forEach((b) => (b.onclick = () => { CV.filtro = b.dataset.f; $$('.conv-filtros .seg button', v).forEach((x) => x.setAttribute('aria-selected', String(x === b))); desenharLista(); }));
  $('#cv-busca', v).addEventListener('input', atraso(desenharLista, 300));
  await desenharLista();
  if (CV.aberta) abrirFio();
  S.timers.push(setInterval(() => { if (document.hidden || !ativo()) return; desenharLista(); if (CV.aberta) abrirFio(true); }, 12000));
};

/* ---------- Chamadas ---------- */
VISTAS.chamadas = async (v, ativo) => {
  const j = await api('chamadas'); if (!ativo()) return;
  v.innerHTML = `<div class="cab"><div><h1>Chamadas</h1><p>Chamadas atendidas pelo assistente de voz, com resumo e transcrição.</p></div></div>
    <div class="cartao">${j.chamadas.length ? `<div class="scroll"><table class="tabela stack"><thead><tr><th>Data</th><th>Quem ligou</th><th>Duração</th><th>Resultado</th><th>Resumo</th></tr></thead><tbody>
    ${j.chamadas.map((c) => `<tr class="clicavel" data-id="${esc(c.id)}"><td>${dataHora(c.iniciada_em)}</td><td>${esc(c.paciente ?? telFmt(c.numero_origem) ?? 'Desconhecido')}</td><td class="num">${duracao(c.duracao_s)}</td>
      <td>${c.resultado === 'success' ? '<span class="etq confirmada">Resolvida</span>' : c.resultado === 'failure' ? '<span class="etq faltou">Por resolver</span>' : '<span class="etq">—</span>'}</td>
      <td style="max-width:420px">${esc(c.resumo ?? '')}</td></tr>`).join('')}</tbody></table></div>`
    : `<div class="vazio">Ainda não há chamadas.${S.sup ? ' Ligue um número de voz à clínica em Definições › Ligações.' : ''}</div>`}</div>`;
  $$('tr[data-id]', v).forEach((tr) => (tr.onclick = () => verChamada(tr.dataset.id)));
};
async function verChamada(id) {
  const j = await api('chamada', { id }).catch((x) => { aviso(x.message, 'mal'); return null; }); if (!j) return;
  const c = j.chamada;
  modal({ titulo: `Chamada de ${c.paciente ?? telFmt(c.numero_origem) ?? 'número desconhecido'}`, largura: 'largo', corpo: `
    <dl class="info"><dt>Quando</dt><dd>${dataHora(c.iniciada_em)}</dd><dt>Duração</dt><dd>${duracao(c.duracao_s)}</dd>${c.resumo ? `<dt>Resumo</dt><dd>${esc(c.resumo)}</dd>` : ''}</dl>
    <div class="fio-msgs" style="border-radius:10px;max-height:52vh">${(c.transcricao ?? []).filter((t) => t.message).map((t) => `<div class="msg ${t.role === 'agent' ? 'saida' : 'entrada'}">${esc(t.message)}<small>${t.role === 'agent' ? 'Assistente' : 'Paciente'}${t.time_in_call_secs != null ? ' · ' + duracao(t.time_in_call_secs) : ''}</small></div>`).join('') || '<div class="vazio">Sem transcrição.</div>'}</div>` });
}

/* ---------- Definições ---------- */
const TABS = [['clinica', 'Clínica'], ['marca', 'Marca'], ['horario', 'Horário'], ['servicos', 'Serviços'], ['profissionais', 'Profissionais'], ['assistente', 'Assistente'], ['faqs', 'Perguntas frequentes'],
  ['mensagens', 'Mensagens automáticas'], ['fechos', 'Fechos e ausências'], ['equipa', 'Equipa'], ['plano', 'Pacote e faturação'], ['ligacoes', 'Ligações']];
let tabAtual = 'clinica';
VISTAS.definicoes = async (v, ativo) => {
  const cfg = await api('config'); if (!ativo()) return;
  const tabs = TABS.filter(([k]) => (k !== 'ligacoes' || S.sup || cfg.canais.length) && (!['marca', 'plano'].includes(k) || ehAdmin()));
  v.innerHTML = `<div class="cab"><div><h1>Definições</h1><p>${ehAdmin() ? 'Tudo o que o assistente sabe e faz vem daqui.' : 'Só administradores podem alterar as definições.'}</p></div></div>
    <div class="defs"><div class="defs-tabs" role="tablist">${tabs.map(([k, t]) => `<button role="tab" data-t="${k}" aria-selected="${k === tabAtual}">${t}</button>`).join('')}</div><div id="def-corpo"></div></div>`;
  const recarregar = async () => { const n = await api('config'); Object.assign(cfg, n); S.base = { servicos: n.servicos, profissionais: n.profissionais, horario: n.horario }; abrir(tabAtual); };
  const abrir = (k) => {
    tabAtual = k; $$('.defs-tabs button', v).forEach((b) => b.setAttribute('aria-selected', String(b.dataset.t === k)));
    const c = $('#def-corpo', v); DEF[k](c, cfg, recarregar);
    if (!ehAdmin()) $$('input,select,textarea,button.primario,button.perigo,[data-editar]', c).forEach((el) => { if (!el.closest('[data-sempre]')) el.disabled = true; });
  };
  $$('.defs-tabs button', v).forEach((b) => (b.onclick = () => abrir(b.dataset.t)));
  abrir(tabs.some(([k]) => k === tabAtual) ? tabAtual : 'clinica');
};
async function guardar(secao, dados, btn, msg = 'Guardado.') {
  return ocupado(btn, async () => { try { await api('config_guardar', { secao, dados }); aviso(msg); return true; } catch (x) { aviso(x.message, 'mal'); return false; } });
}
function editorHorario(linhas, chaves = ['abre', 'fecha']) {
  return `<div class="horario">${ORDEM_DIAS.map((d) => {
    const ints = linhas.filter((h) => h.dia_semana === d).map((h) => [String(h[chaves[0]]).slice(0, 5), String(h[chaves[1]]).slice(0, 5)]);
    return `<div class="horario-l" data-dia="${d}"><b>${DIAS[d]}</b><label class="chk"><input type="checkbox" data-aberto ${ints.length ? 'checked' : ''}> Aberto</label>
      <div class="ints" ${ints.length ? '' : 'hidden'}>
        <input type="time" value="${ints[0]?.[0] ?? '09:00'}" data-i="0a"> – <input type="time" value="${ints[0]?.[1] ?? '13:00'}" data-i="0b">
        <span class="dim">e</span>
        <input type="time" value="${ints[1]?.[0] ?? ''}" data-i="1a"> – <input type="time" value="${ints[1]?.[1] ?? ''}" data-i="1b">
      </div></div>`;
  }).join('')}<p class="nota">Deixe o segundo intervalo vazio se não houver pausa.</p></div>`;
}
function ligarHorario(el) { $$('.horario-l', el).forEach((l) => ($('[data-aberto]', l).onchange = (e) => ($('.ints', l).hidden = !e.target.checked))); }
function lerHorario(el, chaves = ['abre', 'fecha']) {
  const out = [];
  for (const l of $$('.horario-l', el)) {
    if (!$('[data-aberto]', l).checked) continue;
    const d = +l.dataset.dia; const v = (k) => $(`[data-i="${k}"]`, l).value;
    for (const i of ['0', '1']) if (v(i + 'a') && v(i + 'b')) out.push({ dia_semana: d, [chaves[0]]: v(i + 'a'), [chaves[1]]: v(i + 'b') });
  }
  return out;
}
const DEF = {
  clinica(c, cfg) {
    const k = cfg.clinica;
    c.innerHTML = `<form class="cartao form-cartao" id="f-cl" novalidate><h2>Dados da clínica</h2>
      <div class="grelha g2"><label>Nome<input name="nome" value="${esc(k.nome)}"></label><label>Tipo<input value="${esc(TIPOS[k.tipo] ?? k.tipo)}" disabled></label>
      <label>Telefone<input name="telefone" value="${esc(k.telefone ?? '')}"></label><label>Email<input name="email" type="email" value="${esc(k.email ?? '')}"></label>
      <label>Morada<input name="morada" value="${esc(k.morada ?? '')}"></label><label>Cidade<input name="cidade" value="${esc(k.cidade ?? '')}"></label>
      <label>NIF<input name="nif" value="${esc(k.nif ?? '')}"></label></div>
      <p class="nota">O assistente usa o nome, a morada e o telefone para responder às pessoas.</p>
      <div class="linha fim"><button class="btn primario" id="cl-ok">Guardar</button></div></form>`;
    $('#f-cl', c).addEventListener('submit', async (e) => { e.preventDefault(); if (await guardar('clinica', lerForm(e.target), $('#cl-ok', c))) { const cl = S.clinicas.find((x) => x.id === S.cid); if (cl) cl.nome = e.target.nome.value; } });
  },
  horario(c, cfg, rec) {
    c.innerHTML = `<form class="cartao form-cartao" id="f-h"><h2>Horário de funcionamento</h2><p class="nota" style="margin-top:-8px">Usado para os horários livres de todos os profissionais sem horário próprio.</p>
      ${editorHorario(cfg.horario)}<div class="linha fim"><button class="btn primario" id="h-ok">Guardar horário</button></div></form>`;
    ligarHorario(c);
    $('#f-h', c).addEventListener('submit', async (e) => { e.preventDefault(); if (await guardar('horario', { horario: lerHorario(c) }, $('#h-ok', c))) rec(); });
  },
  servicos(c, cfg, rec) {
    c.innerHTML = `<div class="cartao"><div class="linha entre" style="margin-bottom:10px"><h2>Serviços</h2><button class="btn primario" data-editar="">Novo serviço</button></div>
      <div class="scroll"><table class="tabela stack"><thead><tr><th>Serviço</th><th>Duração</th><th>Preço</th><th>Profissionais</th><th>Estado</th></tr></thead><tbody>
      ${cfg.servicos.map((s) => `<tr class="clicavel" data-editar="${esc(s.id)}"><td><b>${esc(s.nome)}</b></td><td>${s.duracao_min} min</td><td>${s.preco != null ? euros(s.preco) : '<span class="dim">—</span>'}</td>
        <td>${cfg.profissionais.filter((p) => (p.servicos ?? []).includes(s.id)).map((p) => esc(p.nome)).join(', ') || '<span style="color:var(--mal)">Nenhum</span>'}</td><td>${s.ativo ? 'Ativo' : '<span class="dim">Inativo</span>'}</td></tr>`).join('')}
      </tbody></table></div><p class="nota">O assistente só marca serviços ativos que tenham pelo menos um profissional. Sem preço definido, o assistente não fala de preços.</p></div>`;
    $$('[data-editar]', c).forEach((el) => (el.onclick = () => {
      if (!ehAdmin()) return;
      const s = cfg.servicos.find((x) => x.id === el.dataset.editar) ?? { ativo: true };
      const inn = modal({ titulo: s.id ? 'Editar serviço' : 'Novo serviço', corpo: `<form id="f-sv" class="grelha" novalidate>
        <label>Nome<input name="nome" value="${esc(s.nome ?? '')}"></label>
        <div class="grelha g2"><label>Duração (minutos)<input name="duracao_min" type="number" min="5" max="480" step="5" value="${esc(s.duracao_min ?? 30)}"></label>
        <label>Preço em € (opcional)<input name="preco" type="number" min="0" step="0.01" value="${esc(s.preco ?? '')}"></label></div>
        <label>Descrição para o assistente<textarea name="descricao" rows="2">${esc(s.descricao ?? '')}</textarea></label>
        <fieldset style="border:1px solid var(--linha);border-radius:8px;padding:12px"><legend class="dim" style="font-size:13px">Quem faz este serviço</legend>
          <div class="grelha g2">${cfg.profissionais.filter((p) => p.ativo).map((p) => `<label class="chk"><input type="checkbox" name="profissionais" data-lista value="${esc(p.id)}" ${(p.servicos ?? []).includes(s.id) || !s.id ? 'checked' : ''}> ${esc(p.nome)}</label>`).join('')}</div></fieldset>
        <label class="chk"><input type="checkbox" name="ativo" ${s.ativo ? 'checked' : ''}> Ativo (disponível para marcação)</label><p class="erro" id="sv-erro"></p></form>`,
      pe: '<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-sv" id="sv-ok">Guardar</button>' });
      $('#f-sv', inn).addEventListener('submit', async (e) => { e.preventDefault(); const d = lerForm(e.target); d.profissionais ||= [];
        if (await guardar('servico', { id: s.id ?? null, ...d }, $('#sv-ok', inn))) { fecharModal(); rec(); } });
    }));
  },
  profissionais(c, cfg, rec) {
    c.innerHTML = `<div class="cartao"><div class="linha entre" style="margin-bottom:10px"><h2>Profissionais</h2><button class="btn primario" data-editar="">Novo profissional</button></div>
      <div class="scroll"><table class="tabela stack"><thead><tr><th>Nome</th><th>Especialidade</th><th>Serviços</th><th>Horário</th><th>Estado</th></tr></thead><tbody>
      ${cfg.profissionais.map((p) => `<tr class="clicavel" data-editar="${esc(p.id)}"><td><b>${esc(p.nome)}</b></td><td>${esc(p.especialidade ?? '—')}</td><td class="num">${(p.servicos ?? []).length}</td>
        <td>${(p.horarios ?? []).length ? 'Próprio' : '<span class="dim">Da clínica</span>'}</td><td>${p.ativo ? 'Ativo' : '<span class="dim">Inativo</span>'}</td></tr>`).join('')}</tbody></table></div>
      <p class="nota">Cada profissional tem a sua coluna na agenda. "Agenda geral" serve clínicas com uma só agenda: pode renomeá-lo ou desativá-lo.</p></div>`;
    $$('[data-editar]', c).forEach((el) => (el.onclick = () => {
      if (!ehAdmin()) return;
      const p = cfg.profissionais.find((x) => x.id === el.dataset.editar) ?? { ativo: true, servicos: [], horarios: [] };
      const inn = modal({ titulo: p.id ? 'Editar profissional' : 'Novo profissional', largura: 'largo', corpo: `<form id="f-pr" class="grelha" novalidate>
        <div class="grelha g2"><label>Nome<input name="nome" value="${esc(p.nome ?? '')}"></label><label>Especialidade<input name="especialidade" value="${esc(p.especialidade ?? '')}"></label></div>
        <fieldset style="border:1px solid var(--linha);border-radius:8px;padding:12px"><legend class="dim" style="font-size:13px">Serviços que faz</legend>
          <div class="grelha g2">${cfg.servicos.filter((s) => s.ativo).map((s) => `<label class="chk"><input type="checkbox" name="servicos" data-lista value="${esc(s.id)}" ${(p.servicos ?? []).includes(s.id) ? 'checked' : ''}> ${esc(s.nome)}</label>`).join('')}</div></fieldset>
        <label class="chk"><input type="checkbox" id="pr-proprio" ${(p.horarios ?? []).length ? 'checked' : ''}> Tem horário próprio (senão usa o horário da clínica)</label>
        <div id="pr-hor" ${(p.horarios ?? []).length ? '' : 'hidden'}>${editorHorario(p.horarios ?? [], ['inicio', 'fim'])}</div>
        <label class="chk"><input type="checkbox" name="ativo" ${p.ativo ? 'checked' : ''}> Ativo</label><p class="erro" id="pr-erro"></p></form>`,
      pe: '<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-pr" id="pr-ok">Guardar</button>' });
      ligarHorario(inn);
      $('#pr-proprio', inn).onchange = (e) => ($('#pr-hor', inn).hidden = !e.target.checked);
      $('#f-pr', inn).addEventListener('submit', async (e) => { e.preventDefault(); const d = lerForm(e.target); d.servicos ||= [];
        d.horarios = $('#pr-proprio', inn).checked ? lerHorario($('#pr-hor', inn), ['inicio', 'fim']) : [];
        if (!d.nome) { $('#pr-erro', inn).textContent = 'Indique o nome.'; return; }
        if (await guardar('profissional', { id: p.id ?? null, ...d }, $('#pr-ok', inn))) { fecharModal(); rec(); } });
    }));
  },
  assistente(c, cfg, rec) {
    const a = cfg.agente; const pol = a.politicas ?? {};
    c.innerHTML = `<form class="cartao form-cartao" id="f-ag" novalidate><h2>Assistente</h2>
      <div class="grelha g2">
        <label>Nome do assistente<input name="nome_agente" value="${esc(a.nome_agente)}"></label>
        <label>Tom<input name="tom" value="${esc(a.tom)}"></label>
        <label>Telefone para a equipa<input name="telefone_handoff" value="${esc(a.telefone_handoff ?? '')}" placeholder="Dado às pessoas quando é preciso falar com alguém"></label>
        <label>Lembrete antes da marcação (horas, 0 desliga)<input name="lembrete_horas" type="number" min="0" max="72" value="${esc(pol.lembrete_horas ?? 24)}"></label>
        <label>Antecedência mínima para marcar (minutos)<input name="antecedencia_min" type="number" min="0" max="2880" step="15" value="${esc(pol.antecedencia_min ?? 60)}"></label>
        <label>Intervalo entre horários (minutos)<input name="intervalo_slots" type="number" min="5" max="120" step="5" value="${esc(pol.intervalo_slots ?? 15)}"></label>
      </div>
      <div class="linha" style="gap:24px"><label class="chk"><input type="checkbox" name="whatsapp_ativo" ${a.whatsapp_ativo ? 'checked' : ''}> Responder no WhatsApp</label>
        <label class="chk"><input type="checkbox" name="voz_ativa" ${a.voz_ativa ? 'checked' : ''}> Atender chamadas</label></div>
      <label>Instruções do assistente<textarea name="prompt_sistema" rows="14" style="font-size:14px">${esc(a.prompt_sistema)}</textarea></label>
      <p class="nota">{{agente}}, {{clinica}} e {{tom}} são substituídos automaticamente. Serviços, horários e perguntas frequentes são acrescentados sozinhos: não os repita aqui.</p>
      <input type="hidden" name="max_mensagens_historico" value="${esc(a.max_mensagens_historico)}">
      ${S.sup ? `<fieldset style="border:1px dashed var(--acc);border-radius:8px;padding:12px" class="grelha g2"><legend class="dim" style="font-size:13px">Só Schedulos</legend>
        <label>Modelo<input name="modelo" value="${esc(a.modelo)}"></label><label>Voz (ElevenLabs voice_id)<input name="voz_id" value="${esc(a.voz_id ?? '')}"></label>
        <label>Modelo de lembrete (Meta)<input name="template_lembrete" value="${esc(pol.template_lembrete ?? 'lembrete_marcacao')}"></label><label>Idioma do modelo<input name="template_idioma" value="${esc(pol.template_idioma ?? 'pt_PT')}"></label>
        <label>Mensagens de histórico<input name="max_mensagens_historico" type="number" min="4" max="60" value="${esc(a.max_mensagens_historico)}"></label></fieldset>` : ''}
      <div class="linha fim"><button class="btn primario" id="ag-ok">Guardar</button></div></form>`;
    if (S.sup) $('input[type=hidden][name=max_mensagens_historico]', c).remove();
    $('#f-ag', c).addEventListener('submit', async (e) => { e.preventDefault(); if (await guardar('agente', lerForm(e.target), $('#ag-ok', c))) rec(); });
  },
  faqs(c, cfg, rec) {
    c.innerHTML = `<div class="cartao"><div class="linha entre" style="margin-bottom:10px"><h2>Perguntas frequentes</h2><button class="btn primario" data-editar="">Nova pergunta</button></div>
      <div class="lista">${cfg.faqs.map((f) => `<button class="item" data-editar="${esc(f.id)}"><span class="meio"><b>${esc(f.pergunta)}</b><span>${esc(f.resposta)}</span></span>${f.ativo ? '' : '<span class="etq">Inativa</span>'}</button>`).join('') || '<div class="vazio">Sem perguntas.</div>'}</div>
      <p class="nota">O assistente responde só com o que está aqui e nas definições. Quanto mais completo, menos conversas passam para a equipa.</p></div>`;
    $$('[data-editar]', c).forEach((el) => (el.onclick = () => {
      if (!ehAdmin()) return;
      const f = cfg.faqs.find((x) => x.id === el.dataset.editar) ?? { ativo: true, ordem: cfg.faqs.length };
      const inn = modal({ titulo: f.id ? 'Editar pergunta' : 'Nova pergunta', corpo: `<form id="f-fq" class="grelha" novalidate>
        <label>Pergunta<input name="pergunta" value="${esc(f.pergunta ?? '')}"></label><label>Resposta<textarea name="resposta" rows="4">${esc(f.resposta ?? '')}</textarea></label>
        <div class="grelha g2"><label>Ordem<input type="number" name="ordem" min="0" value="${esc(f.ordem ?? 0)}"></label><label class="chk" style="align-self:end"><input type="checkbox" name="ativo" ${f.ativo ? 'checked' : ''}> Ativa</label></div></form>`,
      pe: `${f.id ? '<button class="btn perigo" id="fq-apagar">Apagar</button><span style="flex:1"></span>' : ''}<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-fq" id="fq-ok">Guardar</button>` });
      $('#f-fq', inn).addEventListener('submit', async (e) => { e.preventDefault(); if (await guardar('faq', { id: f.id ?? null, ...lerForm(e.target) }, $('#fq-ok', inn))) { fecharModal(); rec(); } });
      const ap = $('#fq-apagar', inn); if (ap) ap.onclick = async () => { if (await confirmar('Apagar pergunta', 'Apagar esta pergunta frequente?', { perigo: true, ok: 'Apagar' }) && await guardar('faq_apagar', { id: f.id }, ap, 'Pergunta apagada.')) { fecharModal(); rec(); } };
    }));
  },
  mensagens(c, cfg, rec) {
    const NOMES = { boas_vindas: 'Boas-vindas', fora_horas: 'Fora de horas', confirmacao: 'Confirmação de marcação', lembrete_24h: 'Lembrete (dentro da janela de 24 h)',
      cancelamento: 'Cancelamento', handoff: 'Passagem para a equipa', mensagem_nao_suportada: 'Áudio, imagem ou ficheiro recebido' };
    c.innerHTML = `<div class="cartao grelha"><h2>Mensagens automáticas</h2><p class="nota" style="margin-top:-8px">Variáveis: {{nome}}, {{data}}, {{hora}}, {{servico}}, {{clinica}}. Fora da janela de 24 horas do WhatsApp, o lembrete usa o modelo aprovado pela Meta.</p>
      ${cfg.mensagens.map((m) => `<form class="grelha" data-chave="${esc(m.chave)}" style="border-top:1px solid var(--linha);padding-top:14px"><label>${esc(NOMES[m.chave] ?? m.chave)}<textarea name="conteudo" rows="3">${esc(m.conteudo)}</textarea></label>
        <div class="linha entre"><label class="chk"><input type="checkbox" name="ativo" ${m.ativo ? 'checked' : ''}> Ativa</label><button class="btn pequeno primario">Guardar</button></div></form>`).join('')}</div>`;
    $$('form[data-chave]', c).forEach((f) => f.addEventListener('submit', async (e) => { e.preventDefault(); await guardar('mensagem', { chave: f.dataset.chave, ...lerForm(f) }, $('button', f)); }));
  },
  fechos(c, cfg, rec) {
    c.innerHTML = `<div class="grelha">
      <section class="cartao grelha"><h2>Clínica fechada</h2><p class="nota" style="margin-top:-8px">Feriados, férias ou formação. Nestes períodos o assistente não oferece horários.</p>
        <div class="lista">${cfg.encerramentos.map((e) => `<div class="item" style="cursor:default"><span class="meio"><b>${dataHora(e.inicio)} – ${dataHora(e.fim)}</b><span>${esc(e.motivo ?? '')}</span></span><button class="btn pequeno perigo" data-apagar-enc="${esc(e.id)}">Apagar</button></div>`).join('') || '<p class="dim">Sem fechos marcados.</p>'}</div>
        <form id="f-enc" class="grelha g3" novalidate><label>Início<input type="datetime-local" name="inicio"></label><label>Fim<input type="datetime-local" name="fim"></label><label>Motivo<input name="motivo" placeholder="Ex.: Natal"></label>
          <div class="linha"><button class="btn primario" id="enc-ok">Adicionar fecho</button></div></form></section>
      <section class="cartao grelha"><h2>Ausências de profissionais</h2>
        <div class="lista">${cfg.ausencias.map((a) => `<div class="item" style="cursor:default"><span class="meio"><b>${esc(a.profissional)} · ${dataHora(a.inicio)} – ${dataHora(a.fim)}</b><span>${esc(a.motivo ?? '')}</span></span><button class="btn pequeno perigo" data-apagar-aus="${esc(a.id)}">Apagar</button></div>`).join('') || '<p class="dim">Sem ausências marcadas.</p>'}</div>
        <form id="f-aus" class="grelha g2" novalidate><label>Profissional<select name="profissional_id">${opcoesProf(null)}</select></label><label>Motivo<input name="motivo" placeholder="Ex.: Férias"></label>
          <label>Início<input type="datetime-local" name="inicio"></label><label>Fim<input type="datetime-local" name="fim"></label>
          <div class="linha"><button class="btn primario" id="aus-ok">Adicionar ausência</button></div></form></section></div>`;
    const sub = (id, secao, btn) => $(id, c).addEventListener('submit', async (e) => { e.preventDefault(); const d = lerForm(e.target);
      if (!d.inicio || !d.fim || d.fim <= d.inicio) { aviso('Indique início e fim (o fim depois do início).', 'mal'); return; }
      if (await guardar(secao, d, $(btn, c))) rec(); });
    sub('#f-enc', 'encerramento', '#enc-ok'); sub('#f-aus', 'ausencia', '#aus-ok');
    $$('[data-apagar-enc]', c).forEach((b) => (b.onclick = async () => { if (await guardar('encerramento_apagar', { id: b.dataset.apagarEnc }, b, 'Apagado.')) rec(); }));
    $$('[data-apagar-aus]', c).forEach((b) => (b.onclick = async () => { if (await guardar('ausencia_apagar', { id: b.dataset.apagarAus }, b, 'Apagada.')) rec(); }));
  },
  equipa(c, cfg, rec) {
    c.innerHTML = `<div class="grelha"><section class="cartao"><h2 style="margin-bottom:10px">Equipa com acesso ao painel</h2>
      <div class="scroll"><table class="tabela stack"><thead><tr><th>Email</th><th>Papel</th><th>Último acesso</th><th></th></tr></thead><tbody>
      ${cfg.membros.map((m) => `<tr><td>${esc(m.email)}</td><td>${cfg.papel === 'owner' ? `<select data-papel="${esc(m.user_id)}" style="min-height:34px;font-size:14px;width:auto">${Object.entries(PAPEIS).map(([k, t]) => `<option value="${k}" ${k === m.papel ? 'selected' : ''}>${t}</option>`).join('')}</select>` : esc(PAPEIS[m.papel])}</td>
        <td>${m.last_sign_in_at ? dataHora(m.last_sign_in_at) : '<span class="dim">Nunca entrou</span>'}</td>
        <td><div class="linha fim"><button class="btn pequeno" data-codigo="${esc(m.user_id)}" data-email="${esc(m.email)}">Novo código</button><button class="btn pequeno perigo" data-remover="${esc(m.user_id)}" data-email="${esc(m.email)}">Remover</button></div></td></tr>`).join('') || '<tr><td colspan="4" class="dim">Ninguém ainda.</td></tr>'}
      </tbody></table></div><p class="nota">Responsável: tudo. Administrador: definições e equipa. Equipa: agenda, pacientes e conversas.</p></section>
      <form class="cartao grelha" id="f-conv" novalidate><h2>Dar acesso a alguém</h2>
        <div class="grelha g2"><label>Email<input name="email" type="email" placeholder="nome@clinica.pt"></label><label>Papel<select name="papel"><option value="staff">Equipa</option><option value="admin">Administrador</option>${cfg.papel === 'owner' ? '<option value="owner">Responsável</option>' : ''}</select></label></div>
        <p class="nota" style="margin:0">É criado um código de acesso de uso único (válido 1 hora) para enviar à pessoa. Não é enviado nenhum email.</p>
        <div class="linha fim"><button class="btn primario" id="conv-ok">Criar acesso</button></div></form></div>`;
    $('#f-conv', c).addEventListener('submit', async (e) => { e.preventDefault(); const d = lerForm(e.target);
      await ocupado($('#conv-ok', c), async () => { try { const r = await api('membro_convidar', d); mostrarCodigo(r); rec(); } catch (x) { aviso(x.message, 'mal'); } }); });
    $$('[data-codigo]', c).forEach((b) => (b.onclick = () => ocupado(b, async () => { try { mostrarCodigo(await api('membro_codigo', { user_id: b.dataset.codigo })); } catch (x) { aviso(x.message, 'mal'); } })));
    $$('[data-remover]', c).forEach((b) => (b.onclick = async () => { if (!(await confirmar('Remover acesso', `Remover o acesso de ${esc(b.dataset.email)} a esta clínica?`, { perigo: true, ok: 'Remover' }))) return;
      try { await api('membro_remover', { user_id: b.dataset.remover }); aviso('Acesso removido.'); rec(); } catch (x) { aviso(x.message, 'mal'); } }));
    $$('[data-papel]', c).forEach((s) => (s.onchange = async () => { try { await api('membro_papel', { user_id: s.dataset.papel, papel: s.value }); aviso('Papel alterado.'); rec(); } catch (x) { aviso(x.message, 'mal'); rec(); } }));
  },
  ligacoes(c, cfg, rec) {
    c.innerHTML = `<div class="grelha"><section class="cartao"><h2 style="margin-bottom:10px">Números ligados</h2>
      <div class="lista">${cfg.canais.map((k) => `<div class="item" style="cursor:default"><span class="meio"><b>${k.tipo === 'whatsapp' ? 'WhatsApp' : 'Chamadas'} · ${esc(k.numero_exibicao || k.identificador)}</b>
        <span>${k.tipo === 'whatsapp' ? 'Phone number ID ' + esc(k.identificador) : 'Número ' + esc(k.identificador)}${k.ativo ? '' : ' · desligado'}</span></span>
        ${S.sup ? `<button class="btn pequeno" data-canal="${esc(k.id)}">${k.ativo ? 'Desligar' : 'Ligar'}</button>` : ''}</div>`).join('') || '<p class="dim">Ainda não há números ligados.</p>'}</div></section>
      ${S.sup ? `<form class="cartao grelha" id="f-canal" novalidate><h2>Ligar número</h2>
        <div class="grelha g3"><label>Tipo<select name="tipo"><option value="whatsapp">WhatsApp (Meta)</option><option value="voz">Chamadas (ElevenLabs)</option></select></label>
        <label><span id="lbl-ident">Phone number ID da Meta</span><input name="identificador" placeholder="Ex.: 123456789012345"></label><label>Número a mostrar<input name="numero_exibicao" placeholder="+351 …"></label></div>
        <p class="nota" style="margin:0">WhatsApp: o Phone number ID está em Meta for Developers › WhatsApp › Configuração da API. Chamadas: o número tem de estar ligado ao agente "Schedulos - Rececionista multi-clínica" no ElevenLabs.</p>
        <div class="linha fim"><button class="btn primario" id="canal-ok">Ligar</button></div></form>` : ''}</div>`;
    const f = $('#f-canal', c);
    if (f) {
      f.tipo.onchange = () => { $('#lbl-ident', c).textContent = f.tipo.value === 'voz' ? 'Número de telefone' : 'Phone number ID da Meta'; f.identificador.placeholder = f.tipo.value === 'voz' ? '+351 2xx xxx xxx' : 'Ex.: 123456789012345'; };
      f.addEventListener('submit', async (e) => { e.preventDefault(); if (await guardar('canal', lerForm(f), $('#canal-ok', c), 'Número ligado.')) rec(); });
    }
    $$('[data-canal]', c).forEach((b) => (b.onclick = async () => { const k = cfg.canais.find((x) => x.id === b.dataset.canal);
      if (await guardar('canal', { id: k.id, tipo: k.tipo, identificador: k.identificador, numero_exibicao: k.numero_exibicao, ativo: !k.ativo }, b)) rec(); }));
  },
};
function mostrarCodigo(r) {
  const nome = S.clinica?.nome ?? 'clínica';
  const msg = `Olá! Já tem acesso ao painel da ${nome}.\n\n1. Abra https://schedulos.com/painel${S.clinica?.slug ? '?c=' + S.clinica.slug : ''}\n2. Escolha "Tenho um código"\n3. Email: ${r.email}\n4. Código: ${r.codigo}\n\nO código vale durante 1 hora. Depois de entrar, defina a sua palavra-passe.`;
  const inn = modal({ id: 'modal2', titulo: 'Código de acesso', corpo: `<div class="codigo">${esc(r.codigo)}</div>
    <p class="nota" style="margin:0">Para ${esc(r.email)} · válido durante ${r.validade_min} minutos · só funciona uma vez.</p>
    <div class="caixa-texto" id="cod-msg">${esc(msg)}</div>`, pe: '<button class="btn" data-fechar>Fechar</button><button class="btn primario" id="cod-copiar">Copiar mensagem</button>' });
  $('#cod-copiar', inn).onclick = (e) => copiar(msg, e.target);
}

/* ---------- Marca (definições) ---------- */
async function prepararLogo(file) {
  if (!/^image\/(png|jpeg|webp)$/.test(file.type)) throw new Error('Use um ficheiro PNG, JPEG ou WebP.');
  if (file.size > 8e6) throw new Error('A imagem é demasiado grande (máximo 8 MB).');
  const url = URL.createObjectURL(file);
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Não foi possível ler a imagem.')); i.src = url; });
  URL.revokeObjectURL(url);
  const f = Math.min(1, 360 / img.width, 120 / img.height); const w = Math.max(1, Math.round(img.width * f)), h = Math.max(1, Math.round(img.height * f));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(img, 0, 0, w, h);
  const tentativas = file.type === 'image/jpeg' ? [['image/jpeg', 0.92], ['image/jpeg', 0.78]] : [['image/png'], ['image/webp', 0.9], ['image/webp', 0.75]];
  for (const [tipo, q] of tentativas) { const d = cv.toDataURL(tipo, q); if (d.startsWith('data:' + tipo) && d.length < 270000) return d; }
  throw new Error('A imagem é demasiado pesada. Tente uma versão mais simples.');
}
DEF.marca = function (c, cfg) {
  const k = cfg.clinica; const m = S.marca ?? {};
  let logo = m.logo ?? null; let logoAlterado = false;
  c.innerHTML = `<form class="cartao form-cartao" id="f-mc" novalidate><h2>Marca da clínica</h2>
    <p class="nota" style="margin-top:-8px">O logótipo, o nome e a cor aparecem no painel da sua equipa e no ecrã de entrada. Os pacientes não veem nada disto.</p>
    <div class="grelha g2"><label>Nome a mostrar<input name="nome_exibicao" maxlength="60" value="${esc(m.nome_exibicao ?? '')}" placeholder="${esc(k.nome)}"></label>
      <label>Cor principal<div class="linha" style="flex-wrap:nowrap"><input type="color" id="mc-pick" value="${esc(m.cor_primaria || '#ff7a12')}" style="width:60px;padding:3px" aria-label="Escolher cor">
        <input name="cor_primaria" id="mc-hex" value="${esc(m.cor_primaria ?? '')}" placeholder="#rrggbb" maxlength="7" autocomplete="off"></div></label></div>
    <div class="amostras" id="mc-am">${PRESETS.map((p) => `<button type="button" class="amostra" data-cor="${p}" style="background:${p}" aria-label="Cor ${p}" aria-pressed="false"></button>`).join('')}</div>
    <div class="logo-zona"><div class="logo-prev" id="mc-lp"></div>
      <div class="grelha" style="gap:8px"><div class="linha"><input type="file" id="mc-file" accept="image/png,image/jpeg,image/webp" hidden>
        <button type="button" class="btn" id="mc-up">Carregar logótipo</button><button type="button" class="btn fantasma" id="mc-rm">Remover logótipo</button></div>
        <p class="nota" style="margin:0">PNG, JPEG ou WebP. Um fundo transparente funciona melhor. A imagem é reduzida automaticamente.</p></div></div>
    <div><h3 style="margin-bottom:8px">Pré-visualização</h3><div class="previa" id="mc-previa"></div><p class="nota" id="mc-nota"></p></div>
    <p class="erro" id="mc-erro" role="alert"></p>
    <div class="linha entre"><button type="button" class="btn fantasma" id="mc-repor">Repor marca Schedulos</button><button class="btn primario" id="mc-ok">Guardar</button></div></form>`;
  const f = $('#f-mc', c); const hex = $('#mc-hex', c); const pick = $('#mc-pick', c);
  const corValida = () => (/^#[0-9a-fA-F]{6}$/.test(hex.value.trim()) ? hex.value.trim().toLowerCase() : '');
  const desenhar = () => {
    const cor = corValida(); const nome = f.nome_exibicao.value.trim();
    const lp = $('#mc-lp', c); lp.replaceChildren(); if (logo) { const i = elementoLogo(logo); i.style.cssText = 'background:none;padding:0;height:auto;max-height:52px'; lp.append(i); } else lp.textContent = 'Sem logótipo';
    $$('.amostra', c).forEach((a) => a.setAttribute('aria-pressed', String(a.dataset.cor === cor)));
    const pv = $('#mc-previa', c); aplicarTemaCor(cor, pv);
    pv.innerHTML = '<div class="prev-topo"><span class="logo" id="pv-logo"></span></div><div class="prev-corpo"><button type="button" class="btn primario">Botão principal</button><button type="button" class="btn laranja">Destaque</button><span class="etq handoff">Etiqueta</span><span class="badge">3</span><span class="prev-link">Ligação</span><span class="prev-item">Menu ativo</span></div>';
    preencherMarca($('#pv-logo', pv), { logo, nome: nome || (logo ? '' : k.nome), cheio: 'schedulos<i>.</i>' });
    const nota = $('#mc-nota', c); nota.textContent = '';
    if (cor) { const fundo = escuroAgora() ? [21, 21, 23] : [255, 255, 255]; if (contraste(hex2rgb(cor), fundo) < 3) nota.textContent = 'Esta cor tem pouco contraste com o fundo. Ajustámo-la automaticamente para se ler bem (pré-visualização acima).'; }
  };
  hex.addEventListener('input', () => { if (corValida()) pick.value = corValida(); desenhar(); });
  pick.addEventListener('input', () => { hex.value = pick.value; desenhar(); });
  $$('.amostra', c).forEach((a) => (a.onclick = () => { hex.value = a.dataset.cor; pick.value = a.dataset.cor; desenhar(); }));
  f.nome_exibicao.addEventListener('input', desenhar);
  $('#mc-up', c).onclick = () => $('#mc-file', c).click();
  $('#mc-file', c).onchange = async (e) => {
    const file = e.target.files[0]; e.target.value = ''; if (!file) return;
    try { logo = await prepararLogo(file); logoAlterado = true; $('#mc-erro', c).textContent = ''; desenhar(); } catch (x) { $('#mc-erro', c).textContent = x.message; }
  };
  $('#mc-rm', c).onclick = () => { logo = null; logoAlterado = true; desenhar(); };
  const gravar = async (dados, btn, msg) => {
    await ocupado(btn, async () => {
      try {
        await api('marca_guardar', dados);
        S.marca = (await api('marca')).marca ?? null;
        const cl = S.clinicas.find((x) => x.id === S.cid); if (cl) { cl.cor_primaria = S.marca?.cor_primaria ?? null; cl.nome_exibicao = S.marca?.nome_exibicao ?? null; cl.tem_logo = !!S.marca?.logo; }
        aplicarMarca(); DEF.marca(c, cfg); aviso(msg);
      } catch (x) { $('#mc-erro', c).textContent = x.message; }
    });
  };
  f.addEventListener('submit', (e) => {
    e.preventDefault(); const cru = hex.value.trim();
    if (cru && !corValida()) { $('#mc-erro', c).textContent = 'A cor tem de ser no formato #rrggbb (por exemplo #12a594).'; return; }
    gravar({ nome_exibicao: f.nome_exibicao.value.trim(), cor_primaria: corValida(), ...(logoAlterado ? (logo ? { logo } : { remover_logo: true }) : {}) }, $('#mc-ok', c), 'Marca guardada.');
  });
  $('#mc-repor', c).onclick = async (e) => {
    if (await confirmar('Repor marca', 'O painel volta ao aspeto Schedulos: sem logótipo, nome nem cor própria.', { ok: 'Repor' })) gravar({ nome_exibicao: '', cor_primaria: '', remover_logo: true }, e.target, 'Marca reposta.');
  };
  desenhar();
};

/* ---------- Plano e faturação ---------- */
const SUB_ESTADOS = { trial: 'Período de teste', ativa: 'Ativa', em_atraso: 'Pagamento em atraso', suspensa: 'Suspensa', cancelada: 'Cancelada' };
const SUB_CLASSE = { trial: 'pendente', ativa: 'confirmada', em_atraso: 'mal', suspensa: 'mal', cancelada: '' };
const COB_ESTADOS = { rascunho: 'Rascunho', emitida: 'Por pagar', paga: 'Paga', anulada: 'Anulada' };
const cEur = (cents) => euros((cents ?? 0) / 100);
const etqSub = (e) => `<span class="etq ${SUB_CLASSE[e] ?? ''}">${esc(SUB_ESTADOS[e] ?? e)}</span>`;
const etqCob = (c) => (c.vencida ? '<span class="etq mal">Em atraso</span>' : `<span class="etq ${{ paga: 'confirmada', emitida: 'pendente' }[c.estado] ?? ''}">${esc(COB_ESTADOS[c.estado] ?? c.estado)}</span>`);
const periodoTxt = (c) => (c.periodo_inicio ? mesLabel(c.periodo_inicio.slice(0, 7)) : '—');
/* módulos: base + extras, cada um com preço */
const GRUPOS = { base: 'Base', whatsapp: 'Assistente de WhatsApp', voz: 'Assistente de voz', extra: 'Extras' };
const GRUPOS_ORDEM = ['base', 'whatsapp', 'voz', 'extra'];
const unidade = (m) => (m.grupo === 'voz' ? 'minuto' : 'mensagem');
function incluidoTxt(m) {
  const t = [];
  if (m.limite_mensagens != null) t.push(`até ${m.limite_mensagens.toLocaleString('pt-PT')} mensagens por mês`);
  if (m.limite_minutos_voz != null) t.push(`${m.limite_minutos_voz.toLocaleString('pt-PT')} minutos de chamadas por mês`);
  if (m.extra_unidade_cents != null) t.push(`acima disso ${cEur(m.extra_unidade_cents)} por ${unidade(m)}`);
  return t.join(' · ');
}
const precoSel = (cat, cods) => cat.filter((m) => cods.includes(m.codigo)).reduce((t, m) => t + m.preco_cents, 0);
// opções de módulos: base (caixa), WhatsApp e voz (escolher uma), extras (caixas)
function seletorModulos(cat, sel, { baseFixa = false } = {}) {
  const linha = (m, tipo, nome, marcado, extra = '') => `<label class="op"><input type="${tipo}" ${nome ? `name="${nome}"` : ''} data-cod="${esc(m.codigo)}" ${marcado ? 'checked' : ''} ${extra}>
    <span class="op-t"><b>${esc(m.nome)}</b>${m.descricao ? `<span class="dim">${esc(m.descricao)}</span>` : ''}${incluidoTxt(m) ? `<span class="dim">${esc(incluidoTxt(m))}</span>` : ''}${m.ativo ? '' : '<span class="etq">Escondido</span>'}</span>
    <span class="op-p num">${cEur(m.preco_cents)}<small class="dim"> /mês</small></span></label>`;
  return GRUPOS_ORDEM.map((g) => {
    const ms = cat.filter((m) => m.grupo === g); if (!ms.length) return '';
    let corpo;
    if (g === 'whatsapp' || g === 'voz') {
      corpo = `<label class="op"><input type="radio" name="g_${g}" data-cod="" ${ms.some((m) => sel.includes(m.codigo)) ? '' : 'checked'}><span class="op-t"><b>Sem ${g === 'voz' ? 'assistente de voz' : 'assistente de WhatsApp'}</b></span><span class="op-p num dim">—</span></label>`
        + ms.map((m) => linha(m, 'radio', 'g_' + g, sel.includes(m.codigo))).join('');
    } else corpo = ms.map((m) => linha(m, 'checkbox', '', g === 'base' && baseFixa ? true : sel.includes(m.codigo), g === 'base' && baseFixa ? 'disabled' : '')).join('');
    return `<div class="grelha" style="gap:8px"><h4 class="dim" style="margin:6px 0 0;font-size:13px;font-weight:600">${GRUPOS[g]}</h4>${corpo}</div>`;
  }).join('');
}
const lerSelecao = (raiz) => $$('input[data-cod]', raiz).filter((i) => i.checked && i.dataset.cod).map((i) => i.dataset.cod);
function medidor(rotulo, usado, limite, un = '') {
  if (limite == null) return `<div class="med"><div class="med-l"><span>${rotulo}</span><b class="num">${usado}${un} <span class="dim">· sem limite</span></b></div><div class="med-b"><i style="width:0"></i></div></div>`;
  if (limite === 0) return `<div class="med ${usado ? 'mal' : ''}"><div class="med-l"><span>${rotulo}</span><b class="num">${usado ? `${usado}${un} usados · ` : ''}<span class="dim">não incluído no pacote</span></b></div><div class="med-b"><i style="width:${usado ? 100 : 0}%"></i></div></div>`;
  const p = Math.round((usado * 100) / limite); const cl = usado > limite ? 'mal' : p >= 80 ? 'av' : '';
  return `<div class="med ${cl}"><div class="med-l"><span>${rotulo}</span><b class="num">${usado}${un} de ${limite}${un}${usado > limite ? ' · acima do incluído' : ''}</b></div><div class="med-b"><i style="width:${Math.min(100, p)}%"></i></div></div>`;
}
function blocoConsumo(cons, lim) {
  return `<div class="grelha" style="gap:14px">${medidor('Mensagens do assistente', cons.mensagens, lim?.mensagens ?? null)}
    ${medidor('Minutos de chamadas', cons.minutos_voz, lim?.minutos_voz ?? null, ' min')}</div>
    <p class="nota">Conta as mensagens enviadas pelo assistente e pelos lembretes automáticos. As respostas da equipa não contam. Este mês: ${cons.conversas} conversas, ${cons.chamadas} chamadas, ${cons.marcacoes_assistente} marcações feitas pelo assistente. ${cons.profissionais} profissionais ativos e ${cons.utilizadores} utilizadores do painel.</p>`;
}
DEF.plano = async function (c) {
  c.innerHTML = '<div class="carregar"></div>';
  let f; try { f = await api('faturacao'); } catch (x) { c.innerHTML = `<div class="cartao vazio"><p>${esc(x.message)}</p></div>`; return; }
  if (tabAtual !== 'plano') return;
  const sub = f.subscricao ?? { estado: 'trial' }; const cons = f.consumo; const cat = f.modulos;
  const escolhidos = cat.filter((m) => f.selecionados.includes(m.codigo));
  const dias = sub.estado === 'trial' && sub.trial_fim ? Math.ceil((new Date(sub.trial_fim + 'T23:59:59Z') - Date.now()) / 864e5) : null;
  const iva = Number(sub.iva_pct ?? 23);
  const preco = f.preco_efetivo_cents > 0 ? `<div class="grande">${cEur(f.preco_efetivo_cents)} <span class="dim" style="font-size:15px;font-weight:400">/ mês + IVA (${iva} %)</span></div>` : '<div class="dim">Ainda sem mensalidade definida.</div>';
  const contactar = (assunto, corpo = '') => `mailto:${CONTACTO_SCHEDULOS}?subject=${encodeURIComponent(assunto + ' · ' + (S.clinica?.nome ?? ''))}${corpo ? '&body=' + encodeURIComponent(corpo) : ''}`;
  const base = cat.find((m) => m.grupo === 'base');
  const inicial = f.selecionados.length ? f.selecionados : (base ? [base.codigo] : []);
  c.innerHTML = `<div class="grelha" style="gap:16px">
    <div class="cartao grelha" style="gap:12px"><div class="sec-t"><div><h2>O seu pacote</h2><p class="nota" style="margin:2px 0 0">${escolhidos.length ? escolhidos.map((m) => esc(m.nome)).join(' + ') : 'Ainda sem pacote escolhido'}</p></div>${etqSub(sub.estado)}</div>
      ${preco}
      ${Number(sub.desconto_pct) > 0 ? `<p class="nota" style="margin:0">Inclui um desconto de ${Number(sub.desconto_pct)} %.</p>` : ''}
      ${dias != null ? `<p style="margin:0">${dias >= 0 ? `O período de teste termina a <b>${dataSimples(sub.trial_fim)}</b> (${dias === 0 ? 'hoje' : dias === 1 ? 'falta 1 dia' : `faltam ${dias} dias`}).` : `O período de teste terminou a <b>${dataSimples(sub.trial_fim)}</b>.`}</p>` : ''}
      <div class="linha"><a class="btn" href="${contactar('Pacote e faturação')}">Falar com a Schedulos</a></div></div>
    <div class="cartao grelha" style="gap:12px"><h2>Consumo de ${esc(mesLabel(cons.mes))}</h2>${blocoConsumo(cons, f.limites)}
      <div class="scroll"><table class="tabela stack"><thead><tr><th>Mês</th><th class="dir">Mensagens</th><th class="dir">Chamadas</th><th class="dir">Minutos</th><th class="dir">Marcações do assistente</th></tr></thead><tbody>
        ${[cons, ...f.historico].map((h) => `<tr><td>${esc(mesLabel(h.mes))}</td><td class="num dir">${h.mensagens}</td><td class="num dir">${h.chamadas}</td><td class="num dir">${h.minutos_voz}</td><td class="num dir">${h.marcacoes_assistente}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="cartao grelha" style="gap:10px"><h2>Cobranças</h2>
      ${f.cobrancas.length ? `<div class="scroll"><table class="tabela stack"><thead><tr><th>Número</th><th>Período</th><th class="dir">Total (c/ IVA)</th><th>Vencimento</th><th>Estado</th><th>Fatura</th><th></th></tr></thead><tbody>
        ${f.cobrancas.map((x) => `<tr><td><b>${esc(x.numero)}</b></td><td>${esc(periodoTxt(x))}<br><span class="dim">${esc(x.descricao)}</span></td><td class="num dir">${cEur(x.total_cents)}</td><td>${x.estado === 'emitida' ? dataSimples(x.vencimento) : x.estado === 'paga' ? `<span class="dim">paga a ${dataSimples(String(x.paga_em).slice(0, 10))}</span>` : '—'}</td>
          <td>${etqCob(x)}</td><td>${x.fatura_ref ? esc(x.fatura_ref) : '<span class="dim">—</span>'}</td>
          <td>${x.estado === 'emitida' && x.link_pagamento ? `<a class="btn pequeno primario" href="${esc(x.link_pagamento)}" target="_blank" rel="noopener noreferrer">Pagar</a>` : ''}</td></tr>`).join('')}</tbody></table></div>
        <p class="nota">Esta lista mostra os pedidos de pagamento. A fatura oficial, quando já emitida, aparece identificada na coluna Fatura.</p>` : '<div class="vazio">Ainda não há cobranças.</div>'}</div>
    <div class="cartao grelha" style="gap:12px" id="configurador"><h2>Personalizar o pacote</h2>
      <p class="nota" style="margin:0">Escolha só o que precisa. Cada extra tem o seu preço e pode mudar quando quiser, com 30 dias de aviso.</p>
      <div id="cfg-sel" class="grelha" style="gap:10px">${seletorModulos(cat.filter((m) => m.ativo || f.selecionados.includes(m.codigo)), inicial, { baseFixa: true })}</div>
      <div class="linha entre" style="align-items:center"><div><div class="grande" id="cfg-total"></div><span class="dim" id="cfg-iva"></span></div><a class="btn primario" id="cfg-pedir" href="#">Pedir esta configuração</a></div>
      <p class="nota" style="margin:0">Valores sem IVA. As alterações entram em vigor depois de confirmadas pela Schedulos. O custo das mensagens de modelo cobrado pela Meta (WhatsApp) é pago pela clínica, à parte.</p></div></div>`;
  const raiz = $('#cfg-sel', c); const total = $('#cfg-total', c); const pedir = $('#cfg-pedir', c);
  const calc = () => {
    const cods = [...(base ? [base.codigo] : []), ...lerSelecao(raiz)];
    const t = precoSel(cat, cods); total.innerHTML = `${cEur(t)} <span class="dim" style="font-size:15px;font-weight:400">/ mês</span>`;
    $('#cfg-iva', c).textContent = `Com IVA (${iva} %): ${cEur(Math.round(t * (1 + iva / 100)))}`;
    const linhas = cat.filter((m) => cods.includes(m.codigo)).map((m) => `- ${m.nome}: ${cEur(m.preco_cents)}`);
    pedir.href = contactar('Pedido de alteração do pacote', `Olá! Gostava de ter este pacote:\n\n${linhas.join('\n')}\n\nTotal: ${cEur(t)} por mês, sem IVA.\n`);
  };
  raiz.addEventListener('change', calc); calc();
};

/* ---------- Faturação (Schedulos) ---------- */
const METODOS = ['Transferência bancária', 'MB Way', 'Multibanco', 'Cartão', 'Numerário', 'Outro'];
function editarModulo(p, depois) {
  const novo = !p; p = p ?? { ativo: true, ordem: 10, grupo: 'extra' };
  const inn = modal({ id: 'modal2', titulo: novo ? 'Novo módulo' : 'Editar módulo', corpo: `<form id="f-pl" class="grelha" novalidate>
    <div class="grelha g2"><label>Código (interno)<input name="codigo" value="${esc(p.codigo ?? '')}" ${novo ? '' : 'readonly'} placeholder="ex.: voz-300"></label><label>Nome<input name="nome" value="${esc(p.nome ?? '')}"></label>
      <label>Grupo<select name="grupo">${GRUPOS_ORDEM.map((g) => `<option value="${g}" ${g === p.grupo ? 'selected' : ''}>${GRUPOS[g]}</option>`).join('')}</select></label>
      <label>Preço mensal em € (sem IVA)<input name="preco" inputmode="decimal" value="${p.preco_cents != null ? esc(String(p.preco_cents / 100)) : ''}"></label></div>
    <label>Descrição<input name="descricao" value="${esc(p.descricao ?? '')}"></label>
    <fieldset style="border:1px solid var(--linha);border-radius:8px;padding:12px" class="grelha g2"><legend class="dim" style="font-size:13px">Incluído por mês (só nos grupos WhatsApp e voz)</legend>
      <label>Mensagens do assistente<input name="limite_mensagens" type="number" min="0" value="${esc(p.limite_mensagens ?? '')}"></label><label>Minutos de chamadas<input name="limite_minutos_voz" type="number" min="0" value="${esc(p.limite_minutos_voz ?? '')}"></label>
      <label>Preço de cada mensagem ou minuto acima do incluído (€)<input name="extra_unidade" inputmode="decimal" value="${p.extra_unidade_cents != null ? esc(String(p.extra_unidade_cents / 100)) : ''}"></label><label>Ordem<input name="ordem" type="number" min="0" max="1000" value="${esc(p.ordem ?? 10)}"></label></fieldset>
    <label class="chk"><input type="checkbox" name="ativo" ${p.ativo ? 'checked' : ''}> Disponível para as clínicas escolherem</label>
    <p class="nota" style="margin:0">O que está incluído serve para acompanhar o consumo e avisar. O assistente não pára por o ultrapassar, e o excedente cobra-se à mão em Nova cobrança.</p><p class="erro" id="pl-erro"></p></form>`,
    pe: '<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-pl" id="pl-ok">Guardar</button>' });
  $('#f-pl', inn).addEventListener('submit', async (e) => {
    e.preventDefault();
    await ocupado($('#pl-ok', inn), async () => { try { await api('modulo_guardar', lerForm(e.target), false); fecharModal('modal2'); aviso('Módulo guardado.'); depois(); } catch (x) { $('#pl-erro', inn).textContent = x.message; } });
  });
}
function listaModulos(mods, depois) {
  const inn = modal({ titulo: 'Pacotes e extras', largura: 'largo', corpo: `<div class="linha entre"><p class="nota" style="margin:0">Cada clínica monta o pacote com a base e os extras que precisar. As alterações de preço só se aplicam às cobranças criadas daí em diante.</p><button class="btn primario" id="pl-novo">Novo módulo</button></div>
    <div class="scroll"><table class="tabela stack"><thead><tr><th>Módulo</th><th>Grupo</th><th class="dir">Preço / mês</th><th>Incluído</th><th>Estado</th></tr></thead><tbody>
    ${mods.map((p) => `<tr class="clicavel" data-pl="${esc(p.codigo)}"><td><b>${esc(p.nome)}</b><br><span class="dim">${esc(p.codigo)}</span></td><td>${esc(GRUPOS[p.grupo])}</td><td class="num dir">${cEur(p.preco_cents)}</td>
      <td><span class="dim">${esc(incluidoTxt(p)) || '—'}</span></td><td>${p.ativo ? '<span class="etq confirmada">Ativo</span>' : '<span class="etq">Escondido</span>'}</td></tr>`).join('')}</tbody></table></div>`, pe: '<button class="btn" data-fechar>Fechar</button>' });
  const reabrir = async () => { const j = await api('plataforma', {}, false); listaModulos(j.modulos, depois); depois(); };
  $('#pl-novo', inn).onclick = () => editarModulo(null, reabrir);
  $$('[data-pl]', inn).forEach((tr) => (tr.onclick = () => editarModulo(mods.find((p) => p.codigo === tr.dataset.pl), reabrir)));
}
function editarCobranca(cid, cb, sub, depois) {
  const novo = !cb; cb = cb ?? { estado: 'rascunho', iva_pct: sub?.iva_pct ?? 23 }; const congelado = cb.estado !== 'rascunho' && !novo; const bloq = congelado ? 'disabled' : '';
  const inn = modal({ id: 'modal2', titulo: novo ? 'Nova cobrança' : `Cobrança ${cb.numero}`, corpo: `<form id="f-cb" class="grelha" novalidate>
    ${congelado ? '<p class="nota" style="margin:0">Depois de emitida, o valor e o período ficam fixos. Pode acrescentar dados de acompanhamento.</p>' : ''}
    <label>Descrição<input name="descricao" value="${esc(cb.descricao ?? '')}" ${bloq} placeholder="ex.: Configuração inicial"></label>
    <div class="grelha g3"><label>Valor em € (sem IVA)<input name="valor" inputmode="decimal" value="${cb.valor_cents != null ? esc(String(cb.valor_cents / 100)) : ''}" ${bloq}></label>
      <label>IVA (%)<input name="iva_pct" inputmode="decimal" value="${esc(Number(cb.iva_pct))}" ${bloq}></label><label>Vencimento<input name="vencimento" type="date" value="${esc(cb.vencimento ?? '')}" ${cb.estado === 'paga' ? 'disabled' : ''}></label>
      <label>Período: início<input name="periodo_inicio" type="date" value="${esc(cb.periodo_inicio ?? '')}" ${bloq}></label><label>Período: fim<input name="periodo_fim" type="date" value="${esc(cb.periodo_fim ?? '')}" ${bloq}></label>
      <label>Nº da fatura oficial<input name="fatura_ref" value="${esc(cb.fatura_ref ?? '')}" placeholder="ex.: FT 2026/15"></label></div>
    <label>Link de pagamento (https)<input name="link_pagamento" type="url" value="${esc(cb.link_pagamento ?? '')}" placeholder="https://…"></label>
    <div class="grelha g2"><label>Método de pagamento<input name="metodo" value="${esc(cb.metodo ?? '')}" list="metodos"></label><label>Referência<input name="referencia" value="${esc(cb.referencia ?? '')}"></label></div>
    <datalist id="metodos">${METODOS.map((m) => `<option value="${m}">`).join('')}</datalist>
    <label>Notas internas<textarea name="notas" rows="2">${esc(cb.notas ?? '')}</textarea></label><p class="erro" id="cb-erro"></p></form>`,
    pe: '<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-cb" id="cb-ok">Guardar</button>' });
  $('#f-cb', inn).addEventListener('submit', async (e) => {
    e.preventDefault();
    await ocupado($('#cb-ok', inn), async () => { try { await api('cobranca_guardar', { clinica_id: cid, id: cb.id, ...lerForm(e.target) }, false); fecharModal('modal2'); aviso('Cobrança guardada.'); depois(); } catch (x) { $('#cb-erro', inn).textContent = x.message; } });
  });
}
async function abrirFaturacao(cid, nome, reabrir = false) {
  let f; try { f = await api('faturacao', { clinica_id: cid }, false); } catch (x) { aviso(x.message, 'mal'); return; }
  const sub = f.subscricao; let sujo = S.fatSujo && reabrir;
  const inn = modal({ titulo: `Faturação · ${nome}`, largura: 'largo', corpo: `
    <form id="f-sub" class="grelha" novalidate><div class="sec-t"><h3>Subscrição</h3>${etqSub(sub.estado)}</div>
      <div id="sub-mods" class="grelha" style="gap:10px">${seletorModulos(f.modulos, f.selecionados)}</div>
      <div class="grelha g3"><label>Estado<select name="estado">${Object.entries(SUB_ESTADOS).map(([k, t]) => `<option value="${k}" ${k === sub.estado ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <label>Fim do período de teste<input name="trial_fim" type="date" value="${esc(sub.trial_fim ?? '')}"></label>
        <label>Preço acordado em € (vazio = soma dos módulos)<input name="preco" inputmode="decimal" value="${sub.preco_cents != null ? esc(String(sub.preco_cents / 100)) : ''}"></label>
        <label>Desconto (%)<input name="desconto_pct" inputmode="decimal" value="${esc(Number(sub.desconto_pct))}"></label><label>IVA (%)<input name="iva_pct" inputmode="decimal" value="${esc(Number(sub.iva_pct))}"></label>
        <label>Dia do mês da cobrança<input name="dia_cobranca" type="number" min="1" max="28" value="${esc(sub.dia_cobranca)}"></label></div>
      <label>Notas internas<textarea name="notas" rows="2">${esc(sub.notas ?? '')}</textarea></label>
      <p class="nota" style="margin:0">Mensalidade efetiva: <b id="sub-efetivo">${cEur(f.preco_efetivo_cents)}</b> + IVA (soma dos módulos escolhidos: <b id="sub-soma">${cEur(f.preco_modulos_cents)}</b>). Só as subscrições “Ativa” geram rascunhos de cobrança. Suspender ou cancelar a subscrição não desliga o assistente; para isso use Desativar na lista de clínicas.</p>
      <p class="erro" id="sub-erro"></p><div class="linha fim"><button class="btn primario" id="sub-ok">Guardar subscrição</button></div></form>
    <div class="grelha" style="gap:12px"><h3>Consumo de ${esc(mesLabel(f.consumo.mes))}</h3>${blocoConsumo(f.consumo, f.limites)}</div>
    <div class="grelha" style="gap:10px"><div class="sec-t"><h3>Cobranças</h3><button class="btn" id="cb-nova">Nova cobrança</button></div>
      ${f.cobrancas.length ? `<div class="scroll"><table class="tabela stack"><thead><tr><th>Número</th><th>Período</th><th class="dir">Total</th><th>Vencimento</th><th>Estado</th><th></th></tr></thead><tbody>
        ${f.cobrancas.map((x) => `<tr><td><b>${esc(x.numero)}</b><br><span class="dim">${esc(x.descricao)}</span></td><td>${esc(periodoTxt(x))}</td><td class="num dir">${cEur(x.total_cents)}</td>
          <td>${x.estado === 'emitida' ? dataSimples(x.vencimento) : '—'}</td><td>${etqCob(x)}</td>
          <td><div class="linha fim" style="flex-wrap:wrap;gap:6px">
            ${x.estado === 'rascunho' ? `<button class="btn pequeno primario" data-a="emitir" data-id="${esc(x.id)}">Emitir</button>` : ''}
            ${x.estado === 'emitida' ? `<button class="btn pequeno primario" data-a="paga" data-id="${esc(x.id)}">Marcar paga</button>` : ''}
            ${x.estado === 'paga' ? `<button class="btn pequeno" data-a="reabrir" data-id="${esc(x.id)}">Reabrir</button>` : ''}
            ${x.estado !== 'anulada' ? `<button class="btn pequeno" data-a="editar" data-id="${esc(x.id)}">${x.estado === 'rascunho' ? 'Editar' : 'Dados'}</button>` : ''}
            ${x.estado === 'rascunho' ? `<button class="btn pequeno perigo" data-a="apagar" data-id="${esc(x.id)}">Apagar</button>` : ''}
            ${x.estado === 'rascunho' || x.estado === 'emitida' ? `<button class="btn pequeno fantasma" data-a="anular" data-id="${esc(x.id)}">Anular</button>` : ''}</div></td></tr>`).join('')}</tbody></table></div>
        <p class="nota" style="margin:0">São pedidos de pagamento internos, não faturas certificadas. Registe em “Dados” o número da fatura emitida no seu programa de faturação.</p>` : '<div class="vazio">Sem cobranças.</div>'}</div>`,
    pe: '<button class="btn" data-fechar>Fechar</button>' });
  const dlg = $('#modal');
  if (!reabrir) { S.fatSujo = false; dlg.addEventListener('close', () => { if (S.fatSujo) { S.fatSujo = false; rota(); } }, { once: true }); }
  const refrescar = () => { S.fatSujo = true; abrirFaturacao(cid, nome, true); };
  $('#f-sub', inn).addEventListener('submit', async (e) => {
    e.preventDefault();
    await ocupado($('#sub-ok', inn), async () => { try { await api('subscricao_guardar', { clinica_id: cid, ...lerForm(e.target), modulos: lerSelecao($('#sub-mods', inn)) }, false); aviso('Subscrição guardada.'); refrescar(); } catch (x) { $('#sub-erro', inn).textContent = x.message; } });
  });
  $('#sub-mods', inn).addEventListener('change', () => { $('#sub-soma', inn).textContent = cEur(precoSel(f.modulos, lerSelecao($('#sub-mods', inn)))); });
  $('#cb-nova', inn).onclick = () => editarCobranca(cid, null, sub, refrescar);
  const mudar = async (id, para, extra = {}) => { try { await api('cobranca_estado', { clinica_id: cid, id, para, ...extra }, false); refrescar(); } catch (x) { aviso(x.message, 'mal'); } };
  $$('[data-a]', inn).forEach((b) => (b.onclick = async () => {
    const x = f.cobrancas.find((y) => y.id === b.dataset.id); const a = b.dataset.a;
    if (a === 'editar') return editarCobranca(cid, x, sub, refrescar);
    if (a === 'apagar') { if (await confirmar('Apagar rascunho', `Apagar o rascunho ${esc(x.numero)}?`, { perigo: true, ok: 'Apagar' })) { try { await api('cobranca_apagar', { clinica_id: cid, id: x.id }, false); refrescar(); } catch (e) { aviso(e.message, 'mal'); } } return; }
    if (a === 'anular') { if (await confirmar('Anular cobrança', `Anular ${esc(x.numero)} (${cEur(x.total_cents)})? Deixa de contar como a receber.`, { perigo: true, ok: 'Anular' })) mudar(x.id, 'anulada'); return; }
    if (a === 'reabrir') { if (await confirmar('Reabrir cobrança', `Voltar a marcar ${esc(x.numero)} como por pagar?`, { ok: 'Reabrir' })) mudar(x.id, 'emitida'); return; }
    if (a === 'emitir') {
      const m = modal({ id: 'modal2', titulo: `Emitir ${x.numero}`, corpo: `<form id="f-em" class="grelha"><p style="margin:0">Total a pagar: <b>${cEur(x.total_cents)}</b> (IVA incluído).</p><label>Vencimento<input name="vencimento" type="date" value="${esc(x.vencimento || addDias(ymd(), 8))}"></label></form>`,
        pe: '<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-em">Emitir</button>' });
      $('#f-em', m).addEventListener('submit', (e) => { e.preventDefault(); const v = e.target.vencimento.value; fecharModal('modal2'); mudar(x.id, 'emitida', { vencimento: v }); });
      return;
    }
    if (a === 'paga') {
      const m = modal({ id: 'modal2', titulo: `Pagamento de ${x.numero}`, corpo: `<form id="f-pg" class="grelha"><p style="margin:0">Total: <b>${cEur(x.total_cents)}</b></p>
        <label>Método<input name="metodo" list="metodos2" value="${esc(x.metodo ?? '')}"></label><datalist id="metodos2">${METODOS.map((q) => `<option value="${q}">`).join('')}</datalist><label>Referência<input name="referencia" value="${esc(x.referencia ?? '')}"></label></form>`,
        pe: '<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-pg">Marcar como paga</button>' });
      $('#f-pg', m).addEventListener('submit', (e) => { e.preventDefault(); const d = lerForm(e.target); fecharModal('modal2'); mudar(x.id, 'paga', d); });
    }
  }));
}

/* ---------- Plataforma (Schedulos) ---------- */
VISTAS.plataforma = async (v, ativo) => {
  const j = await api('plataforma', {}, false); if (!ativo()) return;
  const at = j.clinicas.filter((c) => c.ativa);
  const tot = (k) => j.clinicas.reduce((s, c) => s + c[k], 0);
  const sub = (c) => `${c.modulos_nomes ? esc(c.modulos_nomes) : '<span class="dim">Sem pacote</span>'}<br>${etqSub(c.sub_estado)}${c.sub_estado === 'trial' && c.trial_fim ? `<br><span class="dim">até ${dataSimples(c.trial_fim)}</span>` : ''}${c.cobrancas_vencidas ? '<br><span class="etq mal">Em atraso</span>' : ''}`;
  v.innerHTML = `<div class="cab"><div><h1>Plataforma</h1><p>Todas as clínicas Schedulos.</p></div><div class="linha"><button class="btn" id="b-planos">Pacotes e extras</button><button class="btn" id="b-gerar">Gerar cobranças do mês</button><button class="btn primario" id="b-clin">Nova clínica</button></div></div>
    <div class="kpis"><div class="kpi destaque"><span>Clínicas ativas</span><b>${at.length}</b></div><div class="kpi"><span>Receita mensal (sem IVA)</span><b>${cEur(j.fin.mrr_cents)}</b></div>
      <div class="kpi"><span>A receber</span><b>${cEur(j.fin.a_receber_cents)}</b></div><div class="kpi"><span>Em atraso</span><b style="${j.fin.vencido_cents ? 'color:var(--mal)' : ''}">${cEur(j.fin.vencido_cents)}</b></div></div>
    ${j.fin.rascunhos || j.fin.trials_a_acabar ? `<p class="nota" style="margin:-6px 0 14px">${[j.fin.rascunhos ? `${j.fin.rascunhos} rascunho(s) de cobrança por emitir` : '', j.fin.trials_a_acabar ? `${j.fin.trials_a_acabar} período(s) de teste a acabar nos próximos 7 dias` : ''].filter(Boolean).join(' · ')}</p>` : ''}
    <div class="kpis"><div class="kpi"><span>Marcações (30 dias)</span><b>${tot('marcacoes_30d')}</b></div><div class="kpi"><span>Pelo assistente (30 dias)</span><b>${tot('assistente_30d')}</b></div>
      <div class="kpi"><span>Conversas (30 dias)</span><b>${tot('conversas_30d')}</b></div><div class="kpi"><span>Chamadas (30 dias)</span><b>${tot('chamadas_30d')}</b></div></div>
    <div class="cartao">${j.clinicas.length ? `<div class="scroll"><table class="tabela stack"><thead><tr><th>Clínica</th><th>Números</th><th>Pacote</th><th class="dir">Mensalidade</th><th>Marcações 30 d</th><th>Estado</th><th></th></tr></thead><tbody>
      ${j.clinicas.map((c) => `<tr><td><b>${esc(c.nome)}</b><br><span class="dim">${esc(TIPOS[c.tipo] ?? c.tipo)}${c.cidade ? ' · ' + esc(c.cidade) : ''}</span></td>
        <td>${(c.canais ?? []).map((k) => `<span class="etq ${k.ativo ? 'aberta' : ''}">${k.tipo === 'whatsapp' ? 'WA' : 'Voz'} ${esc(k.numero)}</span>`).join(' ') || '<span class="dim">Nenhum</span>'}</td>
        <td>${sub(c)}</td><td class="num dir">${c.preco_cents ? cEur(c.preco_cents) : '<span class="dim">—</span>'}</td>
        <td class="num">${c.marcacoes_30d}<br><span class="dim">${c.assistente_30d} pelo assistente</span></td>
        <td>${c.ativa ? '<span class="etq aberta">Ativa</span>' : '<span class="etq">Inativa</span>'}</td>
        <td><div class="linha fim" style="flex-wrap:wrap;gap:6px"><button class="btn pequeno" data-abrir="${esc(c.id)}">Abrir</button><button class="btn pequeno" data-fat="${esc(c.id)}" data-nome="${esc(c.nome)}">Faturação</button><button class="btn pequeno fantasma" data-ativa="${esc(c.id)}" data-v="${c.ativa ? '0' : '1'}">${c.ativa ? 'Desativar' : 'Ativar'}</button></div></td></tr>`).join('')}
      </tbody></table></div>` : '<div class="vazio">Ainda não há clínicas. Crie a primeira.</div>'}</div>`;
  $('#b-clin', v).onclick = novaClinica;
  $('#b-planos', v).onclick = () => listaModulos(j.modulos, () => rota());
  $('#b-gerar', v).onclick = async (e) => {
    await ocupado(e.target, async () => { try { const r = await api('cobrancas_gerar', {}, false); aviso(r.criadas ? `${r.criadas} rascunho(s) criado(s). Reveja e emita em Faturação.` : 'Não há cobranças novas para gerar.'); rota(); } catch (x) { aviso(x.message, 'mal'); } });
  };
  $$('[data-fat]', v).forEach((b) => (b.onclick = () => abrirFaturacao(b.dataset.fat, b.dataset.nome)));
  $$('[data-abrir]', v).forEach((b) => (b.onclick = async () => { await escolherClinica(b.dataset.abrir); location.hash = 'inicio'; }));
  $$('[data-ativa]', v).forEach((b) => (b.onclick = async () => {
    const ativar = b.dataset.v === '1';
    if (!ativar && !(await confirmar('Desativar clínica', 'O assistente deixa de responder no WhatsApp e nas chamadas desta clínica, e a equipa deixa de ver o painel. Os dados mantêm-se.', { perigo: true, ok: 'Desativar' }))) return;
    try { await api('clinica_estado', { clinica_id: b.dataset.ativa, ativa: ativar }, false); await recarregarClinicas(); rota(); } catch (x) { aviso(x.message, 'mal'); }
  }));
};
async function recarregarClinicas() {
  const j = await api('sessao', {}, false); S.clinicas = j.clinicas;
  $('#sel-clinica').innerHTML = S.clinicas.map((c) => `<option value="${esc(c.id)}">${esc(c.nome)}${c.ativa ? '' : ' (inativa)'}</option>`).join('');
  if (S.cid) $('#sel-clinica').value = S.cid;
}
function novaClinica() {
  const inn = modal({ titulo: 'Nova clínica', largura: 'largo', corpo: `<form id="f-nc" class="grelha" novalidate>
    <p class="nota" style="margin:0">A clínica é criada já com serviços, perguntas frequentes, mensagens e instruções do assistente adequadas ao tipo. Depois só falta ajustar.</p>
    <div class="grelha g2"><label>Nome da clínica<input name="nome" required></label><label>Tipo<select name="tipo">${Object.entries(TIPOS).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></label>
      <label>Cidade<input name="cidade"></label><label>Telefone da clínica<input name="telefone" inputmode="tel"></label>
      <label>Nome do assistente<input name="nome_agente" value="Sofia"></label><label>Email do responsável (opcional)<input name="owner_email" type="email" placeholder="Cria o acesso ao painel"></label></div>
    <fieldset style="border:1px solid var(--linha);border-radius:8px;padding:12px" class="grelha g3"><legend class="dim" style="font-size:13px">Números (opcional, pode ligar depois)</legend>
      <label>WhatsApp: Phone number ID<input name="whatsapp_phone_number_id" inputmode="numeric"></label><label>WhatsApp: número<input name="whatsapp_numero" placeholder="+351 …"></label><label>Chamadas: número<input name="voz_numero" placeholder="+351 …"></label></fieldset>
    <p class="erro" id="nc-erro"></p></form>`, pe: '<button class="btn" data-fechar>Cancelar</button><button class="btn primario" form="f-nc" id="nc-ok">Criar clínica</button>' });
  $('#f-nc', inn).addEventListener('submit', async (e) => {
    e.preventDefault(); const d = lerForm(e.target); if (!d.nome) { $('#nc-erro', inn).textContent = 'Indique o nome.'; return; }
    await ocupado($('#nc-ok', inn), async () => {
      try {
        const r = await api('clinica_criar', d, false); fecharModal(); aviso('Clínica criada.');
        await recarregarClinicas(); await escolherClinica(r.id);
        if (r.convite) mostrarCodigo(r.convite);
        location.hash = 'definicoes';
      } catch (x) { $('#nc-erro', inn).textContent = x.message; }
    });
  });
}

/* ---------- Conta ---------- */
VISTAS.conta = async (v) => {
  v.innerHTML = `<div class="cab"><div><h1>A minha conta</h1><p>${esc(S.user?.email ?? '')}</p></div></div>
    <div class="cartao grelha" style="max-width:560px"><h3>Palavra-passe</h3><p class="dim" style="margin:0">Para entrar sem precisar de código.</p>
    <div><button class="btn primario" id="b-pass">Mudar palavra-passe</button></div>
    <h3 style="margin-top:12px">Clínicas</h3>${S.clinicas.map((c) => `<p style="margin:0">${esc(c.nome)} · <span class="dim">${esc(PAPEIS[c.papel] ?? c.papel)}</span></p>`).join('') || '<p class="dim">Nenhuma.</p>'}</div>`;
  $('#b-pass', v).onclick = () => pedirPassword(false);
};

/* ---------- início ---------- */
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') alternarMenu(false); });
if (Auth.s) arrancar(); else mostrarLogin();
}
