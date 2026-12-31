import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Boton, T } from '../../components/ui';
import { instalarAhora, type ModoInstalar } from '../../services/instalar';
import { color } from '../../theme/tokens';
import { s } from './Inicio.styles';

const PASOS: Record<Exclude<ModoInstalar, 'no' | 'android'>, string[]> = {
  iphone: ['Toca el botón Compartir de Safari: un cuadro con una flecha hacia arriba.', 'Elige "Agregar a inicio" y luego "Agregar".', 'Abre VIcematic desde el ícono nuevo.'],
  otro: ['Abre el menú del navegador.', 'Elige "Instalar app" o "Agregar a la pantalla principal".', 'Abre VIcematic desde el ícono nuevo.'],
};

/** Aparece antes de las preguntas, solo en la web y desde un teléfono. */
export function Instalar({ modo, onSeguir, onAtras }: { modo: Exclude<ModoInstalar, 'no'>; onSeguir: () => void; onAtras: () => void }) {
  const borde = useSafeAreaInsets();
  const [ver, setVer] = useState<Exclude<ModoInstalar, 'no'>>(modo);
  const [hecho, setHecho] = useState(false);
  const instalar = async () => { if (await instalarAhora().catch(() => false)) setHecho(true); else setVer('otro'); };
  return (
    <View style={s.hoja}>
      <ScrollView contentContainerStyle={{ paddingTop: borde.top + 36 }}>
        <View style={s.cuerpo}>
          <T v="portada">Agrégala a tu inicio</T>
          <T style={{ color: color.suave }}>Así se abre a pantalla completa y tu avance queda guardado. Si la usas solo en el navegador, el teléfono puede borrarlo cuando pases días sin entrar.</T>
          {hecho ? <T v="fuerte">Lista. Ábrela desde el ícono nuevo de tu pantalla de inicio.</T>
            : ver === 'android' ? <Boton texto="Agregar a inicio" onPress={instalar} />
              : PASOS[ver].map((p, i) => (
                <View key={p} style={s.pasoFila}><T v="titulo" style={s.pasoNumero}>{i + 1}</T><T style={{ flex: 1 }}>{p}</T></View>
              ))}
        </View>
      </ScrollView>
      <View style={[s.acciones, { paddingBottom: borde.bottom + 16 }]}>
        <Boton tipo="suave" texto="Atrás" onPress={onAtras} />
        <Boton tipo="suave" style={{ flex: 1 }} texto="Seguir en el navegador" onPress={onSeguir} />
      </View>
    </View>
  );
}
