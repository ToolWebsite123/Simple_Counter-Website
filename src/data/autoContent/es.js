// Spanish content for /es/auto-counter.
// Main search term (verified via Google Autocomplete es/mx & es/us): "contador automático".

export const AUTO_ES = {
  intro:
    'Usa este contador automático online gratis para contar hacia arriba o hacia abajo a un ritmo fijo sin tocar nada en tu navegador. Funciona sin crear cuenta, guarda tu número actual y tus ajustes en tu dispositivo y trabaja sin conexión tras la primera visita.',
  intent:
    'Ajusta la velocidad y pulsa **Iniciar conteo automático** o <kbd>Espacio</kbd> para que avance solo, o ve directo a [cómo usarlo](#how-to-use-the-auto-counter).',

  whatIs: {
    title: '¿Qué es un contador automático?',
    paragraphs: [
      'Un contador automático es una herramienta web que aumenta o disminuye un número por sí sola a un intervalo constante en lugar de esperar toques manuales. Una vez defines el intervalo, el inicio y el paso, el conteo avanza de forma fluida sin usar ratón ni teclado.',
      'Activar el modo automático ahorra esfuerzo cuando importa mantener un ritmo parejo. Como tu progreso, velocidad, dirección y meta se guardan en el `localStorage` del navegador, recargar la página mantiene todo listo.',
    ],
  },

  howTo: {
    title: 'Cómo usar el contador automático',
    lead: 'Todos los controles están justo debajo de la pantalla principal para empezar en segundos:',
    steps: [
      '**Define el Inicio:** introduce cualquier número entero en **Inicio** (admite cero y números negativos).',
      '**Elige el Paso:** escribe cualquier entero positivo (`1` o mayor) en **Paso**.',
      '**Selecciona el Intervalo de velocidad:** introduce de `0.1` a `60` segundos o pulsa un acceso rápido (`0.1s`, `0.5s`, `1s`, `2s` o `5s`).',
      '**Escoge la dirección:** elige **Contar hacia arriba** o **Contar hacia abajo**.',
      '**Configura el Límite de meta:** deja marcado **Límite de meta** para detenerte al llegar con barra de progreso y tiempo estimado, o activa **Repetir ciclo** para volver a empezar en bucle.',
      '**Inicia o reinicia:** pulsa **Iniciar conteo automático** (o <kbd>Espacio</kbd>) para arrancar o pausar, y **Reiniciar** (o <kbd>R</kbd>) para volver al valor inicial.',
    ],
    shortcutsTitle: 'Atajos de teclado',
    colKey: 'Tecla',
    colAction: 'Acción',
    shortcuts: [
      { keys: 'Espacio', action: 'Iniciar o pausar el conteo' },
      { keys: 'R', action: 'Detener y volver al valor de Inicio' },
    ],
    shortcutsNote: 'Los atajos se pausan automáticamente mientras escribes dentro de un campo.',
  },

  settings: {
    title: 'Ajustes de velocidad, paso y meta',
    lead: 'Los controles flexibles diferencian a un buen contador automático de un temporizador rígido:',
    colSetting: 'Ajuste',
    colOptions: 'Opciones',
    colExample: 'Ejemplo',
    rows: [
      {
        setting: 'Intervalo de velocidad',
        options: '0.1s a 60s (accesos de 0.1s, 0.5s, 1s, 2s, 5s)',
        example: '0.5s avanza dos veces por segundo',
      },
      {
        setting: 'Dirección',
        options: 'Contar hacia arriba o Contar hacia abajo',
        example: 'Contar hacia abajo para ejercicios cronometrados',
      },
      {
        setting: 'Inicio',
        options: 'Cualquier número entero (permite negativos)',
        example: 'Empezar en 60 o en 0',
      },
      {
        setting: 'Paso',
        options: 'Cualquier entero a partir de 1',
        example: 'Paso 5 avanza 5, 10, 15',
      },
      {
        setting: 'Límite de meta',
        options: 'Activado (50 por defecto) o desactivado (sin tope)',
        example: 'Parada automática en 100 con aviso',
      },
      {
        setting: 'Repetir ciclo',
        options: 'Reinicia desde Inicio y suma ciclos completados',
        example: 'Repetir de 0 a 20 sin pausa',
      },
      {
        setting: 'Sonido de tic',
        options: 'Clic sonoro opcional en cada paso (desactivado al inicio)',
        example: 'Actívalo para seguir el ritmo de oído',
      },
    ],
    closing:
      'Mientras avanza el conteo, la barra inferior muestra tu valor de inicio, el porcentaje completado y el tiempo estimado restante. Al desmarcar **Límite de meta**, el contador sigue sin tope (lo cual desactiva **Repetir ciclo** hasta reactivar la meta), y cada cambio queda guardado en tu navegador.',
  },

  upDown: {
    title: 'Contar hacia arriba o hacia abajo automáticamente',
    body: 'El conteo automático sirve tanto para sumas ascendentes como para cuentas atrás. Por ejemplo, fija **Inicio** en `0`, **Paso** en `5`, **Límite de meta** en `100` e **Intervalo de velocidad** en `1s` para subir a 100 en 20 segundos. Para una cuenta atrás simple, elige **Contar hacia abajo**, **Inicio** en `60`, **Límite de meta** en `0`, **Paso** en `1` e **Intervalo de velocidad** en `1s`; si prefieres un reloj de horas, minutos y segundos, abre nuestro [temporizador online](tool:countdown-timer).',
  },

  uses: {
    title: '¿Para qué sirve un contador automático?',
    lead: 'Contador automático como este resulta ideal siempre que un ritmo constante funciona mejor que pulsar a mano:',
    items: [
      '**Ejercicios de ritmo:** marca una cadencia estable para respiraciones, intervalos deportivos o prácticas en clase.',
      '**Superposiciones de vídeo y directos:** recorta el número grande en tu programa de grabación para intros o conteos en vivo.',
      '**Práctica por ciclos:** ejecuta bloques repetidos de 0 a 30 con **Repetir ciclo** para música, estiramientos u oratoria.',
      '**Demostraciones y clases:** enseña conteos de 5 en 5, de 10 en 10 o números negativos en pantalla compartida.',
      '**Pruebas visuales:** comprueba refrescos de pantalla o ancho de dígitos a velocidad de 0.1s.',
    ],
    closing:
      'Docentes y ponentes suelen proyectarlo en dinámicas de grupo o rotaciones cronometradas para que toda la sala vea el avance con claridad. Entrenadores y músicos combinan **Sonido de tic** con intervalos de `0.5s` o `1s` para mantener el pulso, y **Repetir ciclo** registra cada vuelta automáticamente.',
  },

  vsManual: {
    title: 'Conteo automático frente a conteo manual',
    lead: 'Usa esta página cuando necesites un ritmo por reloj, o cambia a nuestro [contador de números manual](tool:home) cuando cada cambio requiera una pulsación intencional:',
    colFeature: 'Característica',
    colAuto: 'Contador automático',
    colManual: 'Contador manual',
    rows: [
      {
        feature: 'Disparador',
        auto: 'Reloj fijo (0.1s a 60s)',
        manual: 'Clic de botón o tecla',
      },
      {
        feature: 'Manos libres',
        auto: 'Avanza solo hasta pausar o llegar a meta',
        manual: 'Requiere acción en cada número',
      },
      {
        feature: 'Repetición',
        auto: 'Repetir ciclo integrado con contador de vueltas',
        manual: 'Reinicio manual por ronda',
      },
      {
        feature: 'Aviso de meta',
        auto: 'Barra, tiempo estimado, destello, timbre y vibración',
        manual: 'Barra, destello, confeti y timbre',
      },
      {
        feature: 'Ideal para',
        auto: 'Ritmo, pantallas y ejercicios con tiempo',
        manual: 'Inventarios, accesos y conteos en vivo',
      },
    ],
    closing:
      'Si lo que buscas es medir qué tan rápido puedes hacer clic manualmente contra reloj, prueba el **Test de CPS** en la lista inferior.',
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Qué tan rápido puede contar el contador automático?',
      answer:
        'El Intervalo de velocidad más rápido es de 0.1 segundos, lo que actualiza el número 10 veces por segundo (y hasta 60 segundos para ritmos lentos). Aumentar el Paso multiplica cuánto avanza el número en cada tic.',
    },
    {
      question: '¿Puede detenerse solo al llegar a un número?',
      answer:
        'Sí, mantén marcado Límite de meta y escribe tu número objetivo. El contador se detiene exactamente en esa cifra, parpadea en verde, emite un timbre y muestra Meta alcanzada.',
    },
    {
      question: '¿Qué hace la opción Repetir ciclo?',
      answer:
        'Cuando Límite de meta y Repetir ciclo están activos a la vez, al llegar a la meta suena el aviso, el número vuelve a Inicio, suma uno a la insignia de Ciclos completados y sigue contando sin detenerse.',
    },
    {
      question: '¿Puedo configurarlo para contar de 5 en 5 o de 10 en 10?',
      answer:
        'Sí, escribe 5, 10 o cualquier número entero positivo en el campo Paso. Cada tic suma o resta esa cantidad según la dirección que hayas elegido.',
    },
    {
      question: '¿Se puede apagar el sonido de cada tic?',
      answer:
        'Sí, Sonido de tic viene desmarcado por defecto para trabajar en silencio. Puedes activarlo o desactivarlo cuando quieras y tu preferencia se guarda automáticamente en el navegador.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}
