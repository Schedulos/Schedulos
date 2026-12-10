(function(){
var $=function(i){return document.getElementById(i)};
var c=$('c-cont'),p=$('c-pct'),v=$('c-val');
if(!c||!p||!v)return;
var fmt=function(n){return Math.round(n).toLocaleString('pt-PT')};
var eur=function(n){return fmt(n)+' €'};
function num(el){var x=parseFloat(String(el.value).replace(',','.'));return isFinite(x)?x:NaN}
function bad(el,errId,msg){var e=$(errId);var ok=!isNaN(num(el))&&num(el)>=0;e.textContent=ok?'':msg;e.classList.toggle('on',!ok);return ok}
function calc(){
 $('c-pct-v').textContent=p.value+'%';
 var a=bad(c,'e-cont','Indique um número igual ou superior a 0.');
 var b=bad(v,'e-val','Indique um valor igual ou superior a 0.');
 if(!a||!b){['o-marc','o-mes','o-ano','o-prud'].forEach(function(i){$(i).textContent='—'});$('o-wa').setAttribute('href','#');return}
 var marc=num(c)*4.33*(p.value/100);
 var mes=marc*num(v);
 $('o-marc').textContent=fmt(marc);
 $('o-mes').textContent=eur(mes);
 $('o-ano').textContent=eur(mes*12);
 $('o-prud').textContent=eur(mes/4);
 var t='Olá! Usei a calculadora da Schedulos: cerca de '+fmt(num(c))+' contactos por semana sem resposta, o que dá perto de '+fmt(marc)+' marcações por mês em jogo. Tenho uma clínica veterinária e gostava de marcar uma demo gratuita.';
 $('o-wa').setAttribute('href','https://wa.me/351938317522?text='+encodeURIComponent(t));
}
[c,p,v].forEach(function(el){el.addEventListener('input',calc)});
calc();
})();
