import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Boton, Campo, Ficha, Fila, Pantalla, T } from '../../components/ui';
import { usarMenosMovimiento } from '../../components/usarMenosMovimiento';
import { areaDe } from '../../data/areas';
import { DESPEDIDAS, TEMAS, type Tema, type Tono } from '../../data/conversacion';
import { pideAyuda } from '../../data/diario';
import { guion, sacar } from '../../domain/platica';
import type { Animo } from '../../domain/types';
import { usarApp } from '../../store/usarApp';
import { color } from '../../theme/tokens';
import { AvisoAyuda } from './AvisoAyuda';
import { s } from './Diario.styles';
import { guardarEntrada } from './guardarEntrada';
import { SelectorAnimo } from './SelectorAnimo';

const tonoDe = (a: Animo): Tono => (a === 'genial' || a === 'bien' ? 'arriba' : a === 'normal' ? 'medio' : 'abajo');

/** Conversación guiada con preguntas ya escritas. Funciona sin internet y no envía nada. */
export function Conversacion() {
  const nav = useNavigation();
  const menos = usarMenosMovimiento();
  const [animo, setAnimo] = useState<Animo | null>(null);
  const [listas, setListas] = useState<string[][]>([]);
  const [preguntas, setPreguntas] = useState<string[]>([]);
  const [respuestas, setRespuestas] = useState<string[]>([]);
  const [texto, setTexto] = useState('');
  const [adios, setAdios] = useState('');
  const fin = !!listas.length && respuestas.length >= listas.length;

  /** Saca la siguiente pregunta y la anota para no repetirla en otras pláticas. */
  const nueva = (lista: string[]) => {
    const { preguntasVistas, verPregunta } = usarApp.getState();
    const p = sacar(lista, preguntasVistas);
    verPregunta(p);
    return p;
  };
  const empezar = (tema: Tema | null) => {
    const g = guion(tonoDe(animo!), tema);
    setListas(g); setPreguntas([nueva(g[0])]);
    setAdios(sacar(DESPEDIDAS[tonoDe(animo!)], []));
  };
  const seguir = () => {
    const r = [...respuestas, texto.trim()];
    if (r.length < listas.length) setPreguntas([...preguntas, nueva(listas[r.length])]);
    setRespuestas(r); setTexto('');
  };
  const cambiar = () => setPreguntas([...preguntas.slice(0, -1), nueva(listas[respuestas.length])]);
  const guardar = () => {
    const cuerpo = preguntas.map((q, i) => (respuestas[i] ? `${q}\n${respuestas[i]}` : '')).filter(Boolean).join('\n\n');
    if (cuerpo) guardarEntrada({ animo: animo!, titulo: 'Lo que traía dentro', texto: cuerpo });
    nav.goBack();
  };

  /** El aviso va junto a los botones para que siempre quede a la vista. */
  const ayuda = pideAyuda([...respuestas, texto].join(' ')) && <AvisoAyuda />;
  const pie = !listas.length ? undefined : fin
    ? <View style={{ gap: 8 }}>{ayuda}<Boton texto="Guardar en mi diario" onPress={guardar} /><Boton tipo="suave" texto="Borrar y salir" onPress={nav.goBack} /></View>
    : <View style={{ gap: 10 }}>
        {ayuda}
        <Campo key={respuestas.length} etiqueta="Tu respuesta" value={texto} onChangeText={setTexto} multiline maxLength={2000} style={{ minHeight: 84 }} />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Boton tipo="suave" texto="Otra pregunta" onPress={cambiar} />
          <Boton style={{ flex: 1 }} texto={texto.trim() ? 'Continuar' : 'Pasar'} onPress={seguir} />
        </View>
      </View>;

  return (
    <Pantalla modal titulo="Aquí puedes soltarlo" pie={pie} alFinal={!!listas.length}>
      {!listas.length ? (<>
        <T>Antes de empezar, ¿cómo te sientes?</T>
        <SelectorAnimo valor={animo} onCambio={setAnimo} />
        {animo && (<>
          <T v="seccion">¿De qué se trata?</T>
          <Fila>{TEMAS.map(t => <Ficha unica key={t.id} texto={t.nombre} icono={areaDe(t.area).icono} activa={false} onPress={() => empezar(t.id)} />)}</Fila>
          <Boton tipo="suave" texto="No sé, solo quiero soltarlo" onPress={() => empezar(null)} />
        </>)}
      </>) : (
        <View style={{ gap: 12 }}>
          {preguntas.map((q, i) => (
            <View key={i} style={{ gap: 12 }}>
              <Animated.View key={q} entering={menos ? undefined : FadeInDown.duration(260)} style={[s.burbuja, s.pregunta]}><T>{q}</T></Animated.View>
              {!!respuestas[i] && <View style={[s.burbuja, s.respuesta]}><T style={{ color: color.noche }}>{respuestas[i]}</T></View>}
            </View>
          ))}
          {fin && <View style={[s.burbuja, s.pregunta]}><T>{adios}</T></View>}
        </View>
      )}
    </Pantalla>
  );
}
