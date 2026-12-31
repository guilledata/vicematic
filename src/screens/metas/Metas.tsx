import { mdiPlus } from '../../art/iconos';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { PantallaTab } from '../../components/PantallaTab';
import { Barra, Boton, T, Vacio } from '../../components/ui';
import { usarHoy } from '../../components/usarHoy';
import { ESCENA_DE_AREA, ESCENAS } from '../../art/ilustraciones';
import { anioDeMetas, diasEntre } from '../../domain/fechas';
import type { Meta } from '../../domain/types';
import { usarApp } from '../../store/usarApp';
import { s } from './Metas.styles';

export const plazo = (limite: string, hoy: string) => {
  const d = diasEntre(hoy, limite);
  return d < 0 ? 'El plazo ya pasó' : d === 0 ? 'Vence hoy' : d === 1 ? 'Falta 1 día' : `Faltan ${d} días`;
};

export function Metas() {
  const nav = useNavigation();
  const metas = usarApp(x => x.metas);
  const abiertas = metas.filter(m => !m.cumplida);
  const cumplidas = metas.filter(m => m.cumplida);
  return (
    <PantallaTab arte="metas" cocodrilo titulo={`Tu ${anioDeMetas()}`} texto="Tus metas grandes, partidas en pasos. Cada paso da 50 XP y cerrar la meta, 200.">
      {!metas.length && <Vacio titulo="¿Qué quieres lograr?" texto="Pon una meta y divídela en pasos que puedas cumplir." />}
      {abiertas.map(m => <Tarjeta key={m.id} m={m} />)}
      <Boton texto="Nueva meta" icono={mdiPlus} onPress={() => nav.navigate('EditorMeta')} />
      {!!cumplidas.length && <T v="seccion">Cumplidas</T>}
      {cumplidas.map(m => <Tarjeta key={m.id} m={m} />)}
    </PantallaTab>
  );
}

function Tarjeta({ m }: { m: Meta }) {
  const nav = useNavigation();
  const { dia } = usarHoy();
  const hechos = m.pasos.filter(p => p.hecho).length;
  return (
    <Pressable accessibilityRole="button" onPress={() => nav.navigate('DetalleMeta', { id: m.id })}
      accessibilityLabel={`${m.titulo}. ${hechos} de ${m.pasos.length} pasos`}>
      <View style={s.meta}>
        <Image source={ESCENAS[ESCENA_DE_AREA[m.area]]} style={s.arte} resizeMode="cover" />
        <LinearGradient colors={['#2447DCF2', '#7A3FC0D9', '#D6337F66']} start={{ x: 0, y: 0.8 }} end={{ x: 1, y: 0.2 }} style={StyleSheet.absoluteFill} />
        <View style={s.metaDentro}>
          <T v="titulo" style={s.claro}>{m.titulo}</T>
          <Barra valor={m.pasos.length ? hechos / m.pasos.length : 0} tono={['#FFF1E4', '#FFF1E4']} alto={10} />
          <T v="fuerte" style={s.claro}>{hechos} de {m.pasos.length} pasos. {m.cumplida ? 'Meta cumplida' : plazo(m.limite, dia)}</T>
        </View>
      </View>
    </Pressable>
  );
}
