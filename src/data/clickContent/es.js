// Spanish (Latin American / US) article for /es/click-counter. Mirrors the English ClickContent structure.
export const CLICK_ES = {
  intro:
    'Usa este contador de clics online gratis para registrar cada clic del ratón, toque en el panel táctil o pulsación en pantalla directo en tu navegador. No requiere registro, guarda tu total actual y tus sesiones recientes en tu dispositivo, y funciona sin conexión después de la primera visita.',
  intent:
    'Haz clic en cualquier parte del recuadro o presiona <kbd>Espacio</kbd> para contar uno a uno, pulsa **− 1** para restar uno, o ve directo a [cómo usarlo](#how-to-use-the-click-counter).',

  whatIs: {
    title: '¿Qué es un contador de clics?',
    paragraphs: [
      'Un contador de clics es una herramienta sencilla de navegador que suma uno al total cada vez que haces clic con el ratón, tocas la pantalla o presionas una tecla. En lugar de llevar la cuenta de memoria, actualiza un número grande en pantalla con ondas visuales en cada pulsación.',
      'Los contadores manuales tradicionales obligan a comprar un dispositivo mecánico de resorte y solo muestran un número a la vez. Una herramienta en el navegador se abre en cualquier teléfono, tableta o computadora, corrige pulsaciones por error con **− 1**, guarda sesiones anteriores localmente y exporta los resultados a CSV.',
    ],
  },

  howTo: {
    title: 'Cómo usar el contador de clics',
    lead: 'Todo lo necesario para contar clics en línea está dentro de la tarjeta superior, listo para empezar al instante:',
    steps: [
      '**Haz clic o presiona Espacio:** Haz clic dentro de la zona punteada grande, o presiona <kbd>Espacio</kbd> o <kbd>↑</kbd> en el teclado, para sumar un clic.',
      '**Resta con − 1:** Pulsa el botón **− 1** debajo del área de clics para quitar una pulsación accidental (el total se detiene en cero y nunca baja a negativo).',
      '**Consulta las métricas en vivo:** Observa cómo se actualizan automáticamente **CPS actual**, **CPS máximo**, **CPS promedio** y el **Gráfico** en tiempo real mientras cuentas.',
      '**Activa o silencia el sonido:** Haz clic en **Sonido de clic** para activar o pasar a modo **Silenciado** el clic mecánico sintetizado (tu preferencia se guarda automáticamente).',
      '**Reinicia, guarda y exporta:** Pulsa **Reiniciar y guardar (R)** para archivar la sesión terminada en tu lista (hasta 30 sesiones) y volver el recuadro a cero, o pulsa **Exportar CSV** para descargar tu sesión actual y las guardadas.',
    ],
  },

  shortcuts: {
    heading: 'Atajos de teclado',
    lead: 'Usar el teclado convierte esta página en un contador rápido sin necesidad de tocar el ratón:',
    colKey: 'Tecla',
    colAction: 'Acción',
    rows: [
      { keys: 'Espacio', action: 'Sumar +1 clic al total' },
      { keys: '↑ (Flecha arriba)', action: 'Sumar +1 clic al total' },
      { keys: 'R', action: 'Reiniciar y guardar la sesión actual' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Buscar herramientas en todo el sitio' },
    ],
    note: 'Los atajos de teclado se pausan automáticamente cuando el cursor está dentro de un campo de texto.',
  },

  features: {
    title: 'Funciones del contador de clics',
    lead: 'Esta herramienta prioriza una respuesta rápida y sin distracciones para que cada pulsación se registre con precisión:',
    bigArea: {
      title: 'Zona amplia de clics y toques táctiles',
      body: 'El área principal es un recuadro punteado amplio pensado para ratón, panel táctil y pantallas táctiles. En celulares y tabletas funciona como contador táctil fluido con estilo `touch-manipulation` que evita el zoom por doble toque al pulsar rápido, mostrando una onda y una vibración breve en cada toque.',
    },
    liveStats: {
      title: 'Estadísticas de clics en vivo',
      body: 'Encima de la zona de clics hay cuatro tarjetas en directo: **CPS actual** (clics en el último segundo), **CPS máximo** (ráfaga más alta en 1 segundo), **CPS promedio** (clics totales divididos por el tiempo de la sesión) y un **Gráfico** animado que se actualiza cuatro veces por segundo sin interrumpir tu conteo.',
    },
    sound: {
      title: 'Sonido de clic',
      body: 'Cada clic reproduce un sonido mecánico nítido generado localmente con la Web Audio API del navegador, sin descargar archivos de audio y compatible con uso sin conexión. Pulsa **Sonido de clic** en cualquier momento para alternar con el modo **Silenciado**.',
    },
    saveExport: {
      title: 'Reiniciar y guardar y exportación CSV',
      bullets: [
        '**Guardado local automático:** Tu total activo, CPS máximo, preferencia de sonido y hasta 30 sesiones guardadas se almacenan automáticamente en {{localStorage}} del navegador para que recargar no borre tu avance (borrar datos del sitio o cerrar una ventana privada limpia el almacenamiento local).',
        '**Archivo de sesiones en un clic:** Pulsar **Reiniciar y guardar (R)** guarda cualquier total mayor que cero con su CPS máximo, CPS promedio y hora bajo **Sesiones guardadas**, donde también puedes pulsar **Borrar historial**.',
        '**Descarga CSV:** Al hacer clic en **Exportar CSV** se descarga un archivo `.csv` en UTF-8 (`Session`, `Total Clicks`, `Peak CPS`, `Avg CPS`, `Timestamp`) listo para abrir en Excel o Hojas de cálculo de Google.',
      ],
    },
  },

  vsCps: {
    title: 'Contador de clics vs prueba de velocidad CPS',
    lead: 'Contador de clics y test de CPS tienen objetivos distintos: aquí el enfoque es mantener un total acumulado exacto durante todo el tiempo que necesites, sin competir contra una cuenta regresiva corta. Aunque ves los valores de CPS en vivo como referencia, esta página no tiene temporizador ni clasificación; si buscas un reto cronometrado, abre nuestro [test de CPS cronometrado](tool:cps-test).',
    colQuestion: 'Aspecto',
    colTool: 'Esta herramienta',
    colCps: 'Test de CPS',
    rows: [
      {
        question: 'Objetivo',
        tool: 'Mantener un total abierto y preciso',
        cps: 'Medir tu ritmo de clic en una ventana fija',
      },
      {
        question: 'Temporizador',
        tool: 'Ninguno (sigue hasta pulsar Reiniciar y guardar)',
        cps: 'Modos fijos de cuenta regresiva (1s, 5s, 10s, 60s)',
      },
      {
        question: 'Resultado',
        tool: 'Conteo total, lista de sesiones guardadas y exportación CSV',
        cps: 'Resultado final de CPS, rango de velocidad y tarjeta descargable',
      },
      {
        question: 'Ideal para',
        tool: 'Contar eventos, revisiones, votos y tareas repetidas',
        cps: 'Probar velocidad de clic cronometrada',
      },
    ],
  },

  types: {
    title: 'Tipos de contadores: ratón, botón en pantalla y manual',
    lead: 'Cada tarea de conteo encaja mejor con un ratón, un botón táctil en pantalla, una tecla del teclado o un contador manual físico. Esta página acepta clics de ratón, toques táctiles y teclas dentro de una zona amplia, mientras que nuestro [contador manual en línea](tool:tally-counter) añade pestañas con nombre y pasos personalizados cuando los necesitas.',
    colType: 'Tipo',
    colHow: 'Cómo cuenta',
    colBest: 'Mejor para',
    rows: [
      {
        type: 'Entrada de ratón',
        how: 'Clic izquierdo dentro de una zona del navegador con ratón o panel táctil',
        bestFor: 'Trabajo de escritorio, pruebas de interfaz y revisión de botones del ratón',
      },
      {
        type: 'Botón en pantalla',
        how: 'Clic o toque sobre un botón grande del navegador en computadora o móvil',
        bestFor: 'Pantallas táctiles, celulares y tabletas',
      },
      {
        type: 'Entrada de teclado',
        how: 'Presionar Espacio o ↑ mientras observas otra ventana o pantalla',
        bestFor: 'Conteos de escritorio sin usar el ratón',
      },
      {
        type: 'Contador manual físico',
        how: 'Presionar una palanca mecánica de resorte o botón LCD con el pulgar',
        bestFor: 'Conteos en exteriores o puertas sin pantalla',
      },
    ],
    closing:
      'Elegir el método adecuado reduce la fatiga en sesiones largas y evita pulsaciones perdidas. El clic izquierdo funciona muy bien en escritorio, mientras que la zona táctil sirve en teléfonos y tabletas sin llevar hardware adicional. Si prefieres pulsar una sola tecla ancha sin usar el ratón, puedes usar <kbd>Espacio</kbd> aquí mismo o pasar al **Contador de Barra Espaciadora** (en la lista inferior).',
  },

  useCases: {
    title: '¿Qué puedes contar con un contador de clics?',
    lead: 'Un contador sencillo en el navegador resuelve tareas diarias de trabajo, estudio y comprobación de hardware sin abrir una hoja de cálculo ni instalar programas:',
    items: [
      {
        title: 'Pruebas de interfaz y sitios web:',
        body: 'Cuenta cuántos clics necesita un flujo de usuario en formularios, menús o pasos de pago.',
      },
      {
        title: 'Respuestas de encuestas:',
        body: 'Registra respuestas verbales o en papel rápidamente mientras revisas hojas en tu escritorio.',
      },
      {
        title: 'Votaciones en clase:',
        body: 'Cuenta manos levantadas o respuestas rápidas en un proyector o tableta.',
      },
      {
        title: 'Acciones en juegos:',
        body: 'Lleva el registro de turnos, movimientos o intentos manualmente sin salir de la pestaña.',
      },
      {
        title: 'Revisión de botones del ratón:',
        body: 'Comprueba si un interruptor de ratón desgastado registra cada clic limpiamente o dispara dobles clics por fallo.',
      },
      {
        title: 'Tareas repetitivas:',
        body: 'Registra tickets resueltos, piezas revisadas o repeticiones de práctica y exporta un CSV al terminar el turno.',
      },
    ],
    closing:
      'Cuando una tarea se divide en rondas o lotes, pulsa **Reiniciar y guardar (R)** entre bloques para que cada total quede registrado en **Sesiones guardadas** (hasta 30 entradas). Si pulsas dos veces por error, usa **− 1** para corregir sin reiniciar tu sesión y, al finalizar, pulsa **Exportar CSV** para guardar todos los totales y horas en una hoja de cálculo.',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Qué es un contador de clics?',
      answer:
        'Es una utilidad ligera de navegador que suma uno a un total en pantalla cada vez que haces clic con el ratón, tocas una pantalla táctil o presionas Espacio. También muestra estadísticas de ritmo en vivo, guarda sesiones anteriores localmente y exporta los totales a CSV.',
    },
    {
      question: '¿Cómo cuento los clics de mi ratón?',
      answer:
        'Abre esta página y haz clic en cualquier parte del recuadro punteado con tu ratón o panel táctil. Cada pulsación sube el número azul grande al instante y puedes pulsar Reiniciar y guardar al terminar para archivar esa sesión.',
    },
    {
      question: '¿Puedo usar este contador en una pantalla táctil?',
      answer:
        'Sí, la zona de clics admite pantallas táctiles en teléfonos y tabletas con touch-manipulation para evitar el zoom por doble toque. Cada toque suma uno, muestra una onda visual y activa una breve vibración en dispositivos compatibles.',
    },
    {
      question: '¿Un contador en línea es igual a un contador manual físico?',
      answer:
        'Ambos suman uno al total con cada pulsación, pero la herramienta en navegador es gratuita en los dispositivos que ya tienes y añade corrección con − 1, sonido silenciable, historial de sesiones guardadas y exportación a CSV.',
    },
    {
      question: '¿Un doble clic cuenta como dos clics?',
      answer:
        'Sí, la zona de clics escucha cada evento click estándar del navegador sin retraso ni filtro antirrebote. Como un doble clic genera dos eventos separados, suma dos al total, lo cual también sirve para detectar un ratón defectuoso que hace doble clic solo.',
    },
    {
      question: '¿Puedo exportar mi conteo de clics?',
      answer:
        'Sí, haz clic en Exportar CSV debajo del recuadro cuando tengas al menos un clic o una sesión guardada. Tu navegador descargará un archivo .csv con tu conteo activo, sesiones guardadas, CPS máximo, CPS promedio y fecha y hora.',
    },
    {
      question: '¿Puedo desactivar el sonido de clic?',
      answer:
        'Sí, haz clic en el botón Sonido de clic debajo de la zona de clics para cambiarlo a Silenciado. Tu elección se guarda automáticamente en el navegador para mantenerse en silencio en futuras visitas.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}

