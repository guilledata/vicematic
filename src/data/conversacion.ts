import type { AreaId } from '../domain/types';

export type Tono = 'arriba' | 'medio' | 'abajo';
export type Etapa = 'abrir' | 'entender' | 'mirar' | 'cerrar';
export type Tema = 'familia' | 'pareja' | 'amigos' | 'trabajo' | 'dinero' | 'salud' | 'conmigo' | 'futuro';

export const TEMAS: { id: Tema; nombre: string; area: AreaId }[] = [
  { id: 'familia', nombre: 'Mi familia', area: 'familia' }, { id: 'pareja', nombre: 'Mi pareja o alguien que me gusta', area: 'pareja' },
  { id: 'amigos', nombre: 'Mis amigos', area: 'amistad' }, { id: 'trabajo', nombre: 'Trabajo o escuela', area: 'trabajo' },
  { id: 'dinero', nombre: 'Dinero', area: 'dinero' }, { id: 'salud', nombre: 'Mi cuerpo y mi salud', area: 'fuerza' },
  { id: 'conmigo', nombre: 'Yo conmigo', area: 'mente' }, { id: 'futuro', nombre: 'Lo que viene', area: 'espiritu' },
];

/** Preguntas por ánimo y momento de la plática. */
export const PREGUNTAS: Record<Tono, Record<Etapa, string[]>> = {
  arriba: {
    abrir: ['¿Qué pasó hoy que te tiene así?', 'Cuéntame lo mejor de tu día, con detalles.', '¿En qué momento te diste cuenta de que era un buen día?', '¿Qué salió mejor de lo que esperabas?', 'Si hoy fuera una escena de película, ¿cuál sería?', '¿Qué canción le pondrías a este momento y por qué?', '¿Qué te hizo sonreír hoy?', '¿Qué lograste, aunque nadie más lo haya notado?', '¿Qué hay de distinto entre hoy y la semana pasada?', '¿Qué quieres recordar de hoy dentro de un año?'],
    entender: ['¿Quién o qué ayudó a que saliera bien?', '¿Qué hiciste tú para que pasara?', '¿Qué parte te costó más trabajo?', '¿Desde cuándo lo venías buscando?', '¿Qué sentiste justo cuando pasó?', '¿Qué dice esto de ti?', '¿Qué habría pasado si no te hubieras animado?', '¿Qué hábito tuyo tuvo que ver?', '¿Qué fue lo más inesperado?', '¿Qué parte disfrutaste más, el camino o el resultado?'],
    mirar: ['¿Qué parte de eso depende de ti y puedes repetir?', '¿Qué aprendiste que te sirva para un día malo?', '¿Qué miedo resultó más chico de lo que creías?', '¿Qué le dirías a tu yo de hace seis meses?', '¿Qué cosa das por hecha y hoy vale la pena agradecer?', '¿Quién estaría orgulloso de ti si lo supiera?', '¿En qué otra parte de tu vida te vendría bien esta energía?', '¿Qué estás haciendo hoy que antes no te salía?', '¿Qué te gustaría cuidar para que esto dure?', '¿Qué descubriste que te importa mucho?'],
    cerrar: ['¿A quién te gustaría contárselo?', '¿Cómo lo vas a celebrar, aunque sea en chiquito?', '¿A quién le darías las gracias hoy?', '¿Cuál es el siguiente paso más sencillo?', 'Resume tu día en una sola frase.', '¿Qué te prometes para mañana?', '¿Con quién podrías compartir esta buena racha?', '¿Qué nombre le pondrías a este día?', '¿Qué te vas a llevar de hoy cuando te duermas?', '¿Qué vas a hacer esta semana para repetirlo?'],
  },
  medio: {
    abrir: ['¿Qué ocupó más espacio en tu cabeza hoy?', '¿Cómo estuvo tu día, de principio a fin?', 'Si tu día fuera un clima, ¿cuál sería?', '¿Qué fue lo primero que pensaste al despertar?', '¿En qué se te fue más tiempo hoy?', '¿Qué traes pendiente de decir?', '¿Qué fue lo más normal y qué fue lo más raro de hoy?', '¿Cómo llega tu cuerpo a esta hora?', '¿Qué estuviste a punto de hacer y no hiciste?', '¿De qué te gustaría hablar si alguien te preguntara?'],
    entender: ['¿Qué le faltó al día?', '¿Qué te quitó energía hoy?', '¿Qué te dio un poco de energía?', '¿Fue un día tuyo o de los demás?', '¿Qué hiciste en automático?', '¿Hubo algo que te molestó y dejaste pasar?', '¿Con quién te sentiste a gusto hoy?', '¿Qué habrías preferido estar haciendo?', '¿Cuánto descansaste de verdad?', '¿Qué estás posponiendo y por qué crees que es?'],
    mirar: ['¿Hubo algún momento, aunque fuera chico, que valiera la pena?', '¿Qué parte de tu rutina ya no te sirve?', '¿Qué parte de tu rutina sí te sostiene?', '¿Qué te gustaría sentir más seguido?', '¿A qué le dijiste que sí queriendo decir que no?', 'Si hoy se repitiera, ¿qué cambiarías?', '¿Qué te está enseñando esta temporada?', '¿Qué extrañas hacer?', '¿Qué cosa buena está pasando sin hacer ruido?', '¿Qué te pediría tu cuerpo si pudiera hablar?'],
    cerrar: ['¿Qué cosa sencilla mejoraría mañana?', '¿Qué puedes dejar listo hoy para que mañana sea más fácil?', '¿A qué hora te gustaría dormirte hoy?', '¿Qué puedes quitar de tu lista?', '¿A quién podrías mandarle un mensaje?', 'Elige una sola cosa para mañana. ¿Cuál es?', '¿Qué pequeño gusto te puedes dar esta semana?', '¿Qué quieres soltar antes de dormir?', '¿Qué te gustaría poder escribir aquí mañana?', '¿Qué plan te emocionaría para el fin de semana?'],
  },
  abajo: {
    abrir: ['¿Qué es lo que más pesa ahorita? Escríbelo como salga.', '¿Qué pasó? Puedes empezar por donde quieras.', 'Si pudieras decirlo sin que nadie te juzgue, ¿qué dirías?', '¿Dónde lo sientes en el cuerpo?', '¿Qué fue lo más difícil de hoy?', 'Ponle nombre a lo que sientes: ¿enojo, tristeza, miedo, cansancio, otra cosa?', '¿Qué es lo que nadie sabe que estás cargando?', '¿Qué te gustaría que alguien te preguntara?', '¿Qué te trajo hasta aquí hoy?', 'Escribe tres palabras de cómo te sientes y luego cuéntame de una.'],
    entender: ['¿Desde cuándo te sientes así?', '¿Qué lo hizo más pesado hoy?', '¿Pasó algo en concreto o se fue juntando?', '¿Qué necesitabas y no tuviste?', '¿Qué es lo que más te preocupa de esto?', '¿Hay algo de lo que te estés culpando?', '¿Has dormido y comido más o menos bien estos días?', '¿En qué momentos del día se siente más fuerte?', '¿Y en qué momentos afloja, aunque sea poquito?', '¿Quién más sabe cómo te sientes?'],
    mirar: ['¿Qué le dirías a alguien que quieres si te contara esto?', '¿Qué parte de esto sí está en tus manos?', '¿Qué parte no te toca cargar?', '¿Qué te ha ayudado otras veces que te sentiste así?', '¿Qué estás haciendo bien, a pesar de todo?', '¿Qué sería tratarte con más paciencia hoy?', '¿Qué límite te gustaría poner?', '¿Qué es un hecho y qué es un miedo en todo esto?', '¿Quién te hace sentir en calma?', '¿Qué ya superaste que en su momento parecía imposible?'],
    cerrar: ['¿Qué es lo más pequeño que te daría un poco de alivio hoy?', '¿A quién de confianza podrías contarle una parte de esto?', '¿Qué necesitas esta noche: descanso, compañía, silencio?', '¿Qué puedes dejar para mañana sin que pase nada?', '¿Qué te gustaría escuchar ahorita? Escríbetelo.', '¿Qué cosa amable puedes hacer por ti en la próxima hora?', 'Si esto fuera un poco más ligero mañana, ¿qué habría cambiado?', '¿Con qué persona te gustaría estar un rato?', '¿Qué te ayudaría a dormir mejor hoy?', '¿Qué paso chiquito sí te sientes capaz de dar?'],
  },
};

/** Preguntas según el tema elegido. Sirven con cualquier ánimo. */
export const PREGUNTAS_TEMA: Record<Tema, string[]> = {
  familia: ['¿Con quién de tu familia tiene que ver esto?', '¿Qué te gustaría que tu familia entendiera de ti?', '¿Qué conversación tienes pendiente en casa?', '¿Qué te gustaría repetir, y qué no, de cómo creciste?', '¿Cuándo fue la última vez que se rieron juntos?', '¿Qué gesto de alguien de tu familia te ha marcado?', '¿Qué te gustaría agradecerle a alguien de tu casa?'],
  pareja: ['¿Qué está pasando entre ustedes?', '¿Qué necesitas de esa persona y no le has dicho?', '¿Cómo te sientes cuando están juntos?', '¿Qué es lo que más valoras de esa persona?', '¿Qué te da miedo de esta relación?', '¿Cómo te gustaría que fuera su próxima plática?', '¿Sientes que puedes ser tú cuando están juntos? ¿Por qué?'],
  amigos: ['¿En qué amistad estás pensando?', '¿Con quién puedes hablar sin filtros?', '¿Hay alguien a quien extrañes?', '¿Qué amistad te deja con más energía?', '¿Qué amistad te está cansando y por qué?', '¿Qué plan te gustaría proponerles?', '¿Cuándo fue la última vez que pediste ayuda a un amigo?'],
  trabajo: ['¿Qué parte de tu trabajo o escuela te trae así?', '¿Qué tarea te pesa más y cuál te gusta más?', '¿Sientes que se nota tu esfuerzo?', '¿Qué te gustaría pedir y no te animas?', '¿A qué hora logras desconectarte de verdad?', '¿Qué te gustaría estar haciendo dentro de un año?', '¿Qué aprendiste ahí esta semana?'],
  dinero: ['¿Qué es lo que más te preocupa o te alegra de tu dinero ahorita?', '¿Qué gasto te dejó pensando?', '¿Cómo se hablaba de dinero en tu casa?', '¿Qué te daría más tranquilidad este mes?', '¿Para qué te gustaría ahorrar, de corazón?', '¿Qué decisión de dinero te enorgullece?', '¿Con quién podrías hablar de esto sin pena?'],
  salud: ['¿Cómo te has sentido en tu cuerpo estos días?', '¿Qué te está pidiendo tu cuerpo?', '¿Qué hábito te hace sentir mejor cuando lo cumples?', '¿Qué te ha costado cuidar últimamente?', '¿Cómo has dormido?', '¿Cómo le hablas a tu cuerpo cuando te ves al espejo?', '¿Hay algo que convenga revisar con un médico?'],
  conmigo: ['¿Cómo te has hablado hoy por dentro?', '¿Qué te gusta de ti y casi no dices?', '¿Qué te estás exigiendo de más?', '¿Cuándo te sientes más tú?', '¿Qué te gustaría perdonarte?', '¿Qué haces solo porque los demás lo esperan?', '¿Qué parte de ti ha crecido este año?'],
  futuro: ['¿Qué te imaginas cuando piensas en lo que viene?', '¿Qué te emociona y qué te asusta del futuro?', '¿Qué decisión traes en la cabeza?', 'Si supieras que va a salir bien, ¿qué harías?', '¿Qué te gustaría haber intentado antes de que termine el año?', '¿Cómo sería un martes normal en la vida que quieres?', '¿Qué tendrías que soltar para llegar ahí?'],
};

export const DESPEDIDAS: Record<Tono, string[]> = {
  arriba: ['Qué bueno que lo escribiste. Vuelve cuando quieras.', 'Guárdalo: los días buenos también se releen.', 'Disfrútalo, te lo ganaste.', 'Días así son gasolina para los otros.'],
  medio: ['Gracias por ponerlo en palabras. Vuelve cuando quieras.', 'Los días normales también cuentan.', 'Ya quedó fuera de tu cabeza y en papel.', 'Darte este rato ya es cuidarte.'],
  abajo: ['Gracias por ponerlo en palabras. Si mañana sigue pesando, cuéntaselo a alguien de confianza.', 'Soltarlo aquí ya es un paso. No tienes que cargarlo a solas.', 'Tómalo con calma hoy. Si lo necesitas, busca a alguien que te escuche.', 'Lo que sientes importa. Hablarlo con alguien de confianza también ayuda.'],
};
export const TOTAL_PREGUNTAS = [...Object.values(PREGUNTAS).flatMap(e => Object.values(e).flat()), ...Object.values(PREGUNTAS_TEMA).flat()].length;
