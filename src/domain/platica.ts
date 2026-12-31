import { PREGUNTAS, PREGUNTAS_TEMA, type Tema, type Tono } from '../data/conversacion';

/**
 * Saca una pregunta al azar de la lista. Prefiere las que no han salido; si ya salieron
 * todas, usa las que salieron hace más tiempo (`vistas` va de la más antigua a la más reciente).
 */
export function sacar(lista: string[], vistas: string[], azar = Math.random): string {
  const nuevas = lista.filter(p => !vistas.includes(p));
  if (nuevas.length) return nuevas[Math.floor(azar() * nuevas.length)];
  return [...lista].sort((a, b) => vistas.lastIndexOf(a) - vistas.lastIndexOf(b))[0];
}

/** Listas de donde sale cada pregunta de la plática, en orden. */
export function guion(tono: Tono, tema: Tema | null): string[][] {
  const p = PREGUNTAS[tono];
  return [p.abrir, tema ? PREGUNTAS_TEMA[tema] : p.entender, ...(tema ? [p.entender] : []), p.mirar, p.cerrar];
}
