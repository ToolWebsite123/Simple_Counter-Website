// Portuguese (Brazil) article for /pt/tasbih-counter. Mirrors the English TasbihContent structure.
// Arabic dhikr text is copied unchanged from the English page / dhikrPresets.js. Do not edit it.
export const TASBIH_PT = {
  intro:
    'Use este tasbih digital grátis para contar dhikr no celular, tablet ou computador, com 54 frases prontas e frases personalizadas. Faça seu tasbih online sem cadastro, com salvamento automático no navegador e uso offline após a primeira visita.',
  intent:
    'Escolha um dhikr e uma meta, toque para contar ou vá direto para [como usar](#how-to-use-the-tasbih-counter).',

  whatIs: {
    title: 'O que é um tasbih digital?',
    paragraphs: [
      'Um tasbih (também escrito tasbeeh) é um cordão de contas de oração, geralmente com 33 ou 99 contas, usado para acompanhar a recordação falada (dhikr). Um tasbih digital leva essa prática para a tela, com um toque por frase e acompanhamento visual claro.',
      'Seja chamado de tasbih ou tasbeeh, esta ferramenta no navegador salva as rodadas concluídas e o total acumulado no {{localStorage}}, exibindo o texto em árabe, a transliteração e o significado em português.',
    ],
  },

  howTo: {
    title: 'Como usar o tasbih digital',
    lead: 'Siga estes passos para contar tasbih e tasbeeh online usando a ferramenta acima:',
    steps: [
      '**Escolha um dhikr ou adicione o seu:** Selecione na barra superior, abra **Todos os tasbih (54)** ou clique em **+ Dhikr próprio**.',
      '**Defina uma meta:** Escolha `3`, `7`, `33`, `34`, `99`, `100`, `1000` ou **Ilimitado**, ou toque em **Fátima 33-33-34** (Tasbih de Fátima).',
      '**Toque para contar:** Clique no anel ou nas contas, ou pressione <kbd>Espaço</kbd>, <kbd>↑</kbd> ou <kbd>Enter</kbd>.',
      '**Acompanhe as contas e rodadas:** Alterne entre as visualizações **Anel** e **Contas**. Ao atingir a meta, soma-se uma em **Rodadas**, toca um aviso sonoro, o celular vibra e o anel reinicia.',
      '**Desfazer ou zerar:** Pressione **Desfazer** (<kbd>↓</kbd>, <kbd>Backspace</kbd>, <kbd>U</kbd>) para voltar um passo, mesmo após concluir uma rodada. Clique em **Zerar** para limpar apenas a rodada ativa.',
      '**Consulte os totais acumulados:** Veja **Total acumulado** acima do anel e **Total geral acumulado** abaixo.',
    ],
  },

  features: {
    title: 'Recursos do contador de tasbih',
    lead: 'Diferente de contadores simples, este contador reúne uma área de toque silenciosa com 54 frases prontas e totais salvos.',
    boxes: [
      {
        title: '54 adhkar prontos e dhikr personalizado',
        paragraphs: [
          'Este contador oferece 54 frases nas categorias Essenciais, Istighfar, Durood, Manhã e noite, Duas corânicas e Asma-ul-Husna. Entre os exemplos estão SubhanAllah (<ar>سُبْحَانَ اللَّهِ</ar>), Alhamdulillah (<ar>الْحَمْدُ لِلَّهِ</ar>), Allahu Akbar (<ar>اللَّهُ أَكْبَرُ</ar>), Astaghfirullah (<ar>أَسْتَغْفِرُ اللَّهَ</ar>), Durood Shareef (<ar>اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ</ar>) e SubhanAllahi wa bihamdihi (<ar>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</ar>). Marque favoritos com a estrela ou salve suas próprias frases.',
          'Dentro da biblioteca **Todos os tasbih**, a busca instantânea filtra por transliteração, escrita árabe ou significado em português, levando você direto à frase sem precisar rolar. Tocar na estrela fixa suas frases diárias na barra superior, deixando suas recordações mais frequentes a um toque sempre que voltar.',
        ],
      },
      {
        title: 'Metas, rodadas e progresso das contas',
        paragraphs: [
          'Troque de meta a qualquer momento entre `3`, `7`, `33`, `34`, `99`, `100`, `1000` ou **Ilimitado**, ou ative **Fátima 33-33-34** para avançar automaticamente por 33, 33 e 34. Alterne entre as visualizações **Anel** e **Contas** no contador.',
          'Na visualização **Anel**, um arco esmeralda preenche o contorno ao redor da contagem conforme você se aproxima da meta, enquanto a visualização **Contas** desliza um cordão de 11 contas pela tela a cada toque. Se você tocar duas vezes sem querer ao final de um ciclo, **Desfazer** restaura a rodada concluída com precisão.',
        ],
      },
      {
        title: 'Totais acumulados',
        paragraphs: [
          'Cada toque atualiza tanto o **Total acumulado** da frase selecionada quanto o **Total geral acumulado**. Para combinar seu acompanhamento de dhikr com sequências diárias e um mapa de 14 dias, abra nosso [contador de hábitos diários](tool:habit-counter).',
        ],
      },
      {
        title: 'Texto em árabe, transliteração e significado em português',
        paragraphs: [
          'Cada frase pronta exibe a escrita árabe junto com a transliteração e o significado em português acima do botão de toque.',
          'Se precisar contar cliques ou toques rápidos para qualquer tarefa fora do dhikr, você também pode abrir nosso [contador de cliques online](tool:click-counter).',
        ],
      },
      {
        title: 'Som, cartão PNG e uso offline',
        bullets: [
          '**Áudio e vibração:** Ative ou desative cliques sintetizados de contas de madeira, o aviso ao concluir a rodada e a vibração tátil.',
          '**Tela ativa e tela cheia:** Use o ícone do sol para manter a tela acesa (onde houver suporte) ou pressione <kbd>F</kbd> para tela cheia.',
          '**Cartão PNG e uso offline:** Clique em **PNG** para baixar um cartão resumo de 960×540; as contagens ficam salvas no {{localStorage}} e funcionam sem internet após a primeira visita.',
        ],
      },
    ],
  },

  salah: {
    title: 'Tasbih após a salah: 33, 33 e 34',
    lead: 'Tasbih digital e contadores online mantêm o ritmo constante do tasbih após a oração, ou sempre que você usa um contador de istighfar. Duas narrações de Sahih Muslim registram as contagens mais comuns depois da oração:',
    colDhikr: 'Dhikr',
    colMeaning: 'Significado',
    colCount: 'Contagem',
    rows: [
      {
        dhikr: 'SubhanAllah',
        arabic: 'سُبْحَانَ اللَّهِ',
        meaning: 'Glória a Allah',
        count: '33',
      },
      {
        dhikr: 'Alhamdulillah',
        arabic: 'الْحَمْدُ لِلَّهِ',
        meaning: 'Todo louvor pertence a Allah',
        count: '33',
      },
      {
        dhikr: 'Allahu Akbar',
        arabic: 'اللَّهُ أَكْبَرُ',
        meaning: 'Allah é o Maior',
        count: '34 (ou 33)',
      },
      {
        dhikr: 'La ilaha illallahu wahdahu la sharika lahu',
        arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
        meaning: 'Completando de 99 para 100',
        count: '1 (no padrão 33-33-33+1)',
      },
    ],
    note: '**Sahih Muslim 596** (Ka\'b bin \'Ujrah) relata recitar SubhanAllah 33 vezes, Alhamdulillah 33 vezes e Allahu Akbar 34 vezes após cada oração obrigatória. **Sahih Muslim 597** (Abu Huraira) relata 33 de cada uma (99), completando 100 com "La ilaha illallah wahdahu la sharika lah...".',
  },

  comparison: {
    title: 'Tasbih digital vs contas de oração',
    lead: 'Compare um contador de tasbih digital com as contas físicas; para contagens gerais em várias abas fora do dhikr, experimente o **Contador Manual** (listado abaixo).',
    colFeature: 'Recurso',
    colDigital: 'Tasbih digital',
    colBeads: 'Contas de oração',
    rows: [
      { feature: 'Transporte', digital: 'Já está no seu celular ou computador', beads: 'Cordão físico' },
      { feature: 'Metas', digital: '3, 7, 33, 34, 99, 100, 1000, ilimitado', beads: 'Fixo em 33 ou 99 contas' },
      {
        feature: 'Desfazer',
        digital: 'Desfazer com um toque (inclusive rodadas concluídas)',
        beads: 'Voltar a conta com o dedo',
      },
      { feature: 'Totais', digital: 'Rodadas e totais acumulados salvos', beads: 'Não registra' },
      {
        feature: 'Som',
        digital: 'Silencioso, clique de conta de madeira ou vibração',
        beads: 'Contas silenciosas',
      },
      { feature: 'Bateria', digital: 'Celular ou computador; funciona offline', beads: 'Nenhuma' },
    ],
    closing:
      'Quer você procure por contador de tasbih ou tasbih online (ou escreva tasbeeh), ambos ajudam a manter o mesmo foco tranquilo.',
  },

  whenToUse: {
    title: 'Quando usar um contador de dhikr',
    lead: 'Um contador de dhikr online ajuda a manter a atenção quando não há contas físicas por perto:',
    items: [
      {
        title: 'Após cada salah:',
        body: 'Siga a sequência guiada 33-33-34 ou o padrão 33-33-33+1.',
      },
      {
        title: 'Adhkar da manhã e da noite:',
        body: 'Filtre a biblioteca pelas recordações de **Manhã e noite**.',
      },
      {
        title: 'Metas de istighfar:',
        body: 'Defina uma meta de 100 ou 1000 e registre as rodadas concluídas.',
      },
      {
        title: 'Noites do Ramadã:',
        body: 'Use o modo escuro, áudio silenciado e **Tela ativa** para manter a calma e o foco.',
      },
      {
        title: 'Metas diárias:',
        body: 'Acompanhe o total acumulado e salve um cartão PNG ao alcançar seus marcos.',
      },
    ],
    closing:
      'Manter seu tasbih aberto em uma aba do navegador também ajuda no transporte diário, em salas de espera tranquilas ou em viagens, quando carregar um cordão físico não é prático. Como cada toque, rodada concluída e frase personalizada fica no armazenamento local do navegador, você pode fechar a aba no meio e retomar depois no mesmo dispositivo exatamente do número em que parou. Ao ativar a tela cheia com a tecla <kbd>F</kbd>, os menus saem da tela para uma concentração serena. Ao concluir um marco, exporte um cartão PNG para guardar um registro pessoal da sua recordação acumulada.',
  },

  faqTitle: 'Perguntas frequentes sobre o tasbih digital',
  faqs: [
    {
      question: 'O que é um contador de tasbih?',
      answer:
        'Um contador de tasbeeh é uma ferramenta de mão ou de navegador que registra a recordação falada (dhikr) com um toque por frase. Ele complementa os cordões tradicionais de 33 ou 99 contas enquanto salva rodadas e totais acumulados.',
    },
    {
      question: 'Escreve-se tasbih ou tasbeeh?',
      answer:
        'Ambas as grafias transliteram a mesma palavra árabe para o alfabeto latino; tasbih e tasbeeh significam exatamente a mesma coisa, e falantes de turco costumam escrever tesbih online.',
    },
    {
      question: 'Quantas vezes se diz SubhanAllah após a oração?',
      answer:
        'As narrações citadas em Sahih Muslim (596 e 597) registram 33 recitações de SubhanAllah após as orações obrigatórias. Uma narração termina com 34 takbires, enquanto a outra completa 100 acrescentando uma frase final após 33 de cada.',
    },
    {
      question: 'Posso adicionar meu próprio dhikr?',
      answer:
        'Sim, clique em + Dhikr próprio na barra superior para informar seu título, texto em árabe opcional e significado opcional em português. Ele é fixado nos favoritos e salvo localmente no navegador.',
    },
    {
      question: 'Posso usar como contador de istighfar?',
      answer:
        'Sim, abra Todos os tasbih (54) e selecione Istighfar para acessar Astaghfirullah e outras sete frases de perdão. Escolha uma meta de 100, 1000 ou Ilimitado para acompanhar rodadas e totais acumulados.',
    },
    {
      question: 'O que significa o número de rodadas?',
      answer:
        'As rodadas contam quantas vezes você atingiu a meta do dhikr ativo. Sempre que você completa uma meta, Rodadas aumenta em um e o anel volta a zero.',
    },
    {
      question: 'Este contador mostra o texto em árabe e o significado em português?',
      answer:
        'Cada frase pronta já exibe a escrita árabe, a transliteração e o significado em português nesta página, e há uma versão completa em árabe, da direita para a esquerda, no seletor de idiomas.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

