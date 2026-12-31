import { useNavigation } from '@react-navigation/native';
import { claveDia } from '../../domain/fechas';
import { avanceDe } from '../../domain/progreso';
import type { Actividad, AreaId } from '../../domain/types';
import { usarApp } from '../../store/usarApp';

/** Al terminar: avanza la misión ligada; si no hay, da XP una vez al día por actividad. */
export function usarCierre(tipo: Actividad, area: AreaId, titulo: string) {
  const nav = useNavigation();
  return (misionId?: string) => {
    const app = usarApp.getState(); const hoy = claveDia();
    const m = app.misiones.find(x => x.activa && (misionId ? x.id === misionId : x.actividad === tipo));
    nav.goBack();
    if (m && avanceDe(m, app.avances, hoy) < m.meta) app.avanzar(m.id);
    else if (!app.eventos.some(e => e.ref === tipo && e.dia === hoy)) app.registrar({ tipo: 'actividad', ref: tipo, titulo, area, xp: 10 }, 'Bien hecho');
  };
}
