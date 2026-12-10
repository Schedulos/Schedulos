(function(){
var bar=document.getElementById('bar');
if(bar){addEventListener('scroll',function(){var h=document.documentElement;bar.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%'},{passive:true})}
var st0=document.getElementById('steps');
if(st0){var rv=function(){var s=st0.getBoundingClientRect(),h=innerHeight;st0.style.setProperty('--p',Math.min(1,Math.max(0,(h*.8-s.top)/(h*.5))))};addEventListener('scroll',rv,{passive:true});rv()}
var chat=document.getElementById('chat'),st=document.getElementById('st');
if(!chat)return;
var S=window.CHAT||[["c","Boa tarde! Queria marcar a vacina anual da Luna."],["a","Olá! Com todo o gosto. Tenho amanhã às 11h00 ou sexta às 16h30. Qual prefere?"],["c","Sexta às 16h30, por favor."],["a","Marcado ✓ Sexta, 16h30: vacina da Luna. Envio um lembrete na véspera."]];
function add(k,t){var d=document.createElement('div');d.className='m '+k;d.textContent=t;chat.appendChild(d);while(chat.children.length>6)chat.removeChild(chat.firstChild)}
function run(i){
 if(i>=S.length){setTimeout(function(){chat.innerHTML='';st.textContent='a aguardar';run(0)},4200);return}
 var s=S[i];
 if(s[0]==='a'){var ty=document.createElement('div');ty.className='typ';ty.innerHTML='<i></i><i></i><i></i>';chat.appendChild(ty);
  setTimeout(function(){ty.remove();add('a',s[1]);if(i===S.length-1)st.textContent='marcação criada';run(i+1)},1300)}
 else setTimeout(function(){add('c',s[1]);run(i+1)},1300);
}
var started=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!started){started=true;run(0)}}).observe(chat);
})();
