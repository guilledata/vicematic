import { Linking, View } from 'react-native';
import { Boton, Pantalla, T } from '../../components/ui';
import { PRIVACIDAD, URL_PRIVACIDAD } from '../../data/legal';

export function Privacidad() {
  return (
    <Pantalla titulo="Privacidad y créditos">
      {PRIVACIDAD.map(([t, x]) => <View key={t} style={{ gap: 4 }}><T v="fuerte">{t}</T><T>{x}</T></View>)}
      <Boton tipo="suave" texto="Leer la política en la web" onPress={() => { Linking.openURL(URL_PRIVACIDAD).catch(() => {}); }} />
      <T v="fuerte">Créditos</T>
      <T>Proyecto de Winkloud. Ilustraciones creadas con ayuda de inteligencia artificial. Sonido y textos originales. Íconos: Material Design Icons (Apache 2.0). Tipografías: Sofia Sans y Ms Madi (SIL Open Font License).</T>
    </Pantalla>
  );
}
