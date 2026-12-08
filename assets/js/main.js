(function () {
  'use strict';
  var root = document.documentElement;
  function read(key, fallback) { try { var v=localStorage.getItem(key); return v===null?fallback:v; } catch(e) { return fallback; } }
  function save(key, value) { try { localStorage.setItem(key,String(value)); } catch(e) {} }
  function init() {
    root.classList.add('js');
    /* Telas de toque: habilita o estado :active (feedback ao tocar) no iOS/Safari */
    document.addEventListener('touchstart', function () {}, { passive: true });
    root.setAttribute('data-theme', read('pulso-tema','dark') === 'light' ? 'light' : 'dark');

    var themeButton=document.querySelector('.theme-toggle');
    if(themeButton) {
      function themeLabel() {
        var label=root.getAttribute('data-theme')==='light'?'Ativar modo escuro':'Ativar modo claro';
        themeButton.setAttribute('aria-label',label); themeButton.title=label;
      }
      themeButton.addEventListener('click',function(){
        var next=root.getAttribute('data-theme')==='light'?'dark':'light';
        root.setAttribute('data-theme',next); save('pulso-tema',next); themeLabel();
      });
      themeLabel();
    }

    var menuButton=document.querySelector('.nav-toggle');
    var menu=document.getElementById('menu-principal');
    if(menuButton && menu) {
      function setMenu(open) { menu.classList.toggle('is-open',open); menuButton.setAttribute('aria-expanded',String(open)); menuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu'); }
      menuButton.addEventListener('click',function(){setMenu(!menu.classList.contains('is-open'));});
      menu.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false);});
      document.addEventListener('click',function(e){if(menu.classList.contains('is-open')&&!menu.contains(e.target)&&!menuButton.contains(e.target))setMenu(false);});
      document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('is-open')){setMenu(false);menuButton.focus();}});
      if(window.matchMedia) {
        var mq=window.matchMedia('(min-width: 768px)');
        var reset=function(e){if(e.matches)setMenu(false);};
        if(mq.addEventListener)mq.addEventListener('change',reset);else if(mq.addListener)mq.addListener(reset);
      }
    }

    /* Menu do topo: um destaque desliza até o item sob o mouse ou o teclado e volta à página atual */
    var list=document.querySelector('.nav-list');
    if(list){
      var glider=document.createElement('li');
      glider.className='nav-glider';glider.setAttribute('aria-hidden','true');
      list.appendChild(glider);list.classList.add('has-glider');
      var home=list.querySelector('a[aria-current="page"]'), target=home;
      function place(){
        if(!target||!target.offsetWidth){glider.style.opacity='0';return;}
        glider.style.opacity='1';
        glider.style.width=target.offsetWidth+'px';glider.style.height=target.offsetHeight+'px';
        glider.style.transform='translate('+target.offsetLeft+'px,'+target.offsetTop+'px)';
      }
      function aim(e){var a=e.target.closest&&e.target.closest('a');if(a){target=a;place();}}
      function back(){target=home;place();}
      list.addEventListener('pointerover',function(e){if(e.pointerType==='mouse')aim(e);});
      list.addEventListener('pointerleave',back);
      list.addEventListener('focusin',aim);
      list.addEventListener('focusout',function(e){if(!list.contains(e.relatedTarget))back();});
      if(window.ResizeObserver){var ro=new ResizeObserver(place);ro.observe(list);Array.prototype.forEach.call(list.querySelectorAll('a'),function(a){ro.observe(a);});}
      else window.addEventListener('resize',place);
      place();
    }

    /* Acessibilidade: um botão fixo abre o painel de configurações (em todas as páginas) */
    var box=document.createElement('div');
    box.className='a11y';
    box.innerHTML=
      '<div class="a11y-panel" id="a11y-painel" role="dialog" aria-labelledby="a11y-titulo" hidden>'+
        '<div class="a11y-head"><h2 id="a11y-titulo">Acessibilidade</h2><button type="button" class="a11y-close" aria-label="Fechar acessibilidade">×</button></div>'+
        '<div class="a11y-row" role="group" aria-label="Tamanho da letra"><span>Tamanho da letra</span><div class="a11y-font">'+
          '<button type="button" id="fonte-diminuir" aria-label="Diminuir letra">A−</button><output id="fonte-valor" aria-live="polite">100%</output><button type="button" id="fonte-aumentar" aria-label="Aumentar letra">A+</button></div></div>'+
        '<button type="button" class="a11y-switch" id="alto-contraste" role="switch" aria-checked="false"><span>Alto contraste</span><i aria-hidden="true"></i></button>'+
        '<button type="button" class="a11y-switch" id="menos-movimento" role="switch" aria-checked="false"><span>Reduzir animações</span><i aria-hidden="true"></i></button>'+
        '<button type="button" class="a11y-reset" id="a11y-padrao">Restaurar padrão</button>'+
      '</div>'+
      '<button type="button" class="a11y-open" aria-expanded="false" aria-controls="a11y-painel" aria-label="Abrir configurações de acessibilidade">'+
        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="4.5" r="1.8"/><path d="M4 9l8 1.5L20 9M12 10.5V15m0 0l-4 6m4-6l4 6"/></svg><span>Acessibilidade</span></button>';
    document.body.appendChild(box);
    function q(sel){return box.querySelector(sel);}
    var panel=q('.a11y-panel'), opener=q('.a11y-open');
    function setPanel(open){
      panel.hidden=!open;
      opener.setAttribute('aria-expanded',String(open));
      opener.setAttribute('aria-label',(open?'Fechar':'Abrir')+' configurações de acessibilidade');
    }
    opener.addEventListener('click',function(){setPanel(panel.hidden);if(!panel.hidden)q('.a11y-close').focus();});
    q('.a11y-close').addEventListener('click',function(){setPanel(false);opener.focus();});
    /* composedPath: continua valendo mesmo se o botão clicado ficar desativado */
    document.addEventListener('pointerdown',function(e){if(!panel.hidden&&!box.contains(e.target))setPanel(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){setPanel(false);opener.focus();}});
    box.addEventListener('focusout',function(e){if(e.relatedTarget&&!box.contains(e.relatedTarget))setPanel(false);});

    var down=q('#fonte-diminuir'), up=q('#fonte-aumentar'), valor=q('#fonte-valor'), contrast=q('#alto-contraste'), motion=q('#menos-movimento');
    var sizes=[100,110,120,130,140,150], size=Number(read('pulso-fonte','100'));
    if(sizes.indexOf(size)<0)size=100;
    function applySize(){
      root.style.fontSize=size+'%'; valor.textContent=size+'%';
      down.disabled=size===sizes[0]; up.disabled=size===sizes[sizes.length-1];
      save('pulso-fonte',size);
    }
    up.addEventListener('click',function(){var i=sizes.indexOf(size);if(i<sizes.length-1)size=sizes[i+1];applySize();if(up.disabled)down.focus();});
    down.addEventListener('click',function(){var i=sizes.indexOf(size);if(i>0)size=sizes[i-1];applySize();if(down.disabled)up.focus();});
    var high=read('pulso-alto-contraste','false')==='true';
    function applyContrast(){root.setAttribute('data-contrast',high?'high':'normal');contrast.setAttribute('aria-checked',String(high));save('pulso-alto-contraste',high);}
    contrast.addEventListener('click',function(){high=!high;applyContrast();});
    var calm=read('pulso-menos-movimento','false')==='true';
    function applyMotion(){root.setAttribute('data-motion',calm?'reduzido':'normal');motion.setAttribute('aria-checked',String(calm));save('pulso-menos-movimento',calm);}
    motion.addEventListener('click',function(){calm=!calm;applyMotion();});
    q('#a11y-padrao').addEventListener('click',function(){size=100;high=false;calm=false;applySize();applyContrast();applyMotion();});
    applySize();applyContrast();applyMotion();

    /* Movimento do mouse: blocos inclinam e acendem onde o ponteiro está; a linha do pulso acompanha */
    var osReduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
    function still(){return calm||(osReduce&&osReduce.matches);}
    function reset(el){['--rx','--ry','--mx','--my'].forEach(function(v){el.style.removeProperty(v);});}
    document.addEventListener('pointermove',function(e){
      if(e.pointerType!=='mouse'||still()||!e.target.closest)return;
      var card=e.target.closest('.card, .cta-panel');
      if(card){
        var r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
        var max=card.classList.contains('cta-panel')?3:8;
        card.style.setProperty('--mx',(x*100)+'%');card.style.setProperty('--my',(y*100)+'%');
        card.style.setProperty('--ry',((x-0.5)*max)+'deg');card.style.setProperty('--rx',((0.5-y)*max)+'deg');
      }
      var hero=e.target.closest('.hero');
      if(hero){
        var line=hero.querySelector('.pulse-line');
        if(line){line.style.setProperty('--px',((e.clientX/window.innerWidth-0.5)*40)+'px');line.style.setProperty('--py',(0.7+Math.min(1,Math.max(0,e.clientY/window.innerHeight))*0.7).toFixed(2));}
      }
    },{passive:true});
    document.addEventListener('pointerout',function(e){
      if(!e.target.closest)return;
      var card=e.target.closest('.card, .cta-panel');
      if(card&&!card.contains(e.relatedTarget))reset(card);
      var hero=e.target.closest('.hero');
      if(hero&&!hero.contains(e.relatedTarget)){var line=hero.querySelector('.pulse-line');if(line){line.style.removeProperty('--px');line.style.removeProperty('--py');}}
    });

    /* Carrossel: passagem automática em loop, fade, setas, botões numerados e pausar/retomar */
    var carousel=document.querySelector('[data-carousel]');
    if(carousel) {
      var slides=Array.prototype.slice.call(carousel.querySelectorAll('[data-carousel-slide]'));
      var prev=carousel.querySelector('[data-carousel-prev]'), next=carousel.querySelector('[data-carousel-next]');
      var dots=Array.prototype.slice.call(carousel.querySelectorAll('[data-carousel-to]'));
      var toggle=carousel.querySelector('[data-carousel-toggle]');
      var status=carousel.querySelector('[data-carousel-status]'), current=0, timer=null, INTERVALO=6000;
      var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var userPaused=reduce||read('pulso-menos-movimento','false')==='true'; /* quem prefere menos movimento começa pausado; pode retomar no botão */
      function show(index){
        if(!slides.length)return;
        current=(index+slides.length)%slides.length;
        slides.forEach(function(slide,i){var active=i===current;slide.classList.toggle('is-active',active);slide.setAttribute('aria-hidden',String(!active));});
        dots.forEach(function(dot,i){dot.setAttribute('aria-current',String(i===current));dot.setAttribute('aria-pressed',String(i===current));});
        if(status)status.textContent='Foto '+(current+1)+' de '+slides.length;
      }
      function stop(){if(timer)clearInterval(timer);timer=null;}
      function start(){stop();if(!userPaused&&slides.length>1)timer=setInterval(function(){show(current+1);},INTERVALO);}
      var hovering=false;
      function resume(){if(!hovering)start();} /* não volta a girar com o mouse em cima */
      function drawToggle(){
        if(!toggle)return;
        var label=userPaused?'Retomar passagem automática':'Pausar passagem automática';
        toggle.setAttribute('data-playing',String(!userPaused));
        toggle.setAttribute('aria-label',label);toggle.title=label;
        var t=toggle.querySelector('.carousel-toggle-text');if(t)t.textContent=userPaused?'Reproduzir':'Pausar';
        if(status)status.setAttribute('aria-live',userPaused?'polite':'off');
      }
      if(slides.length&&prev&&next){
        prev.addEventListener('click',function(){show(current-1);resume();});
        next.addEventListener('click',function(){show(current+1);resume();});
        dots.forEach(function(dot){dot.addEventListener('click',function(){show(Number(dot.getAttribute('data-carousel-to')));resume();});});
        motion.addEventListener('click',function(){if(calm){userPaused=true;drawToggle();stop();}});
        if(toggle)toggle.addEventListener('click',function(){userPaused=!userPaused;drawToggle();start();});
        /* Só o mouse pausa ao passar por cima; no toque não existe "sair" */
        carousel.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hovering=true;stop();}});
        carousel.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hovering=false;start();}});
        carousel.addEventListener('focusin',stop);carousel.addEventListener('focusout',function(e){if(!carousel.contains(e.relatedTarget))resume();});
        carousel.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();show(current-1);}else if(e.key==='ArrowRight'){e.preventDefault();show(current+1);}});
        drawToggle();show(0);start();
      }
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();