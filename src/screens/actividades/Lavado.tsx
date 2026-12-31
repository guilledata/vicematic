import { LinearGradient } from 'expo-linear-gradient';
import { memo, useEffect } from 'react';
import { Image, View } from 'react-native';
import Animated, { Easing, cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming, type SharedValue } from 'react-native-reanimated';
import { FIGURAS } from '../../art/ilustraciones';
import { usarMenosMovimiento } from '../../components/usarMenosMovimiento';
import { s } from './Lavado.styles';

/**
 * Cómo se mueve la mano de adelante en cada paso. x, y y el vaivén (ax, ay) son
 * fracciones del ancho del lavabo; giro y ag van en grados.
 */
const PASOS = [
  { x: 0, y: 0, giro: -5, ax: 0.035, ay: 0.06, ag: 4 },   // palma con palma
  { x: 0.05, y: 0.03, giro: -21, ax: 0.055, ay: 0.045, ag: 6 },     // sobre el dorso
  { x: 0.03, y: -0.02, giro: -13, ax: 0.03, ay: 0.06, ag: 4 },    // entre los dedos
  { x: -0.02, y: 0.04, giro: -9, ax: 0.03, ay: 0.03, ag: 13 },  // girando sobre el pulgar
] as const;

interface Props { lado: number; paso: number; estado: 'espera' | 'lava' | 'enjuaga'; avance: number }

/**
 * Recorrido de una mano: una elipse que cambia de tamaño y de centro en cada vuelta. Las
 * frecuencias son enteras y sin divisor común, así el ciclo cierra sin salto y no se nota repetido.
 */
function trazo(f: number, fase: number) {
  'worklet';
  const a = f * Math.PI * 2 + fase;
  const talla = 0.78 + 0.22 * Math.sin(a * 3 + 1.1);
  return {
    x: Math.sin(a * 13) * talla + Math.sin(a * 5 + 0.7) * 0.32,
    y: Math.cos(a * 13 + 0.35) * talla + Math.sin(a * 7 + 2.1) * 0.26,
    g: Math.sin(a * 13 + 0.9) * 0.7 + Math.sin(a * 4) * 0.4,
  };
}

/** Dos manos que se tallan distinto en cada paso, con espuma que crece y agua al final. */
export const Lavado = memo(function Lavado({ lado, paso, estado, avance }: Props) {
  const menos = usarMenosMovimiento();
  const talla = useSharedValue(0.5);
  const x = useSharedValue<number>(PASOS[0].x); const y = useSharedValue<number>(PASOS[0].y); const giro = useSharedValue<number>(PASOS[0].giro);
  const ax = useSharedValue<number>(PASOS[0].ax); const ay = useSharedValue<number>(PASOS[0].ay); const ag = useSharedValue<number>(PASOS[0].ag);
  const flujo = useSharedValue(0); const vuelta = useSharedValue(0); const fuerza = useSharedValue(0.3);

  useEffect(() => {
    if (menos) return;
    talla.value = 0;
    talla.value = withRepeat(withTiming(1, { duration: estado === 'lava' ? 360 : 1100, easing: Easing.inOut(Easing.sin) }), -1, true);
    return () => cancelAnimation(talla);
  }, [menos, estado, talla]);
  useEffect(() => {
    const p = PASOS[paso]; const o = { duration: menos ? 0 : 420, easing: Easing.inOut(Easing.cubic) };
    x.value = withTiming(p.x, o); y.value = withTiming(p.y, o); giro.value = withTiming(p.giro, o);
    ax.value = withTiming(p.ax, o); ay.value = withTiming(p.ay, o); ag.value = withTiming(p.ag, o);
  }, [paso, menos, x, y, giro, ax, ay, ag]);
  useEffect(() => {
    if (menos) return;
    flujo.value = withRepeat(withTiming(1, { duration: 2600, easing: Easing.linear }), -1);
    return () => cancelAnimation(flujo);
  }, [menos, flujo]);

  useEffect(() => {
    if (menos) return;
    vuelta.value = 0;
    vuelta.value = withRepeat(withTiming(1, { duration: 12000, easing: Easing.linear }), -1);
    return () => cancelAnimation(vuelta);
  }, [menos, vuelta]);
  useEffect(() => { fuerza.value = menos ? 0 : withTiming(estado === 'lava' ? 1 : 0.3, { duration: 500 }); }, [menos, estado, fuerza]);

  const w = lado * 0.47; const h = w * FIGURAS.palma.r;
  const adelante = useAnimatedStyle(() => {
    const m = trazo(vuelta.value, 0); const k = fuerza.value;
    return { transform: [{ translateX: (x.value + ax.value * m.x * k) * lado }, { translateY: (y.value + ay.value * m.y * k) * lado }, { rotate: `${giro.value + ag.value * m.g * k}deg` }] };
  });
  const atras = useAnimatedStyle(() => {
    // La de atrás contesta con un giro menor y a destiempo.
    const m = trazo(vuelta.value, 2.4); const k = fuerza.value * 0.4;
    return { transform: [{ translateX: -ax.value * m.x * k * lado }, { translateY: -ay.value * m.y * k * lado }, { rotate: `${6 - ag.value * m.g * k}deg` }] };
  });
  const detras = paso === 1 ? FIGURAS.dorso : FIGURAS.palma;
  return (
    <View style={s.caja} pointerEvents="none">
      <Animated.View style={[s.mano, { width: w, height: h, left: lado * 0.285, top: lado * 0.13 }, atras]}>
        <Image source={detras.img} style={{ width: w, height: h, transform: [{ scaleX: paso === 1 ? -1 : 1 }] }} resizeMode="contain" />
      </Animated.View>
      <Animated.View style={[s.mano, { width: w, height: h, left: lado * 0.235, top: lado * 0.16 }, adelante]}>
        <Image source={FIGURAS.dorso.img} style={{ width: w, height: h }} resizeMode="contain" />
      </Animated.View>
      {estado !== 'enjuaga' && ESPUMA.slice(0, estado === 'espera' ? 5 : Math.ceil(6 + avance * (ESPUMA.length - 6))).map((b, i) => <Burbuja key={i} b={b} i={i} t={talla} lado={lado} />)}
      {estado === 'lava' && !menos && [0, 1, 2, 3, 4, 5].map(i => <Pompa key={i} i={i} t={flujo} lado={lado} />)}
      {estado === 'enjuaga' && (<>
        <LinearGradient colors={['#E6FCFF00', '#E6FCFFB3', '#E6FCFFD9', '#E6FCFFB3', '#E6FCFF00']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.chorro} />
        {!menos && Array.from({ length: 12 }, (_, i) => <Gota key={i} i={i} t={flujo} lado={lado} />)}
      </>)}
    </View>
  );
});

/** Espuma alrededor del contacto entre las manos: posición y tamaño en fracciones. */
const ESPUMA = Array.from({ length: 26 }, (_, i) => {
  const a = i * 2.4; const r = 0.08 + ((i * 37) % 26) / 100;
  return { x: 0.5 + Math.cos(a) * r, y: 0.5 + Math.sin(a) * r * 0.9, d: 0.045 + ((i * 13) % 7) / 100 };
});
function Burbuja({ b, i, t, lado }: { b: (typeof ESPUMA)[number]; i: number; t: SharedValue<number>; lado: number }) {
  const d = b.d * lado; const signo = i % 2 ? 1 : -1;
  const e = useAnimatedStyle(() => ({ transform: [{ translateY: signo * (t.value - 0.5) * lado * 0.05 }, { scale: 0.9 + (signo > 0 ? t.value : 1 - t.value) * 0.22 }] }));
  return <Animated.View style={[s.burbuja, { width: d, height: d, borderRadius: d / 2, left: b.x * lado - d / 2, top: b.y * lado - d / 2 }, e]}><View style={s.brillo} /></Animated.View>;
}
function Pompa({ i, t, lado }: { i: number; t: SharedValue<number>; lado: number }) {
  const d = lado * (0.04 + (i % 3) * 0.018);
  const e = useAnimatedStyle(() => {
    const p = (t.value + i / 6) % 1;
    return { opacity: interpolate(p, [0, 0.15, 0.8, 1], [0, 0.9, 0.7, 0]), transform: [{ translateY: -p * lado * 0.6 }, { translateX: Math.sin(p * 7 + i) * lado * 0.05 }, { scale: 0.6 + p * 0.6 }] };
  });
  return <Animated.View style={[s.burbuja, { backgroundColor: '#FFFFFF40', width: d, height: d, borderRadius: d / 2, left: lado * (0.2 + i * 0.115), top: lado * 0.62 }, e]}><View style={s.brillo} /></Animated.View>;
}
function Gota({ i, t, lado }: { i: number; t: SharedValue<number>; lado: number }) {
  const e = useAnimatedStyle(() => { const p = (t.value * 3 + i * 0.29) % 1; return { opacity: 1 - p * 0.6, transform: [{ translateY: p * lado }] }; });
  return <Animated.View style={[{ position: 'absolute', top: -20, left: lado * (0.35 + ((i * 7) % 12) * 0.026), width: 4, height: lado * 0.11, borderRadius: 3, backgroundColor: '#FFFFFFB0' }, e]} />;
}
