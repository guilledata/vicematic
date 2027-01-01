// Arma el sitio completo en `sitio/`: la página del proyecto, la app web en /app y la política en /privacidad.
// Uso: npm run sitio
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const salida = 'sitio';
const app = join(salida, 'app');
const tmp = mkdtempSync(join(tmpdir(), 'vicematic-'));
rmSync(salida, { recursive: true, force: true });
mkdirSync(salida, { recursive: true });

// La versión que se ve en Ajustes: los dos primeros números salen de app.json y el último es el número de cambio en git, que sube solo.
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();
function calcularVersion() {
  if (git('rev-parse', '--is-shallow-repository') === 'true') throw new Error('Falta la historia de git para calcular la versión (fetch-depth: 0)');
  const [mayor, menor] = JSON.parse(readFileSync('app.json', 'utf8')).expo.version.split('.');
  return `${mayor}.${menor}.${git('rev-list', '--count', 'HEAD')}`;
}
const version = process.env.EXPO_PUBLIC_VERSION || calcularVersion();

execFileSync('npx', ['expo', 'export', '--platform', 'web', '--clear', '--output-dir', tmp],
  { stdio: 'inherit', env: { ...process.env, EXPO_PUBLIC_VERSION: version } });
execFileSync('node', ['scripts/vista-previa.mjs', tmp, app], { stdio: 'inherit' });
rmSync(tmp, { recursive: true, force: true });

cpSync('web/pagina', salida, { recursive: true });
cpSync('web/privacidad', join(salida, 'privacidad'), { recursive: true });
cpSync('web/app', app, { recursive: true });

// La página del proyecto usa las mismas letras que la app.
mkdirSync(join(salida, 'letras'), { recursive: true });
for (const [f, a] of [
  ['sofia-sans/400Regular/SofiaSans_400Regular.ttf', 'cuerpo.ttf'],
  ['sofia-sans/800ExtraBold/SofiaSans_800ExtraBold.ttf', 'fuerte.ttf'],
  ['sofia-sans-extra-condensed/900Black_Italic/SofiaSansExtraCondensed_900Black_Italic.ttf', 'titular.ttf'],
]) cpSync(join('node_modules/@expo-google-fonts', f), join(salida, 'letras', a));

// Cada archivo lleva su huella en la dirección: si cambia, el navegador baja el nuevo y no el que tenía guardado.
const conHuella = (texto, base = salida) => texto.replace(/(["(\s,])((?:arte|img|letras)\/[\w-]+\.\w+|[\w-]+\.(?:css|js))(?=[")\s])/g, (todo, antes, ruta) => {
  try { return `${antes}${ruta}?v=${createHash('sha256').update(readFileSync(join(base, ruta))).digest('hex').slice(0, 8)}`; } catch { return todo; }
});
for (const f of ['estilo.css', 'escenas.css', 'index.html']) writeFileSync(join(salida, f), conHuella(readFileSync(join(salida, f), 'utf8')));

const cabeza = `<meta name="description" content="Tu vida es el mundo abierto. Metas y hábitos con misiones, stats y logros.">
<meta name="theme-color" content="#07080F">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="iconos/192.png">
<link rel="apple-touch-icon" href="iconos/180.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<link rel="stylesheet" href="arranque.css">
<meta name="apple-mobile-web-app-title" content="VIcematic">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<script src="registro.js" defer></script>`;
const html = readFileSync(join(app, 'index.html'), 'utf8')
  .replace(/<meta name="description"[^>]*>/, cabeza)
  .replace('initial-scale=1"', 'initial-scale=1, viewport-fit=cover"');
if (!html.includes('manifest.webmanifest') || !html.includes('viewport-fit')) throw new Error('No se pudo completar index.html');
writeFileSync(join(app, 'index.html'), html);

const archivos = readdirSync(app, { recursive: true, withFileTypes: true }).filter(f => f.isFile())
  .map(f => join(f.parentPath, f.name).slice(app.length + 1)).filter(f => f !== 'sw.js').sort();
const huella = createHash('sha256');
for (const f of archivos) huella.update(f).update(readFileSync(join(app, f)));
const sw = readFileSync('web/app/sw.js', 'utf8');
writeFileSync(join(app, 'sw.js'), sw.replace('__VERSION__', huella.digest('hex').slice(0, 12))
  .replace('__ARCHIVOS__', JSON.stringify(['./', ...archivos.filter(f => f !== 'index.html')])));
writeFileSync(join(salida, '.nojekyll'), '');
console.log(`Listo: versión ${version} en ${salida}/ (${archivos.length} archivos en la app)`);
