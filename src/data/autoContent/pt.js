// Portuguese (Brazil) content for /pt/auto-counter.
// Main search term (verified via Google Autocomplete pt-BR): "contador automático".

export const AUTO_PT = {
  intro:
    'Use este contador automático online grátis para contar para cima ou para baixo em um ritmo fixo, sem tocar em nada no seu navegador. Funciona sem cadastro, salva o número atual e os seus ajustes no seu dispositivo e funciona offline depois da primeira visita.',
  intent:
    'Ajuste a velocidade e toque em **Iniciar contagem automática** ou <kbd>Espaço</kbd> para que ele avance sozinho, ou vá direto para [como usar](#how-to-use-the-auto-counter).',

  whatIs: {
    title: 'O que é um contador automático?',
    paragraphs: [
      'Um contador automático é uma ferramenta web que aumenta ou diminui um número sozinho em um intervalo constante, em vez de esperar toques manuais. Depois de definir o intervalo, o início e o passo, a contagem avança de forma contínua sem usar mouse nem teclado.',
      'Ativar o modo automático poupa esforço quando é importante manter um ritmo uniforme. Como o seu progresso, a velocidade, a direção e a meta ficam salvos no `localStorage` do navegador, recarregar a página mantém tudo pronto.',
    ],
  },

  howTo: {
    title: 'Como usar o contador automático',
    lead: 'Todos os controles ficam logo abaixo da tela principal, então você começa em segundos:',
    steps: [
      '**Defina o Início:** digite qualquer número inteiro em **Início** (aceita zero e números negativos).',
      '**Escolha o Passo:** digite qualquer inteiro positivo (`1` ou maior) em **Passo**.',
      '**Selecione o Intervalo de velocidade:** informe de `0.1` a `60` segundos ou toque em um atalho rápido (`0.1s`, `0.5s`, `1s`, `2s` ou `5s`).',
      '**Escolha a direção:** selecione **Contar para cima** ou **Contar para baixo**.',
      '**Configure o Limite de meta:** deixe **Limite de meta** marcado para parar ao chegar, com barra de progresso e tempo estimado, ou ative **Repetir ciclo** para recomeçar em loop.',
      '**Inicie ou zere:** toque em **Iniciar contagem automática** (ou <kbd>Espaço</kbd>) para começar ou pausar, e em **Zerar** (ou <kbd>R</kbd>) para voltar ao valor inicial.',
    ],
    shortcutsTitle: 'Atalhos de teclado',
    colKey: 'Tecla',
    colAction: 'Ação',
    shortcuts: [
      { keys: 'Espaço', action: 'Iniciar ou pausar a contagem' },
      { keys: 'R', action: 'Parar e voltar ao valor de Início' },
    ],
    shortcutsNote: 'Os atalhos são pausados automaticamente enquanto você digita em um campo.',
  },

  settings: {
    title: 'Ajustes de velocidade, passo e meta',
    lead: 'Controles flexíveis diferenciam um bom contador automático de um temporizador rígido:',
    colSetting: 'Ajuste',
    colOptions: 'Opções',
    colExample: 'Exemplo',
    rows: [
      {
        setting: 'Intervalo de velocidade',
        options: '0.1s a 60s (atalhos de 0.1s, 0.5s, 1s, 2s, 5s)',
        example: '0.5s avança duas vezes por segundo',
      },
      {
        setting: 'Direção',
        options: 'Contar para cima ou Contar para baixo',
        example: 'Contar para baixo em exercícios cronometrados',
      },
      {
        setting: 'Início',
        options: 'Qualquer número inteiro (aceita negativos)',
        example: 'Começar em 60 ou em 0',
      },
      {
        setting: 'Passo',
        options: 'Qualquer inteiro a partir de 1',
        example: 'Passo 5 avança 5, 10, 15',
      },
      {
        setting: 'Limite de meta',
        options: 'Ativado (50 por padrão) ou desativado (sem limite)',
        example: 'Parada automática em 100 com aviso',
      },
      {
        setting: 'Repetir ciclo',
        options: 'Recomeça do Início e soma ciclos concluídos',
        example: 'Repetir de 0 a 20 sem pausa',
      },
      {
        setting: 'Som de tique',
        options: 'Clique sonoro opcional a cada passo (desativado no início)',
        example: 'Ative para acompanhar o ritmo pelo som',
      },
    ],
    closing:
      'Enquanto a contagem avança, a barra inferior mostra o valor de início, a porcentagem concluída e o tempo estimado restante. Ao desmarcar **Limite de meta**, o contador continua sem limite (o que desativa **Repetir ciclo** até a meta ser reativada), e cada alteração fica salva no seu navegador.',
  },

  upDown: {
    title: 'Contar para cima ou para baixo automaticamente',
    body: 'A contagem automática serve tanto para somas crescentes quanto para contagens regressivas. Por exemplo, defina **Início** em `0`, **Passo** em `5`, **Limite de meta** em `100` e **Intervalo de velocidade** em `1s` para chegar a 100 em 20 segundos. Para uma contagem regressiva simples, escolha **Contar para baixo**, **Início** em `60`, **Limite de meta** em `0`, **Passo** em `1` e **Intervalo de velocidade** em `1s`; se preferir um relógio com horas, minutos e segundos, abra o nosso [temporizador online](tool:countdown-timer).',
  },

  uses: {
    title: 'Para que serve um contador automático?',
    lead: 'Contador automático como este é ideal sempre que um ritmo constante funciona melhor do que tocar manualmente:',
    items: [
      '**Exercícios de ritmo:** marque uma cadência estável para respiração, intervalos de treino ou atividades em sala de aula.',
      '**Sobreposições de vídeo e lives:** recorte o número grande no seu programa de gravação para aberturas ou contagens ao vivo.',
      '**Prática por ciclos:** execute blocos repetidos de 0 a 30 com **Repetir ciclo** para música, alongamento ou oratória.',
      '**Demonstrações e aulas:** mostre contagens de 5 em 5, de 10 em 10 ou números negativos em uma tela compartilhada.',
      '**Testes visuais:** verifique a atualização da tela ou a largura dos dígitos na velocidade de 0.1s.',
    ],
    closing:
      'Professores e palestrantes costumam projetá-lo em dinâmicas de grupo ou rodízios cronometrados para que toda a sala veja o avanço com clareza. Treinadores e músicos combinam **Som de tique** com intervalos de `0.5s` ou `1s` para manter o pulso, e **Repetir ciclo** registra cada volta automaticamente.',
  },

  vsManual: {
    title: 'Contagem automática versus contagem manual',
    lead: 'Use esta página quando precisar de um ritmo marcado pelo relógio, ou mude para o nosso [contador de números manual](tool:home) quando cada alteração exigir um toque intencional:',
    colFeature: 'Recurso',
    colAuto: 'Contador automático',
    colManual: 'Contador manual',
    rows: [
      {
        feature: 'Gatilho',
        auto: 'Relógio fixo (0.1s a 60s)',
        manual: 'Clique no botão ou tecla',
      },
      {
        feature: 'Sem as mãos',
        auto: 'Avança sozinho até pausar ou chegar à meta',
        manual: 'Exige uma ação a cada número',
      },
      {
        feature: 'Repetição',
        auto: 'Repetir ciclo integrado com contador de voltas',
        manual: 'Reinício manual a cada rodada',
      },
      {
        feature: 'Aviso de meta',
        auto: 'Barra, tempo estimado, brilho, sinal sonoro e vibração',
        manual: 'Barra, brilho, confete e sinal sonoro',
      },
      {
        feature: 'Ideal para',
        auto: 'Ritmo, telas e exercícios com tempo',
        manual: 'Inventários, entradas e contagens ao vivo',
      },
    ],
    closing:
      'Se o seu objetivo é medir a rapidez com que você clica manualmente contra o relógio, experimente o **Teste de CPS** na lista abaixo.',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'Qual é a velocidade máxima do contador automático?',
      answer:
        'O Intervalo de velocidade mais rápido é de 0.1 segundo, o que atualiza o número 10 vezes por segundo (e vai até 60 segundos para ritmos lentos). Aumentar o Passo multiplica quanto o número avança a cada tique.',
    },
    {
      question: 'Ele pode parar sozinho ao chegar a um número?',
      answer:
        'Sim, mantenha Limite de meta marcado e digite o número desejado. O contador para exatamente nesse valor, pisca em verde, emite um sinal sonoro e mostra Meta atingida.',
    },
    {
      question: 'O que a opção Repetir ciclo faz?',
      answer:
        'Quando Limite de meta e Repetir ciclo estão ativos ao mesmo tempo, ao chegar à meta o aviso toca, o número volta ao Início, soma um ao selo de Ciclos concluídos e continua contando sem parar.',
    },
    {
      question: 'Posso configurá-lo para contar de 5 em 5 ou de 10 em 10?',
      answer:
        'Sim, digite 5, 10 ou qualquer número inteiro positivo no campo Passo. Cada tique soma ou subtrai essa quantidade conforme a direção escolhida.',
    },
    {
      question: 'Dá para desligar o som de cada tique?',
      answer:
        'Sim, Som de tique vem desmarcado por padrão para trabalhar em silêncio. Você pode ativá-lo ou desativá-lo quando quiser, e a sua preferência fica salva automaticamente no navegador.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}
