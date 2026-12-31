import { RETOS } from '../data/juego';
import { BIBLIOTECA } from '../data/misiones';
import type { Evento } from './types';
import { horas, minutosVividos } from './vivido';

const ev = (tipo: Evento['tipo'], ref: string, dia: string): Evento => ({ id: ref + dia, tipo, ref, dia, titulo: '', area: 'mente', xp: 10 });
test('el tiempo de vida real suma solo lo de la semana', () => {
  const m = BIBLIOTECA[0];
  expect(minutosVividos([ev('mision', m.id, '2027-01-05'), ev('reto', 'r1', '2027-01-05'), ev('mision', m.id, '2026-12-20')], [], '2027-01-04')).toBe(m.minutos + 5);
  expect([horas(0), horas(60), horas(95)]).toEqual(['0 min', '1 h', '1 h 35 min']);
  expect(new Set(RETOS.map(r => r.id)).size).toBe(RETOS.length);
});
