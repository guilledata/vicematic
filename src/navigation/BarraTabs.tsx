import { mdiAccount, mdiBookOpenPageVariant, mdiBullseyeArrow, mdiGamepadVariant, mdiWeatherSunset } from '../art/iconos';
import type { MaterialTopTabBarProps } from '@react-navigation/material-top-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icono, T } from '../components/ui';
import { toqueSuave } from '../services/toque';
import { color, degradado } from '../theme/tokens';
import { s } from './BarraTabs.styles';

const ICONOS: Record<string, string> = {
  Hoy: mdiWeatherSunset, Metas: mdiBullseyeArrow, Perfil: mdiAccount, Diario: mdiBookOpenPageVariant, Partida: mdiGamepadVariant,
};
export function BarraTabs({ state, navigation }: MaterialTopTabBarProps) {
  const borde = useSafeAreaInsets();
  return (
    <View style={[s.barra, { paddingBottom: Math.max(8, borde.bottom) }]} accessibilityRole="tablist">
      {state.routes.map((r, i) => {
        const activa = state.index === i;
        return (
          <Pressable key={r.key} style={s.tab} accessibilityRole="tab" accessibilityLabel={r.name} accessibilityState={{ selected: activa }} aria-selected={activa}
            onPress={() => {
              const ev = navigation.emit({ type: 'tabPress', target: r.key, canPreventDefault: true });
              if (!activa && !ev.defaultPrevented) { toqueSuave(); navigation.navigate(r.name); }
            }}>
            <View style={[s.placa, activa && s.placaActiva]}>
              {activa && <LinearGradient colors={degradado.accion} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />}
              <View style={s.icono}><Icono d={ICONOS[r.name]} t={25} c={activa ? color.tinta : color.suave} /></View>
            </View>
            <T v="nota" maxFontSizeMultiplier={1.2} style={{ fontSize: 13, color: activa ? color.tinta : color.suave }}>{r.name}</T>
          </Pressable>
        );
      })}
    </View>
  );
}
