// Portuguese (Brazil) content for /pt/people-counter.
// Main search term (verified via Google Autocomplete pt-BR/br): "contador de pessoas".

export const PEOPLE_PT = {
  intro:
    'Use este contador de pessoas online grátis para registrar entradas, saídas e lotação em tempo real direto no navegador. Ele dispensa cadastro, facilita a contagem no celular ou notebook, salva os números localmente e funciona offline após a primeira visita.',
  intent:
    'Defina sua capacidade máxima e toque em **+ 1 ENTRADA** a cada chegada ou **− 1 SAÍDA** a cada saída, ou veja [como usar](#how-to-use-the-people-counter).',

  whatIs: {
    title: 'O que é um contador de lotação online?',
    paragraphs: [
      'Um contador de lotação online é uma ferramenta manual no navegador que acompanha quantas pessoas estão dentro de um espaço conforme você toca nos botões de entrada e saída. Diferente de sensores infravermelhos ou câmeras de teto comerciais, ele não exige instalação, cabos nem mensalidade.',
      'Contar público no celular ou tablet substitui contas de cabeça e dois contadores mecânicos por uma única tela que mostra ocupação atual, vagas restantes e pico de lotação.',
    ],
  },

  howTo: {
    title: 'Como usar o contador de pessoas',
    lead: 'Todos os controles de porta ficam no cartão acima, transformando sua tela em um contador ágil em segundos:',
    steps: [
      '**Defina a capacidade máxima:** Digite seu limite de referência no campo **Capacidade máx.** (padrão `100`, mínimo `1`).',
      '**Toque em + 1 ENTRADA:** Pressione o botão verde **+ 1 ENTRADA** (ou <kbd>Espaço</kbd>, <kbd>↑</kbd> ou <kbd>+</kbd> no teclado) sempre que alguém entrar.',
      '**Toque em − 1 SAÍDA:** Pressione o botão vermelho **− 1 SAÍDA** (ou <kbd>↓</kbd> ou <kbd>-</kbd>) quando alguém sair; o botão desativa em zero para que a lotação nunca fique abaixo de `0`.',
      '**Acompanhe os alertas de capacidade:** A barra fica âmbar ao atingir 85% e muda para vermelho com o aviso **LOTAÇÃO MÁXIMA**, som e vibração em 100%, ainda permitindo tocar `+ 1 ENTRADA` se alguém entrar mesmo assim.',
      '**Mantenha a tela ativa, silencie ou zere:** Ative **Som** ou **Manter tela** (em dispositivos compatíveis) durante o turno, e clique em **Zerar** para confirmar e limpar os números da sessão mantendo o limite de capacidade.',
    ],
  },

  readouts: {
    title: 'Lotação, capacidade e pico explicados',
    lead: 'A contagem ao vivo segue uma fórmula clara: {{lotação = total entradas − total saídas}}. Junto com a barra de progresso, esses indicadores separam quem está dentro agora do movimento total do dia.',
    colReadout: 'Indicador',
    colMeaning: 'O que significa',
    rows: [
      {
        readout: 'Lotação atual',
        meaning: 'Número de pessoas dentro do local neste momento (Total entradas − Total saídas)',
      },
      {
        readout: 'Vagas restantes e % ocupado',
        meaning: 'Espaço livre abaixo de Capacidade máx. mais barra de progresso percentual',
      },
      {
        readout: 'Total entradas',
        meaning: 'Soma acumulada de cada toque em + 1 ENTRADA desde a última vez que zerou',
      },
      {
        readout: 'Total saídas',
        meaning: 'Soma acumulada de cada toque em − 1 SAÍDA desde a última vez que zerou',
      },
      {
        readout: 'Pico de lotação',
        meaning: 'Maior quantidade simultânea atingida em qualquer instante da sessão',
      },
    ],
    safetyNote:
      'Diferente de contadores básicos que mostram apenas um dígito, manter os cinco indicadores visíveis ajuda a perceber gargalos cedo. Lembre-se de que esta página não é um sistema certificado de controle de lotação: o valor de **Capacidade máx.** funciona apenas como alerta pessoal e não substitui as normas locais de segurança contra incêndio nem os limites oficiais do seu espaço.',
  },

  doorTips: {
    title: 'Como fazer uma contagem precisa na porta',
    lead: 'Por ser um contador manual no navegador, hábitos simples na entrada mantêm o número da tela fiel à sala:',
    items: [
      '**Escolha uma linha imaginária fixa:** Conte cada visitante exatamente ao cruzar o batente da porta em vez de esperar que avance para dentro.',
      '**Deixe uma pessoa por entrada:** Se o espaço tiver duas portas, posicione um responsável em cada acesso em vez de estimar à distância.',
      '**Ative Manter tela no celular:** Ligue essa opção antes de um turno movimentado para evitar que a tela apague no meio da fila.',
      '**Use som ou vibração como retorno:** Mantenha **Som** ou a vibração do aparelho ligados para continuar olhando a fila enquanto toca com o polegar.',
      '**Confira em pausas calmas:** Nos intervalos de menor fluxo, compare o visor com uma olhada rápida no salão para ajustar saídas não marcadas.',
    ],
    closing:
      'Quando famílias ou grupos grandes entram juntos, conte em blocos rápidos de dois ou três ao passar pela porta para não perder ninguém em um único toque. Se outro voluntário assumir o posto no meio do turno, passe o mesmo aparelho ou mantenha a aba aberta para preservar o total salvo localmente. Antes de tocar em **Zerar** ao final do evento, anote **Total entradas** e **Pico de lotação** para o seu registro.',
  },

  places: {
    title: 'Onde usar contadores de público e presença?',
    lead: 'Contador de pessoas e controle de acesso ajudam equipes, voluntários e organizadores a gerenciar salas, filas e eventos sem comprar aparelhos extras. De cultos e reuniões comunitárias até portas de lojas, uma só tela atende à rotina diária.',
    colPlace: 'Local',
    colWhat: 'O que contar',
    rows: [
      {
        place: 'Salas de aula e laboratórios',
        what: 'Lista de presença de alunos, excursões e atividades em grupo',
      },
      {
        place: 'Igrejas e centros comunitários',
        what: 'Público em salões principais, salas de apoio e encontros',
      },
      {
        place: 'Bibliotecas e museus',
        what: 'Fluxo de visitantes, salas de leitura e entradas de exposições',
      },
      {
        place: 'Lojas e cafeterias',
        what: 'Contagem de clientes e controle de filas na entrada',
      },
      {
        place: 'Academias, piscinas e estúdios',
        what: 'Acompanhamento de ocupação em áreas compartilhadas frente ao limite da sala',
      },
      {
        place: 'Eventos e auditórios',
        what: 'Controle de público em oficinas, palestras e portarias',
      },
    ],
    closing:
      'Equipes de recepção e logística usam esta tela como contador de visitantes e registro de presença sempre que precisam de resultados imediatos sem configuração complicada.',
  },

  vsSensors: {
    title: 'Contador online de porta vs sensores automáticos',
    lead: 'Esta página ocupa o meio-termo entre um contador mecânico de bolso e sensores instalados no teto. Se você precisa apenas contar em um sentido com passos personalizados e histórico exportável em vez de entrada e saída, use nosso [contador manual online](tool:tally-counter).',
    colFeature: 'Recurso',
    colOnline: 'Esta ferramenta web',
    colClicker: 'Contador mecânico',
    colSensor: 'Sensor ou câmera',
    rows: [
      {
        feature: 'Custo',
        online: 'Grátis em qualquer navegador',
        clicker: 'Cerca de US$ 5–25 por unidade',
        sensor: 'Centenas a milhares mais instalação',
      },
      {
        feature: 'Entradas e saídas',
        online: 'Botões dedicados + 1 ENTRADA e − 1 SAÍDA',
        clicker: 'Conta apenas para cima (pede duas unidades)',
        sensor: 'Feixe bidirecional ou vídeo automático',
      },
      {
        feature: 'Indicadores ao vivo',
        online: 'Lotação, % ocupado, Entradas/Saídas, Pico',
        clicker: 'Apenas um total acumulado',
        sensor: 'Painéis e relatórios automatizados',
      },
      {
        feature: 'Tempo de preparo',
        online: 'Imediato e funciona offline',
        clicker: 'Imediato',
        sensor: 'Fixação física e calibração',
      },
      {
        feature: 'Equipe',
        online: 'Exige alguém tocando na porta',
        clicker: 'Exige alguém clicando',
        sensor: 'Opera sem operador 24 horas',
      },
    ],
  },

  severalGroups: {
    title: 'Contar vários grupos ao mesmo tempo',
    body: 'Esta página controla um único total compartilhado por ambiente. Quando precisar de contagens separadas lado a lado para adultos, crianças, convidados ou diferentes portões com soma geral automática, use nosso [contador múltiplo](tool:multi-counter).',
  },

  faqTitle: 'Perguntas frequentes',
  faqs: [
    {
      question: 'O que é um contador de pessoas?',
      answer:
        'É uma ferramenta de navegador ou dispositivo de porta que registra quantas pessoas entram, saem e permanecem dentro de um ambiente. Esta página oferece botões dedicados de + 1 ENTRADA e − 1 SAÍDA com barra de capacidade e pico de lotação.',
    },
    {
      question: 'Como contar pessoas entrando e saindo de uma sala?',
      answer:
        'Digite seu limite em Capacidade máx., depois toque em + 1 ENTRADA (ou pressione Espaço) a cada chegada e − 1 SAÍDA (ou ↓) a cada saída. Sua sessão é salva automaticamente no localStorage do navegador.',
    },
    {
      question: 'Qual é a diferença entre total de entradas e lotação atual?',
      answer:
        'Total entradas soma todas as chegadas da sessão inteira e nunca diminui quando alguém sai. Já a lotação atual subtrai Total saídas de Total entradas para mostrar quantas pessoas estão dentro neste instante.',
    },
    {
      question: 'O que é pico de lotação?',
      answer:
        'Pico de lotação registra a maior ocupação simultânea atingida durante a sessão atual. Mesmo depois que o público começa a sair e a lotação atual cai, o pico permanece salvo até você clicar em Zerar.',
    },
    {
      question: 'Posso usar como contador de presença em aulas ou eventos?',
      answer:
        'Sim, professores e recepcionistas usam com frequência para contar alunos e participantes em salas, cultos e palestras. Basta tocar em + 1 ENTRADA conforme chegam e ler Total entradas ou Pico de lotação ao começar.',
    },
    {
      question: 'Um contador de pessoas online é tão preciso quanto um sensor?',
      answer:
        'A precisão de uma ferramenta manual depende da atenção de quem toca nos botões. Uma pessoa atenta em uma única porta acompanha o fluxo com ótima exatidão, enquanto locais grandes com vários acessos sem equipe costumam usar sensores automáticos.',
    },
    {
      question: 'A capacidade máxima substitui o limite legal do meu espaço?',
      answer:
        'Não, esta página não é um sistema certificado de controle de lotação e o campo Capacidade máx. é apenas um alerta visual e sonoro no navegador. Confirme e siga sempre o limite oficial e as normas locais de segurança contra incêndio e do seu local.',
    },
  ],

  moreToolsTitle: 'Mais ferramentas de contagem',
}

