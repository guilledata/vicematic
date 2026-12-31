import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo, Image, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing, FadeIn, FadeInLeft, FadeOut, interpolate, useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming, type SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { ESCENA_DE_AREA, ESCENAS, FIGURAS } from '../art/ilustraciones';
import { Simbolo } from '../art/Marca';
import { areaDe } from '../data/areas';
import { LOGROS } from '../data/logros';
import { nivelDe, rangoDe } from '../domain/progreso';
import { toqueLogro } from '../services/toque';
import { usarApp, xpTotal } from '../store/usarApp';
import { color, degradado } from '../theme/tokens';
import { s } from './Celebracion.styles';
import { Barra, Placa, T } from './ui';
import { usarMenosMovimiento } from './usarMenosMovimiento';

const RAYOS = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2; const b = a + Math.PI / 14;
  return `M500 500L${500 + Math.cos(a) * 700} ${500 + Math.sin(a) * 700}L${500 + Math.cos(b) * 700} ${500 + Math.sin(b) * 700}Z`;
}).join('');

/** Anuncio a pantalla completa. Todo entra en medio segundo y un toque lo cierra en cualquier momento. */
export function Celebracion() {
  const c = usarApp(x => x.celebracion);
  if (!c) return null;
  return <Anuncio key={c.clave} />;
}

function Anuncio() {
  const [c] = useState(() => usarApp.getState().celebracion!);
  const [nivel] = useState(() => nivelDe(xpTotal(usarApp.getState())));
  const cerrar = usarApp(x => x.cerrarCelebracion);
  const menos = usarMenosMovimiento();
  const borde = useSafeAreaInsets();
  const [caja, setCaja] = useState({ w: 390, h: 800 });
  const cuadro = useSharedValue(menos ? 1 : 0);
  const croc = useSharedValue(menos ? 1 : 0);
  const estalla = useSharedValue(0);
  const paseo = useSharedValue(0);
  const logros = LOGROS.filter(l => c.logros.includes(l.id));
  const area = areaDe(c.area);
  const palabras = c.encabezado.split(' ');
  const ancho = Math.min(caja.w, 560) - 48;
  const talla = Math.min(96, ancho / (Math.max(...palabras.map(p => p.length)) * 0.375), (caja.h * 0.22) / palabras.length);

  useEffect(() => {
    toqueLogro();
    AccessibilityInfo.announceForAccessibility(`${c.encabezado}. ${c.titulo}${c.xp ? `. Ganaste ${c.xp} puntos` : ''}`);
    const dura = Math.min(4200, 1800 + (c.subioNivel ? 700 : 0) + logros.length * 700);
    if (!menos) {
      cuadro.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.exp) });
      croc.value = withDelay(140, withSpring(1, { damping: 12, stiffness: 170 }));
      estalla.value = withDelay(160, withTiming(1, { duration: 1100, easing: Easing.out(Easing.cubic) }));
      paseo.value = withTiming(1, { duration: dura + 400, easing: Easing.linear });
    }
    const t = setTimeout(cerrar, dura);
    return () => clearTimeout(t);
  }, []); // Solo al aparecer: cada anuncio se monta de nuevo por su clave.

  const altoCuadro = caja.h * 0.36; const wArte = Math.max(caja.w * 1.3, altoCuadro * 1.9); const croW = Math.min(caja.w * 0.72, 360);
  const eCuadro = useAnimatedStyle(() => ({ transform: [{ translateX: (1 - cuadro.value) * -caja.w * 1.3 }, { rotate: '-6deg' }] }));
  const eArte = useAnimatedStyle(() => ({ transform: [{ rotate: '6deg' }, { translateX: interpolate(paseo.value, [0, 1], [10, -14]) }, { scale: interpolate(paseo.value, [0, 1], [1.12, 1.04]) }] }));
  const eCroc = useAnimatedStyle(() => ({ transform: [{ translateX: (1 - croc.value) * caja.w }, { rotate: '-6deg' }] }));
  const eRayos = useAnimatedStyle(() => ({ transform: [{ rotate: `${paseo.value * 24}deg` }] }));

  return (
    <Animated.View entering={FadeIn.duration(110)} exiting={FadeOut.duration(150)} style={s.capa} onLayout={e => setCaja({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      <LinearGradient colors={degradado.marca} start={{ x: 0, y: 0 }} end={{ x: 0.7, y: 1 }} style={StyleSheet.absoluteFill} />
      <Animated.View style={[s.rayos, { width: caja.h * 1.5, height: caja.h * 1.5, left: caja.w / 2 - caja.h * 0.75, top: -caja.h * 0.42 }, eRayos]}>
        <Svg width="100%" height="100%" viewBox="0 0 1000 1000"><Path d={RAYOS} fill="#FFFFFF" /></Svg>
      </Animated.View>
      <LinearGradient colors={['#07080F00', '#07080FE6', color.noche]} locations={[0.3, 0.62, 1]} style={StyleSheet.absoluteFill} />
      <Pressable style={s.toque} onPress={cerrar} accessibilityRole="button" accessibilityLabel="Cerrar anuncio">
        <View>
          <Animated.View style={[s.cuadro, { height: altoCuadro }, eCuadro]}>
            <Animated.View style={[s.recta, { width: wArte, height: wArte / 1.5, right: (caja.w * 1.18 - wArte) / 2, top: -(wArte / 1.5 - altoCuadro) * 0.3 }, eArte]}>
              <Image source={ESCENAS[logros.length && !c.xp ? 'logros' : ESCENA_DE_AREA[c.area]]} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
            </Animated.View>
          </Animated.View>
          <Animated.View style={[s.croc, { width: croW, height: croW * FIGURAS.cocodrilo.r, right: -10, bottom: -croW * 0.02 }, eCroc]}>
            <Image source={FIGURAS.cocodrilo.img} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
          </Animated.View>
          {!menos && <Esquirlas t={estalla} w={caja.w} h={caja.h} y={altoCuadro} />}
        </View>
        <View style={[s.textos, { marginTop: 22 }]}>
          {palabras.map((p, i) => <Palabra key={i} texto={p} i={i} talla={talla} menos={menos} />)}
          <Animated.View entering={menos ? undefined : FadeInLeft.delay(260).duration(200)} style={{ marginTop: talla * 0.26 }}>
            <T maxFontSizeMultiplier={1.2} numberOfLines={2} style={s.titulo}>{c.titulo}</T>
          </Animated.View>
          {c.xp > 0 && (
            <Animated.View entering={menos ? undefined : FadeInLeft.delay(320).duration(200)} style={s.premio}>
              <Placa d={area.icono} tono={area.tono} t={46} />
              <Suma a={c.xp} menos={menos} />
              <View style={{ flex: 1, gap: 5 }}><T v="nota" style={{ color: color.tinta }}>{area.nombre}</T><Barra valor={nivel.dentro / nivel.tramo} alto={10} /></View>
            </Animated.View>
          )}
          <View style={s.extras}>
            {c.subioNivel && (
              <Animated.View entering={menos ? undefined : FadeInLeft.delay(480).duration(220)}>
                <T v="seccion" style={{ color: color.durazno }}>Nivel {c.subioNivel}: {rangoDe(c.subioNivel)}</T>
              </Animated.View>
            )}
            {logros.map((l, i) => (
              <Animated.View key={l.id} entering={menos ? undefined : FadeInLeft.delay(560 + i * 140).duration(220)} style={s.linea}>
                <Placa d={l.icono} tono={['#FFE29A', '#F2A03D']} t={44} />
                <View><T v="nota">Logro desbloqueado</T><T v="fuerte">{l.titulo}</T></View>
              </Animated.View>
            ))}
          </View>
        </View>
      </Pressable>
      <Animated.View entering={menos ? undefined : FadeIn.delay(200)} style={[s.sello, { top: borde.top + 18 }]} pointerEvents="none"><Simbolo ancho={64} claro /></Animated.View>
    </Animated.View>
  );
}

function Palabra({ texto, i, talla, menos }: { texto: string; i: number; talla: number; menos: boolean }) {
  const p = useSharedValue(menos ? 1 : 0);
  useEffect(() => { if (!menos) p.value = withDelay(130 + i * 70, withSpring(1, { damping: 15, stiffness: 230 })); }, []);
  const e = useAnimatedStyle(() => ({ transform: [{ translateY: (1 - p.value) * talla * 1.35 }] }));
  return (
    <View style={[s.palabraCaja, { marginBottom: -talla * 0.32 }]}>
      <Animated.View style={e}><T maxFontSizeMultiplier={1} numberOfLines={1} style={[s.palabra, { fontSize: talla, lineHeight: talla * 1.24 }]}>{texto}</T></Animated.View>
    </View>
  );
}

/** El número de XP sube desde cero en menos de medio segundo. */
function Suma({ a, menos }: { a: number; menos: boolean }) {
  const [n, setN] = useState(menos ? a : 0);
  useEffect(() => {
    if (menos) return;
    const inicio = Date.now() + 320;
    const id = setInterval(() => {
      const v = Math.min(1, Math.max(0, (Date.now() - inicio) / 420));
      setN(Math.round(a * v));
      if (v >= 1) clearInterval(id);
    }, 33);
    return () => clearInterval(id);
  }, [a, menos]);
  return <T style={s.xp} maxFontSizeMultiplier={1.1}>+{n} XP</T>;
}

function Esquirlas({ t, w, h, y }: { t: SharedValue<number>; w: number; h: number; y: number }) {
  const piezas = useMemo(() => Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2 + Math.random() * 0.4; const r = 0.5 + Math.random() * 0.6;
    return { dx: Math.cos(a) * w * 0.62 * r, dy: Math.sin(a) * h * 0.28 * r, g: 200 + Math.random() * 400, c: [color.tinta, '#F0609F', '#6E8BFF', color.laguna][i % 4] };
  }), [w, h]);
  return <View style={{ position: 'absolute', left: w / 2, top: y * 0.6 }}>{piezas.map((p, i) => <Esquirla key={i} t={t} {...p} />)}</View>;
}
function Esquirla({ t, dx, dy, g, c }: { t: SharedValue<number>; dx: number; dy: number; g: number; c: string }) {
  const e = useAnimatedStyle(() => ({
    opacity: interpolate(t.value, [0, 0.05, 0.65, 1], [0, 1, 1, 0]),
    transform: [{ translateX: dx * t.value }, { translateY: dy * t.value + 190 * t.value * t.value }, { rotate: `${g * t.value}deg` }, { skewX: '-14deg' }],
  }));
  return <Animated.View style={[s.esquirla, { backgroundColor: c }, e]} />;
}
