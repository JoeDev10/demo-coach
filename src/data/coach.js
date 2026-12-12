/*
  ============================================================
  DATOS DEL SITIO
  Para adaptar la web a otro coach, cambiá solo este archivo.
  ============================================================

  Fotos: podés usar un link (https://...) o subir la foto a la
  carpeta public/fotos/ y poner "fotos/nombre-del-archivo.jpg".
  Si una foto no carga, el sitio muestra un fondo de reemplazo.

  Fotos de muestra: Unsplash (licencia libre de Unsplash).
  Video de muestra: Pexels (licencia libre de Pexels).
*/

const unsplash = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=faces&w=${w}&h=${h}&q=80`

export const coach = {
  // ---------- Marca ----------
  nombre: 'Camila Ruiz',
  profesion: 'Coach ontológica',
  zona: 'Online para todo el país y presencial en Palermo, CABA',
  colores: {
    marca: '#233d35', // fondos fuertes (verde bosque)
    apoyo: '#efe9e1', // fondos suaves (arena)
    acento: '#e0a458', // botones y detalles (miel)
    tinta: '#1f1c17', // texto
    fondo: '#fbf9f6', // fondo general
  },

  // ---------- Contacto ----------
  // Número con código de país, sin + ni espacios. En la demo va el de MJR Digital.
  whatsapp: '5491144091981',
  mensajeWhatsapp: 'Hola Camila, vi tu página y quiero saber cómo trabajás.',
  email: 'hola@camilaruiz.com.ar',
  redes: [
    { nombre: 'Instagram', url: 'https://instagram.com/' },
    { nombre: 'LinkedIn', url: 'https://linkedin.com/' },
  ],

  // ---------- Aviso de sitio de ejemplo (poné false en el sitio real) ----------
  esDemo: true,

  // ---------- Portada ----------
  portada: {
    titulo: 'Hay conversaciones que te cambian el año. Empecemos por una.',
    bajada:
      'Soy Camila, coach ontológica. Acompaño a personas que están frente a una decisión grande, o que sienten que hace rato vienen en piloto automático.',
    // Video de fondo: mujer caminando por un camino de bosque al atardecer (Martina Tomšič, Pexels)
    video: 'https://videos.pexels.com/video-files/4071182/4071182-hd_1920_1080_30fps.mp4',
    poster: 'https://images.pexels.com/videos/4071182/pexels-photo-4071182.jpeg?auto=compress&w=1920',
  },

  // ---------- Para quién es ----------
  paraQuien: {
    titulo: 'Quizás te suena alguna de estas',
    items: [
      'Hace meses que le das vueltas a una decisión y no la tomás.',
      'Hay una conversación con tu jefe, tu socio o tu pareja que venís pateando.',
      'Te va bien, pero no te reconocés en lo que estás haciendo.',
      'Te tocó liderar un equipo y nadie te enseñó cómo.',
    ],
  },

  // ---------- Frase que se ilumina al hacer scroll ----------
  frase: 'No vengo a darte respuestas. Vengo a ayudarte a encontrar mejores preguntas, y a que te animes a actuar en consecuencia.',

  // ---------- Sobre mí ----------
  sobreMi: {
    titulo: 'Antes de ser coach, estuve del otro lado',
    // Mujer sonriendo con luz natural entre hojas (Dmitry Reshetnikov, Unsplash)
    foto: unsplash('1748159997943-968c9271a3a8', 900, 1150),
    fotoAlt: 'Retrato de Camila Ruiz con luz natural',
    historia: [
      'Trabajé diez años en recursos humanos. Vi a mucha gente capaz frenada por conversaciones que no se animaba a tener, o por cosas que se repetía sobre sí misma. En 2018 me tocó a mí: renuncié a un trabajo estable sin saber bien para qué.',
      'Ese año hice mi primer proceso de coaching y entendí que el problema no era lo que me pasaba, sino cómo lo estaba mirando. Me formé como coach ontológica y desde entonces me dedico a esto.',
      'Mis procesos son cortos y concretos. Trabajamos con el lenguaje, las emociones y el cuerpo, y cada sesión termina con algo para hacer en tu semana, no con una lista de ideas lindas.',
    ],
    datos: [
      { numero: '+300', texto: 'sesiones' },
      { numero: '8', texto: 'años de práctica' },
      { numero: '2', texto: 'certificaciones' },
    ],
  },

  // ---------- Foto de sesión (sección del proceso) ----------
  // Dos mujeres conversando en una mesa (Kris Tian, Unsplash)
  fotoSesion: unsplash('1745031062467-71eac285fea2', 1600, 1000),
  fotoSesionAlt: 'Una sesión de coaching: dos mujeres conversando en una mesa',

  // ---------- Programas (precios de ejemplo) ----------
  programas: {
    titulo: 'Formas de trabajar juntos',
    bajada: 'Si no sabés cuál es para vos, lo vemos en la primera charla.',
    nota: 'Precios de ejemplo en pesos argentinos.',
    lista: [
      {
        nombre: 'Sesión individual',
        precio: '$35.000',
        periodo: 'por sesión de 60 minutos',
        texto: 'Para un tema puntual: una decisión, una conversación difícil, un bloqueo que no se mueve.',
        incluye: ['Online o presencial', 'Un plan de acción al cierre', 'Resumen por escrito al día siguiente'],
        boton: 'Reservar una sesión',
      },
      {
        nombre: 'Proceso de 8 encuentros',
        precio: '$240.000',
        periodo: 'o 3 pagos de $80.000',
        texto: 'Dos meses para trabajar un objetivo a fondo, con acompañamiento entre sesiones.',
        incluye: ['8 sesiones semanales', 'Seguimiento por WhatsApp', 'Ejercicios para tu semana', 'Encuentro de revisión al mes de terminar'],
        boton: 'Empezar el proceso',
        destacado: true,
        etiqueta: 'El que más recomiendo',
      },
      {
        nombre: 'Talleres para equipos',
        precio: 'A medida',
        periodo: 'según el equipo y los encuentros',
        texto: 'Para pymes y empresas que quieren conversar mejor: feedback, liderazgo, conflictos.',
        incluye: ['Grupos de 6 a 20 personas', 'Entrevista previa con quien lidera', 'Presencial o virtual'],
        boton: 'Pedir una propuesta',
      },
    ],
  },

  // ---------- Proceso ----------
  proceso: {
    titulo: 'Cómo es trabajar conmigo',
    pasos: [
      { titulo: 'Una charla sin costo', texto: '30 minutos para conocernos. Me contás qué te trae y te digo con honestidad si te puedo ayudar.' },
      { titulo: 'Ponemos el objetivo en palabras', texto: 'Qué querés que cambie y cómo te vas a dar cuenta de que cambió.' },
      { titulo: 'Sesiones semanales', texto: 'Conversamos, practicamos y salís con algo concreto para hacer antes del próximo encuentro.' },
      { titulo: 'Cierre', texto: 'Miramos el camino recorrido y te llevás herramientas para seguir sin mí.' },
    ],
  },

  // ---------- Testimonios (de ejemplo) ----------
  testimonios: {
    titulo: 'Lo que cuentan después',
    nota: 'Testimonios y fotos de ejemplo: acá van los de tus clientes reales.',
    lista: [
      {
        texto: 'Llegué sin saber si dejar mi trabajo. A la cuarta sesión ya había hablado con mi jefa y armado un plan de salida con fecha. Hoy tengo mi propio estudio.',
        nombre: 'Laura M.',
        detalle: 'Diseñadora, proceso de 8 encuentros',
        // Mujer sonriendo apoyada en una mesa de madera (@nolanrmanning, Unsplash)
        foto: unsplash('1662850886700-4ec19bd30d11', 600, 700),
      },
      {
        texto: 'Con mi socio no nos hablábamos de lo importante. Camila me ayudó a preparar esa charla. Fue incómoda, pero la empresa sigue y nosotros también.',
        nombre: 'Martín G.',
        detalle: 'Socio de una distribuidora, sesiones individuales',
        // Hombre sonriendo frente a árboles (Warren, Unsplash)
        foto: unsplash('1492562080023-ab3db95bfbce', 600, 700),
      },
      {
        texto: 'Hicimos el taller con el equipo comercial. Lo que más cambió fue cómo nos damos feedback: ahora es algo de todas las semanas y no una pelea.',
        nombre: 'Valeria P.',
        detalle: 'Gerenta comercial, taller para equipos',
        // Mujer con anteojos sonriendo en una oficina (Vitaly Gariev, Unsplash)
        foto: unsplash('1758876019338-c190822f6ca0', 600, 700),
      },
    ],
  },

  // ---------- Agenda ----------
  agenda: {
    titulo: 'Reservá tu primera charla',
    bajada: 'Elegí día y horario. Te llega el pedido armado por WhatsApp y te confirmo en el día.',
    horarios: ['09:00', '10:30', '12:00', '17:00', '18:30', '20:00'],
    diasQueTrabaja: [1, 2, 3, 4, 5, 6], // 0 domingo, 1 lunes ... 6 sábado
    diasAMostrar: 10,
    nota: 'Los horarios se confirman por WhatsApp.',
    puntos: ['30 minutos por videollamada', 'Sin compromiso de seguir', 'Te respondo en el día'],
  },

  // ---------- Preguntas frecuentes ----------
  preguntas: [
    { p: '¿Qué es el coaching ontológico?', r: 'Es un proceso de conversaciones donde miramos cómo interpretás lo que te pasa, cómo te emocionás y cómo actuás. Cuando eso cambia, aparecen opciones que antes no veías.' },
    { p: '¿Es lo mismo que hacer terapia?', r: 'No. El coaching trabaja sobre objetivos concretos del presente y el futuro. Si en la primera charla veo que necesitás otro tipo de acompañamiento, te lo digo.' },
    { p: '¿Las sesiones son online?', r: 'La mayoría sí, por videollamada. También atiendo en Palermo si preferís en persona.' },
    { p: '¿Cuánto dura un proceso?', r: 'Depende de lo que quieras trabajar. Para un tema puntual a veces alcanza con una o dos sesiones; un proceso completo suele llevar entre 6 y 10 encuentros.' },
    { p: '¿Cómo se paga?', r: 'Por transferencia o Mercado Pago. El proceso de 8 encuentros se puede pagar en 3 veces.' },
  ],

  // ---------- Cierre ----------
  cierre: {
    titulo: 'La primera conversación es sin costo. Lo que sigue, lo decidís vos.',
  },
}
