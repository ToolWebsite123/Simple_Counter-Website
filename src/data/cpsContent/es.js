// Spanish (Latin American / US) content for /es/cps-test.
// Main search term (verified via Google Autocomplete es/mx & es/us): "test de cps".

export const CPS_ES = {
  intro:
    'Usa este test de CPS online gratis para medir tus clics por segundo en 1, 5, 10 o 60 segundos directo en tu navegador. Esta prueba de velocidad de clic no requiere registro, guarda tu mejor marca de cada modo en tu dispositivo y funciona sin conexión tras tu primera visita.',
  intent:
    'Elige una duración y haz clic en el recuadro; el temporizador arranca con tu primer clic, o consulta [cómo hacerlo](#how-to-take-the-cps-test) antes de empezar.',

  whatIs: {
    title: '¿Qué es un test de CPS?',
    paragraphs: [
      'Una medición de clics por segundo calcula cuántas veces puedes pulsar el botón del mouse o tocar una pantalla táctil durante una cuenta regresiva fija. Jugadores, reseñadores de periféricos y usuarios cotidianos utilizan un contador de CPS para evaluar su ritmo de clic, comparar hardware o medir su constancia.',
      'El puntaje usa una fórmula directa: {{CPS = clics ÷ segundos}}. Por ejemplo, lograr 33 clics en 5 segundos da `33 ÷ 5 = 6.6 CPS`. Para convertir tu marca a clics por minuto (CPM), multiplica por 60 (`CPM = CPS × 60`), de modo que `6.6 CPS` equivalen a `396 CPM`.',
    ],
  },

  howTo: {
    title: 'Cómo hacer el test de CPS',
    lead: 'Todo lo necesario para medir tu velocidad está en la tarjeta superior, y tu mejor marca por modo se guarda localmente en {{localStorage}}:',
    steps: [
      '**Elige la duración:** Selecciona **Test 1s**, **Test 5s**, **Test 10s** o **Test 60s** en la parte superior (5s viene por defecto) y alterna **Sonido** o **Silenciado** a la derecha.',
      '**Haz clic para comenzar:** Pulsa o toca dentro del recuadro grande. La cuenta regresiva empieza en tu primer clic, que ya cuenta como el clic número 1.',
      '**Sigue haciendo clic:** Mantén el ritmo hasta que **Tiempo** llegue a `0.00s`. Cada clic reproduce un tono nítido cuando el audio está activado.',
      '**Revisa tus Clics y Puntaje:** Consulta tus **Clics**, tu **Puntaje (CPS)** final, tu insignia de rango y tu marca **Mejor** actualizada. Una pausa de 700 ms evita pulsar los botones finales por accidente.',
      '**Descarga la tarjeta de resultado:** Haz clic en **Descargar tarjeta (PNG)** para guardar una imagen resumen de 900×500, o pulsa **Intentar de nuevo** para otra ronda.',
    ],
  },

  lengths: {
    heading: '¿Qué duración conviene elegir?',
    lead: 'Cada temporizador muestra una faceta distinta de tu velocidad de clic, desde explosividad pura hasta resistencia sostenida.',
    colLength: 'Duración',
    colMeasures: 'Qué mide',
    colBestFor: 'Ideal para',
    rows: [
      {
        length: 'Test 1s',
        measures: 'Velocidad explosiva máxima en un solo segundo',
        bestFor: 'Probar tu reflejo máximo del dedo sin cansancio',
      },
      {
        length: 'Test 5s',
        measures: 'Ráfaga corta con ritmo constante',
        bestFor: 'Referencia diaria estándar y comparaciones rápidas',
      },
      {
        length: 'Test 10s',
        measures: 'Regularidad a media distancia cuando la mano empieza a cansarse',
        bestFor: 'Práctica de Minecraft PvP y mediciones equilibradas',
      },
      {
        length: 'Test 60s',
        measures: 'Resistencia y control durante un minuto completo',
        bestFor: 'Medir aguante y detectar caídas de ritmo',
      },
    ],
  },

  goodScore: {
    title: '¿Cuál es un buen puntaje de CPS?',
    introParagraphs: [
      'Test de CPS y puntajes varían mucho según si usas un dedo o una técnica de dos dedos y cuánto dura el reloj. En referencias publicadas de velocidad de clic, RapidTables señala que la mayoría hace entre 5 y 7 clics por segundo, MouseAccuracy reporta entre 4 y 8 CPS con un dedo en pruebas de 5 segundos, y CPSTest.app sitúa el promedio de jugadores alrededor de 6.1 a 6.8 CPS entre modos.',
      'Los récords mundiales citados en línea difieren entre fuentes, así que conviene tomar cualquier récord aislado con cautela y medir tu progreso contra tu propia marca **Mejor** guardada. La siguiente tabla resume los rangos habituales tomados de RapidTables y MouseAccuracy:',
    ],
    colCps: 'CPS',
    colRating: 'Nivel',
    rows: [
      { cps: 'Menos de 4 CPS', rating: 'Ritmo pausado, habitual al navegar o tocar con calma' },
      { cps: '4–5 CPS', rating: 'Ritmo constante con un dedo en la parte baja de lo habitual' },
      { cps: '5–7 CPS', rating: 'Rango promedio de CPS para la mayoría usando un solo dedo' },
      { cps: '7–8 CPS', rating: 'Ritmo rápido con un dedo en la parte alta de rondas de 5 segundos' },
      { cps: '8–10 CPS', rating: 'Clic normal muy veloz o inicio en jitter clicking' },
      { cps: '10–14 CPS', rating: 'Velocidad avanzada alcanzada normalmente con jitter o butterfly clicking' },
      { cps: '14+ CPS', rating: 'Ritmo extremo habitual con butterfly rápido o drag clicking' },
    ],
    closing:
      'La duración cambia dónde te ubicas en esta escala porque el antebrazo se cansa rápido tras los primeros segundos. Las ráfagas de 1 segundo reflejan tu pico de reacción, mientras que las rondas de 5 segundos coinciden con la ventana estándar usada por RapidTables y MouseAccuracy. En 10 y 60 segundos es normal bajar un poco respecto a 1 segundo mientras tu mano encuentra un ritmo sostenible. Guardar marcas **Mejor** por separado en los cuatro modos permite comparar explosividad y resistencia sin mezclar tiempos.',
  },

  techniques: {
    title: 'Técnicas de clic',
    lead: 'Distintos movimientos de la mano producen resultados muy diferentes en un mouse, desde clics relajados hasta estilos rápidos de PvP popularizados por el formato clásico Kohi de 10 segundos. Elige un método cómodo para tu muñeca y acorde a los interruptores de tu mouse.',
    items: [
      {
        title: 'Clic normal (Regular Clicking)',
        body: 'Usa tu dedo índice sobre el botón izquierdo con la mano relajada y un compás parejo. La mayoría obtiene entre 4 y 8 CPS con este método, manteniendo una puntería precisa porque la muñeca permanece estable.',
      },
      {
        title: 'Jitter Clicking',
        body: 'Consiste en tensar ligeramente el antebrazo y la muñeca para que microvibraciones rápidas pulsen el botón más deprisa que el toque normal, superando a menudo los 10 CPS con práctica. Como tensar esos músculos puede sobrecargar muñeca o antebrazo, haz sesiones breves, descansa con frecuencia y detente de inmediato si notas dolor o rigidez.',
      },
      {
        title: 'Butterfly Clicking',
        body: 'Alterna los dedos índice y medio sobre el botón izquierdo para que un dedo suba mientras el otro baja. En mouses con botones principales anchos, alternar dos dedos permite pasar de 10 CPS sin la tensión firme del jitter clicking.',
      },
      {
        title: 'Drag Clicking',
        body: 'Desliza un dedo suavemente por la superficie del botón para que la fricción haga rebotar el interruptor rápidamente a lo largo de la tecla. Depende mucho del recubrimiento y rebote del mouse, por lo que solo funciona en hardware compatible y reduce la precisión al apuntar.',
      },
    ],
  },

  improve: {
    title: 'Cómo mejorar tus clics por segundo',
    lead: 'Subir tus clics por segundo de forma limpia depende de ergonomía, ritmo y prácticas cortas en lugar de movimientos rígidos:',
    items: [
      '**Usa un agarre equilibrado:** Apoya la palma o las yemas con naturalidad para que el dedo suba solo lo necesario para restablecer el interruptor.',
      '**Mantén la muñeca neutra:** Alinea el antebrazo con el borde del escritorio en vez de doblar la muñeca hacia arriba, lo que frena el rebote.',
      '**Calienta durante 30 segundos:** Haz una ronda relajada de 5 segundos antes de exigirte para soltar dedos y antebrazo.',
      '**Practica ráfagas cortas repetidas:** Haz de tres a cinco rondas de 5 o 10 segundos con pausas breves en lugar de sesiones seguidas de 60 segundos.',
      '**Revisa tu mouse y superficie:** Un mouse ligero con interruptores firmes y una alfombrilla plana antideslizante evitan que la carcasa se desplace.',
      '**Mide un modo a la vez:** Mantente en una sola duración por sesión para que tu marca **Mejor** refleje mejoras reales de técnica.',
    ],
    closing:
      'La constancia importa más que forzar ráfagas tensas en un solo intento. Mantener los dedos cerca del botón acorta el recorrido entre clics, y dejar que el interruptor regrese bien evita pulsaciones perdidas. Combina rondas cortas de calentamiento con descansos de 20 segundos para ganar velocidad de forma gradual sin cargar la muñeca. Si tu ritmo cae bruscamente a mitad de un test de 10 segundos, modera ligeramente el arranque para sostener los últimos segundos.',
  },

  mouseTests: {
    title: 'Pruebas de mouse: clic derecho y doble clic',
    paragraphs: [
      'Como esta prueba escucha el evento principal `click` del navegador sobre el recuadro, cuenta clics izquierdos del mouse y toques en pantalla táctil. El clic derecho abre el menú contextual del navegador y no suma al puntaje, por lo que no hay modo de clic derecho aquí; si buscas probar el teclado en lugar del mouse, abre nuestro [contador de barra espaciadora](tool:spacebar-counter).',
      'Durante la prueba, el área no aplica filtros de rebote ni enfriamiento, de modo que cada evento estándar `click` suma uno al total. Si usas esta página como comprobador informal de doble clic, un doble clic suma dos pulsaciones y ayuda a detectar un interruptor desgastado o con rebote.',
      'Los paneles táctiles y teléfonos responden distinto a los interruptores mecánicos de escritorio porque carecen de resorte físico. En teléfonos y tablets, el botón aplica el estilo `touch-manipulation` para bloquear el zoom por doble toque y registrar pulsaciones rápidas con claridad. Si sospechas que tu mouse hace doble clic involuntario, haz una prueba lenta de 5 segundos contando diez pulsaciones deliberadas en voz alta: si **Clics** supera diez, confirmas el rebote al instante sin instalar programas extra.',
    ],
  },

  vsClickCounter: {
    title: 'Test de CPS vs contador de clics',
    body: 'Un test cronometrado mide tu velocidad frente a un reloj fijo de 1s, 5s, 10s o 60s y bloquea el resultado final cuando se acaba el tiempo, con rango y tarjeta descargable. Si en cambio necesitas llevar una cuenta abierta sin temporizador, con resta, sesiones guardadas y exportación a CSV, utiliza nuestro [contador de clics online](tool:click-counter).',
  },

  faqTitle: 'Preguntas frecuentes sobre el test de CPS',
  faqs: [
    {
      question: '¿Qué significa CPS?',
      answer:
        'CPS significa clics por segundo (clicks per second). Se calcula dividiendo el total de clics entre los segundos de la prueba, lo que ofrece una medida única comparable entre modos de 1s, 5s, 10s y 60s.',
    },
    {
      question: '¿Cuál es un buen puntaje de CPS?',
      answer:
        'Según los rangos de RapidTables y MouseAccuracy, alcanzar 7–8 CPS ya es rápido haciendo clic normal con un dedo. Llegar a 10 CPS o más se considera avanzado y suele requerir práctica con jitter, butterfly o drag clicking.',
    },
    {
      question: '¿Cuál es el CPS promedio?',
      answer:
        'Las referencias publicadas sitúan el promedio cotidiano en 5–7 CPS en RapidTables, 4–8 CPS con un dedo en 5 segundos en MouseAccuracy y alrededor de 6.1–6.8 CPS entre modos en CPSTest.app. El puntaje suele bajar ligeramente en pruebas de 60 segundos frente a ráfagas de 1 segundo.',
    },
    {
      question: '¿Cuántos clics por segundo puede hacer una persona?',
      answer:
        'Con clic normal de un solo dedo, la mayoría está entre 4 y 8 clics por segundo. Quienes dominan butterfly o jitter clicking superan los 10 CPS, y RapidTables ubica el butterfly rápido o drag clicking en 14+ CPS.',
    },
    {
      question: '¿Qué es el jitter clicking?',
      answer:
        'El jitter clicking es una técnica en la que tensas levemente muñeca y antebrazo para que vibraciones rápidas pulsen el botón del mouse repetidamente. Puede elevar tu marca por encima del clic normal, pero conviene hacer pausas y parar ante cualquier cansancio en la muñeca.',
    },
    {
      question: '¿Funciona el test de CPS en el celular?',
      answer:
        'Sí, el área táctil funciona en teléfonos y tablets con touch-manipulation para evitar el zoom al tocar rápido. Tu mejor puntaje por duración se guarda igualmente en el navegador móvil y funciona sin conexión tras tu primera visita.',
    },
    {
      question: '¿Funciona un auto clicker en esta prueba?',
      answer:
        'El recuadro cuenta cada evento click estándar del navegador y no aplica filtro antitrampas, por lo que un programa automático inflaría artificialmente el total. Usar un auto clicker anula el propósito de medir tu velocidad real y no lo recomendamos.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}

