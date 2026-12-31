import { mdiMinus, mdiPlus } from '../art/iconos';
import { View } from 'react-native';
import { color } from '../theme/tokens';
import { IconoBoton, T } from './ui';

export function Contador({ etiqueta, valor, min = 0, max = 999, onCambio, sufijo = '' }: { etiqueta: string; valor: number; min?: number; max?: number; onCambio: (n: number) => void; sufijo?: string }) {
  return (
    <View style={{ gap: 4 }}>
      <T v="nota">{etiqueta}</T>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <IconoBoton d={mdiMinus} etiqueta={`Menos, ${etiqueta}`} c={valor <= min ? color.linea : color.durazno} onPress={() => onCambio(Math.max(min, valor - 1))} />
        <T v="seccion" style={{ minWidth: 44, textAlign: 'center' }} accessibilityLiveRegion="polite">{valor}{sufijo}</T>
        <IconoBoton d={mdiPlus} etiqueta={`Más, ${etiqueta}`} c={valor >= max ? color.linea : color.durazno} onPress={() => onCambio(Math.min(max, valor + 1))} />
      </View>
    </View>
  );
}
