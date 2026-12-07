// Portuguese (Brazil) article for /pt/tally-counter. Mirrors the English TallyContent structure.
export const TALLY_PT = {
  intro:
    'Use este contador manual online grátis para tocar em qualquer ponto da área de contagem e registrar cada item direto no navegador. Não exige cadastro, os totais ficam salvos automaticamente no seu dispositivo e o contador funciona offline após a primeira visita.',
  intent:
    'Toque em qualquer lugar ou pressione <kbd>Espaço</kbd> para somar um, pressione <kbd>↓</kbd> para subtrair um, ou vá direto para [como usar](#how-to-use-the-tally-counter).',

  whatIs: {
    title: 'O que é um contador manual?',
    lead: 'Um contador manual é um aparelho ou ferramenta simples que adiciona um a um total visível a cada toque ou clique. Modelos mecânicos acompanham públicos e estoques há décadas, enquanto versões de navegador trazem desfazer, passos personalizados e histórico salvo.',
    colType: 'Tipo',
    colHow: 'Como funciona',
    colBest: 'Melhor para',
    rows: [
      {
        type: 'Contador mecânico de mão',
        how: 'Alavanca de polegar gira rodas numeradas; botão lateral zera',
        bestFor: 'Contagens ao ar livre sem pilhas',
      },
      {
        type: 'Contador digital de mão',
        how: 'Tela LCD com pilha, botão de pulso e chave de zerar',
        bestFor: 'Contagem manual silenciosa em ambientes internos',
      },
      {
        type: 'Contador de dedo',
        how: 'Anel compacto preso a um dedo para apertar com o polegar',
        bestFor: 'Caminhadas, orações ou carreiras de tricô',
      },
      {
        type: 'Contador manual online',
        how: 'Área de toque no navegador com abas, desfazer, passos e exportação',
        bestFor: 'Celulares e computadores que precisam de registros salvos',
      },
    ],
  },

  howTo: {
    title: 'Como usar o contador manual',
    lead: 'Todos os controles principais estão no cartão acima, prontos para começar a contar na hora:',
    steps: [
      '**Toque para somar:** Clique ou toque dentro da área pontilhada, aperte **+** ou pressione <kbd>Espaço</kbd>, <kbd>↑</kbd>, <kbd>→</kbd>, <kbd>+</kbd> ou <kbd>=</kbd>.',
      '**Subtraia:** Clique em **−** ou pressione <kbd>↓</kbd>, <kbd>←</kbd>, <kbd>-</kbd> ou <kbd>_</kbd> para diminuir um passo.',
      '**Escolha o passo:** Selecione `+1`, `+5`, `+10`, `+100` ou **+ Outro** (qualquer inteiro positivo) na barra de **Passo**.',
      '**Adicione outro contador:** Clique em **+ Novo contador** na barra superior de abas (ou abra **Contadores**) para criar e alternar listas.',
      '**Defina uma meta:** Clique na pílula **Meta** (`33`, `99`, `100`, `1000` ou personalizada) ou abra **Configurações** para limites mínimo e máximo, **Atual** e **Valor inicial**.',
      '**Desfaça ou zere:** Pressione <kbd>U</kbd> ou <kbd>Ctrl+Z</kbd> para desfazer até 50 toques, <kbd>Ctrl+Y</kbd> para refazer, ou **Zerar** (<kbd>R</kbd>) para voltar ao valor inicial.',
    ],
  },

  shortcuts: {
    heading: 'Atalhos de teclado',
    colKey: 'Tecla',
    colAction: 'Ação',
    rows: [
      { keys: 'Espaço, ↑, →, +, =', action: 'Somar um passo' },
      { keys: '↓, ←, -, _', action: 'Subtrair um passo' },
      { keys: 'U ou Ctrl+Z (Cmd+Z)', action: 'Desfazer o último toque (50 passos)' },
      { keys: 'Ctrl+Y ou Ctrl+Shift+Z', action: 'Refazer toque desfeito (50 passos)' },
      { keys: 'R', action: 'Zerar para o Valor inicial' },
      { keys: 'F', action: 'Alternar tela cheia (Esc sai)' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Buscar ferramentas do site' },
    ],
    note: 'Os atalhos pausam automaticamente enquanto você digita em campos de texto ou abre janelas.',
  },

  features: {
    title: 'Recursos do contador manual digital',
    lead: 'Este contador digital combina uma área rápida de toque com abas, registros e ferramentas de exportação.',
    tapZone: {
      title: 'Área ampla para tocar em qualquer lugar',
      body: 'O painel central atua como uma grande superfície pontilhada com o aviso "Toque em qualquer lugar para contar", dispensando mirar em um botão pequeno enquanto você observa uma fila ou prateleira. No celular, os botões largos **−**, **+** e **Zerar** ficam logo abaixo ao alcance do polegar.',
    },
    multiTabs: {
      title: 'Várias contagens ao mesmo tempo',
      body: 'A barra superior de abas exibe cada contador com seu ponto colorido, nome e total. Clique em **+ Novo contador** ou carregue um dos cinco modelos rápidos (Água, Tasbih, Treino, Estoque, Leitura). Suas contagens manuais salvam em um espaço separado da página inicial; para ver de 2 a 12 totais lado a lado, abra nosso [contador múltiplo](tool:multi-counter).',
    },
    stepsTargets: {
      title: 'Passos, metas e marcações fixadas',
      body: 'Ao conferir mercadorias embaladas, mudar o passo para **+5** ou **+10** economiza toques. Por exemplo, contar caixas com 10 garrafas e **Meta** de `100` exibe uma barra de progresso e dispara brilho verde, confete e toque sonoro ao atingir 100. Clique em **Fixar** acima do número para registrar uma nota com horário como `Corredor 4`.',
    },
    soundVoice: {
      title: 'Som, voz e tela cheia',
      bullets: [
        '**Som e leitura falada:** Alterne quatro pacotes de som Web Audio (Suave, Mecânico, Madeira, Digital), leitura por voz ou vibração no celular em **Configurações**.',
        '**Contagem por voz:** Em navegadores compatíveis com Web Speech API, clique em **Voz** e diga `mais`, `próximo`, `menos` ou `zerar`.',
        '**Tela cheia e temas:** Pressione <kbd>F</kbd> para ampliar o painel, alterne modo claro ou escuro, escolha entre 10 temas ou cores próprias, ajuste o tamanho (`P` a `XG` ou `Auto`) ou ative **Manter tela ativa**.',
      ],
    },
    historyShare: {
      title: 'Desfazer, histórico, compartilhar e incorporar',
      bullets: [
        '**Histórico e gráficos:** Veja até 500 registros em **Histórico** com valor máximo, variação líquida, ritmo por minuto, mapa de 24 horas e gráficos de 7 dias ou 4 semanas.',
        '**Exportação e backup:** Baixe **CSV**, **Excel (.xls)** ou **PDF** imprimível pelo Histórico, ou faça backup e restaure até 100 contadores em **JSON** dentro de **Contadores**.',
        '**Compartilhar e incorporar:** Compartilhe um link editável ou somente leitura ou cartão **PNG** em **Compartilhar**, ou copie um widget iframe em **Incorporar**.',
      ],
    },
  },

  marks: {
    title: 'Tracinhos no papel vs contador digital',
    paragraphs: [
      'A contagem tradicional no papel usa grupos de cinco traços: quatro riscos verticais cortados por uma quinta linha diagonal. Agrupar de cinco em cinco ajuda a somar folhas curtas, mas marcar à mão ainda causa borrões e erros acima de cem.',
      'Contador manual digital é mais rápido assim que a sessão cresce ou ganha ritmo. Cada toque atualiza o total na hora, permite corrigir erros subtraindo e salva localmente no {{localStorage}} do navegador entre recarregamentos (limpar dados do site ou fechar janela anônima apaga esse armazenamento).',
      'Folhas de papel continuam úteis para conferências curtas de 10 ou 20 itens sem tela. Quando o fluxo acelera ou envolve várias categorias, um contador online evita margens apertadas e borrões: cada toque grava horário no **Histórico**, mede o ritmo ao vivo e exporta resumos limpos em **CSV**, **Excel** ou **PDF**.',
    ],
  },

  compare: {
    title: 'Contador manual online vs contador físico de mão',
    lead: 'Compare o painel de toque no navegador com um contador mecânico ou LCD físico antes da sua próxima contagem.',
    colFeature: 'Recurso',
    colOnline: 'Contador online',
    colHandheld: 'Contador físico',
    rows: [
      { feature: 'Custo', online: 'Grátis em qualquer navegador', handheld: 'Cerca de US$ 5 a US$ 25 por unidade' },
      { feature: 'Desfazer', online: 'Desfazer e refazer de 50 passos', handheld: 'Nenhum' },
      { feature: 'Subtrair', online: 'Botão − e tecla ↓; aceita negativos', handheld: 'Apenas soma na maioria dos modelos' },
      { feature: 'Várias listas', online: 'Abas rápidas e painel para muitas listas', handheld: 'Um aparelho por categoria' },
      { feature: 'Histórico', online: '500 registros, gráficos e CSV/Excel/PDF/JSON', handheld: 'Nenhum (zerar apaga tudo)' },
      { feature: 'Som', online: 'Silencioso mais 4 sons sintetizados', handheld: 'Clique mecânico fixo' },
      { feature: 'Bateria', online: 'Usa o celular ou PC; funciona offline (PWA)', handheld: 'Mecânico sem pilha; LCD usa bateria moeda' },
    ],
  },

  useCases: {
    title: 'O que você pode contar com este contador?',
    lead: 'De portarias de eventos a hobbies em casa, um contador manual digital mantém cada contagem exata com um toque por item. Escolha as páginas dedicadas abaixo para lotação ou dhikr, ou continue aqui para contagens gerais.',
    colUse: 'Uso',
    colExample: 'Exemplo',
    colTool: 'Melhor ferramenta neste site',
    rows: [
      { use: 'Eventos e entradas', example: 'Registrar entradas e saídas frente à lotação', tool: 'Contador de Pessoas', toolId: 'people-counter' },
      { use: 'Orações e dhikr', example: 'Contar rodadas de 33, 99 ou 100 recitações', tool: 'Tasbih Digital', toolId: 'tasbih-counter' },
      { use: 'Treinos', example: 'Contar flexões, voltas ou séries', tool: 'Esta página (ou Repetições)', highlight: true },
      { use: 'Estoque', example: 'Contar itens de prateleira em +5 ou +10', tool: 'Esta página', highlight: true },
      { use: 'Observação de aves', example: 'Uma aba por espécie avistada', tool: 'Esta página', highlight: true },
      { use: 'Pesquisas', example: 'Registrar tráfego ou respostas de enquetes', tool: 'Esta página', highlight: true },
      { use: 'Tricô e crochê', example: 'Acompanhar pontos ou carreiras da receita', tool: 'Esta página', highlight: true },
    ],
    closing:
      'Para tarefas com várias categorias como pesquisas ou observação de aves, abra abas nomeadas com cores distintas para não misturar totais. Em conferências de estoque, mude o passo para `+5` ou `+10` e clique em **Fixar** para registrar corredores; em treinos ou tricô, defina uma **Meta** para receber aviso visual e sonoro a cada rodada concluída.',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'O que é um contador manual?',
      answer:
        'É um dispositivo ou aplicativo de navegador que soma a um total acumulado a cada toque ou tecla pressionada. Ele serve para registrar público, estoque ou repetições sem perder a conta de cabeça.',
    },
    {
      question: 'O que são marcas de contagem?',
      answer:
        'São traços desenhados à mão em grupos de cinco, com quatro linhas verticais cortadas por uma quinta linha diagonal. Agrupar de cinco em cinco facilita somar folhas de papel.',
    },
    {
      question: 'Como usar um contador manual?',
      answer:
        'Toque dentro da caixa pontilhada acima ou pressione Espaço para somar um, e clique em − ou ↓ para subtrair. Use a barra inferior para passos, Meta para objetivos e + Novo contador para novas abas.',
    },
    {
      question: 'O que este contador faz?',
      answer:
        'Ele registra cada toque na hora, guarda até 500 entradas no navegador e oferece desfazer, alertas de meta, gráficos, exportação em CSV/Excel/PDF e links de compartilhamento.',
    },
    {
      question: 'Posso manter mais de uma contagem ao mesmo tempo?',
      answer:
        'Sim, clique em + Novo contador na barra superior de abas para criar contagens separadas com cores próprias e alternar com um toque. Se quiser ver todas as listas na tela juntas, abra o Contador Múltiplo listado abaixo.',
    },
    {
      question: 'Posso desfazer um toque errado?',
      answer:
        'Sim, clique em Desfazer ou pressione U ou Ctrl+Z para reverter até 50 ações, ou Ctrl+Y para refazer. Você também pode clicar em − a qualquer momento para subtrair manualmente.',
    },
    {
      question: 'Posso usar este contador no celular?',
      answer:
        'Sim, telas móveis exibem a grande área de toque com botões confortáveis de −, + e Zerar logo abaixo. As contagens salvam automaticamente no navegador, aceitam vibração e funcionam offline após o primeiro acesso.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

