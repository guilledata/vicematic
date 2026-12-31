import { useState } from 'react';
import { View } from 'react-native';
import { Boton, T } from '../../components/ui';
import { usarRecuperar } from '../../components/usarRecuperar';
import { claveDia, fechaConAnio } from '../../domain/fechas';
import { crearRespaldo, type DatosRespaldo, type Respaldo } from '../../domain/respaldo';
import { guardarArchivo } from '../../services/archivos';
import { programar } from '../../services/recordatorios';
import { usarApp } from '../../store/usarApp';
import { usarDiario } from '../../store/usarDiario';

/** Guardar y recuperar todo el avance con un archivo. */
export function Copia() {
  const [nueva, setNueva] = useState<Respaldo | null>(null);
  const [nota, setNota] = useState('');
  const { elegir, error } = usarRecuperar(r => { setNota(''); setNueva(r); });

  const guardar = async () => {
    setNota('');
    const hoy = claveDia();
    const texto = crearRespaldo(usarApp.getState() as DatosRespaldo, usarDiario.getState().entradas, hoy);
    try { await guardarArchivo(`vicematic-${hoy}.json`, texto); } catch { setNota('No se pudo guardar la copia. Inténtalo otra vez.'); }
  };
  const reemplazar = async () => {
    if (!nueva) return;
    usarApp.getState().restaurar(nueva);
    setNueva(null); setNota('Listo, recuperaste tu avance. Si usas recordatorios, vuelve a encenderlos.');
    await programar(usarApp.getState().ajustes).catch(() => {});
  };

  return (
    <View style={{ gap: 12 }}>
      <T v="seccion">Copia de tu avance</T>
      <T v="nota">Guarda un archivo con todo tu avance para no perderlo o pasarlo a otro teléfono. Incluye tu diario: guárdalo donde solo tú lo veas.</T>
      {nueva ? (<>
        <T v="fuerte">La copia es de {nueva.datos.perfil.nombre}{/^\d{4}-\d{2}-\d{2}$/.test(nueva.creado) ? `, del ${fechaConAnio(nueva.creado)}` : ''}. Reemplazará todo lo que hay en este teléfono.</T>
        <Boton tipo="peligro" texto="Sí, reemplazar" onPress={reemplazar} />
        <Boton tipo="suave" texto="Conservar lo que tengo" onPress={() => setNueva(null)} />
      </>) : (<>
        <Boton tipo="suave" texto="Guardar una copia" onPress={guardar} />
        <Boton tipo="suave" texto="Recuperar una copia" onPress={elegir} />
      </>)}
      {!!(error || nota) && <T accessibilityLiveRegion="polite">{error || nota}</T>}
    </View>
  );
}
