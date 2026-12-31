import { mesCalendario, nombreMes, sumarMeses } from './fechas';

const dias = (mes: string) => mesCalendario(mes).flat().filter(Boolean);

test('cada mes tiene sus días, también en año bisiesto', () => {
  expect(dias('2027-02')).toHaveLength(28);
  expect(dias('2028-02')).toHaveLength(29);
  expect(dias('2027-04')).toHaveLength(30);
  expect(dias('2026-12')).toHaveLength(31);
});

test('la semana empieza en lunes', () => {
  // El 1 de enero de 2027 es viernes y el 1 de febrero es lunes.
  expect(mesCalendario('2027-01')[0]).toEqual([null, null, null, null, '2027-01-01', '2027-01-02', '2027-01-03']);
  expect(mesCalendario('2027-02')[0][0]).toBe('2027-02-01');
});

test('los meses cruzan de año', () => {
  expect(sumarMeses('2026-12', 1)).toBe('2027-01');
  expect(sumarMeses('2027-01', -1)).toBe('2026-12');
  expect(nombreMes('2027-01')).toBe('Enero de 2027');
});
