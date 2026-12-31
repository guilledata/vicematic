import { StyleSheet } from 'react-native';
export const s = StyleSheet.create({
  capa: { ...StyleSheet.absoluteFill, zIndex: 40, overflow: 'hidden' },
  franja: { position: 'absolute', top: 0, bottom: 0, left: '-30%', width: '160%' },
  centro: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
