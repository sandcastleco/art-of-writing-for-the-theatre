(function(){
  // Click-to-play videos: nothing downloads until a visitor presses play.
  document.querySelectorAll('.video').forEach(function(btn){
    btn.addEventListener('click',function(){
      var v=document.createElement('video');
      v.src=btn.dataset.src; v.controls=true; v.autoplay=true; v.playsInline=true;
      var img=btn.querySelector('img'); if(img) v.poster=img.currentSrc||img.src;
      var wrap=document.createElement('div'); wrap.className='video'; wrap.appendChild(v);
      btn.replaceWith(wrap);
      document.querySelectorAll('video').forEach(function(o){ if(o!==v) o.pause(); });
      v.play().catch(function(){});
    });
  });
  // Mobile menu
  var t=document.querySelector('.nav-toggle'), n=document.getElementById('nav');
  if(t&&n){
    t.addEventListener('click',function(){ var o=n.classList.toggle('is-open'); t.setAttribute('aria-expanded',o); });
    n.addEventListener('click',function(e){ if(e.target.tagName==='A'){ n.classList.remove('is-open'); t.setAttribute('aria-expanded','false'); } });
  }
  // Header shadow + back-to-top
  var h=document.querySelector('.site-header'), top=document.querySelector('.to-top');
  function onScroll(){ var y=window.scrollY; h.classList.toggle('is-scrolled',y>10); top.classList.toggle('is-visible',y>900); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  // Reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){e.classList.add('is-in')}); return; }
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } }); },{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){ io.observe(e); });
})();
