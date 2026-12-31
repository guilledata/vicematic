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

// Demostración del stat: misma cuenta que valorStat en src/domain/progreso.ts.
const VIDA_MEDIA = 10;
const XP = 20;
const TOTAL = 28;
const RUTINAS = {
  constante: i => [0, 2, 4].includes(i % 7),
  abandono: i => i < 10,
  nada: () => false,
};
let hechos = Array.from({ length: TOTAL }, (_, i) => RUTINAS.abandono(i));

function valorEn(dia) {
  let suma = 0;
  for (let i = 0; i <= dia; i++) if (hechos[i]) suma += (XP / 20) * 0.5 ** ((dia - i) / VIDA_MEDIA);
  return Math.round(10 + 90 * (1 - Math.exp(-suma / 6)));
}

const caja = document.querySelector('#dias');
const botones = hechos.map((_, i) => {
  const b = document.createElement('button');
  const hace = TOTAL - 1 - i;
  b.type = 'button';
  b.setAttribute('aria-label', hace === 0 ? 'Hoy' : hace === 1 ? 'Ayer' : `Hace ${hace} días`);
  b.addEventListener('click', () => { hechos[i] = !hechos[i]; pintar(); });
  caja.append(b);
  return b;
});

function pintar() {
  botones.forEach((b, i) => b.setAttribute('aria-pressed', hechos[i]));
  const valores = hechos.map((_, i) => valorEn(i));
  const x = i => ((i + 0.5) / TOTAL) * 560;
  const y = v => 206 - v * 1.96;
  const linea = valores.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  const guias = [50, 100].map(v => `<path d="M0 ${y(v)}H560" stroke="#3f3560" stroke-dasharray="3 6"/><text x="0" y="${y(v) + 16}" fill="#c9bcdd" font-size="14">${v}</text>`).join('');
  document.querySelector('#curva').innerHTML = `
    <defs><linearGradient id="relleno" x2="0" y2="1"><stop stop-color="#f0609f" stop-opacity=".5"/><stop offset="1" stop-color="#8a45c8" stop-opacity="0"/></linearGradient></defs>
    ${guias}
    <path d="${linea}L${x(TOTAL - 1)} 210L${x(0)} 210Z" fill="url(#relleno)"/>
    <path d="${linea}" fill="none" stroke="#ff7db4" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${x(TOTAL - 1)}" cy="${y(valores[TOTAL - 1])}" r="6" fill="#fff1e4"/>`;
  document.querySelector('#valor').textContent = valores[TOTAL - 1];
}

document.querySelectorAll('[data-rutina]').forEach(b => b.addEventListener('click', () => {
  hechos = hechos.map((_, i) => RUTINAS[b.dataset.rutina](i));
  pintar();
}));
pintar();
