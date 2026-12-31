import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

/** Abre la hoja de compartir con el archivo, para guardarlo en Archivos, Drive o donde la persona quiera. */
export async function guardarArchivo(nombre: string, contenido: string): Promise<void> {
  const f = new File(Paths.cache, nombre);
  f.create({ overwrite: true });
  f.write(contenido);
  try { await Sharing.shareAsync(f.uri, { mimeType: 'application/json', UTI: 'public.json' }); } finally { f.delete(); }
}

/** Texto del archivo elegido, o null si la persona canceló. */
export async function elegirArchivo(): Promise<string | null> {
  const r = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true });
  if (r.canceled) return null;
  const f = new File(r.assets[0].uri);
  try { return await f.text(); } finally { f.delete(); }
}
