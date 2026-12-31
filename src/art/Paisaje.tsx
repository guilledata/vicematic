import { LinearGradient } from 'expo-linear-gradient';
import { memo, useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import Animated, {
  Easing, cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSpring, withTiming, type SharedValue,
} from 'react-native-reanimated';
import { usarMenosMovimiento } from '../components/usarMenosMovimiento';
import type { Momento } from '../domain/fechas';
import { color } from '../theme/tokens';
import { FIGURAS, PAISAJES } from './ilustraciones';
import { s } from './Paisaje.styles';

interface Props {
  momento: Momento; /** Sin alto, llena a su contenedor. */ alto?: number; desplazo?: SharedValue<number>;
  /** Portada: cocodrilo y hojas en primer plano. */ portada?: boolean; quieta?: boolean;
}

/**
 * Paisaje en cuatro planos: cielo, sol o luna, ciudad lejana y primer plano. Al bajar, el primer
 * plano sube más rápido que la ciudad y el sol se esconde detrás de ella. Cada plano es más
 * grande que la ventana, así que su borde nunca queda a la vista.
 */
function PaisajeBase({ momento, alto, desplazo, portada, quieta }: Props) {
  const menos = usarMenosMovimiento() || !!quieta;
  const p = PAISAJES[momento];
  const [c, setC] = useState({ w: 0, h: 0 });
  const vaiven = useSharedValue(0.5);
  const entrada = useSharedValue(menos ? 1 : 0);
  const cero = useSharedValue(0);
  const y = desplazo ?? cero;

  useEffect(() => {
    if (menos) { cancelAnimation(vaiven); vaiven.value = 0.5; entrada.value = 1; return; }
    vaiven.value = 0;
    vaiven.value = withRepeat(withTiming(1, { duration: 9000, easing: Easing.inOut(Easing.sin) }), -1, true);
    entrada.value = withDelay(120, withSpring(1, { damping: 17, stiffness: 90 }));
    return () => cancelAnimation(vaiven);
  }, [menos, vaiven, entrada]);

  const iw = Math.max(c.w, c.h / 1.5) * 1.12; const ih = iw * 1.5; const u = iw / 1024;
  const sobraX = (iw - c.w) / 2; const sobraY = ih - c.h;
  // Con alto fijo, el horizonte queda a media ventana; a pantalla completa, el paisaje va centrado.
  const arriba = alto ? Math.max(0, Math.min(sobraY, p.horizonte * u - alto * 0.56)) : sobraY * 0.5;
  const dx = Math.min(16, sobraX);
  const base = { left: -sobraX, top: -arriba, width: iw } as const;

  const eCielo = usePlano(vaiven, y, dx * 0.2, -0.04, menos);
  const eAstro = usePlano(vaiven, y, dx * 0.3, -0.08, menos);
  const eCiudad = usePlano(vaiven, y, dx * 0.45, -0.36, menos);
  const eFrente = usePlano(vaiven, y, dx, -0.5, menos);
  const eCroc = useAnimatedStyle(() => ({
    transform: [{ translateX: (1 - entrada.value) * 320 }, { scaleY: interpolate(vaiven.value, [0, 0.25, 0.5, 0.75, 1], [1, 1.02, 1, 1.02, 1]) }],
  }));
  const eIzq = useAnimatedStyle(() => ({ transform: [{ rotate: `${interpolate(vaiven.value, [0, 1], [-2.5, 2.5])}deg` }] }));
  const eDer = useAnimatedStyle(() => ({ transform: [{ rotate: `${interpolate(vaiven.value, [0, 1], [2, -3])}deg` }] }));

  const hoja = Math.min(c.w * 0.46, 210); const croc = Math.min(c.w * 0.98, 460); const r = p.astro.r * u;
  return (
    <View style={[s.caja, { height: alto ?? '100%', backgroundColor: color.noche }]} onLayout={e => setC({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
      accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden pointerEvents="none">
      {c.w > 0 && (<>
        <Animated.View style={[s.capa, base, eCielo]}><Image source={p.cielo} style={{ width: iw, height: (p.horizonte + 60) * u }} resizeMode="stretch" /></Animated.View>
        <Animated.View style={[s.capa, { left: p.astro.x * u - sobraX - r, top: p.astro.y * u - arriba - r }, eAstro]}><Astro r={r} luna={p.astro.luna} /></Animated.View>
        <Animated.View style={[s.capa, base, { top: p.techo * u - arriba }, eCiudad]}><Image source={p.ciudad} style={{ width: iw, height: (p.horizonte + 2 - p.techo) * u }} resizeMode="stretch" /></Animated.View>
        <Animated.View style={[s.capa, base, eFrente]}><Image source={p.frente} style={{ width: iw, height: ih }} resizeMode="stretch" /></Animated.View>
        <LinearGradient colors={['#1A0B3A99', '#1A0B3A3D', '#1A0B3A66']} locations={[0, 0.45, 1]} style={s.tinte} />
        {portada && (<>
          <Animated.View style={[s.capa, { width: croc, height: croc * FIGURAS.cocodrilo.r, left: (c.w - croc) / 2, bottom: c.h * 0.19, transformOrigin: 'bottom' }, eCroc]}>
            <Image source={FIGURAS.cocodrilo.img} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
          </Animated.View>
          <Animated.View style={[s.hojaIzq, eIzq]}><Hoja t={hoja} giro={[{ scaleY: -1 }]} /></Animated.View>
          <Animated.View style={[s.hojaDer, eDer]}><Hoja t={hoja * 0.86} giro={[{ scaleX: -1 }, { scaleY: -1 }]} /></Animated.View>
        </>)}
      </>)}
    </View>
  );
}
export const Paisaje = memo(PaisajeBase);

/** Cuánto se mueve un plano con el vaivén lateral y con el dedo. Al jalar hacia abajo todos van juntos. */
function usePlano(vaiven: SharedValue<number>, y: SharedValue<number>, dx: number, ritmo: number, menos: boolean) {
  return useAnimatedStyle(() => ({
    transform: menos ? [] : [
      { translateX: interpolate(vaiven.value, [0, 1], [-dx, dx]) },
      { translateY: y.value > 0 ? Math.min(y.value, 420) * ritmo : Math.min(24, -y.value * 0.25) },
    ],
  }));
}

/** Sol o luna con su resplandor. */
const Astro = memo(function Astro({ r, luna }: { r: number; luna?: boolean }) {
  const tono = luna ? '#C9C2FF' : '#FFC36B';
  return (
    <View style={{ width: r * 2, height: r * 2 }}>
      {[2.1, 1.65, 1.3].map(k => <View key={k} style={[s.capa, { width: r * 2 * k, height: r * 2 * k, left: r * (1 - k), top: r * (1 - k), borderRadius: r * k, backgroundColor: tono, opacity: 0.13 }]} />)}
      <LinearGradient colors={luna ? ['#FFFFFF', '#D9D2FF', '#A99BEA'] : ['#FFF6B8', '#FFDF7E', '#FF9E5C']} style={{ flex: 1, borderRadius: r }} />
    </View>
  );
});

function Hoja({ t, giro }: { t: number; giro: ({ scaleX: number } | { scaleY: number })[] }) {
  return <Image source={FIGURAS.hojas.img} style={{ width: t, height: t * FIGURAS.hojas.r, transform: giro }} resizeMode="contain" />;
}
