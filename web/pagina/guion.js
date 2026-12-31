const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

// La app solo se carga donde se ve el teléfono.
const marco = document.querySelector('.telefono iframe');
const ancho = matchMedia('(min-width: 1000px)');
const cargar = () => { if (ancho.matches && !marco.src) marco.src = marco.dataset.src; };
cargar();
ancho.addEventListener('change', cargar);

// Parallax de la portada.
if (!quieto) {
  const costa = document.querySelector('.paisaje img');
  let pendiente = false;
  addEventListener('scroll', () => {
    if (pendiente || scrollY > innerHeight * 1.2) return;
    pendiente = true;
    requestAnimationFrame(() => {
      costa.style.transform = `translateY(${scrollY * 0.3}px)`;
      pendiente = false;
    });
  }, { passive: true });
}
