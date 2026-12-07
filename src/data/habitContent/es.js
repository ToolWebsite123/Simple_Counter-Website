// Spanish content for /es/habit-counter.
// Main search term (aligned with glossary + Google Autocomplete es/mx & es/us): "contador de hábitos".

export const HABIT_ES = {
  intro:
    'Usa este contador de hábitos online gratis para construir rutinas constantes, completar tus metas diarias y visualizar tu progreso en una cuadrícula de 14 días. Este rastreador de hábitos privado funciona sin crear cuenta, guarda todo en tu propio dispositivo y trabaja sin conexión tras la primera visita.',
  intent:
    'Añade un hábito, fija una meta diaria y toca **+1** cada vez para mantener la constancia, o ve directo a [cómo usarlo](#how-to-use-the-habit-tracker).',

  whatIs: {
    title: '¿Qué es un rastreador y contador de hábitos?',
    paragraphs: [
      'Una herramienta sencilla de seguimiento registra si cumpliste una rutina cada día para que tu esfuerzo sea visible en lugar de olvidarse. El autor James Clear describe el método básico como colgar un calendario y tachar cada día que cumples un comportamiento.',
      'Muchas listas solo ofrecen una casilla de sí o no, lo que oculta el avance parcial en rutinas con varias unidades. Contar cantidades exactas hace más flexible el seguimiento: puedes registrar `8` vasos de agua, `20` páginas leídas o `33` repeticiones de atención plena toque a toque hasta llegar al `100%`.',
    ],
  },

  howTo: {
    title: 'Cómo usar el contador de hábitos',
    lead: 'La página abre con tres tarjetas iniciales (**Vasos de agua** en `8`, **Páginas leídas** en `20` y **Dhikr / Atención plena** en `33`) para que empieces enseguida o personalices tu lista:',
    steps: [
      '**Escribe el nombre del hábito:** introduce tu rutina en **Nuevo hábito diario** en la parte superior.',
      '**Define tu Meta diaria:** elige cualquier número entero a partir de `1` (valor inicial `10`).',
      '**Pulsa + Añadir hábito:** tu nueva tarjeta aparece al final con color propio, barra de progreso y cuadrícula de 14 días.',
      '**Toca +1 o − durante el día:** pulsa **+1** cada vez que completes una unidad (puedes superar la meta) o **−** para corregir un toque extra hasta `0`.',
      '**Edita o elimina tarjetas:** pulsa **✎** para cambiar el nombre o la meta de un hábito, o **✕** (disponible cuando hay más de un hábito) para eliminar la tarjeta y su historial.',
      '**Revisa la cuadrícula de 14 días:** pasa el cursor por cualquier casilla inferior para ver el total exacto de esa fecha frente a tu meta.',
    ],
    screenTitle: 'Qué muestra la pantalla',
    screenLead:
      'Cada tarjeta de este contador de hábitos reúne tu avance de hoy y tu historial reciente en una sola vista:',
    colItem: 'Elemento',
    colMeaning: 'Qué significa',
    screenRows: [
      {
        item: 'Hoy x / meta (%)',
        meaning: 'Conteo de hoy, meta diaria y porcentaje hacia el 100 %',
      },
      {
        item: 'Barra de progreso',
        meaning: 'Relleno de color que muestra qué tan cerca estás de la meta de hoy',
      },
      {
        item: 'Insignia ✓ Meta cumplida',
        meaning: 'Aparece con borde verde en cuanto alcanzas tu meta del día',
      },
      {
        item: 'Racha',
        meaning: 'Días locales consecutivos cumpliendo tu meta (revisa hasta 365 días)',
      },
      {
        item: 'Cuadrícula de 14 días',
        meaning: 'Últimos 14 días: color sólido = meta cumplida, tono suave = parcial, gris = cero',
      },
      {
        item: 'Botón ✎',
        meaning: 'Abre campos en línea para editar el nombre o la meta diaria',
      },
      {
        item: 'Botón ✕',
        meaning: 'Pide confirmación y borra el hábito con su historial (con 2 o más hábitos)',
      },
      {
        item: 'Botón 🔊 / 🔇',
        meaning: 'Activa o silencia los sonidos de clic y la campanilla al cumplir la meta',
      },
    ],
  },

  streaks: {
    title: 'Cómo funcionan las rachas',
    paragraphs: [
      'Una racha diaria cuenta los días calendario locales consecutivos en los que tu total iguala o supera tu meta diaria. En este contador, el día actual funciona como margen de gracia: si cumpliste ayer y aún no terminas hoy, tu racha anterior sigue visible hasta medianoche y suma un día extra en cuanto alcanzas la meta de hoy.',
      'Si un día anterior cierra por debajo de la meta (en cero o con avance parcial), la racha activa vuelve a `0 días`, aunque tu casilla parcial quede sombreada en la cuadrícula de 14 días. Ante un fallo, aplica la regla práctica de James Clear de nunca fallar dos veces seguidas y retoma mañana para iniciar una nueva racha.',
      'El cálculo revisa hasta `365` días locales según el reloj de tu dispositivo, así que el cambio de día ocurre a tu propia medianoche. Mirar la cuadrícula de colores bajo cada tarjeta da una referencia visual clara incluso cuando reinicias una racha, y si pulsas **+1** de más hoy puedes tocar **−** para ajustarlo sin alterar días pasados.',
    ],
  },

  ideas: {
    title: 'Hábitos para seguir e ideas de metas diarias',
    lead: 'Elegir qué hábitos registrar funciona mejor si empiezas con tres o cuatro rutinas realistas en lugar de llenar la pantalla. Los buenos hábitos tienen números claros fáciles de marcar, y si tu meta incluye series y descansos cronometrados para flexiones o sentadillas puedes combinar esta página con nuestro [contador de repeticiones](tool:rep-counter):',
    colHabit: 'Hábito',
    colGoal: 'Ejemplo de meta diaria',
    rows: [
      { habit: 'Vasos de agua', goal: '8 vasos' },
      { habit: 'Páginas leídas', goal: '20 páginas' },
      { habit: 'Pasos (en miles)', goal: '8 (para 8.000 pasos)' },
      { habit: 'Flexiones', goal: '30 repeticiones' },
      { habit: 'Minutos de meditación', goal: '10 minutos' },
      { habit: 'Día sin recaídas (sobriedad)', goal: '1 registro por día' },
    ],
    closingParagraphs: [
      'Elige una meta diaria lo bastante manejable para cumplirla incluso en días ocupados, porque lograr un objetivo modesto a diario construye más impulso que una meta exigente que abandonas dos veces por semana. Puedes adaptar las tres tarjetas iniciales con **✎** o quitar las que no necesites con **✕** dejando al menos una activa, y luego subir la meta o sumar nuevas tarjetas con **+ Añadir hábito**.',
      'Combinar hábitos saludables cotidianos con un objetivo personal mantiene el registro rápido y sostenible. Recuerda que esta página ofrece información general y es una herramienta personal de conteo, no constituye consejo médico ni apoyo clínico. Para recuerdos en árabe o urdu con rondas de 33/99/100 y frases predefinidas, abre nuestro [tasbih digital](tool:tasbih-counter).',
    ],
  },

  cadence: {
    title: 'Seguimiento diario, semanal o mensual',
    paragraphs: [
      'Contador de hábitos como este está diseñado específicamente para rutinas diarias que se reinician cada medianoche local. No incluye horarios semanales configurables, vista mensual ni gráficos anuales.',
      'Si sigues una meta semanal (como correr tres veces por semana) o un reto personal de 30 días, tienes dos soluciones simples: dividir el volumen semanal entre siete para crear una meta diaria pequeña, o marcar `1` los días que completes la actividad y revisar la cuadrícula de 14 días para comprobar cuántas casillas completaste en las últimas dos semanas.',
    ],
  },

  comparison: {
    title: 'Herramienta online frente a apps e imprimibles',
    lead: 'Las apps de hábitos, las hojas impresas y los contadores web equilibran comodidad y privacidad de formas distintas. Esta página digital funciona en cualquier navegador sin registro, mientras las apps móviles añaden alertas y una hoja impresa se queda fuera de internet sobre tu escritorio:',
    colFeature: 'Característica',
    colPage: 'Esta página',
    colApps: 'Apps móviles',
    colPaper: 'Papel o PDF',
    colNotion: 'Notion u hoja de cálculo',
    rows: [
      {
        feature: 'Registro',
        page: 'Ninguno',
        apps: 'Suele exigirse',
        paper: 'Ninguno',
        notion: 'Requiere cuenta',
      },
      {
        feature: 'Recordatorios',
        page: 'Ninguno',
        apps: 'Notificaciones push',
        paper: 'Ninguno',
        notion: 'Manual o complementos de pago',
      },
      {
        feature: 'Sincronización',
        page: 'Solo en este navegador',
        apps: 'En la nube entre dispositivos',
        paper: 'Solo hoja física',
        notion: 'Sincronización en la nube',
      },
      {
        feature: 'Privacidad',
        page: 'Guardado local en el navegador',
        apps: 'Guardado en servidores',
        paper: 'Se queda en papel',
        notion: 'Guardado en espacio en la nube',
      },
    ],
  },

  faqTitle: 'Preguntas frecuentes',
  faqs: [
    {
      question: '¿Son privados mis datos de hábitos?',
      answer:
        'Sí, cada hábito, conteo diario y preferencia de sonido se guarda exclusivamente en el localStorage de tu navegador actual sin cuenta ni subida a servidores. Ten en cuenta que borrar los datos del sitio o las cookies eliminará tus hábitos e historial.',
    },
    {
      question: '¿Se sincronizan mis hábitos entre el móvil y el ordenador?',
      answer:
        'No, esta página no incluye cuenta en la nube ni sincronización entre dispositivos. Cada navegador guarda su propia lista de forma local, así que usa el dispositivo que consultes con más frecuencia.',
    },
    {
      question: '¿Qué pasa con mi racha si falto un día?',
      answer:
        'Faltar un día anterior completo (o terminar por debajo de tu meta diaria) corta la cadena y reinicia la racha mostrada a 0 días, aunque los totales anteriores siguen sombreados en la cuadrícula de 14 días. Siguiendo la regla de James Clear de no fallar dos veces, vuelve al día siguiente para retomar enseguida.',
    },
    {
      question: '¿Puedo usarlo como contador de días de sobriedad?',
      answer:
        'Sí, añade un hábito llamado "Día sobrio" con Meta diaria de 1 y pulsa +1 cada día que cumplas tu propósito. Tu racha muestra los días consecutivos guardados localmente, aunque esta página es solo una herramienta personal de conteo e información general, no consejo médico ni soporte clínico.',
    },
    {
      question: '¿Puedo cambiar la meta diaria de un hábito más adelante?',
      answer:
        'Sí, pulsa el icono ✎ en cualquier tarjeta, actualiza la meta y pulsa Guardar. Tus conteos pasados se conservan y tanto la racha como los colores de la cuadrícula de 14 días se recalculan al instante.',
    },
    {
      question: '¿Cuántos hábitos puedo seguir al mismo tiempo?',
      answer:
        'No hay un límite fijo en la herramienta (aunque siempre debe quedar al menos un hábito activo). La mayoría mantiene mejor la constancia empezando con tres o cuatro metas diarias antes de añadir más tarjetas.',
    },
  ],

  moreToolsTitle: 'Más herramientas de conteo',
}
