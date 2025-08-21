// Shared helpers
document.addEventListener('DOMContentLoaded', () => {
  // Fade-in on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.style.opacity = 1;
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    })
  }, {threshold:.1});
  document.querySelectorAll('[data-reveal]').forEach(el=>{
    el.style.opacity = 0;
    el.style.transform = 'translateY(12px)';
    el.style.transition = 'opacity .7s ease, transform .7s ease';
    io.observe(el);
  });

  // Gallery filter (only on gallery page)
  const gallery = document.querySelector('#gallery');
  const filterBtns = document.querySelectorAll('[data-filter]');
  if(gallery && filterBtns.length){
    filterBtns.forEach(btn=>btn.addEventListener('click', ()=>{
      filterBtns.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      gallery.querySelectorAll('.tile').forEach(tile=>{
        const cats = (tile.dataset.cat || '').split(' ');
        tile.style.display = (f === 'all' || cats.includes(f)) ? 'block' : 'none';
      });
    }));
  }

  // Lightbox (only on gallery page)
  const lb = document.getElementById('lightbox');
  if(lb && gallery){
    const lbImg = document.getElementById('lightboxImg');
    const closer = document.getElementById('closeLightbox');
    gallery.addEventListener('click', e=>{
      const fig = e.target.closest('.tile');
      if(!fig) return;
      const img = fig.querySelector('img');
      lbImg.src = img.src;
      lb.classList.add('open');
    });
    closer.addEventListener('click', ()=> lb.classList.remove('open'));
    lb.addEventListener('click', e=>{ if(e.target === lb) lb.classList.remove('open') });
  }
});
