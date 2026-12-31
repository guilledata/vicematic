// Carrusel en círculo: la del centro va completa y las demás se achican y se difuminan hacia los lados.
{
  const caja = document.querySelector('.capturas');
  const pista = caja.querySelector('.pista');
  const fichas = [...pista.children];
  const leyenda = caja.querySelector('.leyenda');
  const N = fichas.length;
  const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lugar = 2, meta = 2, cuadro = 0, dicho = 2;

  const vuelta = d => ((((d + N / 2) % N) + N) % N) - N / 2;

  function colocar() {
    const w = fichas[0].offsetWidth;
    fichas.forEach((f, i) => {
      const d = vuelta(i - lugar), a = Math.abs(d), s = Math.sign(d);
      const escala = 1 - Math.min(a, 1) * 0.16 - Math.max(0, a - 1) * 0.17;
      const x = s * (Math.min(a, 1) * 0.98 + Math.max(0, a - 1) * 0.78) * w;
      f.style.transform = `translateX(${x}px) scale(${escala})`;
      f.style.opacity = a <= 1 ? 1 - a * 0.22 : Math.max(0, 0.78 - (a - 1) * 0.5 - Math.max(0, a - 2) * 0.6);
      f.style.filter = a > 1.02 ? `blur(${((a - 1) * 4).toFixed(1)}px)` : '';
      f.style.zIndex = 10 - Math.round(a * 2);
    });
    const c = ((Math.round(meta) % N) + N) % N;
    fichas.forEach((f, i) => f.setAttribute('aria-hidden', i !== c));
    if (c !== dicho) {
      dicho = c;
      const [t, p] = leyenda.children;
      t.textContent = fichas[c].dataset.titulo; p.textContent = fichas[c].dataset.texto;
    }
  }

  function andar() {
    const falta = meta - lugar;
    lugar = suave && Math.abs(falta) > 0.002 ? lugar + falta * 0.14 : meta;
    colocar();
    cuadro = lugar === meta ? 0 : requestAnimationFrame(andar);
  }
  const ir = n => { meta = n; if (!cuadro) cuadro = requestAnimationFrame(andar); };

  caja.querySelectorAll('[data-mover]').forEach(b => b.addEventListener('click', () => ir(Math.round(meta) + Number(b.dataset.mover))));
  pista.addEventListener('keydown', e => {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (n) { e.preventDefault(); ir(Math.round(meta) + n); }
  });

  // Se arrastra con el dedo o el ratón. En vertical, la página sigue su scroll normal.
  let toma = null;
  pista.addEventListener('pointerdown', e => { if (e.button === 0) toma = { x: e.clientX, desde: meta, id: e.pointerId, t: e.timeStamp, movio: false }; });
  pista.addEventListener('pointermove', e => {
    if (!toma || e.pointerId !== toma.id) return;
    const dx = e.clientX - toma.x;
    if (!toma.movio && Math.abs(dx) > 6) { toma.movio = true; pista.setPointerCapture(toma.id); }
    if (toma.movio) ir(toma.desde - dx / (fichas[0].offsetWidth * 0.98));
  });
  const soltar = e => {
    if (!toma || e.pointerId !== toma.id) return;
    const { movio, desde, x, t } = toma; toma = null;
    if (!movio) {
      if (e.type === 'pointerup') {
        const f = document.elementsFromPoint(e.clientX, e.clientY).map(n => fichas.indexOf(n.closest('figure'))).find(i => i >= 0);
        if (f >= 0) ir(Math.round(meta) + Math.round(vuelta(f - Math.round(meta))));
      }
      return;
    }
    const dx = e.clientX - x, rapido = Math.abs(dx) / Math.max(1, e.timeStamp - t) > 0.4;
    ir(rapido && Math.round(meta) === desde ? desde - Math.sign(dx) : Math.round(meta));
  };
  pista.addEventListener('pointerup', soltar);
  pista.addEventListener('pointercancel', soltar);
  addEventListener('resize', colocar);
  colocar();
}
