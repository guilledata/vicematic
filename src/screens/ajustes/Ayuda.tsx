import { mdiPhone } from '../../art/iconos';
import { Linking, View } from 'react-native';
import { Boton, Pantalla, T } from '../../components/ui';

const LINEAS = [
  { t: 'Línea de la Vida', n: '800 911 2000', x: 'México. Gratis, las 24 horas, todos los días.' },
  { t: 'SAPTEL', n: '55 5259 8121', x: 'México. Las 24 horas, todos los días.' },
  { t: 'Emergencias', n: '911', x: 'Si tú o alguien está en peligro ahora.' },
];
export function Ayuda() {
  return (
    <Pantalla titulo="Hablar con alguien">
      <T>Si la estás pasando mal, llamar es un buen primer paso. No necesitas tener las palabras correctas.</T>
      {LINEAS.map(l => (
        <View key={l.n} style={{ gap: 8 }}>
          <T v="seccion">{l.t}</T><T>{l.x}</T>
          <Boton icono={mdiPhone} texto={`Llamar al ${l.n}`} onPress={() => { Linking.openURL(`tel:${l.n.replace(/ /g, '')}`).catch(() => {}); }} />
        </View>
      ))}
      <T v="fuerte">¿Estás en otro país?</T>
      <T>Busca la línea de tu país en findahelpline.com.</T>
      <Boton tipo="suave" texto="Buscar por país" onPress={() => { Linking.openURL('https://findahelpline.com').catch(() => {}); }} />
    </Pantalla>
  );
}
