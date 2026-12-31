export type ModoInstalar = 'no' | 'iphone' | 'android' | 'otro';

/** Solo aplica en la web: la app de la tienda ya está instalada. Ver instalar.web.ts. */
export const modoInstalar = (): ModoInstalar => 'no';
export const instalarAhora = async (): Promise<boolean> => false;
