import { mdiCheckBold, mdiPlus } from '../../art/iconos';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { View } from 'react-native';
import { Boton, Ficha, Fila, IconoBoton, Pantalla, Placa, T } from '../../components/ui';
import { AREAS, areaDe } from '../../data/areas';
import { BIBLIOTECA } from '../../data/misiones';
import type { AreaId } from '../../domain/types';
import { usarApp } from '../../store/usarApp';
import { color } from '../../theme/tokens';

const CADA = { diaria: 'Cada día', semanal: 'Cada semana', unica: 'Una vez' };

export function Biblioteca() {
  const nav = useNavigation();
  const [area, setArea] = useState<AreaId | null>(null);
  const misiones = usarApp(x => x.misiones);
  const { agregarMision, quitarMision } = usarApp.getState();
  const activa = (id: string) => misiones.some(m => m.id === id && m.activa);
  const [tope, setTope] = useState(40);
  const elegir = (a: AreaId | null) => { setArea(a); setTope(40); };
  const lista = BIBLIOTECA.filter(b => !area || b.area === area);

  return (
    <Pantalla titulo="Biblioteca de misiones">
      <Boton texto="Crear la mía" icono={mdiPlus} onPress={() => nav.navigate('EditorMision')} />
      <Fila>
        <Ficha unica texto="Todas" activa={!area} onPress={() => elegir(null)} />
        {AREAS.map(a => <Ficha unica key={a.id} texto={a.nombre} icono={a.icono} activa={area === a.id} onPress={() => elegir(a.id)} />)}
      </Fila>
      <T v="nota">{lista.length} misiones</T>
      <View>
        {lista.slice(0, tope).map(m => {
          const a = areaDe(m.area); const si = activa(m.id);
          return (
            <View key={m.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 68 }}>
              <Placa d={a.icono} tono={a.tono} t={42} />
              <View style={{ flex: 1 }}>
                <T v="fuerte">{m.titulo}</T>
                <T v="nota">{CADA[m.frecuencia]}{m.meta > 1 ? `, ${m.meta} ${m.unidad}` : ''}, {m.xp} XP</T>
              </View>
              <IconoBoton d={si ? mdiCheckBold : mdiPlus} c={si ? color.laguna : color.durazno}
                etiqueta={`${si ? 'Quitar' : 'Agregar'}: ${m.titulo}`} onPress={() => (si ? quitarMision(m.id) : agregarMision(m))} />
            </View>
          );
        })}
      </View>
      {lista.length > tope && <Boton tipo="suave" texto="Ver más misiones" onPress={() => setTope(tope + 40)} />}
    </Pantalla>
  );
}
