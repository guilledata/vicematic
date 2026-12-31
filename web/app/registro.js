if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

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
