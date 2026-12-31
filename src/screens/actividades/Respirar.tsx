import { mdiClose, mdiVolumeHigh, mdiVolumeOff } from '../../art/iconos';
import { useNavigation } from '@react-navigation/native';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { useKeepAwake } from 'expo-keep-awake';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Paisaje } from '../../art/Paisaje';
import { Boton, Ficha, Fila, IconoBoton, T } from '../../components/ui';
import { toqueSuave } from '../../services/toque';
import { usarApp } from '../../store/usarApp';
import { color } from '../../theme/tokens';
import { s } from './Actividades.styles';
import { usarCierre } from './usarCierre';

const FASES = [{ t: 'Inhala', seg: 4, a: 1 }, { t: 'Sostén', seg: 2, a: 1 }, { t: 'Exhala', seg: 6, a: 0.55 }];
const CICLO = FASES.reduce((n, f) => n + f.seg, 0);

/** El sol respira contigo. El tiempo se mide con el reloj, no contando ticks. */
export function Respirar({ misionId }: { misionId?: string }) {
  useKeepAwake();
  const nav = useNavigation();
  const borde = useSafeAreaInsets();
  const cerrar = usarCierre('respirar', 'espiritu', 'Sesión de respiración');
  const sonido = usarApp(x => x.ajustes.sonido);
  const ajustar = usarApp(x => x.ajustar);
  const [min, setMin] = useState(3);
  const [inicio, setInicio] = useState<number | null>(null);
  const [seg, setSeg] = useState(0);
  const olas = useAudioPlayer(require('../../../assets/sonido/olas.mp3'));
  const escala = useSharedValue(0.55);

  const total = min * 60;
  const enCiclo = seg % CICLO;
  const fase = enCiclo < 4 ? 0 : enCiclo < 6 ? 1 : 2;
  const activo = inicio !== null;
  const fin = activo && seg >= total;
  const previa = useRef(-1);

  useEffect(() => {
    if (inicio === null) return;
    const t = setInterval(() => setSeg(Math.floor((Date.now() - inicio) / 1000)), 200);
    return () => clearInterval(t);
  }, [inicio]);

  useEffect(() => {
    if (!activo || fin) return;
    if (previa.current === fase) return;
    previa.current = fase;
    toqueSuave();
    escala.value = withTiming(FASES[fase].a, { duration: FASES[fase].seg * 1000, easing: Easing.inOut(Easing.sin) });
  }, [fase, activo, fin, escala]);

  useEffect(() => {
    try {
      if (activo && !fin && sonido) {
        setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
        olas.loop = true; olas.volume = 0.6; olas.play();
      } else olas.pause();
    } catch { /* sin audio la guía visual sigue */ }
  }, [activo, fin, sonido, olas]);

  const eSol = useAnimatedStyle(() => ({ transform: [{ scale: escala.value }] }));
  const eHalo = useAnimatedStyle(() => ({ opacity: 0.28, transform: [{ scale: escala.value * 1.28 }] }));
  const resta = Math.max(0, total - seg);

  return (
    <View style={s.raiz}>
      <Paisaje momento="noche" />
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#12061F80' }}>
        <View style={[s.capa, { paddingTop: borde.top + 6, paddingBottom: borde.bottom + 24 }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <IconoBoton d={mdiClose} etiqueta="Salir" onPress={nav.goBack} />
            <IconoBoton d={sonido ? mdiVolumeHigh : mdiVolumeOff} etiqueta={sonido ? 'Silenciar olas' : 'Activar olas'} onPress={() => ajustar({ sonido: !sonido })} />
          </View>
          <View style={s.centro}>
            <View style={{ width: 300, height: 300, alignItems: 'center', justifyContent: 'center' }}>
              <Animated.View style={[s.halo, eHalo]} />
              <Animated.View style={[s.sol, eSol]}><LinearGradient colors={['#FFE3F1', '#F0609F', '#5B4BE0']} style={{ width: '100%', height: '100%' }} /></Animated.View>
            </View>
            <T style={s.guia} accessibilityLiveRegion="polite">{fin ? 'Listo' : activo ? FASES[fase].t : 'Respira con el sol'}</T>
            {activo && !fin && <T v="fuerte">{Math.floor(resta / 60)}:{String(resta % 60).padStart(2, '0')}</T>}
            {!activo && <T style={{ textAlign: 'center' }}>Inhala cuando crece, sostén y suelta el aire cuando baja. Si te mareas, para y respira normal.</T>}
            {!activo && <Fila>{[1, 3, 5, 10].map(m => <Ficha unica key={m} texto={`${m} min`} activa={min === m} onPress={() => setMin(m)} />)}</Fila>}
          </View>
          {fin ? <Boton texto="Terminar" onPress={() => cerrar(misionId)} />
            : activo ? <Boton tipo="suave" texto="Detener" onPress={nav.goBack} />
            : <Boton texto="Empezar" onPress={() => { setSeg(0); setInicio(Date.now()); }} />}
          <T v="nota" style={{ textAlign: 'center', marginTop: 10, color: color.tinta }}>No sustituye atención médica ni psicológica.</T>
        </View>
      </View>
    </View>
  );
}
