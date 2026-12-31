import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { EscenaId } from '../art/ilustraciones';
import { color } from '../theme/tokens';
import { EncabezadoArte } from './EncabezadoArte';
import { T } from './ui';
import { e } from './ui.styles';

const ALTO = 270;
export function PantallaTab({ titulo, texto, children, derecha, arte, cocodrilo }: { titulo: string; texto?: string; children: ReactNode; derecha?: ReactNode; arte: EscenaId; cocodrilo?: boolean }) {
  const borde = useSafeAreaInsets();
  const y = useSharedValue(0);
  const alMover = useAnimatedScrollHandler(ev => { y.value = ev.contentOffset.y; });
  const alto = ALTO + borde.top;
  return (
    <Animated.ScrollView style={e.pantalla} onScroll={alMover} scrollEventThrottle={16}>
      <EncabezadoArte arte={arte} alto={alto} desplazo={y} cocodrilo={cocodrilo} />
      <View style={[e.contenido, { paddingTop: borde.top + 10 }]}>
        <View style={{ minHeight: ALTO - 34, justifyContent: 'space-between' }}>
          <View style={{ alignItems: 'flex-end', minHeight: 48 }}>{derecha}</View>
          <View style={{ gap: 4 }}>
            <T v="portada" style={e.tituloNeon}>{titulo}</T>
            {texto && <T style={[e.sobreArte, { color: color.tinta }]}>{texto}</T>}
          </View>
        </View>
        {children}
      </View>
    </Animated.ScrollView>
  );
}
