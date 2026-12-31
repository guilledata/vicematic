import { create } from 'zustand';
import { AccessibilityInfo } from 'react-native';
import { usarApp } from '../store/usarApp';

/** Milisegundos que tarda la cortina en cubrir y en salir. */
export const CUBRE = 190; export const SALE = 250;
export const usarViaje = create<{ clave: number }>(() => ({ clave: 0 }));

let ocupado = false; let menosSistema = false;
AccessibilityInfo.isReduceMotionEnabled().then(v => { menosSistema = v; }).catch(() => {});
AccessibilityInfo.addEventListener('reduceMotionChanged', v => { menosSistema = v; });

/** Cambia de pantalla detrás de la cortina con el símbolo. Sin movimiento, cambia directo. */
export function viajar(ir: () => void) {
  if (menosSistema || usarApp.getState().ajustes.menosMovimiento) return ir();
  if (ocupado) return;
  ocupado = true;
  usarViaje.setState(s => ({ clave: s.clave + 1 }));
  setTimeout(() => { ir(); ocupado = false; }, CUBRE + 20);
}
