import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { ESCENA_DE_AREA, ESCENAS } from '../../art/ilustraciones';
import { PantallaTab } from '../../components/PantallaTab';
import { Barra, Boton, T } from '../../components/ui';
import { usarHoy } from '../../components/usarHoy';
import { RETOS } from '../../data/juego';
import { claveSemana } from '../../domain/fechas';
import { horas, minutosVividos } from '../../domain/vivido';
import { avisarFinDeJuego, quitarFinDeJuego } from '../../services/recordatorios';
import { usarApp } from '../../store/usarApp';
import { s } from './Juego.styles';
import { Perilla, Reloj } from './Perilla';

const LADO = 270;
const dos = (n: number) => String(n).padStart(2, '0');
const reloj = (seg: number) => {
  const h = Math.floor(seg / 3600); const m = Math.floor((seg % 3600) / 60);
  return h ? `${h}:${dos(m)}:${dos(seg % 60)}` : `${m}:${dos(seg % 60)}`;
};

/** Cronómetro del tiempo de videojuego, balance de la semana y retos para las pausas. */
export function Juego() {
  const nav = useNavigation();
  const { dia } = usarHoy();
  const { eventos, misiones, partida, partidas, iniciarPartida, terminarPartida, registrar } = usarApp();
  const [min, setMin] = useState(60);
  const [ahora, setAhora] = useState(Date.now());
  const [reto, setReto] = useState(() => Math.floor(Math.random() * RETOS.length));

  useEffect(() => {
    if (!partida) return;
    setAhora(Date.now());
    const t = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(t);
  }, [partida]);

  const lunes = claveSemana(dia);
  const vividos = minutosVividos(eventos, misiones, lunes);
  const jugados = partidas.filter(p => p.dia >= lunes).reduce((n, p) => n + p.minutos, 0);
  const mayor = Math.max(vividos, jugados, 1);
  const seg = partida ? Math.max(0, Math.round((ahora - partida.inicio) / 1000)) : 0;
  const total = partida ? partida.minutos * 60 : 1;
  const resta = total - seg;
  const r = RETOS[reto];
  const yaHecho = eventos.some(e => e.tipo === 'reto' && e.ref === r.id && e.dia === dia);

  const empezar = () => { iniciarPartida(min); avisarFinDeJuego(min).catch(() => {}); };
  const terminar = () => { terminarPartida(); quitarFinDeJuego().catch(() => {}); };
  const cumplir = () => {
    registrar({ tipo: 'reto', ref: r.id, titulo: r.titulo, area: r.area, xp: r.xp }, 'Reto cumplido');
    setReto((reto + 1) % RETOS.length);
  };

  return (
    <PantallaTab arte="partida" titulo="Partida" texto="Cronometra aquí tu tiempo de videojuego. Decide cuánto vas a jugar antes de encender la consola.">
      <LinearGradient colors={['#1A1440', '#121423']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.panel}>
        {partida ? (
          <>
            <T v="titulo">{resta > 0 ? 'Jugando' : 'Se acabó tu tiempo'}</T>
            <Reloj lado={LADO} resta={resta} total={total}>
              <T v="nota">{resta > 0 ? 'Te quedan' : 'Te pasaste por'}</T>
              <T style={[s.reloj, { fontSize: Math.abs(resta) >= 3600 ? 50 : 64, lineHeight: 77 }]} maxFontSizeMultiplier={1}>{reloj(Math.abs(resta))}</T>
            </Reloj>
            <T style={{ textAlign: 'center' }}>{resta > 0 ? 'Cada hora levántate, bebe agua y descansa la vista.' : 'Buen momento para guardar la partida y levantarte.'}</T>
            <Boton texto="Terminar de jugar" onPress={terminar} />
          </>
        ) : (
          <>
            <T v="titulo">¿Cuánto tiempo vas a jugar?</T>
            <Perilla valor={min} onCambio={setMin} onAgarre={si => nav.setOptions({ swipeEnabled: !si })} lado={LADO} />
            <Boton texto={`Empezar a jugar ${horas(min)}`} onPress={empezar} />
          </>
        )}
      </LinearGradient>

      <View style={s.balance}>
        <T v="seccion">Tu semana</T>
        <View style={s.balanceFila}>
          <View style={s.entre}><T v="fuerte">Viviendo tu vida</T><T v="fuerte">{horas(vividos)}</T></View>
          <Barra valor={vividos / mayor} etiqueta="Tiempo dedicado a tu vida real" />
        </View>
        <View style={s.balanceFila}>
          <View style={s.entre}><T v="fuerte">Jugando videojuegos</T><T v="fuerte">{horas(jugados)}</T></View>
          <Barra valor={jugados / mayor} tono={['#6BE3E0', '#2A7FD0']} etiqueta="Tiempo de videojuego" />
        </View>
        <T v="nota">El tiempo de tu vida real es un estimado, según lo que duran las misiones que completaste.</T>
      </View>

      <View style={s.reto}>
        <View style={s.retoArte}>
          <Image source={ESCENAS[ESCENA_DE_AREA[r.area]]} style={s.retoImagen} resizeMode="cover" />
          <LinearGradient colors={['#1C1D3300', '#1C1D33']} locations={[0.3, 1]} style={StyleSheet.absoluteFill} />
          <T v="nota">Reto para tu pausa</T>
          <T v="titulo">{r.titulo}</T>
        </View>
        <View style={s.retoTexto}>
          <T>{r.haz}</T>
          <T v="nota">Hazlo {r.cuando}.</T>
          <View style={s.acciones}>
            <Boton disabled={yaHecho} texto={yaHecho ? 'Hecho hoy' : `Lo hice, +${r.xp} XP`} style={{ flexGrow: 1 }} onPress={cumplir} />
            <Boton texto="Otro" tipo="suave" onPress={() => setReto((reto + 1) % RETOS.length)} />
          </View>
        </View>
      </View>
    </PantallaTab>
  );
}
