// Portuguese (Brazil) content for /pt/countdown-timer.
// Main search term (verified via Google Autocomplete pt-BR/br): "temporizador online".

export const COUNTDOWN_PT = {
  intro:
    'Use este temporizador online grátis para controlar blocos de tempo de um segundo até mais de noventa e nove horas direto no navegador. Esta ferramenta leve dispensa cadastro, salva localmente sua última duração e preferência de alarme e funciona offline após a primeira visita.',
  intent:
    'Toque em um atalho ou digite um tempo, depois clique em **Iniciar** ou pressione <kbd>Espaço</kbd> para disparar o alarme, ou vá direto para [como usar](#how-to-use-the-countdown-timer).',

  howTo: {
    title: 'Como usar o temporizador online',
    lead: 'Configurar uma contagem regressiva leva só alguns segundos no cartão acima, seja escolhendo um atalho pronto ou digitando o seu próprio tempo:',
    steps: [
      '**Escolha um atalho ou digite uma duração personalizada:** Clique em um dos sete botões superiores (**1m** até **45m**, iniciando por padrão em `05:00`) ou informe os valores em **Horas**, **Min** e **Seg** na linha inferior.',
      '**Aplique o tempo digitado:** Clique em **Definir tempo** para atualizar o mostrador com a duração escolhida.',
      '**Inicie a contagem:** Clique em **▶ Iniciar** ou pressione <kbd>Espaço</kbd>; o anel circular diminui de forma contínua conforme os segundos descem.',
      '**Pause ou retome quando quiser:** Clique em **⏸ Pausar** ou pressione <kbd>Espaço</kbd> para segurar o tempo restante e aperte novamente para continuar do mesmo segundo.',
      '**Some tempo ao vivo:** Clique em **+1 min** para acrescentar sessenta segundos sem interromper uma contagem ativa (também funciona em pausa ou após zerar).',
      '**Zere ou conclua no zero:** Clique em **Zerar** ou pressione <kbd>R</kbd> para voltar à duração configurada. Ao atingir `00:00`, o anel fica verde, o cartão pisca, surge **Tempo esgotado!**, o celular vibra e o alarme toca quando **Alarme ativo** está ligado.',
    ],
  },

  shortcuts: {
    heading: 'Atalhos de teclado',
    lead: 'Controle o temporizador sem tirar as mãos do teclado (os atalhos pausam automaticamente enquanto você digita em um campo numérico):',
    colKey: 'Tecla',
    colAction: 'Ação',
    rows: [
      { key: 'Espaço', action: 'Iniciar ou pausar a contagem regressiva' },
      { key: 'R', action: 'Voltar para a duração configurada' },
      { key: 'F', action: 'Alternar modo tela cheia (Esc sai)' },
    ],
  },

  presets: {
    title: 'Atalhos rápidos: temporizadores de 1 a 45 minutos',
    lead: 'Sete botões de um clique ficam na barra superior para você não precisar redigitar os blocos mais comuns na cozinha, nos estudos ou em sala de aula:',
    colPreset: 'Atalho',
    colGoodFor: 'Ideal para',
    rows: [
      {
        preset: 'Temporizador de 1 minuto (1m)',
        goodFor: 'Pausa rápida na mesa, rodada ágil de perguntas ou chuva de ideias de um minuto',
      },
      {
        preset: 'Temporizador de 3 minutos (3m)',
        goodFor: 'Infusão de chá verde ou preto, ovos cozidos de gema mole ou treinos curtos de fala',
      },
      {
        preset: 'Temporizador de 5 minutos (5m Pausa)',
        goodFor: 'Descanso visual curto, troca de atividade na sala ou organização rápida',
      },
      {
        preset: 'Temporizador de 10 minutos (10m)',
        goodFor: 'Aquecimento em aula, leitura cronometrada ou cozimento em fogo baixo',
      },
      {
        preset: 'Temporizador de 15 minutos (15m)',
        goodFor: 'Reunião diária de equipe, bloco focado de arrumação ou simulado curto',
      },
      {
        preset: 'Temporizador de 25 minutos (25m Foco)',
        goodFor: 'Bloco clássico de trabalho, sessão de estudo profundo ou redação',
      },
      {
        preset: 'Temporizador de 45 minutos (45m)',
        goodFor: 'Aula completa, etapa de oficina ou ensaio mais longo',
      },
    ],
    closing:
      'Cada atalho fica destacado em azul quando selecionado e preenche automaticamente os campos **Horas**, **Min** e **Seg** abaixo para exibir o tempo exato carregado. Clicar em outro atalho reinicia qualquer contagem em andamento na hora para você passar para a próxima tarefa.',
  },

  custom: {
    title: 'Configure um temporizador para qualquer duração',
    paragraphs: [
      'Quando os atalhos não combinam com a sua rotina, use a linha inferior para montar qualquer duração exata com segundos. O campo **Horas** aceita de `0` a `99`, **Min** aceita de `0` a `999` e **Seg** aceita de `0` a `59`; tempos abaixo de uma hora aparecem como `MM:SS`, e durações maiores mudam automaticamente para `HH:MM:SS`.',
      'Veja dois exemplos rápidos. Para um temporizador de 20 minutos (ou de 30 minutos), deixe **Horas** em `0`, digite `20` (ou `30`) em **Min**, mantenha **Seg** em `0` e clique em **Definir tempo**. Para uma prova de 1 hora ou de 1 hora e 30 minutos, digite `1` em **Horas**, `0` ou `30` em **Min** e `0` em **Seg**, depois clique em **Definir tempo** e **▶ Iniciar**.',
      'Sempre que você confirma um tempo com **Definir tempo**, a duração escolhida é gravada automaticamente no armazenamento do navegador para voltar pronta na próxima visita sem redigitar. Precisa de um intervalo curto como `45` segundos para alongar ou apresentar um slide? Deixe **Horas** e **Min** em `0`, digite `45` em **Seg**, clique em **Definir tempo** e pressione <kbd>Espaço</kbd>.',
    ],
  },

  visual: {
    title: 'Temporizador visual: anel de progresso e tela cheia',
    lead: 'Um temporizador visual bem definido mostra quanto tempo resta mesmo do outro lado da sala sem forçar a vista. Conforme o relógio corre, o anel azul ao redor dos números encolhe na proporção exata do tempo restante, oferecendo uma referência imediata em salas de aula, oficinas e reuniões:',
    items: [
      '**Anel de progresso circular:** Esvazia suavemente até chegar ao zero, quando muda para verde vivo e exibe **Tempo esgotado!**.',
      '**Modo tela cheia (F):** Expande o anel e os números por todo o monitor ou projetor enquanto oculta o formulário inferior, deixando visíveis apenas o relógio e os botões principais.',
      '**Manter tela ativa (Tela):** Usa o recurso Screen Wake Lock do navegador onde disponível para evitar que celulares, tablets e notebooks apaguem no meio de uma apresentação ou dinâmica.',
      '**Visual limpo nos temas claro e escuro:** Tipografia de alto contraste mantém cada segundo legível em quadros digitais e telas compartilhadas.',
    ],
    closingParagraphs: [
      'Colocar a contagem regressiva em um projetor exige apenas um clique no ícone de tela cheia no canto superior direito (ou apertar <kbd>F</kbd>), e pressionar <kbd>F</kbd> ou <kbd>Esc</kbd> retorna direto à página normal.',
      'Em salas de aula, treinamentos ou reuniões, acompanhar o anel diminuir ajuda todos a dosar o ritmo com tranquilidade sem perguntar o tempo todo quantos minutos faltam. Se um debate se estender um pouco, clicar em **+1 min** adiciona sessenta segundos direto na tela cheia sem sair nem interromper o grupo. Alternar entre os temas claro e escuro no topo da página também adapta a leitura para ambientes claros ou auditórios com pouca luz.',
    ],
  },

  pomodoro: {
    title: 'Use os atalhos de 25 e 5 minutos para Pomodoro',
    paragraphs: [
      'Os botões **25m Foco** e **5m Pausa** facilitam aplicar o método Pomodoro tradicional sem ajustes extras. Criada por Francesco Cirillo no final dos anos 1980, a técnica Pomodoro combina vinte e cinco minutos de concentração em uma única tarefa com cinco minutos de descanso, seguidos de uma pausa mais longa após quatro ciclos completos.',
      'Clique em **25m Foco** para estudar ou trabalhar sem distrações, aguarde o alarme no zero e toque em **5m Pausa** antes de iniciar o ciclo seguinte. Como a ferramenta não avança as rodadas sozinha, cada clique marca uma transição clara entre tarefas, e você pode registrar os blocos concluídos ao longo do dia no nosso [contador de hábitos online](tool:habit-counter).',
    ],
  },

  vsStopwatch: {
    title: 'Temporizador vs cronômetro',
    lead: 'Temporizador online e cronômetro funcionam em direções opostas: o temporizador começa em uma duração definida e desce até zero com um alerta, enquanto o cronômetro parte do zero e sobe para medir o tempo decorrido. Escolha a ferramenta conforme você tenha um prazo fixo ou uma medição aberta:',
    colFeature: 'Recurso',
    colCountdown: 'Temporizador',
    colStopwatch: 'Cronômetro',
    rows: [
      {
        feature: 'Direção',
        countdown: 'Conta para trás do tempo definido até 00:00',
        stopwatch: 'Conta para frente a partir de 00:00 sem limite',
      },
      {
        feature: 'Alerta final',
        countdown: 'Alarme, brilho, anel verde e vibração ao zerar',
        stopwatch: 'Continua rodando até você parar manualmente',
      },
      {
        feature: 'Ajustes ao vivo',
        countdown: '+1 min adiciona tempo com o relógio rodando',
        stopwatch: 'Registra parciais de volta ilimitadas',
      },
      {
        feature: 'Ideal para',
        countdown: 'Cozinha, blocos de estudo, reuniões e provas cronometradas',
        stopwatch: 'Corridas, treinos e medir a duração total de uma tarefa',
      },
    ],
    closing:
      'Sempre que precisar contar para frente em centésimos de segundo e salvar tempos de volta em vez de descer até um alarme, mude para o nosso [cronômetro online](tool:stopwatch).',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'O alarme vai tocar se eu trocar de aba?',
      answer:
        'O relógio se baseia na hora do sistema (Date.now()), então os segundos restantes continuam exatos mesmo quando o navegador reduz o ritmo de abas em segundo plano. Ainda assim, alguns navegadores e celulares pausam o áudio web em abas inativas ou com a tela bloqueada, por isso mantenha esta aba aberta e Alarme ativo ligado quando depender do som.',
    },
    {
      question: 'Posso adicionar tempo enquanto o temporizador está rodando?',
      answer:
        'Sim, clique em +1 min ao lado de Iniciar a qualquer momento durante a contagem para somar sessenta segundos ao vivo sem pausar o relógio. Você também pode usar +1 min em pausa ou após zerar para estender o tempo.',
    },
    {
      question: 'Qual é o tempo máximo que posso configurar?',
      answer:
        'O campo Horas aceita até 99, Min aceita até 999 e Seg aceita até 59, permitindo configurar durações padrão de até 99:59:59 (e ainda mais se você digitar minutos acima de 59). A menor duração válida é de 1 segundo.',
    },
    {
      question: 'Posso fazer contagem regressiva até uma data do calendário?',
      answer:
        'Não, esta página mede uma duração fixa (como 15 minutos ou 2 horas) em vez de contar dias até uma data ou feriado futuro. Informe as horas, minutos e segundos desejados e o aviso dispara quando o mostrador chegar a zero.',
    },
    {
      question: 'Posso desligar o som do alarme?',
      answer:
        'Sim, clique em 🔊 Alarme ativo na barra superior para mudar para 🔇 Sem som, e sua escolha fica salva automaticamente no navegador. Mesmo sem som, chegar a zero continua deixando o anel verde, piscando a borda, mostrando Tempo esgotado! e acionando a vibração em celulares compatíveis.',
    },
    {
      question: 'Minha tela vai apagar durante um temporizador longo?',
      answer:
        'Clique em ☀ Tela na barra superior (exibido quando o navegador oferece suporte a Screen Wake Lock) para mudar para ☀ Ativa e manter a tela acesa durante reuniões, treinos ou blocos de estudo. Clique novamente quando quiser liberar o bloqueio.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

