// Escenas ligadas al scroll. Cada una recibe su avance de 0 a 1 en --p; el CSS decide qué se mueve.
if (document.documentElement.classList.contains('animado')) {
  const escenas = [...document.querySelectorAll('.mosaico, .paseo, .vineta, .tarjeta, .hecha')].map(e => ({
    e, visto: false,
    // Las que tienen una parte fija avanzan desde que se asoman hasta que se sueltan; las demás, mientras cruzan la pantalla.
    fija: e.matches('.mosaico, .paseo'),
  }));
  let pendiente = false;
  const medir = () => {
    pendiente = false;
    const alto = innerHeight;
    // Primero se lee todo y luego se escribe, para no recalcular la página en cada escena.
    const avances = escenas.map(({ e, visto, fija }) => {
      if (!visto) return null;
      const r = e.getBoundingClientRect();
      return fija ? (alto - r.top) / r.height : (alto - r.top) / (alto + r.height);
    });
    escenas.forEach(({ e }, i) => { if (avances[i] !== null) e.style.setProperty('--p', Math.min(1, Math.max(0, avances[i])).toFixed(4)); });
  };
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(medir); } };
  const vista = new IntersectionObserver(l => {
    l.forEach(x => {
      escenas.find(s => s.e === x.target).visto = x.isIntersecting;
      x.target.classList.toggle('visto', x.isIntersecting);
    });
    pedir();
  }, { rootMargin: '10% 0px' });
  escenas.forEach(s => vista.observe(s.e));
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);

  // Las viñetas y tarjetas se abren al llegar.
  const abre = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('abierta'); abre.unobserve(x.target); } }), { threshold: 0.2 });
  document.querySelectorAll('.ruta li, .tarjeta').forEach(e => abre.observe(e));
}

// Trozos detrás del texto del stat: cada uno se cierra, cambia de imagen y se vuelve a abrir.
{
  const caja = document.querySelector('.trozos');
  const trozos = [...caja.children];
  const IMAGENES = ['atardecer', 'auto', 'noche', 'mujer', 'amanecer', 'hombre', 'calma'];
  let turno = 0, reloj = 0, cargadas = false;
  const poner = (t, n) => { t.style.backgroundImage = `url(arte/${IMAGENES[n % IMAGENES.length]}.webp)`; };
  const cambiar = () => {
    const t = trozos[turno % trozos.length], n = trozos.length + turno++;
    t.classList.add('cerrado');
    setTimeout(() => { poner(t, n); t.classList.remove('cerrado'); }, 750);
  };
  new IntersectionObserver(([x]) => {
    clearInterval(reloj);
    if (!x.isIntersecting) return;
    if (!cargadas) { cargadas = true; trozos.forEach(poner); requestAnimationFrame(() => caja.classList.add('abierta')); }
    if (document.documentElement.classList.contains('animado')) reloj = setInterval(cambiar, 2200);
  }).observe(caja);
}
