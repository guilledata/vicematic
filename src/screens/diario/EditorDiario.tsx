import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { useState } from 'react';
import { Boton, Campo, Pantalla, T } from '../../components/ui';
import { pideAyuda } from '../../data/diario';
import type { Animo } from '../../domain/types';
import type { Rutas } from '../../navigation/tipos';
import { usarDiario } from '../../store/usarDiario';
import { AvisoAyuda } from './AvisoAyuda';
import { guardarEntrada } from './guardarEntrada';
import { SelectorAnimo } from './SelectorAnimo';

export function EditorDiario() {
  const nav = useNavigation();
  const p = useRoute<RouteProp<Rutas, 'EditorDiario'>>().params;
  const orig = usarDiario.getState().entradas.find(e => e.id === p?.id);
  const [animo, setAnimo] = useState<Animo | null>(orig?.animo ?? null);
  const [titulo, setTitulo] = useState(orig?.titulo ?? p?.titulo ?? '');
  const [texto, setTexto] = useState(orig?.texto ?? '');
  const [error, setError] = useState('');

  const guardar = () => {
    if (!animo) return setError('Elige cómo te sientes para guardar.');
    if (!texto.trim() && !titulo.trim()) return setError('Escribe aunque sea una línea para guardar.');
    guardarEntrada({ id: orig?.id, animo, titulo, texto });
    nav.goBack();
  };
  return (
    <Pantalla modal titulo={orig ? 'Tu entrada' : '¿Cómo te sientes?'} pie={<>{!!error && <T v="nota" style={{ color: '#FFB0B0' }}>{error}</T>}<Boton texto="Guardar entrada" onPress={guardar} /></>}>
      <SelectorAnimo valor={animo} onCambio={a => { setAnimo(a); setError(''); }} />
      <Campo etiqueta="Título (opcional)" value={titulo} onChangeText={setTitulo} maxLength={80} />
      <Campo etiqueta="Tu día" value={texto} onChangeText={t => { setTexto(t); setError(''); }} multiline maxLength={8000} style={{ minHeight: 220 }} placeholder="Escribe como salga" />
      {pideAyuda(`${titulo} ${texto}`) && <AvisoAyuda />}
      {orig && <Boton tipo="peligro" texto="Borrar entrada" onPress={() => { usarDiario.getState().borrar(orig.id); nav.goBack(); }} />}
    </Pantalla>
  );
}
