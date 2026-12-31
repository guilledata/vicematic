import { useState } from 'react';
import { leerRespaldo, type Respaldo } from '../domain/respaldo';
import { elegirArchivo } from '../services/archivos';

/** Pide el archivo y lo revisa. Quien lo usa decide cuándo reemplazar los datos. */
export function usarRecuperar(alLeer: (r: Respaldo) => void) {
  const [error, setError] = useState('');
  const elegir = async () => {
    setError('');
    try {
      const t = await elegirArchivo();
      if (t === null) return;
      const r = leerRespaldo(t);
      if (r) alLeer(r); else setError('Ese archivo no es una copia de VIcematic. Busca uno que empiece con "vicematic-".');
    } catch { setError('No se pudo abrir el archivo. Inténtalo otra vez.'); }
  };
  return { elegir, error };
}
