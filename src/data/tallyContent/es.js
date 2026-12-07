// Spanish (Latin American / US) article for /es/tally-counter. Mirrors the English TallyContent structure.
export const TALLY_ES = {
  intro:
    'Este contador manual online gratis, también conocido como tally counter, te permite tocar en cualquier parte de la zona de conteo y registrar cada elemento directo en tu navegador. No requiere registro, los totales se guardan automáticamente en tu dispositivo y funciona sin conexión después de tu primera visita.',
  intent:
    'Toca en cualquier lugar o presiona <kbd>Espacio</kbd> para sumar uno, presiona <kbd>↓</kbd> para restar uno, o ve directo a [cómo usarlo](#how-to-use-the-tally-counter).',

  whatIs: {
    title: '¿Qué es un contador manual?',
    lead: 'Un contador manual es un dispositivo o herramienta sencilla que suma uno a un total visible cada vez que presionas un gatillo o tocas una superficie. Los modelos mecánicos han llevado la cuenta de multitudes e inventarios durante décadas, mientras que las versiones en navegador añaden deshacer, pasos propios e historial guardado.',
    colType: 'Tipo',
    colHow: 'Cómo funciona',
    colBest: 'Mejor para',
    rows: [
      {
        type: 'Contador mecánico de mano',
        how: 'Palanca de pulgar que gira ruedas numeradas; perilla lateral para reiniciar',
        bestFor: 'Conteos al aire libre sin pilas',
      },
      {
        type: 'Contador digital de mano',
        how: 'Pantalla LCD con pila, botón de pulso e interruptor de reinicio',
        bestFor: 'Conteo manual silencioso en interiores',
      },
      {
        type: 'Contador de dedo',
        how: 'Anillo compacto sujeto a un dedo para pulsar con el pulgar',
        bestFor: 'Caminatas, oraciones o hileras de tejido',
      },
      {
        type: 'Contador manual online',
        how: 'Zona táctil en el navegador con pestañas, deshacer, pasos y exportación',
        bestFor: 'Teléfonos y computadoras que requieren registros guardados',
      },
    ],
  },

  howTo: {
    title: 'Cómo usar el contador manual',
    lead: 'Todos los controles principales están dentro de la tarjeta superior para empezar a contar al instante:',
    steps: [
      '**Toca para sumar:** Haz clic o toca dentro del panel punteado, pulsa **+** o presiona <kbd>Espacio</kbd>, <kbd>↑</kbd>, <kbd>→</kbd>, <kbd>+</kbd> o <kbd>=</kbd>.',
      '**Resta:** Pulsa **−** o presiona <kbd>↓</kbd>, <kbd>←</kbd>, <kbd>-</kbd> o <kbd>_</kbd> para restar un paso.',
      '**Elige el paso:** Selecciona `+1`, `+5`, `+10`, `+100` o **+ Otro** (cualquier entero positivo) en la barra de **Paso**.',
      '**Agrega otro contador:** Haz clic en **+ Nuevo contador** en la barra superior de pestañas (o abre **Contadores**) para crear y alternar listas.',
      '**Fija una meta:** Pulsa la pastilla **Meta** (`33`, `99`, `100`, `1000` o personalizada) o abre **Configuración** para límites mínimo y máximo, **Actual** y **Valor inicial**.',
      '**Deshaz o reinicia:** Presiona <kbd>U</kbd> o <kbd>Ctrl+Z</kbd> para deshacer hasta 50 toques, <kbd>Ctrl+Y</kbd> para rehacer, o **Reiniciar** (<kbd>R</kbd>) para volver al valor inicial.',
    ],
  },

  shortcuts: {
    heading: 'Atajos de teclado',
    colKey: 'Tecla',
    colAction: 'Acción',
    rows: [
      { keys: 'Espacio, ↑, →, +, =', action: 'Sumar un paso' },
      { keys: '↓, ←, -, _', action: 'Restar un paso' },
      { keys: 'U o Ctrl+Z (Cmd+Z)', action: 'Deshacer el último toque (50 pasos)' },
      { keys: 'Ctrl+Y o Ctrl+Shift+Z', action: 'Rehacer toque deshecho (50 pasos)' },
      { keys: 'R', action: 'Reiniciar al Valor inicial' },
      { keys: 'F', action: 'Alternar pantalla completa (Esc sale)' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Buscar herramientas del sitio' },
    ],
    note: 'Los atajos se pausan automáticamente cuando escribes en un campo o abres una ventana.',
  },

  features: {
    title: 'Funciones del contador manual digital',
    lead: 'Este contador digital combina una zona rápida de toque con pestañas, historial y opciones de exportación.',
    tapZone: {
      title: 'Zona amplia para tocar en cualquier parte',
      body: 'El panel central funciona como una superficie punteada grande con el aviso "Toca en cualquier lugar para contar", para que no tengas que apuntar a un botón diminuto mientras vigilas una fila o estante. En celulares, los botones grandes **−**, **+** y **Reiniciar** quedan justo debajo al alcance del pulgar.',
    },
    multiTabs: {
      title: 'Varios contadores al mismo tiempo',
      body: 'La barra superior de pestañas muestra cada contador con su punto de color, nombre y total. Pulsa **+ Nuevo contador** o carga una de las cinco plantillas rápidas (Agua, Tasbih, Ejercicio, Inventario, Lectura). Tus contadores manuales se guardan en un espacio separado del inicio; para ver de 2 a 12 totales a la vez en cuadrícula, abre nuestro [contador múltiple](tool:multi-counter).',
    },
    stepsTargets: {
      title: 'Pasos, metas y puntos fijados',
      body: 'Al contar cajas o paquetes, cambiar el paso a **+5** o **+10** ahorra toques. Por ejemplo, contar cajas de 10 botellas con una **Meta** de `100` muestra una barra de progreso y activa un destello verde, confeti y sonido al llegar a 100. Pulsa **Fijar** sobre el número para guardar una nota con hora como `Pasillo 4`.',
    },
    soundVoice: {
      title: 'Sonido, voz y pantalla completa',
      bullets: [
        '**Sonido y lectura en voz alta:** Elige entre cuatro sonidos generados con Web Audio (Suave, Mecánico, Madera, Digital), lectura hablada o vibración móvil dentro de **Configuración**.',
        '**Conteo por voz:** En navegadores compatibles con Web Speech API, pulsa **Voz** y di `más`, `siguiente`, `menos` o `reiniciar`.',
        '**Pantalla completa y temas:** Presiona <kbd>F</kbd> para expandir el panel, cambia entre modo claro y oscuro, elige entre 10 temas o colores propios, ajusta el tamaño (`P` a `XG` o `Auto`) o activa **Pantalla activa**.',
      ],
    },
    historyShare: {
      title: 'Deshacer, historial, compartir e insertar',
      bullets: [
        '**Historial y gráficos:** Consulta hasta 500 registros en **Historial** con valor máximo, cambio neto, ritmo por minuto, mapa de 24 horas y gráficos de 7 días o 4 semanas.',
        '**Exportación y respaldo:** Descarga **CSV**, **Excel (.xls)** o **PDF** imprimible desde Historial, o respalda y restaura hasta 100 contadores en **JSON** dentro de **Contadores**.',
        '**Compartir e insertar:** Comparte una instantánea editable o de solo lectura o una tarjeta **PNG** en **Compartir**, o copia un widget iframe en **Insertar**.',
      ],
    },
  },

  marks: {
    title: 'Marcas de conteo en papel vs contador digital',
    paragraphs: [
      'El conteo tradicional en papel usa rayas en grupos de cinco: cuatro trazos verticales cruzados por una quinta línea diagonal. Agrupar de cinco en cinco facilita leer una hoja corta, aunque marcar a mano suele provocar borrones y errores al pasar de cien.',
      'Contador manual digital resulta más rápido cuando la sesión crece o avanza con ritmo alto. Cada toque actualiza el total al instante, permite corregir errores restando y se guarda localmente en {{localStorage}} del navegador entre recargas (borrar los datos del sitio o cerrar una ventana privada limpia ese almacenamiento).',
      'Las hojas de papel siguen siendo prácticas para revisar 10 o 20 elementos en un portapapeles sin pantalla. Cuando el flujo se acelera o cubre varias categorías, un contador en línea evita márgenes apretados y borrones: cada toque registra su hora en **Historial**, calcula el ritmo en vivo y exporta resúmenes limpios en **CSV**, **Excel** o **PDF**.',
    ],
  },

  compare: {
    title: 'Contador manual online vs contador de mano físico',
    lead: 'Compara el panel táctil en tu navegador con un contador mecánico o LCD físico antes de tu próximo conteo.',
    colFeature: 'Característica',
    colOnline: 'Contador online',
    colHandheld: 'Contador físico',
    rows: [
      { feature: 'Costo', online: 'Gratis en cualquier navegador', handheld: 'Entre $5 y $25 USD por unidad' },
      { feature: 'Deshacer', online: 'Deshacer y rehacer de 50 pasos', handheld: 'Ninguno' },
      { feature: 'Restar', online: 'Botón − y tecla ↓; permite negativos', handheld: 'Solo suma en la mayoría de modelos' },
      { feature: 'Varios conteos', online: 'Pestañas rápidas y panel para muchas listas', handheld: 'Un aparato por categoría' },
      { feature: 'Historial', online: 'Registro de 500 entradas, gráficos y CSV/Excel/PDF/JSON', handheld: 'Ninguno (reiniciar borra todo)' },
      { feature: 'Sonido', online: 'Silencio más 4 sonidos sintetizados', handheld: 'Clic mecánico fijo' },
      { feature: 'Batería', online: 'Usa el celular o PC; funciona sin conexión (PWA)', handheld: 'Mecánico sin pilas; LCD usa pila de botón' },
    ],
  },

  useCases: {
    title: '¿Qué puedes contar con este contador?',
    lead: 'Desde entradas de eventos hasta pasatiempos en casa, un contador manual digital mantiene cada cuenta exacta con un toque por elemento. Usa las páginas dedicadas abajo para aforo o dhikr, o quédate aquí para conteos generales.',
    colUse: 'Uso',
    colExample: 'Ejemplo',
    colTool: 'Mejor herramienta en este sitio',
    rows: [
      { use: 'Eventos y accesos', example: 'Registrar entradas y salidas frente al aforo', tool: 'Contador de Personas', toolId: 'people-counter' },
      { use: 'Oraciones y dhikr', example: 'Contar rondas de 33, 99 o 100 repeticiones', tool: 'Tasbih Digital', toolId: 'tasbih-counter' },
      { use: 'Entrenamientos', example: 'Contar flexiones, vueltas o series', tool: 'Esta página (o Repeticiones)', highlight: true },
      { use: 'Inventario', example: 'Contar cajas en estantes de +5 o +10', tool: 'Esta página', highlight: true },
      { use: 'Avistamiento de aves', example: 'Una pestaña por especie observada', tool: 'Esta página', highlight: true },
      { use: 'Encuestas', example: 'Registrar tráfico o respuestas de sondeos', tool: 'Esta página', highlight: true },
      { use: 'Tejido y crochet', example: 'Seguir puntos o vueltas del patrón', tool: 'Esta página', highlight: true },
    ],
    closing:
      'Para trabajos con varias categorías como encuestas o avistamientos, abre pestañas con nombre y color distinto para no mezclar totales. En inventarios de almacén, cambia el paso a `+5` o `+10` y pulsa **Fijar** para anotar pasillos sobre la marcha; en entrenamientos o tejido, fija una **Meta** para recibir aviso visual y sonoro al completar cada ronda.',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Qué es un contador manual?',
      answer:
        'Es un dispositivo o aplicación de navegador que suma a un total acumulado con cada toque o pulsación de tecla. Se usa para registrar asistentes, inventario o repeticiones sin perder la cuenta mentalmente.',
    },
    {
      question: '¿Qué son las marcas de conteo?',
      answer:
        'Son trazos hechos a mano agrupados de cinco en cinco, donde cuatro líneas verticales se cruzan con una quinta línea diagonal. Agrupar cada cinco trazos hace que las hojas de papel sean más fáciles de sumar.',
    },
    {
      question: '¿Cómo se usa un contador manual?',
      answer:
        'Toca dentro del recuadro punteado superior o presiona Espacio para sumar uno, y pulsa − o ↓ para restar. Usa la barra inferior para cambiar el paso, Meta para fijar objetivos y + Nuevo contador para añadir pestañas.',
    },
    {
      question: '¿Qué funciones incluye este contador?',
      answer:
        'Registra cada toque al instante, guarda hasta 500 entradas en el almacenamiento del navegador e incluye deshacer, alertas de meta, gráficos, exportación a CSV/Excel/PDF y enlaces para compartir.',
    },
    {
      question: '¿Puedo llevar más de un conteo al mismo tiempo?',
      answer:
        'Sí, haz clic en + Nuevo contador en la barra superior de pestañas para crear contadores independientes con colores propios y cambiar con un toque. Si necesitas ver todas las listas en pantalla a la vez, abre el Contador Múltiple enlazado abajo.',
    },
    {
      question: '¿Puedo deshacer un toque por error?',
      answer:
        'Sí, haz clic en Deshacer o presiona U o Ctrl+Z para revertir hasta 50 acciones, o Ctrl+Y para rehacer. También puedes pulsar − en cualquier momento para restar manualmente.',
    },
    {
      question: '¿Puedo usar este contador en el celular?',
      answer:
        'Sí, en pantallas móviles aparece la zona táctil grande con botones cómodos de −, + y Reiniciar debajo. Los totales se guardan automáticamente en tu navegador, admiten vibración y funcionan sin conexión tras la primera visita.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}

