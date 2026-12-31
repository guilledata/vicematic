import { TOTAL_PREGUNTAS } from '../data/conversacion';
import { guion, sacar } from './platica';

test('el desahogo no repite preguntas hasta agotar la lista y luego usa la más antigua', () => {
  expect(TOTAL_PREGUNTAS).toBeGreaterThan(150);
  const lista = guion('abajo', 'familia')[1];
  let vistas: string[] = [];
  for (let i = 0; i < lista.length; i++) { const p = sacar(lista, vistas); expect(vistas).not.toContain(p); vistas = [...vistas, p]; }
  expect(sacar(lista, vistas)).toBe(vistas[0]);
  expect(guion('medio', null)).toHaveLength(4);
  expect(guion('medio', 'dinero')).toHaveLength(5);
});
