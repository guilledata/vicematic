const dos = (n: number) => String(n).padStart(2, '0');

/** Fecha local AAAA-MM-DD (nunca UTC: el día cambia a medianoche del usuario). */
export function claveDia(d: Date = new Date()): string {
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}

export function deClave(clave: string): Date {
  const [a, m, d] = clave.split('-').map(Number);
  return new Date(a, m - 1, d, 12);
}

export function sumarDias(clave: string, n: number): string {
  const d = deClave(clave);
  d.setDate(d.getDate() + n);
  return claveDia(d);
}

export function diasEntre(desde: string, hasta: string): number {
  return Math.round((deClave(hasta).getTime() - deClave(desde).getTime()) / 86400000);
}

/** Lunes de la semana a la que pertenece el día. */
export function claveSemana(clave: string): string {
  const dia = (deClave(clave).getDay() + 6) % 7;
  return sumarDias(clave, -dia);
}

/** En noviembre y diciembre ya se planea el año siguiente. */
export function anioDeMetas(d: Date = new Date()): number {
  return d.getMonth() >= 10 ? d.getFullYear() + 1 : d.getFullYear();
}

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto',
  'septiembre', 'octubre', 'noviembre', 'diciembre'];

export const nombreDia = (clave: string) => DIAS[deClave(clave).getDay()];

export function fechaLarga(clave: string): string {
  const d = deClave(clave);
  return `${d.getDate()} de ${MESES[d.getMonth()]}`;
}

export function fechaConAnio(clave: string): string {
  return `${fechaLarga(clave)} de ${deClave(clave).getFullYear()}`;
}

/** Los meses se escriben AAAA-MM. */
export function sumarMeses(mes: string, n: number): string {
  const [a, m] = mes.split('-').map(Number);
  return claveDia(new Date(a, m - 1 + n, 1, 12)).slice(0, 7);
}

export function nombreMes(mes: string): string {
  const [a, m] = mes.split('-').map(Number);
  return `${MESES[m - 1][0].toUpperCase()}${MESES[m - 1].slice(1)} de ${a}`;
}

/** Semanas del mes, de lunes a domingo. Los huecos de otros meses van vacíos. */
export function mesCalendario(mes: string): (string | null)[][] {
  const [a, m] = mes.split('-').map(Number);
  const antes = (new Date(a, m - 1, 1, 12).getDay() + 6) % 7;
  const dias = new Date(a, m, 0, 12).getDate();
  return Array.from({ length: Math.ceil((antes + dias) / 7) }, (_, i) => Array.from({ length: 7 }, (_, j) => {
    const d = i * 7 + j - antes + 1;
    return d > 0 && d <= dias ? `${mes}-${dos(d)}` : null;
  }));
}

export type Momento = 'manana' | 'tarde' | 'noche';

export function momentoDelDia(h: number): Momento {
  return h >= 5 && h < 12 ? 'manana' : h >= 12 && h < 19 ? 'tarde' : 'noche';
}

const SALUDOS: Record<Momento, string> = { manana: 'Buenos días', tarde: 'Buenas tardes', noche: 'Buenas noches' };
/** El saludo y el paisaje cambian a la misma hora. */
export const saludo = (h: number) => SALUDOS[momentoDelDia(h)];
