// Spanish (Latin American / US) content for /es/people-counter.
// Main search term (verified via Google Autocomplete es/mx & es/us): "contador de personas".

export const PEOPLE_ES = {
  intro:
    'Usa este contador de personas online gratis (también útil como contador de aforo) para registrar entradas, salidas y ocupación en vivo directo desde tu navegador. Funciona gratis sin registro en teléfonos o laptops, guarda tus números localmente y sigue disponible sin conexión tras tu primera visita.',
  intent:
    'Fija tu capacidad máxima y pulsa **+ 1 ENTRADA** al ingresar alguien o **− 1 SALIDA** cuando salga, o consulta [cómo usarlo](#how-to-use-the-people-counter).',

  whatIs: {
    title: '¿Qué es un contador de aforo online?',
    paragraphs: [
      'Un contador de aforo online es una herramienta manual en el navegador que calcula cuántas personas se encuentran dentro de un espacio mientras pulsas botones de entrada y salida. A diferencia de sensores infrarrojos o cámaras de techo comerciales, no requiere instalación, cables ni suscripciones mensuales.',
      'Contar asistentes desde un teléfono o tablet sustituye el cálculo mental y el uso de dos contadores mecánicos con una sola pantalla que muestra ocupación actual, lugares disponibles y aforo máximo alcanzado.',
    ],
  },

  howTo: {
    title: 'Cómo usar el contador de personas',
    lead: 'Todos los controles de puerta están dentro de la tarjeta superior para convertir tu pantalla en un contador ágil en segundos:',
    steps: [
      '**Define la capacidad máxima:** Escribe tu límite de referencia en el campo **Capacidad máx.** (por defecto `100`, mínimo `1`).',
      '**Pulsa + 1 ENTRADA:** Toca el botón verde **+ 1 ENTRADA** (o presiona <kbd>Espacio</kbd>, <kbd>↑</kbd> o <kbd>+</kbd> en el teclado) cada vez que entra una persona.',
      '**Pulsa − 1 SALIDA:** Toca el botón rojo **− 1 SALIDA** (o presiona <kbd>↓</kbd> o <kbd>-</kbd>) cuando alguien sale; el botón se desactiva en cero para que la ocupación nunca baje de `0`.',
      '**Observa las alertas de capacidad:** La barra cambia a ámbar al llegar al 85% y a rojo con la insignia **AFORO COMPLETO**, sonido y vibración al 100%, permitiéndote seguir pulsando `+ 1 ENTRADA` si alguien entra igual.',
      '**Mantén la pantalla activa, silencia o reinicia:** Activa **Sonido** o **Mantener activa** (en dispositivos compatibles) durante tu turno, y pulsa **Reiniciar** para confirmar y poner los números de la sesión en cero conservando tu límite de capacidad.',
    ],
  },

  readouts: {
    title: 'Ocupación, capacidad y aforo máximo explicados',
    lead: 'El conteo en vivo sigue una fórmula directa: {{ocupación = total entradas − total salidas}}. Junto con la barra de porcentaje, estos indicadores separan quién está adentro ahora mismo del tráfico total del día.',
    colReadout: 'Indicador',
    colMeaning: 'Qué significa',
    rows: [
      {
        readout: 'Ocupación actual',
        meaning: 'Número de personas dentro del lugar en este momento (Total entradas − Total salidas)',
      },
      {
        readout: 'Lugares disponibles y % ocupado',
        meaning: 'Espacio libre por debajo de Capacidad máx. más barra de progreso porcentual',
      },
      {
        readout: 'Total entradas',
        meaning: 'Suma acumulada de cada toque en + 1 ENTRADA desde el último reinicio',
      },
      {
        readout: 'Total salidas',
        meaning: 'Suma acumulada de cada toque en − 1 SALIDA desde el último reinicio',
      },
      {
        readout: 'Aforo máximo',
        meaning: 'Mayor número simultáneo alcanzado en cualquier instante de la sesión',
      },
    ],
    safetyNote:
      'A diferencia de los contadores básicos que muestran una sola cifra, ver los cinco indicadores juntos ayuda a detectar aglomeraciones a tiempo. Ten en cuenta que esta herramienta web no es un sistema certificado de control de aforo: el valor de **Capacidad máx.** es solo una alerta personal y no sustituye las normas locales de seguridad, protección civil ni los límites oficiales de tu recinto.',
  },

  doorTips: {
    title: 'Cómo llevar un conteo preciso en la puerta',
    lead: 'Como esta herramienta funciona de forma manual, algunos hábitos sencillos en el acceso mantienen tu registro alineado con la sala:',
    items: [
      '**Elige una línea imaginaria fija:** Cuenta a cada visitante justo cuando cruza el marco de la puerta en lugar de esperar a que avance hacia adentro.',
      '**Asigna una persona por acceso:** Si el recinto tiene dos puertas, coloca un responsable en cada entrada en lugar de calcular a ojo desde el pasillo.',
      '**Activa Mantener activa en el celular:** Enciende esta opción antes de un turno concurrido para que la pantalla no se apague a mitad de la fila.',
      '**Apóyate en sonido o vibración:** Mantén activo **Sonido** o la vibración del teléfono para mirar siempre la fila mientras pulsas con el pulgar.',
      '**Verifica en momentos tranquilos:** Durante pausas con poco movimiento, compara tu pantalla con un vistazo rápido a la sala para corregir salidas omitidas.',
    ],
    closing:
      'Cuando familias o grupos grandes ingresan juntos, cuéntalos en bloques rápidos de dos o tres al cruzar el umbral para no perder personas en un solo toque. Si otro voluntario te releva durante el turno, entrega el mismo teléfono o mantén abierta la pestaña para conservar los totales guardados localmente. Antes de pulsar **Reiniciar** al terminar el evento, anota **Total entradas** y **Aforo máximo** para tu reporte final.',
  },

  places: {
    title: '¿Dónde se usan los contadores de asistencia y aforo?',
    lead: 'Contador de personas y herramientas de control ayudan a personal, voluntarios y organizadores a gestionar salas, filas y eventos sin comprar equipo dedicado. Desde servicios comunitarios hasta entradas de comercios, una sola pantalla resuelve el conteo diario.',
    colPlace: 'Lugar',
    colWhat: 'Qué se cuenta',
    rows: [
      {
        place: 'Aulas y laboratorios',
        what: 'Control de asistencia de estudiantes, paseos escolares y prácticas en sala',
      },
      {
        place: 'Templos y centros comunitarios',
        what: 'Asistencia en salones principales, salas auxiliares y actividades grupales',
      },
      {
        place: 'Bibliotecas y museos',
        what: 'Flujo de visitantes, salas de lectura y acceso a exposiciones',
      },
      {
        place: 'Tiendas y cafeterías',
        what: 'Conteo de clientes y gestión de filas en la entrada',
      },
      {
        place: 'Gimnasios, albercas y estudios',
        what: 'Seguimiento de ocupación en áreas compartidas frente al límite del local',
      },
      {
        place: 'Eventos y auditorios',
        what: 'Control de accesos en talleres, conferencias y puertas de entrada',
      },
    ],
    closing:
      'Equipos de logística y recepción usan esta pantalla como contador de visitantes y registro de accesos cuando necesitan resultados inmediatos sin configuración compleja.',
  },

  vsSensors: {
    title: 'Contador web de puerta vs sensores automáticos',
    lead: 'Este contador online cubre el espacio intermedio entre un contador mecánico de bolsillo y los sensores instalados en el techo. Si solo necesitas contar en una dirección con pasos personalizados e historial descargable en lugar de entradas y salidas, usa nuestro [contador manual online](tool:tally-counter).',
    colFeature: 'Característica',
    colOnline: 'Esta herramienta web',
    colClicker: 'Contador mecánico',
    colSensor: 'Sensor o cámara',
    rows: [
      {
        feature: 'Costo',
        online: 'Gratis en cualquier navegador',
        clicker: 'Aproximadamente $5–$25 por unidad',
        sensor: 'Cientos o miles más instalación',
      },
      {
        feature: 'Entradas y salidas',
        online: 'Botones dedicados + 1 ENTRADA y − 1 SALIDA',
        clicker: 'Solo suma hacia arriba (requiere dos unidades)',
        sensor: 'Haz bidireccional o video automático',
      },
      {
        feature: 'Indicadores en vivo',
        online: 'Ocupación, % ocupado, Entradas/Salidas, Máximo',
        clicker: 'Un único total acumulado',
        sensor: 'Paneles e informes automatizados',
      },
      {
        feature: 'Tiempo de montaje',
        online: 'Instantáneo y funciona sin conexión',
        clicker: 'Instantáneo',
        sensor: 'Instalación física y calibración',
      },
      {
        feature: 'Personal',
        online: 'Requiere alguien tocando en la puerta',
        clicker: 'Requiere alguien pulsando',
        sensor: 'Opera sin supervisión las 24 h',
      },
    ],
  },

  severalGroups: {
    title: 'Contar varios grupos al mismo tiempo',
    body: 'Esta página lleva un único total compartido por recinto. Cuando necesites totales paralelos para adultos, niños, invitados especiales o distintos accesos con un gran total combinado, cambia a nuestro [contador múltiple](tool:multi-counter).',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Qué es un contador de personas?',
      answer:
        'Es una utilidad web o dispositivo de acceso que registra cuántas personas entran, salen y permanecen dentro de un espacio. Esta página ofrece botones grandes de + 1 ENTRADA y − 1 SALIDA junto con barra de capacidad y aforo máximo.',
    },
    {
      question: '¿Cómo cuento personas que entran y salen de una sala?',
      answer:
        'Escribe tu referencia en Capacidad máx., luego pulsa + 1 ENTRADA (o Espacio) por cada llegada y − 1 SALIDA (o ↓) por cada salida. Tu sesión se guarda automáticamente en el localStorage del navegador.',
    },
    {
      question: '¿Cuál es la diferencia entre total entradas y ocupación actual?',
      answer:
        'Total entradas suma todas las llegadas de toda la sesión y nunca disminuye cuando alguien se va. La ocupación actual resta Total salidas a Total entradas para mostrar cuántas personas están adentro en este momento.',
    },
    {
      question: '¿Qué es el aforo máximo?',
      answer:
        'Aforo máximo guarda la mayor ocupación simultánea alcanzada durante tu sesión actual. Aunque los visitantes comiencen a retirarse y la ocupación actual baje, el pico máximo permanece visible hasta que pulses Reiniciar.',
    },
    {
      question: '¿Puedo usarlo como contador de asistencia para clases o eventos?',
      answer:
        'Sí, docentes y coordinadores lo usan con frecuencia para registrar asistencia en aulas, charlas y actividades comunitarias. Solo pulsa + 1 ENTRADA conforme llegan las personas y consulta Total entradas o Aforo máximo al iniciar.',
    },
    {
      question: '¿Un contador de personas online es tan preciso como un sensor?',
      answer:
        'La precisión de una herramienta manual depende de la atención de quien pulsa los botones. Una persona atenta en una sola puerta registra los ingresos con mucha exactitud, mientras que recintos grandes con varios accesos sin personal suelen usar sensores automáticos.',
    },
    {
      question: '¿La capacidad máxima sustituye el límite legal de mi recinto?',
      answer:
        'No, esta página no es un sistema certificado de aforo y el campo Capacidad máx. es únicamente una alerta visual y sonora en tu navegador. Sigue siempre los límites oficiales y normas locales de seguridad contra incendios y protección civil de tu recinto.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}
