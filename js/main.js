(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Barra de progresso + navbar */
  const bar = document.querySelector('.scroll-progress');
  const nav = document.querySelector('.custom-navbar');
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    bar.style.transform = `scaleX(${p})`;
    nav.classList.toggle('scrolled', h.scrollTop > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Revelar elementos ao rolar */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  /* Link ativo no menu */
  const links = [...document.querySelectorAll('.nav-link[href^="#"]')];
  const sections = links.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  /* Fecha o menu mobile ao clicar */
  const collapseEl = document.getElementById('navbarNav');
  links.forEach((l) => l.addEventListener('click', () => {
    if (collapseEl.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
  }));

  /* Linhas das timelines desenhadas conforme a rolagem */
  const timelines = [...document.querySelectorAll('.timeline-wrapper')];
  const drawLines = () => {
    timelines.forEach((t) => {
      const r = t.getBoundingClientRect();
      const p = (window.innerHeight * 0.75 - r.top) / r.height;
      t.style.setProperty('--line', Math.min(Math.max(p, 0), 1));
    });
  };
  if (reduce) timelines.forEach((t) => t.style.setProperty('--line', 1));
  else { window.addEventListener('scroll', drawLines, { passive: true }); drawLines(); }

  /* Texto rotativo (efeito de digitação) */
  const rot = document.getElementById('rotator');
  const words = ['sites web', 'apps mobile', 'automações', 'SEO técnico', 'sistemas fullstack'];
  if (rot && !reduce) {
    let w = 0, c = 0, del = false;
    const tick = () => {
      const word = words[w];
      rot.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && c === 0) { del = false; w = (w + 1) % words.length; return setTimeout(tick, 300); }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 40 : 85);
    };
    tick();
  }

  if (!fine || reduce) return;

  /* Brilho do hero segue o cursor */
  const hero = document.querySelector('.hero');
  const glow = document.querySelector('.hero-glow');
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    glow.style.setProperty('--gx', `${e.clientX - r.left}px`);
    glow.style.setProperty('--gy', `${e.clientY - r.top}px`);
  });

  /* Spotlight nos cards */
  document.querySelectorAll('.spotlight').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  /* Tilt 3D */
  document.querySelectorAll('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* Botões magnéticos */
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.28;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
})();
