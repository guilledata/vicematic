import { Pressable, View } from 'react-native';
import { Icono, T } from '../../components/ui';
import { ANIMOS } from '../../data/diario';
import type { Animo } from '../../domain/types';
import { color } from '../../theme/tokens';
import { s } from './Diario.styles';

export function SelectorAnimo({ valor, onCambio }: { valor: Animo | null; onCambio: (a: Animo) => void }) {
  return (
    <View style={s.animos} accessibilityRole="radiogroup">
      {ANIMOS.map(a => (
        <Pressable key={a.id} accessibilityRole="radio" accessibilityState={{ checked: valor === a.id }} aria-checked={valor === a.id} accessibilityLabel={a.nombre}
          onPress={() => onCambio(a.id)} style={[s.animo, valor === a.id && s.animoActivo]}>
          <Icono d={a.icono} t={42} c={!valor || valor === a.id ? a.color : color.linea} />
          <T v="nota" style={valor === a.id && { color: color.tinta }}>{a.nombre}</T>
        </Pressable>
      ))}
    </View>
  );
}
