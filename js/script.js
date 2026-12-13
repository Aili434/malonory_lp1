(() => {
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  const setMenu = (open) => {
    menuBtn.classList.toggle('open', open);
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Fade-in on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.fade').forEach((el) => io.observe(el));

  // Modal
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalCap = document.getElementById('modalCap');
  let lastFocus = null;
  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  document.querySelectorAll('[data-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lastFocus = btn;
      modalImg.src = btn.dataset.modal;
      modalImg.alt = btn.dataset.title;
      modalCap.textContent = btn.dataset.title;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      document.getElementById('modalClose').focus();
    });
  });
  modal.addEventListener('click', (e) => { if (e.target === modal || e.target.id === 'modalClose') closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  // CTA after 7 seconds
  const cta = document.getElementById('cta');
  setTimeout(() => cta.classList.add('show'), 5000);
  document.getElementById('ctaClose').addEventListener('click', () => cta.classList.remove('show'));
  cta.querySelector('.cta-link').addEventListener('click', () => cta.classList.remove('show'));
})();
