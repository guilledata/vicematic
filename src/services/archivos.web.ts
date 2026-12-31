/** Descarga el archivo. En iPhone abre la hoja de compartir, porque una app agregada a inicio no sabe descargar. */
export async function guardarArchivo(nombre: string, contenido: string): Promise<void> {
  const archivo = new File([contenido], nombre, { type: 'application/json' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [archivo] })) {
    try { return await navigator.share({ files: [archivo] }); } catch (e) { if ((e as Error).name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(archivo);
  const a = document.createElement('a');
  a.href = url; a.download = nombre;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

/** Texto del archivo elegido, o null si la persona canceló. */
export function elegirArchivo(): Promise<string | null> {
  return new Promise((listo, falla) => {
    const c = document.createElement('input');
    c.type = 'file'; c.accept = '.json,application/json';
    c.onchange = () => { const f = c.files?.[0]; if (f) f.text().then(listo, falla); else listo(null); };
    c.oncancel = () => listo(null);
    c.click();
  });
}
