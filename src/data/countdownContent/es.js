// Spanish (Latin American / US) content for /es/countdown-timer.
// Main search term (verified via Google Autocomplete es/mx & es/us): "temporizador online".

export const COUNTDOWN_ES = {
  intro:
    'Usa este temporizador online gratis para medir bloques desde un segundo hasta más de noventa y nueve horas directo en tu navegador. Esta herramienta ligera no requiere registro, guarda localmente tu última duración y preferencia de alarma, y funciona sin conexión tras tu primera visita.',
  intent:
    'Elige un ajuste rápido o escribe un tiempo, luego pulsa **Iniciar** o <kbd>Espacio</kbd> para arrancar la alarma, o ve directo a [cómo usarlo](#how-to-use-the-countdown-timer).',

  howTo: {
    title: 'Cómo usar el temporizador online',
    lead: 'Configurar una cuenta regresiva toma apenas unos segundos en la tarjeta superior, tanto si eliges un botón rápido como si escribes tu propia duración:',
    steps: [
      '**Elige un ajuste rápido o una duración propia:** Haz clic en cualquiera de los siete botones superiores (**1m** hasta **45m**, con `05:00` por defecto), o escribe cifras en **Horas**, **Min** y **Seg** en la fila inferior.',
      '**Aplica los dígitos personalizados:** Haz clic en **Aplicar tiempo** para actualizar el reloj con la duración que elegiste.',
      '**Inicia la cuenta regresiva:** Pulsa **▶ Iniciar** o la tecla <kbd>Espacio</kbd>; el anillo circular se va vaciando suavemente a medida que bajan los segundos.',
      '**Pausa o reanuda cuando quieras:** Haz clic en **⏸ Pausar** o pulsa <kbd>Espacio</kbd> para detener el reloj, y vuelve a pulsar para continuar desde ese mismo segundo.',
      '**Suma tiempo en vivo:** Haz clic en **+1 min** para añadir sesenta segundos sin detener una cuenta en marcha (también funciona en pausa o al llegar a cero).',
      '**Reinicia o termina en cero:** Haz clic en **Reiniciar** o pulsa <kbd>R</kbd> para volver a tu duración inicial. Al llegar a `00:00`, el anillo cambia a verde, la tarjeta destella, aparece **¡Tiempo terminado!**, el celular vibra y suena la alarma si **Alarma activa** está encendida.',
    ],
  },

  shortcuts: {
    heading: 'Atajos de teclado',
    lead: 'Controla el temporizador sin mover el mouse (los atajos se pausan automáticamente mientras escribes en un campo numérico):',
    colKey: 'Tecla',
    colAction: 'Acción',
    rows: [
      { key: 'Espacio', action: 'Iniciar o pausar la cuenta regresiva' },
      { key: 'R', action: 'Reiniciar a la duración configurada' },
      { key: 'F', action: 'Activar o salir de pantalla completa (Esc también sale)' },
    ],
  },

  presets: {
    title: 'Ajustes rápidos: temporizadores de 1 a 45 minutos',
    lead: 'Siete botones de un clic ocupan la barra superior para que no tengas que escribir los bloques más comunes al cocinar, estudiar o dar clase:',
    colPreset: 'Ajuste',
    colGoodFor: 'Ideal para',
    rows: [
      {
        preset: 'Temporizador de 1 minuto (1m)',
        goodFor: 'Pausa breve en el escritorio, turno rápido de preguntas o lluvia de ideas de un minuto',
      },
      {
        preset: 'Temporizador de 3 minutos (3m)',
        goodFor: 'Infusión de té verde o negro, huevos pasados por agua o prácticas cortas de oratoria',
      },
      {
        preset: 'Temporizador de 5 minutos (5m Pausa)',
        goodFor: 'Descanso visual breve, cambio de actividad en clase o orden rápido',
      },
      {
        preset: 'Temporizador de 10 minutos (10m)',
        goodFor: 'Calentamiento en el aula, lectura cronometrada o cocción a fuego lento',
      },
      {
        preset: 'Temporizador de 15 minutos (15m)',
        goodFor: 'Reunión diaria de equipo, bloque de limpieza o cuestionario corto',
      },
      {
        preset: 'Temporizador de 25 minutos (25m Enfoque)',
        goodFor: 'Bloque estándar de concentración, sesión de estudio profundo o escritura',
      },
      {
        preset: 'Temporizador de 45 minutos (45m)',
        goodFor: 'Hora de clase completa, módulo de taller o ensayo largo',
      },
    ],
    closing:
      'Cada ajuste rápido se resalta en azul cuando está activo y rellena automáticamente los campos **Horas**, **Min** y **Seg** de abajo para mostrar el tiempo exacto cargado. Al hacer clic en otro botón, cualquier cuenta en marcha se reinicia de inmediato para empezar la siguiente tarea.',
  },

  custom: {
    title: 'Configura un temporizador para cualquier duración',
    paragraphs: [
      'Cuando los botones rápidos no coinciden con tu rutina, usa la fila inferior para definir cualquier tiempo exacto con segundos. El campo **Horas** acepta de `0` a `99`, **Min** acepta de `0` a `999` y **Seg** acepta de `0` a `59`; toda duración menor a una hora se muestra como `MM:SS`, y los bloques más largos cambian automáticamente a `HH:MM:SS`.',
      'Aquí tienes dos ejemplos rápidos. Para un temporizador de 20 minutos (o de 30 minutos), deja **Horas** en `0`, escribe `20` (o `30`) en **Min**, deja **Seg** en `0` y pulsa **Aplicar tiempo**. Para un bloque de 1 hora o un examen de 1 hora y 30 minutos, escribe `1` en **Horas**, `0` o `30` en **Min** y `0` en **Seg**, luego pulsa **Aplicar tiempo** y **▶ Iniciar**.',
      'Cada vez que confirmas una duración con **Aplicar tiempo**, el valor se guarda automáticamente en el almacenamiento del navegador para que al volver aparezca el mismo punto de partida sin volver a escribirlo. Si necesitas un intervalo corto como `45` segundos para estirar o cambiar de diapositiva, deja **Horas** y **Min** en `0`, escribe `45` en **Seg**, haz clic en **Aplicar tiempo** y pulsa <kbd>Espacio</kbd>.',
    ],
  },

  visual: {
    title: 'Temporizador visual: anillo de progreso y pantalla completa',
    lead: 'Un temporizador visual claro permite ver el tiempo restante desde el otro lado de la sala sin forzar la vista. Mientras corren los segundos, el anillo azul alrededor de los números se reduce de forma proporcional al tiempo que falta, ofreciendo una referencia clara en aulas, talleres y reuniones:',
    items: [
      '**Anillo de progreso circular:** Se vacía con suavidad hasta llegar a cero, momento en que cambia a verde brillante y muestra **¡Tiempo terminado!**.',
      '**Pantalla completa (F):** Amplía el anillo y los dígitos a todo el monitor o proyector mientras oculta el formulario inferior para que estudiantes y expositores vean solo el reloj y los controles principales.',
      '**Mantener pantalla activa (Pantalla):** Aprovecha la función Screen Wake Lock del navegador cuando es compatible para evitar que teléfonos, tablets o laptops se apaguen a mitad de una actividad.',
      '**Diseño claro en modo claro y oscuro:** La tipografía de alto contraste mantiene cada segundo legible en pizarras digitales y pantallas compartidas.',
    ],
    closingParagraphs: [
      'Proyectar la cuenta regresiva en pantalla grande toma un clic en el ícono de pantalla completa en la esquina superior derecha (o pulsar <kbd>F</kbd>), y volver a pulsar <kbd>F</kbd> o <kbd>Esc</kbd> te regresa de inmediato a la vista normal.',
      'En salones de clase, capacitaciones o salas de juntas, ver el anillo encogerse ayuda a todos a administrar su ritmo con calma sin preguntar a cada rato cuántos minutos quedan. Si una charla se alarga un poco, pulsar **+1 min** suma sesenta segundos directo en pantalla completa sin salir ni interrumpir al grupo. Además, el selector de tema claro y oscuro en el encabezado permite adaptar el contraste a salones muy iluminados o con luz tenue.',
    ],
  },

  pomodoro: {
    title: 'Usa los ajustes de 25 y 5 minutos para Pomodoro',
    paragraphs: [
      'Los botones **25m Enfoque** y **5m Pausa** te permiten aplicar el método Pomodoro clásico sin configurar nada extra. Creada por Francesco Cirillo a finales de los años ochenta, la técnica Pomodoro combina veinticinco minutos de concentración en una sola tarea con cinco minutos de descanso, seguidos de una pausa más larga tras completar cuatro rondas.',
      'Haz clic en **25m Enfoque** para estudiar o trabajar sin distracciones, espera la alarma al llegar a cero y luego pulsa **5m Pausa** antes de comenzar el siguiente bloque. Como la herramienta no cambia de ronda automáticamente, cada clic marca una transición clara entre tareas, y puedes llevar el registro diario de bloques completados con nuestro [contador de hábitos online](tool:habit-counter).',
    ],
  },

  vsStopwatch: {
    title: 'Temporizador vs cronómetro',
    lead: 'Temporizador online y cronómetro cumplen funciones opuestas: el temporizador parte de una duración definida y descuenta hacia cero con una alarma, mientras que el cronómetro empieza en cero y cuenta hacia adelante para medir tiempo transcurrido. Elige la herramienta según necesites un límite fijo o una medición abierta:',
    colFeature: 'Característica',
    colCountdown: 'Temporizador',
    colStopwatch: 'Cronómetro',
    rows: [
      {
        feature: 'Dirección',
        countdown: 'Cuenta hacia atrás desde tu tiempo hasta 00:00',
        stopwatch: 'Cuenta hacia adelante desde 00:00 sin límite',
      },
      {
        feature: 'Aviso final',
        countdown: 'Alarma, destello, anillo verde y vibración al llegar a cero',
        stopwatch: 'Sigue corriendo hasta que lo detienes',
      },
      {
        feature: 'Ajustes en vivo',
        countdown: '+1 min suma tiempo mientras corre',
        stopwatch: 'Registra vueltas parciales ilimitadas',
      },
      {
        feature: 'Ideal para',
        countdown: 'Cocina, bloques de estudio, reuniones y exámenes cronometrados',
        stopwatch: 'Carreras, entrenamientos y medir cuánto dura una tarea',
      },
    ],
    closing:
      'Cuando necesites contar hacia adelante en centésimas de segundo y registrar tiempos por vuelta en lugar de descontar hasta una alarma, cambia a nuestro [cronómetro online](tool:stopwatch).',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Sonará la alarma si cambio a otra pestaña?',
      answer:
        'El reloj se compara contra la hora del sistema (Date.now()), por lo que los segundos restantes siguen siendo exactos aunque el navegador reduzca la actividad en pestañas secundarias. Sin embargo, algunos navegadores y celulares pausan el audio web en pestañas inactivas o con la pantalla bloqueada, así que mantén esta pestaña abierta y Alarma activa encendida si dependes del sonido.',
    },
    {
      question: '¿Puedo agregar tiempo mientras el temporizador está corriendo?',
      answer:
        'Sí, haz clic en +1 min junto a Iniciar en cualquier momento de la cuenta para sumar sesenta segundos en vivo sin pausar el reloj. También puedes pulsar +1 min en pausa o después de llegar a cero para extender la duración.',
    },
    {
      question: '¿Cuál es el tiempo máximo que puedo configurar?',
      answer:
        'El campo Horas acepta hasta 99, Min acepta hasta 999 y Seg acepta hasta 59, lo que permite configurar tiempos estándar de hasta 99:59:59 (e incluso más si escribes minutos por encima de 59). La duración mínima válida es de 1 segundo.',
    },
    {
      question: '¿Sirve para hacer cuenta regresiva hasta una fecha del calendario?',
      answer:
        'No, esta página mide una duración fija (como 15 minutos o 2 horas) en lugar de contar días hasta una fecha o festivo futuro. Escribe las horas, minutos y segundos que deseas medir y la alerta sonará cuando el reloj llegue a cero.',
    },
    {
      question: '¿Puedo silenciar el sonido de la alarma?',
      answer:
        'Sí, haz clic en 🔊 Alarma activa en la barra superior para cambiar a 🔇 Silenciado, y tu preferencia se guarda automáticamente en el navegador. Incluso en silencio, al llegar a cero el anillo cambia a verde, el borde destella, aparece ¡Tiempo terminado! y el teléfono vibra si es compatible.',
    },
    {
      question: '¿Se apagará la pantalla durante un temporizador largo?',
      answer:
        'Haz clic en ☀ Pantalla en la barra superior (disponible cuando tu navegador admite Screen Wake Lock) para que cambie a ☀ Activa y mantenga la pantalla encendida durante reuniones, entrenamientos o sesiones de estudio. Vuelve a hacer clic en cualquier momento para liberar el bloqueo.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}
