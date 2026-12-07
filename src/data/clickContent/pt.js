// Portuguese (Brazil) article for /pt/click-counter. Mirrors the English ClickContent structure.
export const CLICK_PT = {
  intro:
    'Use este contador de cliques online grátis para registrar cada clique do mouse, toque no touchpad ou toque na tela direto no navegador. Não exige cadastro, salva o total atual e as sessões recentes no seu dispositivo e funciona offline após a primeira visita.',
  intent:
    'Clique em qualquer ponto da área ou pressione <kbd>Espaço</kbd> para somar um clique por vez, aperte **− 1** para subtrair um, ou vá direto para [como usar](#how-to-use-the-click-counter).',

  whatIs: {
    title: 'O que é um contador de cliques?',
    paragraphs: [
      'Um contador de cliques é uma ferramenta simples de navegador que adiciona um ao total a cada clique do mouse, toque na tela ou tecla pressionada. Em vez de manter a contagem de cabeça, ele atualiza um número grande na tela com efeito visual de onda a cada clique.',
      'Os contadores manuais tradicionais exigem comprar um aparelho mecânico de mola e exibem apenas um número por vez. Já a ferramenta no navegador abre em qualquer celular, tablet ou computador, corrige cliques acidentais com **− 1**, guarda sessões anteriores localmente e exporta tudo para CSV.',
    ],
  },

  howTo: {
    title: 'Como usar o contador de cliques',
    lead: 'Tudo o que você precisa para contar cliques online está no painel acima, pronto para começar na hora:',
    steps: [
      '**Clique ou pressione Espaço:** Clique em qualquer lugar dentro da caixa pontilhada grande, ou aperte <kbd>Espaço</kbd> ou <kbd>↑</kbd> no teclado, para somar um clique.',
      '**Subtraia com − 1:** Clique no botão **− 1** abaixo da área de cliques para remover um toque por engano (o total para em zero e nunca fica negativo).',
      '**Acompanhe as métricas ao vivo:** Veja **CPS atual**, **CPS máximo**, **CPS médio** e o **Gráfico** em tempo real acima da caixa atualizarem automaticamente enquanto você conta.',
      '**Ligue ou silencie o som:** Clique em **Som de clique** para alternar entre o clique mecânico sintetizado e o modo **Sem som** (sua preferência fica salva automaticamente).',
      '**Zere, salve e exporte:** Clique em **Zerar e salvar (R)** para arquivar a sessão concluída na lista (até 30 sessões) e voltar o contador para zero, ou clique em **Exportar CSV** para baixar a sessão atual e as salvas.',
    ],
  },

  shortcuts: {
    heading: 'Atalhos de teclado',
    lead: 'Usar o teclado transforma esta página em um contador rápido sem precisar encostar no mouse:',
    colKey: 'Tecla',
    colAction: 'Ação',
    rows: [
      { keys: 'Espaço', action: 'Somar +1 clique ao total' },
      { keys: '↑ (Seta para cima)', action: 'Somar +1 clique ao total' },
      { keys: 'R', action: 'Zerar e salvar a sessão atual' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Buscar ferramentas em todo o site' },
    ],
    note: 'Os atalhos de teclado pausam automaticamente sempre que o cursor está dentro de um campo de texto.',
  },

  features: {
    title: 'Recursos do contador de cliques',
    lead: 'Esta ferramenta foca em entrada rápida e limpa para que cada clique seja registrado com precisão:',
    bigArea: {
      title: 'Área ampla de cliques e toques',
      body: 'O palco principal é uma grande zona pontilhada feita para mouse, touchpad e telas sensíveis ao toque. Em celulares e tablets funciona como contador de toques fluido com estilo `touch-manipulation` que evita o zoom por toque duplo ao tocar rápido, exibindo uma onda visual e uma vibração breve.',
    },
    liveStats: {
      title: 'Estatísticas de cliques ao vivo',
      body: 'Quatro cartões ficam acima da área de cliques: **CPS atual** (cliques no último segundo), **CPS máximo** (maior rajada em 1 segundo), **CPS médio** (total de cliques dividido pelo tempo da sessão) e um **Gráfico** animado atualizado quatro vezes por segundo sem interromper sua contagem.',
    },
    sound: {
      title: 'Som de clique',
      body: 'Cada clique gera um som mecânico nítido localmente pela Web Audio API do navegador, sem baixar arquivos de áudio e funcionando offline. Clique em **Som de clique** a qualquer momento para alternar com o modo **Sem som**.',
    },
    saveExport: {
      title: 'Zerar e salvar e exportação CSV',
      bullets: [
        '**Salvamento local automático:** Seu total ativo, CPS máximo, ajuste de som e até 30 sessões salvas ficam armazenados automaticamente no {{localStorage}} do navegador para que recarregar não apague o progresso (limpar dados do site ou fechar janela anônima apaga o armazenamento local).',
        '**Arquivo de sessões em um clique:** Apertar **Zerar e salvar (R)** registra qualquer contagem acima de zero com CPS máximo, CPS médio e horário em **Sessões salvas**, onde você também pode clicar em **Limpar histórico**.',
        '**Download em CSV:** Clicar em **Exportar CSV** baixa um arquivo `.csv` em UTF-8 (`Session`, `Total Clicks`, `Peak CPS`, `Avg CPS`, `Timestamp`) pronto para abrir no Excel ou Planilhas Google.',
      ],
    },
  },

  vsCps: {
    title: 'Contador de cliques vs teste de velocidade CPS',
    lead: 'Contador de cliques e teste de CPS atendem necessidades diferentes: aqui o foco é manter um total acumulado exato pelo tempo que você quiser, sem correr contra um relógio curto. Embora o CPS ao vivo apareça como referência acima da caixa, esta página não tem cronômetro nem ranking; para um desafio cronometrado, abra nosso [teste de CPS cronometrado](tool:cps-test).',
    colQuestion: 'Ponto',
    colTool: 'Esta ferramenta',
    colCps: 'Teste de CPS',
    rows: [
      {
        question: 'Objetivo',
        tool: 'Manter um total aberto e preciso',
        cps: 'Medir o ritmo de cliques em um tempo fixo',
      },
      {
        question: 'Temporizador',
        tool: 'Nenhum (continua até clicar em Zerar e salvar)',
        cps: 'Modos fixos de contagem regressiva (1s, 5s, 10s, 60s)',
      },
      {
        question: 'Resultado',
        tool: 'Total de cliques, lista de sessões salvas e exportação CSV',
        cps: 'CPS final, classificação de velocidade e cartão de resultado',
      },
      {
        question: 'Ideal para',
        tool: 'Contar eventos, conferências, votos e tarefas repetidas',
        cps: 'Testar velocidade de clique com tempo marcado',
      },
    ],
  },

  types: {
    title: 'Tipos de contadores: mouse, botão na tela e manual',
    lead: 'Cada tarefa de contagem combina melhor com mouse, botão na tela, tecla do teclado ou contador manual físico. Esta página aceita cliques de mouse, toques e teclado em uma só área grande, enquanto nosso [contador manual online](tool:tally-counter) traz múltiplas abas nomeadas e incrementos personalizados quando necessário.',
    colType: 'Tipo',
    colHow: 'Como conta',
    colBest: 'Melhor para',
    rows: [
      {
        type: 'Mouse',
        how: 'Clique esquerdo em uma zona do navegador com mouse ou touchpad',
        bestFor: 'Trabalho de mesa, testes de interface e verificação de botões do mouse',
      },
      {
        type: 'Botão na tela',
        how: 'Clique ou toque em um botão amplo no navegador no computador ou celular',
        bestFor: 'Telas sensíveis ao toque, celulares e tablets',
      },
      {
        type: 'Teclado',
        how: 'Pressionar Espaço ou ↑ enquanto olha para outra janela ou tela',
        bestFor: 'Contagens de mesa sem usar o mouse',
      },
      {
        type: 'Contador manual físico',
        how: 'Apertar uma alavanca mecânica de mola ou botão LCD com o polegar',
        bestFor: 'Contagens ao ar livre ou em entradas sem tela',
      },
    ],
    closing:
      'Escolher a entrada certa reduz o cansaço em sessões longas e evita cliques perdidos. O clique esquerdo é prático na mesa, enquanto a zona de toque funciona no celular e tablet sem levar nenhum aparelho extra. Se preferir apertar uma única tecla larga sem usar o mouse, use <kbd>Espaço</kbd> aqui mesmo ou abra o **Contador de Barra de Espaço** (na lista abaixo).',
  },

  useCases: {
    title: 'O que você pode contar com um contador de cliques?',
    lead: 'Um contador simples no navegador resolve contagens do dia a dia no trabalho, nos estudos e em testes de hardware sem abrir planilhas nem instalar programas:',
    items: [
      {
        title: 'Testes de interface e sites:',
        body: 'Conte quantos cliques um fluxo de usuário exige em formulários, menus ou etapas de compra.',
      },
      {
        title: 'Respostas de pesquisas:',
        body: 'Registre respostas verbais ou em papel rapidamente enquanto confere fichas na mesa.',
      },
      {
        title: 'Votações em sala de aula:',
        body: 'Conte mãos levantadas ou enquetes rápidas usando projetor ou tablet.',
      },
      {
        title: 'Ações em jogos:',
        body: 'Acompanhe turnos, jogadas ou tentativas manualmente sem sair da aba do navegador.',
      },
      {
        title: 'Teste de botões do mouse:',
        body: 'Verifique se um interruptor de mouse desgastado registra cada clique corretamente ou dispara cliques duplos indevidos.',
      },
      {
        title: 'Tarefas repetitivas:',
        body: 'Registre chamados concluídos, itens revisados ou repetições de treino e exporte um CSV ao fim do expediente.',
      },
    ],
    closing:
      'Quando o trabalho se divide em rodadas ou lotes, clique em **Zerar e salvar (R)** entre cada etapa para registrar cada total em **Sessões salvas** (até 30 registros). Se clicar duas vezes por acidente, aperte **− 1** para corrigir sem apagar a sessão e, ao encerrar, clique em **Exportar CSV** para salvar todos os totais e horários em uma planilha.',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'O que é um contador de cliques?',
      answer:
        'É uma ferramenta leve de navegador que soma um a um total na tela sempre que você clica no mouse, toca em uma tela sensível ao toque ou aperta Espaço. Também mostra ritmo em tempo real, salva sessões localmente e exporta totais para CSV.',
    },
    {
      question: 'Como conto os cliques do meu mouse?',
      answer:
        'Abra esta página e clique em qualquer lugar dentro da caixa pontilhada com seu mouse ou touchpad. Cada clique aumenta o grande número azul imediatamente, e você pode clicar em Zerar e salvar ao terminar para arquivar a sessão.',
    },
    {
      question: 'Posso usar este contador em uma tela sensível ao toque?',
      answer:
        'Sim, a área de cliques aceita telas sensíveis ao toque em celulares e tablets com touch-manipulation para evitar zoom em toques rápidos. Cada toque soma um, mostra uma onda visual e aciona uma leve vibração em aparelhos compatíveis.',
    },
    {
      question: 'Um contador online é igual a um contador manual físico?',
      answer:
        'Ambos somam um ao total a cada acionamento, mas a versão no navegador funciona grátis nos aparelhos que você já tem e adiciona correção − 1, som silenciável, histórico de sessões salvas e exportação CSV.',
    },
    {
      question: 'Um clique duplo conta como dois cliques?',
      answer:
        'Sim, a área de cliques escuta cada evento click padrão do navegador sem atraso ou filtro antirrepique. Como um clique duplo dispara dois eventos separados, ele soma dois ao total, o que também ajuda a detectar um mouse com defeito de duplo clique.',
    },
    {
      question: 'Posso exportar minha contagem de cliques?',
      answer:
        'Sim, clique em Exportar CSV abaixo da área de cliques quando houver pelo menos um clique ou uma sessão salva. O navegador baixa um arquivo .csv com a contagem ativa, sessões salvas, CPS máximo, CPS médio e horários.',
    },
    {
      question: 'Posso desativar o som de clique?',
      answer:
        'Sim, clique no botão Som de clique abaixo da área de cliques para alternar para Sem som. Sua escolha fica salva automaticamente no navegador para permanecer silenciosa nas próximas visitas.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

