import { BIBLIOTECA } from '../data/misiones';
import type { Evento, Mision } from './types';

/** Minutos aproximados de lo que no es una misión. */
const FIJOS: Partial<Record<Evento['tipo'], number>> = { paso: 30, diario: 10, reto: 5, actividad: 5 };

/** Tiempo estimado que la persona le dedicó a su vida real desde `desde`, según lo que completó. */
export function minutosVividos(eventos: Evento[], misiones: Mision[], desde: string): number {
  const duracion = new Map([...BIBLIOTECA, ...misiones].map(m => [m.id, m.minutos]));
  return eventos.filter(e => e.dia >= desde)
    .reduce((n, e) => n + (e.tipo === 'mision' ? duracion.get(e.ref) ?? 5 : FIJOS[e.tipo] ?? 0), 0);
}
export const horas = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);
