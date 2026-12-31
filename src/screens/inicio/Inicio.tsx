import { mdiBaby, mdiHumanFemale, mdiHumanMale, mdiHeart, mdiAccountGroup, mdiAccountMultiple, mdiPaw } from '../../art/iconos';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import Animated, { FadeIn, FadeInRight } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Nombre } from '../../art/Marca';
import { Paisaje } from '../../art/Paisaje';
import { PlazoMeta } from '../../components/PlazoMeta';
import { Boton, Campo, Ficha, Fila, T } from '../../components/ui';
import { usarMenosMovimiento } from '../../components/usarMenosMovimiento';
import { usarRecuperar } from '../../components/usarRecuperar';
import { AREAS } from '../../data/areas';
import { PLANTILLAS_META } from '../../data/metas';
import { anioDeMetas, claveDia } from '../../domain/fechas';
import type { AreaId, Meta, Persona } from '../../domain/types';
import { viajar } from '../../navigation/viaje';
import { modoInstalar, type ModoInstalar } from '../../services/instalar';
import { nuevoId, usarApp } from '../../store/usarApp';
import { color } from '../../theme/tokens';
import { s } from './Inicio.styles';
import { Instalar } from './Instalar';

const PERSONAS: [Persona, string, string][] = [
  ['pareja', 'Mi pareja', mdiHeart], ['mama', 'Mi mamá', mdiHumanFemale], ['papa', 'Mi papá', mdiHumanMale],
  ['hermanos', 'Hermanos', mdiAccountMultiple], ['hijos', 'Mis hijos', mdiBaby], ['amigos', 'Mis amigos', mdiAccountGroup], ['mascota', 'Mi mascota', mdiPaw],
];
const TIEMPOS: [number, string][] = [[10, '10 minutos'], [25, '25 minutos'], [45, '45 minutos o más']];
const TOTAL = 5;

export function Inicio() {
  const borde = useSafeAreaInsets();
  const menos = usarMenosMovimiento();
  const empezar = usarApp(x => x.empezar);
  const [paso, setPaso] = useState(0);
  const [modo, setModo] = useState<ModoInstalar>('no');
  const { elegir, error } = usarRecuperar(r => viajar(() => usarApp.getState().restaurar(r)));
  const [nombre, setNombre] = useState('');
  const [enfoque, setEnfoque] = useState<AreaId[]>([]);
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [minutos, setMinutos] = useState(25);
  const [meta, setMeta] = useState('');
  const [limite, setLimite] = useState(`${anioDeMetas()}-12-31`);
  const alternar = <X,>(l: X[], x: X) => (l.includes(x) ? l.filter(y => y !== x) : [...l, x]);
  const listo = paso === 1 ? !!nombre.trim() : paso === 2 ? enfoque.length > 0 : true;

  const terminar = () => {
    const t = meta.trim();
    const p = PLANTILLAS_META.find(x => x.titulo === t);
    const nueva: Meta | null = t ? {
      id: nuevoId(), titulo: t, porque: '', area: p?.area ?? enfoque[0], limite, creada: claveDia(), cumplida: null,
      pasos: (p?.pasos ?? ['Dar el primer paso', 'Llegar a la mitad', 'Lograrlo']).map(q => ({ id: nuevoId(), titulo: q, hecho: false })),
    } : null;
    viajar(() => empezar({ nombre: nombre.trim(), enfoque, personas, minutos, granMeta: t }, nueva));
  };

  const abrir = () => {
    const m = modoInstalar();
    viajar(() => (m === 'no' ? setPaso(1) : setModo(m)));
  };

  if (paso === 0 && modo !== 'no') return <Instalar modo={modo} onAtras={() => setModo('no')} onSeguir={() => { setModo('no'); setPaso(1); }} />;
  if (paso === 0) {
    return (
      <View style={s.raiz}>
        <Paisaje momento="tarde" portada />
        <LinearGradient colors={['#07080F99', '#07080F00', '#07080F00', '#07080FF2']} locations={[0, 0.34, 0.62, 1]} style={s.velo} pointerEvents="none" />
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}><Portada onPress={abrir} onCopia={elegir} error={error} arriba={borde.top} abajo={borde.bottom} /></View>
      </View>
    );
  }
  return (
    <KeyboardAvoidingView style={s.hoja} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.tramos, { paddingTop: borde.top + 18 }]} accessible accessibilityLabel={`Pregunta ${paso} de ${TOTAL}`}>
        {Array.from({ length: TOTAL }, (_, i) => <View key={i} style={[s.tramo, i < paso && { backgroundColor: color.coral }]} />)}
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: 26 }}>
        <Animated.View key={paso} entering={menos ? FadeIn : FadeInRight.duration(260)} style={s.cuerpo}>
          {paso === 1 && (<>
            <T v="portada">¿Cómo te llamamos?</T>
            <Campo etiqueta="Tu nombre o apodo" value={nombre} onChangeText={setNombre} maxLength={24} autoFocus returnKeyType="next" onSubmitEditing={() => nombre.trim() && setPaso(2)} />
            <T v="nota">Se queda en tu teléfono. No hay cuentas ni registro.</T>
          </>)}
          {paso === 2 && (<>
            <T v="portada">¿Qué quieres subir primero?</T>
            <T style={{ color: color.suave }}>Elige las que quieras. Las demás también cuentan.</T>
            <Fila>{AREAS.map(a => <Ficha key={a.id} texto={a.nombre} icono={a.icono} activa={enfoque.includes(a.id)} onPress={() => setEnfoque(alternar(enfoque, a.id))} />)}</Fila>
          </>)}
          {paso === 3 && (<>
            <T v="portada">¿Quién está en tu historia?</T>
            <T style={{ color: color.suave }}>Así las misiones hablan de las personas que sí están en tu vida. Puedes dejarlo vacío.</T>
            <Fila>{PERSONAS.map(([id, t, ic]) => <Ficha key={id} texto={t} icono={ic} activa={personas.includes(id)} onPress={() => setPersonas(alternar(personas, id))} />)}</Fila>
          </>)}
          {paso === 4 && (<>
            <T v="portada">¿Cuánto tiempo al día quieres dedicarte?</T>
            <T style={{ color: color.suave }}>Para moverte, descansar, concentrarte o estar con tu gente. Con esto decidimos cuántas misiones darte.</T>
            <View style={{ gap: 10 }}>{TIEMPOS.map(([n, t]) => <Ficha unica key={n} texto={t} activa={minutos === n} onPress={() => setMinutos(n)} />)}</View>
          </>)}
          {paso === 5 && (<>
            <T v="portada">¿Cuál es tu gran meta para {anioDeMetas()}?</T>
            <Campo etiqueta="Escríbela o elige una" value={meta} onChangeText={setMeta} maxLength={80} />
            <Fila>{PLANTILLAS_META.map(p => <Ficha unica key={p.titulo} texto={p.titulo} activa={meta === p.titulo} onPress={() => setMeta(meta === p.titulo ? '' : p.titulo)} />)}</Fila>
            {!!meta.trim() && <PlazoMeta valor={limite} onCambio={setLimite} />}
          </>)}
        </Animated.View>
      </ScrollView>
      <View style={[s.acciones, { paddingBottom: borde.bottom + 16 }]}>
        <Boton tipo="suave" texto="Atrás" onPress={() => setPaso(paso - 1)} />
        <Boton style={{ flex: 1 }} disabled={!listo} texto={paso === TOTAL ? 'Empezar mi historia' : 'Siguiente'} onPress={() => (paso === TOTAL ? terminar() : setPaso(paso + 1))} />
      </View>
    </KeyboardAvoidingView>
  );
}

function Portada({ onPress, onCopia, error, arriba, abajo }: { onPress: () => void; onCopia: () => void; error: string; arriba: number; abajo: number }) {
  return (
    <View style={[s.portada, { paddingTop: arriba + 48, paddingBottom: abajo + 28 }]}>
      <Nombre />
      <T v="fuerte" style={{ marginTop: 10, fontSize: 19, lineHeight: 25 }}>Tu vida es el mundo abierto. Cumple misiones, sube tus stats y mejora tu vida real.</T>
      <View style={s.pie}>
        {!!error && <T v="fuerte" accessibilityLiveRegion="polite">{error}</T>}
        <Boton texto="Empezar" onPress={onPress} />
        <Boton tipo="suave" texto="Ya tengo una copia" onPress={onCopia} />
      </View>
    </View>
  );
}
