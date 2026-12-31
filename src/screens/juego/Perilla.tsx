import { memo, useEffect, useRef, type ReactNode } from 'react';
import { PanResponder, Platform, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, G, Line, LinearGradient, Path, RadialGradient, Stop, Text as Letra } from 'react-native-svg';
import { T } from '../../components/ui';
import { usarMenosMovimiento } from '../../components/usarMenosMovimiento';
import { horas } from '../../domain/vivido';
import { toqueSuave } from '../../services/toque';
import { color, degradado, fuente, neon } from '../../theme/tokens';
import { s } from './Perilla.styles';

/** De media en media hora, hasta 6 horas. Cada marca ocupa un doceavo de vuelta, como en un reloj. */
export const PASO = 30; const TOPES = 12; const GRADOS = 360 / TOPES;
const LETREROS = ['½', '1', '1½', '2', '2½', '3', '3½', '4', '4½', '5', '5½', '6'];
const punto = (r: number, g: number) => { const a = ((g - 90) * Math.PI) / 180; return [100 + Math.cos(a) * r, 100 + Math.sin(a) * r] as const; };
const BORDE = Array.from({ length: 36 }, (_, i) => i * 10);
const sinGestos = Platform.OS === 'web' ? ({ touchAction: 'none', cursor: 'grab', userSelect: 'none' } as unknown as ViewStyle) : undefined;

interface Props { valor: number; onCambio: (min: number) => void; lado: number; /** Avisa cuando el dedo está en la perilla. */ onAgarre?: (si: boolean) => void }

/** Perilla de caja fuerte: se gira con el dedo y encaja en cada media hora con un clic. */
export function Perilla({ valor, onCambio, lado, onAgarre }: Props) {
  const menos = usarMenosMovimiento();
  const giro = useSharedValue(-(valor / PASO - 1) * GRADOS);
  const g = useRef({ cx: 0, cy: 0, previo: 0, giro: 0, indice: 0, activo: false }).current;
  const avisar = useRef(onCambio); avisar.current = onCambio;
  const indice = valor / PASO - 1;

  useEffect(() => {
    if (g.activo) return;
    const a = -indice * GRADOS;
    g.giro = a; g.indice = indice;
    giro.value = menos ? a : withSpring(a, { damping: 15, stiffness: 190 });
  }, [indice, menos, g, giro]);

  const angulo = (x: number, y: number) => (Math.atan2(y - g.cy, x - g.cx) * 180) / Math.PI;
  const soltar = () => { g.activo = false; g.giro = -g.indice * GRADOS; giro.value = menos ? g.giro : withSpring(g.giro, { damping: 13, stiffness: 240 }); };
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: ev => {
      const { pageX, pageY, locationX, locationY } = ev.nativeEvent;
      g.activo = true;
      // La capa que recibe el toque cubre toda la perilla, así que su centro sale de la posición local.
      g.cx = pageX - locationX + lado / 2; g.cy = pageY - locationY + lado / 2;
      g.previo = angulo(pageX, pageY);
    },
    onPanResponderMove: ev => {
      const a = angulo(ev.nativeEvent.pageX, ev.nativeEvent.pageY);
      let d = a - g.previo; if (d > 180) d -= 360; if (d < -180) d += 360;
      g.previo = a;
      g.giro = Math.max(-(TOPES - 1) * GRADOS - 12, Math.min(12, g.giro + d));
      giro.value = g.giro;
      const i = Math.max(0, Math.min(TOPES - 1, Math.round(-g.giro / GRADOS)));
      if (i !== g.indice) { g.indice = i; toqueSuave(); avisar.current((i + 1) * PASO); }
    },
    onPanResponderRelease: soltar, onPanResponderTerminate: soltar,
  })).current;

  const eGiro = useAnimatedStyle(() => ({ transform: [{ rotate: `${giro.value}deg` }] }));
  const mover = (d: number) => { const n = Math.max(1, Math.min(TOPES, valor / PASO + d)); if (n * PASO !== valor) onCambio(n * PASO); };
  return (
    <View style={{ gap: 10 }}>
      <View style={[s.caja, { width: lado, height: lado }]} accessible accessibilityRole="adjustable" accessibilityLabel="Tiempo de juego"
        accessibilityValue={{ text: horas(valor) }} accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={ev => mover(ev.nativeEvent.actionName === 'increment' ? 1 : -1)}>
        <Marco />
        <Animated.View style={[s.capa, eGiro]}><Disco /></Animated.View>
        <Puntero />
        <View style={s.centro} pointerEvents="none"><T style={[s.valor, { fontSize: lado * 0.125, lineHeight: lado * 0.15 }]} maxFontSizeMultiplier={1}>{horas(valor).replace(' h ', ' h\n')}</T></View>
        <View style={[s.capa, sinGestos]} onTouchStart={() => onAgarre?.(true)} onTouchEnd={() => onAgarre?.(false)} onTouchCancel={() => onAgarre?.(false)} {...pan.panHandlers} />
      </View>
      <View style={s.fila}>
        <T v="nota" style={{ color: color.tinta }}>Gira la perilla, hasta 6 horas</T>
      </View>
    </View>
  );
}

/** Aro fijo de metal con tornillos, como la puerta de una caja fuerte. */
const Marco = memo(function Marco() {
  return (
    <Svg style={s.capa} width="100%" height="100%" viewBox="0 0 200 200">
      <Defs>
        <LinearGradient id="aro" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor="#6A6C9A" /><Stop offset=".5" stopColor="#23243F" /><Stop offset="1" stopColor="#4D4F7C" /></LinearGradient>
      </Defs>
      <Circle cx={100} cy={100} r={98} fill="url(#aro)" /><Circle cx={100} cy={100} r={87} fill="#07080F" /><Circle cx={100} cy={100} r={86} fill="none" stroke={neon.turquesa} strokeWidth={5} opacity={0.25} /><Circle cx={100} cy={100} r={86} fill="none" stroke={neon.turquesa} strokeWidth={1.6} />
      {[45, 135, 225, 315].map(a => { const [x, y] = punto(92.5, a); return <G key={a}><Circle cx={x} cy={y} r={3.6} fill="#C9B8EE" /><Line x1={x - 2} y1={y - 2} x2={x + 2} y2={y + 2} stroke="#3A2360" strokeWidth={1.2} /></G>; })}
    </Svg>
  );
});

/** Lo que gira: números, rayas y la perilla con su agarre. */
const Disco = memo(function Disco() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 200">
      <Defs>
        <LinearGradient id="disco" x1="0" y1="0" x2="1" y2="1">{degradado.marca.map((c, i) => <Stop key={c} offset={i / 2} stopColor={c} />)}</LinearGradient>
        <RadialGradient id="tapa" cx="38%" cy="32%" r="75%"><Stop offset="0" stopColor="#5A3C94" /><Stop offset="1" stopColor="#1E0F36" /></RadialGradient>
      </Defs>
      <Circle cx={100} cy={100} r={83} fill="#121423" />
      {Array.from({ length: 60 }, (_, i) => { const g = i * 6; const largo = i % 5 === 0; const [a, b] = punto(82, g); const [c, d] = punto(largo ? 74 : 78, g); return <Line key={i} x1={a} y1={b} x2={c} y2={d} stroke={largo ? color.tinta : '#A78FBD'} strokeWidth={largo ? 2 : 1} />; })}
      {LETREROS.map((t, i) => { const [x, y] = punto(64, i * GRADOS); return <Letra key={t} x={x} y={y + 5} transform={`rotate(${i * GRADOS} ${x} ${y})`} fill={color.tinta} fontFamily={fuente.fuerte} fontSize={14} textAnchor="middle">{t}</Letra>; })}
      {BORDE.map(g => { const [x, y] = punto(50, g); return <Circle key={g} cx={x} cy={y} r={3.4} fill="url(#disco)" />; })}
      <Circle cx={100} cy={100} r={50} fill="url(#disco)" /><Circle cx={100} cy={100} r={38} fill="url(#tapa)" stroke="#FFFFFF40" strokeWidth={1} />
      {[0, 120, 240].map(g => { const [a, b] = punto(40.5, g); const [c, d] = punto(48, g); return <Line key={g} x1={a} y1={b} x2={c} y2={d} stroke={color.tinta} strokeWidth={5} strokeLinecap="round" />; })}
    </Svg>
  );
});
const Puntero = memo(function Puntero() {
  return <Svg style={s.capa} pointerEvents="none" width="100%" height="100%" viewBox="0 0 200 200"><Path d="M90 3H110L100 23Z" fill={color.tinta} stroke={neon.rosa} strokeWidth={2} strokeLinejoin="round" /></Svg>;
});

/** La misma caja en marcha: el aro se vacía conforme pasa el tiempo. */
export function Reloj({ lado, resta, total, children }: { lado: number; resta: number; total: number; children: ReactNode }) {
  const vuelta = 2 * Math.PI * 80; const queda = Math.max(0, Math.min(1, resta / total));
  const abre = useSharedValue(0); const menos = usarMenosMovimiento();
  useEffect(() => { abre.value = menos ? 1 : withTiming(1, { duration: 520 }); }, [abre, menos]);
  const e = useAnimatedStyle(() => ({ transform: [{ rotate: `${(abre.value - 1) * 200}deg` }] }));
  return (
    <View style={[s.caja, { width: lado, height: lado }]}>
      <Marco />
      <Animated.View style={[s.capa, e]}>
        <Svg width="100%" height="100%" viewBox="0 0 200 200">
          <Defs><LinearGradient id="tiempo" x1="0" y1="0" x2="1" y2="1">{degradado.marca.map((c, i) => <Stop key={c} offset={i / 2} stopColor={c} />)}</LinearGradient></Defs>
          <Circle cx={100} cy={100} r={80} fill="#1E0F36" stroke="#2A1748" strokeWidth={12} />
          <Circle cx={100} cy={100} r={80} fill="none" stroke="url(#tiempo)" strokeWidth={12} strokeLinecap="round" strokeDasharray={`${vuelta * queda} ${vuelta}`} transform="rotate(-90 100 100)" />
        </Svg>
      </Animated.View>
      <View style={s.centro}>{children}</View>
    </View>
  );
}
