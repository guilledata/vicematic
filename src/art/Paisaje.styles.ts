import { StyleSheet } from 'react-native';
export const s = StyleSheet.create({
  caja: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  tinte: { ...StyleSheet.absoluteFill },
  capa: { position: 'absolute' },
  hojaIzq: { position: 'absolute', left: -26, bottom: -26, transformOrigin: 'left bottom' },
  hojaDer: { position: 'absolute', right: -26, bottom: -26, transformOrigin: 'right bottom' },
});
