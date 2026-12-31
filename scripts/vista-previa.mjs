// Convierte `expo export` en una carpeta con rutas relativas que se puede abrir desde cualquier dirección.
// Uso: node scripts/vista-previa.mjs <carpeta-export> <carpeta-salida>
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
const [, , de, a] = process.argv;
rmSync(a, { recursive: true, force: true }); mkdirSync(join(a, 'archivos'), { recursive: true });
const js = join(de, '_expo/static/js/web');
const html = readFileSync(join(de, 'index.html'), 'utf8');
const principal = html.match(/index-[0-9a-f]+\.js/)[0];
let codigo = readFileSync(join(js, principal), 'utf8');
const usados = [];
for (const f of readdirSync(join(de, 'assets'), { recursive: true })) {
  if (!/(\.(ttf|mp3)|assets\/arte\/[^/]+\.(jpg|png|webp))$/.test(f)) continue;
  const nombre = basename(f).replace(/\.[0-9a-f]{32}(?=\.)/, '');
  const ruta = `/assets/${f}`;
  if (!codigo.includes(ruta)) throw new Error(`No aparece en el código: ${ruta}`);
  codigo = codigo.replaceAll(ruta, `archivos/${nombre}`);
  cpSync(join(de, 'assets', f), join(a, 'archivos', nombre)); usados.push(nombre);
}
writeFileSync(join(a, 'app.js'), codigo);
cpSync('public/marco.css', join(a, 'marco.css'));
const meta = '<meta name="description" content="Vista navegable de VIcematic, una app móvil de metas y hábitos con estética de atardecer costero. Se contestan cinco preguntas y se obtienen misiones diarias, stats, metas, diario, logros y ejercicios de respiración. Hábitos gamificados, habit tracker.">';
writeFileSync(join(a, 'index.html'), readFileSync('public/index.html', 'utf8')
  .replace('</title>', `</title>\n${meta}`).replace('/marco.css', 'marco.css')
  .replace('</body>', '<script src="app.js" defer></script>\n</body>'));
console.log(usados.join(', '));
