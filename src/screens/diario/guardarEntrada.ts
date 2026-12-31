import type { Animo } from '../../domain/types';
import { claveDia } from '../../domain/fechas';
import { avanceDe } from '../../domain/progreso';
import { nuevoId, usarApp } from '../../store/usarApp';
import { usarDiario } from '../../store/usarDiario';

const hora = () => { const d = new Date(); return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };

/** Guarda la entrada. La primera de cada día cuenta como misión (si la tienes) o da XP por sí sola. */
export function guardarEntrada(d: { id?: string; animo: Animo; titulo: string; texto: string }) {
  const { entradas, guardar } = usarDiario.getState();
  const previa = entradas.find(e => e.id === d.id);
  const hoy = claveDia();
  const primera = !previa && !entradas.some(e => e.dia === hoy);
  guardar({ id: previa?.id ?? nuevoId(), dia: previa?.dia ?? hoy, hora: previa?.hora ?? hora(), animo: d.animo, titulo: d.titulo.trim(), texto: d.texto.trim() });
  const app = usarApp.getState();
  if (!primera || app.eventos.some(e => e.tipo === 'diario' && e.dia === hoy)) return app.revisarLogros();
  const mision = app.misiones.find(m => m.activa && m.actividad === 'diario');
  if (mision && avanceDe(mision, app.avances, hoy) < mision.meta) return app.avanzar(mision.id);
  if (mision) return app.revisarLogros();
  app.registrar({ tipo: 'diario', ref: 'diario', titulo: 'Escribiste en tu diario', area: 'mente', xp: 10 }, 'Bien hecho');
}
