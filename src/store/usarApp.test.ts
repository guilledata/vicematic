import { usarApp, xpTotal } from './usarApp';
import { claveDia, sumarDias } from '../domain/fechas';

jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));

const s = () => usarApp.getState();
beforeEach(() => {
  s().borrarTodo();
  s().empezar({ nombre: 'Prueba', enfoque: ['agua'], personas: [], minutos: 25, granMeta: '' }, null);
});

test('misión con contador: solo da XP al llegar a la meta y se puede deshacer', () => {
  const m = s().misiones.find(x => x.id === 'a1')!;
  for (let i = 0; i < m.meta - 1; i++) s().avanzar('a1');
  expect(xpTotal(s())).toBe(0);
  s().avanzar('a1');
  expect(xpTotal(s())).toBe(m.xp);
  expect(s().celebracion?.logros).toContain('l1');
  s().avanzar('a1');
  expect(xpTotal(s())).toBe(m.xp);
  s().retroceder('a1');
  expect(xpTotal(s())).toBe(0);
  expect(s().dias[claveDia()]).toBe(0);
});
test('meta: pasos, cierre y deshacer', () => {
  s().guardarMeta({ id: 'g', titulo: 'G', porque: '', area: 'mente', limite: '2027-12-31', creada: claveDia(), cumplida: null, pasos: [{ id: 'p1', titulo: 'a', hecho: false }, { id: 'p2', titulo: 'b', hecho: false }] });
  s().marcarPaso('g', 'p1');
  expect(xpTotal(s())).toBe(50);
  s().marcarPaso('g', 'p2');
  expect(xpTotal(s())).toBe(250);
  expect(s().metas[0].cumplida).toBe(claveDia());
  s().marcarPaso('g', 'p2');
  expect(xpTotal(s())).toBe(50);
  expect(s().metas[0].cumplida).toBeNull();
});
test('compactar conserva la XP total', () => {
  const dia = sumarDias(claveDia(), -200);
  usarApp.setState({ eventos: [{ id: 'v', tipo: 'mision', ref: 'x', titulo: '', area: 'agua', xp: 30, dia }] });
  s().compactar();
  expect(s().eventos).toHaveLength(0);
  expect(xpTotal(s())).toBe(30);
  expect(s().archivo.misiones).toBe(1);
});
