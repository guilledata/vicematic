import { StyleSheet } from 'react-native';
import { color, fuente, neon } from '../theme/tokens';
export const s = StyleSheet.create({
  letrero: { flexDirection: 'row', alignItems: 'center', backgroundColor: color.panel, borderRadius: 22, borderWidth: 1, borderColor: '#FFFFFF1F', paddingLeft: 20, paddingRight: 14, paddingVertical: 16, overflow: 'hidden' },
  textos: { flex: 1, gap: 2 },
  chico: { fontFamily: fuente.neon, fontSize: 32, lineHeight: 43, color: '#FFD6EC', textShadowColor: neon.rosa, textShadowRadius: 12, textShadowOffset: { width: 0, height: 0 }, paddingHorizontal: 8 },
  grande: { fontFamily: fuente.neon, fontSize: 58, lineHeight: 77, color: '#FFD6EC', textShadowColor: neon.rosa, textShadowRadius: 18, textShadowOffset: { width: 0, height: 0 }, paddingHorizontal: 8 },
  lineas: { gap: 6, marginTop: 6 },
  linea: { height: 2, borderRadius: 2, backgroundColor: '#8FA0FF', boxShadow: `0 0 8px ${neon.azul}, 0 0 14px ${neon.azul}` },
});
