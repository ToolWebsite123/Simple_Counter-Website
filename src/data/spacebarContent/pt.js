// Portuguese content for /pt/spacebar-counter.
// Main search term (verified via Google Autocomplete pt-BR/br): "contador de barra de espaço".

export const SPACEBAR_PT = {
  intro:
    'Use este contador de barra de espaço online grátis para testar quão rápido você pressiona a tecla Espaço em 1, 5, 10 ou 30 segundos, ou conte livremente sem relógio. Este teste de barra de espaço dispensa cadastro, salva seus recordes localmente e funciona offline após a primeira visita.',
  intent:
    'Escolha um modo e comece a apertar a barra de espaço; o relógio inicia no primeiro toque, ou vá direto para [como usar](#how-to-use-the-spacebar-counter).',

  whatIs: {
    title: 'O que é um contador de barra de espaço?',
    paragraphs: [
      'Um contador de barra de espaço registra cada pressão da tecla Espaço e divide o total pelo tempo decorrido. A contagem ignora a repetição automática ao manter a tecla segurada, garantindo que cada número represente um toque real completo.',
      'Jogadores, digitadores e quem testa teclados usam essa ferramenta para checar ritmo, aquecer os dedos ou confirmar se o switch responde bem. Cada pressão dispara um clique mecânico opcional e anima a tecla na tela.',
    ],
  },

  howTo: {
    title: 'Como usar o contador de barra de espaço',
    lead: 'Tudo o que você precisa para um teste cronometrado ou contagem livre está no painel acima:',
    steps: [
      '**Escolha um modo:** clique em **Livre**, **1s**, **5s** (padrão), **10s** ou **30s** na barra superior.',
      '**Comece a apertar a barra:** pressione sua tecla <kbd>Espaço</kbd> ou toque no botão **BARRA DE ESPAÇO** na tela; o cronômetro começa no primeiro toque.',
      '**Mantenha toques limpos:** pressione e solte rápido enquanto **Toques**, **Tempo restante** e **Toques / seg** atualizam em tempo real. Segurar a tecla nunca soma toques extras.',
      '**Veja e salve sua pontuação:** em `0.00s`, o botão trava e mostra o total, a taxa e o selo de nível. Clique em **Baixar cartão PNG** para salvar uma imagem `900×500` e veja confetes ao conquistar um **Novo recorde pessoal!**.',
      '**Silencie ou reinicie:** clique em **Som** para ligar ou desligar os cliques e o aviso final, e clique em **Reiniciar (R)** ou pressione <kbd>R</kbd> quando quiser tentar de novo.',
    ],
    modesTitle: 'Qual modo escolher?',
    modesLead:
      'Cada duração testa uma habilidade diferente, de explosões curtas a resistência prolongada:',
    colMode: 'Modo',
    colShows: 'O que mostra',
    colBestFor: 'Ideal para',
    modeRows: [
      {
        mode: 'Livre',
        shows: 'Total de toques (Tempo restante ∞, sem taxa nem PNG)',
        bestFor: 'Toques casuais, teste de tecla e aquecimento sem tempo',
      },
      {
        mode: '1s',
        shows: 'Toques, regressiva 1.00s, Toques / seg, Recorde (1s), PNG',
        bestFor: 'Medir explosão máxima de velocidade',
      },
      {
        mode: '5s',
        shows: 'Toques, regressiva 5.00s, Toques / seg, Recorde (5s), PNG',
        bestFor: 'Referência rápida padrão e treino diário',
      },
      {
        mode: '10s',
        shows: 'Toques, regressiva 10.00s, Toques / seg, Recorde (10s), PNG',
        bestFor: 'Equilíbrio entre velocidade e regularidade',
      },
      {
        mode: '30s',
        shows: 'Toques, regressiva 30.00s, Toques / seg, Recorde (30s), PNG',
        bestFor: 'Resistência e controle prolongado dos dedos',
      },
    ],
  },

  speedTest: {
    title: 'Teste de velocidade e toques por segundo',
    paragraphs: [
      'Contador de barra de espaço cronometrado converte seu total de toques em ritmo claro usando uma fórmula simples: {{toques por segundo = toques ÷ segundos}}. Por exemplo, alcançar `40` toques em `5` segundos equivale a `40 ÷ 5 = 8.00` toques por segundo.',
      'Muitas pessoas procuram esta ferramenta como teste de barra de espaço, spacebar CPS ou teste de velocidade do espaço. Seja qual for o nome, ela mede sua velocidade real em uma janela fixa e salva seu **Recorde** de cada modo no `localStorage` do navegador.',
      'Enquanto o tempo corre, **Toques / seg** atualiza continuamente para mostrar se seu ritmo segue constante. Ao encerrar o relógio, a média final é calculada no período completo e libera o cartão PNG.',
    ],
  },

  fasterTips: {
    title: 'Como apertar a barra de espaço mais rápido',
    lead: 'Pequenos ajustes na postura da mão e no apoio do teclado deixam cada tentativa mais rápida e regular:',
    items: [
      '**Fique perto do ponto de retorno:** deixe a tecla subir apenas o bastante para acionar novamente em vez de levantar muito o dedo.',
      '**Alterne dois dedos:** revezar os dois indicadores ou polegares permite que um dedo suba enquanto o outro pressiona a barra.',
      '**Pressione perto do centro:** bater nas pontas balança teclas largas; pressionar no meio mantém os estabilizadores nivelados.',
      '**Mantenha os punhos relaxados:** uma posição neutra impede que a tensão no antebraço reduza seu ritmo em testes de 10 ou 30 segundos.',
      '**Use uma mesa firme:** um notebook escorregando ou base muito macia absorve força e atrasa o retorno.',
    ],
    closingParagraphs: [
      'Faça um aquecimento curto no modo **Livre** antes de partir para os modos cronometrados para sentir a mola e o curso exato da sua tecla. Teclas baixas de notebook têm curso curto, enquanto switches mecânicos mais altos respondem melhor a toques leves e cadenciados do que a batidas pesadas.',
      'Treine em séries curtas e use <kbd>R</kbd> para reiniciar logo após cada tentativa. Comparar seu **Recorde** salvo em **1s**, **5s**, **10s** e **30s** mostra qual postura funciona melhor no seu teclado; se o ritmo cair cedo, descanse a mão alguns segundos antes de tentar novamente.',
    ],
  },

  keyboardCheck: {
    title: 'Contador de teclado: testando sua barra de espaço',
    paragraphs: [
      'Mude para o modo **Livre** para usar esta página como diagnóstico simples de uma barra de espaço presa ou com clique duplo. Pressione a barra dez vezes devagar observando **Toques**: pular para `11` ou `12` aponta registro duplo, enquanto `8` ou `9` indica falhas de contato.',
      'Por ser focado em uma única tecla, este teste escuta exclusivamente a tecla <kbd>Espaço</kbd> (<kbd>R</kbd> apenas reinicia). Assim outras letras ou atalhos nunca interferem na checagem do seu teclado.',
    ],
  },

  vsCps: {
    title: 'Teste de barra de espaço vs Teste de CPS',
    lead: 'Um teste de barra de espaço tem sensação bem diferente de um [teste de CPS](tool:cps-test) no mouse porque uma tecla larga com estabilizadores tem curso mais longo e mola mais firme do que um microswitch de mouse:',
    colFeature: 'Recurso',
    colSpacebar: 'Teste de barra de espaço',
    colCps: 'Teste de CPS',
    rows: [
      {
        feature: 'Entrada principal',
        spacebar: 'Tecla Espaço ou botão na tela',
        cps: 'Botão do mouse ou área de toque',
      },
      {
        feature: 'Modos cronometrados',
        spacebar: 'Livre, 1s, 5s, 10s, 30s',
        cps: '1s, 5s, 10s, 60s',
      },
      {
        feature: 'Métrica de velocidade',
        spacebar: 'Toques por segundo',
        cps: 'Cliques por segundo (CPS)',
      },
      {
        feature: 'Proteção ao segurar',
        spacebar: 'Ignora repetição automática (!e.repeat)',
        cps: 'Conta apenas cliques distintos',
      },
      {
        feature: 'Melhor para',
        spacebar: 'Testes de teclado e ritmo na barra',
        cps: 'Velocidade de clique no mouse ou toque',
      },
    ],
    closing:
      'Se você quiser apenas contar cliques ilimitados sem relógio e exportar o histórico em CSV, use nosso [contador de cliques](tool:click-counter).',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'Quão rápido é possível apertar a barra de espaço?',
      answer:
        'Sua velocidade depende do tipo de switch, do curso da tecla, da técnica dos dedos e do tempo escolhido. Como teclados e posturas variam muito, faça um teste de 5 ou 10 segundos para registrar seu próprio recorde e acompanhar sua evolução.',
    },
    {
      question: 'Quando o cronômetro começa a contar?',
      answer:
        'A contagem fica parada no tempo total do modo até a primeira pressão na tecla Espaço ou o primeiro toque no botão BARRA DE ESPAÇO na tela, permitindo posicionar as mãos com calma antes de iniciar.',
    },
    {
      question: 'Posso testar se meu teclado está com defeito?',
      answer:
        'Sim, selecione o modo Livre e pressione a barra devagar dez ou vinte vezes observando o total de Toques. Como segurar a tecla não gera repetições, qualquer toque ignorado ou salto duplo ajuda a identificar desgaste no switch ou sujeira.',
    },
    {
      question: 'O que significa toques por segundo?',
      answer:
        'Toques / seg é sua média de velocidade, calculada dividindo o total de toques pelos segundos decorridos (toques ÷ segundos). Nos modos cronometrados ela atualiza ao vivo e trava na média final quando o tempo zera.',
    },
    {
      question: 'Esta ferramenta é o jogo Spacebar Clicker?',
      answer:
        'Não, esta página é um teste de velocidade no navegador que mede quão rápido você aperta a barra de espaço nos modos Livre, 1s, 5s, 10s e 30s. Não é o jogo incremental com lojas, moedas ou multiplicadores.',
    },
    {
      question: 'Funciona no celular?',
      answer:
        'Sim, você pode tocar diretamente no botão grande BARRA DE ESPAÇO em qualquer celular ou tablet, ou conectar um teclado Bluetooth para pressionar a tecla física. Todos os modos, recordes salvos e cartões PNG funcionam no celular.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}
