import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { usarApp } from '../store/usarApp';

const puede = () => Platform.OS !== 'web' && usarApp.getState().ajustes.vibracion;
export const toqueSuave = () => { if (puede()) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}); };
export const toqueFuerte = () => { if (puede()) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {}); };
export const toqueLogro = () => { if (puede()) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}); };
