// Spanish (Latin American / US) article for /es/stopwatch. Mirrors the English StopwatchContent structure.
export const STOPWATCH_ES = {
  intro:
    'Usa este cronómetro online gratis para medir el tiempo transcurrido en centésimas de segundo, registrar vueltas ilimitadas y exportar los resultados directo a CSV. Este cronómetro digital en el navegador no requiere inicio de sesión, guarda tus sesiones pausadas localmente y funciona sin conexión después de tu primera visita.',
  intent:
    'Presiona <kbd>Espacio</kbd> o **Iniciar** para poner en marcha el reloj, pulsa <kbd>L</kbd> para marcar una vuelta, o ve directo a [cómo usarlo](#how-to-use-the-online-stopwatch).',

  howTo: {
    title: 'Cómo usar el cronómetro online',
    lead: 'Todos los controles para iniciar, pausar y registrar vueltas están dentro de la tarjeta superior:',
    steps: [
      '**Inicia la medición:** Haz clic en **▶ Iniciar** (o presiona <kbd>Espacio</kbd>) para empezar a contar desde `00:00.00`.',
      '**Registra vueltas:** Pulsa **🏁 Vuelta** (o <kbd>L</kbd>) mientras corre el reloj para marcar un parcial sin detener el tiempo; la vuelta más reciente aparece arriba de la lista.',
      '**Detén el reloj:** Haz clic en **⏸ Detener** (o <kbd>Espacio</kbd>) para pausar la pantalla y guardar el tiempo transcurrido y las vueltas en el navegador.',
      '**Reanuda desde la pausa:** Haz clic en **▶ Reanudar** (o <kbd>Espacio</kbd>) para continuar exactamente donde lo dejaste.',
      '**Limpia todo:** Pulsa **Reiniciar** (o <kbd>R</kbd>) para detener el reloj, volver a `00:00.00` y borrar todas las vueltas registradas.',
    ],
  },

  shortcuts: {
    heading: 'Atajos de teclado',
    lead: 'Controla este cronómetro web sin usar el ratón en escritorio (los atajos se pausan automáticamente si escribes dentro de un campo de texto):',
    colKey: 'Tecla',
    colAction: 'Acción',
    rows: [
      { key: 'Espacio', action: 'Iniciar, detener o reanudar el tiempo' },
      { key: 'L', action: 'Registrar un tiempo de vuelta (mientras corre)' },
      { key: 'R', action: 'Detener, reiniciar a 00:00.00 y borrar vueltas' },
    ],
  },

  laps: {
    title: 'Tiempos de vuelta: mejor, más lenta y promedio',
    paragraphs: [
      'Usar un cronómetro con vueltas parciales te permite comparar cada ronda en lugar de ver solo un tiempo final. Cada fila muestra dos valores lado a lado: el parcial de esa vuelta precedido por `+` (cuánto duró esa vuelta) y el tiempo acumulado desde que pulsaste **Iniciar**.',
      'Por ejemplo, si **Vuelta 1** termina en `00:00.79`, su parcial (`+00:00.79`) y su tiempo total (`00:00.79`) coinciden. Si vuelves a pulsar **Vuelta** cuarenta centésimas después, **Vuelta 2** muestra `+00:00.40` como parcial y `00:01.19` como tiempo total (`00:00.79 + 00:00.40`).',
      'Al registrar al menos dos vueltas aparecen tres tarjetas resumen encima de la lista con **Mejor vuelta**, **Promedio** y **Vuelta más lenta**. Cuando el tiempo más rápido y el más lento difieren, las etiquetas **Más rápida** y **Más lenta** resaltan esas filas para detectar cambios de ritmo al instante.',
    ],
  },

  reading: {
    title: 'Cómo leer un cronómetro digital',
    introParagraphs: [
      'Un cronómetro digital cuenta hacia adelante desde cero con el formato {{MM:SS.HH}}: minutos antes de los dos puntos, segundos después de los dos puntos y centésimas de segundo después del punto decimal.',
      'Para leer el visor de un vistazo durante pruebas o entrenamientos, revisa estos ejemplos:',
    ],
    colDisplay: 'Visor',
    colMeaning: 'Significado',
    rows: [
      { display: '00:02.38', meaning: '2 segundos y 38 centésimas de segundo' },
      { display: '00:45.05', meaning: '45 segundos y 5 centésimas de segundo' },
      { display: '01:15.50', meaning: '1 minuto, 15 segundos y 50 centésimas (15,5 segundos)' },
      { display: '60:00.00', meaning: '60 minutos (1 hora), ya que los minutos siguen subiendo más allá de 59' },
    ],
    outroParagraphs: [
      'Cada número de dos dígitos tras el punto representa `0.01` segundos (`100` centésimas forman un segundo completo). Entender este formato facilita comparar llegadas cerradas y diferencias entre vueltas.',
      'Como la pantalla muestra centésimas en lugar de solo segundos enteros, las mejoras pequeñas de ritmo se notan enseguida entre intentos. Por ejemplo, bajar de `00:45.10` a `00:44.82` supone una mejora de `28` centésimas de segundo. Los ceros iniciales mantienen las columnas fijas y, al superar la hora, los minutos simplemente continúan a `60:00.00`, `75:30.00` y más.',
    ],
  },

  exportCsv: {
    title: 'Exportar tiempos de vuelta a CSV',
    paragraphs: [
      'Cuando terminas de registrar vueltas no hace falta copiar los tiempos a mano. Haz clic en **↓ Exportar CSV** junto al título **Vueltas** para descargar un archivo llamado `stopwatch_laps_YYYY-MM-DD.csv` listo para abrir en Microsoft Excel, Hojas de cálculo de Google o Apple Numbers.',
      'Cada fila se exporta en orden cronológico desde **Vuelta 1** en adelante con tres columnas: `Lap`, `Split Time` y `Total Time` (ambas columnas de tiempo en formato `MM:SS.HH`). Así es sencillo graficar avances entre entrenamientos o compartir hojas de tiempos.',
    ],
  },

  uses: {
    title: 'Usos prácticos del cronómetro',
    lead: 'Un cronómetro sencillo en el navegador sirve tanto para rutinas diarias como para pruebas cronometradas:',
    items: [
      '**Bloques de estudio:** Mide cuánto tardan realmente tus lecturas o ejercicios sin interrumpir tu concentración.',
      '**Actividades en clase:** Cronometra prácticas de laboratorio, rotaciones por equipos o lecturas en voz alta desde la computadora.',
      '**Vueltas al correr:** Pulsa **Vuelta** en cada giro de pista o marca del recorrido para comparar tu **Mejor vuelta** y tu **Promedio** al final.',
      '**Series de ejercicio:** Mide planchas, descansos o circuitos; si prefieres contar repeticiones con descanso automático, usa nuestro [contador de repeticiones](tool:rep-counter).',
      '**Práctica de presentaciones:** Ensaya charlas o discursos y marca una vuelta al cambiar de diapositiva para detectar secciones largas.',
      '**Cocina y café:** Controla tiempos de infusión, sellado o reducciones donde medir los segundos exactos supera a calcular a ojo.',
    ],
    closing:
      'Los atajos de teclado hacen práctico cronometrar incluso con las manos ocupadas: <kbd>Espacio</kbd> inicia o pausa y <kbd>L</kbd> marca cada parcial. Al pausar, el tiempo y las vueltas quedan guardados en el navegador, y en teléfonos puedes activar **Pantalla activa** para evitar que la pantalla se apague entre vueltas.',
  },

  vsTimer: {
    title: 'Cronómetro online vs temporizador de cuenta regresiva',
    lead: 'Cronómetro online empieza en cero y cuenta hacia arriba hasta que pulsas **Detener**, mientras que un temporizador parte de una duración fija y suena al llegar a cero. Compara ambos para elegir la herramienta adecuada:',
    colFeature: 'Característica',
    colStopwatch: 'Cronómetro',
    colCountdown: 'Temporizador',
    rows: [
      { feature: 'Dirección', stopwatch: 'Cuenta hacia arriba desde 00:00.00', countdown: 'Cuenta hacia abajo desde un tiempo fijo a 00:00' },
      { feature: 'Al terminar', stopwatch: 'Sigue corriendo hasta detenerlo', countdown: 'Suena una alarma y parpadea al llegar a cero' },
      { feature: 'Parciales', stopwatch: 'Vueltas ilimitadas con Mejor, Promedio y Más lenta', countdown: 'Botón +1 min en vivo en lugar de vueltas' },
      { feature: 'Exportación', stopwatch: 'Exportar CSV de vueltas en un clic', countdown: 'No requiere registro de vueltas' },
    ],
    closing:
      'Si necesitas una duración fija de 5 minutos, 15 minutos o un tiempo personalizado con alarma al llegar a cero, cambia a nuestro [temporizador en línea](tool:countdown-timer).',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Qué tan preciso es este cronómetro?',
      answer:
        'Calcula el tiempo transcurrido a partir del reloj del sistema de tu dispositivo (Date.now()), actualiza la pantalla unas 40 veces por segundo y muestra centésimas (0.01 s). En cualquier medición real, el tiempo de reacción humano al pulsar Espacio o Detener añade mucha más variación que el reloj del navegador.',
    },
    {
      question: '¿Sigue corriendo si cambio de pestaña o bloqueo el celular?',
      answer:
        'Sí, porque el tiempo transcurrido se compara con la marca de inicio (Date.now()), así que se mantiene exacto aunque el navegador reduzca la actividad en segundo plano o bloquees la pantalla, siempre que la pestaña siga abierta. En móviles activa Pantalla activa (cuando sea compatible) y pausa antes de cerrar si deseas guardar la sesión en localStorage.',
    },
    {
      question: '¿Puedo cronometrar varias cosas a la vez?',
      answer:
        'No, cada pestaña ejecuta un solo cronómetro para que los atajos (Espacio, L, R) controlen siempre un reloj sin confusión. Si necesitas medir dos actividades en paralelo, abre esta página en una segunda pestaña del navegador.',
    },
    {
      question: '¿Hay un límite de tiempo?',
      answer:
        'No existe un límite superior fijo en el código. Como el visor usa el formato MM:SS.HH sin columna separada de horas, los minutos simplemente siguen subiendo después de 59:59.99 (60:00.00, 90:00.00 y más) mientras la pestaña siga abierta.',
    },
    {
      question: '¿Qué contiene el archivo CSV exportado?',
      answer:
        'El archivo descargado (stopwatch_laps_YYYY-MM-DD.csv) incluye tres columnas: Lap, Split Time y Total Time. Las vueltas se exportan en orden cronológico desde la Vuelta 1 con ambas columnas de tiempo en formato MM:SS.HH.',
    },
    {
      question: '¿Puedo escuchar un sonido en cada vuelta?',
      answer:
        'Sí, Sonido viene activado por defecto y reproduce un clic nítido al pulsar Iniciar, Reanudar o Vuelta, además de un tono al pulsar Reiniciar (Detener permanece en silencio). Puedes cambiar a Silenciado en cualquier momento y la preferencia se guarda automáticamente.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}

