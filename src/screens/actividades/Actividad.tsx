import { useRoute, type RouteProp } from '@react-navigation/native';
import type { Rutas } from '../../navigation/tipos';
import { Manos } from './Manos';
import { Respirar } from './Respirar';
import { Serie } from './Serie';

export function Actividad() {
  const { tipo, misionId } = useRoute<RouteProp<Rutas, 'Actividad'>>().params;
  if (tipo === 'respirar') return <Respirar misionId={misionId} />;
  return tipo === 'serie' ? <Serie misionId={misionId} /> : <Manos misionId={misionId} />;
}
