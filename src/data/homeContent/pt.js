export const PT_HOME_CONTENT = {
  spaceKey: 'Espaço',
  intro:
    'Use este contador de números online grátis para somar, subtrair e acompanhar totais direto no navegador. Não exige cadastro, salva automaticamente no seu dispositivo e funciona offline após o primeiro acesso.',
  intentBefore: 'Toque em',
  intentMid1: 'ou pressione',
  intentMid2: 'para somar, pressione',
  intentMid3: 'para subtrair, ou vá para',
  intentLinkText: 'como usar',

  whatIs: {
    title: 'O que é um contador de números online?',
    paragraphs: [
      'Um contador de números é uma ferramenta digital que mantém um total atualizado a cada clique em um botão ou tecla. Em vez de contar de cabeça ou anotar no papel, você atualiza um número claro na tela com um único toque.',
      'Diferente de um contador manual mecânico que só soma de um em um e apaga com um pino, um contador digital dá controle completo. Você pode subtrair para corrigir erros, definir qualquer valor inicial, mudar o incremento e consultar o histórico da sessão.',
    ],
  },

  howTo: {
    title: 'Como usar o contador de números',
    lead: 'Usar este contador de números leva poucos segundos, pois todos os controles principais ficam no cartão acima. Siga estes passos para atualizar a contagem ou ajustar as opções:',
    steps: [
      {
        lead: 'Somar:',
        body: 'Clique no botão azul + ou pressione Espaço, ↑, →, + ou = para somar um passo.',
      },
      {
        lead: 'Subtrair:',
        body: 'Clique em − ou pressione ↓, ←, - ou _ para subtrair um passo.',
      },
      {
        lead: 'Definir um número inicial:',
        body: 'Clique no número exibido, digite qualquer inteiro e pressione Enter para ir direto a ele. Abra Configurações (ícone de engrenagem) e edite Valor inicial para definir qual número o botão Zerar restaura.',
      },
      {
        lead: 'Escolher o passo:',
        body: 'Selecione +1, +5, +10 ou +100 na barra de Passo, ou clique em + Outro para informar qualquer inteiro positivo.',
      },
      {
        lead: 'Definir uma meta:',
        body: 'Clique no botão Meta acima do número para escolher 33, 99, 100, 1000 ou um objetivo próprio. Abra Configurações para definir limite mínimo e máximo.',
      },
      {
        lead: 'Desfazer ou zerar:',
        body: 'Pressione U ou Ctrl+Z para desfazer até 50 alterações, Ctrl+Y para refazer, ou R (ou o botão Zerar) para voltar ao valor inicial.',
      },
    ],
  },

  shortcuts: {
    heading: 'Atalhos de teclado',
    colKey: 'Tecla',
    colAction: 'Ação',
    rows: [
      { keys: 'Espaço, ↑, →, +, =', action: 'Somar um passo' },
      { keys: '↓, ←, -, _', action: 'Subtrair um passo' },
      { keys: 'U ou Ctrl+Z (Cmd+Z)', action: 'Desfazer a última alteração (50 passos)' },
      { keys: 'Ctrl+Y ou Ctrl+Shift+Z', action: 'Refazer a alteração desfeita (50 passos)' },
      { keys: 'R', action: 'Zerar para o valor inicial' },
      { keys: 'F', action: 'Alternar tela cheia (Esc sai)' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Busca rápida de ferramentas' },
    ],
    note: 'Os atalhos ficam pausados automaticamente quando você digita em um campo ou abre uma janela.',
  },

  countUpDown: {
    title: 'Somar, subtrair e zerar',
    lead: 'Cada tarefa segue um ritmo próprio, por isso você pode ajustar o passo e o comportamento de reinício direto na página. Confirmar antes de zerar fica ativado por padrão em Configurações para evitar cliques acidentais, e pode ser desativado para zerar na hora.',
    boxes: [
      {
        title: 'Definir um valor inicial',
        body: 'Um contador numérico não deve prender você ao zero. Clicar no número grande permite pular para qualquer inteiro no meio da contagem, enquanto Valor inicial em Configurações define o valor restaurado ao Zerar. Isso ajuda a retomar um estoque em 250 ou fazer contagem regressiva a partir de 50.',
      },
      {
        title: 'Passos personalizados: +1, +5, +10, +100',
        body: 'Ajustar o incremento acelera a contagem de lotes quando os itens chegam em caixas. Por exemplo, se cada caixa do estoque tem 10 unidades, escolha +10 na barra inferior para avançar de 10 em 10 (10, 20, 30, 40). Para pacotes de 12 ou 24, clique em + Outro e digite qualquer inteiro a partir de 1.',
      },
      {
        title: 'Alertas de meta',
        body: 'Ativar uma meta mostra uma barra de progresso abaixo do número com mínimo, porcentagem concluída e objetivo. Ao atingir o alvo, a contagem trava e dispara um destaque verde, confete, som de aviso (se o áudio estiver ligado), vibração no celular e leitura por voz se o recurso estiver ativo.',
      },
    ],
  },

  features: {
    title: 'Recursos do contador digital',
    lead: 'Além de somar e subtrair, este contador gratuito reúne organização, histórico e opções de exibição em uma única tela leve.',
    multi: {
      title: 'Vários contadores salvos',
      beforeLink:
        'Clique em Contadores no canto superior para criar listas com nome ou carregar modelos prontos (água, treino, caixas de estoque, leitura ou tasbih). Você pode renomear, duplicar, buscar, reordenar e alternar entre listas salvas quando quiser. Para acompanhar de 2 a 12 totais lado a lado com soma geral ao vivo, abra nosso',
      linkText: 'contador múltiplo em grade',
      afterLink: '.',
    },
    history: {
      title: 'Histórico, marcadores e exportação',
      bullets: [
        {
          lead: 'Registro e estatísticas:',
          body: 'Abra Histórico para ver até 500 registros, pico máximo, variação líquida, total de ações e ritmo ativo (contagens por minuto).',
        },
        {
          lead: 'Gráficos e marcadores:',
          body: 'Veja o mapa de calor de 24 horas, gráficos de 7 dias ou 4 semanas e fixe notas com data e hora (como Lote #2).',
        },
        {
          lead: 'Exportar e compartilhar:',
          body: 'Baixe relatórios em CSV, Excel (.xls) ou PDF para impressão no Histórico, salve um cartão PNG ou link em Compartilhar, ou faça backup de todos os contadores em JSON dentro de Contadores.',
        },
      ],
    },
    autosave: {
      title: 'Salvamento automático e uso offline',
      beforeCode: 'Este site salva seus contadores, ajustes, histórico de desfazer e registros no',
      afterCode:
        'do navegador e sincroniza entre abas abertas no mesmo navegador. Nada vai para uma conta na nuvem, mantendo seus números preservados ao recarregar a página. Como os dados ficam no armazenamento do navegador, eles são apagados ao fechar uma janela anônima ou limpar os dados do site; após a primeira visita, o cache offline do navegador mantém a ferramenta disponível sem internet.',
    },
    display: {
      title: 'Tela cheia, som e modo escuro',
      bullets: [
        {
          lead: 'Modo toque em tela cheia:',
          body: 'Pressione F para expandir o contador digital e toque em qualquer ponto da área central para somar.',
        },
        {
          lead: 'Som, leitura e voz:',
          body: 'Ative quatro opções de som sintético (Suave, Mecânico, Madeira, Digital), leitura do número em voz alta, vibração no celular ou comandos de voz em navegadores compatíveis.',
        },
        {
          lead: 'Temas, tela ativa e incorporação:',
          body: 'Alterne entre modo claro e escuro, escolha entre 10 temas ou cores personalizadas, mude o tamanho dos números (P a XG ou Auto), ligue Manter tela ativa ou copie um código iframe em Incorporar.',
        },
      ],
    },
  },

  useCases: {
    title: 'O que você pode contar com este contador?',
    lead: 'Contador de números ideal para quase qualquer rotina em que um total rápido supera anotações em papel. Seja no computador ou no celular, escolher a ferramenta certa mantém seus números precisos.',
    colUse: 'Uso',
    colExample: 'Exemplo',
    colTool: 'Melhor ferramenta aqui',
    rows: [
      {
        use: 'Conferência de estoque',
        example: 'Contar caixas de +5 ou +10 com notas fixadas e exportação CSV',
        tool: 'Esta página',
        isThisPage: true,
      },
      {
        use: 'Estudo e leitura',
        example: 'Marcar páginas lidas, cartões de revisão ou exercícios resolvidos',
        tool: 'Esta página',
        isThisPage: true,
      },
      {
        use: 'Lotação em entradas',
        example: 'Registrar entradas e saídas conforme a capacidade do ambiente',
        tool: 'Contador de Pessoas',
        isThisPage: false,
      },
      {
        use: 'Jogos e partidas',
        example: 'Acompanhar pontos por equipe lado a lado (+1, +2, +3)',
        tool: 'Placar Online',
        isThisPage: false,
      },
      {
        use: 'Intervalos cronometrados',
        example: 'Somar automaticamente em ritmo fixo sem precisar tocar',
        tool: 'Contador Automático',
        isThisPage: false,
      },
      {
        use: 'Séries de treino',
        example: 'Contar repetições e séries com temporizador de descanso',
        tool: 'Contador de Repetições',
        isThisPage: false,
      },
    ],
  },

  comparison: {
    title: 'Contador de números vs contador manual físico',
    beforeLink:
      'Um contador no navegador troca o botão físico de mola por desfazer, passos personalizados e registros salvos. Se você prefere uma área de toque gigante com abas rápidas, teste nosso',
    linkText: 'contador manual online',
    afterLink: '.',
    colFeature: 'Recurso',
    colOnline: 'Contador online',
    colHandheld: 'Contador manual físico',
    rows: [
      {
        feature: 'Somar e subtrair',
        online: 'Somar, subtrair, números negativos, desfazer e refazer (50 passos)',
        handheld: 'Apenas soma +1; sem desfazer',
      },
      {
        feature: 'Passos personalizados',
        online: '+1, +5, +10, +100 ou qualquer inteiro positivo',
        handheld: 'Fixo em +1 por clique',
      },
      {
        feature: 'Vários totais',
        online: 'Nomeie, busque e alterne entre várias listas salvas',
        handheld: 'Um aparelho físico por total',
      },
      {
        feature: 'Alertas de meta',
        online: 'Barra de progresso, destaque visual, confete, som e vibração',
        handheld: 'Nenhum',
      },
      {
        feature: 'Histórico e exportação',
        online: 'Registro de 500 itens, notas, gráficos, CSV, Excel, PDF e JSON',
        handheld: 'Nenhum (zerar apaga tudo)',
      },
      {
        feature: 'Equipamento',
        online: 'Qualquer celular, tablet ou computador; funciona offline',
        handheld: 'Sem bateria; mola mecânica',
      },
    ],
  },

  whichCounter: {
    title: 'Qual contador escolher?',
    lead: 'Escolha a ferramenta que melhor combina com o modo como seus números mudam.',
    colNeed: 'Necessidade',
    colTool: 'Ferramenta',
    rows: [
      {
        need: 'Contagem manual para cima ou para baixo com passos, metas, histórico e exportação',
        tool: 'Esta página',
        isThisPage: true,
      },
      {
        need: 'Contagem automática sem usar as mãos em intervalos de 0,1 s a 60 s',
        tool: 'Contador Automático (lista abaixo)',
        isThisPage: false,
      },
      {
        need: 'Contagem regressiva de um tempo definido com alarme',
        tool: 'Temporizador (lista abaixo)',
        isThisPage: false,
      },
      {
        need: 'Contar cliques do mouse ou toques com velocidade CPS ao vivo',
        tool: 'Contador de Cliques (lista abaixo)',
        isThisPage: false,
      },
    ],
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'O que é um contador de números?',
      answer:
        'É uma ferramenta digital que mantém um total acumulado conforme você soma ou subtrai valores com cliques ou teclas. Ela substitui marcações em papel por atualizações imediatas, passos personalizados, desfazer e registros exportáveis.',
    },
    {
      question: 'Qual é o melhor contador para usar online?',
      answer:
        'A melhor opção depende da sua tarefa. Para contagem manual flexível com passos próprios, metas, listas salvas e exportação em CSV ou JSON, esta página roda grátis e sem cadastro; para placares, controle de entrada ou intervalos automáticos, escolha uma ferramenta dedicada abaixo.',
    },
    {
      question: 'Quantos contadores posso usar ao mesmo tempo?',
      answer:
        'No menu Contadores desta página você pode criar e alternar quantos contadores separados couberem no armazenamento do navegador (a restauração JSON importa até 100 contadores por vez). Para ver e tocar de 2 a 12 totais lado a lado na mesma tela, abra o Contador Múltiplo.',
    },
    {
      question: 'Minha contagem fica salva se eu fechar o navegador?',
      answer:
        'Sim, seus totais, configurações e registros são salvos automaticamente no localStorage do navegador e continuam lá quando você recarrega ou reabre o mesmo navegador. Os dados não sincronizam entre dispositivos e são apagados ao fechar uma janela anônima ou limpar os dados do site.',
    },
    {
      question: 'O contador funciona offline?',
      answer:
        'Sim, após o primeiro carregamento em um navegador com suporte a cache offline. Como a interface, os sons sintetizados, o armazenamento local e as exportações em CSV, Excel e JSON rodam no seu dispositivo, a contagem continua sem internet.',
    },
    {
      question: 'Posso contar para baixo ou abaixo de zero?',
      answer:
        'Sim, clique em − ou pressione a seta para baixo para subtrair o passo quando quiser. Sem limites ativados os números descem abaixo de zero livremente, e com Meta e limites ativado você também pode configurar um mínimo negativo em Configurações.',
    },
    {
      question: 'Existe um número máximo que posso contar?',
      answer:
        'Com os limites desativados não há teto fixo, e os inteiros padrão do JavaScript mantêm precisão exata até 9.007.199.254.740.991 com ajuste automático do tamanho da fonte. Quando uma meta máxima está ativa, a contagem para no valor definido.',
    },
    {
      question: 'Esta página é um contador interativo ou um contador animado para sites?',
      answer:
        'Esta página é um contador de números manual feito para somar e subtrair direto no navegador, não um painel animado de estatísticas. Se quiser colocar um contador clicável no seu site ou blog, clique no botão Incorporar acima do contador para copiar um código iframe.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

