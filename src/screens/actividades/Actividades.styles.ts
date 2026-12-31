import { StyleSheet } from 'react-native';
import { color, fuente } from '../../theme/tokens';
export const s = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: color.noche },
  capa: { flex: 1, paddingHorizontal: 20, width: '100%', maxWidth: 560, alignSelf: 'center' },
  pie: { paddingHorizontal: 20, paddingTop: 12, width: '100%', maxWidth: 560, alignSelf: 'center' },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  sol: { width: 230, height: 230, borderRadius: 115, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  halo: { position: 'absolute', width: 230, height: 230, borderRadius: 115, backgroundColor: '#F0609F' },
  numero: { fontFamily: fuente.titular, fontSize: 130, lineHeight: 156, paddingHorizontal: 12, color: color.tinta, textAlign: 'center' },
  guia: { fontFamily: fuente.titular, fontSize: 48, lineHeight: 58, paddingHorizontal: 5, color: color.tinta, textAlign: 'center' },
  pista: { width: 64, height: 300, borderRadius: 8, backgroundColor: color.panelAlto, overflow: 'hidden', transform: [{ skewX: '-9deg' }], justifyContent: 'flex-end' },
  lavabo: { width: '100%', maxWidth: 360, aspectRatio: 1, borderRadius: 180, overflow: 'hidden', backgroundColor: '#1C8C9C' },
  germen: { position: 'absolute', width: 50, height: 50, marginLeft: -25, marginTop: -25 },
});
