import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { color, degradado } from '../theme/tokens';
import { CAJA_NOMBRE, CAJA_SIMBOLO, CEMATIC, MAS, VI } from './trazosMarca';

const caja = (c: typeof CAJA_NOMBRE) => `${c.x} ${c.y} ${c.w} ${c.h}`;
const Tinte = ({ id }: { id: string }) => (
  <Defs><LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    {degradado.marca.map((k, i) => <Stop key={k} offset={i / (degradado.marca.length - 1)} stopColor={k} />)}
  </LinearGradient></Defs>
);

/** El nombre es un dibujo que se ajusta a su contenedor: no se puede cortar. */
export function Nombre() {
  return (
    <View style={{ width: '100%', aspectRatio: CAJA_NOMBRE.w / CAJA_NOMBRE.h }} accessible accessibilityRole="header" accessibilityLabel="Vicematic">
    <Svg width="100%" height="100%" viewBox={caja(CAJA_NOMBRE)}>
      <Tinte id="nombre-vi" />
      <Path d={VI} fill="url(#nombre-vi)" stroke={color.tinta} strokeWidth={22} />
      <Path d={CEMATIC} fill={color.tinta} />
    </Svg>
    </View>
  );
}

export function Simbolo({ ancho, claro }: { ancho: number; claro?: boolean }) {
  return (
    <Svg width={ancho} height={(ancho * CAJA_SIMBOLO.h) / CAJA_SIMBOLO.w} viewBox={caja(CAJA_SIMBOLO)}>
      <Tinte id="simbolo-vi" />
      <Path d={VI} fill={claro ? color.tinta : 'url(#simbolo-vi)'} />
      <Path d={MAS} fill={color.tinta} />
    </Svg>
  );
}
