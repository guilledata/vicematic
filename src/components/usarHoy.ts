import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { claveDia } from '../domain/fechas';

const ahora = () => ({ dia: claveDia(), hora: new Date().getHours() });

/** Día y hora vigentes: se actualizan al volver a la app y cada minuto, para que el día cambie a medianoche. */
export function usarHoy() {
  const [v, setV] = useState(ahora);
  useEffect(() => {
    const revisar = () => setV(p => { const n = ahora(); return n.dia === p.dia && n.hora === p.hora ? p : n; });
    const t = setInterval(revisar, 60000);
    const sub = AppState.addEventListener('change', revisar);
    return () => { clearInterval(t); sub.remove(); };
  }, []);
  return v;
}
