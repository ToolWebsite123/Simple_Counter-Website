// Portuguese content for /pt/habit-counter.
// Main search term (aligned with glossary + Google Autocomplete pt-BR/br): "contador de hábitos".

export const HABIT_PT = {
  intro:
    'Use este contador de hábitos online grátis para construir rotinas consistentes, marcar suas metas diárias e acompanhar sua evolução em uma grade de 14 dias. Este rastreador de hábitos privado funciona sem criar conta, salva tudo no próprio dispositivo e opera offline após a primeira visita.',
  intent:
    'Adicione um hábito, defina uma meta diária e toque em **+1** a cada avanço para manter o ritmo, ou vá direto para [como usar](#how-to-use-the-habit-tracker).',

  whatIs: {
    title: 'O que é um rastreador e contador de hábitos?',
    paragraphs: [
      'Uma ferramenta simples de controle registra se você cumpriu uma rotina a cada dia para que seu esforço fique visível em vez de se perder na memória. O autor James Clear descreve o método básico como manter um calendário na parede e marcar todos os dias em que você executa o comportamento.',
      'Muitas listas oferecem apenas uma caixa de sim ou não, escondendo o avanço parcial em rotinas maiores. Contar quantidades exatas torna o acompanhamento mais flexível: você registra `8` copos de água, `20` páginas lidas ou `33` repetições de atenção plena toque a toque até a barra atingir `100%`.',
    ],
  },

  howTo: {
    title: 'Como usar o contador de hábitos',
    lead: 'A página abre com três cartões prontos (**Copos de água** em `8`, **Páginas lidas** em `20` e **Dhikr / Atenção plena** em `33`) para você começar já ou adaptar sua lista:',
    steps: [
      '**Digite o nome do hábito:** escreva uma rotina em **Novo hábito diário** no topo do painel.',
      '**Defina a Meta diária:** escolha qualquer número inteiro a partir de `1` (padrão `10`).',
      '**Clique em + Adicionar hábito:** o novo cartão surge no final com cor própria, barra de progresso e grade de 14 dias.',
      '**Toque em +1 ou − ao longo do dia:** clique em **+1** sempre que concluir uma unidade (você pode passar da meta) ou em **−** para corrigir um toque extra até `0`.',
      '**Edite ou remova cartões:** clique em **✎** para mudar o nome ou a meta de um hábito, ou em **✕** (disponível quando há mais de um hábito) para excluir o cartão e seu histórico.',
      '**Confira a grade de 14 dias:** passe o cursor sobre qualquer quadrado na base do cartão para ver a contagem exata daquela data frente à sua meta.',
    ],
    screenTitle: 'O que a tela mostra',
    screenLead:
      'Cada cartão deste contador de hábitos reúne o progresso de hoje e o histórico recente em uma única visão:',
    colItem: 'Item',
    colMeaning: 'O que significa',
    screenRows: [
      {
        item: 'Hoje x / meta (%)',
        meaning: 'Contagem de hoje, meta diária e percentual rumo a 100%',
      },
      {
        item: 'Barra de progresso',
        meaning: 'Preenchimento colorido mostrando quão perto você está da meta de hoje',
      },
      {
        item: 'Selo ✓ Meta batida',
        meaning: 'Aparece com borda verde assim que o total do dia atinge sua meta',
      },
      {
        item: 'Sequência',
        meaning: 'Dias locais consecutivos cumprindo a meta (verifica até 365 dias)',
      },
      {
        item: 'Grade de 14 dias',
        meaning: 'Últimos 14 dias: cor sólida = meta batida, tom suave = parcial, cinza = zero',
      },
      {
        item: 'Botão ✎',
        meaning: 'Abre campos no próprio cartão para editar o nome ou a meta diária',
      },
      {
        item: 'Botão ✕',
        meaning: 'Pede confirmação e remove o hábito e o histórico (com 2 ou mais hábitos)',
      },
      {
        item: 'Botão 🔊 / 🔇',
        meaning: 'Liga ou desliga os cliques sonoros e o sino ao bater a meta',
      },
    ],
  },

  streaks: {
    title: 'Como funcionam as sequências',
    paragraphs: [
      'Uma sequência diária mede quantos dias locais seguidos seu total atingiu ou superou a meta diária. Aqui o dia de hoje funciona como janela de tolerância: se você cumpriu ontem e ainda não terminou hoje, sua sequência anterior segue visível até a meia-noite e sobe mais um dia assim que você alcança a meta de hoje.',
      'Se um dia anterior terminar abaixo da meta (zero ou parcial), a sequência ativa volta para `0 dias`, mesmo que o quadrado parcial continue colorido em tom suave na grade de 14 dias. Quando falhar, siga a regra prática de James Clear de nunca falhar duas vezes seguidas e retome no dia seguinte.',
      'O cálculo olha até `365` dias locais usando o relógio do seu aparelho, então a virada acontece na sua própria meia-noite. A grade de 14 dias logo abaixo do cartão mostra todo o esforço recente mesmo após um recomeço, e caso toque **+1** a mais hoje, basta clicar em **−** sem alterar dias passados.',
    ],
  },

  ideas: {
    title: 'Hábitos para acompanhar e ideias de metas diárias',
    lead: 'Escolher quais hábitos acompanhar dá mais resultado quando você começa com três ou quatro rotinas realistas em vez de sobrecarregar a tela. Bons hábitos têm números claros fáceis de marcar, e se sua meta envolver séries e descanso cronometrado para flexões ou agachamentos, combine esta página com nosso [contador de repetições](tool:rep-counter):',
    colHabit: 'Hábito',
    colGoal: 'Exemplo de meta diária',
    rows: [
      { habit: 'Copos de água', goal: '8 copos' },
      { habit: 'Páginas lidas', goal: '20 páginas' },
      { habit: 'Passos (em milhares)', goal: '8 (para 8.000 passos)' },
      { habit: 'Flexões', goal: '30 repetições' },
      { habit: 'Minutos de meditação', goal: '10 minutos' },
      { habit: 'Dia de sobriedade', goal: '1 registro por dia' },
    ],
    closingParagraphs: [
      'Escolha uma meta diária pequena o bastante para cumprir até em dias corridos, pois atingir um alvo realista todo dia cria muito mais consistência do que perseguir uma meta alta que você pula duas vezes na semana. Adapte os três cartões iniciais com **✎** ou exclua o que não precisar com **✕** mantendo ao menos um cartão ativo, e depois aumente a meta ou crie novos cartões com **+ Adicionar hábito**.',
      'Equilibrar hábitos saudáveis simples com um foco pessoal mantém o acompanhamento rápido e sustentável. Lembre-se de que esta página traz informações gerais e funciona como ferramenta pessoal de contagem, não constituindo aconselhamento médico nem suporte clínico. Para lembranças em árabe ou urdu com ciclos de 33/99/100 e frases prontas, abra nosso [tasbih digital](tool:tasbih-counter).',
    ],
  },

  cadence: {
    title: 'Acompanhamento diário, semanal ou mensal',
    paragraphs: [
      'Contador de hábitos como este foi feito especificamente para rotinas diárias que zeram à meia-noite local. Ele não inclui agendas semanais configuráveis, visão mensal nem gráficos anuais.',
      'Se você segue uma meta semanal (como correr três vezes na semana) ou um desafio de 30 dias, há duas saídas práticas: dividir o volume semanal por sete para criar uma meta diária menor, ou registrar `1` nos dias em que cumprir a tarefa e olhar a grade de 14 dias para conferir quantos quadrados preencheu nas últimas duas semanas.',
    ],
  },

  comparison: {
    title: 'Ferramenta online vs aplicativos e planilhas',
    lead: 'Aplicativos de hábitos, folhas impressas e contadores web equilibram praticidade e privacidade de maneiras diferentes. Esta página roda em qualquer navegador sem cadastro, enquanto apps móveis oferecem notificações e uma folha impressa fica totalmente fora da internet na sua mesa:',
    colFeature: 'Recurso',
    colPage: 'Esta página',
    colApps: 'Apps de celular',
    colPaper: 'Papel ou PDF',
    colNotion: 'Notion ou planilha',
    rows: [
      {
        feature: 'Cadastro',
        page: 'Nenhum',
        apps: 'Geralmente exigido',
        paper: 'Nenhum',
        notion: 'Conta obrigatória',
      },
      {
        feature: 'Lembretes',
        page: 'Nenhum',
        apps: 'Notificações push',
        paper: 'Nenhum',
        notion: 'Manual ou complementos pagos',
      },
      {
        feature: 'Sincronização',
        page: 'Apenas neste navegador',
        apps: 'Nuvem entre aparelhos',
        paper: 'Apenas folha física',
        notion: 'Sincronização em nuvem',
      },
      {
        feature: 'Privacidade',
        page: 'Salvo localmente no navegador',
        apps: 'Salvo em servidores do app',
        paper: 'Fica no papel',
        notion: 'Salvo no espaço em nuvem',
      },
    ],
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'Meus dados de hábitos são privados?',
      answer:
        'Sim, cada hábito, contagem diária e preferência de som fica salva somente no localStorage do seu navegador atual, sem conta nem envio para servidores. Lembre-se de que limpar os dados do site ou cookies apaga seus hábitos e histórico.',
    },
    {
      question: 'Meus hábitos sincronizam entre o celular e o computador?',
      answer:
        'Não, esta página não possui conta na nuvem nem sincronização entre aparelhos. Cada navegador guarda sua própria lista localmente, então escolha o aparelho que você usa com mais frequência.',
    },
    {
      question: 'O que acontece com minha sequência se eu pular um dia?',
      answer:
        'Deixar um dia anterior completo sem cumprir (ou abaixo da meta diária) interrompe a corrente e zera a sequência exibida para 0 dias, mantendo os totais antigos sombreados na grade de 14 dias. Seguindo a regra de James Clear de nunca falhar duas vezes, volte no dia seguinte para recomeçar logo.',
    },
    {
      question: 'Posso usar como contador de dias de sobriedade?',
      answer:
        'Sim, adicione um hábito chamado "Dia sóbrio" com Meta diária igual a 1 e toque em +1 a cada dia cumprido. A sequência mostra os dias seguidos salvos localmente, lembrando que esta página é uma ferramenta pessoal de contagem e informação geral, não aconselhamento médico nem apoio clínico.',
    },
    {
      question: 'Posso alterar a meta diária de um hábito depois?',
      answer:
        'Sim, clique no ícone ✎ em qualquer cartão, atualize o número da meta e clique em Salvar. Suas contagens anteriores são preservadas e tanto a sequência quanto a grade de 14 dias se recalculam na hora.',
    },
    {
      question: 'Quantos hábitos posso acompanhar ao mesmo tempo?',
      answer:
        'Não existe um limite rígido na ferramenta (mas ao menos um hábito permanece ativo). A maioria das pessoas mantém mais constância começando com três ou quatro metas diárias antes de adicionar novos cartões.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}
