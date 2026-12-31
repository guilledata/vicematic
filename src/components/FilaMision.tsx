import { mdiCheckBold, mdiPlay, mdiPlus } from '../art/iconos';
import { useNavigation } from '@react-navigation/native';
import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { areaDe } from '../data/areas';
import type { Mision } from '../domain/types';
import { viajar } from '../navigation/viaje';
import { toqueSuave } from '../services/toque';
import { usarApp } from '../store/usarApp';
import { color } from '../theme/tokens';
import { s } from './FilaMision.styles';
import { Icono, Placa, T } from './ui';

/** Una misión: tocar el texto la abre, tocar el recuadro la avanza (o deshace si ya está). */
export const FilaMision = memo(function FilaMision({ m, avance }: { m: Mision; avance: number }) {
  const nav = useNavigation();
  const avanzar = usarApp(x => x.avanzar);
  const retroceder = usarApp(x => x.retroceder);
  const area = areaDe(m.area);
  const hecha = avance >= m.meta;

  const actuar = () => {
    toqueSuave();
    if (hecha) return retroceder(m.id);
    if (m.actividad === 'diario') return nav.navigate('EditorDiario');
    if (m.actividad) { const tipo = m.actividad; return viajar(() => nav.navigate('Actividad', { tipo, misionId: m.id })); }
    avanzar(m.id);
  };
  const icono = hecha ? mdiCheckBold : m.actividad ? mdiPlay : m.meta > 1 ? mdiPlus : null;
  const accion = hecha ? 'Deshacer' : m.actividad ? 'Empezar' : m.meta > 1 ? `Sumar uno a` : 'Completar';

  return (
    <View style={s.fila}>
      <Placa d={area.icono} tono={area.tono} />
      <Pressable style={s.textos} accessibilityRole="button" accessibilityHint="Abre la misión para editarla"
        onPress={() => nav.navigate('EditorMision', { id: m.id })}>
        <T v="fuerte" style={hecha && s.hecha}>{m.titulo}</T>
        <T v="nota">{m.meta > 1 ? `${avance} de ${m.meta} ${m.unidad ?? 'veces'}` : area.nombre}, {m.xp} XP</T>
        {m.meta > 1 && (
          <View style={s.tramos}>
            {Array.from({ length: m.meta }, (_, i) => <View key={i} style={[s.tramo, i < avance && { backgroundColor: area.tono[0] }]} />)}
          </View>
        )}
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={`${accion}: ${m.titulo}`} hitSlop={6} onPress={actuar}
        style={({ pressed }) => [s.marca, hecha && s.marcaLlena, pressed && { opacity: 0.6 }]}>
        {icono && <Icono d={icono} t={26} c={hecha ? color.noche : color.durazno} />}
      </Pressable>
    </View>
  );
});
