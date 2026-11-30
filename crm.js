(function(){
var forms=document.querySelectorAll('form[data-crm]');
function digits(s){return String(s||'').replace(/\D/g,'')}
function wa(s){var d=digits(s);if(d.length===10||d.length===11)d='55'+d;return d}
function val(f,n){var el=f.elements[n];return el?String(el.value||'').trim():''}
function init(f){
  var msg=f.querySelector('.job-msg'),btn=f.querySelector('button[type=submit]'),done=f.parentNode.querySelector('.job-done');
  function say(t,c){msg.textContent=t;msg.className='job-msg '+(c||'')}
  function clear(){[].forEach.call(f.querySelectorAll('.ferr'),function(x){x.remove()})}
  function ferr(n,t){var el=f.elements[n];if(!el)return false;var l=el.closest('label');if(!l)return false;var s=document.createElement('small');s.className='ferr';s.textContent=t;l.appendChild(s);return true}
  f.addEventListener('submit',function(ev){
    ev.preventDefault();clear();say('');
    var tipo=f.dataset.crm,b={nome:val(f,'nome'),whatsapp:wa(val(f,'whatsapp'))};
    var bad=false;
    if(!b.nome){ferr('nome','Informe seu nome.');bad=true}
    if(b.whatsapp.length<12){ferr('whatsapp','Confira o WhatsApp com DDD.');bad=true}
    var em=val(f,'email');if(em&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){ferr('email','Confira o e-mail.');bad=true}
    if(tipo==='corretor'){
      ['creci','experiencia','vende'].forEach(function(n){if(!val(f,n)){ferr(n,'Selecione uma opção.');bad=true}});
    }
    var chk=f.elements.autorizo||f.elements.lgpd;
    if(chk&&!chk.checked){say('Marque a autorização para continuar.','err');bad=true}
    if(bad){if(!msg.textContent)say('Revise os campos destacados.','err');return}
    b.autorizo_contato=true;b.autorizo_texto=f.dataset.texto;
    if(em)b.email=em;
    if(tipo==='corretor'){
      var c=val(f,'cidade');if(c)b.cidade=c;
      var cn=val(f,'creci_numero'),cs=val(f,'creci');b.creci=cn?cs+', nº '+cn:cs;
      b.experiencia=val(f,'experiencia')+'. Hoje vende: '+val(f,'vende');
    }else{
      if(f.dataset.emp)b.empreendimento=f.dataset.emp;
      b.pagina_origem=(location.pathname.split('/').pop()||'index.html');
      var q=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign'].forEach(function(k){if(q.get(k))b[k]=q.get(k)});
    }
    var m=val(f,'mensagem');if(m)b.mensagem=m;
    b.website=val(f,'website');
    btn.disabled=true;say('Enviando...');
    fetch(f.dataset.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)})
    .then(function(r){return r.json().catch(function(){return {}}).then(function(j){return {s:r.status,j:j}})})
    .then(function(x){
      if(x.s===200||x.s===201){f.style.display='none';if(done){done.style.display='block';done.scrollIntoView({behavior:'smooth',block:'center'})}return}
      btn.disabled=false;
      if(x.s===400&&x.j&&x.j.fields){var any=false;Object.keys(x.j.fields).forEach(function(k){if(ferr(k,x.j.fields[k]))any=true});say(any?'Revise os campos destacados.':'Confira os dados e tente de novo.','err');return}
      if(x.s===429){say('Muitas tentativas. Tente de novo em alguns minutos.','err');return}
      if(x.s===403){console.error('CRM recusou: dominio nao autorizado');}
      say('Não foi possível enviar agora. Tente de novo em instantes.','err');
    }).catch(function(){btn.disabled=false;say('Não foi possível enviar agora. Tente de novo em instantes.','err')});
  });
}
[].forEach.call(forms,init);
/* Botão flutuante + formulário em janela */
if(document.querySelector('form[data-crm=corretor]'))return;
var EP='https://crm.yzzacrm.com.br/api/intake/cap_YSH7nnoqTRm-JBKBzeRSFlxt',TX='Autorizo a Moraí a entrar em contato por WhatsApp, e-mail e telefone.';
var css='.mr-fab{position:fixed;right:18px;bottom:18px;z-index:9000;display:inline-flex;align-items:center;gap:10px;font:600 16px/1 Outfit,system-ui,sans-serif;background:#6B1F3A;color:#F7F2EC;border:0;border-radius:999px;padding:15px 22px;cursor:pointer;box-shadow:0 10px 30px rgba(36,12,23,.32);transition:transform .25s,background .2s}'
+'.mr-fab:hover{background:#4a1629;transform:translateY(-2px)}.mr-fab:focus-visible{outline:3px solid #C98A12;outline-offset:3px}'
+'.mr-fab i{width:9px;height:9px;border-radius:50%;background:#E8B04A;flex:none}'
+'.mr-fab.late{opacity:0;pointer-events:none;transform:translateY(12px)}.mr-fab{transition:transform .25s,background .2s,opacity .3s}'
+'@media(max-width:560px){.mr-fab{right:14px;bottom:14px;padding:15px 20px}}'
+'.mr-ov{position:fixed;inset:0;z-index:9500;background:rgba(36,12,23,.55);display:none;align-items:flex-end;justify-content:center}'
+'.mr-ov.on{display:flex}'
+'.mr-sheet{position:relative;background:#F7F2EC;color:#2B1A21;width:100%;max-width:560px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:30px 24px 28px;font-family:Outfit,system-ui,sans-serif;font-size:16px;line-height:1.5;animation:mrup .28s cubic-bezier(.22,1,.36,1)}'
+'@media(min-width:700px){.mr-ov{align-items:center}.mr-sheet{border-radius:22px;padding:36px 36px 32px}}'
+'@keyframes mrup{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}'
+'.mr-x{position:absolute;top:12px;right:14px;width:40px;height:40px;border:0;background:none;color:#6B1F3A;font-size:28px;line-height:1;cursor:pointer;border-radius:50%}'
+'.mr-sheet h2{font-size:clamp(24px,5vw,32px);font-weight:500;letter-spacing:-.03em;color:#6B1F3A;line-height:1.08;margin:0 36px 6px 0}'
+'.mr-sheet .sub{color:#7a6a70;margin:0 0 22px}'
+'.mr-sheet .fld{display:block;margin:0 0 18px}.mr-sheet .fld>span{display:block;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#7a6a70;margin-bottom:3px}'
+'.mr-sheet input:not([type=checkbox]),.mr-sheet textarea{width:100%;font:inherit;font-size:18px;color:#2B1A21;background:transparent;border:0;border-bottom:1.5px solid #d9cdc4;border-radius:0;padding:8px 0;outline:0;-webkit-appearance:none;appearance:none}'
+'.mr-sheet input:focus,.mr-sheet textarea:focus{border-bottom-color:#6B1F3A}.mr-sheet textarea{resize:vertical;min-height:70px}'
+'.mr-sheet .opt{font-size:14px;color:#7a6a70;margin:0 0 20px;display:flex;gap:10px;align-items:flex-start}.mr-sheet .opt input{margin-top:4px;accent-color:#6B1F3A;width:18px;height:18px;flex:none}'
+'.mr-sheet .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}'
+'.mr-sheet .job-btn{font:inherit;font-weight:600;font-size:17px;background:#6B1F3A;color:#F7F2EC;border:0;border-radius:999px;padding:15px 34px;cursor:pointer;width:100%}'
+'.mr-sheet .job-btn[disabled]{opacity:.6;cursor:wait}'
+'.mr-sheet .job-msg{margin:14px 0 0;font-size:15px;min-height:1.4em}.mr-sheet .job-msg.err{color:#a3201f}'
+'.mr-sheet .ferr{display:block;color:#a3201f;font-size:13px;margin-top:4px}'
+'.mr-sheet .job-done{display:none;padding:10px 0}.mr-sheet .job-done h2{margin-bottom:8px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var h1=document.querySelector('h1.dh1'),emp=h1?h1.textContent.trim():'';
var fab=document.createElement('button');fab.type='button';fab.className='mr-fab';fab.setAttribute('aria-haspopup','dialog');fab.innerHTML='<i></i>Quero saber mais';
var ov=document.createElement('div');ov.className='mr-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','mr-t');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
var title=emp?('Quero saber mais sobre o '+emp):'Fale com a Moraí';
ov.innerHTML='<div class="mr-sheet"><button type="button" class="mr-x" aria-label="Fechar">&times;</button><div class="mr-w"><h2 id="mr-t">'+esc(title)+'</h2><p class="sub">Deixe seus dados e a equipe da Moraí fala com você.</p>'
+'<form data-crm="cliente" data-endpoint="'+EP+'" data-texto="'+esc(TX)+'" data-emp="'+esc(emp)+'" novalidate>'
+'<label class="fld"><span>Nome</span><input name="nome" autocomplete="name"></label>'
+'<label class="fld"><span>WhatsApp</span><input name="whatsapp" type="tel" placeholder="(11) 90000-0000" autocomplete="tel"></label>'
+'<label class="fld"><span>E-mail (opcional)</span><input name="email" type="email" autocomplete="email"></label>'
+'<label class="fld"><span>Mensagem (opcional)</span><textarea name="mensagem" rows="2"></textarea></label>'
+'<div class="hp" aria-hidden="true"><label>Não preencha<input name="website" tabindex="-1" autocomplete="off"></label></div>'
+'<label class="opt"><input type="checkbox" name="autorizo"><span>'+esc(TX)+'</span></label>'
+'<button class="job-btn" type="submit">Enviar</button><p class="job-msg" role="status" aria-live="polite"></p></form>'
+'<div class="job-done"><h2>Recebemos seu contato.</h2><p>A equipe da Moraí vai falar com você em breve.</p></div></div></div>';
document.body.appendChild(fab);document.body.appendChild(ov);
if(document.querySelector('.home-stage')){fab.classList.add('late');var tick=function(){fab.classList.toggle('late',window.scrollY<window.innerHeight*0.6&&!ov.classList.contains('on'))};window.addEventListener('scroll',tick,{passive:true});tick()}
init(ov.querySelector('form'));
var prev=null;
function open(){prev=document.activeElement;ov.classList.add('on');document.body.style.overflow='hidden';setTimeout(function(){var i=ov.querySelector('input[name=nome]');i&&i.focus()},60)}
function close(){ov.classList.remove('on');document.body.style.overflow='';prev&&prev.focus&&prev.focus()}
fab.addEventListener('click',open);
ov.querySelector('.mr-x').addEventListener('click',close);
ov.addEventListener('mousedown',function(e){if(e.target===ov)close()});
document.addEventListener('keydown',function(e){
 if(!ov.classList.contains('on'))return;
 if(e.key==='Escape'){close();return}
 if(e.key==='Tab'){var f=[].filter.call(ov.querySelectorAll('button,input,textarea'),function(x){return !x.disabled&&x.offsetParent&&x.tabIndex>=0});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#contato"]');if(a){e.preventDefault();open()}});
})();

