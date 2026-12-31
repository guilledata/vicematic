import { StyleSheet } from 'react-native';
import { color, fuente } from '../../theme/tokens';
export const s = StyleSheet.create({
  caja: { alignSelf: 'center', alignItems: 'center', justifyContent: 'center' },
  capa: { ...StyleSheet.absoluteFill },
  centro: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  valor: { fontFamily: fuente.titular, paddingHorizontal: 4, color: color.tinta, textAlign: 'center' },
  fila: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16 },
});
