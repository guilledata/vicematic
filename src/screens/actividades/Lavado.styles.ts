import { StyleSheet } from 'react-native';
export const s = StyleSheet.create({
  caja: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  mano: { position: 'absolute', transformOrigin: '50% 85%' },
  burbuja: { position: 'absolute', backgroundColor: '#FFFFFFB0', borderWidth: 1.5, borderColor: '#FFFFFF' },
  brillo: { position: 'absolute', left: '22%', top: '18%', width: '26%', height: '26%', borderRadius: 20, backgroundColor: '#FFFFFF' },
  chorro: { position: 'absolute', top: 0, width: '34%', left: '33%', height: '100%' },
});
