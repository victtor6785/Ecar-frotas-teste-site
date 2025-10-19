(function(){
  const wrap = document.querySelector('#carousel .carousel-wrap');
  if(wrap){
    const track = wrap.querySelector('.carousel-track');
    const slides = Array.from(wrap.querySelectorAll('.slide'));
    const prev = wrap.querySelector('.navbtn.prev');
    const next = wrap.querySelector('.navbtn.next');
    let index = 0;
    function update(){ track.style.transform = 'translateX(' + (-index * wrap.clientWidth) + 'px)'; }
    function go(d){ index = (index + d + slides.length) % slides.length; update(); }
    prev.addEventListener('click', ()=>go(-1));
    next.addEventListener('click', ()=>go(1));
    window.addEventListener('resize', update);
    update();
  }
  document.querySelectorAll('[data-simular]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const model = btn.getAttribute('data-model');
      const url = 'https://wa.me/5511942105704?text=' + encodeURIComponent('Olá! Vim pelo site ECAR FROTAS e quero simular o modelo: ' + model);
      window.open(url, '_blank');
    });
  });
})();