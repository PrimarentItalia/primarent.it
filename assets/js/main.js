// Menu mobile: un solo gestore delegato, uguale su tutte le pagine.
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

    if(toggle && nav){
      e.preventDefault();
      const open=!nav.classList.contains('open');
      nav.classList.toggle('open',open);
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?'Chiudi menu':'Apri menu');
      return;
    }

    if(!nav || !nav.classList.contains('open'))return;
    if(nav.contains(target)){
      if(target.closest('a'))closeMenu();
      return;
    }
    closeMenu();
  });

  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  window.addEventListener('pageshow',closeMenu);
})();
(function(){const key='primarent-cookie-consent';if(document.querySelector('.cookie-banner')||localStorage.getItem(key))return;const b=document.createElement('aside');b.className='cookie-banner';b.setAttribute('aria-label','Preferenze cookie');b.innerHTML='<p><strong>La tua privacy conta.</strong> Questo sito utilizza cookie tecnici necessari. Eventuali cookie non essenziali saranno attivati solo dopo il consenso. <a href="cookie-policy.html"><u>Cookie Policy</u></a> · <a href="https://www.primarent.it/privacy-policy"><u>Privacy</u></a></p><div class="cookie-actions"><button class="accept" data-choice="all">Accetta</button><button data-choice="necessary">Solo necessari</button></div>';document.body.appendChild(b);b.querySelectorAll('button').forEach(x=>x.addEventListener('click',()=>{localStorage.setItem(key,x.dataset.choice);b.remove()}));})();
/* Four-step lead quiz and shared mobile CTA */
(function(){
 document.querySelectorAll('[data-lead-quiz]').forEach(form=>{
  if(form.dataset.quizBound==='true')return;form.dataset.quizBound='true';
  const steps=[...form.querySelectorAll('[data-quiz-step]')],card=form.closest('.quote-card'),progress=card?.querySelector('[data-quiz-progress]'),counter=card?.querySelector('[data-quiz-counter]');let current=0;
  const val=n=>String(new FormData(form).get(n)||'').trim();
  const summary=()=>{const values={cliente:val('cliente'),budget:val('budget'),km:val('km'),auto:val('auto'),modello:val('modello')||'Non indicato',nome:val('nome'),telefono:val('telefono')};Object.entries(values).forEach(([k,v])=>{const el=form.querySelector('[data-quiz-summary="'+k+'"]');if(el)el.textContent=v||'—';});};
  const show=n=>{current=Math.max(0,Math.min(steps.length-1,n));steps.forEach((s,i)=>s.hidden=i!==current);if(progress)progress.style.width=((current+1)/steps.length*100)+'%';if(counter)counter.textContent='Step '+(current+1)+' di '+steps.length;if(current===steps.length-1)summary();};
  const valid=()=>{for(const el of steps[current].querySelectorAll('[required]'))if(!el.checkValidity()){el.reportValidity();return false;}return true;};
  form.addEventListener('click',e=>{const t=e.target;if(!(t instanceof Element))return;if(t.closest('[data-quiz-next]')){if(valid())show(current+1);}else if(t.closest('[data-quiz-back]'))show(current-1);});
  form.addEventListener('input',()=>{if(current===steps.length-1)summary();});
  form.addEventListener('change',()=>{if(current===steps.length-1)summary();});
  form.addEventListener('submit',e=>{
   e.preventDefault();
   for(let i=0;i<steps.length-1;i++){const bad=[...steps[i].querySelectorAll('[required]')].find(el=>!el.checkValidity());if(bad){show(i);bad.reportValidity();return;}}
   const d=new FormData(form),car=[d.get('auto'),d.get('modello')].filter(Boolean).join(' · ');
   const msg=['Nuova richiesta preventivo Primarent','Tipologia: '+(d.get('cliente')||''),'Budget mensile: '+(d.get('budget')||''),'Chilometri annui: '+(d.get('km')||''),'Auto desiderata: '+(car||'Da definire'),'Nome: '+(d.get('nome')||''),'Telefono: '+(d.get('telefono')||''),'Richiesta dal sito Primarent.it'].join('\n');
   window.open('https://wa.me/393472486486?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
  });
  show(0);
 });
})();
(function(){
 if(!document.body||document.querySelector('.mobile-sticky-cta'))return;
 const a=document.createElement('a');a.className='mobile-sticky-cta';a.href=document.getElementById('quiz-preventivo')?'#quiz-preventivo':'calcolatore.html#quiz-preventivo';a.setAttribute('aria-label','Inizia il preventivo gratuito');a.append('Preventivo gratuito');
 const s=document.createElement('span');s.setAttribute('aria-hidden','true');s.textContent='↗';a.appendChild(s);document.body.appendChild(a);
})();

/* Selettore IVA globale: privato mostra il lordo, Partita IVA il netto. */
(function(){
 const navLinks=document.querySelector('.nav-links');
 const nav=navLinks?.closest('.nav');
 if(!nav||nav.querySelector('.vat-switch'))return;
 const control=document.createElement('div');
 control.className='vat-switch';
 control.setAttribute('role','group');
 control.setAttribute('aria-label','Visualizzazione dei canoni');
 control.innerHTML='<button type="button" data-vat-mode="private" aria-pressed="false"><strong>Privato</strong><small>IVA inclusa</small></button><button type="button" data-vat-mode="business" aria-pressed="false"><strong>Partita IVA</strong><small>IVA esclusa</small></button>';
 const menuToggle=nav.querySelector('.menu-toggle');
 if(menuToggle)menuToggle.insertAdjacentElement('afterend',control);else nav.insertBefore(control,navLinks);
 const money=n=>Number(n).toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
 const update=mode=>{
  const selected=mode==='business'?'business':'private';
  try{localStorage.setItem('primarent-vat-mode',selected)}catch(e){}
  control.querySelectorAll('[data-vat-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.vatMode===selected)));
  document.querySelectorAll('[data-vat-net]').forEach(el=>{
   const net=Number(el.dataset.vatNet);if(!Number.isFinite(net))return;
   const value=el.querySelector('[data-vat-value]');
   if(value)value.textContent=money(selected==='private'?net*1.22:net);
   const label=el.querySelector('[data-vat-label]');
   if(label)label.textContent=selected==='private'?'IVA inclusa':'IVA esclusa';
  });
  document.querySelectorAll('[data-vat-whatsapp]').forEach(a=>{
   const net=Number(a.dataset.vatNet);if(!Number.isFinite(net))return;
   const amount=selected==='private'?net*1.22:net;
   const parts=[a.dataset.vatCar||'Auto',money(amount)+'/mese',a.dataset.vatDuration||'60 mesi',a.dataset.vatKm||'10.000 km/anno',a.dataset.vatAdvance||'Anticipo zero',selected==='private'?'IVA inclusa':'IVA esclusa'];
   const msg='Salve, vorrei informazioni sull’offerta: '+parts.join(' - ');
   a.href='https://wa.me/393472486486?text='+encodeURIComponent(msg);
  });
  window.dispatchEvent(new CustomEvent('primarent:vat-change',{detail:{mode:selected}}));
 };
 control.addEventListener('click',e=>{
  const button=e.target.closest('[data-vat-mode]');
  if(button)update(button.dataset.vatMode);
 });
 let initial='private';
 try{initial=localStorage.getItem('primarent-vat-mode')==='business'?'business':'private'}catch(e){}
 update(initial);
})();
