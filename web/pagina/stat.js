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

// La gráfica se dibuja una vez. Después, cada cambio lleva los puntos de donde están a su nuevo lugar.
const svg = document.querySelector('#curva');
const x = i => ((i + 0.5) / TOTAL) * 560;
const y = v => 206 - v * 1.96;
svg.innerHTML = `
  <defs><linearGradient id="relleno" x2="0" y2="1"><stop stop-color="#f0609f" stop-opacity=".5"/><stop offset="1" stop-color="#8a45c8" stop-opacity="0"/></linearGradient></defs>
  ${[50, 100].map(v => `<path d="M0 ${y(v)}H560" stroke="#3f3560" stroke-dasharray="3 6"/><text x="0" y="${y(v) + 16}" fill="#c9bcdd" font-size="14">${v}</text>`).join('')}
  <path class="area" fill="url(#relleno)"/>
  <path class="linea" fill="none" stroke="#ff7db4" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="${x(TOTAL - 1)}" r="6" fill="#fff1e4"/>`;
const [area, linea, punto] = ['.area', '.linea', 'circle'].map(q => svg.querySelector(q));
const numero = document.querySelector('#valor');
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
const DURACION = 700;
let vistos = Array(TOTAL).fill(10);
let cuadro = 0;

function dibujar(valores) {
  const d = valores.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(2)}`).join('');
  linea.setAttribute('d', d);
  area.setAttribute('d', `${d}L${x(TOTAL - 1)} 210L${x(0)} 210Z`);
  punto.setAttribute('cy', y(valores[TOTAL - 1]));
  numero.textContent = Math.round(valores[TOTAL - 1]);
}

function pintar() {
  botones.forEach((b, i) => b.setAttribute('aria-pressed', hechos[i]));
  const desde = vistos;
  const hasta = hechos.map((_, i) => valorEn(i));
  cancelAnimationFrame(cuadro);
  if (sinMovimiento.matches) { vistos = hasta; return dibujar(vistos); }
  let inicio;
  const paso = t => {
    inicio ??= t;
    const p = Math.min(1, (t - inicio) / DURACION);
    const e = 1 - (1 - p) ** 4;
    vistos = desde.map((v, i) => v + (hasta[i] - v) * e);
    dibujar(vistos);
    if (p < 1) cuadro = requestAnimationFrame(paso);
  };
  cuadro = requestAnimationFrame(paso);
}

document.querySelectorAll('[data-rutina]').forEach(b => b.addEventListener('click', () => {
  hechos = hechos.map((_, i) => RUTINAS[b.dataset.rutina](i));
  pintar();
}));
dibujar(vistos);
// La primera curva se levanta cuando la sección aparece.
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); pintar(); } }, { threshold: 0.35 }).observe(svg);
botones.forEach((b, i) => b.setAttribute('aria-pressed', hechos[i]));
