import { StyleSheet } from 'react-native';
import { color, SESGO } from '../theme/tokens';
export const s = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 72, paddingLeft: 4 },
  textos: { flex: 1, paddingVertical: 10 },
  hecha: { color: color.suave, textDecorationLine: 'line-through' },
  tramos: { flexDirection: 'row', gap: 3, marginTop: 6, height: 7 },
  tramo: { flex: 1, maxWidth: 30, borderRadius: 2, backgroundColor: color.linea, transform: [{ skewX: '-24deg' }] },
  marca: { width: 50, height: 50, borderRadius: 6, borderWidth: 3, borderColor: color.linea, alignItems: 'center', justifyContent: 'center', transform: [{ skewX: SESGO }] },
  marcaLlena: { borderColor: color.laguna, backgroundColor: color.laguna, boxShadow: '0 0 14px #35E0D466' },
});
