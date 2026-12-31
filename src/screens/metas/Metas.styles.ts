import { StyleSheet } from 'react-native';
import { color } from '../../theme/tokens';
export const s = StyleSheet.create({
  meta: { borderRadius: 8, overflow: 'hidden', minHeight: 150, justifyContent: 'flex-end' },
  arte: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  metaDentro: { padding: 16, gap: 8 },
  claro: { color: color.tinta, textShadowColor: '#07080F99', textShadowRadius: 6, textShadowOffset: { width: 0, height: 1 } },
  paso: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 60 },
  casilla: { width: 34, height: 34, borderRadius: 5, borderWidth: 3, borderColor: color.linea, alignItems: 'center', justifyContent: 'center', transform: [{ skewX: '-9deg' }] },
  casillaLlena: { backgroundColor: color.laguna, borderColor: color.laguna },
  tachado: { color: color.suave, textDecorationLine: 'line-through' },
  pasoEdicion: { flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
});
