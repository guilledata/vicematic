import { diasEntre, claveSemana, sumarDias } from './fechas';
import type { AreaId, Evento, Frecuencia, Mision } from './types';

/** XP acumulada necesaria para llegar al nivel n (nivel 1 = 0). Cada nivel pide 60 más. */
export const xpParaNivel = (n: number) => 60 * ((n - 1) * n) / 2 + 60 * (n - 1);

export function nivelDe(xp: number) {
  let nivel = 1;
  while (xpParaNivel(nivel + 1) <= xp) nivel++;
  const base = xpParaNivel(nivel);
  const siguiente = xpParaNivel(nivel + 1);
  return { nivel, dentro: xp - base, falta: siguiente - xp, tramo: siguiente - base };
}

const RANGOS: [number, string][] = [
  [40, 'Leyenda de la costa'], [28, 'Dueño de tu historia'], [18, 'Figura del puerto'],
  [10, 'Cara conocida'], [5, 'Gente del barrio'], [1, 'Recién llegado'],
];
export const rangoDe = (nivel: number) => RANGOS.find(([n]) => nivel >= n)![1];

const VIDA_MEDIA = 10; // días en que un esfuerzo pierde la mitad de su peso
/** Stat de 0 a 100: sube con cada misión y baja sola si dejas el área, como en un juego. */
export function valorStat(eventos: Evento[], area: AreaId, hoy: string): number {
  let suma = 0;
  for (const e of eventos) {
    if (e.area !== area) continue;
    const edad = diasEntre(e.dia, hoy);
    if (edad < 0) continue;
    suma += (e.xp / 20) * Math.pow(0.5, edad / VIDA_MEDIA);
  }
  return Math.round(10 + 90 * (1 - Math.exp(-suma / 6)));
}

/** Días seguidos con al menos un avance. Hoy vacío no rompe la racha hasta mañana. */
export function rachaDe(dias: Record<string, number>, hoy: string): number {
  let cursor = dias[hoy] ? hoy : sumarDias(hoy, -1);
  let n = 0;
  while (dias[cursor]) { n++; cursor = sumarDias(cursor, -1); }
  return n;
}

export function mejorRacha(dias: Record<string, number>): number {
  let mejor = 0; let actual = 0; let previo = '';
  for (const d of Object.keys(dias).filter(k => dias[k] > 0).sort()) {
    actual = previo && sumarDias(previo, 1) === d ? actual + 1 : 1;
    mejor = Math.max(mejor, actual);
    previo = d;
  }
  return mejor;
}

/** Clave bajo la que se cuenta el avance de una misión en su periodo actual. */
export function clavePeriodo(f: Frecuencia, hoy: string): string {
  return f === 'diaria' ? hoy : f === 'semanal' ? claveSemana(hoy) : 'unica';
}

export type Avances = Record<string, Record<string, number>>;

export const avanceDe = (m: Mision, avances: Avances, hoy: string) =>
  avances[m.id]?.[clavePeriodo(m.frecuencia, hoy)] ?? 0;

export const estaHecha = (m: Mision, avances: Avances, hoy: string) =>
  avanceDe(m, avances, hoy) >= m.meta;
