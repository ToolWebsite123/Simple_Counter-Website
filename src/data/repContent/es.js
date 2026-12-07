// Spanish content for /es/rep-counter.
// Main search term (verified via Google Autocomplete es/mx & es/us): "contador de repeticiones".

export const REP_ES = {
  intro:
    'Usa este contador de repeticiones online gratis para contar cada repetición, llevar el registro de tus series completadas y medir el descanso entre series durante cualquier rutina. Este contador de series y repeticiones se abre directo en el navegador sin descargar nada, guarda tu progreso de forma local y funciona sin conexión tras la primera visita.',
  intent:
    'Elige un ejercicio, define tu meta y toca el botón o pulsa <kbd>Espacio</kbd> en cada repetición, o ve directo a [cómo usarlo](#how-to-use-the-rep-counter).',

  howTo: {
    title: 'Cómo usar este contador de repeticiones',
    lead: 'Sigue estos pasos para contar repeticiones y series con la tarjeta superior:',
    steps: [
      '**Elige un ejercicio:** selecciona uno de los 6 preajustes (**Flexiones**, **Dominadas**, **Sentadillas**, **Abdominales**, **Press de banca**, **Curl de bíceps**) o escribe un **Nombre del ejercicio** personalizado.',
      '**Define la Meta de repeticiones:** indica cuántas repeticiones quieres por serie (valor inicial `12`, mínimo `1`).',
      '**Ajusta la meta de series:** toca `−` o `+` junto a **Meta: 4 series** (valor inicial `4`, mínimo `1`).',
      '**Configura el Descanso (s):** introduce los segundos de pausa entre series (valor inicial `60`, o `0` para desactivarlo).',
      '**Toca o pulsa Espacio:** pulsa el botón azul **+1 repetición** o la tecla <kbd>Espacio</kbd> al completar cada repetición.',
      '**Deja correr las series y el descanso:** al llegar a tu meta la serie se guarda sola y arranca **Descanso entre series** con opción **Saltar descanso**.',
    ],
    settingsTitle: 'Qué hace cada ajuste',
    settingsLead:
      'Cada control mantiene claro tu conteo de repeticiones y el historial de series completadas:',
    colSetting: 'Ajuste',
    colDefault: 'Valor inicial',
    colWhat: 'Qué hace',
    settingsRows: [
      {
        setting: 'Nombre del ejercicio',
        defaultVal: 'Flexiones',
        what: 'Elige un preajuste o etiqueta propia para cada serie guardada',
      },
      {
        setting: 'Meta de repeticiones',
        defaultVal: '12',
        what: 'Cierra y registra la serie automáticamente al alcanzar el objetivo',
      },
      {
        setting: 'Meta de series',
        defaultVal: '4',
        what: 'Muestra el avance de series y celebra con confeti al completarla',
      },
      {
        setting: 'Descanso (s)',
        defaultVal: '60 s',
        what: 'Inicia una cuenta atrás con Saltar descanso entre series',
      },
      {
        setting: 'Sonido',
        defaultVal: 'Activado',
        what: 'Emite clic por repetición, aviso de serie, alerta de descanso y vibración',
      },
      {
        setting: 'Mantener pantalla',
        defaultVal: 'Desactivado',
        what: 'Evita que la pantalla se apague en navegadores compatibles',
      },
      {
        setting: 'Exportar CSV',
        defaultVal: 'Historial guardado',
        what: 'Descarga hasta 30 series registradas; Borrar limpia el registro',
      },
    ],
    shortcutsNote:
      'Atajos de teclado: <kbd>Espacio</kbd> suma `+1` repetición, <kbd>S</kbd> cierra la serie antes de llegar a la meta y <kbd>R</kbd> reinicia las repeticiones actuales, las series y el descanso (los atajos se pausan al escribir en un campo).',
  },

  whyCount: {
    title: '¿Por qué contar las repeticiones?',
    paragraphs: [
      'Quienes entrenan fuerza suelen preguntarse si conviene contar repeticiones en cada sesión. La razón principal es la sobrecarga progresiva: anotar el trabajo real te permite igualar o superar la sesión anterior en lugar de entrenar a ciegas.',
      'Un registro honesto también libera tu atención para cuidar la respiración y la técnica sin guardar cifras de memoria. Para conteos fuera del entrenamiento sin series ni pausas, usa nuestro [contador manual online](tool:tally-counter).',
    ],
  },

  muscleGrowth: {
    title: '¿Cómo influye el número de repeticiones en la masa muscular?',
    lead: 'Llevar la cuenta de cada serie te ayuda a entrenar en rangos efectivos, aplicar sobrecarga progresiva y sumar el volumen semanal. Según el documento de postura del ACSM de 2009 sobre progresión en el entrenamiento de fuerza en adultos sanos, quienes empiezan suelen trabajar entre 8 y 12 repeticiones, aunque no existe un único rango válido para todos los objetivos:',
    colGoal: 'Objetivo',
    colReps: 'Repeticiones por serie',
    colRest: 'Descanso',
    rows: [
      {
        goal: 'Fuerza máxima',
        reps: '1 a 6 repeticiones',
        rest: 'Al menos 3 minutos',
      },
      {
        goal: 'Hipertrofia muscular',
        reps: '1 a 12 periodizadas (sobre todo 6 a 12)',
        rest: '1 a 2 minutos',
      },
      {
        goal: 'Resistencia muscular',
        reps: '15+ repeticiones (cargas ligeras)',
        rest: 'Menos de 90 segundos',
      },
    ],
    closing:
      'En la actualización de entrenamiento de fuerza del ACSM de 2026 (la primera desde 2009), las recomendaciones para ganar músculo destacan un volumen semanal cercano a 10 series por grupo muscular y subrayan que la constancia importa más que una rutina perfecta. Estas referencias son información general y no constituyen consejo médico ni prescripción individual; consulta con un profesional de la salud o del ejercicio si tienes lesiones o dudas.',
  },

  whatCounts: {
    title: '¿Qué cuenta como una repetición válida?',
    paragraphs: [
      'Una repetición válida recorre el rango completo de movimiento con la misma profundidad en cada intento. En sentadillas, la referencia clásica de competición es clara: la cadera baja por debajo de la parte superior de las rodillas.',
      'Mucha gente pregunta si las medias repeticiones cuentan para completar una serie. Las medias repeticiones no equivalen a una repetición completa; si entrenas parciales a propósito, regístralas aparte con su propia etiqueta.',
      'En flexiones, dominadas o press de banca, fija puntos claros de inicio y cierre antes de empezar, como bajar con control hasta la marca acordada y extender los brazos al subir. Controlar la fase de bajada evita que el rebote infle tu historial. Si la fatiga te impide mantener buena técnica antes de llegar a **Meta de repeticiones**, pulsa <kbd>S</kbd> (**Terminar serie**) para registrar solo repeticiones limpias.',
    ],
  },

  russianTwists: {
    title: 'Cómo contar repeticiones en giros rusos (Russian twists)',
    paragraphs: [
      'Existen dos formas habituales de contar los giros rusos: contar cada toque lateral como `1` repetición o contar un ciclo completo izquierda y derecha como `1` repetición. Ninguna es obligatoria, así que elige un criterio y mantenlo en todos tus entrenamientos.',
      'Anotar tu criterio dentro de **Nombre del ejercicio** (por ejemplo, "Giros rusos (cada lado)" o "Giros rusos (ciclos)") evita confusiones al exportar el archivo CSV más adelante. Gira con fluidez de un lado a otro sin apresurarte para trabajar ambos oblicuos por igual. Al completar el último giro planeado, deja que la herramienta registre la serie e inicie el descanso automático.',
      'Por ejemplo, `20` toques totales equivalen a `10` por lado, así que configura **Meta de repeticiones** en `20` si cuentas cada toque o en `10` si cuentas ciclos completos. Si prefieres entrenar abdominales por tiempo en vez de por repeticiones, utiliza nuestro [cronómetro online](tool:stopwatch).',
    ],
  },

  vsApps: {
    title: '¿Herramienta web gratis o app contador de repeticiones?',
    lead: 'Contador de repeticiones hay de tres tipos: un panel web táctil, una app con cámara e IA que intenta detectar tus movimientos en vídeo o una app de diario de gimnasio para registrar cargas a lo largo de meses. Esta página funciona gratis en el navegador sin instalación: tú tocas una vez por repetición y las series, el descanso y el historial se actualizan solos:',
    colFeature: 'Característica',
    colWeb: 'Esta página',
    colCamera: 'Apps con cámara (IA)',
    colLog: 'Apps de registro',
    rows: [
      {
        feature: 'Instalación',
        web: 'No (herramienta web)',
        camera: 'Sí (tienda de apps)',
        log: 'Sí (tienda de apps)',
      },
      {
        feature: 'Registro de cuenta',
        web: 'Ninguno',
        camera: 'Suele exigirse',
        log: 'Suele exigirse',
      },
      {
        feature: 'Forma de contar',
        web: 'Toque manual o Espacio',
        camera: 'Visión por cámara',
        log: 'Escritura manual tras la serie',
      },
    ],
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Cómo cuento repeticiones y series con esta herramienta?',
      answer:
        'Elige un ejercicio, define tu Meta de repeticiones y tu meta de series, y toca el botón azul o pulsa Espacio en cada repetición. Cada serie se guarda sola al llegar a la meta, o puedes pulsar S (Terminar serie) para cerrar antes una serie más corta.',
    },
    {
      question: '¿Cuentan las medias repeticiones?',
      answer:
        'Las medias repeticiones no cuentan como repeticiones completas porque acortan el recorrido y cambian la carga de trabajo. Si entrenas recorridos parciales de forma intencional, escribe una etiqueta distinta como "Sentadillas parciales" y regístralas aparte.',
    },
    {
      question: '¿Es un contador automático con cámara?',
      answer:
        'No, esta página no utiliza cámara, sensores de movimiento ni seguimiento por IA. Tú tocas o pulsas Espacio en cada repetición, mientras el avance de series, el temporizador de descanso y el historial se actualizan automáticamente.',
    },
    {
      question: '¿Puedo cambiar el tiempo de descanso entre series?',
      answer:
        'Sí, introduce cualquier cantidad de segundos en Descanso (s) (60 por defecto, o 0 para desactivar las pausas). Durante la pausa puedes pulsar Saltar descanso o tocar +1 repetición en cualquier momento para empezar la siguiente serie.',
    },
    {
      question: '¿Se guardan mis series si cierro la página?',
      answer:
        'Sí, el ejercicio, las repeticiones, las series, los ajustes y hasta 30 series completadas se guardan automáticamente en el localStorage de tu navegador. Pulsa Exportar CSV cuando quieras descargar una copia en hoja de cálculo.',
    },
    {
      question: '¿Puedo usarlo en el móvil en el gimnasio?',
      answer:
        'Sí, el botón táctil grande está diseñado para pulsarse rápido entre repeticiones o series en navegadores móviles. Activa Mantener pantalla si tu navegador lo admite para que el teléfono no se bloquee mientras entrenas.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}
