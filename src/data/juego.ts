import type { AreaId } from '../domain/types';

/** Retos para las pausas de juego. No nombra ningún videojuego ni usa su arte, mapas o marcas. */
export interface Reto { id: string; titulo: string; haz: string; cuando: string; area: AreaId; xp: number }
const r = (id: string, titulo: string, haz: string, cuando: string, area: AreaId, xp = 10): Reto => ({ id, titulo, haz, cuando, area, xp });

export const RETOS: Reto[] = [
  r('r1', 'Lagartijas', 'Haz 15 lagartijas o las que puedas.', 'cuando tu personaje vaya al gimnasio', 'fuerza', 15),
  r('r3', 'Vaso de agua', 'Levántate y bebe un vaso de agua completo.', 'cuando tu personaje coma o beba', 'agua'),
  r('r4', 'Estiramiento', 'Estira cuello, hombros y muñecas durante un minuto.', 'mientras carga la partida', 'fuerza'),
  r('r7', 'Mensaje a alguien que quieres', 'Escríbele a alguien de tu familia y pregúntale cómo está.', 'cuando suene el teléfono de tu personaje', 'familia'),
  r('r2', 'Sentadillas', 'Haz 10 sentadillas antes de volver a intentarlo.', 'cuando falles una misión', 'fuerza'),
  r('r5', 'Respiración', 'Respira hondo 10 veces con los ojos cerrados.', 'después de una persecución', 'espiritu'),
  r('r9', 'Descanso para la vista', 'Mira a lo lejos durante 20 segundos.', 'cuando se haga de noche en el juego', 'descanso'),
  r('r8', 'Cuarto en orden', 'Guarda cinco cosas que estén fuera de su lugar.', 'cuando cambies la ropa de tu personaje', 'higiene'),
  r('r10', 'Caminata corta', 'Camina 5 minutos por tu casa o tu cuadra.', 'al terminar una misión principal', 'fuerza', 15),
  r('r6', 'Gasto del día', 'Anota un gasto real de hoy.', 'cuando compres algo en el juego', 'dinero'),
  r('r12', 'Plancha', 'Aguanta 30 segundos de plancha.', 'cuando encuentres un coleccionable', 'fuerza', 15),
  r('r11', 'Pregunta sincera', 'Pregúntale a un amigo cómo va su día y escucha la respuesta.', 'cuando salgas a pasear con un personaje', 'amistad'),
  r('r13', 'Fruta en vez de botana', 'Come una fruta antes de seguir.', 'en tu siguiente pausa', 'comida'),
  r('r14', 'Espalda derecha', 'Acomoda tu silla, apoya los pies y endereza la espalda.', 'antes de empezar', 'descanso'),
  r('r15', 'Cara fresca', 'Lávate la cara con agua fría.', 'cuando sientas los ojos cansados', 'higiene'),
  r('r16', 'Detalle para tu pareja', 'Dile a tu pareja algo que te gusta de su forma de ser.', 'cuando dos personajes platiquen', 'pareja'),
  r('r17', 'Tres cosas buenas', 'Di en voz alta tres cosas que agradeces hoy.', 'al ver un atardecer en el juego', 'mente'),
  r('r18', 'Saltos', 'Haz 30 saltos de tijera.', 'mientras reapareces', 'fuerza', 15),
  r('r19', 'Pendiente de dos minutos', 'Termina un pendiente que te tome menos de dos minutos.', 'entre una misión y otra', 'trabajo'),
  r('r20', 'Ventana abierta', 'Abre la ventana y toma aire fresco un minuto.', 'cada hora de juego', 'descanso'),
  r('r21', 'Platos limpios', 'Lava lo que usaste para comer.', 'al guardar la partida', 'familia'),
  r('r22', 'Pantorrillas', 'Haz 20 elevaciones de talón, de pie.', 'durante una escena larga', 'fuerza'),
  r('r23', 'Una página', 'Lee una página de un libro.', 'mientras se descarga una actualización', 'mente'),
  r('r24', 'Cierre del día', 'Deja lista tu ropa de mañana.', 'cuando termines de jugar', 'trabajo'),
];
