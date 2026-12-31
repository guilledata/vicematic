import { BIBLIOTECA } from '../data/misiones';
import { claveSemana, sumarDias, anioDeMetas } from './fechas';
import { misionesIniciales, sugerirMision } from './generador';
import { mejorRacha, nivelDe, rachaDe, valorStat, xpParaNivel } from './progreso';
import type { Evento } from './types';

const ev = (dia: string, xp = 20): Evento => ({ id: dia, tipo: 'mision', ref: 'x', titulo: '', area: 'fuerza', xp, dia });

test('niveles: los bordes caen en el nivel correcto', () => {
  expect(nivelDe(0).nivel).toBe(1);
  expect(nivelDe(xpParaNivel(2) - 1).nivel).toBe(1);
  expect(nivelDe(xpParaNivel(2)).nivel).toBe(2);
  expect(nivelDe(xpParaNivel(7)).dentro).toBe(0);
});
test('stat: sube al entrenar, baja al dejarlo y no pasa de 100', () => {
  const hoy = '2027-01-31';
  expect(valorStat([], 'fuerza', hoy)).toBe(10);
  const mes = Array.from({ length: 30 }, (_, i) => ev(sumarDias(hoy, -i)));
  const activo = valorStat(mes, 'fuerza', hoy);
  expect(activo).toBeGreaterThan(80);
  expect(activo).toBeLessThanOrEqual(100);
  expect(valorStat(mes, 'fuerza', sumarDias(hoy, 20))).toBeLessThan(activo - 20);
  expect(valorStat(mes, 'agua', hoy)).toBe(10);
});
test('racha: cruza el fin de año y hoy vacío no la rompe', () => {
  const dias = { '2026-12-30': 1, '2026-12-31': 2, '2027-01-01': 1 };
  expect(rachaDe(dias, '2027-01-01')).toBe(3);
  expect(rachaDe(dias, '2027-01-02')).toBe(3);
  expect(rachaDe(dias, '2027-01-03')).toBe(0);
  expect(mejorRacha({ ...dias, '2027-01-05': 1 })).toBe(3);
});
test('la semana empieza en lunes', () => {
  expect(claveSemana('2027-01-03')).toBe('2026-12-28');
  expect(claveSemana('2027-01-04')).toBe('2027-01-04');
});
test('las metas de diciembre son del año que viene', () => {
  expect(anioDeMetas(new Date(2026, 11, 31))).toBe(2027);
  expect(anioDeMetas(new Date(2027, 0, 1))).toBe(2027);
});
test('paquete inicial: respeta el tiempo, no repite y no supone personas', () => {
  for (const minutos of [10, 25, 45]) {
    const ms = misionesIniciales({ enfoque: ['fuerza', 'dinero'], personas: [], minutos }, '2027-01-01');
    const diarias = ms.filter(m => m.frecuencia === 'diaria');
    expect(diarias.reduce((n, m) => n + m.minutos, 0)).toBeLessThanOrEqual(minutos);
    expect(diarias.length).toBeGreaterThanOrEqual(3);
    expect(new Set(ms.map(m => m.id)).size).toBe(ms.length);
    expect(ms.some(m => m.persona)).toBe(false);
  }
});
test('sugerencia: nunca repite una misión activa', () => {
  const perfil = { nombre: '', enfoque: [], personas: [], minutos: 25, granMeta: '', creado: '' };
  const ms = misionesIniciales(perfil, '2027-01-01');
  const stats = new Proxy({}, { get: () => 10 }) as never;
  for (let i = 0; i < 50; i++) expect(ms.map(m => m.id)).not.toContain(sugerirMision(perfil, ms, stats)!.id);
});
test('biblioteca: más de 300 misiones, sin ids ni títulos repetidos', () => {
  expect(BIBLIOTECA.length).toBeGreaterThan(300);
  expect(new Set(BIBLIOTECA.map(m => m.id)).size).toBe(BIBLIOTECA.length);
  expect(new Set(BIBLIOTECA.map(m => m.titulo.toLowerCase())).size).toBe(BIBLIOTECA.length);
});
test('sugerencia: recorre todas las posibles antes de repetir', () => {
  const perfil = { nombre: '', enfoque: [], personas: [], minutos: 25, granMeta: '', creado: '' };
  const stats = new Proxy({}, { get: () => 10 }) as never;
  const vistas = new Set<string>();
  const posibles = BIBLIOTECA.filter(m => !m.persona).length;
  for (let i = 0; i < posibles; i++) vistas.add(sugerirMision(perfil, [], stats, vistas)!.id);
  expect(vistas.size).toBe(posibles);
  expect(sugerirMision(perfil, [], stats, vistas)).not.toBeNull();
});
