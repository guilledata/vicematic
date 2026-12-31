import { useNavigation } from '@react-navigation/native';
import { View } from 'react-native';
import { Boton, T } from '../../components/ui';
import { s } from './Diario.styles';

export function AvisoAyuda() {
  const nav = useNavigation();
  return (
    <View style={s.ayuda} accessibilityLiveRegion="polite">
      <T v="fuerte">Lo que sientes importa y no tienes que cargarlo a solas.</T>
      <T>Hay personas preparadas para escucharte ahora mismo.</T>
      <Boton texto="Ver a quién llamar" onPress={() => nav.navigate('Ayuda')} />
    </View>
  );
}
