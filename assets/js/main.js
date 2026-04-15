(function(){
  'use strict';

  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.nav-list');
  if(toggle && navList){
    toggle.addEventListener('click',function(){
      toggle.classList.toggle('open');
      navList.classList.toggle('open');
    });
    navList.querySelectorAll('a').forEach(a=>{
      a.addEventListener('click',()=>{
        toggle.classList.remove('open');
        navList.classList.remove('open');
      });
    });
  }

  // Hero slider
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.slider-dots button');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  if(slides.length){
    let current = 0;
    let timer;
    const show = (i)=>{
      slides.forEach((s,k)=>s.classList.toggle('active',k===i));
      dots.forEach((d,k)=>d.classList.toggle('active',k===i));
      current = i;
    };
    const next = ()=>show((current+1)%slides.length);
    const prev = ()=>show((current-1+slides.length)%slides.length);
    const start = ()=>{timer=setInterval(next,6000);};
    const stop = ()=>clearInterval(timer);
    if(nextBtn) nextBtn.addEventListener('click',()=>{next();stop();start();});
    if(prevBtn) prevBtn.addEventListener('click',()=>{prev();stop();start();});
    dots.forEach((d,k)=>d.addEventListener('click',()=>{show(k);stop();start();}));
    start();
  }

  // Counter animation
  const counters = document.querySelectorAll('.counter-num');
  if(counters.length && 'IntersectionObserver' in window){
    const animate = (el)=>{
      const target = parseInt(el.dataset.target,10);
      const duration = 1800;
      const step = Math.max(1,Math.floor(target/(duration/16)));
      let val = 0;
      const tick = ()=>{
        val += step;
        if(val>=target){el.textContent=target.toLocaleString('tr-TR')+'+';return;}
        el.textContent = val.toLocaleString('tr-TR')+'+';
        requestAnimationFrame(tick);
      };
      tick();
    };
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          animate(e.target);
          io.unobserve(e.target);
        }
      });
    },{threshold:.4});
    counters.forEach(c=>io.observe(c));
  }

  // Contact form validation
  const form = document.querySelector('.contact-form form');
  if(form){
    const msg = form.querySelector('.form-msg');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const name = form.querySelector('[name=name]').value.trim();
      const email = form.querySelector('[name=email]').value.trim();
      const message = form.querySelector('[name=message]').value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      msg.className='form-msg';
      if(!name||!email||!message){
        msg.textContent = form.dataset.errEmpty || 'Lütfen tüm zorunlu alanları doldurun.';
        msg.classList.add('error');
        return;
      }
      if(!emailOk){
        msg.textContent = form.dataset.errEmail || 'Lütfen geçerli bir e-posta adresi girin.';
        msg.classList.add('error');
        return;
      }
      msg.textContent = form.dataset.ok || 'Mesajınız başarıyla alındı. En kısa sürede dönüş yapacağız.';
      msg.classList.add('success');
      form.reset();
      setTimeout(()=>{msg.className='form-msg';msg.textContent='';},6000);
    });
  }

  // Active nav highlighting based on current page
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-list a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href===path || (path==='' && href==='index.html')) a.classList.add('active');
  });
})();
