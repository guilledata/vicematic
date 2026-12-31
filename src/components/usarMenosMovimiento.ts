import { useReducedMotion } from 'react-native-reanimated';
import { usarApp } from '../store/usarApp';

/** Respeta tanto el ajuste del sistema como el de la app. */
export function usarMenosMovimiento() {
  const sistema = useReducedMotion();
  return usarApp(s => s.ajustes.menosMovimiento) || sistema;
}
