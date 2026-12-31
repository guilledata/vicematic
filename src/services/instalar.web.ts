import type { ModoInstalar } from './instalar';

interface AvisoInstalar extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }
let aviso: AvisoInstalar | null = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); aviso = e as AvisoInstalar; });

/**
 * En teléfono y abierta como pestaña conviene agregarla a inicio antes de empezar: Safari borra los datos
 * de una página tras 7 días sin visitarla y no los comparte con el ícono de inicio.
 */
export function modoInstalar(): ModoInstalar {
  const instalada = matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
  if (instalada || window.self !== window.top || !matchMedia('(pointer: coarse)').matches) return 'no';
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) return 'iphone';
  return aviso ? 'android' : 'otro';
}

/** Android muestra su propia ventana para instalar. Devuelve true si la persona aceptó. */
export async function instalarAhora(): Promise<boolean> {
  if (!aviso) return false;
  const a = aviso; aviso = null;
  await a.prompt();
  return (await a.userChoice).outcome === 'accepted';
}
