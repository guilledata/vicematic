import type { Actividad, AreaId, Frecuencia, Persona, PlantillaMision } from '../domain/types';
import { EXTRA } from './misionesExtra';

type Extra = { meta?: number; unidad?: string; actividad?: Actividad; persona?: Persona };
const m = (
  id: string, titulo: string, area: AreaId, frecuencia: Frecuencia, minutos: number, xp: number, x: Extra = {},
): PlantillaMision => ({ id, titulo, area, frecuencia, minutos, xp, meta: 1, ...x });

const D = 'diaria'; const S = 'semanal';

const BASE: PlantillaMision[] = [
  m('f1', 'Haz una serie de ejercicio', 'fuerza', D, 5, 15, { actividad: 'serie' }),
  m('f2', 'Camina 20 minutos', 'fuerza', D, 20, 20),
  m('f3', 'Entrena fuerza', 'fuerza', S, 45, 40, { meta: 3, unidad: 'sesiones' }),
  m('f4', 'Estírate al despertar', 'fuerza', D, 5, 10),
  m('f5', 'Sube por las escaleras', 'fuerza', D, 2, 10),
  m('f6', 'Sal a correr, nadar o andar en bici', 'fuerza', S, 40, 35, { meta: 2, unidad: 'salidas' }),
  m('c1', 'Come una fruta', 'comida', D, 3, 10),
  m('c2', 'Agrega verduras a dos comidas', 'comida', D, 5, 15, { meta: 2, unidad: 'comidas' }),
  m('c3', 'Desayuna sin celular', 'comida', D, 10, 15),
  m('c4', 'Cocina en casa', 'comida', S, 40, 30, { meta: 3, unidad: 'veces' }),
  m('c5', 'Prueba una receta nueva', 'comida', S, 45, 30),
  m('c6', 'Come despacio, sin pantalla', 'comida', D, 10, 10),
  m('a1', 'Bebe agua durante el día', 'agua', D, 2, 20, { meta: 6, unidad: 'vasos' }),
  m('a2', 'Toma un vaso de agua al despertar', 'agua', D, 1, 10),
  m('a3', 'Cambia un refresco por agua', 'agua', D, 1, 15),
  m('a4', 'Sal con tu botella llena', 'agua', D, 1, 10),
  m('d1', 'Acuéstate a la misma hora', 'descanso', D, 2, 20),
  m('d2', 'Deja el celular 30 minutos antes de dormir', 'descanso', D, 2, 20),
  m('d3', 'Toma una pausa de 10 minutos', 'descanso', D, 10, 10),
  m('d4', 'Ventila y ordena tu cuarto', 'descanso', S, 20, 25),
  m('d5', 'Duerme lo que tu cuerpo pide', 'descanso', S, 5, 30, { meta: 5, unidad: 'noches' }),
  m('h1', 'Lávate las manos 20 segundos', 'higiene', D, 2, 15, { meta: 3, unidad: 'lavados', actividad: 'manos' }),
  m('h2', 'Cepíllate los dientes', 'higiene', D, 6, 15, { meta: 3, unidad: 'veces' }),
  m('h3', 'Usa hilo dental', 'higiene', D, 3, 10),
  m('h4', 'Báñate y arréglate', 'higiene', D, 15, 10),
  m('h5', 'Tiende tu cama', 'higiene', D, 3, 10),
  m('h6', 'Cambia tus sábanas y toallas', 'higiene', S, 15, 25),
  m('h7', 'Ponte protector solar', 'higiene', D, 1, 10),
  m('p1', 'Mándale un mensaje bonito a tu pareja', 'pareja', D, 2, 10, { persona: 'pareja' }),
  m('p2', 'Pregúntale cómo estuvo su día y escucha', 'pareja', D, 10, 20, { persona: 'pareja' }),
  m('p3', 'Planea una cita', 'pareja', S, 60, 40, { persona: 'pareja' }),
  m('p4', 'Cocinen algo juntos', 'pareja', S, 45, 35, { persona: 'pareja' }),
  m('p5', 'Sorprende a tu pareja con un detalle', 'pareja', S, 15, 30, { persona: 'pareja' }),
  m('p6', 'Haz algo que te guste, a solas', 'pareja', S, 30, 25),
  m('fa1', 'Llama a tu mamá', 'familia', S, 10, 25, { meta: 2, unidad: 'llamadas', persona: 'mama' }),
  m('fa2', 'Llama a tu papá', 'familia', S, 10, 25, { meta: 2, unidad: 'llamadas', persona: 'papa' }),
  m('fa3', 'Ayuda en casa sin que te lo pidan', 'familia', D, 10, 15),
  m('fa4', 'Come con tu familia sin pantallas', 'familia', S, 45, 30),
  m('fa5', 'Juega con tus hijos sin distracciones', 'familia', D, 20, 20, { persona: 'hijos' }),
  m('fa6', 'Escríbele a tu hermano o hermana', 'familia', S, 5, 20, { persona: 'hermanos' }),
  m('fa7', 'Saca a pasear a tu mascota', 'familia', D, 20, 15, { persona: 'mascota' }),
  m('fa8', 'Dale las gracias a alguien de tu casa', 'familia', D, 1, 10),
  m('am1', 'Escríbele a un amigo que no ves hace tiempo', 'amistad', S, 5, 20, { persona: 'amigos' }),
  m('am2', 'Organiza un plan con amigos', 'amistad', S, 30, 35, { persona: 'amigos' }),
  m('am3', 'Haz un cumplido sincero', 'amistad', D, 1, 10),
  m('am4', 'Conoce a alguien nuevo', 'amistad', S, 15, 30),
  m('me1', 'Lee 10 páginas', 'mente', D, 15, 20),
  m('me2', 'Escribe en tu diario', 'mente', D, 5, 15, { actividad: 'diario' }),
  m('me3', 'Aprende algo nuevo por 15 minutos', 'mente', D, 15, 20),
  m('me4', 'Pasa una hora sin redes', 'mente', D, 2, 20),
  m('me5', 'Escucha un disco completo', 'mente', S, 45, 20),
  m('e1', 'Respira o medita', 'espiritu', D, 3, 15, { actividad: 'respirar' }),
  m('e2', 'Anota tres cosas que agradeces', 'espiritu', D, 3, 15),
  m('e3', 'Mira el atardecer', 'espiritu', S, 15, 25),
  m('e4', 'Dedica un rato a tu fe o a tu silencio', 'espiritu', S, 20, 30),
  m('e5', 'Ayuda a alguien sin contarlo', 'espiritu', S, 15, 35),
  m('di1', 'Anota lo que gastaste hoy', 'dinero', D, 3, 15),
  m('di2', 'Aparta algo para tu ahorro', 'dinero', S, 5, 35),
  m('di3', 'Pasa un día sin compras por impulso', 'dinero', D, 1, 15),
  m('di4', 'Revisa tus suscripciones', 'dinero', 'unica', 20, 40),
  m('t1', 'Elige tu tarea más importante del día', 'trabajo', D, 3, 10),
  m('t2', 'Trabaja o estudia 25 minutos sin interrupciones', 'trabajo', D, 25, 20),
  m('t3', 'Deja tu espacio de trabajo en orden', 'trabajo', S, 15, 20),
  m('t4', 'Avanza en tu proyecto personal', 'trabajo', S, 60, 40, { meta: 2, unidad: 'bloques' }),
];

const NUEVAS = (Object.keys(EXTRA) as AreaId[]).flatMap(area =>
  EXTRA[area].map(([titulo, frecuencia, minutos, xp, x], i) => m(`x-${area}-${i + 1}`, titulo, area, frecuencia, minutos, xp, x)));

/** Las de base van primero: con ellas se arma el paquete inicial. */
export const BIBLIOTECA: PlantillaMision[] = [...BASE, ...NUEVAS];
