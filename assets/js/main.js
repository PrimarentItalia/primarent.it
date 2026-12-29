// Menu mobile: un solo gestore delegato per apertura, chiusura e click esterno.
(function(){
  if(document.documentElement.dataset.primarentMenuBound==='true')return;
  document.documentElement.dataset.primarentMenuBound='true';

  const getNav=()=>document.querySelector('.nav-links');
  const getToggle=()=>document.querySelector('.menu-toggle');
  const closeMenu=()=>{
    const nav=getNav(),toggle=getToggle();
    nav?.classList.remove('open');
    toggle?.setAttribute('aria-expanded','false');
    toggle?.setAttribute('aria-label','Apri menu');
  };

  document.addEventListener('click',e=>{
    const target=e.target && e.target.nodeType===1 ? e.target : e.target?.parentElement;
    if(!target)return;
    const nav=getNav();
    const toggle=target.closest('.menu-toggle');

    // Il click sull'hamburger viene gestito qui e non può essere interpretato
    // anche come click esterno nello stesso evento.
    if(toggle && nav){
      e.preventDefault();
      const open=!nav.classList.contains('open');
      nav.classList.toggle('open',open);
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?'Chiudi menu':'Apri menu');
      return;
    }

    if(!nav || !nav.classList.contains('open'))return;

    // Selezione di una voce: chiude il pannello prima della navigazione.
    if(nav.contains(target)){
      if(target.closest('a'))closeMenu();
      return;
    }

    // Tap/click al di fuori del pannello: chiude solo il pannello.
    closeMenu();
  });

  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  window.addEventListener('pageshow',closeMenu);
})();
(function(){const key='primarent-cookie-consent';if(document.querySelector('.cookie-banner')||localStorage.getItem(key))return;const b=document.createElement('aside');b.className='cookie-banner';b.setAttribute('aria-label','Preferenze cookie');b.innerHTML='<p><strong>La tua privacy conta.</strong> Questo sito utilizza cookie tecnici necessari. Eventuali cookie non essenziali saranno attivati solo dopo il consenso. <a href="cookie-policy.html"><u>Cookie Policy</u></a> · <a href="https://www.primarent.it/privacy-policy"><u>Privacy</u></a></p><div class="cookie-actions"><button class="accept" data-choice="all">Accetta</button><button data-choice="necessary">Solo necessari</button></div>';document.body.appendChild(b);b.querySelectorAll('button').forEach(x=>x.addEventListener('click',()=>{localStorage.setItem(key,x.dataset.choice);b.remove()}));})();