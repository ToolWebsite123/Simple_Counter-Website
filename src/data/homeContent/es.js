export const ES_HOME_CONTENT = {
  spaceKey: 'Espacio',
  intro:
    'Usa este contador de números gratis en línea para sumar, restar y llevar el registro de cualquier total directo desde tu navegador. No pide registro, guarda todo automáticamente en tu dispositivo y funciona sin conexión después de la primera visita.',
  intentBefore: 'Toca',
  intentMid1: 'o presiona',
  intentMid2: 'para sumar, presiona',
  intentMid3: 'para restar, o ve a',
  intentLinkText: 'cómo usarlo',

  whatIs: {
    title: '¿Qué es un contador de números online?',
    paragraphs: [
      'Un contador de números es una herramienta digital que actualiza un total acumulado cada vez que tocas un botón o una tecla. En lugar de llevar la cuenta mentalmente o en papel, ves un único número claro en pantalla con cada toque.',
      'A diferencia de un contador manual mecánico que solo suma de uno en uno y se borra con una perilla, un contador digital te da control total. Puedes restar para corregir errores, saltar a cualquier valor inicial, cambiar el paso y revisar tu historial de sesión.',
    ],
  },

  howTo: {
    title: 'Cómo usar el contador de números',
    lead: 'Usar este contador de números toma segundos porque todos los controles principales están dentro de la tarjeta de arriba. Sigue estos pasos para cambiar tu conteo o ajustar las opciones:',
    steps: [
      {
        lead: 'Sumar:',
        body: 'Haz clic en el botón azul + o presiona Espacio, ↑, →, + o = para sumar un paso.',
      },
      {
        lead: 'Restar:',
        body: 'Haz clic en − o presiona ↓, ←, - o _ para restar un paso.',
      },
      {
        lead: 'Definir un valor inicial:',
        body: 'Haz clic en el número en pantalla, escribe cualquier entero y presiona Enter para saltar al instante. Abre Configuración (ícono de engranaje) y edita Valor inicial para elegir el número al que vuelve al reiniciar.',
      },
      {
        lead: 'Elegir el incremento:',
        body: 'Elige +1, +5, +10 o +100 en la barra de Paso, o haz clic en + Otro para escribir cualquier entero positivo.',
      },
      {
        lead: 'Fijar una meta:',
        body: 'Haz clic en la píldora Meta arriba del número para elegir 33, 99, 100, 1000 o una meta personalizada. Abre Configuración si necesitas fijar un mínimo y un máximo.',
      },
      {
        lead: 'Deshacer o reiniciar:',
        body: 'Presiona U o Ctrl+Z para deshacer hasta 50 cambios, Ctrl+Y para rehacer, o R (o el botón Reiniciar) para volver al valor inicial.',
      },
    ],
  },

  shortcuts: {
    heading: 'Atajos de teclado',
    colKey: 'Tecla',
    colAction: 'Acción',
    rows: [
      { keys: 'Espacio, ↑, →, +, =', action: 'Sumar un paso' },
      { keys: '↓, ←, -, _', action: 'Restar un paso' },
      { keys: 'U o Ctrl+Z (Cmd+Z)', action: 'Deshacer el último cambio (50 pasos)' },
      { keys: 'Ctrl+Y o Ctrl+Shift+Z', action: 'Rehacer el cambio deshecho (50 pasos)' },
      { keys: 'R', action: 'Reiniciar al valor inicial' },
      { keys: 'F', action: 'Activar o salir de pantalla completa (Esc sale)' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Búsqueda rápida de herramientas' },
    ],
    note: 'Los atajos se pausan automáticamente cuando escribes en un campo o abres una ventana emergente.',
  },

  countUpDown: {
    title: 'Sumar, restar y reiniciar',
    lead: 'Cada tarea avanza a un ritmo distinto, así que puedes ajustar el paso y el comportamiento de reinicio directo en la página. Confirmar antes de reiniciar viene activado por defecto en Configuración para evitar borrados accidentales, y puedes desactivarlo si prefieres reiniciar en un toque.',
    boxes: [
      {
        title: 'Establecer un número inicial',
        body: 'Un contador numérico no debería obligarte a empezar en cero. Al hacer clic en el número grande saltas a cualquier entero a mitad de sesión, mientras que Valor inicial en Configuración define a qué cifra regresa Reiniciar. Esto sirve para retomar un inventario en 250 o contar hacia atrás desde 50.',
      },
      {
        title: 'Pasos personalizados: +1, +5, +10, +100',
        body: 'Ajustar el incremento agiliza los conteos por lote cuando los artículos llegan en paquetes. Por ejemplo, si cada caja trae 10 unidades, elige +10 en la barra inferior para avanzar de 10 en 10 (10, 20, 30, 40). Para paquetes de 12 o 24, haz clic en + Otro e ingresa cualquier número entero a partir de 1.',
      },
      {
        title: 'Alertas de meta',
        body: 'Al activar una meta aparece una barra de progreso debajo del número con tu mínimo, porcentaje completado y objetivo. Al llegar a la meta el conteo se detiene y muestra un destello verde, confeti, sonido de aviso (si el audio está activo), vibración en celular y lectura en voz alta si activaste la voz.',
      },
    ],
  },

  features: {
    title: 'Funciones del contador en línea',
    lead: 'Además de sumar y restar, este contador gratuito reúne organización, historial y opciones visuales en una sola pantalla limpia.',
    multi: {
      title: 'Varios contadores guardados',
      beforeLink:
        'Haz clic en Contadores arriba a la izquierda para crear totales con nombre o cargar plantillas rápidas (agua, ejercicio, cajas de inventario, lectura o tasbih). Puedes renombrar, duplicar, buscar, reordenar y cambiar entre listas guardadas cuando quieras. Si necesitas ver de 2 a 12 totales al mismo tiempo con un total general combinado, abre nuestro',
      linkText: 'contador múltiple en cuadrícula',
      afterLink: '.',
    },
    history: {
      title: 'Historial, marcadores y exportación',
      bullets: [
        {
          lead: 'Registro y estadísticas:',
          body: 'Abre Historial para revisar hasta 500 movimientos, valor máximo, cambio neto, actividad total y ritmo activo (conteos por minuto).',
        },
        {
          lead: 'Gráficas y marcadores:',
          body: 'Consulta un mapa de calor de 24 horas, gráficas de 7 días o 4 semanas y fija notas con hora exacta (por ejemplo, Lote #2).',
        },
        {
          lead: 'Exportar y compartir:',
          body: 'Descarga reportes en CSV, Excel (.xls) o PDF imprimible desde Historial, guarda una tarjeta PNG o enlace desde Compartir, o respalda todos tus contadores en JSON dentro de Contadores.',
        },
      ],
    },
    autosave: {
      title: 'Guardado automático y uso sin internet',
      beforeCode: 'Este sitio guarda tus contadores, ajustes, historial de deshacer y registros en el',
      afterCode:
        'del navegador y los sincroniza entre pestañas abiertas del mismo navegador. Nada se sube a una cuenta en la nube, así que tus totales siguen ahí tras recargar o reiniciar. Como los datos viven en el navegador, se borran al cerrar una ventana privada o al eliminar los datos del sitio; después de tu primera visita, el navegador guarda la app en caché para usarla sin conexión.',
    },
    display: {
      title: 'Pantalla completa, sonido y modo oscuro',
      bullets: [
        {
          lead: 'Modo táctil en pantalla completa:',
          body: 'Presiona F para ampliar el contador digital y toca cualquier punto del área principal para sumar.',
        },
        {
          lead: 'Sonido, lectura y voz:',
          body: 'Elige entre cuatro sonidos generados por audio web (Suave, Mecánico, Madera, Digital), lectura del número en voz alta, vibración móvil o comandos de voz en navegadores compatibles.',
        },
        {
          lead: 'Temas, pantalla activa e inserción:',
          body: 'Cambia entre modo claro y oscuro, elige entre 10 temas o colores propios, ajusta el tamaño del número (P a XG o Auto), activa Pantalla activa o copia un código iframe desde Insertar.',
        },
      ],
    },
  },

  useCases: {
    title: '¿Qué puedes contar con este contador digital?',
    lead: 'Contador de números práctico para casi cualquier rutina donde un total rápido y claro supera las notas en papel. Ya sea desde tu computadora o desde el celular, elegir la herramienta adecuada mantiene tus cifras exactas.',
    colUse: 'Uso',
    colExample: 'Ejemplo',
    colTool: 'Mejor herramienta aquí',
    rows: [
      {
        use: 'Control de inventario',
        example: 'Contar cajas de +5 o +10 con notas fijadas y exportación CSV',
        tool: 'Esta página',
        isThisPage: true,
      },
      {
        use: 'Estudio y lectura',
        example: 'Registrar páginas leídas, tarjetas de estudio o ejercicios resueltos',
        tool: 'Esta página',
        isThisPage: true,
      },
      {
        use: 'Aforo en puertas',
        example: 'Registrar entradas y salidas frente a la capacidad del lugar',
        tool: 'Contador de Personas',
        isThisPage: false,
      },
      {
        use: 'Juegos y partidos',
        example: 'Llevar puntos por equipo lado a lado (+1, +2, +3)',
        tool: 'Marcador de Puntos',
        isThisPage: false,
      },
      {
        use: 'Intervalos automáticos',
        example: 'Sumar en automático a un ritmo fijo sin tocar la pantalla',
        tool: 'Contador Automático',
        isThisPage: false,
      },
      {
        use: 'Series de ejercicio',
        example: 'Llevar repeticiones y series con descanso automático',
        tool: 'Contador de Repeticiones',
        isThisPage: false,
      },
    ],
  },

  comparison: {
    title: 'Contador de números vs contador manual físico',
    beforeLink:
      'Un contador en el navegador cambia el botón mecánico de resorte por deshacer, pasos personalizados y registros guardados. Si buscas un pulsador con zona táctil grande y pestañas rápidas, prueba nuestro',
    linkText: 'contador manual online',
    afterLink: '.',
    colFeature: 'Función',
    colOnline: 'Contador online',
    colHandheld: 'Contador manual físico',
    rows: [
      {
        feature: 'Sumar y restar',
        online: 'Sumar, restar, números negativos, deshacer y rehacer (50 pasos)',
        handheld: 'Solo suma +1; sin deshacer',
      },
      {
        feature: 'Pasos personalizados',
        online: '+1, +5, +10, +100 o cualquier entero positivo',
        handheld: 'Fijo en +1 por toque',
      },
      {
        feature: 'Varios totales',
        online: 'Nombra, busca y alterna entre múltiples listas guardadas',
        handheld: 'Un aparato físico por cada total',
      },
      {
        feature: 'Alertas de meta',
        online: 'Barra de progreso, destello, confeti, sonido y vibración',
        handheld: 'Ninguna',
      },
      {
        feature: 'Historial y exportación',
        online: 'Registro de 500 entradas, notas, gráficas, CSV, Excel, PDF y JSON',
        handheld: 'Ninguno (reiniciar borra todo)',
      },
      {
        feature: 'Dispositivo',
        online: 'Cualquier celular, tableta o computadora; funciona sin internet',
        handheld: 'Sin batería; resorte mecánico',
      },
    ],
  },

  whichCounter: {
    title: '¿Qué contador conviene usar?',
    lead: 'Elige la herramienta según cómo cambian tus números para que cada registro sea rápido.',
    colNeed: 'Necesidad',
    colTool: 'Herramienta',
    rows: [
      {
        need: 'Conteo manual hacia arriba o abajo con pasos, metas, historial y exportación',
        tool: 'Esta página',
        isThisPage: true,
      },
      {
        need: 'Conteo automático manos libres a intervalos de 0,1 s a 60 s',
        tool: 'Contador Automático (lista abajo)',
        isThisPage: false,
      },
      {
        need: 'Cuenta regresiva de un tiempo fijo con alarma',
        tool: 'Temporizador (lista abajo)',
        isThisPage: false,
      },
      {
        need: 'Contar clics del mouse o toques con velocidad CPS en vivo',
        tool: 'Contador de Clics (lista abajo)',
        isThisPage: false,
      },
    ],
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Qué es un contador de números?',
      answer:
        'Es una utilidad digital que lleva un total acumulado conforme sumas o restas valores con clics o teclas. Reemplaza las marcas en papel con actualizaciones al instante, pasos personalizados, deshacer y registros exportables.',
    },
    {
      question: '¿Cuál es el mejor contador para usar en línea?',
      answer:
        'Depende de tu tarea. Para conteo manual flexible con pasos propios, metas, listas guardadas y exportación a CSV o JSON, esta página es gratuita y sin registro; para marcadores deportivos, aforo en puertas o intervalos automáticos, elige una herramienta específica abajo.',
    },
    {
      question: '¿Cuántos contadores puedo usar al mismo tiempo?',
      answer:
        'En el panel Contadores de esta página puedes crear y alternar tantos contadores separados como permita el almacenamiento del navegador (la restauración JSON importa hasta 100 contadores a la vez). Para ver y tocar de 2 a 12 totales juntos en pantalla, abre el Contador Múltiple.',
    },
    {
      question: '¿Se guarda mi conteo si cierro el navegador?',
      answer:
        'Sí, tus totales, ajustes y registros se guardan automáticamente en el localStorage del navegador, así que siguen disponibles al recargar o volver en el mismo navegador. Los datos no se sincronizan entre dispositivos y se borran al cerrar una ventana privada o limpiar los datos del sitio.',
    },
    {
      question: '¿Funciona el contador sin internet?',
      answer:
        'Sí, después de la primera carga en un navegador compatible con caché sin conexión. Como la interfaz, los sonidos sintetizados, el almacenamiento local y las exportaciones CSV, Excel y JSON corren en tu dispositivo, puedes seguir contando sin conexión.',
    },
    {
      question: '¿Puedo contar hacia abajo o por debajo de cero?',
      answer:
        'Sí, haz clic en − o presiona la flecha hacia abajo para restar tu paso cuando quieras. Sin límites activos puedes bajar de cero libremente, y con Metas y límites activado también puedes poner un mínimo negativo en Configuración.',
    },
    {
      question: '¿Hay un número máximo hasta el que puedo contar?',
      answer:
        'Sin límites activados no hay un tope integrado, y los enteros estándar de JavaScript mantienen exactitud hasta 9.007.199.254.740.991 mientras la fuente se ajusta automáticamente para cifras largas. Con una meta activa, el conteo se detiene en el máximo que fijaste.',
    },
    {
      question: '¿Es un contador interactivo o un contador animado para sitios web?',
      answer:
        'Esta página es un contador de números manual pensado para sumar y restar directamente en tu navegador, no un indicador animado de estadísticas. Si quieres colocar un contador interactivo en tu propio sitio web o blog, haz clic en el botón Insertar arriba del contador para copiar un código iframe.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}

