// Spanish (Latin American / US) content for /es/random-number.
// Main search term (verified via Google Autocomplete es/mx & es/us): "generador de números aleatorios".

export const RANDOM_ES = {
  intro:
    'Usa este generador de números aleatorios gratis online para obtener uno o hasta cincuenta números enteros en cualquier rango directo desde tu navegador. Esta herramienta ligera saca resultados al instante sin registro, guarda localmente tus ajustes y sorteos recientes, y funciona sin conexión tras tu primera visita.',
  intent:
    'Define un rango o pulsa un botón rápido, luego haz clic en **Generar número** o presiona <kbd>Espacio</kbd> o <kbd>Enter</kbd>, o ve directo a [cómo usarlo](#how-to-use-the-random-number-generator).',

  howTo: {
    title: 'Cómo usar el generador de números aleatorios',
    lead: 'Todos los controles para sacar números al azar están dentro de la tarjeta superior:',
    steps: [
      '**Elige un rango:** Haz clic en uno de los cinco botones superiores (**Moneda**, **Dado**, **1–10**, **1–100**, **1–1000**) o escribe números enteros en **Mínimo** y **Máximo** (ambos extremos se incluyen y, si los inviertes, se intercambian automáticamente).',
      '**Define la cantidad:** Escribe cuántos resultados quieres por sorteo, de `1` a `50` (por defecto `1`).',
      '**Evita o permite repetidos:** Deja marcada la casilla **Sin números repetidos** para obtener valores únicos dentro del mismo sorteo, o desmárcala si deseas permitir repeticiones.',
      '**Ordena si lo necesitas:** Marca **Ordenar de menor a mayor** cuando quieras ver varios números ordenados de forma ascendente.',
      '**Genera los resultados:** Haz clic en **Generar número** (o pulsa <kbd>Espacio</kbd> o <kbd>Enter</kbd>) para sortear al instante con sonido de clic y vibración sutil en celular.',
      '**Copia o revisa el historial:** Pulsa **Copiar resultado** para copiar los números separados por comas, o revisa **Sorteos recientes** abajo para ver tus últimas veinte tiradas.',
    ],
  },

  options: {
    heading: 'Opciones de un vistazo',
    lead: 'Cada ajuste que elijas se guarda automáticamente en el navegador para tu próxima visita:',
    colOption: 'Opción',
    colWhat: 'Qué hace',
    rows: [
      {
        option: 'Mínimo y Máximo',
        what: 'Define límites enteros inclusivos (acepta negativos; por defecto de 1 a 100)',
      },
      {
        option: 'Cantidad (1–50)',
        what: 'Controla cuántos números enteros salen en cada sorteo',
      },
      {
        option: 'Sin números repetidos',
        what: 'Asegura que cada número dentro de un sorteo sea único (activado por defecto)',
      },
      {
        option: 'Ordenar de menor a mayor',
        what: 'Ordena sorteos múltiples de menor a mayor (desactivado por defecto)',
      },
      {
        option: 'Rangos rápidos',
        what: 'Botones de un clic para Moneda (0–1), Dado (1–6), 1–10, 1–100 y 1–1000',
      },
      {
        option: 'Sorteos recientes',
        what: 'Guarda los últimos 20 sorteos con rango [mín–máx] y hora, más Borrar historial',
      },
      {
        option: 'Sonido (🔊 / 🔇)',
        what: 'Activa o silencia el clic sonoro al generar',
      },
    ],
  },

  presets: {
    title: 'Elige un número: rangos rápidos',
    lead: 'Cinco botones rápidos te permiten sacar números en los rangos más usados sin tocar el teclado:',
    colPreset: 'Botón rápido',
    colRange: 'Rango',
    colGoodFor: 'Ideal para',
    rows: [
      {
        preset: 'Moneda (0–1)',
        range: '0 a 1',
        goodFor: 'Decisiones rápidas de cara o cruz (0 = cruz, 1 = cara) o elegir entre dos opciones',
      },
      {
        preset: 'Dado (1–6)',
        range: '1 a 6',
        goodFor: 'Tirada instantánea de un dado para juegos de mesa o ejemplos de probabilidad en clase',
      },
      {
        preset: '1–10',
        range: '1 a 10',
        goodFor: 'Elegir un número del 1 al 10 para turnos cortos o dinámicas rápidas',
      },
      {
        preset: '1–100',
        range: '1 a 100',
        goodFor: 'Sorteo estándar del 1 al 100 para porcentajes, adivinanzas y rifas',
      },
      {
        preset: '1–1000',
        range: '1 a 1,000',
        goodFor: 'Listas grandes de participantes, grupos escolares amplios y boletos numerados',
      },
    ],
    closing:
      'Para rangos cortos personalizados, escribe tus límites en **Mínimo** y **Máximo**: elegir entre `1` y `2`, sacar un número del `1` al `3`, del `1` al `4`, del `1` al `5`, o configurar del `1` al `20` para juegos de rol y de mesa.',
  },

  noRepeats: {
    title: 'Genera varios números sin repetir',
    paragraphs: [
      'Esta herramienta puede crear una lista limpia de hasta cincuenta números únicos en un solo clic. Pon **Cantidad** en `5`, deja marcada **Sin números repetidos**, escribe `1` a `50` y activa **Ordenar de menor a mayor** para obtener una selección ordenada de cinco números en una sola tirada.',
      'Si pides más números de los que caben en tu rango mientras **Sin números repetidos** está activo (por ejemplo, pedir `10` números únicos entre `1` y `6`), la página no se bloquea ni repite valores. En su lugar, genera todos los números únicos posibles de ese rango (`6` en total) y muestra un aviso en ámbar explicando por qué se ajustó al tamaño del rango.',
      'Dejar sin marcar **Ordenar de menor a mayor** conserva el orden exacto de salida, ideal cuando el primer número gana el primer premio y el segundo el segundo puesto. Activar el orden ascendente facilita cotejar varios resultados contra una lista impresa o numerada. Cuando quieras compartir un resultado en un chat, hoja de cálculo o documento, pulsa **Copiar resultado** para copiar todos los números separados por comas. Como **Sin números repetidos** se aplica dentro de cada tirada, volver a generar saca un nuevo conjunto del rango completo.',
    ],
  },

  uses: {
    title: 'Usos: rifas, clases y juegos',
    lead: 'Muchos usuarios abren un generador de números en el navegador para sorteos, clases y noches de juegos cuando sacar enteros al instante resulta más práctico que recortar papelitos:',
    items: [
      '**Sorteos y rifas por número de lista:** Asigna un número de fila a cada participante en una hoja y saca uno o varios ganadores sin duplicados.',
      '**Participación justa en el aula:** Usa los números de lista de tus estudiantes (`1` a `30`) para que todos tengan las mismas probabilidades de responder.',
      '**Juegos de mesa y rol:** Sustituye dados perdidos con el botón `1–6` o define rangos como `1` a `20`, y lleva el puntaje de la partida en nuestro [marcador de puntos online](tool:score-counter).',
      '**Orden de turnos:** Pon **Cantidad** igual al número de jugadores (con **Sin números repetidos** marcado y sin ordenar) para definir quién juega primero, segundo y tercero.',
      '**Boletos de rifa:** Escribe el primer y último número impreso de los boletos para anunciar ganadores en pantalla compartida de forma transparente.',
    ],
    closing:
      'Cuando haces un sorteo en vivo frente a un grupo, el panel **Sorteos recientes** debajo de los controles registra automáticamente los números salidos, el rango y la hora hasta por veinte rondas. Docentes y organizadores suelen sortear del 1 al 100 o del 1 al 30 dejando visible el historial para que todos confirmen las tiradas anteriores. Al terminar la clase o la rifa, haz clic en **Borrar historial** para limpiar los resultados viejos y pulsa <kbd>Espacio</kbd> o <kbd>Enter</kbd> para empezar de nuevo.',
  },

  howItWorks: {
    title: '¿Cómo funciona un generador de números aleatorios?',
    paragraphs: [
      'Esta página es un generador pseudoaleatorio impulsado por la función integrada `Math.random()` de JavaScript ({{Math.floor(Math.random() * rangeSize) + min}}). Cada vez que sorteas, el motor interno del navegador calcula un número entero uniforme dentro de tus límites inclusivos sin depender de un servidor externo.',
      'Un generador en el navegador funciona muy bien para juegos, dinámicas de clase y sorteos casuales, donde importan la rapidez y la comodidad. En cambio, un generador aleatorio real mide ruido físico impredecible (como estática atmosférica o entropía de hardware) en equipos especializados. Como `Math.random()` es pseudoaleatorio, no uses esta herramienta para contraseñas, claves criptográficas, tokens de seguridad ni loterías oficiales reguladas.',
    ],
  },

  vsDice: {
    title: 'Generador digital frente a dados y papelitos',
    lead: 'Generador de números aleatorios online frente a métodos físicos: elige resultados al instante en cualquier rango sin buscar dados ni doblar papeles. Compara sortear en el navegador con un dado físico o sacar nombres de una bolsa:',
    colFeature: 'Característica',
    colTool: 'Esta herramienta',
    colDice: 'Dado físico',
    colHat: 'Papelitos en una bolsa',
    rows: [
      {
        feature: 'Rango',
        tool: 'Cualquier límite entero (incluidos negativos)',
        dice: 'Limitado a las caras del dado (normalmente 1–6)',
        hat: 'Exige escribir cada papel a mano',
      },
      {
        feature: 'Velocidad',
        tool: 'Instantáneo con clic, Espacio o Enter',
        dice: 'Rápido para una tirada, lento para listas grandes',
        hat: 'Preparación y doblado lentos',
      },
      {
        feature: 'Repeticiones',
        tool: 'Casilla integrada Sin números repetidos',
        dice: 'Puede repetirse en cada tirada',
        hat: 'Sin repeticiones salvo que devuelvas el papel',
      },
      {
        feature: 'Registro',
        tool: 'Historial automático Sorteos recientes (últimos 20)',
        dice: 'Sin registro integrado',
        hat: 'Solo anotación manual',
      },
    ],
    closing:
      'Si necesitas contar el total de participantes o boletos antes de definir tu **Máximo**, llévalo primero con nuestro [contador de números online](tool:home).',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Los números son realmente aleatorios?',
      answer:
        'No, la herramienta usa la función pseudoaleatoria Math.random() del navegador en lugar de ruido físico de hardware. Sirve muy bien para juegos, clases y sorteos informales, pero no debe usarse para contraseñas, claves de seguridad ni loterías oficiales.',
    },
    {
      question: '¿Puede salirme el mismo número dos veces?',
      answer:
        'Cuando Sin números repetidos está marcado (por defecto), cada número dentro de una misma tirada es único, aunque una tirada posterior sí puede sacar un número que ya salió antes. Desmarca Sin números repetidos si quieres permitir repeticiones dentro de un mismo sorteo múltiple.',
    },
    {
      question: '¿Puedo usar números negativos o decimales?',
      answer:
        'Los números enteros negativos son totalmente compatibles tanto en Mínimo como en Máximo (por ejemplo, de -50 a 50). Los decimales no son compatibles; los campos se leen como enteros y el generador produce solo números enteros.',
    },
    {
      question: '¿Cuál es el rango más grande que puedo usar?',
      answer:
        'No hay un límite pequeño fijo en los campos Mínimo o Máximo, así que puedes ingresar rangos hasta los límites seguros de enteros de JavaScript (en los billones y más allá). Ten en cuenta que Cantidad tiene un máximo de 50 números por sorteo.',
    },
    {
      question: '¿Se guarda mi historial de sorteos?',
      answer:
        'Sí, tus últimos 20 sorteos (con números, rango y hora) más tus ajustes de rango y casillas se guardan localmente en el localStorage de tu navegador. Haz clic en Borrar historial en cualquier momento para vaciar la lista.',
    },
    {
      question: '¿Puedo sacar un número aleatorio del 1 al 10 con un solo clic?',
      answer:
        'Sí, haz clic en el botón rápido 1–10 en la barra superior para cargar 1 y 10 al instante, y luego pulsa Generar número o presiona Espacio o Enter.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}
