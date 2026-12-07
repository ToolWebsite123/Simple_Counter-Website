// Portuguese (Brazil) content for /pt/multi-counter.
// Main search term (verified via Google Autocomplete pt-BR): "contador múltiplo".

export const MULTI_PT = {
  intro:
    'Use este contador múltiplo online grátis para acompanhar de 2 a 12 totais lado a lado em uma única tela com um Total geral ao vivo. Gerencie vários contadores no navegador sem cadastro, com salvamento local automático e uso offline após a primeira visita.',
  intent:
    'Clique em **+ Adicionar** para cada item e toque em **+** ou **−** no cartão dele para contar rápido em paralelo, ou vá direto para [como usar](#how-to-use-the-multi-counter).',

  whatIs: {
    title: 'O que é um contador múltiplo?',
    paragraphs: [
      'Um contador múltiplo reúne vários cartões de contagem independentes em uma tela compartilhada para que você nunca precise alternar entre abas ao acompanhar categorias diferentes. Em vez de carregar vários contadores manuais, ele mantém todos os números visíveis juntos.',
      'Ele funciona como uma ferramenta prática para contar vários itens ao mesmo tempo, como códigos de estoque, tipos de veículos, respostas de pesquisas ou equipes em sala de aula. Cada cartão atualiza sua própria barra de porcentagem e soma automaticamente no total combinado.',
    ],
  },

  howTo: {
    title: 'Como usar o contador múltiplo',
    lead: 'Esta grade já abre com quatro cartões prontos (`Item A` até `Item D`) para você começar a contar em segundos:',
    steps: [
      '**Adicione ou remova cartões:** clique em **+ Adicionar** no canto superior direito para expandir até 12 contadores, ou em **✕** em qualquer cartão para removê-lo (pelo menos 2 permanecem visíveis).',
      '**Renomeie e escolha cores:** clique no título de qualquer cartão para digitar um nome personalizado e use o seletor de cor ao lado para atribuir uma cor distinta.',
      '**Escolha o passo de cada cartão:** toque em `+1`, `+5` ou `+10` dentro do cartão para que cada categoria avance no próprio ritmo.',
      '**Toque para somar ou subtrair:** clique no botão colorido **+** para somar um passo, em **−** para subtrair (números negativos são aceitos) ou em **0** para zerar apenas aquele cartão.',
      '**Ordene e acompanhe os totais:** alterne entre **Ordem**, **Maior** e **A–Z** enquanto observa o **Total geral** e a barra de **% do total** de cada cartão.',
      '**Exporte ou zere:** clique em **CSV** para baixar uma planilha com cada cartão e o Total geral, ou em **Zerar tudo** para colocar todos os cartões em zero de uma vez.',
    ],
  },

  features: {
    title: 'Recursos do contador em grade',
    lead: 'Todos os controles deste contador múltiplo online funcionam localmente no seu navegador sem limites pagos:',
    colFeature: 'Recurso',
    colDoes: 'O que faz',
    rows: [
      {
        feature: 'De 2 a 12 cartões',
        does: 'Começa com 4 cartões; adicione até 12 ou reduza até 2',
      },
      {
        feature: 'Total geral ao vivo',
        does: 'Soma automaticamente todos os cartões ativos no topo',
      },
      {
        feature: 'Barra de % do total',
        does: 'Exibe a porcentagem arredondada e a barra colorida de cada cartão',
      },
      {
        feature: 'Passos por cartão',
        does: 'Botões independentes de +1, +5 ou +10 em cada cartão',
      },
      {
        feature: 'Cores personalizadas',
        does: 'O seletor define a borda superior, o número e o botão do cartão',
      },
      {
        feature: 'Ordenação',
        does: 'Alterna entre Ordem de criação, Maior valor primeiro ou A–Z por nome',
      },
      {
        feature: 'Som e vibração',
        does: 'Ative ou silencie o som dos cliques; vibração leve no celular ao tocar',
      },
      {
        feature: 'Salvamento e CSV',
        does: 'Salva o painel no localStorage e exporta CSV com participação e Total geral',
      },
    ],
    closing:
      'Cada cartão opera de forma independente dentro da grade, permitindo zerar apenas uma categoria com o botão `0` sem mexer nas demais. Alternar entre **Ordem**, **Maior** e **A–Z** reorganiza a tela na hora sem alterar seus valores ou cores. Como todos os cartões e preferências ficam gravados no {{localStorage}} do navegador, recarregar a aba ou trabalhar offline mantém todo o painel intacto.',
  },

  examples: {
    title: 'Contadores duplos, triplos ou de 12 cartões: exemplos',
    lead: 'Ajuste a grade de 2 até 12 contadores conforme a quantidade de categorias que você acompanha de uma vez. Ver tudo lado a lado dispensa trocar de aba e mostra a divisão percentual imediatamente. Para alertas dedicados de lotação de ambientes em vez de uma grade geral, use o nosso [contador de pessoas](tool:people-counter):',
    colSetup: 'Configuração',
    colExample: 'Exemplo',
    colCounters: 'Contadores',
    rows: [
      {
        setup: 'Contador duplo (2)',
        example: 'Enquete Sim contra Não, ou checagem de fluxo em duas entradas',
        counters: '2 contadores',
      },
      {
        setup: 'Contador triplo (3)',
        example: 'Carros, bicicletas e ônibus passando por um cruzamento',
        counters: '3 contadores',
      },
      {
        setup: 'Grade de quatro (4)',
        example: 'Quatro tamanhos de produto (P, M, G, GG) em uma conferência de estoque',
        counters: '4 contadores',
      },
      {
        setup: 'De seis a doze (6–12)',
        example: 'Prateleiras de inventário, visitantes em estandes ou opções de pesquisa',
        counters: '6–12 contadores',
      },
    ],
    closing:
      'Equipes de eventos costumam começar com 2 contadores para entradas divididas, enquanto pesquisadores de campo ampliam para 6 ou 10 cartões para registrar observações, tipos de veículos ou respostas em um só tablet. Definir uma cor e um passo próprios para cada cartão reduz erros ao tocar rápido em paralelo. Se você precisa de um placar esportivo dedicado com botões `+1`, `+2`, `+3` e rodadas, abra o nosso [contador de pontos](tool:score-counter).',
  },

  vsSeparate: {
    title: 'Grade múltipla versus contadores separados',
    lead: 'Contador múltiplo em grade mantém cada categoria visível ao mesmo tempo sem alternar entre abas, enquanto ferramentas de cartão único dedicam a tela inteira a um botão grande com histórico e metas.',
    colFeature: 'Recurso',
    colGrid: 'Grade múltipla',
    colTabs: 'Abas separadas',
    rows: [
      {
        feature: 'Visibilidade',
        grid: 'De 2 a 12 totais visíveis ao mesmo tempo',
        tabs: 'Uma grande área de toque por aba',
      },
      {
        feature: 'Soma combinada',
        grid: 'Total geral ao vivo e barras de %',
        tabs: 'Totais individuais por aba',
      },
      {
        feature: 'Opções de passo',
        grid: '+1, +5, +10 por cartão',
        tabs: '+1, +5, +10, +100 ou personalizado',
      },
      {
        feature: 'Exportação',
        grid: 'CSV em um clique de todos os cartões',
        tabs: 'Histórico de 500 registros, gráficos e CSV/Excel/PDF/JSON',
      },
    ],
    closing:
      'Quando você precisar apenas de uma grande área de toque com metas, desfazer e histórico detalhado, abra o **Contador Manual** na lista abaixo.',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'O que é um contador múltiplo?',
      answer:
        'É uma grade no navegador que exibe de 2 a 12 cartões de contagem independentes na mesma tela ao mesmo tempo. Ele soma todos os cartões em um Total geral ao vivo e calcula automaticamente a porcentagem de cada categoria.',
    },
    {
      question: 'Posso dar uma cor própria para cada contador?',
      answer:
        'Sim, clique no quadrado de cor no canto superior direito de qualquer cartão para escolher a tonalidade desejada. A cor atualiza a borda superior, o número, a barra de progresso e o botão de soma, ficando salva no navegador.',
    },
    {
      question: 'O que a porcentagem do total mostra?',
      answer:
        'Cada cartão divide seu valor pelo Total geral ao vivo para exibir sua participação arredondada junto com uma barra visual. Quando o Total geral é zero, todos os cartões mostram 0%.',
    },
    {
      question: 'Posso ordenar meus contadores?',
      answer:
        'Sim, use o seletor no topo para exibir os cartões em Ordem de criação, por Maior contagem primeiro ou em ordem alfabética A–Z. Mudar a ordenação nunca zera seus valores e memoriza a sua preferência.',
    },
    {
      question: 'Posso exportar todos os contadores para uma planilha?',
      answer:
        'Sim, clique em CSV na barra superior para baixar um arquivo .csv com o nome, valor, passo e porcentagem de cada contador mais a linha de Total geral. O arquivo abre diretamente no Excel ou no Google Planilhas.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

