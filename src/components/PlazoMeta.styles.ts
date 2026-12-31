import { StyleSheet } from 'react-native';
import { color } from '../theme/tokens';

export const s = StyleSheet.create({
  caja: { gap: 12 },
  calendario: { backgroundColor: color.panel, borderRadius: 16, padding: 10, gap: 2 },
  arriba: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  hueco: { width: 48, height: 48 },
  semana: { flexDirection: 'row' },
  celda: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  dia: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' },
  hoy: { borderColor: color.linea },
  elegido: { backgroundColor: '#B02A78', borderColor: '#B02A78' },
  pasado: { color: '#75698F' },
});
