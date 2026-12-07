// Spanish (Latin American) article for /es/tasbih-counter. Mirrors the English TasbihContent structure.
// Arabic dhikr text is copied unchanged from the English page / dhikrPresets.js. Do not edit it.
export const TASBIH_ES = {
  intro:
    'Usa este tasbih digital gratis para contar dhikr en tu teléfono, tableta o computadora, con 54 frases preestablecidas y frases propias. Cuenta tasbih en línea sin registrarte, con guardado automático en el navegador y acceso sin conexión después de tu primera visita.',
  intent:
    'Elige un dhikr y una meta, toca para contar o ve directo a [cómo usarlo](#how-to-use-the-tasbih-counter).',

  whatIs: {
    title: '¿Qué es un tasbih digital?',
    paragraphs: [
      'Un tasbih (también escrito tasbeeh) es una sarta de cuentas de oración, normalmente de 33 o 99 cuentas, que sirve para llevar la cuenta del recuerdo hablado (dhikr). Un tasbih digital lleva esa rutina a tu pantalla, con un toque por frase y un progreso visual claro.',
      'Lo llames tasbih o tasbeeh, esta herramienta del navegador guarda las rondas completadas y los totales acumulados en {{localStorage}} mientras muestra el texto en árabe, la transliteración y el significado en español.',
    ],
  },

  howTo: {
    title: 'Cómo usar el tasbih digital',
    lead: 'Sigue estos pasos para contar tasbih y tasbeeh en línea con el contador de arriba:',
    steps: [
      '**Elige un dhikr o agrega el tuyo:** Selecciónalo en la barra superior, abre **Todos los tasbih (54)** o haz clic en **+ Dhikr propio**.',
      '**Elige una meta:** Selecciona `3`, `7`, `33`, `34`, `99`, `100`, `1000` o **Sin límite**, o toca **Fátima 33-33-34** (el Tasbih de Fátima).',
      '**Toca para contar:** Haz clic en el anillo o en las cuentas, o presiona <kbd>Espacio</kbd>, <kbd>↑</kbd> o <kbd>Enter</kbd>.',
      '**Mira las cuentas y las rondas:** Alterna entre las vistas **Anillo** y **Cuentas**. Al llegar a tu meta se suma una en **Rondas**, suena un aviso, vibra el teléfono y el anillo vuelve a empezar.',
      '**Deshacer o reiniciar:** Pulsa **Deshacer** (<kbd>↓</kbd>, <kbd>Retroceso</kbd>, <kbd>U</kbd>) para retroceder, incluso después de terminar una ronda. Haz clic en **Reiniciar** para borrar solo la ronda activa.',
      '**Revisa los totales acumulados:** Mira **Total acumulado** sobre el anillo y **Total general acumulado** debajo.',
    ],
  },

  features: {
    title: 'Funciones del contador de tasbih',
    lead: 'A diferencia de los contadores de tasbih básicos, este contador combina un área de toque silenciosa con 54 frases preestablecidas y totales guardados.',
    boxes: [
      {
        title: '54 adhkar preestablecidos y dhikr propio',
        paragraphs: [
          'Este contador incluye 54 frases en las categorías Esenciales, Istighfar, Durood, Mañana y tarde, Duas coránicas y Asma-ul-Husna. Algunos ejemplos son SubhanAllah (<ar>سُبْحَانَ اللَّهِ</ar>), Alhamdulillah (<ar>الْحَمْدُ لِلَّهِ</ar>), Allahu Akbar (<ar>اللَّهُ أَكْبَرُ</ar>), Astaghfirullah (<ar>أَسْتَغْفِرُ اللَّهَ</ar>), Durood Shareef (<ar>اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ</ar>) y SubhanAllahi wa bihamdihi (<ar>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</ar>). Marca favoritos con la estrella o guarda frases propias.',
          'Dentro de la biblioteca **Todos los tasbih**, la búsqueda instantánea filtra por transliteración, texto árabe o significado en español, para que llegues directo a una frase sin desplazarte. Al tocar la estrella, tus frases diarias se fijan en la barra superior y quedan a un toque cada vez que vuelves.',
        ],
      },
      {
        title: 'Metas, rondas y progreso de las cuentas',
        paragraphs: [
          'Cambia de meta en cualquier momento entre `3`, `7`, `33`, `34`, `99`, `100`, `1000` o **Sin límite**, o activa **Fátima 33-33-34** para avanzar automáticamente por 33, 33 y 34. Alterna entre la vista **Anillo** y la vista **Cuentas** del contador.',
          'En la vista **Anillo**, un arco color esmeralda se va llenando alrededor de tu cuenta actual a medida que te acercas a la meta, y la vista **Cuentas** desliza una sarta de 11 cuentas por la pantalla con cada toque. Si tocas dos veces por error al final de un ciclo, **Deshacer** restaura la ronda terminada sin problemas.',
        ],
      },
      {
        title: 'Totales acumulados',
        paragraphs: [
          'Cada toque actualiza tanto el **Total acumulado** de esa frase como el **Total general acumulado**. Para combinar tu seguimiento de dhikr con rachas diarias y una cuadrícula de 14 días, abre nuestro [contador de hábitos diarios](tool:habit-counter).',
        ],
      },
      {
        title: 'Texto en árabe, transliteración y significado en español',
        paragraphs: [
          'Cada frase preestablecida muestra el texto árabe con su transliteración y su significado en español sobre el botón de toque.',
          'Si necesitas contar clics o toques rápidos para cualquier tarea fuera del dhikr, también puedes abrir nuestro [contador de clics en línea](tool:click-counter).',
        ],
      },
      {
        title: 'Sonido, tarjeta PNG y uso sin conexión',
        bullets: [
          '**Audio y vibración:** Activa o desactiva los clics sintetizados de cuentas de madera, los avisos de ronda completa y la vibración háptica.',
          '**Pantalla activa y pantalla completa:** Usa el ícono del sol para evitar que la pantalla se apague (donde el navegador lo permita) o presiona <kbd>F</kbd> para la pantalla completa.',
          '**Tarjeta PNG y uso sin conexión:** Haz clic en **PNG** para obtener una tarjeta resumen de 960×540; los conteos se conservan en {{localStorage}} y funcionan sin conexión después de tu primera visita.',
        ],
      },
    ],
  },

  salah: {
    title: 'Tasbih después de la salah: 33, 33 y 34',
    lead: 'Tasbih digital y otras herramientas de conteo mantienen firme la cuenta de tasbih y tasbeeh después de la oración, o siempre que uses un contador de istighfar. Dos narraciones de Sahih Muslim registran las cantidades habituales tras la oración:',
    colDhikr: 'Dhikr',
    colMeaning: 'Significado',
    colCount: 'Cantidad',
    rows: [
      {
        dhikr: 'SubhanAllah',
        arabic: 'سُبْحَانَ اللَّهِ',
        meaning: 'Gloria a Allah',
        count: '33',
      },
      {
        dhikr: 'Alhamdulillah',
        arabic: 'الْحَمْدُ لِلَّهِ',
        meaning: 'Toda alabanza es para Allah',
        count: '33',
      },
      {
        dhikr: 'Allahu Akbar',
        arabic: 'اللَّهُ أَكْبَرُ',
        meaning: 'Allah es el más grande',
        count: '34 (o 33)',
      },
      {
        dhikr: 'La ilaha illallahu wahdahu la sharika lahu',
        arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
        meaning: 'Para completar de 99 a 100',
        count: '1 (en el patrón 33-33-33+1)',
      },
    ],
    note: '**Sahih Muslim 596** (Ka\'b bin \'Ujrah) menciona decir SubhanAllah 33 veces, Alhamdulillah 33 veces y Allahu Akbar 34 veces después de cada oración obligatoria. **Sahih Muslim 597** (Abu Huraira) menciona 33 de cada una (99), completadas hasta 100 con «La ilaha illallah wahdahu la sharika lah...».',
  },

  comparison: {
    title: 'Tasbih digital frente a cuentas de oración',
    lead: 'Compara un contador de tasbih digital con las cuentas físicas; para contar en varias pestañas fuera del dhikr, prueba el **Contador Manual** (en la lista de abajo).',
    colFeature: 'Característica',
    colDigital: 'Tasbih digital',
    colBeads: 'Cuentas de oración',
    rows: [
      { feature: 'Portabilidad', digital: 'Ya está en tu teléfono o computadora', beads: 'Sarta física' },
      { feature: 'Metas', digital: '3, 7, 33, 34, 99, 100, 1000, sin límite', beads: '33 o 99 cuentas fijas' },
      {
        feature: 'Deshacer',
        digital: 'Deshacer con un toque (incluso rondas terminadas)',
        beads: 'Se regresa la cuenta con el dedo',
      },
      { feature: 'Totales', digital: 'Rondas y totales acumulados guardados', beads: 'No se registran' },
      {
        feature: 'Sonido',
        digital: 'Silencio, clic de cuenta de madera o vibración',
        beads: 'Cuentas silenciosas',
      },
      { feature: 'Batería', digital: 'Teléfono o computadora; funciona sin conexión', beads: 'Ninguna' },
    ],
    closing:
      'Lo busques como contador de tasbih o como tasbih en línea (o lo escribas tasbeeh), ambos sirven al mismo recogimiento tranquilo.',
  },

  whenToUse: {
    title: 'Cuándo usar un contador de dhikr',
    lead: 'Un contador de dhikr en línea ayuda a mantener la concentración cuando no tienes cerca un tasbih físico:',
    items: [
      {
        title: 'Después de cada salah:',
        body: 'Sigue la secuencia guiada 33-33-34 o el patrón 33-33-33+1.',
      },
      {
        title: 'Adhkar de la mañana y de la tarde:',
        body: 'Filtra la biblioteca por los recuerdos de **Mañana y tarde**.',
      },
      {
        title: 'Metas de istighfar:',
        body: 'Fija una meta de 100 o 1000 y registra las rondas completadas.',
      },
      {
        title: 'Noches de Ramadán:',
        body: 'Usa el modo oscuro, el audio silenciado y **Pantalla activa** para concentrarte en calma.',
      },
      {
        title: 'Metas diarias:',
        body: 'Revisa los totales acumulados y guarda una tarjeta PNG al alcanzar cada hito.',
      },
    ],
    closing:
      'Tener tu tasbih en una pestaña del navegador también ayuda en los trayectos diarios, en salas de espera tranquilas o de viaje, cuando llevar cuentas físicas resulta incómodo. Como cada conteo, ronda completada y frase propia se guarda en el almacenamiento local del navegador, puedes cerrar la pestaña a mitad de una sesión y retomar después en el mismo dispositivo desde el número exacto donde te quedaste. Al pasar a pantalla completa con la tecla <kbd>F</kbd>, los menús desaparecen para que te concentres con calma. Al terminar un hito, exporta una tarjeta PNG para conservar un registro personal de tu recuerdo acumulado.',
  },

  faqTitle: 'Preguntas frecuentes sobre el tasbih digital',
  faqs: [
    {
      question: '¿Qué es un contador de tasbih?',
      answer:
        'Un contador de tasbeeh es una herramienta manual o de navegador que lleva la cuenta del recuerdo hablado (dhikr) con un toque por frase. Complementa las sartas tradicionales de 33 o 99 cuentas y guarda las rondas y los totales acumulados.',
    },
    {
      question: '¿Se escribe tasbih o tasbeeh?',
      answer:
        'Ambas grafías transliteran la misma palabra árabe al alfabeto latino; tasbih y tasbeeh significan exactamente lo mismo, y los hablantes de turco suelen escribir tesbih en línea.',
    },
    {
      question: '¿Cuántas veces se dice SubhanAllah después de la oración?',
      answer:
        'Las narraciones citadas en Sahih Muslim (596 y 597) mencionan 33 recitaciones de SubhanAllah después de las oraciones obligatorias. Una narración termina con 34 takbires, mientras que la otra completa 100 al añadir una frase final tras 33 de cada una.',
    },
    {
      question: '¿Puedo agregar mi propio dhikr?',
      answer:
        'Sí, haz clic en + Dhikr propio en la barra superior para agregar tu propio título, un texto árabe opcional y un significado opcional en español. Se fija en favoritos y se guarda localmente en tu navegador.',
    },
    {
      question: '¿Puedo usarlo como contador de istighfar?',
      answer:
        'Sí, abre Todos los tasbih (54) y selecciona Istighfar para encontrar Astaghfirullah y otras siete frases de perdón. Elige una meta de 100, 1000 o Sin límite para llevar las rondas y los totales acumulados.',
    },
    {
      question: '¿Qué significa el número de rondas?',
      answer:
        'Las rondas cuentan cuántas veces alcanzaste la meta del dhikr activo. Cada vez que completas una meta, Rondas aumenta en uno y el anillo vuelve a cero.',
    },
    {
      question: '¿Está disponible con texto en árabe y significado en español?',
      answer:
        'Cada frase preestablecida muestra aquí mismo el texto árabe, la transliteración y su significado en español, y hay una versión completa en árabe, de derecha a izquierda, en el selector de idioma.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}

