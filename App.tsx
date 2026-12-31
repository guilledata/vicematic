import { SofiaSans_400Regular } from '@expo-google-fonts/sofia-sans/400Regular';
import { SofiaSans_600SemiBold } from '@expo-google-fonts/sofia-sans/600SemiBold';
import { SofiaSans_800ExtraBold } from '@expo-google-fonts/sofia-sans/800ExtraBold';
import { SofiaSansExtraCondensed_900Black_Italic } from '@expo-google-fonts/sofia-sans-extra-condensed/900Black_Italic';
import { MsMadi_400Regular } from '@expo-google-fonts/ms-madi/400Regular';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Celebracion } from './src/components/Celebracion';
import { Cortina } from './src/navigation/Cortina';
import { Navegacion } from './src/navigation/Navegacion';
import { Inicio } from './src/screens/inicio/Inicio';
import { usarApp } from './src/store/usarApp';
import { color } from './src/theme/tokens';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [fuentes, falla] = useFonts({ SofiaSans_400Regular, SofiaSans_600SemiBold, SofiaSans_800ExtraBold, SofiaSansExtraCondensed_900Black_Italic, MsMadi_400Regular });
  const listo = usarApp(s => s.listo);
  const perfil = usarApp(s => s.perfil);
  const visible = listo && (fuentes || !!falla);

  useEffect(() => {
    if (!visible) return;
    usarApp.getState().compactar();
    SplashScreen.hideAsync().catch(() => {});
  }, [visible]);

  if (!visible) return <View style={{ flex: 1, backgroundColor: color.noche }} />;
  return (
    <SafeAreaProvider style={{ backgroundColor: color.noche }}>
      <StatusBar style="light" />
      {perfil ? <Navegacion /> : <Inicio />}
      <Cortina />
      <Celebracion />
    </SafeAreaProvider>
  );
}
