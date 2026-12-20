(function () {
  'use strict';

  /* -- Nav: fundo ao scroll + progresso + seccao ativa -------- */
  const nav      = document.getElementById('navbar');
  const progress = document.getElementById('progress');
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

    let current = '';
    sections.forEach(s => {
      if (y >= s.offsetTop - window.innerHeight * 0.35) current = s.id;
    });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* -- Menu mobile ------------------------------------------- */
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('mobileMenu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* -- Reveal ao scroll -------------------------------------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* Rede de seguranca: um salto instantaneo (scrollTo, tecla End,
     link de ancora sem scroll suave) pode nao gerar nenhum frame
     intermedio para o IntersectionObserver detetar. O listener de
     scroll acima ja corre com rAF a cada evento de scroll — aqui
     aproveitamos esse mesmo ritmo para confirmar por geometria. */
  function revealByGeometry() {
    const vh = window.innerHeight;
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < vh - 40 && r.bottom > 0) {
        el.classList.add('visible');
        io.unobserve(el);
      }
    });
  }
  window.addEventListener('scroll', () => requestAnimationFrame(revealByGeometry), { passive: true });
  window.addEventListener('load', revealByGeometry);
})();
