import { mdiCog } from '../../art/iconos';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { Medalla } from '../../components/Medalla';
import { PantallaTab } from '../../components/PantallaTab';
import { Barra, Boton, IconoBoton, Placa, T } from '../../components/ui';
import { usarHoy } from '../../components/usarHoy';
import { AREAS } from '../../data/areas';
import { LOGROS } from '../../data/logros';
import { nombreDia, sumarDias } from '../../domain/fechas';
import { mejorRacha, nivelDe, rangoDe } from '../../domain/progreso';
import { statsDe, usarApp, xpTotal } from '../../store/usarApp';
import { color, degradado } from '../../theme/tokens';
import { s } from './Perfil.styles';

export function Perfil() {
  const nav = useNavigation();
  const { dia } = usarHoy();
  const st = usarApp();
  const stats = useMemo(() => statsDe(st.eventos, dia), [st.eventos, dia]);
  const orden = [...AREAS].sort((a, b) => stats[b.id] - stats[a.id]);
  const xp = xpTotal(st);
  const { nivel } = nivelDe(xp);
  const semana = Array.from({ length: 7 }, (_, i) => {
    const d = sumarDias(dia, i - 6);
    return { d, xp: st.eventos.filter(e => e.dia === d).reduce((n, e) => n + e.xp, 0) };
  });
  const tope = Math.max(40, ...semana.map(x => x.xp));
  const ganados = LOGROS.filter(l => st.logros[l.id]);
  const muestra = [...ganados.slice(-3).reverse(), ...LOGROS.filter(l => !st.logros[l.id] && !l.secreto)].slice(0, 3);
  const totales: [string, string | number][] = [
    ['Misiones completas', st.archivo.misiones + st.eventos.filter(e => e.tipo === 'mision').length],
    ['Experiencia', `${xp} XP`], ['Mejor racha', `${mejorRacha(st.dias)} días`], ['Metas cumplidas', st.metas.filter(m => m.cumplida).length],
  ];

  return (
    <PantallaTab arte="equipo" titulo={st.perfil?.nombre ?? ''} texto={`Nivel ${nivel}, ${rangoDe(nivel).toLowerCase()}`}
      derecha={<IconoBoton d={mdiCog} etiqueta="Ajustes" onPress={() => nav.navigate('Ajustes')} />}>
      <View>
        <T v="seccion">Tus stats</T>
        <T v="nota">Suben con cada misión y bajan poco a poco si dejas de cuidarlas.</T>
        <View style={{ marginTop: 10 }}>
          {orden.map(a => (
            <View key={a.id} style={s.stat} accessible accessibilityLabel={`${a.nombre}: ${stats[a.id]} de 100`}>
              <Placa d={a.icono} tono={a.tono} t={40} />
              <View style={{ flex: 1, gap: 5 }}><T v="fuerte">{a.nombre}</T><Barra valor={stats[a.id] / 100} tono={a.tono} /></View>
              <T maxFontSizeMultiplier={1.3} style={s.numero}>{stats[a.id]}</T>
            </View>
          ))}
        </View>
      </View>

      <View style={{ gap: 12 }}>
        <T v="seccion">Últimos 7 días</T>
        <View style={s.semana}>
          {semana.map(x => (
            <View key={x.d} style={s.dia} accessible accessibilityLabel={`${nombreDia(x.d)}: ${x.xp} XP`}>
              {x.xp > 0 && <T v="nota" maxFontSizeMultiplier={1.2}>{x.xp}</T>}
              {x.xp > 0
                ? <LinearGradient colors={degradado.accion} style={[s.columna, { height: Math.max(8, (x.xp / tope) * 78) }]} />
                : <View style={[s.columna, { height: 5, backgroundColor: color.linea }]} />}
              <T v="nota" maxFontSizeMultiplier={1.2} style={x.d === dia && { color: color.durazno }}>{nombreDia(x.d).slice(0, 3)}</T>
            </View>
          ))}
        </View>
      </View>

      <View style={{ gap: 14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <T v="seccion">Logros</T><T v="fuerte" style={{ color: color.durazno }}>{ganados.length} de {LOGROS.length}</T>
        </View>
        <Pressable style={s.logros} accessibilityRole="button" accessibilityLabel="Ver todos los logros" onPress={() => nav.navigate('Logros')}>
          {muestra.map(l => (
            <View key={l.id} style={s.logro}><Medalla icono={l.icono} rareza={l.rareza} ganado={!!st.logros[l.id]} /><T v="fuerte" style={s.logroTexto}>{l.titulo}</T></View>
          ))}
        </Pressable>
        <Boton tipo="suave" texto="Ver todos los logros" onPress={() => nav.navigate('Logros')} />
      </View>

      <View style={s.totales}>
        {totales.map(([t, v]) => <View key={t} style={s.total}><T v="titulo">{v}</T><T v="nota">{t}</T></View>)}
      </View>
    </PantallaTab>
  );
}
