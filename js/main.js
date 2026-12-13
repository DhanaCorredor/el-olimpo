(() => {
  const WA = '584127209355';

  // Menú móvil
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('nav');
  const closeNav = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menú'); };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });
  document.addEventListener('click', e => { if (nav.classList.contains('open') && !e.target.closest('.header')) closeNav(); });

  // Logo del header solo tras salir del hero
  const hdr = document.querySelector('.header');
  const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.55);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Animaciones: pasos y tarjetas aparecen escalonados
  document.querySelectorAll('.steps li').forEach(li => li.classList.add('reveal'));
  document.querySelectorAll('.steps, .cards').forEach(g =>
    [...g.children].forEach((el, i) => el.style.setProperty('--d', (i * 0.14) + 's')));

  // Reveal al hacer scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: .12 });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  // Botones "Pedir" -> preseleccionan presentación
  const form = document.getElementById('form-pedido');
  const sel = form.elements.presentacion;
  document.querySelectorAll('[data-pedir]').forEach(b => b.addEventListener('click', () => {
    sel.value = b.dataset.pedir;
    form.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => form.elements.cantidad.focus({ preventScroll: true }), 600);
  }));

  // Formulario -> WhatsApp
  const err = document.getElementById('form-err');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = form.elements;
    const qty = parseInt(f.cantidad.value, 10);
    const bad = [];
    if (!f.presentacion.value) bad.push(f.presentacion);
    if (!(qty >= 1 && qty <= 99)) bad.push(f.cantidad);
    if (!f.nombre.value.trim()) bad.push(f.nombre);
    if (!f.zona.value.trim()) bad.push(f.zona);
    [f.presentacion, f.cantidad, f.nombre, f.zona].forEach(el => el.removeAttribute('aria-invalid'));
    if (bad.length) {
      bad.forEach(el => el.setAttribute('aria-invalid', 'true'));
      err.textContent = 'Revisa los campos marcados: presentación, cantidad (1 a 99), nombre y zona son obligatorios.';
      err.hidden = false;
      bad[0].focus();
      return;
    }
    err.hidden = true;
    const lines = [
      'Hola, quiero hacer un pedido de El Olimpo:',
      `• Presentación: Edición ${f.presentacion.value}`,
      `• Cantidad: ${qty} ${qty === 1 ? 'botella' : 'botellas'}`,
      `• Nombre: ${f.nombre.value.trim()}`,
      `• Zona de entrega: ${f.zona.value.trim()}`,
      `• Entrega: ${f.entrega.value}`
    ];
    const nota = f.nota.value.trim();
    if (nota) lines.push(`• Nota: ${nota}`);
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });

  // Carrusel de la galería
  const track = document.querySelector('.gallery');
  const prev = document.querySelector('.carousel__btn--prev');
  const next = document.querySelector('.carousel__btn--next');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const updateArrows = () => {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  const go = dir => track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  updateArrows();

  // Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('img');
  document.querySelectorAll('.gallery button').forEach(b => b.addEventListener('click', () => {
    const img = b.querySelector('img');
    lbImg.src = img.src; lbImg.alt = img.alt;
    lb.showModal();
  }));
  lb.addEventListener('click', () => lb.close());
})();
