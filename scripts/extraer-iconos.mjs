// Copia solo los íconos usados desde @mdi/js (el paquete completo pesa 3 MB). Uso: node scripts/extraer-iconos.mjs
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import * as mdi from '@mdi/js';
const usados = [...new Set(execSync("grep -rhoE '\\bmdi[A-Z][A-Za-z0-9]+' src --include=*.ts --include=*.tsx").toString().trim().split('\n'))].sort();
const faltan = usados.filter(n => !mdi[n]);
if (faltan.length) throw new Error(`No existen: ${faltan}`);
writeFileSync('src/art/iconos.ts', `// Generado por scripts/extraer-iconos.mjs. Material Design Icons, Apache 2.0.\n${usados.map(n => `export const ${n} = '${mdi[n]}';`).join('\n')}\n`);
console.log(usados.length, 'íconos');
