import {
  mdiFlag, mdiFire, mdiWater, mdiHeart, mdiPhone, mdiDumbbell, mdiMeditation, mdiBookOpenPageVariant,
  mdiHandWash, mdiStar, mdiTrophy, mdiCrown, mdiWeatherSunset, mdiSleep, mdiFoodApple, mdiCash,
  mdiBullseyeArrow, mdiPalmTree, mdiGamepadVariant, mdiWeatherNight, mdiAccountGroup, mdiBriefcase,
  mdiCheckAll, mdiChartDonut, mdiTimerOutline, mdiForum,
} from '../art/iconos';
import type { AreaId, Entrada, Evento, Meta } from '../domain/types';

export interface Contexto {
  eventos: Evento[]; dias: Record<string, number>; metas: Meta[]; entradas: Entrada[];
  nivel: number; mejorRacha: number; stats: Record<AreaId, number>; archivadas: number;
  partidas: number; hora: number;
}
export type Rareza = 'bronce' | 'plata' | 'oro';
export interface Logro {
  id: string; titulo: string; texto: string; icono: string; rareza: Rareza; secreto?: boolean;
  avance: (c: Contexto) => [number, number];
}

const misiones = (c: Contexto) => c.archivadas + c.eventos.filter(e => e.tipo === 'mision').length;
const deArea = (c: Contexto, a: AreaId) => c.eventos.filter(e => e.area === a).length;
const deRef = (c: Contexto, ...r: string[]) => c.eventos.filter(e => r.includes(e.ref)).length;
const maxStat = (c: Contexto) => Math.max(...Object.values(c.stats));

export const LOGROS: Logro[] = [
  { id: 'l1', titulo: 'Arranca la historia', texto: 'Completa tu primera misión', icono: mdiFlag, rareza: 'bronce', avance: c => [misiones(c), 1] },
  { id: 'l2', titulo: 'Agarrando ritmo', texto: 'Completa 25 misiones', icono: mdiCheckAll, rareza: 'bronce', avance: c => [misiones(c), 25] },
  { id: 'l3', titulo: 'Imparable', texto: 'Completa 100 misiones', icono: mdiStar, rareza: 'plata', avance: c => [misiones(c), 100] },
  { id: 'l4', titulo: 'Mil y contando', texto: 'Completa 1000 misiones', icono: mdiCrown, rareza: 'oro', avance: c => [misiones(c), 1000] },
  { id: 'l5', titulo: 'Tres al hilo', texto: 'Mantén una racha de 3 días', icono: mdiFire, rareza: 'bronce', avance: c => [c.mejorRacha, 3] },
  { id: 'l6', titulo: 'Semana completa', texto: 'Mantén una racha de 7 días', icono: mdiFire, rareza: 'plata', avance: c => [c.mejorRacha, 7] },
  { id: 'l7', titulo: 'Mes de película', texto: 'Mantén una racha de 30 días', icono: mdiFire, rareza: 'oro', avance: c => [c.mejorRacha, 30] },
  { id: 'l8', titulo: 'Bien hidratado', texto: 'Cumple tu meta de agua 7 veces', icono: mdiWater, rareza: 'bronce', avance: c => [deRef(c, 'a1'), 7] },
  { id: 'l9', titulo: 'Manos limpias', texto: 'Cumple 10 veces tus lavados de manos', icono: mdiHandWash, rareza: 'bronce', avance: c => [deRef(c, 'h1'), 10] },
  { id: 'l10', titulo: 'Hierro', texto: 'Completa 20 misiones de fuerza', icono: mdiDumbbell, rareza: 'plata', avance: c => [deArea(c, 'fuerza'), 20] },
  { id: 'l11', titulo: 'Buen sazón', texto: 'Completa 15 misiones de comida', icono: mdiFoodApple, rareza: 'bronce', avance: c => [deArea(c, 'comida'), 15] },
  { id: 'l12', titulo: 'A dormir temprano', texto: 'Completa 15 misiones de descanso', icono: mdiSleep, rareza: 'bronce', avance: c => [deArea(c, 'descanso'), 15] },
  { id: 'l13', titulo: 'Detallista', texto: 'Completa 15 misiones de pareja', icono: mdiHeart, rareza: 'plata', avance: c => [deArea(c, 'pareja'), 15] },
  { id: 'l14', titulo: 'Siempre contesta', texto: 'Llama 5 veces a tu mamá o a tu papá', icono: mdiPhone, rareza: 'plata', avance: c => [deRef(c, 'fa1', 'fa2'), 5] },
  { id: 'l15', titulo: 'La banda', texto: 'Completa 10 misiones de amistad', icono: mdiAccountGroup, rareza: 'bronce', avance: c => [deArea(c, 'amistad'), 10] },
  { id: 'l16', titulo: 'Marea en calma', texto: 'Completa 10 sesiones de respiración', icono: mdiMeditation, rareza: 'plata', avance: c => [deRef(c, 'e1', 'respirar'), 10] },
  { id: 'l17', titulo: 'Cuentas claras', texto: 'Completa 15 misiones de dinero', icono: mdiCash, rareza: 'bronce', avance: c => [deArea(c, 'dinero'), 15] },
  { id: 'l18', titulo: 'Manos a la obra', texto: 'Completa 20 misiones de trabajo', icono: mdiBriefcase, rareza: 'bronce', avance: c => [deArea(c, 'trabajo'), 20] },
  { id: 'l19', titulo: 'Primera página', texto: 'Escribe tu primera entrada en el diario', icono: mdiBookOpenPageVariant, rareza: 'bronce', avance: c => [c.entradas.length, 1] },
  { id: 'l20', titulo: 'Memorias', texto: 'Escribe 30 entradas', icono: mdiForum, rareza: 'oro', avance: c => [c.entradas.length, 30] },
  { id: 'l21', titulo: 'Con plan', texto: 'Crea tu primera meta', icono: mdiBullseyeArrow, rareza: 'bronce', avance: c => [c.metas.length, 1] },
  { id: 'l22', titulo: 'Capítulo cerrado', texto: 'Cumple una meta completa', icono: mdiTrophy, rareza: 'oro', avance: c => [c.metas.filter(m => m.cumplida).length, 1] },
  { id: 'l23', titulo: 'Nivel 10', texto: 'Llega al nivel 10', icono: mdiPalmTree, rareza: 'plata', avance: c => [c.nivel, 10] },
  { id: 'l24', titulo: 'Al tope', texto: 'Lleva un stat a 90', icono: mdiChartDonut, rareza: 'oro', avance: c => [maxStat(c), 90] },
  { id: 'l25', titulo: 'Vida en equilibrio', texto: 'Ten seis stats en 40 o más', icono: mdiWeatherSunset, rareza: 'oro', avance: c => [Object.values(c.stats).filter(v => v >= 40).length, 6] },
  { id: 'l26', titulo: 'Del sillón al suelo', texto: 'Completa 5 retos de partida', icono: mdiGamepadVariant, rareza: 'bronce', avance: c => [c.eventos.filter(e => e.tipo === 'reto').length, 5] },
  { id: 'l27', titulo: 'Jugar con medida', texto: 'Cronometra 5 sesiones de videojuego', icono: mdiTimerOutline, rareza: 'bronce', avance: c => [c.partidas, 5] },
  { id: 'l28', titulo: 'Turno de noche', texto: 'Completa una misión entre 12 y 4 de la mañana', icono: mdiWeatherNight, rareza: 'bronce', secreto: true, avance: c => [c.hora < 4 && c.eventos.length ? 1 : 0, 1] },
];
