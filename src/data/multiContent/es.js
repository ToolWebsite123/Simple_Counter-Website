// Spanish content for /es/multi-counter.
// Main search term (verified via Google Autocomplete es/mx & es/us): "contador múltiple".

export const MULTI_ES = {
  intro:
    'Usa este contador múltiple online gratis para llevar de 2 a 12 totales a la vez en una sola pantalla con un Total general en vivo. Controla varios contadores en tu navegador sin registrarte, con guardado automático local y soporte sin conexión tras tu primera visita.',
  intent:
    'Pulsa **+ Añadir** por cada elemento y luego toca **+** o **−** en su tarjeta para contar rápido en paralelo, o salta a [cómo usarlo](#how-to-use-the-multi-counter).',

  whatIs: {
    title: '¿Qué es un contador múltiple?',
    paragraphs: [
      'Un contador múltiple reúne varias tarjetas de conteo independientes en una sola pantalla compartida para que no tengas que cambiar de pestaña mientras sigues distintas categorías. En lugar de llevar varios pulsadores de mano, mantiene cada cifra visible al mismo tiempo.',
      'Se utiliza como herramienta práctica para contar varios elementos a la vez: referencias de inventario, tipos de vehículos, respuestas de encuestas o equipos en clase. Cada tarjeta actualiza su propia barra de porcentaje y alimenta automáticamente un total combinado.',
    ],
  },

  howTo: {
    title: 'Cómo usar el contador múltiple',
    lead: 'Esta cuadrícula se abre con cuatro tarjetas listas (`Elemento A` hasta `Elemento D`) para empezar a contar en segundos:',
    steps: [
      '**Añade o elimina tarjetas:** pulsa **+ Añadir** arriba a la derecha para ampliar hasta 12 contadores, o pulsa **✕** en cualquier tarjeta para quitarla (siempre quedan al menos 2 visibles).',
      '**Renombra y elige colores:** toca el título de cualquier tarjeta para escribir un nombre propio y pulsa el selector de color junto a él para asignar un tono distinto.',
      '**Elige el paso de cada tarjeta:** selecciona `+1`, `+5` o `+10` dentro de una tarjeta para que cada categoría avance a su propio ritmo.',
      '**Suma o resta con un toque:** pulsa el botón de color **+** para añadir un paso, **−** para restar (admite números negativos) o **0** para poner a cero solo esa tarjeta.',
      '**Ordena y revisa los totales:** cambia entre **Orden**, **Mayor** y **A–Z** mientras vigilas el **Total general** y la barra de **% del total** de cada tarjeta.',
      '**Exporta o reinicia:** pulsa **CSV** para descargar una hoja de cálculo con cada tarjeta y el Total general, o pulsa **Reiniciar todo** para dejar todas en cero.',
    ],
  },

  features: {
    title: 'Funciones del contador en cuadrícula',
    lead: 'Todos los controles de este contador múltiple online funcionan en tu navegador sin límites de pago:',
    colFeature: 'Función',
    colDoes: 'Qué hace',
    rows: [
      {
        feature: 'De 2 a 12 tarjetas',
        does: 'Empieza con 4 tarjetas; añade hasta 12 o reduce hasta 2',
      },
      {
        feature: 'Total general en vivo',
        does: 'Suma automáticamente todas las tarjetas activas arriba',
      },
      {
        feature: 'Barra de % del total',
        does: 'Muestra el porcentaje redondeado y la barra de color de cada tarjeta',
      },
      {
        feature: 'Pasos por tarjeta',
        does: 'Botones independientes de +1, +5 o +10 en cada tarjeta',
      },
      {
        feature: 'Colores propios',
        does: 'El selector cambia el borde superior, el número y el botón de esa tarjeta',
      },
      {
        feature: 'Ordenación',
        does: 'Alterna entre Orden inicial, Mayor valor primero o A–Z por nombre',
      },
      {
        feature: 'Sonido y vibración',
        does: 'Activa o silencia los clics de audio; vibración ligera en móvil al tocar',
      },
      {
        feature: 'Guardado y CSV',
        does: 'Guarda el panel en localStorage y exporta CSV con porcentaje y Total general',
      },
    ],
    closing:
      'Cada tarjeta funciona de manera independiente dentro de la cuadrícula, así que puedes poner a cero una sola categoría con su botón `0` sin alterar las demás. Cambiar entre **Orden**, **Mayor** y **A–Z** reorganiza la vista al instante sin modificar tus cifras ni colores. Como todas las tarjetas y ajustes se guardan en el {{localStorage}} del navegador, recargar la pestaña o trabajar sin conexión conserva todo tu panel intacto.',
  },

  examples: {
    title: 'Contadores dobles, triples o de 12 tarjetas: ejemplos',
    lead: 'Escala la cuadrícula desde 2 hasta 12 contadores según cuántas categorías sigas al mismo tiempo. Mantener todas a la vista elimina el cambio de pestañas y muestra el reparto porcentual al instante. Si necesitas alertas dedicadas de aforo en un local en lugar de una cuadrícula general, usa nuestro [contador de personas](tool:people-counter):',
    colSetup: 'Configuración',
    colExample: 'Ejemplo',
    colCounters: 'Contadores',
    rows: [
      {
        setup: 'Contador doble (2)',
        example: 'Encuesta Sí frente a No, o control de acceso por dos filas',
        counters: '2 contadores',
      },
      {
        setup: 'Contador triple (3)',
        example: 'Coches, bicicletas y autobuses que pasan por un cruce',
        counters: '3 contadores',
      },
      {
        setup: 'Cuadrícula de cuatro (4)',
        example: 'Cuatro tallas de producto (S, M, L, XL) en un recuento de almacén',
        counters: '4 contadores',
      },
      {
        setup: 'De seis a doce (6–12)',
        example: 'Estanterías de inventario, visitas en stands o respuestas de encuesta',
        counters: '6–12 contadores',
      },
    ],
    closing:
      'El personal de eventos suele empezar con 2 contadores para controles de entrada divididos, mientras que investigadores de campo amplían a 6 o 10 tarjetas para registrar avistamientos, tipos de vehículos o respuestas en una sola tableta. Asignar un color y paso distinto a cada tarjeta reduce errores al tocar rápido en paralelo. Si prefieres un marcador deportivo con botones `+1`, `+2`, `+3` y rondas, abre nuestro [contador de puntos](tool:score-counter).',
  },

  vsSeparate: {
    title: 'Una cuadrícula múltiple frente a contadores separados',
    lead: 'Contador múltiple en cuadrícula mantiene cada categoría visible al mismo tiempo sin cambiar de pestaña, mientras que las herramientas de una tarjeta dedican toda la pantalla a un gran botón con historial y metas.',
    colFeature: 'Característica',
    colGrid: 'Cuadrícula múltiple',
    colTabs: 'Pestañas separadas',
    rows: [
      {
        feature: 'Visibilidad',
        grid: 'De 2 a 12 totales visibles a la vez',
        tabs: 'Una gran zona táctil por pestaña',
      },
      {
        feature: 'Suma combinada',
        grid: 'Total general en vivo y barras de %',
        tabs: 'Totales individuales por pestaña',
      },
      {
        feature: 'Opciones de paso',
        grid: '+1, +5, +10 por tarjeta',
        tabs: '+1, +5, +10, +100 o personalizado',
      },
      {
        feature: 'Exportación',
        grid: 'CSV en un clic de todas las tarjetas',
        tabs: 'Historial de 500 registros, gráficos y CSV/Excel/PDF/JSON',
      },
    ],
    closing:
      'Cuando solo necesites una gran zona de toque con metas, deshacer e historial detallado, abre el **Contador Manual** en la lista inferior.',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Qué es un contador múltiple?',
      answer:
        'Es una cuadrícula web que muestra entre 2 y 12 tarjetas de conteo independientes en la misma pantalla al mismo tiempo. Suma todas las tarjetas en un Total general en vivo y calcula automáticamente el porcentaje de cada categoría.',
    },
    {
      question: '¿Puedo darle a cada contador su propio color?',
      answer:
        'Sí, pulsa el recuadro selector de color en la esquina superior derecha de cualquier tarjeta para elegir el tono que prefieras. El color actualiza el borde superior, el número, la barra de porcentaje y el botón de suma, y se guarda en el navegador.',
    },
    {
      question: '¿Qué muestra el porcentaje del total?',
      answer:
        'Cada tarjeta divide su valor entre el Total general en vivo para mostrar su participación redondeada junto con una barra visual. Cuando el Total general es cero, todas las tarjetas muestran 0%.',
    },
    {
      question: '¿Puedo ordenar mis contadores?',
      answer:
        'Sí, usa el selector superior para ver las tarjetas en Orden de creación, por Mayor cantidad primero o alfabéticamente de la A a la Z. Cambiar el orden nunca reinicia tus valores y recuerda tu preferencia.',
    },
    {
      question: '¿Puedo exportar todos los contadores a una hoja de cálculo?',
      answer:
        'Sí, pulsa CSV en la barra superior para descargar un archivo .csv con el nombre, valor, paso y porcentaje de cada contador más la fila de Total general. El archivo se abre directamente en Excel o Google Sheets.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}

