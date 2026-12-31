import {
  mdiDumbbell, mdiFoodApple, mdiWater, mdiSleep, mdiHandWash, mdiHeart, mdiHomeHeart,
  mdiAccountGroup, mdiHeadLightbulb, mdiMeditation, mdiCashMultiple, mdiBriefcase,
} from '../art/iconos';
import type { AreaId } from '../domain/types';

export interface Area { id: AreaId; nombre: string; icono: string; tono: readonly [string, string] }

export const AREAS: Area[] = [
  { id: 'fuerza', nombre: 'Fuerza', icono: mdiDumbbell, tono: ['#FF8AC0', '#FF3D8B'] },
  { id: 'comida', nombre: 'Comida', icono: mdiFoodApple, tono: ['#FFB0B8', '#FF5C7A'] },
  { id: 'agua', nombre: 'Agua', icono: mdiWater, tono: ['#7DF3EA', '#20B8C4'] },
  { id: 'descanso', nombre: 'Descanso', icono: mdiSleep, tono: ['#C9A6FF', '#8A5CFF'] },
  { id: 'higiene', nombre: 'Higiene', icono: mdiHandWash, tono: ['#8CF7E0', '#22C2B0'] },
  { id: 'pareja', nombre: 'Pareja', icono: mdiHeart, tono: ['#FF9CCB', '#FF2F86'] },
  { id: 'familia', nombre: 'Familia', icono: mdiHomeHeart, tono: ['#FFA6E3', '#E04FD0'] },
  { id: 'amistad', nombre: 'Amistad', icono: mdiAccountGroup, tono: ['#9AD2FF', '#3D8BFF'] },
  { id: 'mente', nombre: 'Mente', icono: mdiHeadLightbulb, tono: ['#E3A0FF', '#B04FF0'] },
  { id: 'espiritu', nombre: 'Espíritu', icono: mdiMeditation, tono: ['#D3B4FF', '#9560FF'] },
  { id: 'dinero', nombre: 'Dinero', icono: mdiCashMultiple, tono: ['#8CF5CC', '#1FC79A'] },
  { id: 'trabajo', nombre: 'Trabajo', icono: mdiBriefcase, tono: ['#A6C4FF', '#4F74FF'] },
];

export const areaDe = (id: AreaId) => AREAS.find(a => a.id === id)!;
