import { StyleSheet } from 'react-native';
import { color, espacio } from '../../theme/tokens';
export const s = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: color.fondo },
  velo: { position: 'absolute', top: 0, left: 0, right: 0, height: 190 },
  contenido: { width: '100%', maxWidth: 640, alignSelf: 'center' },
  portada: { height: 372, paddingHorizontal: espacio.l, justifyContent: 'space-between' },
  arriba: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  racha: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 48 },
  hoja: { backgroundColor: color.fondo, paddingHorizontal: espacio.l, paddingTop: 20, gap: espacio.xl },
  nivel: { gap: 8 },
  nivelFila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 },
  bloque: { gap: 2 },
  bloqueTitulo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  acciones: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actividades: { gap: 12, paddingRight: espacio.l, paddingVertical: 10 },
  actividad: { width: 190, height: 136, borderRadius: 16, overflow: 'hidden', justifyContent: 'flex-end', padding: 12 },
  actividadArte: { position: 'absolute', right: 0, top: 0, width: 204, height: 136 },
  sugerencia: { backgroundColor: color.panelAlto, borderRadius: 8, padding: espacio.l, gap: 12 },
  sugFila: { flexDirection: 'row', gap: 12, alignItems: 'center' },
});
