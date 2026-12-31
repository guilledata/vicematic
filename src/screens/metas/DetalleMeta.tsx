import { mdiCheckBold, mdiPencil } from '../../art/iconos';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { Pressable, View } from 'react-native';
import { Barra, Icono, IconoBoton, Pantalla, T } from '../../components/ui';
import { usarHoy } from '../../components/usarHoy';
import { areaDe } from '../../data/areas';
import { fechaConAnio } from '../../domain/fechas';
import type { Rutas } from '../../navigation/tipos';
import { usarApp } from '../../store/usarApp';
import { color } from '../../theme/tokens';
import { plazo } from './Metas';
import { s } from './Metas.styles';

export function DetalleMeta() {
  const nav = useNavigation();
  const { id } = useRoute<RouteProp<Rutas, 'DetalleMeta'>>().params;
  const m = usarApp(x => x.metas.find(q => q.id === id));
  const marcarPaso = usarApp(x => x.marcarPaso);
  const { dia } = usarHoy();
  if (!m) return <Pantalla titulo="Esta meta ya no existe"><T>Regresa para ver las demás.</T></Pantalla>;
  const a = areaDe(m.area);
  const hechos = m.pasos.filter(p => p.hecho).length;
  return (
    <Pantalla titulo={m.titulo} derecha={<IconoBoton d={mdiPencil} etiqueta="Editar meta" onPress={() => nav.navigate('EditorMeta', { id })} />}>
      {!!m.porque && <T>{m.porque}</T>}
      <View style={{ gap: 8 }}>
        <Barra valor={m.pasos.length ? hechos / m.pasos.length : 0} tono={a.tono} alto={16} etiqueta="Avance de la meta" />
        <T v="nota">{m.cumplida ? `Cumplida el ${fechaConAnio(m.cumplida)}` : `${plazo(m.limite, dia)}, hasta el ${fechaConAnio(m.limite)}`}</T>
      </View>
      <View>
        {m.pasos.map(p => (
          <Pressable key={p.id} style={s.paso} accessibilityRole="checkbox" accessibilityState={{ checked: p.hecho }} aria-checked={p.hecho} onPress={() => marcarPaso(m.id, p.id)}>
            <View style={[s.casilla, p.hecho && s.casillaLlena]}>{p.hecho && <Icono d={mdiCheckBold} t={20} c={color.noche} />}</View>
            <T v="fuerte" style={[{ flex: 1 }, p.hecho && s.tachado]}>{p.titulo}</T>
          </Pressable>
        ))}
      </View>
    </Pantalla>
  );
}
