// Portuguese content for /pt/rep-counter.
// Main search term (verified via Google Autocomplete pt-BR/br): "contador de repetições".

export const REP_PT = {
  intro:
    'Use este contador de repetições online grátis para contar cada repetição, registrar séries concluídas e marcar o tempo de descanso durante qualquer treino. Este contador de séries e repetições abre direto no navegador sem baixar aplicativo, salva seu progresso localmente e funciona offline após a primeira visita.',
  intent:
    'Escolha um exercício, defina sua meta e toque no botão ou pressione <kbd>Espaço</kbd> a cada repetição, ou vá direto para [como usar](#how-to-use-the-rep-counter).',

  howTo: {
    title: 'Como usar este contador de repetições',
    lead: 'Veja como contar repetições e séries usando o painel superior:',
    steps: [
      '**Escolha um exercício:** selecione uma das 6 opções prontas (**Flexões**, **Barra fixa**, **Agachamentos**, **Abdominais**, **Supino**, **Rosca direta**) ou digite um **Nome do exercício** personalizado.',
      '**Defina a Meta de repetições:** informe quantas repetições deseja por série (padrão `12`, mínimo `1`).',
      '**Ajuste a meta de séries:** toque em `−` ou `+` ao lado de **Meta: 4 séries** (padrão `4`, mínimo `1`).',
      '**Configure o Descanso (s):** digite os segundos de pausa entre séries (padrão `60`, ou `0` para desativar).',
      '**Toque ou aperte Espaço:** clique no botão azul **+1 repetição** ou aperte <kbd>Espaço</kbd> a cada movimento completo.',
      '**Deixe as séries e o descanso correrem:** ao bater a meta, a série é registrada automaticamente e inicia **Descanso entre séries** com a opção **Pular descanso**.',
    ],
    settingsTitle: 'O que cada configuração faz',
    settingsLead:
      'Cada ajuste mantém sua contagem de repetições e o histórico de séries limpo durante o treino:',
    colSetting: 'Configuração',
    colDefault: 'Padrão',
    colWhat: 'O que faz',
    settingsRows: [
      {
        setting: 'Nome do exercício',
        defaultVal: 'Flexões',
        what: 'Define um atalho ou nome próprio para cada série registrada',
      },
      {
        setting: 'Meta de repetições',
        defaultVal: '12',
        what: 'Finaliza e grava a série automaticamente ao atingir o número',
      },
      {
        setting: 'Meta de séries',
        defaultVal: '4',
        what: 'Mostra o progresso das séries e dispara confete ao completar',
      },
      {
        setting: 'Descanso (s)',
        defaultVal: '60 s',
        what: 'Inicia contagem regressiva com Pular descanso entre as séries',
      },
      {
        setting: 'Som',
        defaultVal: 'Ligado',
        what: 'Toca clique por repetição, aviso de série, alerta de descanso e vibração',
      },
      {
        setting: 'Manter tela',
        defaultVal: 'Desligado',
        what: 'Mantém a tela acesa em navegadores compatíveis',
      },
      {
        setting: 'Exportar CSV',
        defaultVal: 'Histórico salvo',
        what: 'Baixa até 30 séries registradas; Limpar apaga o histórico',
      },
    ],
    shortcutsNote:
      'Atalhos de teclado: <kbd>Espaço</kbd> soma `+1` repetição, <kbd>S</kbd> conclui a série antes da meta e <kbd>R</kbd> zera as repetições atuais, séries e descanso (os atalhos ficam pausados ao digitar em um campo).',
  },

  whyCount: {
    title: 'Por que contar repetições no treino?',
    paragraphs: [
      'Muitos praticantes de musculação perguntam se realmente vale a pena contar repetições em cada treino. O motivo central é a sobrecarga progressiva: acompanhar o que você executou permite repetir ou superar a sessão anterior em vez de treinar no chute.',
      'Um registro confiável também libera sua atenção para a respiração e a execução técnica sem precisar decorar números. Para contagens fora da academia sem séries nem intervalos, use nosso [contador manual online](tool:tally-counter).',
    ],
  },

  muscleGrowth: {
    title: 'Como a contagem de repetições afeta a hipertrofia?',
    lead: 'Registrar cada série ajuda a treinar em faixas consistentes, aplicar sobrecarga progressiva e somar o volume semanal. Segundo o posicionamento do ACSM de 2009 sobre progressão no treinamento resistido para adultos saudáveis, iniciantes costumam trabalhar com cargas para 8 a 12 repetições, mas não há uma faixa única ideal para todos os objetivos:',
    colGoal: 'Objetivo',
    colReps: 'Repetições por série',
    colRest: 'Descanso',
    rows: [
      {
        goal: 'Força máxima',
        reps: '1 a 6 repetições',
        rest: 'Pelo menos 3 minutos',
      },
      {
        goal: 'Hipertrofia muscular',
        reps: '1 a 12 periodizadas (maioria 6 a 12)',
        rest: '1 a 2 minutos',
      },
      {
        goal: 'Resistência muscular',
        reps: '15+ repetições (cargas mais leves)',
        rest: 'Menos de 90 segundos',
      },
    ],
    closing:
      'Na atualização de treinamento de força do ACSM de 2026 (a primeira desde 2009), as diretrizes para ganho de massa muscular destacam um volume semanal próximo de 10 séries por grupo muscular e reforçam que a consistência pesa mais do que um plano perfeito. Estas faixas são informações gerais e não constituem aconselhamento médico nem prescrição individual; procure um profissional de saúde ou educação física em caso de lesões ou dúvidas.',
  },

  whatCounts: {
    title: 'O que conta como uma repetição válida?',
    paragraphs: [
      'Uma repetição limpa percorre amplitude completa com a mesma profundidade em todas as execuções. No agachamento, a regra de referência do powerlifting deixa o padrão bem claro: o quadril desce abaixo da linha superior dos joelhos.',
      'Também é comum perguntar se meias repetições contam para fechar uma série. Meias repetições não contam como repetições completas; se você treina parciais de propósito, registre-as separadamente com um nome próprio.',
      'Em flexões, barra fixa ou supino, defina pontos claros de início e fim antes da primeira série, como controlar a descida até a marca definida e estender os braços com estabilidade. Controlar a fase excêntrica impede que o embalo infle seu histórico de treino. Se a fadiga comprometer a técnica antes da **Meta de repetições**, pressione <kbd>S</kbd> (**Concluir série**) para registrar apenas repetições limpas.',
    ],
  },

  russianTwists: {
    title: 'Como contar repetições no giro russo (Russian twist)',
    paragraphs: [
      'Os guias divergem sobre como contar repetições no giro russo: alguns contam cada toque lateral como `1` repetição, enquanto outros contam um ciclo completo esquerda e direita como `1` repetição. Nenhum padrão é obrigatório, então escolha um método e mantenha o mesmo em todos os treinos.',
      'Anotar o critério direto no **Nome do exercício** (como "Giro russo (cada lado)" ou "Giro russo (ciclos)") elimina dúvidas quando você exportar o CSV mais tarde. Faça a rotação em ritmo controlado de um lado para o outro para trabalhar ambos os oblíquos igualmente. Ao terminar o último giro planejado, deixe a ferramenta registrar a série e iniciar o descanso automático.',
      'Por exemplo, `20` toques no total equivalem a `10` de cada lado, portanto ajuste a **Meta de repetições** para `20` se contar cada toque ou `10` se contar ciclos completos. Se preferir fazer abdominais por tempo em vez de repetições, use nosso [cronômetro online](tool:stopwatch).',
    ],
  },

  vsApps: {
    title: 'Ferramenta web grátis ou aplicativo contador de repetições?',
    lead: 'Contador de repetições existe em três formatos: um painel web de toque, um aplicativo com câmera e IA que tenta ler movimentos por vídeo ou um diário de treino para registrar cargas ao longo do tempo. Esta página funciona grátis no navegador sem instalação: você toca uma vez por repetição enquanto séries, descanso e registro rodam automaticamente:',
    colFeature: 'Recurso',
    colWeb: 'Esta página',
    colCamera: 'Apps com câmera (IA)',
    colLog: 'Apps de diário',
    rows: [
      {
        feature: 'Instalação',
        web: 'Não (no navegador)',
        camera: 'Sim (loja de apps)',
        log: 'Sim (loja de apps)',
      },
      {
        feature: 'Cadastro',
        web: 'Nenhum',
        camera: 'Geralmente exigido',
        log: 'Geralmente exigido',
      },
      {
        feature: 'Como conta',
        web: 'Toque manual ou Espaço',
        camera: 'Visão pela câmera',
        log: 'Digitação após a série',
      },
    ],
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'Como contar repetições e séries com esta ferramenta?',
      answer:
        'Escolha um exercício, defina a Meta de repetições e a meta de séries, e toque no botão azul ou pressione Espaço a cada repetição. Cada série fecha automaticamente ao atingir a meta, ou pressione S (Concluir série) para encerrar uma série menor antes.',
    },
    {
      question: 'Meias repetições contam na série?',
      answer:
        'Meias repetições não contam como repetições completas porque a amplitude reduzida muda o estímulo do exercício. Se você fizer parciais propositalmente, crie um rótulo separado como "Agachamento parcial" e registre como séries próprias.',
    },
    {
      question: 'Este é um contador automático por câmera?',
      answer:
        'Não, esta página não usa câmera, sensores de movimento nem rastreamento por IA. Você toca ou pressiona Espaço a cada repetição, enquanto o avanço de séries, a contagem regressiva de descanso e o registro atualizam automaticamente.',
    },
    {
      question: 'Posso mudar o tempo de descanso entre as séries?',
      answer:
        'Sim, digite qualquer valor em segundos em Descanso (s) (60 por padrão, ou 0 para desativar). Durante a pausa, clique em Pular descanso ou toque em +1 repetição a qualquer momento para iniciar a próxima série.',
    },
    {
      question: 'Minhas séries ficam salvas se eu fechar a página?',
      answer:
        'Sim, o exercício, as repetições, as séries, as configurações e até 30 séries concluídas ficam salvos automaticamente no localStorage do navegador. Clique em Exportar CSV sempre que quiser baixar uma cópia em planilha.',
    },
    {
      question: 'Posso usar no celular na academia?',
      answer:
        'Sim, o botão grande foi feito para toques rápidos entre repetições e séries em celulares. Ative Manter tela nos navegadores compatíveis para evitar que o aparelho bloqueie durante o treino.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

