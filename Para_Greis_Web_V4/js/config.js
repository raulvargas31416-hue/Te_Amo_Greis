// ✏️ EDITA AQUÍ: textos, fechas, fotos y mensajes. No necesitas tocar nada más.
const CONFIG = {
  nombre: "Greis",
  inicio: "2026-10-14T00:00:00",        // desde cuándo la amas
  cumple: { mes: 3, dia: 25 },           // su cumpleaños (25 de marzo)

  // CANCIONES: pon los archivos en assets/ con estos nombres. La primera suena al abrir el regalo.
  canciones: [
    { src: "assets/cancion.mp3",  portada: "assets/portada.jpg",  titulo: "Die for you my Greis", artista: "The Weeknd" },
    { src: "assets/cancion2.mp3", portada: "assets/portada2.jpg", titulo: "Frances Limon",       artista: "Los enanitos verdes" },
    { src: "assets/cancion3.mp3", portada: "assets/portada3.jpg", titulo: "Love",       artista: "Wave to earth" }
  ],
  voz: "assets/mensaje.mp3",

  mensajes: [
  "Eres mi lugar favorito en el mundo.",
  "Contigo hasta el silencio se siente bonito.",
  "Que este año te abrace tan fuerte",
  "como yo quiero abrazarte."
],

  carta: [
  "Greis, hay personas que a veces llegan y lo cambian todo sin pedir permiso... y tú llegaste así: con tu risa,tu bonita forma de amar y la pureza de tu cora.",
  "Te amo por cómo eres, por cómo luchas y por cómo haces especial hasta lo más pequeño que podamos tener, me inspiras, me acompañas y me haces querer ser mejor cada día y lo hare por ti.",
  "No debe haber motivo como fecha para celebrar pero hoy celebro tu vida y todo lo maravilloso que eres. En verdad, gracias por existir y por hacer mi mundo mucho más bonito <3."
],
  firma: "- Angelo",

  porque: [
    ["🌹", "Porque eres muy bonita"],
    ["💫", "Porque eres mi estrella favorita"],
    ["🛡️", "Porque eres muy fuerte"],
    ["🕊️", "Por la pureza de tu alma"],
    ["🏆", "Por todo lo que logras hacer"],
    ["🎁", "Por los detalles que te y me hacen feliz"]
  ],

  fotos: [
    "assets/fotos/foto1.jpg", "assets/fotos/foto2.jpg",
    "assets/fotos/foto3.jpg", "assets/fotos/foto4.jpg"
  ],

  cupones: [
    ["🫂", "Un abrazito lleno de amor"], ["🍓", "Una tartaleta de fresa Xd"], ["🍨", "Helado de fresa y chocolate"],
    ["🍝", "Pasta de macarrones"], ["🥤", "Una chicha"], ["💐", "Flores"]
  ],

  suenos: [
    ["🎓", "Tu carrera universitaria"], ["👨‍👩‍👧", "Formar una familia"],
    ["🌾", "Vivir en el campo"], ["🐶", "Tener perritos"]
  ],

  // Sobres: [situación, título de la carta, texto con párrafos]
  sobres: [
  [
    "estés triste",
    "Para cuando el corazón pese",
    "Mi amor, si abriste esta carta es porque quizás hoy no ha sido un día fácil y yo mas que nadie, quisiera estar a tu lado, abrazarte muy fuerte y quedarme contigo hasta que te sientas un poquito mejor. No tienes que fingir una sonrisa conmigo ni contarme nada si todavía no quieres <3.\n\nHay días en los que todo parece demasiado, y en esos momentos quiero que recuerdes lo mucho que vales para mí, iiincluso en tus días más difíciles, sigues siendo la misma persona maravillosa que admiro y amo. Si quieres date el tiempo que necesites.\n\nOjalá pudiera dejarte unos lirios, tu helado favorito y un abrazo de esos que dicen más que mil palabras. Por ahora, te dejo estas palabras para que recuerdes que tienes a alguien que quiere acompañarte. Y claro... cuando quieras hablar, te escucharé; si prefieres silencio, también está bien.\n\nTe amo muchísimo, Greis. Aquí tienes un abrazo enorme, de esos que no quisiera soltar <3."
  ],
  [
    "me extrañes",
    "Para cuando me eches de menos",
    "Mi amor, si estás leyendo esto porque me extrañas, quiero que sepas que yo también pienso en ti y mucho, me encanta imaginar lo bonito que sería estar juntos ahora mismo, hablar de cualquier cosa, hacerte reír y abrazarte sin mirar la hora.\n\nTe puedo asegurar que cuando estemos lejos, recuerda que la distancia no borra lo que sentimos. Me gusta pensar en esa cita nuestra en la playa por la noche, escuchando las olas y mirando la misma luna. Quisiera poder guardarnos uno de esos momentos para revivirlo cada vez que nos extrañemos.\n\nMientras nos volvemos a ver, escucha nuestra canción, mira estas flores y piensa que cada detalle de esta página fue hecho pensando en ti. La verdad, me ilusiona todo lo que aún nos queda por vivir, desde las pequeñas tardes juntos hasta los viajes que soñamos.\n\nCuídate mucho, mi vida. Espero poder darte pronto ese abrazo largo que tanto quiero darte."
  ],
  [
    "estés molesta",
    "Para cuando necesites tu espacio",
    "Greis, si hoy estás molesta, quiero comenzar diciéndote que respeto cómo te sientes, no se que pueda haber echo aun asi; sé que no te gusta que te estén molestando cuando necesitas calma, y quiero aprender a darte ese espacio sin presionarte. No tienes que contestarme de inmediato ni explicarme nada hasta que tú quieras.\n\nSi fui yo quien te hizo sentir mal, quiero escucharte de verdad, entender lo que pasó y hacerme responsable de lo que me corresponda, tu me importas más y cuidar lo nuestro que tener la razón. Cuando podamos hablar, quiero que lo hagamos con paciencia y cariño.\n\nSi fue algo fuera de nosotros, tampoco tienes que arreglarlo todo ahora. Tómate un momento para ti, haz algo que te guste o simplemente descansa. Yo respetaré tu tiempo.\n\nTe quiero también en los días difíciles; cuando quieras compañía, estaré dispuesto a escucharte y, si te apetece, a darte un abrazo."
  ],
  [
    "dudes de ti",
    "Para que recuerdes todo lo que vales",
    "Mi amor, quiero que leas esto cada vez que dudes de lo que puedes hacer admiro tu fuerza para seguir, tus ganas de superarte y el esfuerzo que pones en las cosas que te importan. Sé que uno de tus sueños es terminar tu carrera universitaria, y me hace feliz imaginarte alcanzando esa meta con tu propio esfuerzo.\n\nGreis, no necesitas tener todas las respuestas ni avanzar al mismo ritmo que los demás, caaaada pequeño paso cuenta, incluso cuando parece que nadie lo nota. Mira todo lo que has sido capaz de lograr hasta ahora; esas son razones reales para sentirte orgullosa.\n\nDeseo acompañarte y celebrar tus avances, escucharte cuando algo no salga como esperabas y recordarte que tus sueños también merecen paciencia. Tú eres mucho más que una nota, un resultado o un mal día.\n\nCreo en ti, Greis. Y me encantaría verte reconocer la persona tan capaz, inteligente y valiosa que eres."
  ],
  [
    "estés feliz",
    "Para celebrar contigo",
    "¡Mi amoooor! Qué bonito saber que hoy tienes una razón para sonreír. Sea algo enorme o un pequeño momento que te alegró el día, quiero que lo disfrutes sin prisas y que te permitas estar orgullosa de ti.\n\nMe encanta tu actitud y tus ojos como ves, en que te emocionas con las cosas que amas. Ojalá pudiera estar ahí para escuchar toda la historia, celebrar contigo y llevarte una tartaleta de fresa o unos lirios, solo para hacer este día un poquito más especial.\n\nGuarda este recuerdo para esos días en los que necesites un motivo para sonreír otra vez. Hay momentos hermosos que todavía nos esperan y me hace ilusión compartir muchos contigo.\n\nSigue disfrutando, mi vida. Tu felicidad me alegra y quiero celebrar también las cosas pequeñitas que para ti significan mucho."
  ],
  [
    "te sientas sola",
    "Para acompañarte un poquito",
    "Greis, mi amor, si hoy sientes que te falta compañía, quisiera poder sentarme a tu lado y escucharte, sin interrumpir ni intentar resolverlo todo. A veces basta con saber que alguien está dispuesto a quedarse un rato, y quiero que puedas contar conmigo de esa manera.\n\nNo tienes que ser fuerte a cada instante ni hacerlo todo por tu cuenta. Puedes buscar a las personas que te quieren, descansar o hacer una de esas manualidades que tanto disfrutas. Ojalá esta carta también te haga sentir un poco de cariño.\n\nMe gusta imaginar las cosas sencillas que podríamos hacer juntos algún día: caminar por la playa, pasear con nuestros perritos, compartir una comida o mirar el cielo en un lugar tranquilo. Son esos pequeños momentos los que me ilusionan tanto.\n\nTe mando un abrazo muy grande, mi amor. Cuando quieras compartir lo que sientes, me gustaría escucharte."
  ]
],

  // Mensaje de la pantalla blanca de transición
  espera: "Respira, mi amor… lo que viene lo hice pensando en ti <3.",

  cita: [
    ["🌇", "Salir a caminar cuando cae el sol"],
    ["🍝", "Cena de pasta de macarrones y chicha :p"],
    ["🍓", "Tartaleta de fresa de postre"],
    ["🌊", "Playa de noche, tú y yo, mirando la luna"],
    ["🫂", "Terminar con un abrazo muuuy largo"]
  ],
  promesas: [
    "Abrazarte cuando estés triste.",
    "Darte calma, y no molestarte, cuando estés molesta.",
    "Regalarte lirios y detalles hechos a mano.",
    "Apoyarte hasta verte con tu título universitario.",
    "Recordarte todo lo que eres capaz de lograr."
  ],
  frasco: [
    "Me encanta tu risa.", "Eres mi loquita favorita.", "Admiro lo fuerte que eres.", "Tu alma es de las más bonitas que conozco.",
    "Contigo quiero una casita en el campo y perritos.", "Eres lo mejor de mis días.", "Me haces sentir en casa.", "Estoy orgulloso de ti."
  ],
  sorpresa: "Vale por una cita en la playa de noche, con flores y un detalle hecho a mano por mí. 🌊",

  abrazo: "Aquí estoy, Greis. Cierra los ojos un momento: te estoy abrazando fuerte, fuerte. Todo va a estar bien, y no estás sola."
};
