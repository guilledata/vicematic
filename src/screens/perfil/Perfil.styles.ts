import { StyleSheet } from 'react-native';
import { color, fuente } from '../../theme/tokens';
export const s = StyleSheet.create({
  stat: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 58 },
  numero: { fontFamily: fuente.titular, fontSize: 32, lineHeight: 39, paddingRight: 3, marginRight: -3, color: color.tinta, minWidth: 44, textAlign: 'right' },
  semana: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, height: 132 },
  dia: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  columna: { width: '100%', maxWidth: 42, borderRadius: 4, transform: [{ skewX: '-9deg' }] },
  logros: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 22 },
  logro: { width: '33.33%', alignItems: 'center', gap: 6, paddingHorizontal: 4 },
  logroTexto: { textAlign: 'center', fontSize: 15, lineHeight: 18 },
  medalla: { width: 78, height: 84, alignItems: 'center', justifyContent: 'center' },
  totales: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 14 },
  total: { width: '50%' },
});
