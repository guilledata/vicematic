import { StyleSheet } from 'react-native';
import { color, fuente, neon } from '../../theme/tokens';
export const s = StyleSheet.create({
  entrada: { flexDirection: 'row', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.linea },
  animos: { flexDirection: 'row', justifyContent: 'space-between' },
  animo: { alignItems: 'center', gap: 4, minWidth: 58, paddingVertical: 8, borderRadius: 8 },
  animoActivo: { backgroundColor: color.panelAlto },
  neon: { flexDirection: 'row' },
  neonTexto: { fontFamily: fuente.neon, fontSize: 46, lineHeight: 61, color: '#FFD6EC', textShadowColor: neon.rosa, textShadowRadius: 16, textShadowOffset: { width: 0, height: 0 } },
  invitacion: { borderRadius: 22, borderWidth: 1, borderColor: '#FF3D9A66', overflow: 'hidden', padding: 18, gap: 12 },
  burbuja: { maxWidth: '86%', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12 },
  pregunta: { alignSelf: 'flex-start', backgroundColor: color.panelAlto, borderBottomLeftRadius: 2 },
  respuesta: { alignSelf: 'flex-end', backgroundColor: '#F7A3C8', borderBottomRightRadius: 2 },
  ayuda: { backgroundColor: '#4A1836', borderRadius: 8, padding: 16, gap: 10 },
});
