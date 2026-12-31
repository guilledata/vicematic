import { mdiClose, mdiDumbbell, mdiPlus, mdiTrashCanOutline } from '../../art/iconos';
import { useNavigation } from '@react-navigation/native';
import { useKeepAwake } from 'expo-keep-awake';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Contador } from '../../components/Contador';
import { Boton, Campo, Ficha, Fila, IconoBoton, Placa, T } from '../../components/ui';
import type { SeriePropia } from '../../domain/types';
import { toqueFuerte, toqueSuave } from '../../services/toque';
import { nuevoId, usarApp } from '../../store/usarApp';
import { color, degradado } from '../../theme/tokens';
import { s } from './Actividades.styles';
import { usarCierre } from './usarCierre';

const EJERCICIOS = ['Sentadillas', 'Lagartijas', 'Abdominales', 'Desplantes', 'Fondos en silla'];
const RITMO = 3; // segundos por repetición
type Fase = 'elegir' | 'prepara' | 'trabajo' | 'descanso' | 'fin';

/** Marca el ritmo de cada repetición para que puedas seguirlo sin tocar el teléfono. */
export function Serie({ misionId }: { misionId?: string }) {
  useKeepAwake();
  const nav = useNavigation();
  const borde = useSafeAreaInsets();
  const cerrar = usarCierre('serie', 'fuerza', 'Serie de ejercicio');
  const [ejercicio, setEjercicio] = useState(EJERCICIOS[0]);
  const [reps, setReps] = useState(10); const [series, setSeries] = useState(3); const [pausa, setPausa] = useState(30);
  const propias = usarApp(x => x.seriesPropias);
  const { guardarSerie, borrarSerie } = usarApp.getState();
  const [elegida, setElegida] = useState<string | null>(null);
  const [nombre, setNombre] = useState<string | null>(null);
  const [borrando, setBorrando] = useState(false);
  const [fase, setFase] = useState<Fase>('elegir');
  const [serie, setSerie] = useState(1);
  const [n, setN] = useState(0);
  const nivel = useSharedValue(0);

  useEffect(() => {
    if (fase === 'elegir' || fase === 'fin') return;
    const inicio = Date.now();
    const dura = fase === 'prepara' ? 3 : fase === 'descanso' ? pausa : reps * RITMO;
    let ultimo = -1;
    const rep = () => {
      toqueFuerte();
      nivel.value = withSequence(
        withTiming(1, { duration: 1300, easing: Easing.inOut(Easing.quad) }), withTiming(0, { duration: 1400, easing: Easing.inOut(Easing.quad) }));
    };
    const tic = () => {
      const t = (Date.now() - inicio) / 1000;
      if (t >= dura) {
        clearInterval(id);
        if (fase === 'prepara') { setN(1); setFase('trabajo'); }
        else if (fase === 'descanso') { setSerie(v => v + 1); setN(3); setFase('prepara'); }
        else if (serie >= series) setFase('fin');
        else { setN(pausa); setFase('descanso'); }
        return;
      }
      const v = fase === 'trabajo' ? Math.floor(t / RITMO) + 1 : Math.ceil(dura - t);
      if (v !== ultimo) { ultimo = v; setN(v); if (fase === 'trabajo') rep(); else if (v <= 3) toqueSuave(); }
    };
    const id = setInterval(tic, 100);
    tic();
    return () => clearInterval(id);
  }, [fase, pausa, reps, serie, series, nivel]);

  const usar = (x: SeriePropia) => { setElegida(x.id); setEjercicio(x.nombre); setReps(x.reps); setSeries(x.series); setPausa(x.pausa); };
  const guardar = () => {
    const x = { id: nuevoId(), nombre: nombre!.trim(), reps, series, pausa };
    guardarSerie(x); usar(x); setNombre(null);
  };
  const quitar = (id: string) => {
    borrarSerie(id);
    if (elegida === id) { setElegida(null); setEjercicio(EJERCICIOS[0]); }
    if (propias.length === 1) setBorrando(false);
  };
  const actual = propias.find(x => x.id === elegida);
  const cambio = !!actual && (actual.reps !== reps || actual.series !== series || actual.pausa !== pausa);

  const e = useAnimatedStyle(() => ({ height: `${8 + nivel.value * 92}%` }));
  const guia = { elegir: '', prepara: 'Prepárate', trabajo: ejercicio, descanso: 'Descansa', fin: 'Serie completa' }[fase];

  return (
    <View style={s.raiz}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.capa, { flexGrow: 1, flexShrink: 0, flexBasis: 'auto', paddingTop: borde.top + 6, paddingBottom: borde.bottom + 24, gap: 18 }]}>
        <IconoBoton d={mdiClose} etiqueta="Salir" onPress={nav.goBack} />
        {fase === 'elegir' ? (
          <>
            <T v="portada">Serie de gym</T>
            <T style={{ color: color.suave }}>Pon el teléfono donde lo veas y sigue la barra: sube, baja, una repetición.</T>
            <Fila>{EJERCICIOS.map(x => <Ficha unica key={x} texto={x} activa={!elegida && ejercicio === x} onPress={() => { setElegida(null); setEjercicio(x); }} />)}</Fila>
            {!!propias.length && (
              <View style={{ gap: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <T v="fuerte">Mis series</T>
                  <Boton tipo="suave" texto={borrando ? 'Listo' : 'Borrar'} onPress={() => setBorrando(!borrando)} />
                </View>
                {borrando && <T v="nota">Toca la serie que quieras borrar.</T>}
                <Fila>{propias.map(x => (borrando
                  ? <Boton key={x.id} tipo="peligro" icono={mdiTrashCanOutline} texto={x.nombre} onPress={() => quitar(x.id)} />
                  : <Ficha unica key={x.id} texto={x.nombre} activa={elegida === x.id} onPress={() => usar(x)} />))}</Fila>
              </View>
            )}
            {nombre === null
              ? <Boton tipo="suave" icono={mdiPlus} texto="Agregar la mía" onPress={() => { setBorrando(false); setNombre(''); }} />
              : <Campo etiqueta="Nombre de tu serie" value={nombre} onChangeText={setNombre} maxLength={30} autoFocus returnKeyType="done" onSubmitEditing={() => nombre.trim() && guardar()} />}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
              <Contador etiqueta="Repeticiones" valor={reps} min={3} max={30} onCambio={setReps} />
              <Contador etiqueta="Series" valor={series} min={1} max={6} onCambio={setSeries} />
            </View>
            <T v="fuerte">Descanso entre series</T>
            <Fila>{[15, 30, 60, 90].map(x => <Ficha unica key={x} texto={`${x} s`} activa={pausa === x} onPress={() => setPausa(x)} />)}</Fila>
            {nombre !== null && (
              <View style={{ gap: 10 }}>
                <T v="nota">Se guarda con las repeticiones, series y descanso de arriba.</T>
                <View style={{ flexDirection: 'row', gap: 12 }}>
                  <Boton tipo="suave" texto="Cancelar" onPress={() => setNombre(null)} />
                  <Boton style={{ flex: 1 }} disabled={!nombre.trim()} texto="Guardar serie" onPress={guardar} />
                </View>
              </View>
            )}
            {cambio && nombre === null && <Boton tipo="suave" texto={`Guardar cambios en ${actual.nombre}`} onPress={() => guardarSerie({ ...actual, reps, series, pausa })} />}
            <T v="nota">Si sientes dolor o mareo, detente. Consulta a un médico antes de empezar una rutina nueva.</T>
            <View style={{ flex: 1 }} />
          </>
        ) : (
          <>
            <View style={s.centro}>
              {fase === 'fin' && <Placa d={mdiDumbbell} tono={['#FF9A5C', '#F0444F']} t={150} />}
              <T style={s.guia}>{guia}</T>
              {fase !== 'fin' && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 36 }}>
                  {fase === 'trabajo' && <View style={s.pista}><Animated.View style={e}><LinearGradient colors={degradado.accion} style={{ flex: 1 }} /></Animated.View></View>}
                  <View><T style={s.numero} maxFontSizeMultiplier={1}>{n}</T><T v="fuerte" style={{ textAlign: 'center' }}>{fase === 'trabajo' ? `de ${reps}` : 'segundos'}</T></View>
                </View>
              )}
              <T v="fuerte" style={{ color: color.suave }}>{fase === 'fin' ? `${series === 1 ? '1 serie' : `${series} series`} de ${reps} ${elegida ? ejercicio : ejercicio.toLowerCase()}` : `Serie ${serie} de ${series}`}</T>
            </View>
            {fase === 'fin' ? <Boton texto="Terminar" onPress={() => cerrar(misionId)} />
              : fase === 'descanso' ? <Boton texto="Saltar descanso" onPress={() => { setSerie(serie + 1); setN(3); setFase('prepara'); }} />
              : <Boton tipo="suave" texto="Detener" onPress={() => setFase('elegir')} />}
          </>
        )}
      </ScrollView>
      {fase === 'elegir' && nombre === null && (
        <View style={[s.pie, { paddingBottom: borde.bottom + 24 }]}>
          <Boton texto="Empezar" onPress={() => { setSerie(1); setN(3); setFase('prepara'); }} />
        </View>
      )}
    </View>
  );
}
