import {
  mdiEmoticonExcitedOutline, mdiEmoticonHappyOutline, mdiEmoticonNeutralOutline,
  mdiEmoticonSadOutline, mdiEmoticonCryOutline,
} from '../art/iconos';
import type { Animo } from '../domain/types';

export const ANIMOS: { id: Animo; nombre: string; icono: string; color: string }[] = [
  { id: 'genial', nombre: 'Genial', icono: mdiEmoticonExcitedOutline, color: '#FFD98A' },
  { id: 'bien', nombre: 'Bien', icono: mdiEmoticonHappyOutline, color: '#FF9BC4' },
  { id: 'normal', nombre: 'Normal', icono: mdiEmoticonNeutralOutline, color: '#D7A6F0' },
  { id: 'bajo', nombre: 'Bajo', icono: mdiEmoticonSadOutline, color: '#B79BFF' },
  { id: 'mal', nombre: 'Mal', icono: mdiEmoticonCryOutline, color: '#8FC4FF' },
];
export const animoDe = (id: Animo) => ANIMOS.find(a => a.id === id)!;

export const PUNTOS_DE_PARTIDA = [
  'Tres cosas que agradezco hoy',
  'Algo que aprendí de un error',
  'Una conversación que me hizo bien',
  'Lo que quiero soltar antes de dormir',
  'Algo que mi yo de hace un año no creería',
  'Cómo quiero que sea mañana',
];

const SENALES = ['suicid', 'matarme', 'quitarme la vida', 'no quiero vivir', 'no quiero seguir viviendo',
  'quiero morir', 'quisiera morir', 'hacerme daño', 'lastimarme', 'cortarme', 'desaparecer para siempre'];

/** Revisión local (nada sale del teléfono) para ofrecer ayuda si el texto lo sugiere. */
export const pideAyuda = (texto: string) => {
  const t = texto.toLowerCase();
  return SENALES.some(s => t.includes(s));
};
