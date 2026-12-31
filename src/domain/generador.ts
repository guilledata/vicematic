import { BIBLIOTECA } from '../data/misiones';
import type { AreaId, Mision, Perfil, Persona, PlantillaMision } from './types';

const aplica = (p: PlantillaMision, personas: Persona[]) => !p.persona || personas.includes(p.persona);

export const crearMision = (p: PlantillaMision, hoy: string, propia = false): Mision =>
  ({ ...p, activa: true, propia, creada: hoy });

/** Las relaciones que el usuario marcó suman su área, aunque no la eligiera como prioridad. */
function areasDe(perfil: Pick<Perfil, 'enfoque' | 'personas'>): AreaId[] {
  const extra: AreaId[] = [];
  if (perfil.personas.includes('pareja')) extra.push('pareja');
  if (perfil.personas.some(p => ['mama', 'papa', 'hermanos', 'hijos'].includes(p))) extra.push('familia');
  return [...new Set<AreaId>([...perfil.enfoque, ...extra, 'agua', 'higiene', 'espiritu'])];
}

/**
 * Arma el paquete inicial: reparte por áreas en rondas hasta llenar los minutos
 * diarios que la persona dijo tener, y suma algunas semanales.
 */
export function misionesIniciales(perfil: Pick<Perfil, 'enfoque' | 'personas' | 'minutos'>, hoy: string): Mision[] {
  const areas = areasDe(perfil);
  const topeDiarias = perfil.minutos <= 10 ? 4 : perfil.minutos <= 25 ? 6 : 8;
  const topeSemanales = perfil.minutos <= 10 ? 2 : perfil.minutos <= 25 ? 3 : 5;

  const tomar = (frecuencia: 'diaria' | 'semanal', tope: number, minutosMax: number) => {
    const lista: PlantillaMision[] = [];
    let minutos = 0;
    for (let ronda = 0; ronda < 3 && lista.length < tope; ronda++) {
      for (const area of areas) {
        if (lista.length >= tope) break;
        const p = BIBLIOTECA.filter(t =>
          t.area === area && t.frecuencia === frecuencia && aplica(t, perfil.personas) &&
          !lista.includes(t) && minutos + t.minutos <= minutosMax)[0];
        if (p) { lista.push(p); minutos += p.minutos; }
      }
    }
    return lista;
  };

  return [
    ...tomar('diaria', topeDiarias, perfil.minutos),
    ...tomar('semanal', topeSemanales, perfil.minutos * 7),
  ].map(p => crearMision(p, hoy));
}

/** Propone una misión que aún no tienes, dando prioridad a tus áreas más bajas.
 * `evitar` trae las ya vistas y las recién hechas; se ignora si no queda ninguna otra. */
export function sugerirMision(
  perfil: Perfil, actuales: Mision[], stats: Record<AreaId, number>, evitar: ReadonlySet<string> = new Set(), azar = Math.random,
): PlantillaMision | null {
  const activas = new Set(actuales.filter(m => m.activa).map(m => m.id));
  const todas = BIBLIOTECA.filter(t => !activas.has(t.id) && aplica(t, perfil.personas));
  const nuevas = todas.filter(t => !evitar.has(t.id));
  const libres = nuevas.length ? nuevas : todas;
  if (!libres.length) return null;
  const peso = (t: PlantillaMision) =>
    (110 - stats[t.area]) * (perfil.enfoque.includes(t.area) ? 2 : 1);
  const total = libres.reduce((s, t) => s + peso(t), 0);
  let r = azar() * total;
  for (const t of libres) { r -= peso(t); if (r <= 0) return t; }
  return libres[libres.length - 1];
}
