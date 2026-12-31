import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  Easing, Extrapolation, cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming, type SharedValue,
} from 'react-native-reanimated';
import { ESCENAS, FIGURAS, type EscenaId } from '../art/ilustraciones';
import { color } from '../theme/tokens';
import { usarMenosMovimiento } from './usarMenosMovimiento';

/** Ilustración de encabezado: se queda atrás al bajar y se acerca al jalar. */
export function EncabezadoArte({ arte, alto, desplazo, cocodrilo }: { arte: EscenaId; alto: number; /** Acostado a la derecha, sobre el suelo de la escena. */ cocodrilo?: boolean; desplazo: SharedValue<number> }) {
  const menos = usarMenosMovimiento();
  const [w, setW] = useState(0);
  const vaiven = useSharedValue(0.5);
  useEffect(() => {
    if (menos) { cancelAnimation(vaiven); vaiven.value = 0.5; return; }
    vaiven.value = withRepeat(withTiming(1, { duration: 10000, easing: Easing.inOut(Easing.sin) }), -1, true);
    return () => cancelAnimation(vaiven);
  }, [menos, vaiven]);
  const iw = Math.max(w * 1.08, alto * 1.5 * 1.04); const ih = iw / 1.5;
  const sobra = iw - w; const dx = Math.min(12, sobra * 0.2);
  // El sujeto está a la derecha: se muestra ese lado y el paseo cabe en lo que sobra.
  const izquierda = -sobra + dx;
  const e = useAnimatedStyle(() => ({
    transform: menos ? [] : [
      { translateX: interpolate(vaiven.value, [0, 1], [-dx, dx]) },
      { translateY: interpolate(y(desplazo.value), [0, alto], [0, alto * 0.42], Extrapolation.CLAMP) },
      { scale: interpolate(desplazo.value, [-160, 0], [1.35, 1], Extrapolation.CLAMP) },
    ],
  }));
  const croc = Math.min(w - 196, 300);
  const eCroc = useAnimatedStyle(() => ({
    transformOrigin: 'bottom',
    transform: menos ? [] : [{ translateY: y(desplazo.value) * 0.18 }, { scaleY: interpolate(vaiven.value, [0, 0.25, 0.5, 0.75, 1], [1, 1.025, 1, 1.025, 1]) }],
  }));
  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: alto, overflow: 'hidden' }} onLayout={ev => setW(ev.nativeEvent.layout.width)}
      accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden pointerEvents="none">
      {w > 0 && (
        <Animated.View style={[{ position: 'absolute', left: izquierda, top: 0, width: iw, height: ih }, e]}>
          <Image source={ESCENAS[arte]} style={{ width: iw, height: ih }} resizeMode="cover" />
        </Animated.View>
      )}
      <LinearGradient colors={['#0B0C1800', '#0B0C1866', color.fondo]} locations={[0.25, 0.62, 1]} style={StyleSheet.absoluteFill} />
      {cocodrilo && w > 0 && (
        <Animated.View style={[{ position: 'absolute', right: 10, bottom: alto * 0.27, width: croc, height: croc * FIGURAS.cocodrilo.r }, eCroc]}>
          <Image source={FIGURAS.cocodrilo.img} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
        </Animated.View>
      )}
    </View>
  );
}
const y = (v: number) => { 'worklet'; return Math.max(0, v); };
