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

<<<<<<< HEAD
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
=======

  /* -- Tema claro / escuro ----------------------------------- */
  (function initTheme() {
    const btn   = document.getElementById('themeToggle');
    const meta  = document.getElementById('themeColorMeta');
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    if (!btn) return;

    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    if (saved !== 'dark' && saved !== 'light') saved = null;

    function current() {
      return document.documentElement.getAttribute('data-theme')
          || (media.matches ? 'dark' : 'light');
    }

    function paint(theme) {
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
      btn.title = theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro';
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#0c0d10' : '#ffffff');
    }

    function apply(theme, persist) {
      document.documentElement.setAttribute('data-theme', theme);
      if (persist) { try { localStorage.setItem('theme', theme); } catch (e) {} }
      paint(theme);
    }

    paint(current());

    btn.addEventListener('click', () => {
      saved = current() === "dark" ? "light" : "dark";
      apply(saved, true);
    });

    // Sem escolha guardada, acompanha o sistema.
    const onSystemChange = () => { if (!saved) paint(media.matches ? 'dark' : 'light'); };
    if (media.addEventListener) media.addEventListener('change', onSystemChange);
    else if (media.addListener) media.addListener(onSystemChange);
  })();

  /* -- Formulario -------------------------------------------- */
  const form  = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  form.addEventListener('submit', e => {
    e.preventDefault();
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
    form.reset();
  });
>>>>>>> d46f270c8c5fd76571495c4135cc75c844a14f08
})();
