import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Linking, Share, View } from 'react-native';
import { Boton, Campo, Ficha, Fila, Interruptor, Pantalla, Separador, T } from '../../components/ui';
import { AREAS } from '../../data/areas';
import { CONTACTO } from '../../data/legal';
import { VERSION } from '../../data/version';
import { fechaConAnio } from '../../domain/fechas';
import { hayRecordatorios, pedirPermiso, programar } from '../../services/recordatorios';
import { usarApp, type Ajustes as TAjustes } from '../../store/usarApp';
import { usarDiario } from '../../store/usarDiario';
import { color } from '../../theme/tokens';
import { Copia } from './Copia';

export function Ajustes() {
  const nav = useNavigation();
  const { ajustes, ajustar, perfil, editarPerfil, borrarTodo } = usarApp();
  const entradas = usarDiario(x => x.entradas);
  const [nombre, setNombre] = useState(perfil?.nombre ?? '');
  const [seguro, setSeguro] = useState(false);
  const [aviso, setAviso] = useState('');

  const recordar = async (k: 'recordarManana' | 'recordarNoche' | 'recordarAgua', v: boolean) => {
    setAviso('');
    if (v && !(await pedirPermiso())) return setAviso('permiso');
    ajustar({ [k]: v } as Partial<TAjustes>);
    await programar(usarApp.getState().ajustes).catch(() => setAviso('error'));
  };
  const exportar = () => Share.share({
    message: entradas.map(e => `${fechaConAnio(e.dia)}, ${e.hora}\n${e.titulo}\n${e.texto}`).join('\n\n----\n\n'),
  }).catch(() => {});
  const borrar = async () => {
    borrarTodo();
    await programar(usarApp.getState().ajustes).catch(() => {});
  };

  return (
    <Pantalla titulo="Ajustes">
      <Campo etiqueta="Tu nombre o apodo" value={nombre} maxLength={24} onChangeText={setNombre}
        onEndEditing={() => (nombre.trim() ? editarPerfil({ nombre: nombre.trim() }) : setNombre(perfil?.nombre ?? ''))} />
      <T v="seccion">En qué te enfocas</T>
      <T v="nota">Decide qué misiones te sugerimos primero.</T>
      <Fila>
        {AREAS.map(a => {
          const l = perfil?.enfoque ?? []; const si = l.includes(a.id);
          return <Ficha key={a.id} texto={a.nombre} icono={a.icono} activa={si} onPress={() => (!si || l.length > 1) && editarPerfil({ enfoque: si ? l.filter(x => x !== a.id) : [...l, a.id] })} />;
        })}
      </Fila>
      <Separador />
      <T v="seccion">Notificaciones</T>
      <T v="nota">Tu teléfono te avisa aunque la app esté cerrada. Tú eliges cuáles.</T>
      {hayRecordatorios ? (
        <View>
          <Interruptor titulo="Misiones del día" texto="A las 9 de la mañana" valor={ajustes.recordarManana} onCambio={v => recordar('recordarManana', v)} />
          <Interruptor titulo="Beber agua" texto="A las 11, 2 y 5" valor={ajustes.recordarAgua} onCambio={v => recordar('recordarAgua', v)} />
          <Interruptor titulo="Escribir en el diario" texto="A las 9 de la noche" valor={ajustes.recordarNoche} onCambio={v => recordar('recordarNoche', v)} />
        </View>
      ) : (
        <View style={{ gap: 6 }}>
          <T>Misiones del día, a las 9 de la mañana</T>
          <T>Beber agua, a las 11, 2 y 5</T>
          <T>Escribir en el diario, a las 9 de la noche</T>
          <T v="nota">Se activan en la app instalada. En la versión web no están disponibles.</T>
        </View>
      )}
      {aviso === 'permiso' && <View style={{ gap: 10 }}><T>Las notificaciones están apagadas para esta app. Actívalas en los ajustes del teléfono.</T><Boton tipo="suave" texto="Abrir ajustes del teléfono" onPress={() => { Linking.openSettings().catch(() => {}); }} /></View>}
      {aviso === 'error' && <T>No se pudieron programar los avisos. Apaga y vuelve a encender el recordatorio.</T>}
      <Separador />
      <T v="seccion">Experiencia</T>
      <View>
        <Interruptor titulo="Vibración" valor={ajustes.vibracion} onCambio={v => ajustar({ vibracion: v })} />
        <Interruptor titulo="Sonido de olas al respirar" valor={ajustes.sonido} onCambio={v => ajustar({ sonido: v })} />
        <Interruptor titulo="Menos movimiento" texto="Quita animaciones y paralaje" valor={ajustes.menosMovimiento} onCambio={v => ajustar({ menosMovimiento: v })} />
      </View>
      <Separador />
      <Copia />
      <Separador />
      <T v="seccion">Ayuda y datos</T>
      <Boton tipo="suave" texto="Hablar con alguien ahora" onPress={() => nav.navigate('Ayuda')} />
      <Boton tipo="suave" texto="Privacidad y créditos" onPress={() => nav.navigate('Privacidad')} />
      {!!entradas.length && <Boton tipo="suave" texto="Compartir una copia de mi diario" onPress={exportar} />}
      {seguro ? (
        <View style={{ gap: 12 }}>
          <T v="fuerte">Se borrarán tu perfil, misiones, metas, logros, series y diario. No se puede deshacer.</T>
          <Boton tipo="peligro" texto="Sí, borrar todo" onPress={borrar} />
          <Boton tipo="suave" texto="Conservar mis datos" onPress={() => setSeguro(false)} />
        </View>
      ) : <Boton tipo="peligro" texto="Borrar todos mis datos" onPress={() => setSeguro(true)} />}
      <T v="nota" style={{ color: color.suave }}>Versión {VERSION}. Contacto: {CONTACTO}</T>
    </Pantalla>
  );
}
