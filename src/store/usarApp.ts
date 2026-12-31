import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AREAS } from '../data/areas';
import { LOGROS, type Contexto, type Logro } from '../data/logros';
import { claveDia, diasEntre } from '../domain/fechas';
import { crearMision, misionesIniciales } from '../domain/generador';
import {
  clavePeriodo, mejorRacha, nivelDe, valorStat, type Avances,
} from '../domain/progreso';
import type { Respaldo } from '../domain/respaldo';
import type {
  AreaId, Evento, Meta, Mision, Partida, Perfil, PlantillaMision, SeriePropia,
} from '../domain/types';
import { almacenJSON } from './almacen';
import { usarDiario } from './usarDiario';

export const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const DIAS_DETALLE = 120;

export interface Ajustes {
  vibracion: boolean; sonido: boolean; menosMovimiento: boolean;
  recordarManana: boolean; recordarNoche: boolean; recordarAgua: boolean;
}

export interface Celebracion {
  titulo: string; area: AreaId; xp: number; subioNivel: number | null; logros: string[]; clave: string;
  /** Con qué texto se anuncia: misión, paso, meta… */
  encabezado: string;
}

interface Datos {
  perfil: Perfil | null;
  misiones: Mision[];
  avances: Avances;
  eventos: Evento[];
  /** Lo anterior a 120 días se resume aquí para que los datos no crezcan sin fin. */
  archivo: { xp: number; misiones: number };
  dias: Record<string, number>;
  metas: Meta[];
  logros: Record<string, string>;
  partidas: Partida[];
  partida: { inicio: number; minutos: number } | null;
  seriesPropias: SeriePropia[];
  /** Preguntas del desahogo que ya salieron, de la más antigua a la más reciente. */
  preguntasVistas: string[];
  ajustes: Ajustes;
}

interface Acciones {
  empezar: (p: Omit<Perfil, 'creado'>, meta: Meta | null) => void;
  editarPerfil: (p: Partial<Perfil>) => void;
  avanzar: (id: string) => void;
  retroceder: (id: string) => void;
  agregarMision: (p: PlantillaMision, propia?: boolean) => void;
  editarMision: (id: string, p: Partial<Mision>) => void;
  quitarMision: (id: string) => void;
  guardarMeta: (m: Meta) => void;
  borrarMeta: (id: string) => void;
  marcarPaso: (metaId: string, pasoId: string) => void;
  registrar: (e: Omit<Evento, 'id' | 'dia'>, encabezado: string) => void;
  iniciarPartida: (minutos: number) => void;
  terminarPartida: () => void;
  guardarSerie: (s: SeriePropia) => void;
  borrarSerie: (id: string) => void;
  verPregunta: (p: string) => void;
  ajustar: (a: Partial<Ajustes>) => void;
  revisarLogros: () => void;
  compactar: () => void;
  borrarTodo: () => void;
  /** Reemplaza todo por una copia. Los recordatorios quedan apagados: el teléfono nuevo debe dar su permiso. */
  restaurar: (r: Respaldo) => void;
  cerrarCelebracion: () => void;
}

interface Efimero { listo: boolean; celebracion: Celebracion | null }

const VACIO: Datos = {
  perfil: null, misiones: [], avances: {}, eventos: [], archivo: { xp: 0, misiones: 0 }, dias: {},
  metas: [], logros: {}, partidas: [], partida: null, seriesPropias: [], preguntasVistas: [],
  ajustes: {
    vibracion: true, sonido: true, menosMovimiento: false,
    recordarManana: false, recordarNoche: false, recordarAgua: false,
  },
};

export const xpTotal = (s: Pick<Datos, 'eventos' | 'archivo'>) =>
  s.archivo.xp + s.eventos.reduce((n, e) => n + e.xp, 0);

export const statsDe = (eventos: Evento[], hoy: string) =>
  Object.fromEntries(AREAS.map(a => [a.id, valorStat(eventos, a.id, hoy)])) as Record<AreaId, number>;

export function contexto(s: Datos): Contexto {
  return {
    eventos: s.eventos, dias: s.dias, metas: s.metas, entradas: usarDiario.getState().entradas,
    nivel: nivelDe(xpTotal(s)).nivel, mejorRacha: mejorRacha(s.dias),
    stats: statsDe(s.eventos, claveDia()), archivadas: s.archivo.misiones,
    partidas: s.partidas.length, hora: new Date().getHours(),
  };
}

/** Logros cumplidos que aún no estaban guardados. Un logro ganado nunca se pierde. */
function nuevosLogros(s: Datos): Logro[] {
  const c = contexto(s);
  return LOGROS.filter(l => { if (s.logros[l.id]) return false; const [n, t] = l.avance(c); return n >= t; });
}

type Estado = Datos & Acciones & Efimero;

/** Suma un evento y prepara la celebración con nivel y logros nuevos. */
function conEvento(s: Estado, e: Omit<Evento, 'id' | 'dia'>, encabezado: string, cambios: Partial<Datos> = {}): Partial<Estado> {
  const hoy = claveDia();
  const evento: Evento = { ...e, id: nuevoId(), dia: hoy };
  const antes = nivelDe(xpTotal(s)).nivel;
  const sig: Datos = {
    ...s, ...cambios,
    eventos: [...s.eventos, evento],
    dias: { ...s.dias, [hoy]: (s.dias[hoy] ?? 0) + 1 },
  };
  const ganados = nuevosLogros(sig);
  const logros = { ...s.logros, ...Object.fromEntries(ganados.map(l => [l.id, hoy])) };
  const despues = nivelDe(xpTotal(sig)).nivel;
  return {
    ...cambios, eventos: sig.eventos, dias: sig.dias, logros,
    celebracion: {
      titulo: e.titulo, area: e.area, xp: e.xp, encabezado, clave: evento.id,
      subioNivel: despues > antes ? despues : null, logros: ganados.map(l => l.id),
    },
  };
}

export const usarApp = create<Estado>()(persist((set) => ({
  ...VACIO,
  listo: false,
  celebracion: null,

  empezar: (p, meta) => {
    const hoy = claveDia();
    set({ perfil: { ...p, creado: hoy }, misiones: misionesIniciales(p, hoy), metas: meta ? [meta] : [] });
  },
  editarPerfil: p => set(s => (s.perfil ? { perfil: { ...s.perfil, ...p } } : {})),

  avanzar: id => set(s => {
    const m = s.misiones.find(x => x.id === id);
    if (!m) return {};
    const clave = clavePeriodo(m.frecuencia, claveDia());
    const actual = s.avances[id]?.[clave] ?? 0;
    if (actual >= m.meta) return {};
    const avances = { ...s.avances, [id]: { ...s.avances[id], [clave]: actual + 1 } };
    if (actual + 1 < m.meta) return { avances };
    return conEvento(s, { tipo: 'mision', ref: m.id, titulo: m.titulo, area: m.area, xp: m.xp }, 'Misión cumplida', { avances });
  }),

  retroceder: id => set(s => {
    const m = s.misiones.find(x => x.id === id);
    if (!m) return {};
    const clave = clavePeriodo(m.frecuencia, claveDia());
    const actual = s.avances[id]?.[clave] ?? 0;
    if (actual <= 0) return {};
    const avances = { ...s.avances, [id]: { ...s.avances[id], [clave]: actual - 1 } };
    if (actual < m.meta) return { avances };
    // Estaba completa: se retira también la experiencia que dio.
    const i = s.eventos.findLastIndex(e => e.tipo === 'mision' && e.ref === id);
    if (i < 0) return { avances };
    const dia = s.eventos[i].dia;
    return {
      avances,
      eventos: s.eventos.filter((_, j) => j !== i),
      dias: { ...s.dias, [dia]: Math.max(0, (s.dias[dia] ?? 1) - 1) },
    };
  }),

  agregarMision: (p, propia = false) => set(s => {
    const existe = s.misiones.find(m => m.id === p.id);
    return existe
      ? { misiones: s.misiones.map(m => (m.id === p.id ? { ...m, activa: true } : m)) }
      : { misiones: [...s.misiones, crearMision(p, claveDia(), propia)] };
  }),
  editarMision: (id, p) => set(s => ({ misiones: s.misiones.map(m => (m.id === id ? { ...m, ...p } : m)) })),
  quitarMision: id => set(s => ({
    misiones: s.misiones.flatMap(m => (m.id !== id ? [m] : m.propia ? [] : [{ ...m, activa: false }])),
  })),

  guardarMeta: m => {
    set(s => ({ metas: s.metas.some(x => x.id === m.id) ? s.metas.map(x => (x.id === m.id ? m : x)) : [m, ...s.metas] }));
    usarApp.getState().revisarLogros();
  },
  borrarMeta: id => set(s => ({ metas: s.metas.filter(m => m.id !== id) })),
  marcarPaso: (metaId, pasoId) => set(s => {
    const meta = s.metas.find(m => m.id === metaId);
    const paso = meta?.pasos.find(p => p.id === pasoId);
    if (!meta || !paso) return {};
    const hecho = !paso.hecho;
    const pasos = meta.pasos.map(p => (p.id === pasoId ? { ...p, hecho } : p));
    const completa = pasos.every(p => p.hecho);
    const metas = s.metas.map(m => (m.id === metaId ? { ...m, pasos, cumplida: completa ? claveDia() : null } : m));
    if (!hecho) {
      const quitar = s.eventos.filter(e => e.ref === pasoId || (e.tipo === 'meta' && e.ref === metaId));
      const dias = { ...s.dias };
      quitar.forEach(e => { dias[e.dia] = Math.max(0, (dias[e.dia] ?? 1) - 1); });
      return { metas, dias, eventos: s.eventos.filter(e => !quitar.includes(e)) };
    }
    return completa
      ? conEvento(s, { tipo: 'meta', ref: metaId, titulo: meta.titulo, area: meta.area, xp: 200 }, 'Meta cumplida', { metas })
      : conEvento(s, { tipo: 'paso', ref: pasoId, titulo: paso.titulo, area: meta.area, xp: 50 }, 'Paso completado', { metas });
  }),

  registrar: (e, encabezado) => set(s => conEvento(s, e, encabezado)),

  iniciarPartida: minutos => set({ partida: { inicio: Date.now(), minutos } }),
  terminarPartida: () => set(s => {
    if (!s.partida) return {};
    const minutos = Math.min(720, Math.max(1, Math.round((Date.now() - s.partida.inicio) / 60000)));
    return { partida: null, partidas: [{ id: nuevoId(), dia: claveDia(), minutos }, ...s.partidas].slice(0, 200) };
  }),
  guardarSerie: x => set(s => ({ seriesPropias: [...s.seriesPropias.filter(y => y.id !== x.id), x] })),
  borrarSerie: id => set(s => ({ seriesPropias: s.seriesPropias.filter(x => x.id !== id) })),
  verPregunta: p => set(s => ({ preguntasVistas: [...s.preguntasVistas.filter(x => x !== p), p] })),
  ajustar: a => set(s => ({ ajustes: { ...s.ajustes, ...a } })),

  revisarLogros: () => set(s => {
    const ganados = nuevosLogros(s);
    if (!ganados.length) return {};
    const hoy = claveDia();
    return {
      logros: { ...s.logros, ...Object.fromEntries(ganados.map(l => [l.id, hoy])) },
      celebracion: s.celebracion ?? {
        titulo: ganados[0].titulo, area: 'mente', xp: 0, encabezado: 'Logro desbloqueado',
        subioNivel: null, logros: ganados.map(l => l.id), clave: nuevoId(),
      },
    };
  }),

  compactar: () => set(s => {
    const hoy = claveDia();
    const viejo = (d: string) => diasEntre(d, hoy) > DIAS_DETALLE;
    const viejos = s.eventos.filter(e => viejo(e.dia));
    const avances: Avances = {};
    for (const [id, porClave] of Object.entries(s.avances)) {
      avances[id] = Object.fromEntries(Object.entries(porClave).filter(([k]) => k === 'unica' || !viejo(k)));
    }
    if (!viejos.length) return { avances };
    return {
      avances,
      eventos: s.eventos.filter(e => !viejo(e.dia)),
      archivo: {
        xp: s.archivo.xp + viejos.reduce((n, e) => n + e.xp, 0),
        misiones: s.archivo.misiones + viejos.filter(e => e.tipo === 'mision').length,
      },
    };
  }),

  borrarTodo: () => { usarDiario.getState().vaciar(); set({ ...VACIO, celebracion: null }); },
  restaurar: r => {
    usarDiario.setState({ entradas: r.entradas });
    set(s => ({
      ...VACIO, ...r.datos, celebracion: null,
      ajustes: { ...s.ajustes, recordarManana: false, recordarNoche: false, recordarAgua: false },
    }));
  },
  cerrarCelebracion: () => set({ celebracion: null }),
}), {
  name: 'mh.app',
  version: 1,
  storage: almacenJSON,
  partialize: ({ perfil, misiones, avances, eventos, archivo, dias, metas, logros, partidas, partida, seriesPropias, preguntasVistas, ajustes }) =>
    ({ perfil, misiones, avances, eventos, archivo, dias, metas, logros, partidas, partida, seriesPropias, preguntasVistas, ajustes }),
  onRehydrateStorage: () => () => { usarApp.setState({ listo: true }); },
}));
