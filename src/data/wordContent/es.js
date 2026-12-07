// Spanish (Latin American) article for /es/word-counter. Mirrors the English WordContent structure.
export const WORD_ES = {
  intro:
    'Usa este contador de palabras gratis en línea para conocer el número exacto de palabras, caracteres, oraciones y el tiempo estimado de lectura u oratoria directo en tu navegador. Todo se calcula localmente sin registro, tu borrador se guarda automáticamente mientras editas y la página funciona sin conexión tras tu primera visita.',
  intent:
    'Pega o escribe tu texto para contar palabras al instante, o ve directo a [cómo usarlo](#how-to-use-the-word-counter).',

  howTo: {
    title: 'Cómo usar el contador de palabras',
    lead: 'Revisar un borrador en este contador de texto toma cinco pasos rápidos, ya sea para un artículo extenso o para una publicación breve en redes:',
    steps: [
      '**Pega o escribe tu borrador:** Coloca cualquier texto en el cuadro del editor para contar palabras, caracteres y oraciones al instante.',
      '**Elige un límite preestablecido (opcional):** Haz clic en **Sin límite**, **Meta desc. (160)**, **X / Tweet (280)** o **Ensayo (500 palabras)** para mostrar una barra de progreso en vivo sobre el editor.',
      '**Consulta las métricas en vivo:** Revisa las cuatro tarjetas superiores (**Palabras**, **Caracteres**, **Sin espacios**, **Oraciones**) además de **Párrafos**, **Lectura**, **Oratoria** y **Palabras más frecuentes** debajo del editor.',
      '**Limpia el formato en un clic:** Usa **AA** (mayúsculas), **aa** (minúsculas), **Aa** (tipo título) o **Limpiar espacios** para corregir espacios repetidos.',
      '**Copia, exporta o borra:** Haz clic en **Copiar texto** para copiar al portapapeles, **↓ Exportar .TXT** para guardar `texto-{palabras}-palabras.txt` o **Borrar** (con un aviso **↶ Deshacer borrado** en un clic si borras por error).',
    ],
  },

  metrics: {
    heading: 'Qué significa cada número',
    lead: 'Cada indicador de este contador de palabras se actualiza en tiempo real para responder cuántas palabras tiene tu texto sin pulsar ningún botón de envío:',
    colCard: 'Indicador',
    colCounts: 'Qué cuenta',
    rows: [
      { card: 'Palabras', counts: 'Grupos de caracteres sin espacio separados por espacios, tabulaciones o saltos de línea' },
      { card: 'Caracteres', counts: 'Longitud total contando cada letra, número, signo de puntuación, espacio y salto de línea' },
      { card: 'Sin espacios', counts: 'Total de caracteres tras quitar espacios, tabulaciones y saltos de línea (se mantiene la puntuación)' },
      { card: 'Oraciones', counts: 'Segmentos separados por ., !, ?, ؟ (árabe) o ۔ (urdu)' },
      { card: 'Párrafos', counts: 'Bloques separados por al menos una línea en blanco' },
      { card: 'Lectura', counts: 'Tiempo estimado de lectura silenciosa a 225 palabras por minuto' },
      { card: 'Oratoria', counts: 'Tiempo estimado de lectura en voz alta a 135 palabras por minuto' },
      { card: 'Palabras más frecuentes', counts: 'Hasta las 6 palabras más repetidas (3+ caracteres, excluyendo 39 palabras vacías del inglés) con conteo y %' },
    ],
  },

  chars: {
    title: 'Contador de caracteres: con y sin espacios',
    paragraphs: [
      'Muchos formularios de publicación limitan los caracteres antes que las palabras, por lo que esta página también funciona como contador de caracteres en línea mostrando **Caracteres** y **Sin espacios** lado a lado. **Caracteres** mide la longitud total del texto (`text.length`), incluidos espacios, tabulaciones, signos de puntuación y saltos de línea, que es el valor exacto que usan las meta descripciones, los mensajes SMS y las redes sociales.',
      '**Sin espacios** elimina todos los espacios en blanco para que editores, traductores y correctores vean los caracteres visibles puros. Ten en cuenta que los signos de puntuación y los dígitos siguen incluidos en **Sin espacios**; la herramienta no cuenta letras del alfabeto por separado de números o puntuación.',
    ],
  },

  presets: {
    title: 'Límites preestablecidos: meta descripción, X y ensayo',
    lead: 'Elegir un límite activa una barra de progreso en vivo justo encima del editor para comprobar publicaciones en X, descripciones SEO o la extensión de un ensayo:',
    colPreset: 'Límite',
    colLimit: 'Tope',
    colUse: 'Uso habitual',
    rows: [
      { preset: 'Sin límite', limit: 'Ninguno (predeterminado)', use: 'Artículos largos, transcripciones, apuntes y capítulos completos' },
      { preset: 'Meta desc. (160)', limit: '160 caracteres', use: 'Meta descripciones para buscadores y resúmenes breves' },
      { preset: 'X / Tweet (280)', limit: '280 caracteres', use: 'Publicaciones breves, titulares y descripciones de perfil' },
      { preset: 'Ensayo (500 palabras)', limit: '500 palabras', use: 'Ensayos cortos, trabajos universitarios y postulaciones' },
    ],
    paragraphs: [
      'Mientras escribes dentro de un límite, el contador muestra cuánto falta (`quedan X`), cambia la barra de azul a ámbar al `85%` y pasa a rojo con `+N de más` al superar el tope. Pasarte del límite resalta el exceso con claridad sin bloquear la escritura ni cortar tu borrador.',
      'Alternar entre **Sin límite**, **Meta desc. (160)**, **X / Tweet (280)** y **Ensayo (500 palabras)** nunca borra ni modifica tu texto, así que puedes probar el mismo borrador frente a varios topes sin esfuerzo. Muchos redactores escriben primero en **Sin límite** y luego activan un límite para recortar palabras hasta que la barra vuelva a azul. Combinar un límite con **Limpiar espacios** detecta dobles espacios ocultos que consumen margen en fragmentos de búsqueda y redes.',
    ],
  },

  reading: {
    title: 'Tiempo de lectura y tiempo de oratoria',
    paragraphs: [
      'Saber cuántas palabras tiene un borrador resulta todavía más útil cuando se traduce en minutos para tus lectores o tu audiencia. Debajo del editor, **Lectura** calcula el tiempo de lectura silenciosa a `225` palabras por minuto y **Oratoria** calcula la duración hablada a `135` palabras por minuto.',
      'Por ejemplo, un artículo de `1,000` palabras equivale a unos `4.5` minutos de lectura (`4min 27s` en pantalla) y cerca de `7.5` minutos hablados (`7min 24s` en pantalla). Los textos breves de menos de un minuto se muestran en segundos (`0s` a `59s`), lo que facilita medir introducciones de pódcast, exposiciones y entradas de blog antes de publicar.',
    ],
  },

  sentences: {
    title: 'Contador de oraciones y párrafos',
    paragraphs: [
      'Revisar el número de oraciones y párrafos ayuda a dividir bloques demasiado densos antes de que el lector abandone la página. Este contador de oraciones divide el borrador al detectar `.`, `!`, `?`, `؟` o `۔`, y descarta fragmentos vacíos para que la puntuación final no infle el total.',
      'Como la división ocurre estrictamente en esos signos, abreviaturas con punto como `Dr.`, `Sr.` o `p. ej.` pueden sumar una oración adicional. En cuanto a los párrafos, la herramienta separa solo con líneas en blanco (dos o más saltos de línea), de modo que un salto simple permanece en el mismo párrafo mientras una línea en blanco abre uno nuevo. Si llevas metas diarias de escritura, combina tus borradores con nuestro [contador de hábitos diarios](tool:habit-counter).',
      'Observar **Oraciones** junto a **Palabras** permite detectar frases demasiado largas antes de enviar un correo, un artículo o una carta de presentación. Si el conteo de párrafos marca `1` tras pegar un ensayo, comprueba si el original usaba saltos simples en lugar de líneas en blanco entre bloques. Luego puedes hacer clic en **Copiar texto** o **↓ Exportar .TXT** para guardar la versión limpia directo en tu equipo.',
    ],
  },

  keywords: {
    title: 'Densidad de palabras clave y cambio de mayúsculas',
    lead: 'Debajo de los botones de acción, el panel **Palabras más frecuentes** calcula una densidad rápida de los seis términos más repetidos junto con herramientas de limpieza en un clic:',
    bullets: [
      '**Palabras más frecuentes (%):** Cuenta palabras de al menos tres caracteres, quita signos de puntuación en los bordes, omite `39` palabras vacías frecuentes del inglés (como `the`, `and`, `for`, `that` y `with`) y muestra la cantidad y el porcentaje de cada término.',
      '**Botones de mayúsculas (`AA`, `aa`, `Aa`):** Convierten todo el borrador a **MAYÚSCULAS**, **minúsculas** o **Tipo Título** con un solo clic.',
      '**Limpiar espacios:** Convierte espacios o tabulaciones repetidas en un solo espacio, reduce tres o más saltos seguidos a una línea en blanco y recorta los espacios al inicio y al final.',
      '**Sonido y Deshacer borrado:** Alterna el altavoz (`🔊` / `🔇`) para oír un clic suave en las acciones de formato y pulsa **↶ Deshacer borrado** si vacías el cuadro por accidente.',
    ],
    closing:
      'Si necesitas contar objetos físicos, repeticiones o eventos en vivo en lugar de texto escrito, vuelve a nuestro [contador de números online](tool:home).',
  },

  docsCompare: {
    title: 'Contador de palabras frente a Word y Google Docs',
    lead: 'Contador de palabras en el navegador permite revisar texto pegado, correos o fragmentos de PDF en un segundo sin abrir un procesador pesado ni guardar archivos temporales. Compara esta página con Microsoft Word y Google Docs:',
    colFeature: 'Función',
    colPage: 'Esta página',
    colWord: 'Microsoft Word',
    colDocs: 'Google Docs',
    rows: [
      {
        feature: 'Dónde se ve el conteo',
        page: 'Siempre visible encima del editor',
        word: 'Barra de estado inferior (Revisar > Contar palabras)',
        docs: 'Herramientas > Contar palabras (cuadro opcional en vivo)',
      },
      {
        feature: 'Atajo de teclado',
        page: 'No hace falta (siempre en vivo)',
        word: 'Ctrl+Mayús+G (Cmd+Mayús+G en Mac)',
        docs: 'Ctrl+Mayús+C (Cmd+Mayús+C en Mac)',
      },
      {
        feature: 'Datos adicionales',
        page: 'Tiempo de lectura/oratoria, límites, palabras frecuentes',
        word: 'Páginas, líneas, caracteres con y sin espacios',
        docs: 'Páginas, caracteres con y sin espacios',
      },
    ],
    closing:
      'Usa editores de escritorio cuando necesites maquetación completa, notas al pie o control de cambios, y mantén esta página abierta cuando busques límites al instante, limpieza de texto y conteo rápido al copiar y pegar.',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Mi texto se guarda o se envía a algún servidor?',
      answer:
        'Todo el conteo se ejecuta localmente en tu navegador y nada se envía a ningún servidor. Tu borrador actual se guarda automáticamente en el localStorage del navegador para no perder tu trabajo al recargar; haz clic en Borrar (o borra los datos del sitio) cuando quieras eliminarlo.',
    },
    {
      question: '¿Cuenta las palabras con guion y los números como palabras?',
      answer:
        'Sí, las palabras se separan estrictamente por espacios en blanco, así que cualquier grupo de caracteres entre espacios cuenta como una palabra. Por ejemplo, bien-conocido cuenta como 1 palabra, 2026 cuenta como 1 palabra y 500 cuenta como 1 palabra.',
    },
    {
      question: '¿Cómo cuento las palabras de un archivo PDF?',
      answer:
        'Abre el PDF en tu visor, selecciona y copia el texto (Ctrl+C o Cmd+C) y pégalo en el editor de arriba (Ctrl+V o Cmd+V). Esta página se centra en texto pegado al instante y no incluye importación directa de archivos PDF ni documentos.',
    },
    {
      question: '¿Funciona para textos en chino o japonés?',
      answer:
        'Como el conteo de palabras separa por espacios, los pasajes en chino o japonés sin espacios no se dividen en palabras individuales precisas en la tarjeta Palabras. Sin embargo, Caracteres y Sin espacios cuentan cada carácter con exactitud, por lo que conviene usar esas dos tarjetas para escrituras sin espacios.',
    },
    {
      question: '¿Los espacios y la puntuación cuentan como caracteres?',
      answer:
        'Sí, Caracteres cuenta cada letra, dígito, signo de puntuación, espacio, tabulación y salto de línea. Sin espacios quita únicamente espacios, tabulaciones y saltos de línea, por lo que las comas, puntos y símbolos siguen sumando en Sin espacios.',
    },
    {
      question: '¿Hay un límite de cuánto texto puedo pegar?',
      answer:
        'No, Sin límite viene seleccionado por defecto y el editor no impone un tope fijo de palabras ni caracteres. La longitud práctica depende únicamente de la memoria del navegador y del límite de almacenamiento local al guardar borradores muy extensos.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}

