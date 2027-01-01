import { expo } from '../../app.json';

/** En el sitio la calcula scripts/web.mjs y sube con cada publicación. En las demás versiones es la de app.json. */
export const VERSION: string = process.env.EXPO_PUBLIC_VERSION || expo.version;
