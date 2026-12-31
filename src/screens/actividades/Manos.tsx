import { mdiBacteria, mdiClose } from '../../art/iconos';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useKeepAwake } from 'expo-keep-awake';
import { useEffect, useRef, useState } from 'react';
import { PanResponder, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { G, Path } from 'react-native-svg';
import { Barra, Boton, IconoBoton, T } from '../../components/ui';
import { toqueSuave } from '../../services/toque';
import { color } from '../../theme/tokens';
import { s } from './Actividades.styles';
import { Lavado } from './Lavado';
import { usarCierre } from './usarCierre';

const SEG = 20;
const PASOS = ['Palmas', 'Dorso de las manos', 'Entre los dedos', 'Pulgares y uñas'];
interface Germen { id: number; x: number; y: number; vida: number }
let serie = 0;
const nuevo = (): Germen => {
  const a = Math.random() * Math.PI * 2; const r = Math.sqrt(Math.random()) * 0.36;
  return { id: ++serie, x: 0.5 + Math.cos(a) * r, y: 0.5 + Math.sin(a) * r, vida: 3 };
};

/** 20 segundos de lavado: frota la pantalla con el dorso o síguelo solo como cronómetro. */
export function Manos({ misionId }: { misionId?: string }) {
  useKeepAwake();
  const nav = useNavigation();
  const borde = useSafeAreaInsets();
  const { height: alto } = useWindowDimensions();
  const cerrar = usarCierre('manos', 'higiene', 'Lavado de manos');
  const [inicio, setInicio] = useState<number | null>(null);
  const [t, setT] = useState(0);
  const [germenes, setGermenes] = useState<Germen[]>(() => Array.from({ length: 9 }, nuevo));
  const [limpios, setLimpios] = useState(0);
  const lado = useRef(320);
  const [ancho, setAncho] = useState(320);
  const activo = useRef(false);
  const fin = t >= SEG;
  const paso = Math.min(3, Math.floor(t / 5));
  activo.current = inicio !== null && !fin;

  useEffect(() => {
    if (inicio === null) return;
    const id = setInterval(() => {
      const v = Math.min(SEG, (Date.now() - inicio) / 1000);
      setT(v);
      if (v >= SEG) clearInterval(id);
    }, 100);
    return () => clearInterval(id);
  }, [inicio]);

  const frotar = useRef((px: number, py: number) => {
    if (!activo.current) return;
    const x = px / lado.current; const y = py / lado.current;
    setGermenes(gs => {
      let toco = false;
      const sig = gs.map(g => {
        if (Math.hypot(g.x - x, g.y - y) > 0.1) return g;
        toco = true;
        return g.vida > 1 ? { ...g, vida: g.vida - 1 } : { ...nuevo(), vida: 3 };
      });
      return toco ? sig : gs;
    });
  }).current;

  // Se cuentan los eliminados comparando ids para no perder ninguno entre renders.
  const previos = useRef(new Set(germenes.map(g => g.id)));
  useEffect(() => {
    const ids = new Set(germenes.map(g => g.id));
    const idos = [...previos.current].filter(i => !ids.has(i)).length;
    previos.current = ids;
    if (idos) { setLimpios(v => v + idos); toqueSuave(); }
  }, [germenes]);

  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: ev => frotar(ev.nativeEvent.locationX, ev.nativeEvent.locationY),
    onPanResponderMove: ev => frotar(ev.nativeEvent.locationX, ev.nativeEvent.locationY),
  })).current;

  return (
    <View style={s.raiz}>
      <View style={[s.capa, { paddingTop: borde.top + 6, paddingBottom: borde.bottom + 24, gap: 12 }]}>
        <IconoBoton d={mdiClose} etiqueta="Salir" onPress={nav.goBack} />
        <T v="titulo">{fin ? 'Manos limpias' : inicio ? PASOS[paso] : 'Lávate las manos 20 segundos'}</T>
        <Barra valor={t / SEG} alto={16} tono={['#9FF0D0', '#2A9FD0']} etiqueta="Tiempo de lavado" />
        <View style={s.centro}>
          <View style={[s.lavabo, { maxWidth: Math.min(360, alto - 330) }]} onLayout={ev => { lado.current = ev.nativeEvent.layout.width; setAncho(lado.current); }} {...pan.panHandlers}
            accessible accessibilityLabel="Zona de lavado. Puedes frotar o solo esperar a que pasen 20 segundos">
            <LinearGradient colors={['#4FD0D8', '#23A3AE', '#2A5FC4']} style={StyleSheet.absoluteFill} />
            <Lavado lado={ancho} paso={paso} avance={t / SEG} estado={fin ? 'enjuaga' : inicio ? 'lava' : 'espera'} />
            <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox="0 0 100 100" pointerEvents="none">
              {!!inicio && !fin && germenes.map(g => (
                <G key={g.id} transform={`translate(${g.x * 100 - 4.8} ${g.y * 100 - 4.8}) scale(${0.22 + g.vida * 0.06})`} opacity={0.4 + g.vida * 0.2}>
                  <Path d={mdiBacteria} fill="#7A1FA0" stroke={color.tinta} strokeWidth={0.8} />
                </G>
              ))}
            </Svg>
          </View>
          <T style={{ textAlign: 'center' }}>{fin ? `Quitaste ${limpios} gérmenes. Enjuaga y seca bien.` : inicio ? `${limpios} gérmenes fuera` : 'Abre la llave, ponte jabón y toca empezar. Frota la pantalla para jugar o déjala como cronómetro.'}</T>
        </View>
        {fin ? <Boton texto="Terminar" onPress={() => cerrar(misionId)} />
          : inicio ? <Boton tipo="suave" texto="Detener" onPress={nav.goBack} />
          : <Boton texto="Empezar" onPress={() => setInicio(Date.now())} />}
      </View>
    </View>
  );
}
