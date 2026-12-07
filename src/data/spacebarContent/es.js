// Spanish content for /es/spacebar-counter.
// Main search term (verified via Google Autocomplete es/mx & es/us): "contador de barra espaciadora".

export const SPACEBAR_ES = {
  intro:
    'Usa este contador de barra espaciadora online gratis para medir qué tan rápido pulsas la tecla Espacio en 1, 5, 10 o 30 segundos, o cuenta sin límite de tiempo en modo libre. Este test de barra espaciadora funciona sin cuenta, guarda tus récords en tu dispositivo y opera sin conexión tras la primera visita.',
  intent:
    'Elige un modo y empieza a pulsar la barra espaciadora; el reloj arranca con tu primera pulsación, o ve directo a [cómo usarlo](#how-to-use-the-spacebar-counter).',

  whatIs: {
    title: '¿Qué es un contador de barra espaciadora?',
    paragraphs: [
      'Un contador de barra espaciadora registra cada pulsación de la tecla Espacio y divide el total entre el tiempo transcurrido. El conteo ignora la repetición automática al mantener la tecla presionada, así que cada número refleja una pulsación y liberación real.',
      'Jugadores, mecanógrafos y quienes revisan teclados lo utilizan para medir ritmo, calentar los dedos o comprobar que el interruptor responde sin fallos. Cada toque emite un clic mecánico opcional y anima la tecla en pantalla.',
    ],
  },

  howTo: {
    title: 'Cómo usar el contador de barra espaciadora',
    lead: 'Todo lo necesario para una prueba cronometrada o un conteo libre está dentro del panel superior:',
    steps: [
      '**Elige un modo:** haz clic en **Libre**, **1s**, **5s** (predeterminado), **10s** o **30s** en la barra superior.',
      '**Empieza a pulsar la barra:** presiona tu tecla <kbd>Espacio</kbd> o toca el botón **BARRA ESPACIADORA** en pantalla; el temporizador arranca en el primer toque.',
      '**Mantén un ritmo limpio:** pulsa y suelta rápido mientras **Pulsaciones**, **Tiempo restante** y **Puls. / seg** se actualizan en vivo. Mantener presionada la tecla nunca suma repeticiones.',
      '**Revisa y guarda tu marca:** al llegar a `0.00s`, el panel se bloquea y muestra tu total, tu velocidad y tu rango. Pulsa **Descargar tarjeta PNG** para guardar una imagen de `900×500` y celebra con confeti si logras un **¡Nuevo récord personal!**.',
      '**Silencia o reinicia:** pulsa **Sonido** para activar o desactivar los clics y la campana final, y pulsa **Reiniciar (R)** o la tecla <kbd>R</kbd> en cualquier momento para repetir.',
    ],
    modesTitle: '¿Qué modo te conviene elegir?',
    modesLead:
      'Cada duración evalúa una habilidad distinta, desde ráfagas cortas hasta resistencia sostenida:',
    colMode: 'Modo',
    colShows: 'Qué muestra',
    colBestFor: 'Ideal para',
    modeRows: [
      {
        mode: 'Libre',
        shows: 'Total de pulsaciones (Tiempo restante ∞, sin tasa ni PNG)',
        bestFor: 'Pruebas casuales, revisión de tecla y calentamiento sin reloj',
      },
      {
        mode: '1s',
        shows: 'Pulsaciones, cuenta atrás 1.00s, Puls. / seg, Récord (1s), PNG',
        bestFor: 'Medir velocidad explosiva máxima',
      },
      {
        mode: '5s',
        shows: 'Pulsaciones, cuenta atrás 5.00s, Puls. / seg, Récord (5s), PNG',
        bestFor: 'Referencia rápida diaria y práctica habitual',
      },
      {
        mode: '10s',
        shows: 'Pulsaciones, cuenta atrás 10.00s, Puls. / seg, Récord (10s), PNG',
        bestFor: 'Equilibrio entre ritmo rápido y control',
      },
      {
        mode: '30s',
        shows: 'Pulsaciones, cuenta atrás 30.00s, Puls. / seg, Récord (30s), PNG',
        bestFor: 'Resistencia y ritmo constante en pruebas largas',
      },
    ],
  },

  speedTest: {
    title: 'Test de velocidad y pulsaciones por segundo',
    paragraphs: [
      'Contador de barra espaciadora con temporizador convierte tus toques en ritmo claro con una fórmula directa: {{pulsaciones por segundo = pulsaciones ÷ segundos}}. Por ejemplo, lograr `40` pulsaciones en una prueba de `5` segundos equivale a `40 ÷ 5 = 8.00` pulsaciones por segundo.',
      'Muchos usuarios buscan esta herramienta como test de barra espaciadora, prueba de velocidad de espacio o spacebar CPS. Sin importar el nombre, mide tu velocidad real en una ventana fija y guarda tu **Récord** por modo en el `localStorage` del navegador.',
      'Mientras corre el reloj, **Puls. / seg** se actualiza en vivo para que sientas si tu ritmo se mantiene firme. Al terminar el tiempo, se fija la tasa final y se habilita la descarga de tu tarjeta PNG.',
    ],
  },

  fasterTips: {
    title: 'Cómo pulsar la barra espaciadora más rápido',
    lead: 'Pequeños ajustes de postura y colocación del teclado hacen que cada intento sea más fluido y consistente:',
    items: [
      '**Mantén los dedos cerca del punto de reinicio:** deja subir la tecla lo justo para activarse de nuevo en lugar de levantar la mano muy alto.',
      '**Alterna dos dedos:** intercalar ambos índices o pulgares permite que un dedo rebote mientras el otro golpea la barra.',
      '**Pulsa cerca del centro:** golpear los extremos inclina teclas largas; pulsar en el medio mantiene nivelados los estabilizadores.',
      '**Relaja las muñecas:** una postura neutra evita que la tensión del antebrazo frene tu ritmo en pruebas de 10 o 30 segundos.',
      '**Usa una superficie firme:** un portátil que se desliza o un tapete muy blando absorbe parte del impulso y resta respuesta.',
    ],
    closingParagraphs: [
      'Haz un breve calentamiento en modo **Libre** antes de pasar a las pruebas cronometradas para adaptarte al recorrido y la resistencia de tu teclado. Las teclas planas de portátil tienen un recorrido corto, mientras que los interruptores mecánicos agradecen toques ligeros y rítmicos en vez de golpes bruscos desde el codo.',
      'Entrena en bloques breves y usa <kbd>R</kbd> para reiniciar de inmediato tras cada intento. Comparar tu **Récord** guardado en **1s**, **5s**, **10s** y **30s** te mostrará qué posición de dedos rinde mejor en tu teclado concreto; si notas fatiga, descansa unos segundos la mano antes de repetir.',
    ],
  },

  keyboardCheck: {
    title: 'Contador de teclado: comprueba tu barra espaciadora',
    paragraphs: [
      'Cambia al modo **Libre** para usar esta página como diagnóstico rápido si sospechas que la barra espaciadora falla o registra toques dobles. Pulsa la barra diez veces despacio y observa **Pulsaciones**: un salto a `11` o `12` indica doble registro, mientras `8` o `9` señala pulsaciones perdidas.',
      'Como prueba enfocada en una sola tecla, el contador escucha únicamente la tecla <kbd>Espacio</kbd> (<kbd>R</kbd> solo reinicia). Así funciona como verificador limpio sin que otras letras o teclas modificadoras alteren tu prueba.',
    ],
  },

  vsCps: {
    title: 'Test de barra espaciadora frente a Test de CPS',
    lead: 'Una prueba de barra espaciadora se siente muy distinta a un [test de CPS](tool:cps-test) con ratón porque una tecla larga con estabilizadores tiene mayor recorrido y resortes más firmes que un microinterruptor de ratón:',
    colFeature: 'Característica',
    colSpacebar: 'Test de barra espaciadora',
    colCps: 'Test de CPS',
    rows: [
      {
        feature: 'Entrada principal',
        spacebar: 'Tecla Espacio o botón en pantalla',
        cps: 'Botón del ratón o zona táctil',
      },
      {
        feature: 'Modos cronometrados',
        spacebar: 'Libre, 1s, 5s, 10s, 30s',
        cps: '1s, 5s, 10s, 60s',
      },
      {
        feature: 'Métrica de velocidad',
        spacebar: 'Pulsaciones por segundo',
        cps: 'Clics por segundo (CPS)',
      },
      {
        feature: 'Protección al mantener',
        spacebar: 'Ignora repetición automática (!e.repeat)',
        cps: 'Cuenta solo clics individuales',
      },
      {
        feature: 'Mejor uso',
        spacebar: 'Pruebas de teclado y ritmo con Espacio',
        cps: 'Velocidad de clic con ratón o pantalla',
      },
    ],
    closing:
      'Si solo quieres contar clics ilimitados sin cronómetro y exportar tu historial a CSV, cambia a nuestro [contador de clics](tool:click-counter).',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Qué tan rápido se puede pulsar la barra espaciadora?',
      answer:
        'Tu ritmo depende del tipo de teclado, el recorrido de la tecla, la técnica de dedos y la duración elegida. Como el hardware y la postura varían mucho, no existe un promedio único: haz una prueba de 5 o 10 segundos para fijar tu propio récord y medir tu avance.',
    },
    {
      question: '¿Cuándo empieza a correr el temporizador?',
      answer:
        'La cuenta atrás permanece en pausa en la duración completa del modo hasta tu primera pulsación de la tecla Espacio o tu primer toque en el botón BARRA ESPACIADORA en pantalla, así puedes acomodar las manos antes de empezar.',
    },
    {
      question: '¿Puedo probar si mi teclado falla con esta herramienta?',
      answer:
        'Sí, elige el modo Libre y pulsa la barra despacio diez o veinte veces mirando el total de Pulsaciones. Como mantener presionada la tecla no suma repeticiones, cualquier pulsación omitida o salto doble te ayuda a detectar un interruptor desgastado o suciedad.',
    },
    {
      question: '¿Qué significa pulsaciones por segundo?',
      answer:
        'Puls. / seg es tu velocidad media, calculada dividiendo el total de pulsaciones entre los segundos transcurridos (pulsaciones ÷ segundos). En modos con reloj se actualiza en vivo y al terminar muestra tu tasa final exacta.',
    },
    {
      question: '¿Es esta herramienta el juego Spacebar Clicker?',
      answer:
        'No, esta página es un test de velocidad en el navegador que mide qué tan rápido pulsas la barra espaciadora en modos Libre, 1s, 5s, 10s y 30s. No es un juego incremental con tiendas, monedas ni mejoras automáticas.',
    },
    {
      question: '¿Funciona en teléfonos móviles?',
      answer:
        'Sí, puedes tocar directamente el botón grande BARRA ESPACIADORA en cualquier móvil o tableta, o conectar un teclado Bluetooth para usar una tecla física. Todos los modos, récords guardados y tarjetas PNG funcionan también en navegadores móviles.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}
