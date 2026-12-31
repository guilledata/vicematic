import { mdiHelp } from '../../art/iconos';
import { View } from 'react-native';
import { Medalla } from '../../components/Medalla';
import { Barra, Pantalla, T } from '../../components/ui';
import { LOGROS } from '../../data/logros';
import { fechaLarga } from '../../domain/fechas';
import { contexto, usarApp } from '../../store/usarApp';
import { color } from '../../theme/tokens';

export function Logros() {
  const st = usarApp();
  const c = contexto(st);
  const n = LOGROS.filter(l => st.logros[l.id]).length;
  return (
    <Pantalla titulo="Logros">
      <View style={{ gap: 8 }}><Barra valor={n / LOGROS.length} alto={16} etiqueta="Logros desbloqueados" /><T v="nota">{n} de {LOGROS.length} desbloqueados</T></View>
      {[...LOGROS].sort((a, b) => Number(!!st.logros[b.id]) - Number(!!st.logros[a.id])).map(l => {
        const dia = st.logros[l.id]; const oculto = l.secreto && !dia;
        const [v, t] = l.avance(c);
        return (
          <View key={l.id} accessible style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
            <Medalla icono={oculto ? mdiHelp : l.icono} rareza={l.rareza} ganado={!!dia} t={68} />
            <View style={{ flex: 1, gap: 4 }}>
              <T v="fuerte">{oculto ? 'Logro secreto' : l.titulo}</T>
              <T v="nota">{oculto ? 'Sigue jugando tu historia para descubrirlo' : l.texto}</T>
              {dia ? <T v="nota" style={{ color: color.durazno }}>Desbloqueado el {fechaLarga(dia)}</T>
                : !oculto && t > 1 && <><Barra valor={v / t} alto={8} /><T v="nota">{Math.min(v, t)} de {t}</T></>}
            </View>
          </View>
        );
      })}
    </Pantalla>
  );
}
