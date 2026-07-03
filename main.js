// header blur on scroll
const header = document.getElementById('siteHeader');
if(header){
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 30));
}

// marquee logo chips
const logos = ["Merry Berry","MuscleTech","BigBasz","Building Doctor","E-Sandhai","KPN Fresh","Tamilpreneur","Tositos","VB World","Zam Zam","myHarvest Farms","Rate4Gold"];
const track = document.getElementById('marqueeTrack');
if(track){
  const build = () => logos.map(l => `<div class="logo-chip">${l}</div>`).join('');
  track.innerHTML = build() + build();
}

// scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, {threshold:.15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// stepper / flow connecting lines
const lineIo = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, {threshold:.4});
document.querySelectorAll('.stepper-line, .flow-line').forEach(el => lineIo.observe(el));

// count-up stats
const counters = document.querySelectorAll('[data-count]');
const countIo = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){
      const el = e.target;
      const raw = el.getAttribute('data-count');
      const num = parseInt(raw.replace(/\D/g,''),10);
      const suffix = raw.replace(/[0-9]/g,'');
      if(!isNaN(num)){
        let cur = 0;
        const step = Math.max(1, Math.ceil(num/40));
        const tick = () => {
          cur += step;
          if(cur >= num){ el.textContent = num + suffix; }
          else { el.textContent = cur + suffix; requestAnimationFrame(tick); }
        };
        tick();
      }
      countIo.unobserve(el);
    }
  });
}, {threshold:.5});
counters.forEach(el => countIo.observe(el));

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if(!wasOpen) item.classList.add('open');
  });
});

// testimonial slider (simple auto-rotate)
const slider = document.getElementById('testiSlider');
if(slider){
  const cards = slider.children;
  let idx = 0;
  if(cards.length > 1){
    setInterval(() => {
      cards[idx].style.display = 'none';
      idx = (idx + 1) % cards.length;
      cards[idx].style.display = '';
    }, 6000);
  }
}
