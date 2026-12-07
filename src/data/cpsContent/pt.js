// Portuguese (Brazil) content for /pt/cps-test.
// Main search term (verified via Google Autocomplete pt-BR/br): "teste de cps".

export const CPS_PT = {
  intro:
    'Use este teste de CPS online grátis para medir seus cliques por segundo em 1, 5, 10 ou 60 segundos direto no navegador. Este teste de velocidade de clique não exige cadastro, salva seu recorde de cada modo no dispositivo e funciona offline após a primeira visita.',
  intent:
    'Escolha a duração e clique na área verde; o tempo começa no seu primeiro clique, ou veja [como fazer](#how-to-take-the-cps-test) antes de iniciar.',

  whatIs: {
    title: 'O que é um teste de CPS?',
    paragraphs: [
      'Uma medição de cliques por segundo calcula quantas vezes você consegue apertar o botão do mouse ou tocar na tela em uma contagem regressiva fixa. Jogadores, avaliadores de periféricos e usuários comuns usam um contador de CPS para conferir seu ritmo, comparar mouses ou acompanhar consistência.',
      'O resultado segue uma fórmula simples: {{CPS = cliques ÷ segundos}}. Por exemplo, fazer 33 cliques em 5 segundos dá `33 ÷ 5 = 6.6 CPS`. Para converter para cliques por minuto (CPM), multiplique por 60 (`CPM = CPS × 60`), ou seja, `6.6 CPS` equivalem a `396 CPM`.',
    ],
  },

  howTo: {
    title: 'Como fazer o teste de CPS',
    lead: 'Tudo o que você precisa para medir sua velocidade está no cartão acima, e seu recorde de cada modo fica salvo localmente no {{localStorage}}:',
    steps: [
      '**Escolha a duração:** Selecione **Teste 1s**, **Teste 5s**, **Teste 10s** ou **Teste 60s** no topo (5s vem selecionado por padrão) e alterne **Som** ou **Sem som** à direita.',
      '**Clique para iniciar:** Clique ou toque dentro da área grande. O relógio começa exatamente no seu primeiro clique, que já conta como clique 1.',
      '**Continue clicando:** Mantenha o ritmo até **Tempo** zerar em `0.00s`. Cada clique emite um som nítido quando o áudio está ligado.',
      '**Confira Cliques e Nota:** Veja seus **Cliques**, sua **Nota (CPS)** final, a medalha de nível e o **Recorde** atualizado. Uma pausa de 700 ms impede cliques acidentais nos botões finais.',
      '**Baixe o cartão de resultado:** Clique em **Baixar cartão (PNG)** para salvar uma imagem de 900×500 com sua marca, ou clique em **Tentar novamente** para outra rodada.',
    ],
  },

  lengths: {
    heading: 'Qual duração escolher?',
    lead: 'Cada modo mostra um lado diferente da sua velocidade de clique, da explosão inicial até a resistência prolongada.',
    colLength: 'Duração',
    colMeasures: 'O que mede',
    colBestFor: 'Ideal para',
    rows: [
      {
        length: 'Teste 1s',
        measures: 'Pico de explosão em apenas um segundo',
        bestFor: 'Testar o reflexo máximo do dedo sem cansaço',
      },
      {
        length: 'Teste 5s',
        measures: 'Explosão curta com ritmo constante',
        bestFor: 'Referência padrão do dia a dia e comparações rápidas',
      },
      {
        length: 'Teste 10s',
        measures: 'Consistência de média duração quando a mão começa a cansar',
        bestFor: 'Treino de Minecraft PvP e avaliações equilibradas',
      },
      {
        length: 'Teste 60s',
        measures: 'Resistência e controle durante um minuto inteiro',
        bestFor: 'Medir fôlego e identificar queda de ritmo',
      },
    ],
  },

  goodScore: {
    title: 'Qual é uma boa pontuação de CPS?',
    introParagraphs: [
      'Teste de CPS e pontuações variam bastante conforme você usa um dedo ou uma técnica de dois dedos e conforme a duração escolhida. Em referências publicadas, o RapidTables aponta que a maioria das pessoas clica de 5 a 7 vezes por segundo, o MouseAccuracy relata 4 a 8 CPS com um dedo em testes de 5 segundos, e o CPSTest.app registra médias entre 6.1 e 6.8 CPS nos diversos modos.',
      'Recordes mundiais citados online divergem entre fontes, por isso vale encarar qualquer número isolado com cautela e comparar seu avanço com o seu próprio **Recorde** salvo. A tabela abaixo resume as faixas mais comuns baseadas em RapidTables e MouseAccuracy:',
    ],
    colCps: 'CPS',
    colRating: 'Classificação',
    rows: [
      { cps: 'Abaixo de 4 CPS', rating: 'Ritmo lento, típico de navegação comum ou toques relaxados' },
      { cps: '4–5 CPS', rating: 'Ritmo firme com um dedo na faixa inferior do habitual' },
      { cps: '5–7 CPS', rating: 'Média de CPS da maioria das pessoas clicando com um dedo' },
      { cps: '7–8 CPS', rating: 'Ritmo rápido com um dedo no topo de testes de 5 segundos' },
      { cps: '8–10 CPS', rating: 'Clique normal muito veloz ou início no jitter clicking' },
      { cps: '10–14 CPS', rating: 'Velocidade avançada geralmente obtida com jitter ou butterfly clicking' },
      { cps: '14+ CPS', rating: 'Ritmo extremo normalmente visto em butterfly rápido ou drag clicking' },
    ],
    closing:
      'A duração muda onde você cai nessa escala porque o antebraço cansa rápido após os primeiros segundos. Rodadas de 1 segundo refletem seu pico imediato, enquanto 5 segundos correspondem à janela padrão adotada por RapidTables e MouseAccuracy. Em 10 e 60 segundos é normal ver uma leve queda em relação a 1 segundo conforme a mão encontra um ritmo sustentável. Salvar **Recordes** separados nos quatro modos permite comparar explosão e resistência sem misturar tempos.',
  },

  techniques: {
    title: 'Técnicas de clique',
    lead: 'Movimentos diferentes da mão geram resultados bem distintos no mouse, do clique relaxado do dia a dia até estilos velozes de PvP popularizados pelo formato clássico Kohi de 10 segundos. Escolha uma técnica confortável para o seu punho e compatível com os switches do mouse.',
    items: [
      {
        title: 'Clique normal (Regular Clicking)',
        body: 'Usa o dedo indicador no botão esquerdo com a mão solta e ritmo constante. A maioria fica entre 4 e 8 CPS com esse método, mantendo boa mira porque o punho permanece firme.',
      },
      {
        title: 'Jitter Clicking',
        body: 'Tensiona levemente o antebraço e o punho para que microvibrações rápidas acionem o botão mais depressa do que o clique comum, passando com frequência de 10 CPS com treino. Como tensionar esses músculos pode causar desconforto no punho ou antebraço, faça sessões curtas, descanse com frequência e pare na hora se sentir dor ou rigidez.',
      },
      {
        title: 'Butterfly Clicking',
        body: 'Alterna os dedos indicador e médio no botão esquerdo para que um dedo suba enquanto o outro aperta. Em mouses com botões principais mais largos, alternar dois dedos permite passar de 10 CPS sem a tensão forte do jitter clicking.',
      },
      {
        title: 'Drag Clicking',
        body: 'Desliza um dedo de leve sobre um botão com boa aderência para que o atrito faça o switch registrar múltiplos cliques seguidos. Depende muito do acabamento e do rebote do mouse, funcionando apenas em modelos compatíveis e reduzindo o controle de mira.',
      },
    ],
  },

  improve: {
    title: 'Como melhorar seus cliques por segundo',
    lead: 'Aumentar seus cliques por segundo com consistência depende de ergonomia, ritmo e treinos curtos em vez de forçar a mão:',
    items: [
      '**Use uma pegada equilibrada:** Apoie a palma ou a ponta dos dedos de forma natural para que o dedo suba apenas o necessário para destravar o switch.',
      '**Mantenha o punho neutro:** Alinhe o antebraço à borda da mesa em vez de dobrar o punho para cima, o que atrasa o retorno do dedo.',
      '**Aqueça por 30 segundos:** Faça uma rodada tranquila de 5 segundos antes de acelerar para soltar dedos e antebraço.',
      '**Treine em rajadas curtas:** Prefira três a cinco rodadas de 5 ou 10 segundos com pausas rápidas em vez de vários testes seguidos de 60 segundos.',
      '**Confira seu mouse e mousepad:** Um mouse leve com switches firmes e uma base plana antiderrapante impedem o corpo do mouse de deslizar.',
      '**Acompanhe um modo por vez:** Fique em uma mesma duração durante a sessão para que o **Recorde** salvo mostre evolução real de técnica.',
    ],
    closing:
      'Regularidade vale mais do que forçar rajadas tensas em uma única tentativa. Manter os dedos próximos ao botão encurta a distância entre cliques, e deixar o switch retornar por completo evita falhas de registro. Intercale séries curtas com descansos de 20 segundos para evoluir aos poucos sem sobrecarregar o punho. Se sua velocidade cair demais no meio de um teste de 10 segundos, comece um pouco mais controlado para sustentar os segundos finais.',
  },

  mouseTests: {
    title: 'Testes de mouse: botão direito e clique duplo',
    paragraphs: [
      'Como esta página captura o evento principal `click` do navegador dentro da área de teste, ela conta cliques do botão esquerdo e toques na tela. O botão direito abre o menu de contexto do navegador e não soma pontos, portanto não há modo de botão direito aqui; para testar velocidade no teclado, use nosso [contador de barra de espaço](tool:spacebar-counter).',
      'Durante o teste, o botão não aplica filtro de debounce nem pausa entre cliques, então cada evento padrão `click` soma um ao total. Se você usar a página como verificação rápida de clique duplo, um clique duplo conta como dois cliques e ajuda a perceber um switch gasto ou falhando.',
      'Touchpads e celulares respondem de forma diferente de mouses mecânicos por não terem mola física. Em celulares e tablets, a área usa `touch-manipulation` para bloquear o zoom por toque duplo e registrar toques rápidos sem atraso. Se suspeitar que o mouse está dando clique duplo sozinho, faça um teste calmo de 5 segundos contando dez cliques pausados em voz alta: se **Cliques** passar de dez, o problema aparece na hora sem instalar programa extra.',
    ],
  },

  vsClickCounter: {
    title: 'Teste de CPS vs contador de cliques',
    body: 'Um teste cronometrado mede sua velocidade em um tempo fixo de 1s, 5s, 10s ou 60s e trava sua nota final ao zerar, com nível e cartão para baixar. Se você prefere uma contagem livre sem relógio, com subtração, histórico de sessões e exportação para CSV, use nosso [contador de cliques online](tool:click-counter).',
  },

  faqTitle: 'Perguntas frequentes sobre o teste de CPS',
  faqs: [
    {
      question: 'O que significa CPS?',
      answer:
        'CPS significa cliques por segundo (clicks per second). Ele é calculado dividindo o total de cliques pelos segundos do teste, gerando uma taxa única comparável entre os modos de 1s, 5s, 10s e 60s.',
    },
    {
      question: 'Qual é um bom CPS?',
      answer:
        'Pelos dados do RapidTables e MouseAccuracy, atingir 7–8 CPS já é rápido clicando normalmente com um dedo. Chegar a 10 CPS ou mais é considerado avançado e costuma exigir prática com jitter, butterfly ou drag clicking.',
    },
    {
      question: 'Qual é a média de CPS?',
      answer:
        'Benchmarks publicados colocam a média comum em 5–7 CPS no RapidTables, 4–8 CPS com um dedo em 5 segundos no MouseAccuracy e cerca de 6.1–6.8 CPS entre modos no CPSTest.app. Em testes de 60 segundos a taxa tende a cair um pouco em relação a 1 segundo.',
    },
    {
      question: 'Quantos cliques por segundo uma pessoa consegue fazer?',
      answer:
        'Com clique normal de um dedo, a maioria fica entre 4 e 8 cliques por segundo. Quem domina butterfly ou jitter clicking passa de 10 CPS, e o RapidTables classifica butterfly rápido ou drag clicking em 14+ CPS.',
    },
    {
      question: 'O que é jitter clicking?',
      answer:
        'Jitter clicking é uma técnica em que você tensiona levemente o punho e o antebraço para gerar vibrações rápidas que pressionam o botão repetidamente. Ela pode aumentar sua nota acima do clique comum, mas faça pausas e pare se sentir cansaço no punho.',
    },
    {
      question: 'O teste de CPS funciona no celular?',
      answer:
        'Sim, a área de toque funciona em celulares e tablets com touch-manipulation para impedir o zoom durante toques rápidos. Seu melhor resultado por duração continua salvo no navegador móvel e funciona offline após a primeira visita.',
    },
    {
      question: 'Auto clicker funciona neste teste?',
      answer:
        'A área de teste conta todo evento click padrão do navegador e não possui filtro anticheat, então um auto clicker inflaria o total artificialmente. Usar auto clicker foge do objetivo de medir sua velocidade real e não recomendamos.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}
