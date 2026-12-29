// Menu mobile: apertura/chiusura sincronizzata, senza perdere il pulsante hamburger.
(function(){
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav-links');
  if(!toggle||!nav||toggle.dataset.menuInitialized==='true')return;
  toggle.dataset.menuInitialized='true';
  const isMobile=()=>window.matchMedia('(max-width: 700px)').matches;
  const closeMenu=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');};
  const openMenu=()=>{nav.classList.add('open');toggle.setAttribute('aria-expanded','true');};
  toggle.addEventListener('click',e=>{e.stopPropagation();nav.classList.contains('open')?closeMenu():openMenu();});
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('click',e=>{if(isMobile()&&nav.classList.contains('open')&&!nav.contains(e.target)&&!toggle.contains(e.target))closeMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  window.addEventListener('resize',()=>{if(!isMobile())closeMenu();});
})();
(function(){const key='primarent-cookie-consent';if(document.querySelector('.cookie-banner')||localStorage.getItem(key))return;const b=document.createElement('aside');b.className='cookie-banner';b.setAttribute('aria-label','Preferenze cookie');b.innerHTML='<p><strong>La tua privacy conta.</strong> Questo sito utilizza cookie tecnici necessari. Eventuali cookie non essenziali saranno attivati solo dopo il consenso. <a href="cookie-policy.html"><u>Cookie Policy</u></a> · <a href="https://www.primarent.it/privacy-policy"><u>Privacy</u></a></p><div class="cookie-actions"><button class="accept" data-choice="all">Accetta</button><button data-choice="necessary">Solo necessari</button></div>';document.body.appendChild(b);b.querySelectorAll('button').forEach(x=>x.addEventListener('click',()=>{localStorage.setItem(key,x.dataset.choice);b.remove()}));})();