/* Languages. The app is written in Portuguese; this layer rewrites what reaches the screen, so the rest of the code never has to know. */
import{DIC}from'./textos.js?v=6';
export const LINGUAS={pt:'Português',en:'English',fr:'Français',es:'Español',it:'Italiano',pl:'Polski'};
const LOC={pt:'pt-PT',en:'en-GB',fr:'fr-FR',es:'es-ES',it:'it-IT',pl:'pl-PL'},ORD=['en','fr','es','it','pl'];
const guarda=v=>{try{if(v)localStorage.setItem('lingua',v);return localStorage.getItem('lingua')}catch{return null}};
const q=new URLSearchParams(location.search).get('l'),nav=(navigator.languages||[navigator.language||'pt']).map(x=>x.slice(0,2)).find(x=>LINGUAS[x]);
export let lingua=LINGUAS[q]?q:LINGUAS[guarda()]?guarda():nav||'en';
if(LINGUAS[q])guarda(q);

const DP=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],MP=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],MC=MP.map(m=>m.slice(0,3));
const TIPO={n:'[\\d.,\\s]*\\d',h:'\\d{1,2}:\\d\\d',D:`(?:${DP.join('|')})(?:-feira)?`,d:'(?:dom|seg|ter|qua|qui|sex|sáb)\\.?',M:MP.join('|'),m:MC.join('|'),t:'[^,.]+?',e:'\\d[\\d ]* €',x:'.+?'};
let NOM={},EX=new Map,PAD=[],memo=new Map;
function nomes(){const l=LOC[lingua],f=(o,d,k)=>new Intl.DateTimeFormat(l,o).formatToParts(d).find(p=>p.type===k)?.value||'';
 NOM={D:DP.map((_,i)=>f({weekday:'long'},new Date(2023,0,1+i,12),'weekday')),d:DP.map((_,i)=>f({weekday:'short'},new Date(2023,0,1+i,12),'weekday')),M:MP.map((_,i)=>f({day:'numeric',month:'long'},new Date(2023,i,9,12),'month')),N:MP.map((_,i)=>f({month:'long'},new Date(2023,i,9,12),'month')),m:MP.map((_,i)=>f({day:'numeric',month:'short'},new Date(2023,i,9,12),'month'))}}
function monta(){EX=new Map;PAD=[];memo=new Map;if(lingua==='pt')return;nomes();const c=ORD.indexOf(lingua);
 for(const[k,...v]of DIC){const t=v[c]??v[0];if(!/\{\d/.test(k)){EX.set(k,t);continue}
  const tp=[];let lit=0;const re=k.split(/(\{\d+(?::\w)?\})/).map(p=>{const m=p.match(/^\{(\d+)(?::(\w))?\}$/);if(m){tp.push([+m[1],m[2]||'x']);return`(${TIPO[m[2]==='L'?'x':m[2]||'x']})`}lit+=p.length;return p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('');
  PAD.push({re:new RegExp(`^${re}$`,/:D/.test(k)?'i':''),tp,t,lit:lit+tp.filter(x=>x[1]!=='x').length*2})}
 PAD.sort((a,b)=>b.lit-a.lit)}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1),low=s=>/^.[A-Z]/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1);
const num=s=>+s.replace(/\s|\.(?=\d{3})/g,'').replace(',','.');
function plural(n,f){if(lingua!=='pl')return n===1?f[0]:f[1]??f[0];if(n===1)return f[0];if(!Number.isInteger(n))return f[1]||f[0];const a=n%10,b=n%100;return a>1&&a<5&&!(b>11&&b<15)?f[1]:f[2]||f[1]}
function valor(v,t){const i=t==='D'||t==='d'?DP.findIndex(d=>v.toLowerCase().startsWith(d.slice(0,3))):t==='M'||t==='m'||t==='N'?MC.indexOf(v.toLowerCase().slice(0,3)):-1;if(i>=0){const r=NOM[t][i];return/^[A-ZÁ]/.test(v)?cap(r):r}if(t==='n')return lingua==='en'?v.replace(/(\d),(\d)/g,'$1.$2'):v;if(t==='h'||t==='e')return v;if(t==='L')return v.split(', ').map(um).join(', ');return um(v)}
function um(s){if(memo.has(s))return memo.get(s);let r=EX.get(s);
 if(r===undefined){const u=EX.get(cap(s));if(u!==undefined&&s!==cap(s))r=low(u)}
 if(r===undefined&&/[.,:]$/.test(s)){const b=s.slice(0,-1),u=EX.get(b);if(u!==undefined)r=u+s.slice(-1)}
 if(r===undefined)for(const p of PAD){const m=s.match(p.re);if(!m)continue;const g={},tp={};p.tp.forEach(([i,t],j)=>{g[i]=m[j+1];tp[i]=t});r=p.t.replace(/\{(\d+)(?::(\w))?((?:\|[^|}]*)*)\}/g,(_,i,f,pl)=>pl?plural(num(g[i]),pl.slice(1).split('|')):valor(g[i],f||tp[i]));break}
 if(r===undefined)r=s;memo.set(s,r);if(memo.size>4000)memo.clear();return r}
/* the article before an aircraft name that starts with a vowel or z */
const art=s=>lingua==='fr'?s.replace(/\b([Ll])e (?=Austro|Ábrego)/g,'$1’').replace(/\bdu (?=Austro|Ábrego)/g,'de l’').replace(/\bau (?=Austro|Ábrego)/g,'à l’'):lingua==='it'?s.replace(/\b([Ii])l (?=Austro|Ábrego)/g,(_,i)=>i==='I'?'L’':'l’').replace(/\b(da|de|a|su)l (?=Austro|Ábrego)/g,'$1ll’').replace(/\bil (?=Zéfiro)/g,'lo ').replace(/\bIl (?=Zéfiro)/g,'Lo ').replace(/\b(da|de|a|su)l (?=Zéfiro)/g,'$1llo '):s;
const fim=s=>{s=art(s);if(lingua==='en')s=s.replace(/(\d{1,3}(?:[ \u00a0]\d{3})+|\d+)[ \u00a0]€/g,(_,n)=>'€'+(+n.replace(/[ \u00a0]/g,'')).toLocaleString('en-GB')).replace(/(?<![\d \u00a0])(\d{1,3})[ \u00a0](\d{3})(?=[ \u00a0](?:km|m)\b)/g,'$1,$2');return s.replace(/(\d) (?=\d{3} (?:€|km|m)(?![a-z]))/g,'$1\u00a0').replace(/(\d) (?=(?:€|km|min|NM|h|m)(?![a-zà-ż]))/g,'$1\u00a0').replace(/(\d\u00a0h) (?=\d\d(?!\d|:))/g,'$1\u00a0').replace(/ (?=[?!:;](?: |$))/g,'\u00a0')};
/* one piece of text; lines are translated one by one */
export function T(s){if(lingua==='pt'||!s||!/[\p{L}€\d]/u.test(s))return s;if(s.includes('\n')&&s.trim().includes('\n'))return s.split('\n').map(T).join('\n');const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),k=m[2].replace(/[\s\u00a0]+/g,' ').replace(/\u2011/g,'-');return m[1]+fim(um(k))+m[3]}

/* everything written to the page passes here before it is painted */
const ORIG=new WeakMap,AT=['aria-label','alt','placeholder','title','aria-valuetext'];
function no(n){const o=ORIG.get(n);if(o&&o.out===n.data)return;if(n.parentElement?.closest('[data-nt],script,style,textarea'))return;const src=n.data,out=T(src);ORIG.set(n,{src,out});if(out!==src)n.data=out}
function atr(e,a){if(!e.hasAttribute(a)||e.closest('[data-nt]'))return;let m=ORIG.get(e);if(!m)ORIG.set(e,m={});const v=e.getAttribute(a);if(m[a]?.out===v)return;const out=T(v);m[a]={src:v,out};if(out!==v)e.setAttribute(a,out)}
function tudo(r){if(r.nodeType===3)return no(r);if(r.nodeType!==1)return;const w=document.createTreeWalker(r,5);let n=r;do{if(n.nodeType===3)no(n);else for(const a of AT)atr(n,a)}while(n=w.nextNode())}
function repoe(){const w=document.createTreeWalker(document.documentElement,5);let n=document.documentElement;do{const o=ORIG.get(n);if(!o)continue;if(n.nodeType===3){if(o.out===n.data)n.data=o.src}else for(const a in o)if(n.getAttribute(a)===o[a].out)n.setAttribute(a,o[a].src);ORIG.delete(n)}while(n=w.nextNode())}
let ob;const ouve=()=>ob.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
const aoMudar=[];export const mudaLingua=f=>aoMudar.push(f);
export function poeLingua(l){if(!LINGUAS[l]||l===lingua)return;ob.disconnect();repoe();lingua=l;guarda(l);monta();document.documentElement.lang=l==='pt'?'pt-PT':l;tudo(document.documentElement);ouve();aoMudar.forEach(f=>f(l))}
monta();ob=new MutationObserver(ms=>{if(lingua==='pt')return;for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(tudo);else if(m.type==='characterData')no(m.target);else atr(m.target,m.attributeName)}});
document.documentElement.lang=lingua==='pt'?'pt-PT':lingua;tudo(document.documentElement);ouve();
