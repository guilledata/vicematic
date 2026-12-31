import { mdiArrowLeft, mdiClose } from '../art/iconos';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRef, useEffect, useState, type ComponentRef, type ReactNode } from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView, Switch, Text, TextInput, View,
  type StyleProp, type TextInputProps, type TextProps, type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient as Degradado, Path, Stop } from 'react-native-svg';
import { toqueSuave } from '../services/toque';
import { color, degradado } from '../theme/tokens';
import { e } from './ui.styles';
import { usarMenosMovimiento } from './usarMenosMovimiento';

type Tipo = 'portada' | 'titulo' | 'seccion' | 'fuerte' | 'cuerpo' | 'nota';
const TOPE: Record<Tipo, number> = { portada: 1.15, titulo: 1.25, seccion: 1.3, fuerte: 1.6, cuerpo: 1.8, nota: 1.8 };

export function T({ v = 'cuerpo', style, ...p }: TextProps & { v?: Tipo }) {
  const esTitulo = v === 'portada' || v === 'titulo' || v === 'seccion';
  return <Text accessibilityRole={esTitulo ? 'header' : undefined} maxFontSizeMultiplier={TOPE[v]} {...p} style={[e[v], style]} />;
}

export function Icono({ d, t = 24, c = color.tinta as string, borde }: { d: string; t?: number; c?: string; borde?: string }) {
  return <Svg width={t} height={t} viewBox="0 0 24 24"><Path d={d} fill={c} stroke={borde} strokeWidth={borde ? 1.4 : 0} strokeLinejoin="round" /></Svg>;
}

/** Ícono relleno con un degradado de neón. */
export function IconoNeon({ d, t, tono }: { d: string; t: number; tono: readonly [string, string] }) {
  const id = `n${tono[0]}${tono[1]}`.replace(/#/g, '');
  return (
    <Svg width={t} height={t} viewBox="0 0 24 24">
      <Defs><Degradado id={id} x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={tono[0]} /><Stop offset="1" stopColor={tono[1]} /></Degradado></Defs>
      <Path d={d} fill={`url(#${id})`} />
    </Svg>
  );
}

export function Placa({ d, tono, t = 48 }: { d: string; tono: readonly [string, string]; t?: number }) {
  return (
    <View style={[e.placa, { width: t, height: t, borderRadius: t * 0.27, borderColor: `${tono[1]}66`, boxShadow: `0 0 ${Math.round(t * 0.22)}px ${tono[1]}40` }]}>
      <IconoNeon d={d} t={t * 0.6} tono={tono} />
    </View>
  );
}

interface BotonProps { texto: string; onPress: () => void; icono?: string; tipo?: 'accion' | 'suave' | 'peligro'; disabled?: boolean; style?: StyleProp<ViewStyle> }
export function Boton({ texto, onPress, icono, tipo = 'accion', disabled, style }: BotonProps) {
  const tinta = tipo === 'peligro' ? color.peligro : color.tinta;
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: !!disabled }} disabled={disabled}
      onPress={() => { toqueSuave(); onPress(); }}
      style={({ pressed }) => [e.boton, tipo === 'accion' && !disabled && e.botonNeon, tipo === 'suave' && e.botonSuave, tipo === 'peligro' && e.botonPeligro, pressed && e.presionado, disabled && e.apagado, style]}>
      {tipo === 'accion' && <LinearGradient colors={degradado.accion} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0.6 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />}
      <View style={e.botonDentro}>
        {icono && <Icono d={icono} t={22} c={tinta} />}
        <Text maxFontSizeMultiplier={1.4} style={[e.botonTexto, { color: tinta, flexShrink: 1 }]}>{texto}</Text>
      </View>
    </Pressable>
  );
}

export function IconoBoton({ d, etiqueta, onPress, c }: { d: string; etiqueta: string; onPress: () => void; c?: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={etiqueta} hitSlop={4}
      onPress={() => { toqueSuave(); onPress(); }} style={({ pressed }) => [e.iconoBoton, pressed && { opacity: 0.6 }]}>
      <Icono d={d} t={26} c={c} />
    </Pressable>
  );
}

export function Barra({ valor, tono = ['#5B7BFF', '#F0609F'], alto = 12, etiqueta }: { valor: number; tono?: readonly [string, string]; alto?: number; etiqueta?: string }) {
  const menos = usarMenosMovimiento();
  const v = Math.max(0, Math.min(1, valor));
  const w = useSharedValue(menos ? v : 0);
  useEffect(() => { w.value = menos ? v : withTiming(v, { duration: 700 }); }, [v, menos, w]);
  const s = useAnimatedStyle(() => ({ width: `${w.value * 100}%` }));
  return (
    <View style={[e.barra, { height: alto }]} accessibilityRole="progressbar" accessibilityLabel={etiqueta} accessibilityValue={{ min: 0, max: 100, now: Math.round(v * 100) }}>
      <Animated.View style={[e.barraLlena, s]}>
        <LinearGradient colors={tono} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ flex: 1 }} />
      </Animated.View>
    </View>
  );
}

export function Ficha({ texto, activa, onPress, icono, c, unica }: { texto: string; activa: boolean; onPress: () => void; icono?: string; c?: string; unica?: boolean }) {
  return (
    <Pressable accessibilityRole={unica ? 'radio' : 'checkbox'} accessibilityState={{ checked: activa }} aria-checked={activa}
      onPress={() => { toqueSuave(); onPress(); }} style={[e.ficha, activa && e.fichaActiva]}>
      {icono && <Icono d={icono} t={20} c={c ?? (activa ? color.durazno : color.suave)} />}
      <T v="fuerte" style={{ fontSize: 16, color: activa ? color.tinta : color.suave }}>{texto}</T>
    </Pressable>
  );
}

export const Fila = ({ children }: { children: ReactNode }) => <View style={e.fila}>{children}</View>;

export function Campo({ etiqueta, style, ...p }: TextInputProps & { etiqueta: string }) {
  const [foco, setFoco] = useState(false);
  return (
    <View style={e.campoCaja}>
      <T v="nota">{etiqueta}</T>
      <TextInput accessibilityLabel={etiqueta} placeholderTextColor="#A78FBD" selectionColor={color.magenta} maxFontSizeMultiplier={1.6} {...p}
        onFocus={() => setFoco(true)} onBlur={() => setFoco(false)}
        style={[e.campo, foco && e.campoFoco, p.multiline && { minHeight: 120, textAlignVertical: 'top' }, style]} />
    </View>
  );
}

export function Interruptor({ titulo, texto, valor, onCambio }: { titulo: string; texto?: string; valor: boolean; onCambio: (v: boolean) => void }) {
  return (
    <View style={e.ajuste}>
      <View style={{ flex: 1 }}><T v="fuerte">{titulo}</T>{texto && <T v="nota">{texto}</T>}</View>
      <Switch accessibilityLabel={titulo} value={valor} onValueChange={onCambio}
        trackColor={{ false: color.linea, true: color.magenta }} thumbColor={color.tinta} ios_backgroundColor={color.linea}
        {...(Platform.OS === 'web' ? { activeThumbColor: color.tinta } as object : {})} />
    </View>
  );
}

/** Pantalla secundaria: encabezado con regreso y contenido desplazable. */
export function Pantalla({ titulo, children, derecha, modal, pie, onAtras, alFinal }: { /** Baja solo cuando crece el contenido, como un chat. */ alFinal?: boolean; titulo: string; children: ReactNode; derecha?: ReactNode; modal?: boolean; pie?: ReactNode; onAtras?: () => void }) {
  const nav = useNavigation();
  const borde = useSafeAreaInsets();
  const lista = useRef<ComponentRef<typeof ScrollView>>(null);
  const bajar = () => lista.current?.scrollToEnd({ animated: true });
  return (
    <KeyboardAvoidingView style={e.pantalla} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[e.cabecera, { paddingTop: borde.top + 6 }]}>
        <IconoBoton d={modal ? mdiClose : mdiArrowLeft} etiqueta={modal ? 'Cerrar' : 'Regresar'} onPress={onAtras ?? nav.goBack} />
        <View style={{ flex: 1 }} />{derecha}
      </View>
      <ScrollView ref={lista} onContentSizeChange={alFinal ? bajar : undefined} onLayout={alFinal ? bajar : undefined}
        keyboardShouldPersistTaps="handled" contentContainerStyle={[e.contenido, { paddingBottom: borde.bottom + 40 }]}>
        <T v="titulo">{titulo}</T>
        {children}
      </ScrollView>
      {pie && <View style={[e.contenido, { paddingTop: 10, paddingBottom: borde.bottom + 14 }]}>{pie}</View>}
    </KeyboardAvoidingView>
  );
}

export function Vacio({ titulo, texto, accion, onPress }: { titulo: string; texto: string; accion?: string; onPress?: () => void }) {
  return (
    <View style={e.vacio}>
      <T v="seccion">{titulo}</T><T style={{ color: color.suave }}>{texto}</T>
      {accion && onPress && <Boton texto={accion} onPress={onPress} />}
    </View>
  );
}
export const Separador = () => <View style={e.separador} />;
