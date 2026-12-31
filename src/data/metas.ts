import type { AreaId } from '../domain/types';

export interface PlantillaMeta { titulo: string; area: AreaId; pasos: string[] }

export const PLANTILLAS_META: PlantillaMeta[] = [
  { titulo: 'Entrenar todo el año sin abandonar', area: 'fuerza', pasos: ['Elegir dónde y a qué hora', 'Completar las primeras 4 semanas', 'Llegar a 50 entrenamientos', 'Llegar a 100 entrenamientos'] },
  { titulo: 'Correr mi primera carrera', area: 'fuerza', pasos: ['Correr 1 km sin parar', 'Correr 3 km', 'Inscribirme a una carrera', 'Cruzar la meta'] },
  { titulo: 'Comer mejor en casa', area: 'comida', pasos: ['Aprender 5 recetas fáciles', 'Planear una semana completa', 'Cocinar 20 días en un mes'] },
  { titulo: 'Juntar un fondo de emergencia', area: 'dinero', pasos: ['Definir la cantidad', 'Abrir una cuenta aparte', 'Llegar a la mitad', 'Completarlo'] },
  { titulo: 'Hacer un viaje con mi pareja', area: 'pareja', pasos: ['Elegir el destino juntos', 'Armar el presupuesto', 'Reservar', 'Viajar'] },
  { titulo: 'Estar más presente con mi familia', area: 'familia', pasos: ['Fijar un día para vernos', 'Cumplirlo un mes', 'Organizar una salida juntos'] },
  { titulo: 'Leer 12 libros', area: 'mente', pasos: ['Hacer mi lista', 'Terminar el primero', 'Llegar a 6', 'Llegar a 12'] },
  { titulo: 'Meditar 100 días', area: 'espiritu', pasos: ['7 días', '30 días', '60 días', '100 días'] },
  { titulo: 'Lanzar mi proyecto', area: 'trabajo', pasos: ['Escribir la idea en una hoja', 'Hacer la primera versión', 'Enseñársela a 5 personas', 'Publicarlo'] },
  { titulo: 'Dormir bien', area: 'descanso', pasos: ['Definir mi hora de dormir', 'Cumplirla una semana', 'Cumplirla un mes'] },
];
