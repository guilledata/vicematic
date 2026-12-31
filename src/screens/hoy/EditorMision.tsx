import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { useState } from 'react';
import { Contador } from '../../components/Contador';
import { Boton, Campo, Ficha, Fila, Pantalla, T } from '../../components/ui';
import { AREAS } from '../../data/areas';
import type { AreaId, Frecuencia } from '../../domain/types';
import type { Rutas } from '../../navigation/tipos';
import { nuevoId, usarApp } from '../../store/usarApp';

const FRECUENCIAS: [Frecuencia, string][] = [['diaria', 'Cada día'], ['semanal', 'Cada semana'], ['unica', 'Una sola vez']];
const ESFUERZO: [number, string][] = [[10, 'Fácil'], [20, 'Normal'], [40, 'Difícil']];

export function EditorMision() {
  const nav = useNavigation();
  const id = useRoute<RouteProp<Rutas, 'EditorMision'>>().params?.id;
  const { misiones, agregarMision, editarMision, quitarMision } = usarApp.getState();
  const orig = misiones.find(m => m.id === id);
  const [titulo, setTitulo] = useState(orig?.titulo ?? '');
  const [area, setArea] = useState<AreaId>(orig?.area ?? 'fuerza');
  const [frecuencia, setFrecuencia] = useState<Frecuencia>(orig?.frecuencia ?? 'diaria');
  const [meta, setMeta] = useState(orig?.meta ?? 1);
  const [xp, setXp] = useState(orig?.xp ?? 20);
  const [falta, setFalta] = useState(false);

  const guardar = () => {
    const t = titulo.trim();
    if (!t) return setFalta(true);
    if (orig) editarMision(orig.id, { titulo: t, area, frecuencia, meta, xp });
    else agregarMision({ id: nuevoId(), titulo: t, area, frecuencia, meta, xp, minutos: 10, unidad: 'veces' }, true);
    nav.goBack();
  };

  return (
    <Pantalla modal titulo={orig ? 'Editar misión' : 'Nueva misión'} pie={<Boton texto="Guardar misión" onPress={guardar} />}>
      <Campo etiqueta="¿Qué vas a hacer?" placeholder="Por ejemplo: nadar 30 minutos" value={titulo} maxLength={80}
        onChangeText={t => { setTitulo(t); setFalta(false); }} autoFocus={!orig} />
      {falta && <T v="nota" style={{ color: '#FFB0B0' }}>Escribe qué vas a hacer para guardar la misión.</T>}
      <T v="fuerte">Qué parte de tu vida sube</T>
      <Fila>{AREAS.map(a => <Ficha unica key={a.id} texto={a.nombre} icono={a.icono} activa={area === a.id} onPress={() => setArea(a.id)} />)}</Fila>
      <T v="fuerte">Cada cuánto</T>
      <Fila>{FRECUENCIAS.map(([f, t]) => <Ficha unica key={f} texto={t} activa={frecuencia === f} onPress={() => setFrecuencia(f)} />)}</Fila>
      <T v="fuerte">Qué tanto te cuesta</T>
      <Fila>{ESFUERZO.map(([n, t]) => <Ficha unica key={n} texto={`${t}, ${n} XP`} activa={xp === n} onPress={() => setXp(n)} />)}</Fila>
      <Contador etiqueta="Veces para completarla" valor={meta} min={1} max={20} onCambio={setMeta} />
      {orig && <Boton tipo="peligro" texto={orig.propia ? 'Borrar misión' : 'Quitar de mis misiones'} onPress={() => { quitarMision(orig.id); nav.goBack(); }} />}
    </Pantalla>
  );
}
