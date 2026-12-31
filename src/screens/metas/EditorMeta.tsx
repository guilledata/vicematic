import { mdiClose, mdiPlus } from '../../art/iconos';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { useState } from 'react';
import { View } from 'react-native';
import { Boton, Campo, Ficha, Fila, IconoBoton, Pantalla, T } from '../../components/ui';
import { AREAS } from '../../data/areas';
import { PLANTILLAS_META } from '../../data/metas';
import { anioDeMetas, claveDia, sumarDias } from '../../domain/fechas';
import type { AreaId, Paso } from '../../domain/types';
import type { Rutas } from '../../navigation/tipos';
import { nuevoId, usarApp } from '../../store/usarApp';
import { s } from './Metas.styles';

export function EditorMeta() {
  const nav = useNavigation();
  const id = useRoute<RouteProp<Rutas, 'EditorMeta'>>().params?.id;
  const { metas, guardarMeta, borrarMeta } = usarApp.getState();
  const orig = metas.find(m => m.id === id);
  const hoy = claveDia(); const anio = anioDeMetas();
  const plazos: [string, string][] = [
    [sumarDias(hoy, 30), 'En 1 mes'], [sumarDias(hoy, 90), 'En 3 meses'], [sumarDias(hoy, 180), 'En 6 meses'],
    [`${anio}-12-31`, `Fin de ${anio}`],
  ];
  const [titulo, setTitulo] = useState(orig?.titulo ?? '');
  const [porque, setPorque] = useState(orig?.porque ?? '');
  const [area, setArea] = useState<AreaId>(orig?.area ?? 'fuerza');
  const [limite, setLimite] = useState(orig?.limite ?? `${anio}-12-31`);
  const [pasos, setPasos] = useState<Paso[]>(orig?.pasos ?? [{ id: nuevoId(), titulo: '', hecho: false }]);
  const [error, setError] = useState('');

  const guardar = () => {
    const limpios = pasos.map(p => ({ ...p, titulo: p.titulo.trim() })).filter(p => p.titulo);
    if (!titulo.trim()) return setError('Escribe tu meta para guardarla.');
    if (!limpios.length) return setError('Agrega al menos un paso, así puedes medir tu avance.');
    const completa = limpios.every(p => p.hecho);
    guardarMeta({
      id: orig?.id ?? nuevoId(), titulo: titulo.trim(), porque: porque.trim(), area, limite, pasos: limpios,
      creada: orig?.creada ?? hoy, cumplida: completa ? orig?.cumplida ?? hoy : null,
    });
    nav.goBack();
  };

  return (
    <Pantalla modal titulo={orig ? 'Editar meta' : 'Nueva meta'} pie={<View style={{ gap: 8 }}>{!!error && <T v="nota" style={{ color: '#FFB0B0' }}>{error}</T>}<Boton texto="Guardar meta" onPress={guardar} /></View>}>
      {!orig && (
        <>
          <T v="fuerte">Empieza con una idea o escribe la tuya</T>
          <Fila>
            {PLANTILLAS_META.map(p => (
              <Ficha unica key={p.titulo} texto={p.titulo} activa={titulo === p.titulo} onPress={() => {
                setTitulo(p.titulo); setArea(p.area); setPasos(p.pasos.map(t => ({ id: nuevoId(), titulo: t, hecho: false }))); setError('');
              }} />
            ))}
          </Fila>
        </>
      )}
      <Campo etiqueta="Tu meta" value={titulo} onChangeText={setTitulo} maxLength={80} placeholder="Por ejemplo: correr 10 km" />
      <Campo etiqueta="Por qué te importa (opcional)" value={porque} onChangeText={setPorque} maxLength={240} multiline style={{ minHeight: 80 }} />
      <T v="fuerte">Pasos</T>
      {pasos.map((p, i) => (
        <View key={p.id} style={s.pasoEdicion}>
          <View style={{ flex: 1 }}><Campo etiqueta={`Paso ${i + 1}`} value={p.titulo} maxLength={80} onChangeText={t => setPasos(pasos.map(q => (q.id === p.id ? { ...q, titulo: t } : q)))} /></View>
          {pasos.length > 1 && <IconoBoton d={mdiClose} etiqueta={`Quitar paso ${i + 1}`} onPress={() => setPasos(pasos.filter(q => q.id !== p.id))} />}
        </View>
      ))}
      {pasos.length < 12 && <Boton tipo="suave" icono={mdiPlus} texto="Agregar paso" onPress={() => setPasos([...pasos, { id: nuevoId(), titulo: '', hecho: false }])} />}
      <T v="fuerte">Para cuándo</T>
      <Fila>
        {orig && !plazos.some(([f]) => f === orig.limite) && <Ficha unica texto="La fecha actual" activa={limite === orig.limite} onPress={() => setLimite(orig.limite)} />}
        {plazos.map(([f, t]) => <Ficha unica key={t} texto={t} activa={limite === f} onPress={() => setLimite(f)} />)}
      </Fila>
      <T v="fuerte">Qué parte de tu vida sube</T>
      <Fila>{AREAS.map(a => <Ficha unica key={a.id} texto={a.nombre} icono={a.icono} activa={area === a.id} onPress={() => setArea(a.id)} />)}</Fila>
      {orig && <Boton tipo="peligro" texto="Borrar meta" onPress={() => { borrarMeta(orig.id); nav.navigate('Tabs'); }} />}
    </Pantalla>
  );
}
