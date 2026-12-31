import { StyleSheet } from 'react-native';
import { color } from '../../theme/tokens';
export const s = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: color.noche },
  portada: { flex: 1, paddingHorizontal: 24, width: '100%', maxWidth: 560, alignSelf: 'center' },
  velo: { ...StyleSheet.absoluteFill },
  pie: { gap: 14, marginTop: 'auto' },
  hoja: { flex: 1, backgroundColor: color.fondo },
  cuerpo: { paddingHorizontal: 20, paddingBottom: 24, gap: 18, width: '100%', maxWidth: 560, alignSelf: 'center' },
  tramos: { flexDirection: 'row', gap: 6, paddingHorizontal: 20, width: '100%', maxWidth: 560, alignSelf: 'center' },
  tramo: { flex: 1, height: 8, borderRadius: 2, backgroundColor: color.linea, transform: [{ skewX: '-24deg' }] },
  pasoFila: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pasoNumero: { color: color.coral, minWidth: 26 },
  acciones: { flexDirection: 'row', gap: 12, paddingHorizontal: 20, paddingTop: 12, width: '100%', maxWidth: 560, alignSelf: 'center' },
});
