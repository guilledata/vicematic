/** Paleta y medidas de la marca. Todo color de la app sale de aquí. */
export const color = {
  noche: '#07080F',
  fondo: '#0B0C18',
  panel: '#121423',
  panelAlto: '#1C1D33',
  linea: '#3F3560',
  tinta: '#FFF1E4',
  suave: '#C9BCDD',
  durazno: '#FFA9D2',
  coral: '#F0609F',
  magenta: '#F5418A',
  uva: '#8E2A8C',
  laguna: '#4FE3DA',
  peligro: '#FF8C8C',
} as const;

export const degradado = {
  /** Principal: botones, pestaña activa y barras. Lleva texto claro. */
  accion: ['#2A4BD7', '#8A45C8', '#D6337F'] as const,
  /** El mismo, más vivo, para fondos y marca. */
  marca: ['#2447DC', '#8B4FC4', '#F0609F'] as const,
  panel: ['#1C1D33', '#121423'] as const,
};

/** Tubos de neón: rosa y turquesa sobre fondo casi negro. */
export const neon = { rosa: '#FF3D9A', rosaClaro: '#FFB0D9', turquesa: '#35E0D4', azul: '#4A5BFF' } as const;

export const espacio = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32 } as const;

/** Inclinación de marca: botones, íconos y barras comparten el mismo ángulo. */
export const SESGO = '-9deg';
export const CONTRA_SESGO = '9deg';

export const fuente = {
  titular: 'SofiaSansExtraCondensed_900Black_Italic',
  /** Letreros de neón. */
  neon: 'MsMadi_400Regular',
  cuerpo: 'SofiaSans_400Regular',
  media: 'SofiaSans_600SemiBold',
  fuerte: 'SofiaSans_800ExtraBold',
} as const;
