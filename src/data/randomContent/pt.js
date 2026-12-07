// Portuguese (Brazil) content for /pt/random-number.
// Main search term (verified via Google Autocomplete pt-BR/br): "gerador de números aleatórios".

export const RANDOM_PT = {
  intro:
    'Use este gerador de números aleatórios grátis online (também útil como sorteador de números) para sortear de um até cinquenta números inteiros em qualquer intervalo direto no navegador. Esta ferramenta leve funciona na hora sem cadastro, salva localmente suas preferências e sorteios recentes e roda offline após a primeira visita.',
  intent:
    'Defina um intervalo ou toque em um atalho, depois clique em **Gerar número** ou pressione <kbd>Espaço</kbd> ou <kbd>Enter</kbd>, ou vá direto para [como usar](#how-to-use-the-random-number-generator).',

  howTo: {
    title: 'Como usar o gerador de números aleatórios',
    lead: 'Todos os controles para fazer seus sorteios estão reunidos no cartão acima:',
    steps: [
      '**Escolha um intervalo:** Clique em um dos cinco botões superiores (**Moeda**, **Dado**, **1–10**, **1–100**, **1–1000**) ou digite números inteiros em **Mínimo** e **Máximo** (ambas as pontas entram no sorteio e limites invertidos são trocados automaticamente).',
      '**Defina a quantidade:** Informe quantos resultados deseja por sorteio, de `1` até `50` (padrão `1`).',
      '**Evite ou permita repetições:** Mantenha marcada a opção **Sem números repetidos** para valores únicos em cada sorteio, ou desmarque se quiser permitir repetições.',
      '**Ordene quando precisar:** Marque **Ordenar do menor para o maior** sempre que quiser ver sorteios com vários números em ordem crescente.',
      '**Gere o resultado:** Clique em **Gerar número** (ou pressione <kbd>Espaço</kbd> ou <kbd>Enter</kbd>) para sortear instantaneamente com som de clique e vibração suave no celular.',
      '**Copie ou confira o histórico:** Clique em **Copiar resultado** para copiar os valores separados por vírgula ou confira **Sorteios recentes** abaixo para ver os últimos vinte resultados.',
    ],
  },

  options: {
    heading: 'Opções em resumo',
    lead: 'Cada configuração escolhida fica gravada automaticamente no navegador para a próxima visita:',
    colOption: 'Opção',
    colWhat: 'O que faz',
    rows: [
      {
        option: 'Mínimo e Máximo',
        what: 'Define limites inteiros inclusivos (aceita negativos; padrão de 1 a 100)',
      },
      {
        option: 'Quantidade (1–50)',
        what: 'Define quantos números inteiros aparecem em cada sorteio',
      },
      {
        option: 'Sem números repetidos',
        what: 'Garante que cada número dentro de um sorteio seja único (ativo por padrão)',
      },
      {
        option: 'Ordenar do menor para o maior',
        what: 'Organiza sorteios múltiplos em ordem crescente (desativado por padrão)',
      },
      {
        option: 'Atalhos de intervalo',
        what: 'Botões de um clique para Moeda (0–1), Dado (1–6), 1–10, 1–100 e 1–1000',
      },
      {
        option: 'Sorteios recentes',
        what: 'Registra os últimos 20 sorteios com intervalo [mín–máx] e horário, além de Limpar histórico',
      },
      {
        option: 'Som (🔊 / 🔇)',
        what: 'Ativa ou silencia o clique sonoro ao sortear',
      },
    ],
  },

  presets: {
    title: 'Escolha um número: atalhos rápidos',
    lead: 'Cinco botões prontos permitem sortear nos intervalos mais comuns sem precisar digitar:',
    colPreset: 'Atalho',
    colRange: 'Intervalo',
    colGoodFor: 'Ideal para',
    rows: [
      {
        preset: 'Moeda (0–1)',
        range: '0 a 1',
        goodFor: 'Decisões rápidas de cara ou coroa (0 = coroa, 1 = cara) ou escolher entre duas opções',
      },
      {
        preset: 'Dado (1–6)',
        range: '1 a 6',
        goodFor: 'Rolagem instantânea de um dado para jogos de tabuleiro e exemplos de probabilidade em aula',
      },
      {
        preset: '1–10',
        range: '1 a 10',
        goodFor: 'Sortear um número de 1 a 10 para rodadas curtas e dinâmicas rápidas',
      },
      {
        preset: '1–100',
        range: '1 a 100',
        goodFor: 'Sorteio padrão de 1 a 100 para porcentagens, jogos de adivinhação e rifas',
      },
      {
        preset: '1–1000',
        range: '1 a 1.000',
        goodFor: 'Listas grandes de participantes, turmas amplas e bilhetes numerados',
      },
    ],
    closing:
      'Para intervalos menores sob medida, digite seus limites em **Mínimo** e **Máximo**: escolher entre `1` e `2`, sortear de `1` a `3`, de `1` a `4`, de `1` a `5`, ou configurar de `1` a `20` para RPG e jogos de mesa.',
  },

  noRepeats: {
    title: 'Gere vários números sem repetição',
    paragraphs: [
      'A ferramenta cria uma lista limpa com até cinquenta números únicos em um único clique. Coloque **Quantidade** em `5`, mantenha **Sem números repetidos** marcado, defina `1` a `50` e marque **Ordenar do menor para o maior** para gerar uma seleção ordenada de cinco números de uma só vez.',
      'Se você pedir mais números do que existem no intervalo com **Sem números repetidos** ativo (por exemplo, pedir `10` números únicos entre `1` e `6`), a página não trava nem repete valores. Em vez disso, ela gera todos os números únicos daquele intervalo (`6` ao todo) e mostra um aviso em âmbar explicando o limite.',
      'Deixar **Ordenar do menor para o maior** desmarcado preserva a ordem exata do sorteio, útil quando o primeiro número leva o primeiro prêmio e o segundo fica com o segundo lugar. Ativar a ordenação facilita conferir vários resultados em uma lista numerada ou planilha. Para compartilhar o resultado em uma conversa ou documento, clique em **Copiar resultado** e copie todos os valores separados por vírgula. Como **Sem números repetidos** vale dentro de cada sorteio individual, cada novo clique faz uma extração completa do intervalo.',
    ],
  },

  uses: {
    title: 'Usos: rifas, salas de aula e jogos',
    lead: 'Muita gente recorre a um gerador no navegador para sorteios, aulas e noites de jogos sempre que resultados rápidos superam papéis dobrados:',
    items: [
      '**Sorteios e rifas por número:** Associe cada participante a um número de linha na planilha e sorteie um ou mais vencedores sem repetição.',
      '**Chamada justa em sala de aula:** Use os números da chamada dos alunos (`1` a `30`) para dar a todos a mesma chance de responder.',
      '**Jogos de tabuleiro e RPG:** Substitua dados perdidos com o atalho `1–6` ou defina limites como `1` a `20`, e acompanhe a pontuação da partida no nosso [placar online](tool:score-counter).',
      '**Ordem de jogada:** Ajuste **Quantidade** para o total de jogadores (com **Sem números repetidos** marcado e ordenação desligada) para definir quem começa em primeiro, segundo e terceiro.',
      '**Bilhetes numerados:** Digite o primeiro e o último número impresso dos bilhetes para sortear ganhadores com transparência em tela compartilhada.',
    ],
    closing:
      'Durante um sorteio ao vivo em tela compartilhada, o painel **Sorteios recentes** logo abaixo registra automaticamente os números sorteados, o intervalo e a hora de até vinte rodadas. Professores e organizadores costumam sortear de 1 a 100 ou de 1 a 30 mantendo o histórico visível para que todos confiram cada rodada anterior. Ao encerrar a aula ou rifa, clique em **Limpar histórico** para apagar os registros antigos e pressione <kbd>Espaço</kbd> ou <kbd>Enter</kbd> para começar novamente.',
  },

  howItWorks: {
    title: 'Como funciona um gerador de números aleatórios?',
    paragraphs: [
      'Esta página é um gerador pseudoaleatório baseado na função nativa `Math.random()` do JavaScript ({{Math.floor(Math.random() * rangeSize) + min}}). A cada sorteio, o motor interno do navegador calcula um número inteiro uniforme dentro dos limites inclusivos escolhidos sem depender de servidor externo.',
      'Um gerador no navegador atende perfeitamente a jogos, dinâmicas de sala de aula e sorteios casuais, em que agilidade e praticidade são prioridade. Já um gerador verdadeiramente aleatório mede ruído físico imprevisível (como estática atmosférica ou entropia de hardware) em equipamentos dedicados. Como `Math.random()` é pseudoaleatório, não use esta ferramenta para senhas, chaves criptográficas, tokens de segurança nem loterias oficiais regulamentadas.',
    ],
  },

  vsDice: {
    title: 'Gerador digital vs dados e papéis no chapéu',
    lead: 'Gerador de números aleatórios online em comparação com métodos físicos: entrega resultados na hora em qualquer intervalo sem procurar dados ou cortar papéis. Compare sortear no navegador com um dado físico ou papéis em um chapéu:',
    colFeature: 'Recurso',
    colTool: 'Esta ferramenta',
    colDice: 'Dado físico',
    colHat: 'Papéis no chapéu',
    rows: [
      {
        feature: 'Intervalo',
        tool: 'Qualquer limite inteiro (incluindo negativos)',
        dice: 'Fixo nas faces do dado (em geral 1–6)',
        hat: 'Exige escrever cada papel à mão',
      },
      {
        feature: 'Velocidade',
        tool: 'Imediato por clique, Espaço ou Enter',
        dice: 'Rápido para uma jogada, lento para listas grandes',
        hat: 'Demorado para cortar e dobrar',
      },
      {
        feature: 'Repetições',
        tool: 'Opção integrada Sem números repetidos',
        dice: 'Pode repetir a cada rolagem',
        hat: 'Sem repetição salvo se devolver o papel',
      },
      {
        feature: 'Registro',
        tool: 'Histórico automático Sorteios recentes (últimos 20)',
        dice: 'Sem histórico integrado',
        hat: 'Apenas anotação manual',
      },
    ],
    closing:
      'Se precisar contar o total de inscritos ou bilhetes antes de preencher o **Máximo**, faça a contagem antes no nosso [contador de números online](tool:home).',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'Os números são realmente aleatórios?',
      answer:
        'Não, a ferramenta usa a função pseudoaleatória Math.random() do navegador em vez de ruído físico de hardware. Ela funciona muito bem para jogos, salas de aula e sorteios casuais, mas não deve ser usada para senhas, chaves de segurança nem loterias oficiais.',
    },
    {
      question: 'Posso tirar o mesmo número duas vezes?',
      answer:
        'Com Sem números repetidos marcado (padrão), cada número dentro de um mesmo sorteio é único, embora um sorteio posterior possa repetir um número já visto antes. Desmarque Sem números repetidos se quiser permitir repetições no mesmo sorteio múltiplo.',
    },
    {
      question: 'Posso usar números negativos ou decimais?',
      answer:
        'Números inteiros negativos são totalmente aceitos em Mínimo e Máximo (por exemplo, -50 a 50). Decimais não são suportados; os campos são lidos como inteiros e o gerador retorna apenas números inteiros.',
    },
    {
      question: 'Qual é o maior intervalo que posso usar?',
      answer:
        'Não há um teto pequeno fixo para Mínimo ou Máximo nos campos, permitindo intervalos até os limites seguros de inteiros do JavaScript (na casa dos trilhões). Lembre-se de que Quantidade tem limite de 50 números por sorteio.',
    },
    {
      question: 'Meu histórico de sorteios fica salvo?',
      answer:
        'Sim, seus últimos 20 sorteios (com números, intervalo e horário) além das configurações de intervalo e caixas de seleção ficam salvos localmente no localStorage do navegador. Clique em Limpar histórico quando quiser zerar a lista.',
    },
    {
      question: 'Posso sortear um número de 1 a 10 com um toque?',
      answer:
        'Sim, clique no atalho 1–10 na barra superior para carregar 1 e 10 na hora, depois clique em Gerar número ou pressione Espaço ou Enter.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

