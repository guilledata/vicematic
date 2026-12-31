// Dibuja el ícono y sus variantes con el símbolo VI+. Uso: node scripts/iconos.mjs
// Necesita Google Chrome y macOS (sips). Otra ruta de Chrome: CHROME=/ruta node scripts/iconos.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const marca = readFileSync('src/art/trazosMarca.ts', 'utf8');
const trazo = n => marca.match(new RegExp(`export const ${n} = '([^']+)'`))[1];
const SIMBOLO = `${trazo('VI')}${trazo('MAS')}`;
const CENTRO = [562, -327.5]; // centro real del trazo VI+ (970 x 655)

/** Símbolo VI+ con el ancho indicado, centrado en (x, y). */
const vi = (ancho, x = 512, y = 512) =>
  `<path transform="translate(${x} ${y}) scale(${ancho / 970}) translate(${-CENTRO[0]} ${-CENTRO[1]})" d="${SIMBOLO}" fill="#fff"/>`;
const brillo = (ancho, x, y) => `<g filter="url(#g2)" opacity=".55">${vi(ancho, x, y)}</g><g filter="url(#g1)" opacity=".8">${vi(ancho, x, y)}</g>${vi(ancho, x, y)}`;

/** Hoja de palma en silueta: nervio curvo de a → b (control c) con foliolos hacia un lado. */
function hoja(a, c, b, largo, lado = 1, n = 15) {
  const en = t => [0, 1].map(k => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * c[k] + t * t * b[k]);
  const tan = t => { const d = [0, 1].map(k => 2 * (1 - t) * (c[k] - a[k]) + 2 * t * (b[k] - c[k])); const m = Math.hypot(...d); return d.map(v => v / m); };
  const pt = (t, fuera, delante) => { const p = en(t), d = tan(t); return [p[0] - d[1] * fuera * lado + d[0] * delante, p[1] + d[0] * fuera * lado + d[1] * delante].map(v => v.toFixed(1)).join(' '); };
  const alto = t => largo * Math.sin(Math.PI * (0.16 + 0.835 * t)) ** 0.8;
  let d = `M${en(0).join(' ')}`;
  // Borde superior: curva lisa con unas pocas muescas finas
  for (let i = 1; i <= n; i++) { const t = i / n; d += `L${pt(t, -alto(t) * 0.1, 0)}` + (i % 5 === 2 ? `L${pt(t - 0.5 / n, alto(t) * 0.08, 0)}L${pt(t + 0.1 / n, -alto(t) * 0.07, 0)}` : ''); }
  d += `L${b.join(' ')}`;
  // Borde inferior: foliolos largos e irregulares
  for (let i = n; i >= 1; i--) {
    const t = (i - 0.5) / n, l = alto(t) * (0.84 + 0.16 * Math.sin(i * 2.4));
    d += `Q${pt(t, l * 0.55, l * 0.3)} ${pt(t, l, l * 0.42)}Q${pt(t - 0.3 / n, l * 0.6, l * 0.08)} ${pt(Math.max(0, t - 0.5 / n), l * 0.2, 0)}`;
  }
  return d + 'Z';
}
const defs = `<defs>
<linearGradient id="c" x1=".12" y1="0" x2=".72" y2="1"><stop offset="0" stop-color="#1B40CC"/><stop offset=".45" stop-color="#8B4FC4"/><stop offset=".82" stop-color="#F0609F"/><stop offset="1" stop-color="#F5418A"/></linearGradient>
<linearGradient id="p" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1024"><stop offset="0" stop-color="#2A1C96"/><stop offset=".5" stop-color="#5A2590"/><stop offset="1" stop-color="#C22C78"/></linearGradient>
<filter id="g1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12"/></filter>
<filter id="g2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="34"/></filter></defs>`;
const HOJAS = [
  hoja([1090, -30], [860, -70], [600, 90], 150, -1),
  hoja([1100, 60], [880, 110], [800, 480], 190, -1),
  hoja([-70, 720], [60, 540], [270, 600], 130, 1),
  hoja([-90, 900], [150, 640], [470, 770], 190, 1),
  hoja([-60, 1090], [200, 830], [540, 1040], 180, 1),
];
const fondo = `<rect width="1024" height="1024" fill="url(#c)"/><g fill="url(#p)" opacity=".85">${HOJAS.map(d => `<path d="${d}"/>`).join('')}</g>`;
const svg = c => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">${defs}${c}</svg>`;

const piezas = {
  'icono-vi-mas.png': [1024, fondo + brillo(660)],
  'android-fondo.png': [1024, fondo],
  'android-frente.png': [1024, brillo(500)], // dentro de la zona segura de Android
  'android-mono.png': [1024, vi(500)],
  'aviso.png': [96, vi(940)],
  'arranque.png': [512, `<clipPath id="r"><circle cx="512" cy="512" r="500"/></clipPath><g clip-path="url(#r)">${fondo}${brillo(600)}</g>`],
  'favicon.png': [64, fondo + vi(820)],
};
const opacas = ['icono-vi-mas.png', 'android-fondo.png', 'favicon.png'];
const tmp = mkdtempSync(join(tmpdir(), 'iconos-'));
try {
  for (const [f, [lado, c]] of Object.entries(piezas)) {
    const html = join(tmp, 'p.html'), png = join(tmp, f);
    writeFileSync(html, `<style>*{margin:0}html{overflow:hidden}svg{display:block;width:1024px;height:1024px}</style>${svg(c)}`);
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1024,1024',
      `--user-data-dir=${join(tmp, 'perfil')}`, `--default-background-color=${opacas.includes(f) ? 'FFFFFFFF' : '00000000'}`, `--screenshot=${png}`, `file://${html}`], { stdio: 'ignore', timeout: 60000 });
    execFileSync('sips', ['-z', String(lado), String(lado), png, '--out', join(process.env.SALIDA ?? 'assets', f)], { stdio: 'ignore' });
  }
} finally { rmSync(tmp, { recursive: true, force: true }); }
