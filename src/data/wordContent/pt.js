// Portuguese (Brazil) article for /pt/word-counter. Mirrors the English WordContent structure.
export const WORD_PT = {
  intro:
    'Use este contador de palavras online grátis para conferir o número exato de palavras, caracteres, frases e o tempo estimado de leitura ou fala direto no navegador. Tudo é calculado localmente sem cadastro, seu rascunho fica salvo no navegador enquanto você edita e a página funciona offline após o primeiro acesso.',
  intent:
    'Cole ou digite seu texto para contar palavras na hora, ou vá direto para [como usar](#how-to-use-the-word-counter).',

  howTo: {
    title: 'Como usar o contador de palavras',
    lead: 'Conferir um rascunho neste contador de texto leva cinco passos rápidos, seja para um artigo completo ou para legendas curtas em redes sociais:',
    steps: [
      '**Cole ou digite seu rascunho:** Insira qualquer texto na caixa do editor para contar palavras, caracteres e frases na hora.',
      '**Escolha um limite pronto (opcional):** Clique em **Sem limite**, **Meta desc. (160)**, **X / Tweet (280)** ou **Redação (500 palavras)** para exibir uma barra de progresso ao vivo acima do editor.',
      '**Acompanhe as métricas ao vivo:** Veja os quatro cartões superiores (**Palavras**, **Caracteres**, **Sem espaços**, **Frases**) além de **Parágrafos**, **Leitura**, **Fala** e **Palavras mais frequentes** abaixo do editor.',
      '**Ajuste a formatação em um clique:** Use **AA** (maiúsculas), **aa** (minúsculas), **Aa** (primeira letra maiúscula) ou **Limpar espaços** para corrigir espaçamentos.',
      '**Copie, exporte ou limpe:** Clique em **Copiar texto** para copiar para a área de transferência, **↓ Exportar .TXT** para baixar `texto-{palavras}-palavras.txt` ou **Limpar** (com a faixa **↶ Desfazer limpeza** em um clique caso apague por engano).',
    ],
  },

  metrics: {
    heading: 'O que cada número significa',
    lead: 'Cada métrica deste contador de palavras atualiza em tempo real para responder quantas palavras há no texto sem precisar clicar em enviar:',
    colCard: 'Cartão',
    colCounts: 'O que conta',
    rows: [
      { card: 'Palavras', counts: 'Grupos de caracteres sem espaço separados por espaços, tabulações ou quebras de linha' },
      { card: 'Caracteres', counts: 'Comprimento total incluindo cada letra, número, pontuação, espaço e quebra de linha' },
      { card: 'Sem espaços', counts: 'Total de caracteres após remover espaços, tabulações e quebras de linha (a pontuação permanece)' },
      { card: 'Frases', counts: 'Trechos separados por ., !, ?, ؟ (árabe) ou ۔ (urdu)' },
      { card: 'Parágrafos', counts: 'Blocos separados por pelo menos uma linha em branco' },
      { card: 'Leitura', counts: 'Tempo estimado de leitura silenciosa a 225 palavras por minuto' },
      { card: 'Fala', counts: 'Tempo estimado de apresentação falada a 135 palavras por minuto' },
      { card: 'Palavras mais frequentes', counts: 'Até as 6 palavras mais repetidas (3+ caracteres, excluindo 39 palavras comuns do inglês) com contagem e %' },
    ],
  },

  chars: {
    title: 'Contador de caracteres: com e sem espaços',
    paragraphs: [
      'Muitos formulários de publicação impõem limite de caracteres em vez de palavras, por isso esta página também funciona como contador de caracteres online exibindo **Caracteres** e **Sem espaços** lado a lado. **Caracteres** mede o comprimento total da sequência (`text.length`), incluindo espaços, tabulações, pontuação e quebras de linha, que é exatamente o número usado por meta descrições, campos de SMS e redes sociais.',
      '**Sem espaços** remove todos os espaços em branco para que editores, tradutores e revisores vejam os caracteres visíveis puros. Note que sinais de pontuação e dígitos continuam incluídos em **Sem espaços**; a ferramenta não separa letras do alfabeto de números ou pontuação.',
    ],
  },

  presets: {
    title: 'Limites prontos: meta descrição, post no X e redação',
    lead: 'Selecionar um limite ativa uma barra de progresso ao vivo logo acima da caixa de texto para revisar posts no X, descrições SEO ou o tamanho de uma redação:',
    colPreset: 'Limite',
    colLimit: 'Teto',
    colUse: 'Uso comum',
    rows: [
      { preset: 'Sem limite', limit: 'Nenhum (padrão)', use: 'Artigos longos, transcrições, anotações e capítulos inteiros' },
      { preset: 'Meta desc. (160)', limit: '160 caracteres', use: 'Meta descrições de busca e resumos objetivos de páginas' },
      { preset: 'X / Tweet (280)', limit: '280 caracteres', use: 'Publicações curtas, títulos e descrições de perfil' },
      { preset: 'Redação (500 palavras)', limit: '500 palavras', use: 'Redações curtas, trabalhos acadêmicos e processos seletivos' },
    ],
    paragraphs: [
      'Enquanto você digita dentro de um limite, o contador mostra quanto falta (`restam X`), muda a barra de azul para âmbar em `85%` e fica vermelha com `+N acima` ao passar do teto. Ultrapassar o limite destaca o excesso sem bloquear a digitação nem cortar o texto.',
      'Alternar entre **Sem limite**, **Meta desc. (160)**, **X / Tweet (280)** e **Redação (500 palavras)** nunca apaga nem altera seu rascunho, permitindo testar o mesmo texto contra diferentes limites com facilidade. Muitos autores escrevem livremente em **Sem limite** e depois ativam um teto para enxugar o texto até a barra voltar ao azul. Combinar um limite com **Limpar espaços** elimina espaços duplos ocultos que consomem caracteres em trechos de busca e redes sociais.',
    ],
  },

  reading: {
    title: 'Tempo de leitura e tempo de fala',
    paragraphs: [
      'Saber quantas palavras tem um rascunho fica ainda mais útil quando convertido em tempo real para leitores ou ouvintes. Abaixo do editor, **Leitura** estima a leitura silenciosa a `225` palavras por minuto, e **Fala** estima a leitura em voz alta a `135` palavras por minuto.',
      'Por exemplo, um artigo de `1.000` palavras resulta em cerca de `4,5` minutos de leitura (`4min 27s` no visor) e cerca de `7,5` minutos de fala (`7min 24s` no visor). Textos curtos com menos de um minuto aparecem em segundos (`0s` a `59s`), facilitando o ritmo de introduções de podcast, apresentações e aberturas de artigos.',
    ],
  },

  sentences: {
    title: 'Contador de frases e parágrafos',
    paragraphs: [
      'Acompanhar o número de frases e parágrafos ajuda a quebrar blocos densos antes que o leitor perca o interesse. Este contador de frases separa o texto ao encontrar `.`, `!`, `?`, `؟` ou `۔`, e descarta trechos vazios para que pontuações finais não inflam o total.',
      'Como a separação ocorre estritamente nesses sinais, abreviações com ponto como `Dr.`, `Sr.` ou `p. ex.` podem somar uma frase extra. Para parágrafos, a ferramenta divide apenas em linhas em branco (duas ou mais quebras de linha), mantendo uma quebra simples dentro do mesmo parágrafo. Se você acompanha metas diárias de escrita, combine seus rascunhos com nosso [contador de hábitos diários](tool:habit-counter).',
      'Observar **Frases** junto de **Palavras** ajuda a identificar períodos longos demais antes de enviar um e-mail, artigo ou carta de apresentação. Se **Parágrafos** mostrar `1` após colar uma redação, verifique se o original usava quebras simples em vez de linhas em branco entre blocos. Depois, clique em **Copiar texto** ou **↓ Exportar .TXT** para salvar a versão revisada direto no computador.',
    ],
  },

  keywords: {
    title: 'Densidade de palavras-chave e ferramentas de caixa',
    lead: 'Abaixo dos botões de ação, o painel **Palavras mais frequentes** calcula a densidade rápida das seis palavras mais usadas no texto junto com atalhos de limpeza em um clique:',
    bullets: [
      '**Palavras mais frequentes (%):** Conta palavras com pelo menos três caracteres, remove pontuação das bordas, ignora `39` palavras comuns do inglês (como `the`, `and`, `for`, `that` e `with`) e exibe a contagem e a porcentagem de cada termo.',
      '**Botões de caixa (`AA`, `aa`, `Aa`):** Convertem todo o rascunho para **MAIÚSCULAS**, **minúsculas** ou **Primeira Letra Maiúscula** em um clique.',
      '**Limpar espaços:** Reduz espaços ou tabulações repetidas a um único espaço, ajusta três ou mais quebras seguidas para uma linha em branco e remove espaços sobrando no início e no fim.',
      '**Som e Desfazer limpeza:** Alterne o botão de alto-falante (`🔊` / `🔇`) para um clique suave nas ações de formatação e clique em **↶ Desfazer limpeza** se esvaziar a caixa por acidente.',
    ],
    closing:
      'Para contar itens físicos, repetições ou eventos ao vivo em vez de texto digitado, volte ao nosso [contador de números online](tool:home).',
  },

  docsCompare: {
    title: 'Contador de palavras vs Word e Google Docs',
    lead: 'Contador de palavras no navegador permite conferir textos colados, e-mails ou trechos de PDF em um segundo sem abrir um editor pesado nem criar arquivos temporários. Compare esta página com o Microsoft Word e o Google Docs:',
    colFeature: 'Recurso',
    colPage: 'Esta página',
    colWord: 'Microsoft Word',
    colDocs: 'Google Docs',
    rows: [
      {
        feature: 'Onde aparece a contagem',
        page: 'Sempre visível acima do editor',
        word: 'Barra de status inferior (Revisão > Contar Palavras)',
        docs: 'Ferramentas > Contagem de palavras (caixa ao vivo opcional)',
      },
      {
        feature: 'Atalho de teclado',
        page: 'Não precisa (sempre ao vivo)',
        word: 'Ctrl+Shift+G (Cmd+Shift+G no Mac)',
        docs: 'Ctrl+Shift+C (Cmd+Shift+C no Mac)',
      },
      {
        feature: 'Números extras',
        page: 'Tempo de leitura/fala, limites prontos, palavras frequentes',
        word: 'Páginas, linhas, caracteres com e sem espaços',
        docs: 'Páginas, caracteres com e sem espaços',
      },
    ],
    closing:
      'Use editores de computador quando precisar de diagramação completa, notas de rodapé ou controle de alterações, e mantenha esta página aberta para limites imediatos, limpeza de texto e contagem rápida ao colar.',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'Meu texto é salvo ou enviado para algum servidor?',
      answer:
        'Toda a contagem roda localmente no seu navegador e nada é enviado para nenhum servidor. Seu rascunho atual fica salvo automaticamente no localStorage do navegador para não se perder ao recarregar; clique em Limpar (ou limpe os dados do site) sempre que quiser removê-lo.',
    },
    {
      question: 'Ele conta palavras com hífen e números como palavras?',
      answer:
        'Sim, as palavras são separadas estritamente por espaços em branco, portanto qualquer grupo de caracteres entre espaços conta como uma palavra. Por exemplo, bem-vindo conta como 1 palavra, 2026 conta como 1 palavra e 500 conta como 1 palavra.',
    },
    {
      question: 'Como contar palavras em um arquivo PDF?',
      answer:
        'Abra o PDF no seu leitor, selecione e copie o texto (Ctrl+C ou Cmd+C) e cole na caixa do editor acima (Ctrl+V ou Cmd+V). Esta página foca em texto colado na hora e não faz importação direta de arquivos PDF ou documentos.',
    },
    {
      question: 'Funciona para textos em chinês ou japonês?',
      answer:
        'Como a contagem de palavras divide por espaços, trechos em chinês ou japonês sem espaços não se separam em palavras individuais precisas no cartão Palavras. Porém, Caracteres e Sem espaços contam cada caractere com exatidão, sendo os indicadores ideais para escritas sem espaços.',
    },
    {
      question: 'Espaços e pontuação contam como caracteres?',
      answer:
        'Sim, Caracteres conta cada letra, dígito, sinal de pontuação, espaço, tabulação e quebra de linha. Sem espaços remove apenas espaços, tabulações e quebras de linha, portanto vírgulas, pontos e símbolos continuam no total de Sem espaços.',
    },
    {
      question: 'Existe um limite de quanto texto posso colar?',
      answer:
        'Não, Sem limite vem selecionado por padrão e não há um teto fixo de palavras ou caracteres no editor. O tamanho prático depende apenas da memória do navegador e da cota de armazenamento local ao salvar rascunhos muito extensos.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

