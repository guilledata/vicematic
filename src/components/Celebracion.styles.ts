import { StyleSheet } from 'react-native';
import { color, fuente } from '../theme/tokens';
export const s = StyleSheet.create({
  capa: { ...StyleSheet.absoluteFill, zIndex: 50, overflow: 'hidden', backgroundColor: color.noche },
  toque: { flex: 1, justifyContent: 'center' },
  rayos: { position: 'absolute', opacity: 0.16 },
  cuadro: { alignSelf: 'center', width: '118%', overflow: 'hidden', borderTopWidth: 5, borderBottomWidth: 5, borderColor: color.tinta, transform: [{ rotate: '-6deg' }] },
  recta: { position: 'absolute', transform: [{ rotate: '6deg' }] },
  croc: { position: 'absolute' },
  textos: { paddingHorizontal: 24, width: '100%', maxWidth: 560, alignSelf: 'center', marginTop: -26 },
  palabraCaja: { overflow: 'hidden', paddingRight: 10 },
  palabra: { fontFamily: fuente.titular, color: color.tinta },
  titulo: { fontFamily: fuente.fuerte, fontSize: 19, lineHeight: 25, color: color.tinta, marginTop: 6 },
  premio: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 16 },
  xp: { fontFamily: fuente.titular, fontSize: 44, lineHeight: 53, paddingHorizontal: 4, color: color.tinta },
  extras: { gap: 10, marginTop: 14 },
  linea: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  sello: { position: 'absolute', right: 20 },
  esquirla: { position: 'absolute', width: 12, height: 22, borderRadius: 2 },
});
