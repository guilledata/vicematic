import { StyleSheet } from 'react-native';
import { color, espacio, neon, fuente, SESGO, CONTRA_SESGO } from '../theme/tokens';

export const e = StyleSheet.create({
  // Texto
  /** Textos encima de una ilustración. */
  sobreArte: { textShadowColor: '#07080FE6', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 10 },
  tituloNeon: { textShadowColor: neon.rosa, textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 18 },
  // Los titulares llevan 1.2 de interlineado y un respiro a los lados: con menos, iOS recorta acentos, puntos y colas.
  portada: { fontFamily: fuente.titular, fontSize: 60, lineHeight: 72, paddingHorizontal: 5, marginHorizontal: -5, color: color.tinta },
  titulo: { fontFamily: fuente.titular, fontSize: 40, lineHeight: 48, paddingHorizontal: 4, marginHorizontal: -4, color: color.tinta },
  seccion: { fontFamily: fuente.titular, fontSize: 28, lineHeight: 34, paddingHorizontal: 3, marginHorizontal: -3, color: color.tinta },
  fuerte: { fontFamily: fuente.fuerte, fontSize: 17, lineHeight: 22, color: color.tinta },
  cuerpo: { fontFamily: fuente.cuerpo, fontSize: 16, lineHeight: 23, color: color.tinta },
  nota: { fontFamily: fuente.media, fontSize: 14, lineHeight: 19, color: color.suave },

  // Botón
  boton: { minHeight: 52, justifyContent: 'center', transform: [{ skewX: SESGO }], borderRadius: 8, overflow: 'hidden' },
  botonNeon: { boxShadow: `0 0 18px ${neon.rosa}59` },
  botonDentro: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 22, paddingVertical: 12, transform: [{ skewX: CONTRA_SESGO }] },
  botonTexto: { fontFamily: fuente.fuerte, fontSize: 17, lineHeight: 22, textAlign: 'center' },
  botonSuave: { backgroundColor: color.panel, borderWidth: 1.5, borderColor: `${neon.rosa}80` },
  botonPeligro: { backgroundColor: '#4A1836' },
  apagado: { opacity: 0.45 },
  presionado: { opacity: 0.82, transform: [{ skewX: SESGO }, { scale: 0.98 }] },

  // Ícono de neón en placa negra
  placa: { alignItems: 'center', justifyContent: 'center', backgroundColor: color.noche, borderWidth: 1 },

  // Barra
  barra: { backgroundColor: '#00000055', borderRadius: 3, overflow: 'hidden', transform: [{ skewX: '-24deg' }] },
  barraLlena: { height: '100%', borderRadius: 3, overflow: 'hidden' },

  // Ficha seleccionable
  ficha: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 46, paddingHorizontal: 14, borderRadius: 6, borderWidth: 2, borderColor: color.linea, backgroundColor: color.panel },
  fichaActiva: { borderColor: neon.rosa, backgroundColor: '#2A1230', boxShadow: `0 0 12px ${neon.rosa}66` },
  fila: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },

  // Campo
  campoCaja: { gap: 6 },
  campo: { fontFamily: fuente.cuerpo, fontSize: 17, color: color.tinta, backgroundColor: color.panel, borderWidth: 2, borderColor: color.linea, borderRadius: 6, paddingHorizontal: 14, paddingVertical: 12, minHeight: 50 },
  campoFoco: { borderColor: neon.turquesa, boxShadow: `0 0 12px ${neon.turquesa}4D` },

  // Encabezado de pantalla
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: espacio.s, paddingHorizontal: espacio.l, paddingBottom: espacio.s, minHeight: 52 },
  iconoBoton: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1C1D33E6', borderWidth: 1, borderColor: `${neon.rosa}73` },
  pantalla: { flex: 1, backgroundColor: color.fondo },
  contenido: { paddingHorizontal: espacio.l, paddingBottom: 48, gap: espacio.l, width: '100%', maxWidth: 640, alignSelf: 'center' },

  // Fila de ajuste
  ajuste: { flexDirection: 'row', alignItems: 'center', gap: espacio.m, minHeight: 58, paddingVertical: 8 },
  separador: { height: 1, backgroundColor: color.linea },

  // Vacío
  vacio: { gap: 12, alignItems: 'flex-start', paddingVertical: 8 },
});
