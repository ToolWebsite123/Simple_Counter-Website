// Portuguese (Brazil) article for /pt/stopwatch. Mirrors the English StopwatchContent structure.
export const STOPWATCH_PT = {
  intro:
    'Use este cronômetro online grátis para medir o tempo decorrido em centésimos de segundo, registrar voltas ilimitadas e exportar os resultados direto para CSV. Este cronômetro no navegador não exige cadastro, salva sessões pausadas localmente e funciona offline após a primeira visita.',
  intent:
    'Pressione <kbd>Espaço</kbd> ou **Iniciar** para começar a contar, aperte <kbd>L</kbd> para marcar uma volta, ou vá direto para [como usar](#how-to-use-the-online-stopwatch).',

  howTo: {
    title: 'Como usar o cronômetro online',
    lead: 'Todos os controles para iniciar, pausar e marcar voltas estão dentro do painel acima:',
    steps: [
      '**Comece a cronometrar:** Clique em **▶ Iniciar** (ou pressione <kbd>Espaço</kbd>) para iniciar a contagem a partir de `00:00.00`.',
      '**Registre voltas:** Clique em **🏁 Volta** (ou aperte <kbd>L</kbd>) enquanto o relógio corre para marcar um parcial sem interromper o tempo; a volta mais recente aparece no topo da lista.',
      '**Pare o relógio:** Clique em **⏸ Parar** (ou <kbd>Espaço</kbd>) para congelar o visor e salvar o tempo decorrido e as voltas no armazenamento local do navegador.',
      '**Retome da pausa:** Clique em **▶ Retomar** (ou <kbd>Espaço</kbd>) para continuar exatamente de onde parou.',
      '**Limpe tudo:** Clique em **Zerar** (ou <kbd>R</kbd>) para parar o relógio, retornar a `00:00.00` e apagar todas as voltas registradas.',
    ],
  },

  shortcuts: {
    heading: 'Atalhos de teclado',
    lead: 'Controle este cronômetro web sem encostar no mouse no computador (os atalhos pausam automaticamente enquanto você digita em qualquer campo de texto):',
    colKey: 'Tecla',
    colAction: 'Ação',
    rows: [
      { key: 'Espaço', action: 'Iniciar, parar ou retomar a contagem' },
      { key: 'L', action: 'Registrar tempo de volta (enquanto corre)' },
      { key: 'R', action: 'Parar, zerar para 00:00.00 e limpar voltas' },
    ],
  },

  laps: {
    title: 'Tempos de volta: mais rápida, mais lenta e média',
    paragraphs: [
      'Usar um cronômetro com voltas parciais permite comparar cada rodada em vez de ver apenas um total final. Cada linha exibe dois valores lado a lado: o parcial individual com `+` (quanto durou aquela volta) e o tempo acumulado desde que você clicou em **Iniciar**.',
      'Por exemplo, se **Volta 1** terminar em `00:00.79`, seu parcial (`+00:00.79`) e o total (`00:00.79`) coincidem. Se você clicar em **Volta** novamente quarenta centésimos depois, **Volta 2** mostra `+00:00.40` de parcial e `00:01.19` de tempo total (`00:00.79 + 00:00.40`).',
      'Ao registrar pelo menos duas voltas, três cartões de resumo aparecem automaticamente acima da lista com **Volta mais rápida**, **Média** e **Volta mais lenta**. Quando a volta mais rápida e a mais lenta diferem, os selos **Mais rápida** e **Mais lenta** destacam essas linhas para identificar variações de ritmo na hora.',
    ],
  },

  reading: {
    title: 'Como ler um cronômetro digital',
    introParagraphs: [
      'Um cronômetro digital conta para frente a partir do zero no formato {{MM:SS.HH}}: minutos antes dos dois-pontos, segundos depois dos dois-pontos e centésimos de segundo após o ponto decimal.',
      'Para interpretar o visor rapidamente durante treinos ou provas, veja estes exemplos:',
    ],
    colDisplay: 'Visor',
    colMeaning: 'Significado',
    rows: [
      { display: '00:02.38', meaning: '2 segundos e 38 centésimos de segundo' },
      { display: '00:45.05', meaning: '45 segundos e 5 centésimos de segundo' },
      { display: '01:15.50', meaning: '1 minuto, 15 segundos e 50 centésimos (15,5 segundos)' },
      { display: '60:00.00', meaning: '60 minutos (1 hora), pois os minutos continuam subindo acima de 59' },
    ],
    outroParagraphs: [
      'Cada par de dígitos após o ponto representa `0.01` segundo (`100` centésimos formam um segundo inteiro). Ler esse padrão de relance facilita comparar chegadas próximas e diferenças entre parciais.',
      'Como o visor mostra centésimos em vez de apenas segundos inteiros, pequenas melhorias de ritmo aparecem imediatamente entre tentativas. Passar de `00:45.10` para `00:44.82` significa ganhar `28` centésimos de segundo. Os zeros à esquerda mantêm os dígitos alinhados e, ao passar de uma hora, os minutos seguem naturalmente para `60:00.00`, `75:30.00` e além.',
    ],
  },

  exportCsv: {
    title: 'Exportar tempos de volta para CSV',
    paragraphs: [
      'Depois de registrar voltas, você não precisa copiar números à mão. Clique em **↓ Exportar CSV** ao lado do título **Voltas** para baixar um arquivo chamado `stopwatch_laps_YYYY-MM-DD.csv` que abre direto no Microsoft Excel, Planilhas Google ou Apple Numbers.',
      'Cada linha é exportada em ordem cronológica a partir de **Volta 1** em três colunas: `Lap`, `Split Time` e `Total Time` (ambas as colunas de tempo no formato `MM:SS.HH`). Assim fica fácil montar gráficos de evolução ou compartilhar planilhas de treino.',
    ],
  },

  uses: {
    title: 'Formas de usar um cronômetro',
    lead: 'Um cronômetro simples no navegador atende desde rotinas do dia a dia até treinos cronometrados:',
    items: [
      '**Blocos de estudo:** Meça quanto tempo suas leituras ou listas de exercícios levam de verdade sem quebrar a concentração.',
      '**Atividades em sala:** Cronometre experimentos, rodízios de grupos ou leituras em voz alta no computador da sala.',
      '**Voltas na corrida:** Toque em **Volta** a cada passagem de pista ou ponto de referência para comparar sua **Volta mais rápida** e **Média** depois.',
      '**Séries de treino:** Cronometre pranchas, descansos ou circuitos; se preferir contar repetições com descanso automático, use nosso [contador de repetições](tool:rep-counter).',
      '**Ensaio de apresentações:** Treine palestras ou defesas e marque uma volta a cada troca de slide para identificar trechos longos demais.',
      '**Cozinha e café:** Controle tempos de extração de café coado, selagem ou reduções em que segundos exatos fazem diferença.',
    ],
    closing:
      'Os atalhos de teclado tornam prático cronometrar mesmo com as mãos ocupadas: <kbd>Espaço</kbd> inicia ou pausa e <kbd>L</kbd> grava cada parcial. Ao pausar, o tempo e as voltas ficam salvos no navegador, e no celular você pode ligar **Manter tela ativa** para a tela não apagar entre voltas.',
  },

  vsTimer: {
    title: 'Cronômetro online vs temporizador regressivo',
    lead: 'Cronômetro online começa em zero e conta para cima até você clicar em **Parar**, enquanto um temporizador começa de uma duração fixa e avisa quando chega a zero. Compare os dois antes de começar:',
    colFeature: 'Recurso',
    colStopwatch: 'Cronômetro',
    colCountdown: 'Temporizador',
    rows: [
      { feature: 'Direção', stopwatch: 'Conta para cima a partir de 00:00.00', countdown: 'Conta para baixo de um tempo fixo até 00:00' },
      { feature: 'Ao finalizar', stopwatch: 'Continua rodando até ser parado', countdown: 'Toca alarme e pisca ao chegar a zero' },
      { feature: 'Parciais', stopwatch: 'Voltas ilimitadas com Mais rápida, Média e Mais lenta', countdown: 'Botão +1 min ao vivo em vez de voltas' },
      { feature: 'Exportação', stopwatch: 'Exportar CSV das voltas em um clique', countdown: 'Não precisa de registro de voltas' },
    ],
    closing:
      'Se você precisa de 5 minutos, 15 minutos ou qualquer duração fixa com alarme no fim, mude para nosso [temporizador online](tool:countdown-timer).',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'Quão preciso é este cronômetro?',
      answer:
        'Ele calcula o tempo decorrido pelo relógio do sistema do dispositivo (Date.now()), atualiza a tela cerca de 40 vezes por segundo e exibe centésimos (0.01 s). Em qualquer uso real, o tempo de reação humano ao apertar Espaço ou Parar adiciona muito mais variação do que o relógio do navegador.',
    },
    {
      question: 'Ele continua rodando se eu trocar de aba ou bloquear o celular?',
      answer:
        'Sim, como o tempo decorrido é comparado com o instante inicial (Date.now()), o relógio permanece exato mesmo que o navegador reduza abas em segundo plano ou a tela bloqueie, desde que a aba continue aberta. No celular ative Manter tela ativa (quando disponível) e pause antes de fechar se quiser salvar no localStorage.',
    },
    {
      question: 'Posso cronometrar várias coisas ao mesmo tempo?',
      answer:
        'Não, cada aba executa um cronômetro por vez para que os atalhos (Espaço, L, R) controlem sempre um único relógio sem conflito. Se precisar medir duas atividades juntas, abra esta página em uma segunda aba.',
    },
    {
      question: 'Existe algum limite de tempo?',
      answer:
        'Não há um limite superior fixo no código. Como o visor usa MM:SS.HH sem coluna separada de horas, os minutos continuam subindo além de 59:59.99 (60:00.00, 90:00.00 e adiante) enquanto a aba estiver aberta.',
    },
    {
      question: 'O que vem no arquivo CSV exportado?',
      answer:
        'O arquivo baixado (stopwatch_laps_YYYY-MM-DD.csv) contém três colunas: Lap, Split Time e Total Time. As voltas saem em ordem cronológica a partir da Volta 1, com ambas as colunas de tempo em MM:SS.HH.',
    },
    {
      question: 'Posso ouvir um som a cada volta?',
      answer:
        'Sim, Som vem ligado por padrão e toca um clique nítido ao apertar Iniciar, Retomar ou Volta, além de um tom ao clicar em Zerar (Parar fica em silêncio). Você pode alternar para Sem som a qualquer momento e a escolha fica salva automaticamente.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

