import type { Actividad } from '../domain/types';
export type Rutas = {
  Tabs: undefined;
  EditorMision: { id?: string } | undefined;
  Biblioteca: undefined;
  EditorMeta: { id?: string } | undefined;
  DetalleMeta: { id: string };
  EditorDiario: { id?: string; titulo?: string } | undefined;
  Conversacion: undefined;
  Actividad: { tipo: Exclude<Actividad, 'diario'>; misionId?: string };
  Logros: undefined;
  Ajustes: undefined;
  Privacidad: undefined;
  Ayuda: undefined;
};
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation { interface RootParamList extends Rutas {} }
}
