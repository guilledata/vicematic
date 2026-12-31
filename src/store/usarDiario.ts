import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Entrada } from '../domain/types';
import { almacenJSON } from './almacen';

interface EstadoDiario {
  entradas: Entrada[];
  guardar: (e: Entrada) => void;
  borrar: (id: string) => void;
  vaciar: () => void;
}

/** El diario vive aparte para no reescribir todos los textos con cada misión marcada. */
export const usarDiario = create<EstadoDiario>()(persist((set) => ({
  entradas: [],
  guardar: e => set(s => ({
    entradas: s.entradas.some(x => x.id === e.id)
      ? s.entradas.map(x => (x.id === e.id ? e : x))
      : [e, ...s.entradas],
  })),
  borrar: id => set(s => ({ entradas: s.entradas.filter(x => x.id !== id) })),
  vaciar: () => set({ entradas: [] }),
}), { name: 'mh.diario', version: 1, storage: almacenJSON, partialize: s => ({ entradas: s.entradas }) }));
