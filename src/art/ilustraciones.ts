import type { ImageSourcePropType } from 'react-native';
import type { Momento } from '../domain/fechas';
import type { AreaId } from '../domain/types';

/** Ilustraciones propias de la app. Se preparan con scripts/arte.py. */
/** Paisaje en capas (scripts/capas.py). Las medidas están en pixeles del original, de 1024 x 1536. */
export interface Capas { cielo: ImageSourcePropType; ciudad: ImageSourcePropType; frente: ImageSourcePropType; horizonte: number; techo: number; astro: { x: number; y: number; r: number; luna?: boolean } }
export const PAISAJES: Record<Momento, Capas> = {
  manana: { cielo: require('../../assets/arte/manana-cielo.jpg'), ciudad: require('../../assets/arte/manana-ciudad.webp'), frente: require('../../assets/arte/manana-frente.webp'), horizonte: 1012, techo: 905, astro: { x: 560, y: 925, r: 62 } },
  tarde: { cielo: require('../../assets/arte/tarde-cielo.jpg'), ciudad: require('../../assets/arte/tarde-ciudad.webp'), frente: require('../../assets/arte/tarde-frente.webp'), horizonte: 974, techo: 880, astro: { x: 346, y: 890, r: 98 } },
  noche: { cielo: require('../../assets/arte/noche-cielo.jpg'), ciudad: require('../../assets/arte/noche-ciudad.webp'), frente: require('../../assets/arte/noche-frente.webp'), horizonte: 944, techo: 735, astro: { x: 610, y: 650, r: 50, luna: true } },
};
/** Escenas horizontales de proporción 3:2. */
export const ESCENAS = {
  calma: require('../../assets/arte/calma.jpg'), fuerza: require('../../assets/arte/fuerza.jpg'),
  manos: require('../../assets/arte/manos.jpg'), diario: require('../../assets/arte/diario.jpg'),
  metas: require('../../assets/arte/metas.jpg'), partida: require('../../assets/arte/partida.jpg'),
  logros: require('../../assets/arte/logros.jpg'), equipo: require('../../assets/arte/equipo.jpg'),
} as const;
export type EscenaId = keyof typeof ESCENAS;
/** Figuras recortadas y su proporción alto / ancho. */
export const FIGURAS = {
  cocodrilo: { img: require('../../assets/arte/cocodrilo.png'), r: 277 / 900 },
  palma: { img: require('../../assets/arte/palma.png'), r: 971 / 420 },
  dorso: { img: require('../../assets/arte/dorso.png'), r: 992 / 420 },
  hojas: { img: require('../../assets/arte/hojas.png'), r: 721 / 640 },
} as const;

export const ESCENA_DE_AREA: Record<AreaId, EscenaId> = {
  fuerza: 'fuerza', comida: 'equipo', agua: 'manos', descanso: 'calma', higiene: 'manos', pareja: 'equipo',
  familia: 'equipo', amistad: 'equipo', mente: 'diario', espiritu: 'calma', dinero: 'metas', trabajo: 'metas',
};
