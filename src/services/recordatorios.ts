import { Platform } from 'react-native';
import { usarApp, type Ajustes } from '../store/usarApp';

type Clave = 'recordarManana' | 'recordarNoche' | 'recordarAgua';
const AVISOS: Record<Clave, { hora: number; titulo: string; texto: string }[]> = {
  recordarManana: [{ hora: 9, titulo: 'Nuevo día, nuevas misiones', texto: 'Mira qué tienes para hoy.' }],
  recordarNoche: [{ hora: 21, titulo: '¿Cómo estuvo el día?', texto: 'Escribe unas líneas en tu diario.' }],
  recordarAgua: [11, 14, 17].map(hora => ({ hora, titulo: 'Pausa para agua', texto: 'Toma un vaso y súmalo a tu misión.' })),
};
const CANAL = 'recordatorios'; const JUEGO = 'fin-de-juego';

export const hayRecordatorios = Platform.OS !== 'web';

/** Pide permiso solo cuando la persona activa un recordatorio o pone el reloj de juego. */
export async function pedirPermiso(): Promise<boolean> {
  if (!hayRecordatorios) return false;
  const N = await import('expo-notifications');
  if (Platform.OS === 'android') {
    await N.setNotificationChannelAsync(CANAL, { name: 'Recordatorios', importance: N.AndroidImportance.DEFAULT });
  }
  const actual = await N.getPermissionsAsync();
  if (actual.granted) return true;
  if (!actual.canAskAgain) return false;
  return (await N.requestPermissionsAsync()).granted;
}

/** Vuelve a programar todo desde cero: así nunca quedan avisos duplicados. Son locales, sin servidor. */
export async function programar(a: Ajustes) {
  if (!hayRecordatorios) return;
  const N = await import('expo-notifications');
  for (const n of await N.getAllScheduledNotificationsAsync()) {
    if (n.identifier !== JUEGO) await N.cancelScheduledNotificationAsync(n.identifier);
  }
  for (const k of Object.keys(AVISOS) as Clave[]) {
    if (!a[k]) continue;
    for (const v of AVISOS[k]) {
      await N.scheduleNotificationAsync({
        content: { title: v.titulo, body: v.texto },
        trigger: { type: N.SchedulableTriggerInputTypes.DAILY, hour: v.hora, minute: 0, channelId: CANAL },
      });
    }
  }
}

/** Avisa cuando se acaba el tiempo de juego, aunque la app esté cerrada. */
export async function avisarFinDeJuego(minutos: number) {
  if (!(await pedirPermiso())) return;
  const N = await import('expo-notifications');
  // Si la persona terminó mientras respondía al permiso, ya no hay nada que avisar.
  const { partida } = usarApp.getState();
  if (!partida) return;
  const falta = Math.round((partida.inicio + minutos * 60000 - Date.now()) / 1000);
  if (falta < 1) return;
  await N.scheduleNotificationAsync({
    identifier: JUEGO,
    content: { title: 'Se acabó tu tiempo de juego', body: 'Guarda la partida, levántate y toma agua.' },
    trigger: { type: N.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: falta, channelId: CANAL },
  });
}
export async function quitarFinDeJuego() {
  if (!hayRecordatorios) return;
  const N = await import('expo-notifications');
  await N.cancelScheduledNotificationAsync(JUEGO);
}
