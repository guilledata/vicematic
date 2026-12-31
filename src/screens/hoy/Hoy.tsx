import { mdiCog, mdiFire, mdiPlus, mdiViewList } from '../../art/iconos';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ESCENAS } from '../../art/ilustraciones';
import { Letrero } from '../../art/Neon';
import { Paisaje } from '../../art/Paisaje';
import { FilaMision } from '../../components/FilaMision';
import { Barra, Boton, Icono, IconoBoton, Placa, T, Vacio } from '../../components/ui';
import { areaDe } from '../../data/areas';
import { claveSemana, diasEntre, momentoDelDia, nombreDia, fechaLarga, saludo } from '../../domain/fechas';
import { sugerirMision } from '../../domain/generador';
import { avanceDe, estaHecha, nivelDe, rachaDe, rangoDe } from '../../domain/progreso';
import { horas, minutosVividos } from '../../domain/vivido';
import type { Mision, PlantillaMision } from '../../domain/types';
import { usarHoy } from '../../components/usarHoy';
import { viajar } from '../../navigation/viaje';
import { statsDe, usarApp, xpTotal } from '../../store/usarApp';
import { e } from '../../components/ui.styles';
import { color } from '../../theme/tokens';
import { s } from './Hoy.styles';

const neonTitulo = e.tituloNeon;
const ACTIVIDADES = [
  { t: 'Respirar', arte: 'calma', ir: 'respirar' }, { t: 'Serie de gym', arte: 'fuerza', ir: 'serie' },
  { t: 'Lavar manos', arte: 'manos', ir: 'manos' }, { t: 'Desahogarte', arte: 'diario', ir: 'conversacion' },
] as const;

export function Hoy() {
  const nav = useNavigation();
  const borde = useSafeAreaInsets();
  const { dia, hora } = usarHoy();
  const st = usarApp();
  const y = useSharedValue(0);
  const alMover = useAnimatedScrollHandler(ev => { y.value = ev.contentOffset.y; });
  const [sugerida, setSugerida] = useState<PlantillaMision | null>(null);

  const nivel = nivelDe(xpTotal(st));
  const vividos = minutosVividos(st.eventos, st.misiones, claveSemana(dia));
  const racha = rachaDe(st.dias, dia);
  const activas = st.misiones.filter(m => m.activa);
  const diarias = activas.filter(m => m.frecuencia === 'diaria');
  const hechas = diarias.filter(m => estaHecha(m, st.avances, dia)).length;
  const stats = useMemo(() => statsDe(st.eventos, dia), [st.eventos, dia]);
  const vistas = useRef(new Set<string>());
  const generar = () => {
    if (!st.perfil) return;
    const evitar = new Set([...vistas.current, ...st.eventos.filter(e => diasEntre(e.dia, dia) < 14).map(e => e.ref)]);
    const p = sugerirMision(st.perfil, st.misiones, stats, evitar);
    if (p && evitar.has(p.id)) vistas.current.clear();
    if (p) vistas.current.add(p.id);
    setSugerida(p);
  };
  /** Mientras se recorre la fila de actividades, el dedo no cambia de pestaña. */
  const deslizar = (si: boolean) => nav.setOptions({ swipeEnabled: si });
  const sugArea = sugerida && areaDe(sugerida.area);

  return (
    <View style={s.raiz}>
      <Paisaje momento={momentoDelDia(hora)} alto={402} desplazo={y} />
      <LinearGradient colors={['#07080F99', '#07080F00']} style={s.velo} pointerEvents="none" />
      <Animated.ScrollView onScroll={alMover} scrollEventThrottle={16} contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={[s.portada, s.contenido, { paddingTop: borde.top + 10 }]}>
          <View style={s.arriba}>
            <View style={{ flex: 1 }}>
              <T v="fuerte">{saludo(hora)}, {st.perfil?.nombre}</T>
              <T v="portada" style={[neonTitulo, { marginTop: 4 }]}>{nombreDia(dia)[0].toUpperCase() + nombreDia(dia).slice(1)}</T>
              <T v="fuerte">{fechaLarga(dia)}</T>
            </View>
            <IconoBoton d={mdiCog} etiqueta="Ajustes" onPress={() => nav.navigate('Ajustes')} />
          </View>
        </View>

        <View style={{ backgroundColor: color.fondo }}>
          <View style={[s.hoja, s.contenido]}>
            <View style={s.nivel}>
              <View style={s.nivelFila}>
                <T v="titulo">Nivel {nivel.nivel}</T>
                <View style={s.racha} accessible accessibilityLabel={`Racha de ${racha} días`}>
                  <Icono d={mdiFire} t={24} c={racha ? color.coral : color.suave} />
                  <T v="fuerte">{racha === 1 ? '1 día seguido' : `${racha} días seguidos`}</T>
                </View>
              </View>
              <Barra valor={nivel.dentro / nivel.tramo} alto={16} etiqueta="Avance del nivel" />
              <T v="nota">{rangoDe(nivel.nivel)}. Te faltan {nivel.falta} XP para el nivel {nivel.nivel + 1}.</T>
            </View>

            {vividos ? <Letrero chico="Esta semana viviste" grande={horas(vividos)} /> : <Letrero chico="Tu semana empieza" grande="aquí y ahora" />}

            <Lista titulo="Misiones de hoy" conteo={diarias.length ? `${hechas} de ${diarias.length}` : ''} misiones={diarias} dia={dia} />
            {!diarias.length && (
              <Vacio titulo="Hoy está libre" texto="Elige misiones de la biblioteca o pide una sugerencia." accion="Ver biblioteca" onPress={() => nav.navigate('Biblioteca')} />
            )}

            {sugerida && sugArea ? (
              <View style={s.sugerencia} accessibilityLiveRegion="polite">
                <View style={s.sugFila}>
                  <Placa d={sugArea.icono} tono={sugArea.tono} />
                  <View style={{ flex: 1 }}>
                    <T v="fuerte">{sugerida.titulo}</T>
                    <T v="nota">{sugArea.nombre} está en {stats[sugerida.area]}. Suma {sugerida.xp} XP.</T>
                  </View>
                </View>
                <View style={s.acciones}>
                  <Boton texto="Aceptar misión" onPress={() => { st.agregarMision(sugerida); setSugerida(null); }} style={{ flexGrow: 1 }} />
                  <Boton texto="Otra" tipo="suave" onPress={generar} />
                </View>
              </View>
            ) : (
              <View style={s.acciones}>
                <Boton texto="Dame una misión" onPress={generar} style={{ flexGrow: 1 }} />
                <Boton texto="Crear" icono={mdiPlus} tipo="suave" onPress={() => nav.navigate('EditorMision')} />
              </View>
            )}

            <View style={s.bloque}>
              <T v="seccion">Actividades</T>
              <Animated.ScrollView horizontal onTouchStart={() => deslizar(false)} onTouchEnd={() => deslizar(true)} onTouchCancel={() => deslizar(true)} style={{ marginRight: -16 }} showsHorizontalScrollIndicator={false} contentContainerStyle={s.actividades}>
                {ACTIVIDADES.map(a => (
                  <Pressable key={a.t} accessibilityRole="button" accessibilityLabel={a.t}
                    onPress={() => { const { ir } = a; viajar(() => (ir === 'conversacion' ? nav.navigate('Conversacion') : nav.navigate('Actividad', { tipo: ir }))); }}>
                    <View style={s.actividad}>
                      <Image source={ESCENAS[a.arte]} style={s.actividadArte} resizeMode="cover" />
                      <LinearGradient colors={['#07080F00', '#07080FE6']} locations={[0.35, 1]} style={StyleSheet.absoluteFill} />
                      <T v="seccion" maxFontSizeMultiplier={1.1}>{a.t}</T>
                    </View>
                  </Pressable>
                ))}
              </Animated.ScrollView>
            </View>

            <Lista titulo="Esta semana" misiones={activas.filter(m => m.frecuencia === 'semanal')} dia={dia} />
            <Lista titulo="De una sola vez" misiones={activas.filter(m => m.frecuencia === 'unica')} dia={dia} />
            <Boton texto="Biblioteca de misiones" icono={mdiViewList} tipo="suave" onPress={() => nav.navigate('Biblioteca')} />
          </View>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

function Lista({ titulo, conteo, misiones, dia }: { titulo: string; conteo?: string; misiones: Mision[]; dia: string }) {
  const avances = usarApp(x => x.avances);
  if (!misiones.length) return null;
  return (
    <View style={s.bloque}>
      <View style={s.bloqueTitulo}><T v="seccion">{titulo}</T>{!!conteo && <T v="fuerte" style={{ color: color.durazno }}>{conteo}</T>}</View>
      {misiones.map(m => <FilaMision key={m.id} m={m} avance={avanceDe(m, avances, dia)} />)}
    </View>
  );
}
