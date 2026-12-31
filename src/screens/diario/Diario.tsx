import { mdiForum, mdiPencil } from '../../art/iconos';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, View } from 'react-native';
import { PantallaTab } from '../../components/PantallaTab';
import { Boton, Ficha, Fila, Icono, Interruptor, T } from '../../components/ui';
import { animoDe, PUNTOS_DE_PARTIDA } from '../../data/diario';
import { viajar } from '../../navigation/viaje';
import { fechaLarga, nombreDia } from '../../domain/fechas';
import { BIBLIOTECA } from '../../data/misiones';
import { usarApp } from '../../store/usarApp';
import { usarDiario } from '../../store/usarDiario';
import { color } from '../../theme/tokens';
import { s } from './Diario.styles';

const MISION = BIBLIOTECA.find(m => m.actividad === 'diario')!;

export function Diario() {
  const nav = useNavigation();
  const entradas = usarDiario(x => x.entradas);
  const mision = usarApp(x => x.misiones.find(m => m.id === MISION.id && m.activa));
  return (
    <PantallaTab arte="diario" titulo="Diario" texto="Solo tú lo lees. Se guarda en este teléfono y no se envía a ningún lado.">
      <LinearGradient colors={['#2A1230', '#121423']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.invitacion}>
        <View style={s.neon}><T v="titulo" style={s.neonTexto}>¿Necesitas sacarlo?</T></View>
        <T>Contesta unas preguntas cortas, a tu ritmo. Al final lo guardas como entrada o lo borras.</T>
        <Boton texto="Empezar a hablar" icono={mdiForum} onPress={() => viajar(() => nav.navigate('Conversacion'))} />
      </LinearGradient>
      <Boton tipo="suave" texto="Escribir libremente" icono={mdiPencil} onPress={() => nav.navigate('EditorDiario')} />
      <Interruptor titulo="Escribir como misión diaria" texto={`Aparece en Hoy y da ${MISION.xp} XP al guardar una entrada.`} valor={!!mision}
        onCambio={v => (v ? usarApp.getState().agregarMision(MISION) : usarApp.getState().quitarMision(MISION.id))} />
      {entradas.length ? (
        <View>
          <T v="seccion">Tus días</T>
          {entradas.map(e => {
            const a = animoDe(e.animo);
            return (
              <Pressable key={e.id} style={s.entrada} accessibilityRole="button" onPress={() => nav.navigate('EditorDiario', { id: e.id })}>
                <Icono d={a.icono} t={34} c={a.color} />
                <View style={{ flex: 1, gap: 2 }}>
                  <T v="nota">{nombreDia(e.dia)[0].toUpperCase() + nombreDia(e.dia).slice(1)} {fechaLarga(e.dia)}, {e.hora}</T>
                  {!!e.titulo && <T v="fuerte">{e.titulo}</T>}
                  <T numberOfLines={3} style={{ color: color.suave }}>{e.texto}</T>
                </View>
              </Pressable>
            );
          })}
        </View>
      ) : (
        <View style={{ gap: 12 }}>
          <T v="seccion">Para empezar a escribir</T>
          <Fila>{PUNTOS_DE_PARTIDA.map(p => <Ficha unica key={p} texto={p} activa={false} onPress={() => nav.navigate('EditorDiario', { titulo: p })} />)}</Fila>
        </View>
      )}
    </PantallaTab>
  );
}
