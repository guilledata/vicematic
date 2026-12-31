import { usarApp } from '../store/usarApp';
import { usarDiario } from '../store/usarDiario';
import { claveDia } from './fechas';
import { crearRespaldo, leerRespaldo, type DatosRespaldo } from './respaldo';

jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));

const s = () => usarApp.getState();
const copia = () => crearRespaldo(s() as DatosRespaldo, usarDiario.getState().entradas, claveDia());
beforeEach(() => {
  s().borrarTodo();
  s().empezar({ nombre: 'Prueba', enfoque: ['agua'], personas: ['pareja'], minutos: 25, granMeta: '' }, null);
});

test('guardar, borrar todo y recuperar deja el avance igual', () => {
  for (let i = 0; i < 8; i++) s().avanzar('a1');
  usarDiario.getState().guardar({ id: 'e', dia: claveDia(), hora: '9:00', animo: 'bien', titulo: 'T', texto: 'X' });
  const antes = copia();
  s().borrarTodo();
  expect(s().perfil).toBeNull();
  s().restaurar(leerRespaldo(antes)!);
  expect(copia()).toBe(antes);
  expect(s().eventos).toHaveLength(1);
  expect(usarDiario.getState().entradas).toHaveLength(1);
});
test('un archivo ajeno se rechaza', () => {
  for (const x of ['', 'hola', 'null', '[]', '{}', '{"app":"otra","version":1,"datos":{}}', '{"app":"vicematic","version":1,"datos":{}}']) expect(leerRespaldo(x)).toBeNull();
});
test('lo dañado se descarta y lo demás se conserva', () => {
  const r = JSON.parse(copia());
  const n = r.datos.misiones.length;
  r.datos.misiones.push({ id: 'z', titulo: 'Z', area: 'volar' }, null, 7);
  r.datos.eventos = 'no'; r.entradas = [{ id: 1 }];
  const leido = leerRespaldo(JSON.stringify(r))!;
  expect(leido.datos.misiones).toHaveLength(n);
  expect(leido.datos.eventos).toEqual([]);
  expect(leido.entradas).toEqual([]);
});
