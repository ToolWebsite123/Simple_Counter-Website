// Portuguese (Brazil) content for /pt/score-counter.
// Main search term (verified via Google Autocomplete pt-BR/br): "placar online".

export const SCORE_PT = {
  intro:
    'Use este placar online grátis (contador de pontos no navegador) para acompanhar partidas, rodadas e tempo de jogo em qualquer celular, tablet ou computador. Ele dispensa cadastro, salva o placar atual automaticamente no dispositivo e funciona offline após a primeira visita.',
  intent:
    'Nomeie os times, escolha um padrão de pontos e toque em **+1**, **+2** ou **+3** para atualizar cada placar, ou vá direto para [como usar](#how-to-use-the-score-counter).',

  whatIs: {
    title: 'O que é um placar online?',
    paragraphs: [
      'Um placar online é um contador digital que mantém a pontuação instantânea de dois ou mais jogadores ou equipes em uma tela clara. Em vez de rabiscar papel solto durante o jogo, cada toque atualiza dígitos gigantes com cores distintas que todos na sala leem à distância.',
      'Seja em um jogo amistoso, gincana escolar ou noite de jogos, marcar pontos no navegador elimina erros de soma. Recursos integrados como desfazer, trocar lados e selo automático de liderança mantêm a partida fluindo sem pausa.',
    ],
  },

  howTo: {
    title: 'Como usar o placar online',
    lead: 'Todos os controles para acompanhar a partida estão na barra superior e nos cartões dos times:',
    steps: [
      '**Nomeie os times e escolha cores:** Clique em **Casa** ou **Visitante** para digitar nomes personalizados e toque no seletor de cor ao lado de cada nome para combinar com uniformes ou peças.',
      '**Adicione mais times:** Clique em **+ Adicionar time** na barra superior para acompanhar até 6 equipes na mesma tela, ou clique em **✕** nos cartões extras para removê-los (mínimo de 2 times).',
      '**Escolha um padrão de pontos:** Selecione **Basquete (+1/+2/+3)**, **Críquete (+1/+4/+6)** ou **Vôlei / Raquete (+1/+5/+10)** na linha de pontos.',
      '**Some ou retire pontos:** Toque nos botões coloridos **+** para marcar pontos ou em **−1** para retirar um ponto (os pontos param em zero e nunca ficam negativos).',
      '**Controle rodadas e relógio:** Use **Rodada − / +** para avançar sets, quartos ou tempos, e clique em **Relógio** para iniciar ou **Pausar** o marcador `MM:SS` (clique em **↺** para zerar só o relógio).',
      '**Desfaça ou troque de lado:** Clique em **Desfazer** para reverter até 30 alterações recentes de pontos, ou clique em **Trocar lados** para inverter a ordem dos cartões na mudança de quadra.',
      '**Silencie ou zere:** Alterne o ícone de alto-falante para o som de clique e clique em **Zerar** para confirmar e limpar todos os pontos, o relógio e a rodada de volta para `1`.',
    ],
  },

  features: {
    title: 'Recursos do placar digital gratuito',
    lead: 'Todos os recursos rodam direto no navegador com gravação automática em {{localStorage}}:',
    colFeature: 'Recurso',
    colDoes: 'O que faz',
    rows: [
      {
        feature: 'Cartões de 2 a 6 times',
        does: 'Começa com Casa e Visitante; adicione até 6 times com nomes e cores próprias',
      },
      {
        feature: 'Selo de liderança',
        does: 'Destaca automaticamente com ★ Liderando quando um time está isolado na frente',
      },
      {
        feature: 'Três padrões de pontos',
        does: 'Alterna instantaneamente entre botões +1/+2/+3, +1/+4/+6 e +1/+5/+10',
      },
      {
        feature: 'Desfazer até 30 passos',
        does: 'Reverte toques recentes em qualquer time sem apagar o restante do placar',
      },
      {
        feature: 'Trocar lados',
        does: 'Inverte a ordem dos cartões no intervalo ou entre sets',
      },
      {
        feature: 'Rodada e relógio de jogo',
        does: 'Acompanha a rodada (a partir de 1) mais um relógio progressivo MM:SS',
      },
      {
        feature: 'Som e salvamento local',
        does: 'Clique sonoro opcional, vibração no celular, salvamento local e uso offline',
      },
    ],
  },

  presets: {
    title: 'Padrões de pontos para cada esporte',
    lead: 'Placar online com padrões prontos muda os valores dos botões em todos os cartões de uma vez para você pontuar sem clicar `+1` várias vezes. Trocar de padrão nunca apaga os pontos atuais, facilitando ajustar no meio do jogo se houver rodadas bônus.',
    colPreset: 'Padrão',
    colButtons: 'Botões',
    colGoodFor: 'Ideal para',
    rows: [
      {
        preset: 'Basquete',
        buttons: '−1, +1, +2, +3',
        goodFor: 'Lances livres, cestas de dois, bolas de três e jogos recreativos',
      },
      {
        preset: 'Críquete',
        buttons: '−1, +1, +4, +6',
        goodFor: 'Corridas simples, quatro e seis em partidas amistosas ou de clube',
      },
      {
        preset: 'Vôlei / Raquete',
        buttons: '−1, +1, +5, +10',
        goodFor: 'Pontos corridos, rodadas bônus, jogos de mesa e quizzes',
      },
    ],
    closingParagraphs: [
      'Use o padrão inicial para basquete, ou mude para `+1/+5/+10` em jogos de vôlei (acompanhando sets até 25 pontos), beach tennis, badminton ou pebolim usando `+1` por ponto e o campo **Rodada** para os sets.',
      'No basquete, **+1**, **+2** e **+3** cobrem lances livres, bandejas e arremessos de fora enquanto **Rodada** registra quartos ou tempos. Em **Críquete (+1/+4/+6)** você marca corridas rápidas com um toque, e em esportes de set como vôlei, badminton ou tênis de mesa manter **+1** à mão enquanto avança **Rodada** ao fim de cada set deixa tudo legível do outro lado da quadra.',
    ],
  },

  boardGames: {
    title: 'Marcando pontos em jogos de tabuleiro e quizzes',
    lead: 'Além das quadras, o marcador funciona perfeitamente na sala de casa ou em sala de aula sempre que todos precisam enxergar a pontuação. Se o jogo reunir de 7 a 12 jogadores com soma geral e exportação em CSV, use nosso [contador múltiplo](tool:multi-counter):',
    items: [
      '**Quizzes e gincanas:** Acompanhe até 6 equipes lado a lado com botões de +1, +5 ou +10 para perguntas bônus.',
      '**Jogos de tabuleiro e cartas:** Mantenha a conta limpa no dominó, truco, Catan ou Scrabble sem passar caderno de mão em mão.',
      '**Desafios em sala de aula:** Projete os números grandes em cores diferentes para que cada turma veja o total na hora.',
      '**Jogos ao ar livre:** Marque partidas no quintal ou parque direto do celular com retorno tátil a cada toque.',
      '**Torneios entre amigos:** Use **Trocar lados** e **Rodada** para controlar chaves e turnos com clareza.',
    ],
    closingParagraphs: [
      'Definir nomes personalizados e cores bem distintas ajuda todos a lerem a tela de longe sem perguntar qual coluna é a sua. Em noites de cartas ou quizzes com várias mãos, avance **Rodada** ao final de cada etapa para mostrar o andamento do jogo. Se marcar ponto para o time errado por engano, **Desfazer** volta até 30 toques sem mexer nos demais, e tudo fica salvo no navegador até você confirmar **Zerar**.',
      'Para acompanhar uma única contagem individual com passos personalizados e histórico com horário em vez de times disputando, experimente nosso [contador manual online](tool:tally-counter).',
    ],
  },

  vsPaper: {
    title: 'Placar online vs folha de papel',
    lead: 'Compare um marcador digital com papel e caneta antes da sua próxima partida ou noite de jogos:',
    colFeature: 'Critério',
    colOnline: 'Placar online',
    colPaper: 'Folha de papel',
    rows: [
      {
        feature: 'Visibilidade',
        online: 'Números gigantes coloridos visíveis da sala toda',
        paper: 'Letra pequena legível apenas de perto',
      },
      {
        feature: 'Cálculo',
        online: 'Somas automáticas com selo ★ Liderando',
        paper: 'Soma manual sujeita a erros de conta',
      },
      {
        feature: 'Correções',
        online: 'Um toque em −1 e Desfazer até 30 passos',
        paper: 'Rasuras e anotações confusas',
      },
      {
        feature: 'Tempo',
        online: 'Relógio progressivo MM:SS embutido',
        paper: 'Exige cronômetro ou celular à parte',
      },
      {
        feature: 'Praticidade',
        online: 'Grátis em qualquer navegador e funciona offline',
        paper: 'Precisa de papel, prancheta e caneta',
      },
    ],
    closing:
      'Se a partida exigir contagem regressiva fixa com alarme no fim do tempo em vez de relógio progressivo, abra o **Temporizador** (listado abaixo).',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'Posso adicionar mais de dois times?',
      answer:
        'Sim, clique em + Adicionar time na barra superior para exibir até 6 equipes na mesma tela. Cada equipe ganha nome editável, seletor de cor próprio e botão de remover (✕) quando houver mais de dois times ativos.',
    },
    {
      question: 'Para quais esportes o placar funciona?',
      answer:
        'Funciona para basquete, críquete, vôlei, beach tennis, badminton, tênis de mesa, futebol, pebolim e jogos de tabuleiro ou quizzes. Escolha o padrão (+1/+2/+3, +1/+4/+6 ou +1/+5/+10) que combina com as regras e acompanhe sets ou tempos em Rodada.',
    },
    {
      question: 'O que os padrões de pontos fazem?',
      answer:
        'Os três botões de Pontos mudam os três botões coloridos de soma em todos os cartões (+1/+2/+3, +1/+4/+6 ou +1/+5/+10), mantendo −1 sempre disponível. Trocar de padrão atualiza os botões imediatamente sem zerar o placar atual.',
    },
    {
      question: 'Como marcar pontos no tênis?',
      answer:
        'No tênis cada game avança de 0 para 15, 30, 40 e game; um empate em 40–40 (iguais ou deuce) exige vencer dois pontos seguidos (vantagem e game). Como esta ferramenta não tem um padrão exclusivo de tênis, toque +1 para cada ponto vencido e use Rodada para contar os games concluídos.',
    },
    {
      question: 'Como corrijo um ponto marcado errado?',
      answer:
        'Clique em Desfazer na barra superior para reverter até 30 alterações recentes na ordem, ou toque em −1 direto no cartão do time para tirar um ponto. A pontuação para em zero e nunca fica negativa.',
    },
    {
      question: 'O relógio conta para frente ou para trás?',
      answer:
        'O relógio de jogo integrado conta para frente a partir de 00:00 no formato MM:SS como um cronômetro. Clique em Relógio para iniciar, Pausar para segurar o tempo e ↺ para zerar somente o relógio sem apagar os pontos.',
    },
    {
      question: 'Posso trocar os lados dos times?',
      answer:
        'Sim, clique em Trocar lados na barra superior para inverter a ordem dos cartões da esquerda para a direita. A troca move o nome, a cor e a pontuação atual de cada time sem alterar nenhum valor.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

