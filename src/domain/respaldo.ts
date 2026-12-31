import { AREAS } from '../data/areas';
import type { Entrada, Evento, Meta, Mision, Partida, Perfil, SeriePropia } from './types';

/** Copia del avance en un archivo de texto. Sirve para cambiar de teléfono o de la web a la app. */
export interface Respaldo {
  app: 'vicematic';
  version: 1;
  creado: string;
  datos: DatosRespaldo;
  entradas: Entrada[];
}

export interface DatosRespaldo {
  perfil: Perfil;
  misiones: Mision[];
  avances: Record<string, Record<string, number>>;
  eventos: Evento[];
  archivo: { xp: number; misiones: number };
  dias: Record<string, number>;
  metas: Meta[];
  logros: Record<string, string>;
  partidas: Partida[];
  seriesPropias: SeriePropia[];
  preguntasVistas: string[];
}

type Objeto = Record<string, unknown>;
const areas = new Set<unknown>(AREAS.map(a => a.id));
const objeto = (x: unknown): x is Objeto => typeof x === 'object' && x !== null && !Array.isArray(x);
const texto = (x: unknown): x is string => typeof x === 'string';
const numero = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);
const dia = (x: unknown) => texto(x) && /^\d{4}-\d{2}-\d{2}$/.test(x);
const lista = <X>(x: unknown, sirve: (o: Objeto) => boolean) => (Array.isArray(x) ? x.filter(o => objeto(o) && sirve(o)) : []) as X[];
const tabla = <X>(x: unknown, sirve: (v: unknown) => boolean) =>
  Object.fromEntries(Object.entries(objeto(x) ? x : {}).filter(([, v]) => sirve(v))) as Record<string, X>;

const FRECUENCIAS = ['diaria', 'semanal', 'unica'];
const ANIMOS = ['genial', 'bien', 'normal', 'bajo', 'mal'];
const esMision = (m: Objeto) => texto(m.id) && texto(m.titulo) && areas.has(m.area) && FRECUENCIAS.includes(m.frecuencia as string)
  && numero(m.meta) && m.meta > 0 && numero(m.xp) && numero(m.minutos) && dia(m.creada);
const esEvento = (e: Objeto) => texto(e.id) && texto(e.ref) && texto(e.tipo) && texto(e.titulo) && areas.has(e.area) && numero(e.xp) && dia(e.dia);
const esMeta = (m: Objeto) => texto(m.id) && texto(m.titulo) && texto(m.porque) && areas.has(m.area) && dia(m.limite) && dia(m.creada)
  && (m.cumplida === null || dia(m.cumplida)) && Array.isArray(m.pasos) && m.pasos.every(p => objeto(p) && texto(p.id) && texto(p.titulo) && typeof p.hecho === 'boolean');
const esEntrada = (e: Objeto) => texto(e.id) && dia(e.dia) && texto(e.hora) && ANIMOS.includes(e.animo as string) && texto(e.titulo) && texto(e.texto);
const esSerie = (s: Objeto) => texto(s.id) && texto(s.nombre) && [s.reps, s.series, s.pausa].every(numero);
const esPartida = (p: Objeto) => texto(p.id) && dia(p.dia) && numero(p.minutos);

export const crearRespaldo = (datos: DatosRespaldo, entradas: Entrada[], creado: string): string => {
  const { perfil, misiones, avances, eventos, archivo, dias, metas, logros, partidas, seriesPropias, preguntasVistas } = datos;
  const r: Respaldo = {
    app: 'vicematic', version: 1, creado, entradas,
    datos: { perfil, misiones, avances, eventos, archivo, dias, metas, logros, partidas, seriesPropias, preguntasVistas },
  };
  return JSON.stringify(r);
};

/** Devuelve null si el archivo no es una copia de VIcematic. Lo que venga dañado se descarta sin tirar el resto. */
export function leerRespaldo(contenido: string): Respaldo | null {
  let r: unknown;
  try { r = JSON.parse(contenido); } catch { return null; }
  if (!objeto(r) || r.app !== 'vicematic' || r.version !== 1 || !objeto(r.datos)) return null;
  const d = r.datos; const p = d.perfil;
  if (!objeto(p) || !texto(p.nombre)) return null;
  const enfoque = Array.isArray(p.enfoque) ? p.enfoque.filter(a => areas.has(a)) : [];
  const a = objeto(d.archivo) ? d.archivo : {};
  return {
    app: 'vicematic', version: 1, creado: texto(r.creado) ? r.creado : '',
    entradas: lista<Entrada>(r.entradas, esEntrada),
    datos: {
      perfil: {
        nombre: p.nombre.slice(0, 24), enfoque: enfoque.length ? enfoque : ['agua'],
        personas: Array.isArray(p.personas) ? p.personas.filter(texto) as Perfil['personas'] : [],
        minutos: numero(p.minutos) ? p.minutos : 25, granMeta: texto(p.granMeta) ? p.granMeta : '',
        creado: dia(p.creado) ? p.creado as string : '2026-12-31',
      },
      misiones: lista<Mision>(d.misiones, esMision),
      avances: Object.fromEntries(Object.entries(tabla<unknown>(d.avances, objeto)).map(([id, v]) => [id, tabla<number>(v, numero)])),
      eventos: lista<Evento>(d.eventos, esEvento),
      archivo: { xp: numero(a.xp) ? a.xp : 0, misiones: numero(a.misiones) ? a.misiones : 0 },
      dias: tabla<number>(d.dias, numero),
      metas: lista<Meta>(d.metas, esMeta),
      logros: tabla<string>(d.logros, texto),
      partidas: lista<Partida>(d.partidas, esPartida),
      seriesPropias: lista<SeriePropia>(d.seriesPropias, esSerie),
      preguntasVistas: Array.isArray(d.preguntasVistas) ? d.preguntasVistas.filter(texto) : [],
    },
  };
}
