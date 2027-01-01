import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { mdiCalendarMonth, mdiChevronLeft, mdiChevronRight } from '../art/iconos';
import { anioDeMetas, claveDia, fechaConAnio, mesCalendario, nombreDia, nombreMes, sumarDias, sumarMeses } from '../domain/fechas';
import { toqueSuave } from '../services/toque';
import { s } from './PlazoMeta.styles';
import { Ficha, Fila, IconoBoton, T } from './ui';

const INICIALES = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

/** Plazos rápidos y un calendario para escoger un día exacto. */
export function PlazoMeta({ valor, onCambio }: { valor: string; onCambio: (dia: string) => void }) {
  const hoy = claveDia(); const anio = anioDeMetas();
  const plazos: [string, string][] = [
    [sumarDias(hoy, 30), 'En 1 mes'], [sumarDias(hoy, 90), 'En 3 meses'], [sumarDias(hoy, 180), 'En 6 meses'],
    [`${anio}-12-31`, `Fin de ${anio}`],
  ];
  const [abierto, setAbierto] = useState(!plazos.some(([f]) => f === valor));
  return (
    <View style={s.caja}>
      <T v="fuerte">Para cuándo</T>
      <Fila>
        {plazos.map(([f, t]) => <Ficha unica key={t} texto={t} activa={!abierto && valor === f} onPress={() => { setAbierto(false); onCambio(f); }} />)}
        <Ficha unica icono={mdiCalendarMonth} texto="Elegir fecha" activa={abierto} onPress={() => setAbierto(true)} />
      </Fila>
      {abierto && <Calendario valor={valor} hoy={hoy} onCambio={onCambio} />}
      <T v="nota" accessibilityLiveRegion="polite">Hasta el {nombreDia(valor)} {fechaConAnio(valor)}</T>
    </View>
  );
}

function Calendario({ valor, hoy, onCambio }: { valor: string; hoy: string; onCambio: (dia: string) => void }) {
  const [mes, setMes] = useState(valor.slice(0, 7));
  const esteMes = hoy.slice(0, 7);
  return (
    <View style={s.calendario}>
      <View style={s.arriba}>
        {mes > esteMes ? <IconoBoton d={mdiChevronLeft} etiqueta="Mes anterior" onPress={() => setMes(sumarMeses(mes, -1))} /> : <View style={s.hueco} />}
        <T v="fuerte" accessibilityLiveRegion="polite">{nombreMes(mes)}</T>
        <IconoBoton d={mdiChevronRight} etiqueta="Mes siguiente" onPress={() => setMes(sumarMeses(mes, 1))} />
      </View>
      <View style={s.semana} aria-hidden importantForAccessibility="no-hide-descendants">
        {INICIALES.map((l, i) => <View key={i} style={s.celda}><T v="nota">{l}</T></View>)}
      </View>
      {mesCalendario(mes).map((semana, i) => (
        <View key={i} style={s.semana}>
          {semana.map((dia, j) => {
            if (!dia) return <View key={j} style={s.celda} />;
            const pasado = dia < hoy; const elegido = dia === valor;
            return (
              <Pressable key={dia} disabled={pasado} accessibilityRole="button" accessibilityLabel={`${nombreDia(dia)} ${fechaConAnio(dia)}`}
                accessibilityState={{ selected: elegido, disabled: pasado }} onPress={() => { toqueSuave(); onCambio(dia); }} style={s.celda}>
                <View style={[s.dia, dia === hoy && s.hoy, elegido && s.elegido]}>
                  <T v="fuerte" maxFontSizeMultiplier={1.3} style={pasado && !elegido ? s.pasado : undefined}>{Number(dia.slice(8))}</T>
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}
