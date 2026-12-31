import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, type StateStorage } from 'zustand/middleware';

/**
 * Si el sistema niega el almacenamiento (navegador en modo privado, vista previa),
 * la app sigue funcionando en memoria en lugar de fallar.
 */
const memoria = new Map<string, string>();
const seguro: StateStorage = {
  async getItem(k) {
    try { return (await AsyncStorage.getItem(k)) ?? memoria.get(k) ?? null; } catch { return memoria.get(k) ?? null; }
  },
  async setItem(k, v) {
    memoria.set(k, v);
    try { await AsyncStorage.setItem(k, v); } catch { /* queda en memoria */ }
  },
  async removeItem(k) {
    memoria.delete(k);
    try { await AsyncStorage.removeItem(k); } catch { /* nada que borrar */ }
  },
};
export const almacenJSON = createJSONStorage(() => seguro);
