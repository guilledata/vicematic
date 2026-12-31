import { StyleSheet } from 'react-native';
import { color, neon, CONTRA_SESGO, SESGO } from '../theme/tokens';
export const s = StyleSheet.create({
  barra: { flexDirection: 'row', justifyContent: 'center', backgroundColor: color.noche, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#FF3D9A40' },
  tab: { flex: 1, maxWidth: 128, alignItems: 'center', gap: 2, minHeight: 52 },
  placa: { width: 54, height: 32, borderRadius: 5, overflow: 'hidden', transform: [{ skewX: SESGO }], alignItems: 'center', justifyContent: 'center' },
  placaActiva: { boxShadow: `0 0 14px ${neon.rosa}80` },
  icono: { transform: [{ skewX: CONTRA_SESGO }] },
});
