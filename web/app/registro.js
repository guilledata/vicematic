// Registra el modo sin conexión y pone la versión nueva en cuanto llega, sin interrumpir lo que se esté haciendo.
if ('serviceWorker' in navigator) {
  const habiaVersion = !!navigator.serviceWorker.controller;
  let usada = false;
  let tocada = false;
  let pendiente = false;

  const enPestanas = () => [...document.querySelectorAll('[role="tab"]')].some(t => {
    const r = t.getBoundingClientRect();
    return r.width > 0 && t.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
  });
  const escribiendo = () => [...document.querySelectorAll('input, textarea')].some(c => c.value);
  const actualizar = () => {
    if (pendiente && !tocada && (!usada || (enPestanas() && !escribiendo()))) { pendiente = false; location.reload(); }
  };

  for (const tipo of ['pointerdown', 'keydown']) addEventListener(tipo, () => { usada = tocada = true; }, { capture: true, passive: true });
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (habiaVersion) { pendiente = true; actualizar(); } });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    tocada = false;
    actualizar();
    navigator.serviceWorker.getRegistration().then(r => r?.update()).catch(() => {});
  });
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// Safari mide mal el alto de una app agregada a inicio: se usa el de la pantalla completa.
if (navigator.standalone) {
  const medir = () => {
    const parada = matchMedia('(orientation: portrait)').matches && innerWidth === screen.width;
    document.documentElement.style.setProperty('--alto', parada ? `${screen.height}px` : '100lvh');
  };
  document.documentElement.classList.add('instalada');
  medir();
  addEventListener('resize', medir);
}
