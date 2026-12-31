import { StyleSheet } from 'react-native';
import { color, fuente } from '../../theme/tokens';
export const s = StyleSheet.create({
  reloj: { fontFamily: fuente.titular, paddingHorizontal: 6, color: color.tinta },
  panel: { borderRadius: 22, borderWidth: 1, borderColor: '#35E0D466', overflow: 'hidden', padding: 18, gap: 16 },
  balance: { gap: 14 },
  balanceFila: { gap: 6 },
  entre: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  reto: { backgroundColor: color.panelAlto, borderRadius: 22, overflow: 'hidden' },
  retoArte: { height: 150, justifyContent: 'flex-end', padding: 18 },
  retoImagen: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  retoTexto: { padding: 18, paddingTop: 8, gap: 12 },
  acciones: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
