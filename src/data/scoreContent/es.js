// Spanish (Latin American / US) content for /es/score-counter.
// Main search term (verified via Google Autocomplete es/mx & es/us): "marcador de puntos".

export const SCORE_ES = {
  intro:
    'Usa este marcador de puntos online gratis para llevar el puntaje de partidos, rondas y tiempo transcurrido en cualquier celular, tablet o computadora. Este tablero en el navegador no requiere registro, guarda el partido actual automáticamente en tu dispositivo y funciona sin conexión tras tu primera visita.',
  intent:
    'Nombra a tus equipos, elige un sistema de puntos y pulsa **+1**, **+2** o **+3** para actualizar cada marcador, o ve directo a [cómo usarlo](#how-to-use-the-score-counter).',

  whatIs: {
    title: '¿Qué es un marcador de puntos?',
    paragraphs: [
      'Un marcador de puntos es un tablero digital que lleva la cuenta al instante para dos o más jugadores o equipos en una sola pantalla clara. En lugar de tachar números en un papel suelto, cada toque actualiza dígitos grandes con código de color que cualquiera en la sala puede leer a distancia.',
      'Ya sea en un partido amistoso, una clase o una noche de juegos, contar puntos en el navegador evita errores de suma. Las funciones integradas de deshacer, intercambio de lados e insignia automática de líder mantienen el ritmo fluido.',
    ],
  },

  howTo: {
    title: 'Cómo usar el marcador de puntos',
    lead: 'Todos los controles para llevar el partido están en la barra superior y en las tarjetas de equipo:',
    steps: [
      '**Nombra los equipos y elige colores:** Haz clic en **Local** o **Visitante** para escribir nombres propios y toca el cuadro de color junto a cada nombre para igualar uniformes o fichas.',
      '**Agrega más equipos:** Haz clic en **+ Agregar equipo** en la barra superior para seguir hasta 6 equipos en una pantalla, o pulsa **✕** en tarjetas extra para quitarlas (mínimo 2 equipos).',
      '**Elige una configuración de puntos:** Selecciona **Baloncesto (+1/+2/+3)**, **Críquet (+1/+4/+6)** o **Voleibol / Raqueta (+1/+5/+10)** en la fila de puntos.',
      '**Suma o resta puntos:** Toca los botones de color **+** para sumar puntos o **−1** para descontar uno (los puntajes se detienen en cero y nunca bajan a negativos).',
      '**Controla rondas y reloj:** Usa **Ronda − / +** para avanzar sets, cuartos o entradas, y pulsa **Reloj** para iniciar o **Pausar** el cronómetro `MM:SS` del partido (haz clic en **↺** para reiniciar solo el reloj).',
      '**Deshaz o intercambia lados:** Haz clic en **Deshacer** para revertir hasta 30 cambios recientes de puntaje, o pulsa **Intercambiar** para invertir el orden de las tarjetas al cambiar de cancha.',
      '**Silencia o reinicia:** Alterna el ícono de altavoz para el sonido de clic y pulsa **Reiniciar** para confirmar y poner todos los puntajes, el reloj y la ronda de vuelta en `1`.',
    ],
  },

  features: {
    title: 'Funciones del marcador online gratis',
    lead: 'Todas las herramientas funcionan directo en tu navegador con guardado automático en {{localStorage}}:',
    colFeature: 'Función',
    colDoes: 'Qué hace',
    rows: [
      {
        feature: 'Tarjetas para 2 a 6 equipos',
        does: 'Empieza con Local y Visitante; agrega hasta 6 equipos con nombres y colores propios',
      },
      {
        feature: 'Insignia de líder',
        does: 'Destaca automáticamente con ★ Líder cuando un equipo va al frente en solitario',
      },
      {
        feature: 'Tres modos de puntos',
        does: 'Cambia al instante entre botones +1/+2/+3, +1/+4/+6 y +1/+5/+10',
      },
      {
        feature: 'Deshacer hasta 30 pasos',
        does: 'Revierte toques recientes en cualquier equipo sin borrar el resto del tablero',
      },
      {
        feature: 'Intercambiar lados',
        does: 'Invierte limpiamente el orden de las tarjetas en el medio tiempo o entre sets',
      },
      {
        feature: 'Ronda y reloj de partido',
        does: 'Controla el número de ronda (desde 1) más un reloj progresivo en formato MM:SS',
      },
      {
        feature: 'Sonido y autoguardado',
        does: 'Audio de clic opcional, vibración en móvil, guardado local y uso sin conexión',
      },
    ],
  },

  presets: {
    title: 'Configuraciones de puntos por deporte',
    lead: 'Marcador de puntos con accesos rápidos: cambia los valores de los botones en todas las tarjetas a la vez para anotar sin tocar `+1` repetidamente. Cambiar de modo nunca borra los puntajes activos, así puedes adaptarte a mitad de una partida si hay puntos extra.',
    colPreset: 'Modo',
    colButtons: 'Botones',
    colGoodFor: 'Ideal para',
    rows: [
      {
        preset: 'Baloncesto',
        buttons: '−1, +1, +2, +3',
        goodFor: 'Tiros libres, dobles, triples y partidos amistosos',
      },
      {
        preset: 'Críquet',
        buttons: '−1, +1, +4, +6',
        goodFor: 'Carreras sencillas, límites de cuatro y seis en partidos locales',
      },
      {
        preset: 'Voleibol / Raqueta',
        buttons: '−1, +1, +5, +10',
        goodFor: 'Puntos por jugada, rondas de bonificación, juegos de mesa y trivias',
      },
    ],
    closingParagraphs: [
      'Usa el modo predeterminado para baloncesto, o cambia a `+1/+5/+10` para voleibol (llevando un set limpio hasta 25 puntos), pádel, bádminton o futbolito usando `+1` por punto y el contador de **Ronda** para los sets.',
      'En partidos de baloncesto, **+1**, **+2** y **+3** cubren tiros libres, bandejas y triples con claridad mientras **Ronda** marca los cuartos o mitades. Cambiar a **Críquet (+1/+4/+6)** agiliza anotar carreras rápidas, y puedes tocar **+1** dos o tres veces cuando haya carreras dobles o triples. En deportes por sets como voleibol, bádminton o tenis de mesa, tener **+1** listo mientras avanzas **Ronda** al cierre de cada set mantiene todo visible desde el otro lado de la cancha.',
    ],
  },

  boardGames: {
    title: 'Lleva el puntaje en juegos de mesa y trivias',
    lead: 'Más allá del deporte, un marcador digital funciona muy bien en salas de estar y aulas cada vez que necesitas un puntaje visible para todos. Si tu actividad requiere de 7 a 12 jugadores con total general y exportación a CSV, cambia a nuestro [contador múltiple](tool:multi-counter):',
    items: [
      '**Trivias y concursos de preguntas:** Sigue hasta 6 mesas en paralelo con los botones +1, +5 o +10 para rondas de bonificación.',
      '**Juegos de mesa y cartas:** Lleva una cuenta limpia para dominó, Scrabble, Catán o cartas sin pasar cuadernos de mano en mano.',
      '**Retos por equipos en clase:** Proyecta los números grandes con colores distintos para que cada grupo vea su puntaje al instante.',
      '**Juegos al aire libre:** Anota competencias en el patio o parque desde el celular con respuesta táctil al tocar.',
      '**Torneos entre amigos:** Usa **Intercambiar** y **Ronda** para llevar llaves y turnos sin perder el hilo.',
    ],
    closingParagraphs: [
      'Personalizar nombres y elegir colores bien diferenciados permite leer la pantalla desde lejos sin preguntar qué columna corresponde a cada equipo. En noches de trivia o cartas de varias rondas, avanza **Ronda** al terminar cada mano o bloque de preguntas para mostrar el progreso junto al puntaje. Si anotas por error en el equipo equivocado, **Deshacer** retrocede hasta 30 cambios sin afectar a nadie más, y todo queda guardado en el navegador hasta que confirmes **Reiniciar**.',
      'Para llevar un solo conteo individual con pasos personalizados e historial con hora en lugar de equipos enfrentados, prueba nuestro [contador manual online](tool:tally-counter).',
    ],
  },

  vsPaper: {
    title: 'Marcador online vs hoja de papel',
    lead: 'Compara un marcador digital frente a lápiz y papel antes de tu próximo partido o noche de juegos:',
    colFeature: 'Aspecto',
    colOnline: 'Marcador online',
    colPaper: 'Hoja de papel',
    rows: [
      {
        feature: 'Visibilidad',
        online: 'Dígitos gigantes en color legibles desde toda la sala',
        paper: 'Letra pequeña visible solo de cerca',
      },
      {
        feature: 'Cálculo',
        online: 'Sumas automáticas con insignia ★ Líder al instante',
        paper: 'Suma manual propensa a errores',
      },
      {
        feature: 'Correcciones',
        online: 'Un toque en −1 y Deshacer hasta 30 pasos',
        paper: 'Tachaduras y márgenes confusos',
      },
      {
        feature: 'Tiempo',
        online: 'Reloj progresivo MM:SS integrado',
        paper: 'Requiere un reloj o teléfono aparte',
      },
      {
        feature: 'Preparación',
        online: 'Gratis en cualquier navegador y funciona offline',
        paper: 'Necesita papel, tabla y bolígrafo',
      },
    ],
    closing:
      'Si tu partido necesita una cuenta regresiva fija con alarma al final del periodo en lugar de un reloj progresivo, abre el **Temporizador** (en la lista de abajo).',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Puedo agregar más de dos equipos?',
      answer:
        'Sí, haz clic en + Agregar equipo en la barra superior para mostrar hasta 6 equipos en una sola pantalla. Cada equipo tiene nombre editable, selector de color y botón para quitarlo (✕) cuando hay más de dos activos.',
    },
    {
      question: '¿Para qué deportes sirve este marcador de puntos?',
      answer:
        'Funciona para baloncesto, críquet, voleibol, pádel, bádminton, tenis de mesa, fútbol, futbolito y juegos de mesa o trivias. Elige el modo (+1/+2/+3, +1/+4/+6 o +1/+5/+10) que mejor encaje y controla los sets o periodos con Ronda.',
    },
    {
      question: '¿Qué hacen los modos de puntos?',
      answer:
        'Los tres botones de Puntos cambian los tres botones de suma en cada tarjeta (+1/+2/+3, +1/+4/+6 o +1/+5/+10) manteniendo siempre disponible −1. Cambiar de modo actualiza los botones al instante sin reiniciar los puntajes.',
    },
    {
      question: '¿Cómo se llevan los puntos en tenis?',
      answer:
        'En tenis cada juego avanza de 0 a 15, 30, 40 y juego; un empate 40–40 (deuce) requiere ganar dos puntos seguidos (ventaja y juego). Como esta herramienta no tiene un modo exclusivo de tenis, pulsa +1 por cada punto ganado y usa Ronda para contar los juegos completados.',
    },
    {
      question: '¿Cómo corrijo un puntaje equivocado?',
      answer:
        'Haz clic en Deshacer en la barra superior para revertir en orden hasta 30 cambios recientes, o pulsa −1 directamente en la tarjeta del equipo para restar un punto. Los puntajes se detienen en cero y no bajan a negativos.',
    },
    {
      question: '¿El reloj cuenta hacia adelante o hacia atrás?',
      answer:
        'El reloj de partido integrado cuenta hacia adelante desde 00:00 en formato MM:SS como un cronómetro. Haz clic en Reloj para iniciar, Pausar para detener el tiempo y ↺ para reiniciar solo el reloj sin borrar los puntajes.',
    },
    {
      question: '¿Puedo intercambiar los lados de los equipos?',
      answer:
        'Sí, haz clic en Intercambiar en la barra superior para invertir el orden de las tarjetas de izquierda a derecha. Esto mueve el nombre, color y puntaje actual de cada equipo sin alterar ningún número.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}
