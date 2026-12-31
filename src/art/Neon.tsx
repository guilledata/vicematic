import { memo, useEffect } from 'react';
import { View, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { T } from '../components/ui';
import { usarMenosMovimiento } from '../components/usarMenosMovimiento';
import { neon } from '../theme/tokens';
import { s } from './Neon.styles';

const PALMERA = [
  'M50 38C40 22 22 20 8 34C24 30 38 32 50 38', 'M50 38C46 20 32 8 16 10C32 16 42 26 50 38',
  'M50 38C60 22 78 20 92 34C76 30 62 32 50 38', 'M50 38C54 20 68 8 84 10C68 16 58 26 50 38',
  'M50 38C38 36 22 44 16 62C28 50 40 44 50 38', 'M50 38C62 36 78 44 84 62C72 50 60 44 50 38',
  'M48 41C52 66 48 92 40 114', 'M54 41C60 66 57 92 52 114',
].join('');

/** Palmera de tubo de neón: el mismo trazo repetido, de ancho y tenue a fino y brillante. */
export const PalmeraNeon = memo(function PalmeraNeon({ ancho, c = neon.turquesa }: { ancho: number; c?: string }) {
  return (
    <Svg width={ancho} height={ancho * 1.24} viewBox="-4 -2 108 122">
      {([[9, 0.12], [5.5, 0.22], [3, 0.6]] as const).map(([w, o]) => <Path key={w} d={PALMERA} fill="none" stroke={c} strokeWidth={w} opacity={o} strokeLinecap="round" strokeLinejoin="round" />)}
      <Path d={PALMERA} fill="none" stroke="#D9FFFB" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
});

/** Letrero que enciende una sola vez al aparecer. No parpadea después. */
export function Letrero({ chico, grande }: { chico: string; grande: string }) {
  const menos = usarMenosMovimiento();
  const cabePalmera = useWindowDimensions().width >= 350; // en pantallas angostas el texto necesita todo el ancho
  const luz = useSharedValue(menos ? 1 : 0.25);
  useEffect(() => {
    luz.value = menos ? 1 : withDelay(350, withSequence(withTiming(0.85, { duration: 140 }), withTiming(0.45, { duration: 160 }), withTiming(1, { duration: 420 })));
  }, [menos, luz]);
  const e = useAnimatedStyle(() => ({ opacity: luz.value }));
  return (
    <View style={s.letrero} accessible accessibilityLabel={`${chico} ${grande}`}>
      <Animated.View style={[s.textos, e]}>
        <T maxFontSizeMultiplier={1.15} numberOfLines={1} adjustsFontSizeToFit style={s.chico}>{chico}</T>
        <T maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={s.grande}>{grande}</T>
        <View style={s.lineas}><View style={[s.linea, { width: '96%' }]} /><View style={[s.linea, { width: '74%', marginLeft: 14 }]} /></View>
      </Animated.View>
      {cabePalmera && <Animated.View style={e}><PalmeraNeon ancho={84} /></Animated.View>}
    </View>
  );
}
