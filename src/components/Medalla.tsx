import { mdiLock } from '../art/iconos';
import { useId } from 'react';
import Svg, { Defs, G, LinearGradient, Path, Stop } from 'react-native-svg';
import type { Rareza } from '../data/logros';
import { color } from '../theme/tokens';

const TONOS: Record<Rareza, [string, string]> = {
  bronce: ['#FFB38A', '#C2543F'], plata: ['#F6D9FF', '#9A6BD6'], oro: ['#FFF0A8', '#FF9A3C'],
};
/** Escudo con palma: el metal indica qué tan difícil es. */
const ESCUDO = 'M10 6L70 2Q76 2 76 8L74 52Q73 62 64 67L43 80Q39 82 35 80L15 68Q6 63 6 53L4 12Q4 6 10 6Z';

export function Medalla({ icono, rareza, ganado, t = 78 }: { icono: string; rareza: Rareza; ganado: boolean; t?: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [a, b] = TONOS[rareza];
  return (
    <Svg width={t} height={t * 1.05} viewBox="0 0 80 84">
      <Defs><LinearGradient id={id} x1="0" y1="0" x2="1" y2="1"><Stop offset={0} stopColor={a} /><Stop offset={1} stopColor={b} /></LinearGradient></Defs>
      <Path d={ESCUDO} fill={ganado ? `url(#${id})` : color.panel} stroke={ganado ? '#FFF1E4' : color.linea} strokeWidth={ganado ? 3 : 2} />
      <G transform="translate(20 19) scale(1.67)"><Path d={ganado ? icono : icono || mdiLock} fill={ganado ? color.noche : '#7E5FA6'} /></G>
    </Svg>
  );
}
