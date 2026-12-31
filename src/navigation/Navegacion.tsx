import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { usarMenosMovimiento } from '../components/usarMenosMovimiento';
import { Actividad } from '../screens/actividades/Actividad';
import { Ajustes } from '../screens/ajustes/Ajustes';
import { Ayuda } from '../screens/ajustes/Ayuda';
import { Privacidad } from '../screens/ajustes/Privacidad';
import { Conversacion } from '../screens/diario/Conversacion';
import { Diario } from '../screens/diario/Diario';
import { EditorDiario } from '../screens/diario/EditorDiario';
import { Biblioteca } from '../screens/hoy/Biblioteca';
import { EditorMision } from '../screens/hoy/EditorMision';
import { Hoy } from '../screens/hoy/Hoy';
import { Juego } from '../screens/juego/Juego';
import { DetalleMeta } from '../screens/metas/DetalleMeta';
import { EditorMeta } from '../screens/metas/EditorMeta';
import { Metas } from '../screens/metas/Metas';
import { Logros } from '../screens/perfil/Logros';
import { Perfil } from '../screens/perfil/Perfil';
import { color } from '../theme/tokens';
import { BarraTabs } from './BarraTabs';
import type { Rutas } from './tipos';

const Pila = createNativeStackNavigator<Rutas>();
const Tab = createMaterialTopTabNavigator();
const tema = { ...DarkTheme, colors: { ...DarkTheme.colors, background: color.fondo, card: color.fondo, primary: color.magenta, text: color.tinta } };

/** Las pestañas se deslizan con el dedo o al tocar la barra de abajo. */
function Tabs() {
  const menos = usarMenosMovimiento();
  return (
    <Tab.Navigator tabBarPosition="bottom" tabBar={p => <BarraTabs {...p} />} screenOptions={{ animationEnabled: !menos, lazy: true, lazyPreloadDistance: 1, sceneStyle: { backgroundColor: color.fondo } }}>
      <Tab.Screen name="Hoy" component={Hoy} />
      <Tab.Screen name="Metas" component={Metas} />
      <Tab.Screen name="Perfil" component={Perfil} />
      <Tab.Screen name="Diario" component={Diario} />
      <Tab.Screen name="Partida" component={Juego} />
    </Tab.Navigator>
  );
}

export function Navegacion() {
  const menos = usarMenosMovimiento();
  const hoja = { animation: menos ? 'fade' : 'slide_from_bottom' } as const;
  return (
    <NavigationContainer theme={tema} documentTitle={{ enabled: false }}>
      <Pila.Navigator screenOptions={{ headerShown: false, animation: menos ? 'fade' : 'slide_from_right', contentStyle: { backgroundColor: color.fondo } }}>
        <Pila.Screen name="Tabs" component={Tabs} />
        <Pila.Screen name="Biblioteca" component={Biblioteca} />
        <Pila.Screen name="DetalleMeta" component={DetalleMeta} />
        <Pila.Screen name="Logros" component={Logros} />
        <Pila.Screen name="Ajustes" component={Ajustes} />
        <Pila.Screen name="Privacidad" component={Privacidad} />
        <Pila.Screen name="Ayuda" component={Ayuda} />
        <Pila.Screen name="EditorMision" component={EditorMision} options={hoja} />
        <Pila.Screen name="EditorMeta" component={EditorMeta} options={hoja} />
        <Pila.Screen name="EditorDiario" component={EditorDiario} options={hoja} />
        <Pila.Screen name="Conversacion" component={Conversacion} options={hoja} />
        <Pila.Screen name="Actividad" component={Actividad} options={hoja} />
      </Pila.Navigator>
    </NavigationContainer>
  );
}
