const pt = {
  common: {
    primaryNav: 'Navegação principal',
    loading: 'Carregando…',
    optional: 'Opcional',
    required: 'Obrigatório',
    active: 'Ativo',
    inactive: 'Inativo',
    clear: 'Sem notas',
    hasNotes: 'Com notas',
    noExtraNote: 'Sem nota extra',
    noDestinationYet: 'Sem destino ainda',
    destinationStillOpen: 'Destino ainda em aberto',
    hiddenFromBoard: 'oculto do quadro',
    kitchenAttention: 'Atenção da cozinha',
    partialWork: 'Trabalho parcial',
    recurring: 'Recorrente',
    manual: 'Manual',
    edited: 'Editado',
    generated: 'Gerado',
    changedOrder: 'Pedido alterado',
    draft: 'Rascunho',
    changed: 'Alterado',
    partial: 'Parcial',
    save: 'Salvar',
    saved: 'Salvo',
    openOrder: 'Abrir pedido',
    backToOrders: 'Voltar para pedidos',
    completed: 'Concluído',
    total: 'Total',
    ready: 'Pronto',
    entries: 'registros',
    users: 'usuários',
    templates: 'modelos',
    orders: 'pedidos',
    products: 'produtos',
    materials: 'materiais',
    suppliers: 'fornecedores',
    selectSupplier: 'Selecionar fornecedor',
    selectRawMaterial: 'Selecionar matéria-prima',
  },
  nav: {
    home: 'Início',
    timeline: 'Linha do tempo',
    orders: 'Pedidos',
    customers: 'Clientes',
    production: 'Produção',
    handoff: 'WIP / Passagem',
    preferences: 'Preferências',
    admin: 'Administração',
    setup: 'Configurações',
  },
  shell: {
    homeAria: 'Início do SKOSS',
    brandTitle: 'Operações de cozinha',
    sections: {
      operational: 'Espaços operacionais',
      admin: 'Administração e configuração',
    },
    switchUser: 'Trocar usuário',
    logout: 'Sair',
    login: 'Entrar',
    userMenuAria: 'Abrir menu de usuário e preferências',
    sessionSection: 'Sessão',
    sessionHelp:
      'Mantenha os dados de identidade por perto sem disputar espaço com a navegação principal.',
    preferencesSection: 'Preferências',
    preferencesHelp:
      'Os controles pessoais ficam aqui para que o trabalho diário continue em primeiro plano.',
    languageHelp: 'Troque o idioma da interface para esta sessão.',
    appearanceHelp:
      'Escolha claro, escuro ou seguir o dispositivo nesta sessão.',
    openPreferences: 'Abrir preferências completas',
  },
  roles: {
    owner_admin: { label: 'Administrador proprietário' },
    shift_lead: { label: 'Líder de turno' },
    kitchen: { label: 'Cozinha' },
    sales: { label: 'Vendas' },
  },
  language: {
    label: 'Idioma',
    switcherAria: 'Trocar idioma da interface',
    helper: 'Idioma da interface',
  },
  theme: {
    openMenu: 'Abrir menu de aparência',
    optionsAria: 'Opções de aparência',
    appearance: 'Aparência',
    quickSwitch:
      'Troca rápida. Os controles completos continuam em preferências.',
    quickSwitchHeader: 'Troca rápida no menu do usuário',
    groupAria: 'Preferência de aparência',
    light: {
      label: 'Claro',
      shortLabel: 'Claro',
      description:
        'Superfícies claras para prep diurna, balcão e leitura rápida.',
    },
    dark: {
      label: 'Escuro',
      shortLabel: 'Escuro',
      description:
        'Contraste com menos brilho para madrugadas, prep noturno e espaços escuros.',
    },
    system: {
      label: 'Usar ajuste do dispositivo',
      shortLabel: 'Sistema',
      description:
        'Segue automaticamente a aparência do telefone, tablet ou navegador.',
    },
  },

  operatingModes: {
    pickup: {
      label: 'Retirada',
      description:
        'A maioria dos pedidos fica simples e sai direto para o cliente.',
    },
    delivery: {
      label: 'Entrega',
      description:
        'Rotas, entregadores e passagem precisam de mais visibilidade.',
    },
    mixed: {
      label: 'Misto',
      description:
        'Retirada e entrega importam ao mesmo tempo no fluxo diário.',
    },
  },
  presets: {
    bakery: {
      label: 'Padaria',
      description: 'Melhor para massas, fornadas, WIP e passagem entre turnos.',
    },
    cafe: {
      label: 'Café',
      description:
        'Deixa captura de pedidos e ritmo de balcão um pouco mais em evidência.',
    },
    small_restaurant: {
      label: 'Restaurante pequeno',
      description:
        'Parte do fluxo de serviço, visibilidade de preparo e despacho prático.',
    },
    dark_kitchen: {
      label: 'Dark kitchen',
      description:
        'Dá mais peso ao fluxo de pedidos, prontidão para entregadores e passagem de despacho.',
    },
    food_stall: {
      label: 'Barraca de comida',
      description:
        'Captura rápida, serviço simples e configuração compacta para operação de feira ou pop-up.',
    },
    generic: {
      label: 'Genérico',
      description:
        'Ponto de partida neutro quando o negócio ainda está descobrindo sua forma.',
    },
    other: {
      label: 'Outro',
      description:
        'Use uma base flexível agora e ajuste depois sem ficar preso.',
    },
  },
  presetSuggestions: {
    sharedCutoff: {
      title: 'Mantenha um corte de produção compartilhado visível.',
      body: 'O preset de padaria destaca produção primeiro para enxergar mudanças tardias com facilidade.',
    },
    morningCounter: {
      title: 'Comece com um destino de balcão.',
      body: 'Isso ajuda a reconhecer bandejas de retirada e abertura sem uma configuração pesada.',
    },
    routePacking: {
      title: 'Adicione primeiro um destino tipo rota.',
      body: 'Assim o trabalho de entrega ganha um lugar antes de modelar cada parada em detalhe.',
    },
    mixedDispatch: {
      title: 'Deixe juntas as notas de retirada e rota.',
      body: 'O modo misto mantém as duas visíveis sem forçar outro fluxo.',
    },
    counterRush: {
      title: 'Trate os picos primeiro como captura de pedidos.',
      body: 'O preset de café deixa vendas mais perto para a equipe reagir rápido.',
    },
    simpleMenu: {
      title: 'Comece com nomes práticos de cardápio.',
      body: 'Use os nomes que a equipe já fala antes de refinar variantes depois.',
    },
    courierReady: {
      title: 'Deixe óbvias as notas prontas para entregador.',
      body: 'Algumas notas claras valem mais do que uma grande configuração de despacho.',
    },
    menuBoards: {
      title: 'Mantenha os itens de serviço fáceis de escanear.',
      body: 'Restaurantes pequenos funcionam melhor quando pedidos e preparo continuam conectados.',
    },
    prepNotes: {
      title: 'Deixe espaço para exceções e notas de preparo.',
      body: 'O preset mantém ajustes manuais por perto em vez de escondê-los em telas administrativas.',
    },
    dispatchFlow: {
      title: 'Mostre despacho sem criar um módulo de despacho.',
      body: 'Este preset só desloca a ênfase visual para trabalho pronto para entrega.',
    },
    handoffNotes: {
      title: 'Faça das notas de passagem parte do fluxo principal.',
      body: 'Equipes de dark kitchen costumam precisar manter contexto de entregador e turno visível.',
    },
    fastCapture: {
      title: 'Mantenha a captura de pedidos curta.',
      body: 'Trabalho de barraca se beneficia de menos campos e ações de serviço mais óbvias.',
    },
    singleBoard: {
      title: 'Use primeiro um quadro compacto.',
      body: 'O preset de barraca mantém a configuração modesta para trabalhar antes de formalizar tudo.',
    },
    simpleStart: {
      title: 'Comece com uma base calma.',
      body: 'Os presets genérico e outro ficam neutros para você ajustar o fluxo depois.',
    },
    notesFirst: {
      title: 'Deixe as notas cobrirem os casos de borda.',
      body: 'SKOSS deve continuar útil mesmo antes de modelar cada produto ou destino.',
    },
  },
  presetExamples: {
    counterPickup: {
      title: 'Exemplo de destino: retirada no balcão',
      body: 'Um ponto simples de retirada costuma bastar para começar a capturar pedidos.',
    },
    nightShift: {
      title: 'Exemplo de ênfase: preparo noturno + passagem da manhã',
      body: 'Útil para padarias que passam trabalho entre fermentação, fornada e embalagem.',
    },
    routeDrop: {
      title: 'Exemplo de destino: entrega cedo na rota',
      body: 'Uma etiqueta leve de rota ajuda a equipe a ver urgência sem lógica completa de roteirização.',
    },
    rushBoard: {
      title: 'Exemplo de quadro: pico de hoje',
      body: 'Útil quando a equipe precisa de entrada rápida e uma visão compacta de serviço.',
    },
    appCourier: {
      title: 'Exemplo de configuração: origem do app + notas de despacho',
      body: 'Suficiente para capturar o contexto de entrega por app sem criar uma grande integração.',
    },
    serviceWindow: {
      title: 'Exemplo de destino: janela de serviço',
      body: 'Mantém no UI o trabalho de salão, retirada ou passagem fácil de separar.',
    },
    prepList: {
      title: 'Exemplo de estrutura inicial: uma lista de preparo',
      body: 'Comece com um fluxo prático antes de dividir demais o trabalho.',
    },
    pickupWindow: {
      title: 'Exemplo de destino: janela de retirada',
      body: 'Útil quando chegam tanto entregadores quanto clientes diretos.',
    },
    expediteLane: {
      title: 'Exemplo de ênfase: expedição + passagem',
      body: 'Facilita perceber rapidamente o contexto de despacho entre turnos.',
    },
    stallPickup: {
      title: 'Exemplo de destino: balcão da barraca',
      body: 'Um ponto simples da barraca costuma bastar para uma configuração compacta.',
    },
    courierPocket: {
      title: 'Exemplo de nota: área da bolsa / entregador',
      body: 'Uma nota pequena pode carregar o detalhe da passagem sem criar outro fluxo.',
    },
  },
  terms: {
    workItem: { one: 'item de trabalho', many: 'itens de trabalho' },
    destination: { one: 'destino', many: 'destinos' },
    handoff: 'passagem',
    fulfillment: 'atendimento',
    productionDay: 'dia de produção',
  },
  home: {
    eyebrow: 'Primeiro recorte operacional',
    lede: 'O SKOSS agora cobre um ciclo prático de cozinha: captura de pedidos, geração recorrente, produção agrupada, conclusão parcial, passagem de WIP e uma camada operacional leve para atendimento e memória de compras.',
    focusDate: 'Data foco',
    focusDateHelp: 'é a visão operacional compartilhada atual.',
    recommendedFirst: 'Recomendado primeiro',
    presetFocusTitle: 'Foco inicial do preset',
    presetFocusBody:
      '{{preset}} hoje só muda linguagem, ênfase na página inicial e orientação inicial.',
    exampleSetupTitle: 'Exemplos iniciais',
    exampleSetupBody:
      'Esses exemplos são apenas sugestões leves. Você pode mudá-los depois em Configuração.',
    roleFocusTitle: 'Atenção guiada por função',
    roleFocusBody:
      '{{role}} começa mais perto de {{workspace}} para que o dia abra com o trabalho mais relevante, não com o sistema inteiro.',
    roleFocusFallback:
      'Os espaços agora ficam organizados por função para mostrar primeiro o que mais importa a cada equipe.',
    stats: {
      ordersToday: 'Pedidos de hoje',
      ordersOnDate: 'pedidos em',
      kitchenAttention: 'Atenção da cozinha',
      kitchenAttentionHelp:
        'pedidos marcados como alterados ou editados a partir da base recorrente',
      readyWip: 'WIP pronto',
      readyWipHelp: 'registros de WIP já prontos para o próximo turno',
      recurringTemplates: 'Modelos recorrentes',
      recurringTemplatesHelp:
        'modelos recorrentes ativos alimentando a próxima demanda',
      partialOrders: 'Pedidos parciais',
      partialOrdersHelp: 'pedidos já concluídos parcialmente',
      supplierPrices: 'Preços de fornecedor',
      supplierPricesHelp: 'fornecedores',
      supplierPricesAnd: 'matérias-primas na nova camada operacional',
    },
    quickLinks: {
      timeline: {
        title: 'Linha operacional',
        description:
          'Veja o que está atrasado, o que vence agora, o que vem em seguida e o que fica para mais tarde sem transformar o dia em administração de calendário.',
      },
      orders: {
        title: 'Captura + lista de pedidos',
        description:
          'Capture demanda com modelos recorrentes, clientes rascunho, itens rascunho e edições rápidas.',
      },
      customers: {
        title: 'Memória de clientes',
        description:
          'Mantenha fichas leves de clientes e contexto recente de pedidos vinculados perto do trabalho diário.',
      },
      production: {
        title: 'Quadro de produção',
        description:
          'Veja demanda requerida vs concluída, progresso por linha e mudanças tardias em um só quadro.',
      },
      handoff: {
        title: 'WIP + passagem',
        description:
          'Registre estado do prep, notas de turno e o que o próximo turno precisa saber.',
      },
      setup: {
        title: 'Configuração leve',
        description:
          'Revise a estrutura mínima que sustenta este recorte operacional.',
      },
    },
  },
  timeline: {
    workspace: 'Linha do tempo operacional',
    title: 'Linha do tempo',
    description:
      'Uma superfície leve baseada em tempo para trabalho operacional real: pedidos por horário, promessas de retirada, janelas de entrega e atenção sensível ao handoff.',
    openOrders: 'Abrir lista de pedidos',
    focusDateTitle: '{{date}} é o dia operacional ativo.',
    focusDateBody:
      'Quando hoje ainda não tem trabalho vivo, esta superfície se ancora no próximo dia de produção ativo em vez de fingir ser um calendário genérico.',
    unscheduled: 'Sem horário prometido',
    unscheduledShort: 'Sem horário',
    overdue: 'Atrasado',
    remainingHint: '{{count}} ainda pendentes',
    readyHint: 'Pronto',
    readyPickupHint: 'Pronto para retirada',
    readyDispatchHint: 'Pronto para despacho',
    assignmentNeededHint: 'Precisa de responsável',
    changedHint: 'Mudou na cozinha',
    recurringHint: 'Ritmo recorrente',
    moreLinesHint: '+{{count}} linhas a mais',
    summary: {
      overdue: 'Atrasado',
      overdueHelp:
        'ainda aberto de um dia operacional anterior ou de uma promessa já passada',
      dueNow: 'Vence agora',
      dueNowHelp: 'o trabalho mais cedo que deve ser tratado primeiro',
      comingSoon: 'Chegando já',
      comingSoonHelp:
        'as próximas retiradas, entregas ou pedidos sensíveis ao handoff',
      laterToday: 'Mais tarde hoje',
      laterTodayHelp: 'o restante do dia foco depois da próxima onda',
      pickupReady: 'Retirada pronta',
      pickupReadyHelp:
        'pedidos de retirada do dia foco já finalizados e esperando',
      assignmentNeeded: 'Falta responsável',
      assignmentNeededHelp: 'entregas próprias ainda sem responsável',
    },
    todayLaneTitle: 'Hoje / próximo fluxo ativo',
    todayLaneHelp:
      'Cartões compactos mantêm juntos horário, contexto do cliente, modo de fulfillment e sinais de atenção.',
    noFocusItems: 'Não há itens operacionais com horário no dia foco atual.',
    overdueListTitle: 'Atenção atrasada',
    overdueListHelp:
      'Use isto para capturar trabalho que escorregou além do dia operacional compartilhado.',
    noneOverdue: 'Nada está atrasado agora.',
    upcomingTitle: 'Próximos dias',
    upcomingHelp:
      'As datas futuras continuam visíveis como grupos leves em vez de virar um módulo completo de planejamento.',
    noUpcomingTitle: 'Ainda não há próxima onda',
    noUpcomingBody:
      'Por enquanto o trabalho atual está concentrado em um único dia ativo.',
    noRoleAttention: 'Nada especial está esperando por este papel agora.',
    roleAttention: {
      production: {
        title: 'Atenção da produção',
        description:
          'Mantenha trabalho incompleto, alterado ou ainda em movimento perto do ritmo da cozinha.',
      },
      delivery: {
        title: 'Atenção do despacho',
        description:
          'Mantenha visíveis o trabalho pronto para entrega, as promessas de entrega e as lacunas de responsável.',
      },
      frontdesk: {
        title: 'Atenção de chegada do cliente',
        description:
          'Mantenha fáceis de ler as retiradas, o contato do cliente e o contexto rápido de fulfillment.',
      },
      manager: {
        title: 'Atenção entre espaços',
        description:
          'Mantenha visível o trabalho atrasado, alterado e sem responsável sem abrir todos os espaços primeiro.',
      },
    },
  },
  setupAssistant: {
    eyebrow: 'Primeiro ajuste rápido',
    firstRunTitle: 'Deixe o SKOSS pronto em um minuto',
    firstRunIntro:
      'Dê um nome ao espaço, escolha o idioma e o estilo do time, e siga trabalhando.',
    settingsTitle: 'Revisar preferências do espaço',
    settingsIntro:
      'Atualize nome do negócio, idioma, preset, modo de operação ou tema quando o time precisar de outro ajuste.',
    progress: '3 passos curtos',
    progressAria: 'Progresso da configuração inicial',
    stepLabel: 'Passo {{step}}',
    notLocked:
      'Os presets são só um ponto de partida. Você pode mudá-los depois.',
    sections: {
      business: 'Básico do negócio',
      businessHelp: 'Mantenha o essencial curto e prático.',
      preset: 'Preset inicial',
      presetHelp:
        'Escolha a forma mais próxima. Isso não vai travar seu fluxo.',
      appearance: 'Aparência',
      appearanceHelp:
        'Escolha um tema confortável para os espaços onde as pessoas realmente trabalham.',
    },
    fields: {
      businessName: 'Nome do negócio',
      language: 'Idioma preferido',
      operatingMode: 'Modo de operação',
    },
    placeholders: {
      businessName: 'Padaria Kalali',
    },
    actions: {
      save: 'Salvar configuração',
    },
    footer: 'Você pode revisar essas preferências depois em Configuração.',
    quickStart: {
      title: 'Registros iniciais opcionais',
      description:
        'Adicione alguns dados de partida agora, pule o que faltar e siga operando.',
      optional: 'Tudo opcional',
      users: 'Adicionar usuários iniciais',
      usersHelp:
        'Se o time estiver pronto, adicione uma ou duas pessoas agora. Deixe em branco para pular.',
      customers: 'Adicionar clientes iniciais',
      customersHelp:
        'Adicione um cliente recorrente agora ou pule e importe depois.',
      suppliers: 'Adicionar fornecedores iniciais',
      suppliersHelp:
        'Capture contato prático de fornecedor agora e enriqueça depois.',
      materials: 'Adicionar matérias-primas iniciais',
      materialsHelp:
        'Adicione alguns insumos-chave agora para conectar receitas e preços depois.',
      skipHelp: 'Tudo aqui pode ser pulado.',
    },
  },
  orders: {
    workspace: 'Espaço de vendas',
    title: 'Pedidos',
    description:
      'Pedidos manuais, pedidos recorrentes gerados, conclusão parcial e mudanças visíveis para a cozinha ficam em uma única lista amigável ao toque.',
    newOrder: 'Novo pedido',
    newRecurringTemplate: 'Novo modelo recorrente',
    recurringSaved:
      'Modelo recorrente salvo. Os próximos pedidos serão gerados automaticamente.',
    recurringDemand: 'Demanda recorrente',
    recurringDemandHelp:
      'Mantenha visível o próximo trabalho repetido sem adicionar um motor de agendamento.',
    nextUp: 'próxima ocorrência',
    currentProductionFocus: 'Foco atual de produção.',
    savedOrdersByDay: 'Pedidos salvos agrupados por dia de produção.',
    source: 'Origem',
    fulfillment: 'Atendimento',
    production: 'Produção',
    completion: 'Progresso',
    notes: 'Notas',
    promise: 'Hora prometida',
    provider: 'Fornecedor',
    assignee: 'Responsável',
    customerMemory: {
      title: 'Memória de clientes',
      linked: 'Cliente salvo',
      phone: 'Contato do cliente',
      deliveryNote: 'Nota de entrega',
    },
    providerOptions: {
      internal: 'Interno',
      uber: 'Uber',
      rappi: 'Rappi',
      didi: 'DiDi',
      other: 'Outro / personalizado',
    },
    hiddenFromBoard: 'oculto do quadro',
    orderForm: {
      eyebrow: 'Captura de pedidos',
      captureFast: 'Capturar pedido rápido',
      editOrder: 'Editar pedido',
      intro:
        'Salve agora, ajuste depois. Clientes rascunho, produtos rascunho e notas continuam visíveis para a cozinha sem desacelerar a operação.',
      editedFromRhythm: 'editado a partir do ritmo',
      stats: {
        completed: 'Concluído',
        completedHelp: 'peças / unidades já finalizadas',
        pending: 'Pendente',
        pendingHelp: 'restante antes da passagem ou entrega',
        inProgress: 'Em andamento',
        inProgressHelp: 'linhas já concluídas parcialmente',
      },
      sections: {
        whoAndWhen: 'Quem e quando',
        whoAndWhenHelp:
          'Mantenha a etiqueta prática do cliente e as datas principais fáceis de ler.',
        requiredFields: 'Campos obrigatórios usam *',
        dispatch: 'Detalhes de despacho',
        dispatchHelp:
          'Mantenha o roteamento leve, mas visível quando o pedido sai da cozinha.',
        visibility: 'Visibilidade para a cozinha',
        visibilityHelp:
          'Use estes controles apenas quando ajudarem o próximo turno a agir mais rápido.',
        lines: 'Linhas do pedido',
        linesHelp:
          'Use itens estruturados quando possível, mas mantenha rótulos rascunho quando a configuração ainda estiver incompleta.',
      },
      fields: {
        customerMemory: 'Cliente salvo',
        customerMemoryHelp:
          'Vincule um cliente salvo quando a equipe precisar de contexto reutilizável de contato ou entrega.',
        customerLabel: 'Cliente ou rótulo rascunho',
        customerLabelHelp:
          'Use o nome que a equipe realmente reconhecerá hoje.',
        customerPhone: 'Telefone ou contato',
        destination: 'Destino',
        fulfillment: 'Atendimento',
        fulfillmentHelp:
          'Retirada continua simples. Os campos de entrega só precisam de detalhe leve de rota.',
        source: 'Origem',
        productionDay: 'Dia de produção',
        dueDay: 'Dia de entrega / atendimento',
        deliveryProvider: 'Canal / fonte de entrega',
        deliveryProviderHelp:
          'Útil para canais de app de entrega ou para nomear a origem da rota.',
        deliveryAssignee: 'Responsável pela entrega',
        promisedTime: 'Hora prometida',
        promisedTimeHelp:
          'Janela opcional de retirada ou entrega para leitura rápida da operação.',
        deliveryProviderCustom: 'Rótulo personalizado do canal',
        dispatchNotes: 'Notas de despacho',
        orderStatus: 'Status do pedido',
        changedCalloutTitle:
          'Use “Alterado” quando a cozinha precisar revisar este pedido novamente.',
        changedCalloutBody:
          'Isso mantém visíveis as mudanças de última hora em quadros e cartões.',
        kitchenAttentionNeeded: 'Precisa de atenção da cozinha',
        kitchenAttentionHelp:
          'Marque alterações tardias, substituições ou qualquer coisa que o turno não deva perder.',
        showOnBoard: 'Mostrar no quadro de produção',
        showOnBoardHelp:
          'Desative apenas quando o pedido precisar continuar salvo, mas fora da demanda ativa agrupada.',
      },
      placeholders: {
        noSavedCustomer: 'Nenhum cliente salvo vinculado',
        customerLabel: 'Aniversário da Sofia',
        destination: 'Balcão frontal',
        deliveryProvider: 'Rappi, Uber Eats, van própria',
        deliveryAssignee: 'Lucía, rota da manhã, entregador pendente',
        noneSelected: 'Não definido',
        deliveryProviderCustom:
          'Courier local, entregador de marketplace ou apelido da rota',
        dispatchNotes:
          'Ligar antes de chegar, ponto de entrega, instruções para o entregador do app ou lembrete de embalagem',
      },
      noSavedCustomerHint: 'Precisa criar um cliente reutilizável primeiro?',
      createCustomer: 'Criar memória de cliente',
      linkedCustomerHint:
        'Este pedido está vinculado à memória salva do cliente.',
      openCustomer: 'Abrir detalhe do cliente',
      customerContext: {
        summary:
          '{{count}} pedidos vinculados até agora. Último pedido vinculado: {{date}}.',
      },
      dispatchHint: {
        pickup:
          'Use esta seção só quando o horário ou a nota da retirada importar.',
        delivery:
          'Mantenha origem, atribuição, hora prometida e notas visíveis sem virar um sistema de despacho.',
      },
      actions: {
        saveOrder: 'Salvar pedido',
        savingOrder: 'Salvando pedido…',
        updateOrder: 'Atualizar pedido',
        updatingOrder: 'Atualizando pedido…',
      },
    },
    lineEditor: {
      line: 'Linha',
      rowHelp:
        'Mantenha o nome do item prático. Linhas em branco podem ser removidas.',
      remove: 'Remover',
      removeAria: 'Remover linha',
      kind: 'Tipo',
      itemName: 'Nome do item',
      quantity: 'Quantidade',
      unit: 'Unidade',
      lineNote: 'Nota da linha',
      visibleRows: 'linhas visíveis',
      addLine: 'Adicionar linha',
      placeholders: {
        itemName: 'Pão rústico / 800g ou bandeja mini doce',
        unit: 'peças',
        lineNote: 'Lembrete de embalagem, nota de sabor ou exceção',
      },
      kinds: {
        structuredItem: 'Item estruturado',
        draftItem: 'Item rascunho',
        noteItem: 'Item nota',
      },
    },
    sources: {
      manual: 'Manual',
      whatsapp: 'WhatsApp',
      phone: 'Telefone',
      walk_in: 'Balcão',
      generated: 'Gerado',
    },
    fulfillmentOptions: {
      standard: 'Padrão / não definido',
      pickup: 'Retirada',
      own_delivery: 'Entrega própria',
      app_delivery: 'Entrega por app',
    },
    newPage: {
      title: 'Novo pedido',
      description:
        'Capture demanda rapidamente, mesmo quando o cliente ou o item ainda for apenas um rótulo prático.',
      calloutTitle: 'Captura rápida de pedidos',
      calloutBody:
        'Os detalhes obrigatórios ficam evidentes primeiro. Notas, rótulos rascunho e alertas para a cozinha continuam por perto quando importam.',
    },
    recurringPage: {
      title: 'Novo modelo recorrente',
      description:
        'Capture um ritmo repetível de pedidos uma vez e deixe o SKOSS gerar os pedidos datados depois.',
      calloutTitle: 'A demanda recorrente deve continuar leve.',
      calloutBody:
        'Este modelo cria trabalho repetido útil sem transformar o fluxo em um sistema pesado de agendamento.',
    },
    recurringForm: {
      eyebrow: 'Pedido recorrente',
      title: 'Capture o ritmo da cozinha uma vez',
      intro:
        'Mantenha a recorrência explícita: um rótulo de cliente, um ritmo simples diário ou semanal e a próxima data a gerar.',
      basics: 'Base do modelo',
      basicsHelp:
        'Defina primeiro a demanda repetível e mantenha os pedidos gerados editáveis depois.',
      customerOrRoute: 'Cliente ou rótulo de rota',
      nextOccurrence: 'Próxima ocorrência',
      recurrence: 'Recorrência',
      generatedCalloutTitle: 'Os pedidos gerados continuam editáveis depois.',
      generatedCalloutBody:
        'Este modelo define a base, não um motor rígido de agenda.',
      weeklyRhythm: 'Ritmo semanal',
      weeklyRhythmHelp:
        'Somente os dias selecionados devem alimentar a geração recorrente futura.',
      weeklyDays: 'Dias da semana',
      notes: 'Notas do modelo',
      notesHelp: 'Use para lembretes fixos de embalagem ou exceções de rota.',
      recurringLinesEyebrow: 'Linhas recorrentes',
      recurringLinesTitle: 'Mantenha visível a demanda repetida',
      recurringLinesBody:
        'As operadoras ainda podem usar nomes rascunho aqui. Os pedidos gerados continuam editáveis depois.',
      lineSectionLabel:
        'Use apenas as linhas necessárias para o ritmo real. Adicione e remova linhas conforme a rota evolui.',
      footerHint:
        'Salvar este modelo mantém o ritmo recorrente visível sem forçar uma configuração pesada de agenda.',
      save: 'Salvar modelo recorrente',
      saving: 'Salvando modelo recorrente…',
      placeholders: {
        customerOrRoute: 'Café Luna',
        notes: 'Lembrete de embalagem, exceção fixa ou nota de passagem',
      },
      frequency: {
        daily: 'Diária',
        weekly: 'Semanal',
      },
    },
    editPage: {
      saved: 'Pedido salvo e marcado como visível para produção.',
      progressSaved: 'Progresso da linha atualizado.',
      descriptionSeparator: '·',
      editDescription:
        'edite quantidades, detalhes de despacho e atualizações rápidas de progresso sem sair do espaço.',
      quickCompletion: 'Conclusão rápida',
      quickCompletionHelp:
        'Atualize trabalho parcial por linha sem abrir uma tela separada só da cozinha.',
      noExtraLineNote: 'Sem nota extra na linha',
      customerMemory: 'Memória de clientes',
      customerMemoryHelp:
        'Vincule um cliente salvo quando contato recorrente, endereço ou notas de entrega fizerem diferença.',
      noSavedCustomer: 'Nenhum cliente salvo vinculado',
      openCustomer: 'Abrir detalhe do cliente',
      noDeliveryAssignee: 'Sem responsável ainda',
      noDispatchNotes: 'Sem notas de despacho ainda',
      saveProgress: 'Salvar progresso',
      savingProgress: 'Salvando progresso…',
    },
  },
  customers: {
    workspace: 'Memória de clientes',
    title: 'Clientes',
    description:
      'Mantenha a memória prática do cliente perto da captura de pedidos, do atendimento e da passagem sem transformar o SKOSS em um CRM comercial.',
    summary: 'clientes',
    saved: 'Memória do cliente salva.',
    listTitle: 'Lista de clientes',
    listHelp:
      'Mantenha nomes, contatos e contexto de entrega reutilizáveis sem exigir uma estrutura pesada de CRM.',
    newTitle: 'Novo cliente',
    editTitle: 'Editar cliente',
    formHelp:
      'Capture apenas os detalhes práticos de que a equipe precisa para trabalhar mais rápido na próxima vez.',
    newAction: 'Criar uma nova ficha',
    createAction: 'Salvar cliente',
    editAction: 'Editar',
    actions: {
      importCsv: 'Importar CSV',
    },
    updateAction: 'Atualizar cliente',
    createOrderAction: 'Criar pedido vinculado',
    detailTitle: 'Contexto recente do cliente',
    detailHelp:
      'Use esta superfície para histórico operacional leve, não para acompanhamento comercial.',
    recentOrdersTitle: 'Pedidos vinculados recentes',
    recentOrdersHelp:
      'Mostre o histórico operacional mais recente deste cliente.',
    recentOrdersEmpty:
      'Ainda não há pedidos vinculados. Crie um direto desta ficha quando precisar.',
    noContactYet: 'Ainda sem contato',
    noPreferredContact: 'Ainda não há método de contato preferido salvo.',
    preferredContactSummary: 'Contato preferido: {{method}}.',
    lastUpdated: 'Última atualização',
    lastOrderOn: 'último pedido em',
    emptyTitle: 'Escolha ou crie uma ficha de cliente',
    emptyBody:
      'Salve apenas a memória que a equipe realmente usa: quem é, como falar com a pessoa e qual contexto operacional importa.',
    listEmpty:
      'Ainda não há fichas de clientes. Salve a primeira no formulário da direita.',
    stats: {
      active: 'Clientes ativos',
      activeHelp: 'prontos para vincular em novos pedidos',
      inactive: 'Clientes inativos',
      inactiveHelp: 'mantidos para memória e histórico',
      linkedOrders: 'Pedidos vinculados',
      linkedOrdersHelp: 'pedidos já ligados à memória salva do cliente',
    },
    contactMethods: {
      phone: 'Telefone',
      email: 'E-mail',
      whatsapp: 'WhatsApp',
    },
    fields: {
      displayName: 'Nome do cliente',
      phone: 'Telefone',
      email: 'E-mail',
      preferredContactMethod: 'Método de contato preferido',
      address: 'Endereço',
      deliveryNote: 'Nota de entrega',
      internalNote: 'Nota interna',
      active: 'Manter cliente ativo',
      activeHelp:
        'Desative quando a equipe precisar manter o histórico, mas parar de vincular novos pedidos por padrão.',
    },
    placeholders: {
      displayName: 'Café Luna ou aniversário da Sofia',
      phone: '+52 555 010 1442',
      email: 'pedidos@example.com',
      contactMethod: 'Nenhuma preferência salva',
      address: 'Rua, bairro, ponto de referência ou detalhe de retirada',
      deliveryNote:
        'Código do portão, melhor horário de chegada ou lembrete de embalagem',
      internalNote:
        'Nota discreta para captura de pedidos, atendimento ou passagem',
    },
  },
  production: {
    workspace: 'Espaço da cozinha',
    title: 'Quadro de produção',
    description:
      'A demanda agora mostra o que é necessário, o que já foi feito, o que continua aberto e quais itens mudaram depois que a base recorrente foi gerada.',
    recordWip: 'Registrar WIP',
    boardSummary: 'pedidos visíveis',
    readyWipEntries: 'registros de WIP prontos',
    handoffLogs: 'registros de passagem',
    changedFlaggedOrders: 'pedidos alterados / sinalizados',
    totalRequired: 'Total necessário',
    totalRequiredHelp: 'soma da demanda visível agrupada',
    alreadyDone: 'Já feito',
    alreadyDoneHelp: 'quantidade marcada como concluída até agora',
    stillPending: 'Ainda pendente',
    stillPendingHelp: 'trabalho de produção restante',
    ordersInProgress: 'Pedidos em andamento',
    ordersInProgressHelp: 'pedidos já concluídos parcialmente',
    fulfillmentSummary: {
      standard: 'Pedidos padrão',
      standardHelp: 'salvos sem dividir o atendimento ainda',
      pickup: 'Pedidos para retirada',
      pickupHelp: 'aguardando coleta do cliente',
      own_delivery: 'Pedidos com entrega própria',
      ownDeliveryHelp: 'entregas da equipe para embalar ou atribuir',
      app_delivery: 'Pedidos por app',
      appDeliveryHelp: 'handoff ainda visível para entregador terceiro',
    },
    noDestinationYet: 'Sem destino ainda',
    orderLines: 'linhas de pedido',
    changedDemand: 'Demanda alterada ou sensível a rascunhos',
    changedDemandHelp:
      'Mantenha visíveis para a cozinha as edições tardias e o trabalho guiado por rascunhos.',
    fulfillmentQueues: {
      pack: 'Fila de embalagem para entrega',
      packHelp:
        'Mostra pedidos de entrega que ainda precisam de embalagem ou produção.',
      assign: 'Fila de atribuição interna',
      assignHelp: 'Mantenha entregas próprias visíveis até alguém assumir.',
      pickup: 'Fila de retirada',
      pickupHelp: 'Mostra pedidos de retirada prontos aguardando o cliente.',
      remaining: 'pendente',
    },
    currentWipSnapshot: 'Visão atual do WIP',
    currentWipSnapshotHelp:
      'Use isto como leitura rápida antes de entrar nas atualizações de produção.',
    fastLineCompletion: 'Conclusão rápida por linha',
    fastLineCompletionHelp:
      'Toque na conclusão parcial sem sair da visão de produção.',
    liveUpdates: 'Atualizações ao vivo por linha',
    complete: 'concluído',
    completedField: 'Concluído',
    save: 'Salvar',
    saving: 'Salvando…',
    recentHandoffNotes: 'Notas recentes de passagem',
    recentHandoffNotesHelp:
      'Mostre o contexto de turno mais recente ao lado da demanda atual de produção.',
    hiddenFromBoard: 'Ocultos do quadro',
    hiddenFromBoardHelp:
      'Pedidos salvos aqui ficam fora da demanda agrupada, mas continuam visíveis para a operação.',
    hiddenOrderHelp:
      'Oculto da demanda agrupada, mas mantido nos pedidos salvos.',
    emptyTitle: 'Ainda não há quadros de produção.',
    emptyBody:
      'Assim que existirem pedidos salvos visíveis, a demanda agrupada e a conclusão rápida aparecerão aqui.',
    termHint:
      '{{items}} aparecerão aqui assim que a demanda visível for agrupada.',
    sectionNav: {
      demand: 'Demanda',
      fulfillment: 'Atendimento',
      handoff: 'WIP + passagem',
      updates: 'Atualização por linha',
    },
  },
  handoff: {
    eyebrow: 'WIP + passagem de turno',
    title: 'Revisão da manhã',
    description:
      'Deixe visível o trabalho preparado, modelado, assado e pronto. Deixe notas que o próximo turno consiga entender em segundos.',
    savedUpdate: 'Atualização de {{item}} salva.',
    snapshotTitle: 'resumo de passagem',
    snapshotHelp:
      'Resumo principal do turno e itens em aberto para a data foco atual.',
    nightShift: 'Turno da noite',
    openItems: 'Itens em aberto',
    handoffNote: 'Nota de passagem',
    noHandoffNote: 'Ainda não há nota de passagem.',
    noSummaryTitle: 'Ainda não há resumo de passagem para a data foco.',
    noSummaryBody:
      'Salve o cartão principal de passagem abaixo para criar o primeiro resumo visível.',
    readyOrPendingWip: 'WIP pronto ou pendente',
    readyOrPendingWipHelp:
      'O próximo turno deve conseguir escanear esta lista rapidamente no celular ou tablet.',
    fulfillmentWatch: {
      pack: 'Vigilância de entrega',
      packHelp:
        'Pedidos de entrega que ainda precisam de embalagem ou conclusão antes de sair.',
      assign: 'Vigilância de atribuição',
      assignHelp: 'Entregas próprias que ainda precisam de responsável.',
      pickup: 'Vigilância de retirada',
      pickupHelp: 'Pedidos prontos aguardando a retirada do cliente.',
      all: 'Todas as notas de atendimento',
      allHelp:
        'Visão rápida de handoff para o contexto de retirada e entrega de hoje.',
      remaining: 'pendente',
    },
    addWip: 'Adicionar WIP',
    recordMotion: 'Registrar o que já está em movimento',
    shiftHandoff: 'Passagem de turno',
    updateCard: 'Atualizar o cartão principal de passagem',
    shiftNote: 'Nota de turno',
    addQuickNote: 'Adicionar uma nota rápida à linha do tempo',
    timeline: 'Linha do tempo',
    recentActivity: 'Atividade recente de passagem',
    addShiftNote: 'Adicionar nota de turno',
    addingNote: 'Adicionando nota…',
    saveWip: 'Salvar WIP',
    savingWip: 'Salvando WIP…',
    saveHandoff: 'Salvar passagem',
    savingHandoff: 'Salvando passagem…',
    fields: {
      productionDay: 'Dia de produção',
      shift: 'Turno',
      wipType: 'Tipo de WIP',
      label: 'Rótulo',
      quantity: 'Quantidade',
      unit: 'Unidade',
      stage: 'Etapa',
      notes: 'Notas',
      promise: 'Hora prometida',
      status: 'Status',
      summary: 'Resumo',
      openItems: 'Itens em aberto (um por linha)',
      handoffNote: 'Nota de passagem',
      workerRole: 'Pessoa / função',
      state: 'Estado',
      linkedItem: 'Item ou produto vinculado',
      note: 'Nota',
    },
    placeholders: {
      wipLabel: 'Massa de croissant',
      wipNotes: 'O que o próximo turno precisa saber',
      noteAuthor: 'Amanhecer',
      linkedItem: 'Bandeja mini doce ou rack 2 croissants',
      note: 'Bandejas prontas no rack 1, itens doces ainda pendentes',
    },
    wipTypes: {
      base_dough: 'Massa base',
      prep: 'Prep',
      baked_items: 'Assados',
      packed_items: 'Embalados',
      other: 'Outro',
    },
    termHint:
      '{{destinations}} e outros rótulos digitados por usuários continuam armazenados exatamente como foram inseridos.',
  },
  setup: {
    workspace: 'Espaço de configuração',
    title: 'Organização leve',
    description:
      'A configuração continua apoiando o trabalho em vez de bloqueá-lo. Pedidos, fornecedores, matérias-primas, receitas e memória de preços ficam visíveis sem transformar o SKOSS em um grande back office.',
    saved: {
      supplier:
        'Fornecedor salvo. Continue adicionando estrutura só onde isso ajuda o trabalho diário.',
      rawMaterial:
        'Matéria-prima salva. O custo futuro de receitas agora já pode apontar para uma base real de ingredientes.',
      price:
        'Preço do fornecedor salvo. Comparações históricas agora estão disponíveis para custos e compras futuras.',
      recipe:
        'Receita salva. Os vínculos entre produtos e matérias-primas agora estão prontos para custo leve e impressões futuras de produção.',
      preferences: 'Preferências do espaço salvas.',
      user: 'Usuário salvo. A navegação por função e o espaço inicial já estão prontos.',
      import: 'Importação CSV concluída.',
    },
    calloutTitle: 'Mantenha a configuração prática.',
    calloutBody:
      'Estas listas devem ajudar operadores a trabalhar mais rápido, não forçar manutenção pesada de dados antes do primeiro uso.',
    settingsSplitTitle: 'Preferências vs configurações',
    settingsSplitBody:
      'O comportamento pessoal agora vive em uma superfície de preferências mais leve, enquanto a estrutura do negócio continua aqui em configurações.',
    settingsAreaTitle: 'Configurações seguem compartilhadas',
    settingsAreaBody:
      'Produtos, fornecedores, receitas, usuários e custos continuam como estrutura compartilhada do sistema.',
    preferencesAreaTitle: 'Preferências seguem pessoais',
    preferencesAreaBody:
      'Idioma, aparência e espaço inicial agora pertencem à pessoa conectada, não ao negócio inteiro.',
    openPreferences: 'Abrir preferências',
    roleShapingNote:
      'Esta função fica afastada de configurações por padrão, então esta página deve continuar secundária no trabalho diário.',
    adminReadinessTitle: 'Administração pronta para operar',
    adminReadinessHelp:
      'Use estes atalhos para navegar entre áreas de configuração sem perder contexto.',
    sections: {
      businessSetup: 'Base do negócio',
      teamUsers: 'Equipe e usuários',
      catalogData: 'Catálogo e dados',
      preferencesSystem: 'Preferências e sistema',
      users: 'Usuários',
      suppliers: 'Fornecedores',
      rawMaterials: 'Matérias-primas',
      recipes: 'Receitas',
      costing: 'Custos',
      priceHistory: 'Histórico de preços',
      customers: 'Clientes',
      orders: 'Pedidos',
      imports: 'Importações',
    },
    groups: {
      business: {
        title: 'Base do negócio',
        description:
          'Mantenha memória de clientes, início da operação e importações perto da captura de pedidos.',
      },
      team: {
        title: 'Equipe e usuários',
        description:
          'Agrupe funções, foco de workspaces e limites entre preferências pessoais e ajustes compartilhados.',
      },
      catalog: {
        title: 'Catálogo e custo operacional',
        description:
          'Reúna fornecedores, insumos, receitas, visibilidade de custo e evidências de preço em um único fluxo.',
      },
      system: {
        title: 'Preferências e comportamento do sistema',
        description:
          'Separe padrões pessoais da configuração compartilhada para manter a visão operativa mais leve.',
      },
    },
    import: {
      title: 'Importação CSV (leve)',
      description:
        'Importe clientes, fornecedores ou matérias-primas com mapeamento simples e prévia curta.',
      customers: 'Importar clientes',
      customersHelp:
        'Traga memória de clientes recorrentes rapidamente. Campos faltantes são permitidos.',
      suppliers: 'Importar fornecedores',
      suppliersHelp:
        'Traga listas de fornecedores como estão e ajuste contatos depois.',
      materials: 'Importar matérias-primas',
      materialsHelp:
        'Traga listas de insumos rápido e mantenha campos opcionais flexíveis.',
      hint: 'Use CSV UTF-8 com cabeçalhos na primeira linha.',
      chooseFile: 'Arquivo CSV',
      noFile: 'Nenhum arquivo selecionado.',
      mapping: 'Mapear colunas para campos',
      preview: 'Prévia das primeiras linhas',
      emptyPreview: 'Nenhuma linha de dados encontrada neste arquivo.',
      confirm: 'Confirmar importação',
      result:
        'Importação de {{entity}} concluída: {{imported}} importadas, {{skipped}} ignoradas.',
      entityLabels: {
        customers: 'clientes',
        suppliers: 'fornecedores',
        rawMaterials: 'matérias-primas',
      },
      samples: {
        customers: 'name,phone,email,address',
        suppliers: 'name,contact,notes',
        materials: 'name,category,defaultUnit,brand',
      },
      errors: {
        noColumns: 'Nenhuma coluna foi encontrada neste arquivo CSV.',
        readFailed: 'Não foi possível ler o arquivo CSV. Tente novamente.',
      },
    },
    customerMemoryTitle: 'Memória de clientes',
    customerMemoryHelp:
      'Use fichas de clientes salvos sem perder a captura de pedido em modo rascunho quando faltarem dados.',
    customerMemoryEmpty:
      'Ainda não há clientes salvos. Crie um para acelerar pedidos repetidos.',
    operabilityChecklistTitle: 'Checklist de operabilidade admin',
    operabilityChecklistHelp:
      'Esses links mantêm a configuração prática desde o primeiro uso e não como demo.',
    operabilityChecklist: {
      customerOrderLink: 'Cliente -> pedido',
      customerOrderLinkHelp:
        'Crie ou edite clientes e abra a captura de pedido já vinculada ao cliente selecionado.',
      supplierMaterialLink: 'Fornecedor + matéria-prima -> memória de preços',
      supplierMaterialLinkHelp:
        'Salve fornecedores e insumos e mantenha evidência de preços append-only para custos.',
      recipeProductLink: 'Produto -> receita',
      recipeProductLinkHelp:
        'Crie receitas vinculadas ao produto direto da lista de produtos para manter custo e produção conectados.',
      userWorkspaceLink: 'Usuário -> função -> espaço',
      userWorkspaceLinkHelp:
        'Ajuste função e espaço inicial em um só lugar e revise na hora o impacto nos espaços visíveis.',
    },
    appearance: 'Aparência',
    appearanceHelp:
      'A aparência deve continuar fácil de alcançar pelo menu do usuário, enquanto configurações mantém o contexto mais amplo do sistema.',
    presetWorkspaceTitle: 'Ênfase do espaço pelo preset',
    presetWorkspaceHelp:
      'Hoje o preset selecionado reordena e destaca os espaços mais relevantes sem esconder os demais.',
    starterSuggestionsTitle: 'Sugestões iniciais',
    starterSuggestionsHelp: 'São empurrões práticos, não configuração travada.',
    activeSuppliers: 'Fornecedores ativos',
    activeSuppliersHelp:
      'Contatos práticos prontos para conversas de reposição.',
    rawMaterials: 'Matérias-primas',
    rawMaterialsHelp:
      'Estrutura de ingredientes para a qual o custo futuro de receitas pode apontar.',
    recordedPrices: 'Preços registrados',
    recordedPricesHelp:
      'Preços históricos de fornecedores prontos para comparação e lógica de custo depois.',
    recipes: 'Receitas',
    recipesHelp:
      'Fórmulas leves que conectam produtos a matérias-primas sem forçar todo produto a entrar em um modelo completo de manufatura.',
    productsAndVariants: 'Produtos e variantes',
    productsAndVariantsHelp:
      'Use nomes práticos que os operadores já entendem no chão da operação.',
    managedFromOrders:
      'Produtos e variantes são mantidos pela captura de pedidos e pelos modelos recorrentes.',
    openOrderCapture: 'Abrir captura de pedido',
    destinations: 'Destinos',
    destinationsHelp:
      'Eles devem continuar reconhecíveis tanto para vendas quanto para cozinha.',
    destinationsManagedFromOrders:
      'Destinos viram reutilizáveis a partir da captura de pedidos e recorrências.',
    recurringRhythms: 'Ritmos recorrentes',
    recurringRhythmsHelp:
      'O trabalho repetido deve continuar explícito e fácil de revisar.',
    managedFromRecurring:
      'Ritmos recorrentes são mantidos no espaço de pedidos recorrentes.',
    openRecurringCapture: 'Abrir captura recorrente',
    users: 'Usuários',
    usersHelp:
      'Papéis visíveis apoiam passagem e responsabilidade sem adicionar complexidade administrativa pesada.',
    usersEmpty:
      'Ainda não há usuários. Adicione a primeira pessoa para iniciar espaços por função.',
    addUser: 'Adicionar usuário',
    addUserHelp:
      'Mantenha o cadastro curto: quem é, como entra e onde o trabalho deve começar para essa pessoa.',
    editUser: 'Editar usuário',
    editUserHelp:
      'Ajuste função, ênfase de navegação ou estado ativo sem criar uma grande matriz de permissões.',
    operationalDataLayer: 'Camada de dados operacional',
    operationalDataLayerHelp:
      'Esses registros adicionam estrutura suficiente para comparar fornecedores, organizar ingredientes, ligar receitas e preparar custos futuros sem forçar uma suíte completa de compras.',
    draftFirstFriendly: 'Amigável a rascunho primeiro',
    suppliers: 'Fornecedores',
    suppliersHelp:
      'Mantenha o contato e a nota operacional que a equipe realmente usa.',
    suppliersEmpty:
      'Ainda não há fornecedores. Adicione um para começar a registrar evidências reais de compra.',
    noExtraContactYet: 'Ainda sem outro detalhe de contato.',
    addSupplier: 'Adicionar fornecedor',
    addSupplierHelp:
      'Simples o suficiente para capturar agora e útil o suficiente para comparações de compra depois.',
    editSupplier: 'Editar fornecedor',
    editSupplierHelp:
      'Atualize a ficha sem apagar sua memória histórica de preços.',
    rawMaterialsSection: 'Matérias-primas',
    rawMaterialsSectionHelp:
      'Mantenha a linguagem dos ingredientes prática para que custos futuros apontem para insumos reais da cozinha.',
    rawMaterialsEmpty:
      'Ainda não há matérias-primas. Adicione uma para vincular receitas e preços de fornecedores.',
    addRawMaterial: 'Adicionar matéria-prima',
    addRawMaterialHelp:
      'Mantenha padrões leves. O detalhe de receita e custo pode crescer depois a partir desta base.',
    editRawMaterial: 'Editar matéria-prima',
    editRawMaterialHelp:
      'Ajuste nomes ou unidades sem transformar isso em um projeto rígido de catálogo.',
    recipeFoundationTitle: 'Base de receita / fórmula',
    recipeFoundationHelp:
      'Vincule produtos ou variantes a linhas práticas de ingredientes para que custo e notas de produção imprimíveis possam crescer depois sem adicionar MRP nem baixa de estoque.',
    recipeListTitle: 'Vínculos de receitas',
    recipeListHelp:
      'Mantenha as fórmulas compactas. Um produto pode continuar sem receita até a equipe realmente precisar.',
    recipeEmpty:
      'Nenhuma receita foi adicionada ainda. Produtos ainda podem ser vendidos e produzidos sem uma.',
    addRecipe: 'Adicionar receita',
    addRecipeHelp:
      'Comece com o produto, algumas linhas de ingredientes e contexto opcional de lote. O detalhe fino pode vir depois.',
    editRecipe: 'Editar receita',
    editRecipeHelp:
      'Ajuste linhas ou notas sem transformar isso em uma tela pesada de manufatura.',
    recipeLinesTitle: 'Linhas de ingredientes',
    recipeLinesHelp:
      'Deixe linhas extras em branco. O SKOSS só guarda as linhas que têm matéria-prima, quantidade e unidade.',
    recipeYieldHelp:
      'O rendimento do lote é opcional. Ele só ajuda a explicar a escala e um custo aproximado por rendimento quando você quiser.',
    recipeRemoveLineHelp:
      'Linhas desmarcadas continuam na receita. Marque isto quando quiser remover uma linha existente ao salvar.',
    recipeCostingTitle: 'Custo estimado de materiais',
    recipeCostingHelp:
      'Esta é uma leitura leve dos preços mais recentes dos fornecedores. Se faltarem detalhes da embalagem ou as unidades não baterem, a estimativa continua honesta e não adivinha.',
    recipeCostStart:
      'Salve ou abra uma receita para revisar sua estimativa atual de materiais.',
    recipeCostEmpty:
      'Esta receita ainda não tem linhas de ingredientes, então não há nada para estimar.',
    recipeCostComplete:
      'Cada linha pôde ser estimada a partir do preço mais recente registrado do fornecedor.',
    recipeCostIncomplete:
      'O custo estimado está incompleto. Algumas linhas ainda precisam de um preço utilizável ou de uma unidade mais clara.',
    recipeCostMissingPrice:
      'Ainda não há preço utilizável registrado para este material.',
    recipeCostMissingPackage:
      'O preço mais recente não tem quantidade ou unidade de embalagem, então o SKOSS ainda não consegue normalizá-lo.',
    recipeCostUnitMismatch:
      'A unidade da embalagem mais recente não combina bem o bastante com esta linha para normalizar automaticamente.',
    costingSnapshotTitle: 'Visão de custos',
    costingSnapshotHelp:
      'Revise o que já é utilizável, o que está incompleto e quais produtos ainda precisam de receita ou evidência de preço. Isso continua sendo uma visão operacional e apenas estimada.',
    costingListTitle: 'Resumo por receita e produto',
    costingListHelp:
      'Use filtros rápidos para focar no que está totalmente custeado, parcial, sem evidência ou ainda sem receita.',
    costingDetailTitle: 'Detalhe de custo',
    costingDetailHelp:
      'O detalhe por linha continua compacto, mas ainda mostra a evidência do fornecedor por trás de cada estimativa quando ela existe.',
    costingNoRecipe: 'Ainda não há receita vinculada.',
    costingNoRecipeHelp:
      'Este item ainda precisa de um vínculo de receita antes que o SKOSS possa estimar um custo de materiais.',
    costingEmpty: 'Ainda não há itens de custo disponíveis.',
    costingEmptyForFilter:
      'Ainda não há itens que combinem com este filtro de custo.',
    costingSummary: {
      fullyCosted: 'Totalmente custeado',
      fullyCostedHelp:
        'Cada linha da receita pôde ser normalizada a partir de evidência utilizável do fornecedor.',
      partiallyCosted: 'Parcialmente custeado',
      partiallyCostedHelp:
        'Algumas linhas já estão custeadas, mas pelo menos uma ainda precisa de evidência mais clara.',
      missingEvidence: 'Falta evidência de custo',
      missingEvidenceHelp:
        'A receita existe, mas a evidência do fornecedor ainda não basta para precificar nenhuma linha.',
      noRecipe: 'Sem receita',
      noRecipeHelp:
        'Produtos ou variantes ainda precisam de um vínculo de receita antes que qualquer custo apareça.',
    },
    costingFilters: {
      all: 'Tudo',
      fully_costed: 'Totalmente custeado',
      partially_costed: 'Parcial',
      missing_cost_evidence: 'Sem evidência',
      no_recipe: 'Sem receita',
    },
    costingStatuses: {
      fully_costed: 'Totalmente custeado',
      partially_costed: 'Parcialmente custeado',
      missing_cost_evidence: 'Falta evidência de custo',
      no_recipe: 'Sem receita',
    },
    costingStatusesHelp: {
      fully_costed:
        'A evidência mais recente do fornecedor cobre cada linha da receita, então esta estimativa pode ser lida de ponta a ponta.',
      partially_costed:
        'Pelo menos uma linha é utilizável e pelo menos uma ainda precisa de preço ou detalhe de embalagem mais claro.',
      missing_cost_evidence:
        'Existe uma receita, mas ainda nenhuma linha pode ser normalizada em uma estimativa utilizável.',
      no_recipe:
        'Este produto ou variante ainda não tem uma receita vinculada, então o custo ainda não está disponível.',
    },
    costingLineStatuses: {
      costed: 'OK',
      missing_price: 'Falta preço',
      missing_package: 'Faltam detalhes da embalagem',
      unit_mismatch: 'Unidade incompatível',
    },
    costingLineStatusesHelp: {
      missing_price:
        'Ainda não há preço registrado de fornecedor que possa ser usado para este material.',
      missing_package:
        'Existe um preço de fornecedor, mas ainda falta a quantidade ou a unidade da embalagem.',
      unit_mismatch:
        'A unidade da embalagem do fornecedor e a unidade da receita não combinam o bastante para normalizar com honestidade.',
    },
    costingLabels: {
      latestRecipeEvidence: 'Última evidência da receita',
      items: 'itens',
      batch: 'Lote',
      unit: 'Unidade',
      batchCost: 'Custo estimado do lote',
      unitCost: 'Custo estimado por unidade',
      noBatchEstimate: 'Ainda sem custo de lote',
      noYield: 'Falta rendimento',
      missingPrice: 'sem preço',
      missingPackage: 'sem detalhe da embalagem',
      unitMismatch: 'unidade incompatível',
      lineContribution: 'Custo estimado da linha:',
      sourceEvidence: 'Com base em',
      lastSeenPrice: 'Último preço conhecido:',
    },
    supplierPriceMemory: 'Memória de preços do fornecedor',
    supplierPriceMemoryHelp:
      'Registre o que realmente foi pago ao longo do tempo para que o SKOSS possa comparar fornecedores e alimentar o custo de receitas sem adivinhar a partir de um único preço atual.',
    addSupplierPrice: 'Adicionar preço do fornecedor',
    addSupplierPriceHelp:
      'Capture primeiro fornecedor, data e preço. O detalhe da embalagem pode continuar leve e o SKOSS normaliza taxas depois.',
    history: {
      title: 'Histórico de preços',
      help: 'As entradas são append-only. Use os links de fornecedor e material para afunilar a visão tipo caderno.',
      supplierFilter: 'Fornecedor',
      materialFilter: 'Material',
      allEntries: 'Mostrando todas as entradas registradas.',
      empty: 'Ainda não há entradas de preço para esta visão.',
    },
    nextStepsTitle: 'O que continua leve de propósito',
    nextStepsBody:
      'Este espaço agora cobre CRUD e vínculos operacionais reais. Automação de compras, baixa de estoque e contabilidade continuam fora de escopo por design.',
    fields: {
      userDisplayName: 'Nome do usuário',
      loginIdentifier: 'Identificador de acesso',
      password: 'Senha',
      passwordCreateHelp: 'Você pode usar uma senha temporária e trocá-la depois.',
      passwordEditHelp: 'Deixe em branco para manter a senha atual.',
      resetPassword: 'Forçar redefinição de senha',
      resetPasswordHelp: 'Redefine este usuário para a senha temporária padrão.',
      role: 'Função',
      defaultWorkspace: 'Espaço padrão',
      userActive: 'Usuário ativo',
      userActiveHelp:
        'Usuários inativos ficam no histórico, mas deixam de aparecer na entrada rápida.',
      supplierName: 'Nome do fornecedor',
      contact: 'Contato',
      notes: 'Notas',
      activeSupplier: 'Fornecedor ativo',
      activeSupplierHelp:
        'Desative quando ele deve permanecer no histórico, mas fora das escolhas ativas.',
      rawMaterialName: 'Nome da matéria-prima',
      category: 'Categoria',
      defaultUnit: 'Unidade padrão',
      unitQuickHelp:
        'Sugestões rápidas de unidade: g, kg, ml, l, unit, piece, dozen, eggs.',
      brand: 'Marca',
      activeRawMaterial: 'Matéria-prima ativa',
      activeRawMaterialHelp:
        'Materiais inativos continuam disponíveis no histórico para preços passados e rastros futuros de custo.',
      supplier: 'Fornecedor',
      rawMaterial: 'Matéria-prima',
      product: 'Produto',
      variant: 'Variante',
      quantity: 'Quantidade',
      unit: 'Unidade',
      recipeTitle: 'Título da receita',
      batchYieldQuantity: 'Quantidade de rendimento do lote',
      batchYieldUnit: 'Unidade de rendimento do lote',
      instructions: 'Instruções / notas',
      presentation: 'Apresentação',
      packageQuantity: 'Quantidade da embalagem',
      packageUnit: 'Unidade da embalagem',
      packageOptionalHelp:
        'Quantidade e unidade da embalagem são opcionais, mas preencha as duas juntas se incluir.',
      price: 'Preço',
      date: 'Data',
      note: 'Nota',
      activeRecipe: 'Receita ativa',
      activeRecipeHelp:
        'Desative quando quiser manter a fórmula no histórico sem mostrá-la como a atual.',
    },
    placeholders: {
      userDisplayName: 'Lúcia',
      password: 'Mínimo de 8 caracteres',
      contact: 'Maria · WhatsApp · telefone',
      supplierNotes:
        'Ritmo de entrega, pedido mínimo, lembrete de pagamento ou nota de rota',
      rawMaterialName: 'Farinha de pão',
      category: 'Farinha, laticínios, embalagem',
      defaultUnit: 'kg',
      brand: 'Marca padrão ou preferida',
      rawMaterialNotes: 'Força, nota de substituição ou lembrete de preparo',
      recipeTitle: 'Mistura base pão de campo',
      batchYieldQuantity: '24',
      batchYieldUnit: 'pieces',
      recipeInstructions:
        'Método curto, nota de etapa ou lembrete de impressão',
      recipeLineQuantity: '2.5',
      recipeLineUnit: 'kg',
      recipeLineNote: 'Peneirar primeiro, reservar 5%, cobertura opcional',
      presentation: 'Saco de 25 kg, bloco de 5 kg, bandeja',
      supplierBrand: 'Marca do fornecedor ou etiqueta específica do pacote',
      packageQuantity: '25',
      packageUnit: 'kg, L, dozen, eggs',
      price: '30',
      priceNote:
        'Promoção, compra emergencial, mudança de rota ou nota de qualidade',
    },
    actions: {
      edit: 'Editar',
      openCustomer: 'Abrir cliente',
      newOrder: 'Novo pedido',
      manageCustomers: 'Gerenciar clientes',
      addCustomer: 'Adicionar cliente',
      viewHistory: 'Ver histórico',
      clearHistoryFilters: 'Limpar filtros de histórico',
      cancelEdit: 'Cancelar edição',
      viewCosting: 'Ver custo',
      addRecipe: 'Adicionar receita',
      editRecipe: 'Editar receita',
      saveUser: 'Salvar usuário',
      updateUser: 'Atualizar usuário',
      saveSupplier: 'Salvar fornecedor',
      updateSupplier: 'Atualizar fornecedor',
      saveRawMaterial: 'Salvar matéria-prima',
      updateRawMaterial: 'Atualizar matéria-prima',
      importSuppliersCsv: 'Importar CSV de fornecedores',
      importRawMaterialsCsv: 'Importar CSV de matérias-primas',
      saveSupplierPrice: 'Salvar preço do fornecedor',
      saveRecipe: 'Salvar receita',
      updateRecipe: 'Atualizar receita',
      removeLine: 'Remover linha',
    },
    labels: {
      activeUsers: 'ativos',
      inactiveUsers: 'inativos',
      rolesInUse: 'funções em uso',
      password: 'Status da senha',
      passwordReady: 'definida',
      passwordNeedsReset: 'precisa redefinir',
      defaultWorkspace: 'Espaço padrão',
      visibleWorkspaces: 'Espaços visíveis',
      defaultUnitSuffix: 'padrão',
      latest: 'mais recente',
      noDefaultUnit: 'Ainda sem unidade padrão',
      noPackageDetails: 'Sem detalhe de embalagem registrado',
      priceEntries: 'entradas de preço',
    },
    recipeLabels: {
      linkedProducts: 'produtos vinculados',
      lines: 'linhas',
      incomplete: 'incompleto',
      noLinesYet: 'ainda sem linhas',
      costed: 'custeado',
      productLevel: 'Usar só produto',
      selectMaterialOptional: 'Selecionar matéria-prima se precisar',
      latestPricesOnly: 'Só preços mais recentes',
      linesCosted: 'linhas custeadas',
      approxPerYield: 'Aprox. por rendimento:',
      estimatedLineCost: 'Custo estimado da linha:',
    },
  },

  printing: {
    browserFirstBadge: 'Impressão via navegador primeiro',
    browserFirstHelp:
      'Abra esta visualização no dispositivo perto do fluxo em papel e depois use a caixa de impressão do navegador. O roteamento futuro de impressoras pode continuar modular.',
    labels: {
      artifact: 'Artefato',
      purpose: 'Propósito',
      sourceWorkspace: 'Espaço de origem',
    },
    actions: {
      printNow: 'Imprimir agora',
      orderTicket: 'Ticket do pedido',
      productionTicket: 'Ticket de produção / preparo',
      handoffSlip: 'Slip de WIP / passagem',
      simpleLabel: 'Rótulo simples',
      backToOrder: 'Voltar ao pedido',
      backToProduction: 'Voltar à produção',
      backToHandoff: 'Voltar à passagem',
    },
    artifacts: {
      order_ticket: 'Ticket do pedido',
      production_ticket: 'Ticket de produção / preparo',
      handoff_slip: 'Slip de WIP / passagem',
      simple_label: 'Rótulo simples',
    },
    purposes: {
      kitchen_execution: 'Execução de cozinha',
      frontdesk_handoff: 'Passagem de balcão',
      shift_handoff: 'Passagem de turno',
      item_identification: 'Identificação de item',
    },
    documents: {
      shared: {
        lines: 'Linhas',
        notes: 'Notas',
        wipSnapshot: 'Resumo de WIP',
        recentNotes: 'Notas recentes',
        handoffDay: 'Dia de passagem',
        openItems: 'Itens abertos',
        fulfillmentWatch: 'Acompanhamento de conclusão',
        shiftSummary: 'Resumo do turno',
      },
      orderTicket: {
        title: 'Ticket do pedido',
        description:
          'Detalhe compacto do pedido para cozinha, embalagem ou passagem de balcão sem toda a interface do app.',
      },
      productionTicket: {
        title: 'Ticket de produção / preparo',
        description:
          'Um resumo de demanda amigável para impressão do dia de produção ativo, com WIP e contexto de passagem por perto.',
      },
      handoffSlip: {
        title: 'Slip de WIP / passagem',
        description:
          'Um resumo curto em papel para passagem entre turnos com trabalho aberto, WIP e itens de acompanhamento de conclusão.',
      },
      simpleLabel: {
        title: 'Rótulo simples',
        description:
          'Um rótulo leve com impressão via navegador primeiro para bandejas, sacolas, caixas ou outros pontos operacionais de passagem.',
        badge: 'Rótulo',
      },
    },
  },

  preferences: {
    workspace: 'Preferências pessoais',
    title: 'Preferências',
    description:
      'Mantenha os padrões pessoais leves: idioma, aparência e qual espaço deve receber esta pessoa primeiro.',
    saved: 'Preferências pessoais salvas.',
    currentUserTitle: 'Usuário atual',
    currentUserHelp:
      'Esta sessão continua leve. A identidade molda a atenção primeiro, não uma política pesada de segurança.',
    defaultWorkspace: 'Espaço padrão',
    settingsBoundaryTitle: 'Configurações continuam compartilhadas',
    settingsBoundaryBody:
      'A configuração do negócio continua em Configurações. Preferências só molda comportamento pessoal e a ênfase inicial.',
    switchUser: 'Trocar usuário',
    formTitle: 'Padrões pessoais',
    formHelp:
      'Essas escolhas seguem a pessoa conectada para que dispositivos compartilhados continuem parecendo orientados por função.',
    fields: {
      language: 'Idioma',
      theme: 'Aparência',
      defaultWorkspace: 'Espaço padrão',
    },
    saveAction: 'Salvar preferências',
  },
  login: {
    eyebrow: 'Acesso da equipe',
    title: 'Entrar no SKOSS',
    description:
      'SKOSS agora usa login com senha e sessão leve para equipes pequenas em dispositivos compartilhados, sem complexidade IAM corporativa.',
    manualTitle: 'Entrar',
    manualHelp: 'Use seu identificador e senha.',
    demoPasswordHint: 'Usuários demo compartilham a senha temporária: skoss-demo',
    submit: 'Iniciar sessão',
    fields: {
      loginIdentifier: 'Identificador de acesso',
      password: 'Senha',
    },
  },



  onboarding: {
    intro: {
      eyebrow: 'Configuração guiada',
      title: 'Comece a operar com a informação mínima útil',
      body: 'SKOSS vai coletar apenas o necessário para começar trabalho real. Você pode concluir seções agora, pulá-las para depois e voltar sem perder progresso.',
      minimumTitle: 'Primeiro o mínimo',
      minimumBody: 'Comece com os registros que tornam a captura de pedidos e o trabalho diário úteis.',
      resumeTitle: 'Retome depois',
      resumeBody: 'Sair da configuração não descarta o progresso. A próxima seção incompleta continua disponível.',
      skipTitle: 'Pular não é concluir',
      skipBody: 'Uma seção pulada fica intencionalmente adiada e continua visível no resumo de configuração.',
      expandTitle: 'Cresça a partir do trabalho real',
      expandBody: 'Comece com listas pequenas e refine clientes, produtos, receitas e detalhes de entrega depois.',
    },
    overview: {
      title: 'Resumo de configuração operacional',
      description: 'Estado administrativo das seções de configuração. Use a configuração guiada no primeiro percurso; use esta página depois para revisar o que está pronto, pulado ou incompleto.',
      resumeWizard: 'Retomar configuração guiada',
    },
    progress: {
      label: 'Progresso da configuração',
      intro: 'Antes do capítulo 1',
      chapterOf: 'Capítulo {{current}} de {{total}}',
      steps: 'Capítulos de configuração',
      nextRecommended: 'Próximo capítulo recomendado: {{chapter}}',
    },
    status: {
      current: 'Atual',
      not_started: 'Não iniciado',
      in_progress: 'Em andamento',
      ready: 'Pronto',
      skipped: 'Pulado por enquanto',
    },
    actions: {
      start: 'Começar configuração',
      setupOverview: 'Ir ao resumo de configuração',
      openWizardStep: 'Abrir etapa',
      openSetup: 'Abrir página de configuração',
      configure: 'Configurar esta seção',
      configureBusiness: 'Revisar ajustes do negócio',
      configureTeam: 'Adicionar ou editar usuários',
      reviewShifts: 'Revisar configuração de turnos',
      configureCustomers: 'Adicionar clientes',
      configureProducts: 'Adicionar produtos',
      configureRecipes: 'Adicionar receitas',
      reviewDelivery: 'Revisar configuração de entrega',
      createFirstOrder: 'Criar primeiro pedido',
      returnToOnboarding: 'Voltar ao onboarding',
      back: 'Voltar',
      saveContinue: 'Salvar e continuar',
      skip: 'Pular por enquanto',
      return: 'Retornar',
      exit: 'Sair e retomar depois',
      beginOperating: 'Começar a operar',
      resumeNext: 'Retomar próxima seção',
    },
    return: {
      title: 'Aberto a partir do onboarding',
      body: 'Depois de salvar aqui, volte à configuração guiada para continuar a sequência de capítulos.',
    },
    chapters: {
      business: { title: 'Perfil do negócio', purpose: 'Confirme a identidade do negócio e as preferências básicas do espaço.' },
      team: { title: 'Equipe e papéis', purpose: 'Adicione as pessoas que precisam de acesso e padrões práticos de trabalho.' },
      shifts: { title: 'Turnos', purpose: 'Registre o ritmo de trabalho e as expectativas de passagem quando forem conhecidas.' },
      customers: { title: 'Clientes', purpose: 'Adicione pelo menos um cliente utilizável ou adie intencionalmente a lista.' },
      products: { title: 'Produtos', purpose: 'Adicione pelo menos um produto ativo para captura de pedidos.' },
      recipes: { title: 'Receitas', purpose: 'Adicione dados de receitas quando a produção estiver pronta, ou adie.' },
      delivery: { title: 'Entrega e destinos', purpose: 'Adicione informações de retirada, entrega ou destinos quando houver padrões reais.' },
      orders: { title: 'Pedidos iniciais', purpose: 'Crie o primeiro pedido real para validar captura e trabalho posterior.' },
    },
    chapter: {
      focusTitle: 'Tarefa atual',
      focus: {
        business: 'Revise nome do espaço, idioma, modo operacional e aparência.',
        team: 'Crie ou atualize usuários da equipe. Um proprietário/admin já existe desde a ativação.',
        shifts: 'A configuração de turnos ainda é leve; use esta etapa para decidir se será adiada.',
        customers: 'Adicione um cliente recorrente real, ou pule isto até que registros de clientes sejam úteis.',
        products: 'Adicione nome e unidade de um produto ativo básico. Variantes e custos podem esperar.',
        recipes: 'Adicione receitas apenas se a cozinha estiver pronta para mantê-las.',
        delivery: 'Adicione destinos a partir de padrões reais de retirada ou entrega, não de suposições.',
        initialOrders: 'Crie um pedido real com as informações disponíveis agora.',
      },
    },
    metrics: {
      business: 'Espaço: {{value}}',
      team: '{{value}} usuários ativos',
      customers: '{{value}} clientes ativos',
      products: '{{value}} produtos ativos',
      recipes: '{{value}} receitas ativas',
      delivery: '{{value}} sinais de entrega',
      shifts: '{{value}} registros de turno',
      initialOrders: '{{value}} pedidos reais',
    },
    limitations: {
      shifts: 'A configuração dedicada de turnos ainda não está totalmente modelada, então a prontidão é derivada de registros de turno existentes ou de adiamento explícito.',
      delivery: 'A configuração de destinos ainda é leve, então a prontidão é derivada de destinos ativos ou de detalhes reais de atendimento nos pedidos.',
    },
    summary: {
      eyebrow: 'Resumo da configuração',
      title: 'Prontidão para iniciar',
      body: 'As seções prontas vêm de dados reais. As seções puladas estão adiadas, não concluídas.',
      readyShort: 'prontas',
      launchTitle: 'Prontidão mínima para iniciar',
      launchHelp: 'Negócio, clientes, produtos e pedidos iniciais devem estar prontos ou intencionalmente pulados antes de iniciar.',
      viable: 'Viável',
      needsDecisions: 'Faltam decisões',
      skippedCount: 'Seções puladas: {{count}}',
      readySections: 'Seções prontas',
      skippedSections: 'Seções puladas',
      incompleteSections: 'Seções incompletas',
      none: 'Nenhuma',
    },
  },
  activity: {
    homeTitle: 'Atividade recente',
    homeHelp: 'Uma visão leve do que mudou nos fluxos principais.',
    timelineTitle: 'Atividade na linha do tempo',
    timelineHelp: 'Atualizações recentes que mudam a atenção do turno.',
    customerTitle: 'Atividade do cliente',
    customerHelp: 'Atualizações recentes ligadas a este cliente.',
    empty: 'Ainda não há atividade registrada.',
  },
  units: {
    g: 'gramas',
    kg: 'quilogramas',
    ml: 'mililitros',
    l: 'litros',
    unit: 'unidade',
    piece: 'peça',
    dozen: 'dúzia',
    eggs: 'ovos',
  },
  shifts: {
    night: 'Noite',
    morning: 'Manhã',
    afternoon: 'Tarde',
  },
  weekdays: {
    sun: 'Dom',
    mon: 'Seg',
    tue: 'Ter',
    wed: 'Qua',
    thu: 'Qui',
    fri: 'Sex',
    sat: 'Sáb',
  },
  status: {
    draft: 'Rascunho',
    active: 'Ativo',
    changed: 'Alterado',
    cancelled: 'Cancelado',
    completed: 'Concluído',
    pending: 'Pendente',
    in_progress: 'Em andamento',
    done: 'Feito',
    standard: 'Padrão / não definido',
    pickup: 'Retirada',
    own_delivery: 'Entrega própria',
    app_delivery: 'Entrega por app',
    manual: 'Manual',
    whatsapp: 'WhatsApp',
    phone: 'Telefone',
    walk_in: 'Balcão',
    generated: 'Gerado',
    prepared: 'Preparado',
    shaped: 'Modelado',
    baked: 'Assado',
    ready: 'Pronto',
    open: 'Aberto',
    ready_for_handoff: 'Pronto para passagem',
    acknowledged: 'Confirmado',
    closed: 'Fechado',
    info: 'Info',
    watch: 'Atenção',
    blocked: 'Bloqueado',
  },
} as const;

export default pt;
