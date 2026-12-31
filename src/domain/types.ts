export type AreaId =
  | 'fuerza' | 'comida' | 'agua' | 'descanso' | 'higiene' | 'pareja'
  | 'familia' | 'amistad' | 'mente' | 'espiritu' | 'dinero' | 'trabajo';

export type Frecuencia = 'diaria' | 'semanal' | 'unica';
export type Actividad = 'respirar' | 'manos' | 'serie' | 'diario';
export type Persona = 'pareja' | 'mama' | 'papa' | 'hermanos' | 'hijos' | 'amigos' | 'mascota';

export interface PlantillaMision {
  id: string;
  titulo: string;
  area: AreaId;
  frecuencia: Frecuencia;
  /** Cuántas veces hay que marcarla para completarla. */
  meta: number;
  unidad?: string;
  xp: number;
  minutos: number;
  actividad?: Actividad;
  /** Solo se ofrece si esa persona está en la vida del usuario. */
  persona?: Persona;
}

export interface Mision extends PlantillaMision {
  activa: boolean;
  propia: boolean;
  creada: string;
}

export interface Paso { id: string; titulo: string; hecho: boolean }

export interface Meta {
  id: string;
  titulo: string;
  porque: string;
  area: AreaId;
  limite: string;
  pasos: Paso[];
  creada: string;
  cumplida: string | null;
}

/** Todo lo que da experiencia queda como un evento; de aquí salen nivel, stats y racha. */
export interface Evento {
  id: string;
  tipo: 'mision' | 'paso' | 'meta' | 'diario' | 'reto' | 'actividad';
  ref: string;
  titulo: string;
  area: AreaId;
  xp: number;
  dia: string;
}

export interface Perfil {
  nombre: string;
  enfoque: AreaId[];
  personas: Persona[];
  minutos: number;
  granMeta: string;
  creado: string;
}

export type Animo = 'genial' | 'bien' | 'normal' | 'bajo' | 'mal';

export interface Entrada {
  id: string;
  dia: string;
  hora: string;
  animo: Animo;
  titulo: string;
  texto: string;
}

/** Serie de gym guardada por la persona, con su propio nombre y medidas. */
export interface SeriePropia { id: string; nombre: string; reps: number; series: number; pausa: number }
export interface Partida { id: string; dia: string; minutos: number }
