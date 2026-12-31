import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming, type SharedValue } from 'react-native-reanimated';
import { Simbolo } from '../art/Marca';
import { color, degradado } from '../theme/tokens';
import { s } from './Cortina.styles';
import { CUBRE, SALE, usarViaje } from './viaje';

/** Dos franjas inclinadas cruzan la pantalla y el VI+ aparece mientras cambia lo de atrás. */
export function Cortina() {
  const clave = usarViaje(x => x.clave);
  const [activa, setActiva] = useState(0);
  useEffect(() => {
    if (!clave) return;
    const t = setTimeout(() => setActiva(clave), CUBRE + SALE + 140);
    return () => clearTimeout(t);
  }, [clave]);
  return clave && activa !== clave ? <Cruce key={clave} /> : null;
}

function Cruce() {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withSequence(
      withTiming(1, { duration: CUBRE, easing: Easing.out(Easing.cubic) }),
      withDelay(70, withTiming(2, { duration: SALE, easing: Easing.in(Easing.cubic) })));
  }, [p]);
  const eSimbolo = useAnimatedStyle(() => ({
    opacity: interpolate(p.value, [0.3, 0.9, 1.1, 1.6], [0, 1, 1, 0]),
    transform: [{ scale: interpolate(p.value, [0, 1, 2], [0.5, 1, 1.7]) }],
  }));
  return (
    <View style={s.capa} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
      <Franja p={p} adelanto={0} colores={[color.noche, color.noche]} />
      <Franja p={p} adelanto={0.14} colores={degradado.marca} />
      <Animated.View style={[s.centro, eSimbolo]}><Simbolo ancho={170} claro /></Animated.View>
    </View>
  );
}

function Franja({ p, adelanto, colores }: { p: SharedValue<number>; adelanto: number; colores: readonly [string, string, ...string[]] }) {
  const e = useAnimatedStyle(() => ({
    transform: [{ translateX: `${interpolate(p.value, [adelanto, 1, 2 - adelanto], [112, 0, -112], 'clamp')}%` }, { skewX: '-9deg' }],
  }));
  return <Animated.View style={[s.franja, e]}><LinearGradient colors={colores} start={{ x: 0.1, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ flex: 1 }} /></Animated.View>;
}
