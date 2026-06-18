const es = {
  common: {
    primaryNav: 'Navegación principal',
    loading: 'Cargando…',
    optional: 'Opcional',
    required: 'Obligatorio',
    active: 'Activo',
    inactive: 'Inactivo',
    clear: 'Sin notas',
    hasNotes: 'Con notas',
    noExtraNote: 'Sin nota adicional',
    noDestinationYet: 'Sin destino todavía',
    destinationStillOpen: 'Destino aún abierto',
    hiddenFromBoard: 'oculto del tablero',
    kitchenAttention: 'Atención de cocina',
    partialWork: 'Trabajo parcial',
    recurring: 'Recurrente',
    manual: 'Manual',
    edited: 'Editado',
    generated: 'Generado',
    changedOrder: 'Pedido cambiado',
    draft: 'Borrador',
    changed: 'Cambiado',
    partial: 'Parcial',
    save: 'Guardar',
    saved: 'Guardado',
    openOrder: 'Abrir pedido',
    backToOrders: 'Volver a pedidos',
    completed: 'Completado',
    total: 'Total',
    ready: 'Listo',
    entries: 'registros',
    users: 'usuarios',
    templates: 'plantillas',
    orders: 'pedidos',
    products: 'productos',
    materials: 'materiales',
    suppliers: 'proveedores',
    selectSupplier: 'Seleccionar proveedor',
    selectRawMaterial: 'Seleccionar materia prima',
  },
  nav: {
    home: 'Inicio',
    timeline: 'Línea de tiempo',
    orders: 'Pedidos',
    customers: 'Clientes',
    production: 'Producción',
    handoff: 'WIP / Relevo',
    preferences: 'Preferencias',
    admin: 'Administración',
    setup: 'Configuración',
  },
  shell: {
    homeAria: 'Inicio de SKOSS',
    brandTitle: 'Operaciones de cocina',
    sections: {
      operational: 'Espacios operativos',
      admin: 'Administración y configuración',
    },
    switchUser: 'Cambiar usuario',
    logout: 'Cerrar sesión',
    login: 'Iniciar sesión',
    userMenuAria: 'Abrir menú de usuario y preferencias',
    sessionSection: 'Sesión',
    sessionHelp:
      'Mantén los datos de identidad cerca sin competir con la navegación principal.',
    preferencesSection: 'Preferencias',
    preferencesHelp:
      'Los controles personales viven aquí para que el trabajo diario siga al frente.',
    languageHelp: 'Cambia el idioma de la interfaz para esta sesión.',
    appearanceHelp:
      'Elige claro, oscuro o seguir el dispositivo para esta sesión.',
    openPreferences: 'Abrir preferencias completas',
  },
  roles: {
    owner_admin: { label: 'Administrador propietario' },
    shift_lead: { label: 'Jefe de turno' },
    kitchen: { label: 'Cocina' },
    sales: { label: 'Ventas' },
  },
  language: {
    label: 'Idioma',
    switcherAria: 'Cambiar idioma de la interfaz',
    helper: 'Idioma de la interfaz',
  },
  theme: {
    openMenu: 'Abrir menú de apariencia',
    optionsAria: 'Opciones de apariencia',
    appearance: 'Apariencia',
    quickSwitch:
      'Cambio rápido. Los controles completos siguen en preferencias.',
    quickSwitchHeader: 'Cambio rápido en el menú de usuario',
    groupAria: 'Preferencia de apariencia',
    light: {
      label: 'Claro',
      shortLabel: 'Claro',
      description:
        'Superficies claras para prep diurna, mostrador y lectura rápida.',
    },
    dark: {
      label: 'Oscuro',
      shortLabel: 'Oscuro',
      description:
        'Contraste de menor brillo para madrugadas, prep nocturno y espacios con poca luz.',
    },
    system: {
      label: 'Usar ajuste del dispositivo',
      shortLabel: 'Sistema',
      description:
        'Sigue automáticamente la apariencia del teléfono, tablet o navegador.',
    },
  },

  operatingModes: {
    pickup: {
      label: 'Retiro',
      description:
        'La mayoría de los pedidos se entregan directamente al cliente.',
    },
    delivery: {
      label: 'Entrega',
      description: 'Rutas, repartidores y relevo necesitan más visibilidad.',
    },
    mixed: {
      label: 'Mixto',
      description:
        'Retiro y entrega importan al mismo tiempo en el flujo diario.',
    },
  },
  presets: {
    bakery: {
      label: 'Panadería',
      description: 'Mejor para masas, lotes, WIP y relevo entre turnos.',
    },
    cafe: {
      label: 'Cafetería',
      description:
        'Da un poco más de peso a la captura de pedidos y al ritmo de mostrador.',
    },
    small_restaurant: {
      label: 'Restaurante pequeño',
      description:
        'Parte del flujo de servicio, visibilidad de prep y despacho práctico.',
    },
    dark_kitchen: {
      label: 'Dark kitchen',
      description:
        'Da más peso al flujo de pedidos, preparación para courier y relevo de despacho.',
    },
    food_stall: {
      label: 'Puesto de comida',
      description:
        'Captura rápida, servicio simple y configuración compacta para trabajo tipo feria o pop-up.',
    },
    generic: {
      label: 'Genérico',
      description:
        'Punto de partida neutral cuando el negocio aún está definiendo su forma.',
    },
    other: {
      label: 'Otro',
      description:
        'Usa una base flexible ahora y ajústala después sin quedar encerrado.',
    },
  },
  presetSuggestions: {
    sharedCutoff: {
      title: 'Mantén visible un solo corte de producción.',
      body: 'El preset de panadería resalta producción primero para detectar cambios tardíos con facilidad.',
    },
    morningCounter: {
      title: 'Empieza con un destino de mostrador.',
      body: 'Eso ayuda a reconocer bandejas de retiro y aperturas sin una configuración profunda.',
    },
    routePacking: {
      title: 'Agrega primero un destino tipo ruta.',
      body: 'Así el trabajo de entrega tiene un lugar antes de modelar cada parada en detalle.',
    },
    mixedDispatch: {
      title: 'Deja juntas las notas de retiro y ruta.',
      body: 'El modo mixto mantiene ambas visibles sin forzar otro flujo.',
    },
    counterRush: {
      title: 'Trata los picos primero como captura de pedidos.',
      body: 'El preset de cafetería deja ventas más cerca para que el equipo reaccione rápido.',
    },
    simpleMenu: {
      title: 'Empieza con nombres prácticos de menú.',
      body: 'Usa los nombres que el equipo ya dice en voz alta antes de refinar variantes.',
    },
    courierReady: {
      title: 'Haz obvias las notas listas para courier.',
      body: 'Unas pocas notas claras valen más que una gran configuración de despacho.',
    },
    menuBoards: {
      title: 'Mantén fáciles de leer los ítems de servicio.',
      body: 'Los restaurantes pequeños funcionan mejor cuando pedidos y prep siguen conectados.',
    },
    prepNotes: {
      title: 'Deja espacio para excepciones y notas de prep.',
      body: 'El preset mantiene los ajustes manuales cerca en vez de esconderlos en pantallas administrativas.',
    },
    dispatchFlow: {
      title: 'Muestra despacho sin construir un módulo de despacho.',
      body: 'Este preset solo mueve el énfasis visual hacia trabajo listo para entrega.',
    },
    handoffNotes: {
      title: 'Haz que las notas de relevo sean parte del flujo principal.',
      body: 'Los equipos de dark kitchen suelen necesitar visibles el contexto de courier y turno.',
    },
    fastCapture: {
      title: 'Mantén corta la captura de pedidos.',
      body: 'El trabajo de un puesto se beneficia de menos campos y acciones de servicio más obvias.',
    },
    singleBoard: {
      title: 'Usa primero un tablero compacto.',
      body: 'El preset de puesto mantiene la configuración modesta para trabajar antes de formalizar todo.',
    },
    simpleStart: {
      title: 'Empieza con una base tranquila.',
      body: 'Los presets genérico y otro se mantienen neutrales para ajustar el flujo después.',
    },
    notesFirst: {
      title: 'Deja que las notas cubran los casos límite.',
      body: 'SKOSS debe seguir siendo útil incluso antes de modelar cada producto o destino.',
    },
  },
  presetExamples: {
    counterPickup: {
      title: 'Ejemplo de destino: retiro en mostrador',
      body: 'Un punto simple de retiro suele ser suficiente para empezar a capturar pedidos.',
    },
    nightShift: {
      title: 'Ejemplo de énfasis: prep nocturno + relevo matutino',
      body: 'Útil para panaderías que pasan trabajo entre fermentación, horneado y empaque.',
    },
    routeDrop: {
      title: 'Ejemplo de destino: entrega temprana en ruta',
      body: 'Una etiqueta ligera de ruta ayuda a ver urgencia sin lógica completa de ruteo.',
    },
    rushBoard: {
      title: 'Ejemplo de tablero: pico de hoy',
      body: 'Útil cuando el equipo necesita captura rápida y una vista compacta de servicio.',
    },
    appCourier: {
      title: 'Ejemplo de configuración: origen courier + notas de despacho',
      body: 'Suficiente para capturar contexto de apps sin construir una gran integración.',
    },
    serviceWindow: {
      title: 'Ejemplo de destino: ventana de servicio',
      body: 'Mantiene claro en la interfaz el trabajo en sala, para llevar o de paso.',
    },
    prepList: {
      title: 'Ejemplo de estructura inicial: una lista de prep',
      body: 'Empieza con un flujo práctico antes de dividir demasiado el trabajo.',
    },
    pickupWindow: {
      title: 'Ejemplo de destino: ventana de retiro',
      body: 'Útil cuando llegan tanto repartidores como clientes directos.',
    },
    expediteLane: {
      title: 'Ejemplo de énfasis: expedición + relevo',
      body: 'Hace más fácil detectar rápido el contexto de despacho entre turnos.',
    },
    stallPickup: {
      title: 'Ejemplo de destino: mostrador del puesto',
      body: 'Un punto simple del puesto suele bastar para una configuración compacta.',
    },
    courierPocket: {
      title: 'Ejemplo de nota: zona para courier / bolsa',
      body: 'Una nota pequeña puede cargar el detalle de relevo sin crear otro flujo.',
    },
  },
  terms: {
    workItem: { one: 'elemento de trabajo', many: 'elementos de trabajo' },
    destination: { one: 'destino', many: 'destinos' },
    handoff: 'relevo',
    fulfillment: 'entrega',
    productionDay: 'día de producción',
  },
  home: {
    eyebrow: 'Primer tramo operativo',
    lede: 'SKOSS ahora cubre un ciclo práctico de cocina: captura de pedidos, generación recurrente, producción agrupada, avance parcial, relevo de WIP y una capa operativa ligera para entrega y memoria de compras.',
    focusDate: 'Fecha foco',
    focusDateHelp: 'es la vista operativa compartida actual.',
    recommendedFirst: 'Recomendado primero',
    presetFocusTitle: 'Enfoque inicial del preset',
    presetFocusBody:
      '{{preset}} hoy solo cambia lenguaje, énfasis en inicio y guía inicial.',
    exampleSetupTitle: 'Ejemplos de arranque',
    exampleSetupBody:
      'Estos ejemplos son solo sugerencias ligeras. Puedes cambiarlos después en Configuración.',
    roleFocusTitle: 'Atención guiada por rol',
    roleFocusBody:
      '{{role}} comienza más cerca de {{workspace}} para que el día arranque con lo más relevante y no con todo el sistema.',
    roleFocusFallback:
      'Los espacios ahora se ordenan por rol para mostrar primero lo más útil a cada equipo.',
    stats: {
      ordersToday: 'Pedidos de hoy',
      ordersOnDate: 'pedidos en',
      kitchenAttention: 'Atención de cocina',
      kitchenAttentionHelp:
        'pedidos marcados como cambiados o editados desde la base recurrente',
      readyWip: 'WIP listo',
      readyWipHelp: 'registros WIP ya listos para el siguiente turno',
      recurringTemplates: 'Plantillas recurrentes',
      recurringTemplatesHelp:
        'plantillas recurrentes activas alimentando la próxima demanda',
      partialOrders: 'Pedidos parciales',
      partialOrdersHelp: 'pedidos ya completados parcialmente',
      supplierPrices: 'Precios de proveedor',
      supplierPricesHelp: 'proveedores',
      supplierPricesAnd: 'materias primas en la nueva capa operativa',
    },
    quickLinks: {
      timeline: {
        title: 'Línea operativa',
        description:
          'Mira lo vencido, lo que toca ahora, lo que viene pronto y lo de más tarde sin convertir el día en administración de calendario.',
      },
      orders: {
        title: 'Captura + lista de pedidos',
        description:
          'Captura demanda con plantillas recurrentes, clientes borrador, ítems borrador y ediciones rápidas.',
      },
      customers: {
        title: 'Memoria de clientes',
        description:
          'Mantén fichas ligeras de clientes y contexto reciente de pedidos vinculados cerca del trabajo diario.',
      },
      production: {
        title: 'Tablero de producción',
        description:
          'Ve demanda requerida vs completada, avance por línea y cambios tardíos en un solo tablero.',
      },
      handoff: {
        title: 'WIP + relevo',
        description:
          'Registra estado de prep, notas de turno y lo que debe saber el siguiente turno.',
      },
      setup: {
        title: 'Configuración ligera',
        description:
          'Revisa la estructura mínima que sostiene el tramo operativo.',
      },
    },
  },
  timeline: {
    workspace: 'Línea de tiempo operativa',
    title: 'Línea de tiempo',
    description:
      'Una superficie ligera basada en tiempo para trabajo operativo real: pedidos por vencer, promesas de recogida, tiempos de entrega y atención sensible al handoff.',
    openOrders: 'Abrir lista de pedidos',
    focusDateTitle: '{{date}} es el día operativo activo.',
    focusDateBody:
      'Cuando hoy todavía no tiene trabajo activo, esta superficie se ancla al siguiente día de producción activo en vez de fingir ser un calendario genérico.',
    unscheduled: 'Sin hora prometida',
    unscheduledShort: 'Sin hora',
    overdue: 'Vencido',
    remainingHint: '{{count}} pendientes',
    readyHint: 'Listo',
    readyPickupHint: 'Listo para recoger',
    readyDispatchHint: 'Listo para despacho',
    assignmentNeededHint: 'Falta asignación',
    changedHint: 'Cambiado en cocina',
    recurringHint: 'Ritmo recurrente',
    moreLinesHint: '+{{count}} líneas más',
    summary: {
      overdue: 'Vencido',
      overdueHelp:
        'sigue abierto desde un día operativo anterior o una promesa ya pasada',
      dueNow: 'Toca ahora',
      dueNowHelp: 'el trabajo más temprano que debería atenderse primero',
      comingSoon: 'Viene pronto',
      comingSoonHelp:
        'las próximas recogidas, entregas o pedidos sensibles al handoff',
      laterToday: 'Más tarde hoy',
      laterTodayHelp:
        'el trabajo restante del día foco después de la siguiente ola',
      pickupReady: 'Recogida lista',
      pickupReadyHelp:
        'pedidos de recogida del día foco ya terminados y esperando',
      assignmentNeeded: 'Falta asignar',
      assignmentNeededHelp: 'entregas propias todavía sin responsable',
    },
    todayLaneTitle: 'Hoy / siguiente carril activo',
    todayLaneHelp:
      'Tarjetas compactas mantienen juntas la hora, el contexto del cliente, el modo de fulfillment y las pistas de atención.',
    noFocusItems: 'No hay elementos operativos con hora en el día foco actual.',
    overdueListTitle: 'Atención vencida',
    overdueListHelp:
      'Úsalo para detectar trabajo que se salió del día operativo compartido.',
    noneOverdue: 'No hay nada vencido ahora.',
    upcomingTitle: 'Próximos días',
    upcomingHelp:
      'Las fechas futuras siguen visibles como grupos ligeros en lugar de convertirse en un módulo completo de planeación.',
    noUpcomingTitle: 'Todavía no hay siguiente ola',
    noUpcomingBody:
      'Por ahora el trabajo actual sigue concentrado en un solo día activo.',
    noRoleAttention:
      'Ahora mismo no hay nada especial esperando para este rol.',
    roleAttention: {
      production: {
        title: 'Vigilancia de producción',
        description:
          'Mantén cerca del ritmo de cocina el trabajo incompleto, cambiado o todavía en movimiento.',
      },
      delivery: {
        title: 'Vigilancia de despacho',
        description:
          'Mantén visibles el trabajo listo para repartidor, las promesas de entrega y los huecos de asignación.',
      },
      frontdesk: {
        title: 'Vigilancia de llegada de clientes',
        description:
          'Mantén fáciles de escanear las recogidas, el contacto del cliente y el contexto rápido de fulfillment.',
      },
      manager: {
        title: 'Vigilancia entre espacios',
        description:
          'Mantén visible lo vencido, cambiado o sin asignar sin abrir primero todos los espacios.',
      },
    },
  },
  setupAssistant: {
    eyebrow: 'Primer ajuste rápido',
    firstRunTitle: 'Deja SKOSS listo en un minuto',
    firstRunIntro:
      'Pon nombre al espacio, elige idioma y estilo para tu equipo, y sigue trabajando.',
    settingsTitle: 'Revisar preferencias del espacio',
    settingsIntro:
      'Actualiza nombre del negocio, idioma, preset, modo operativo o tema cuando el equipo necesite otro ajuste.',
    progress: '3 pasos cortos',
    progressAria: 'Progreso de inicio',
    stepLabel: 'Paso {{step}}',
    notLocked:
      'Los presets solo son un punto de partida. Puedes cambiarlos después.',
    sections: {
      business: 'Datos básicos',
      businessHelp: 'Mantén lo esencial corto y práctico.',
      preset: 'Preset inicial',
      presetHelp: 'Elige la forma más cercana. No bloqueará tu flujo.',
      appearance: 'Apariencia',
      appearanceHelp:
        'Elige un tema cómodo para los espacios donde la gente realmente trabaja.',
    },
    fields: {
      businessName: 'Nombre del negocio',
      language: 'Idioma preferido',
      operatingMode: 'Modo operativo',
    },
    placeholders: {
      businessName: 'Panadería Kalali',
    },
    actions: {
      save: 'Guardar configuración',
    },
    footer: 'Puedes volver a estas preferencias después desde Configuración.',
    quickStart: {
      title: 'Registros iniciales opcionales',
      description:
        'Agrega algunos datos base ahora, salta lo que no tengas y sigue operando.',
      optional: 'Todo opcional',
      users: 'Agregar usuarios iniciales',
      usersHelp:
        'Si el equipo está listo, agrega una o dos personas ahora. Déjalo en blanco para saltar.',
      customers: 'Agregar clientes iniciales',
      customersHelp:
        'Agrega un cliente repetido ahora o salta y luego importa.',
      suppliers: 'Agregar proveedores iniciales',
      suppliersHelp:
        'Captura contacto práctico de proveedor ahora y enriquece después.',
      materials: 'Agregar materias primas iniciales',
      materialsHelp:
        'Agrega algunos insumos clave ahora para conectar recetas y precios más adelante.',
      skipHelp: 'Todo aquí se puede omitir.',
    },
  },
  orders: {
    workspace: 'Espacio de ventas',
    title: 'Pedidos',
    description:
      'Pedidos manuales, pedidos recurrentes generados, avance parcial y cambios visibles para cocina permanecen en una sola lista táctil.',
    newOrder: 'Nuevo pedido',
    newRecurringTemplate: 'Nueva plantilla recurrente',
    recurringSaved:
      'Plantilla recurrente guardada. Los próximos pedidos se generarán automáticamente.',
    recurringDemand: 'Demanda recurrente',
    recurringDemandHelp:
      'Mantén visible el próximo trabajo repetido sin agregar un motor de programación.',
    nextUp: 'próxima fecha',
    currentProductionFocus: 'Foco actual de producción.',
    savedOrdersByDay: 'Pedidos guardados agrupados por día de producción.',
    source: 'Origen',
    fulfillment: 'Entrega',
    production: 'Producción',
    completion: 'Avance',
    notes: 'Notas',
    promise: 'Hora prometida',
    provider: 'Proveedor',
    assignee: 'Asignado',
    customerMemory: {
      title: 'Memoria de clientes',
      linked: 'Cliente guardado',
      phone: 'Contacto del cliente',
      deliveryNote: 'Nota de entrega',
    },
    providerOptions: {
      internal: 'Interno',
      uber: 'Uber',
      rappi: 'Rappi',
      didi: 'DiDi',
      other: 'Otro / personalizado',
    },
    hiddenFromBoard: 'oculto del tablero',
    orderForm: {
      eyebrow: 'Captura de pedidos',
      captureFast: 'Capturar pedido rápido',
      editOrder: 'Editar pedido',
      intro:
        'Guarda ahora, ajusta después. Clientes borrador, productos borrador y notas siguen visibles para cocina sin frenar al operador.',
      editedFromRhythm: 'editado desde la rutina',
      stats: {
        completed: 'Completado',
        completedHelp: 'piezas / unidades ya terminadas',
        pending: 'Pendiente',
        pendingHelp: 'restante antes del relevo o la entrega',
        inProgress: 'En progreso',
        inProgressHelp: 'líneas ya completadas parcialmente',
      },
      sections: {
        whoAndWhen: 'Quién y cuándo',
        whoAndWhenHelp:
          'Mantén visible la etiqueta práctica del cliente y las fechas clave.',
        requiredFields: 'Los campos obligatorios usan *',
        dispatch: 'Detalles de despacho',
        dispatchHelp:
          'Mantén el ruteo ligero, pero visible cuando el pedido sale de cocina.',
        visibility: 'Visibilidad para cocina',
        visibilityHelp:
          'Usa estos controles solo cuando ayuden al siguiente turno a actuar más rápido.',
        lines: 'Líneas del pedido',
        linesHelp:
          'Usa ítems estructurados cuando sea posible, pero conserva etiquetas borrador cuando la configuración esté incompleta.',
      },
      fields: {
        customerMemory: 'Cliente guardado',
        customerMemoryHelp:
          'Vincula un cliente guardado cuando el equipo necesite contexto reusable de contacto o entrega.',
        customerLabel: 'Cliente o etiqueta borrador',
        customerLabelHelp:
          'Usa el nombre que el equipo realmente reconocerá hoy.',
        customerPhone: 'Teléfono o contacto',
        destination: 'Destino',
        fulfillment: 'Entrega',
        fulfillmentHelp:
          'Retiro sigue simple. Los campos de entrega solo necesitan detalle ligero de ruta.',
        source: 'Origen',
        productionDay: 'Día de producción',
        dueDay: 'Día de entrega / cumplimiento',
        deliveryProvider: 'Proveedor / canal de entrega',
        deliveryProviderHelp:
          'Útil para canales de apps o para nombrar el origen de la ruta.',
        deliveryAssignee: 'Responsable de entrega',
        promisedTime: 'Hora prometida',
        promisedTimeHelp:
          'Ventana opcional de retiro o entrega para que operaciones la vea rápido.',
        deliveryProviderCustom: 'Etiqueta personalizada del proveedor',
        dispatchNotes: 'Notas de despacho',
        orderStatus: 'Estado del pedido',
        changedCalloutTitle:
          'Usa “Cambiado” cuando cocina deba volver a revisar este pedido.',
        changedCalloutBody:
          'Esto mantiene visibles las ediciones de último minuto en tableros y tarjetas.',
        kitchenAttentionNeeded: 'Requiere atención de cocina',
        kitchenAttentionHelp:
          'Marca cambios tardíos, sustituciones o cualquier cosa que el turno no deba perder.',
        showOnBoard: 'Mostrar en tablero de producción',
        showOnBoardHelp:
          'Desactívalo solo cuando el pedido deba seguir guardado pero no agrupado en la demanda activa.',
      },
      placeholders: {
        noSavedCustomer: 'Sin cliente guardado vinculado',
        customerLabel: 'Cumpleaños Sofía',
        destination: 'Mostrador',
        deliveryProvider: 'Rappi, Uber Eats, furgón propio',
        deliveryAssignee: 'Lucía, ruta mañana, repartidor pendiente',
        noneSelected: 'Sin definir',
        deliveryProviderCustom:
          'Courier barrial, rider de marketplace o apodo de ruta',
        dispatchNotes:
          'Llamar antes de llegar, punto de relevo, instrucciones para courier o recordatorio de empaque',
      },
      noSavedCustomerHint: '¿Necesitas primero un cliente reusable?',
      createCustomer: 'Crear memoria de cliente',
      linkedCustomerHint:
        'Este pedido está vinculado a memoria guardada del cliente.',
      openCustomer: 'Abrir detalle del cliente',
      customerContext: {
        summary:
          '{{count}} pedidos vinculados hasta ahora. Último pedido vinculado: {{date}}.',
      },
      dispatchHint: {
        pickup:
          'Usa esta sección solo cuando importen la hora o notas del retiro.',
        delivery:
          'Mantén visible origen, asignación, hora prometida y notas sin construir un sistema de despacho.',
      },
      actions: {
        saveOrder: 'Guardar pedido',
        savingOrder: 'Guardando pedido…',
        updateOrder: 'Actualizar pedido',
        updatingOrder: 'Actualizando pedido…',
      },
    },
    lineEditor: {
      line: 'Línea',
      rowHelp:
        'Mantén el nombre del ítem práctico. Las filas vacías pueden quitarse.',
      remove: 'Quitar',
      removeAria: 'Quitar línea',
      kind: 'Tipo',
      itemName: 'Nombre del ítem',
      quantity: 'Cantidad',
      unit: 'Unidad',
      lineNote: 'Nota de línea',
      visibleRows: 'filas visibles',
      addLine: 'Agregar línea',
      placeholders: {
        itemName: 'Pan de campo / 800g o bandeja mini dulce',
        unit: 'piezas',
        lineNote: 'Recordatorio de empaque, nota de sabor o excepción',
      },
      kinds: {
        structuredItem: 'Ítem estructurado',
        draftItem: 'Ítem borrador',
        noteItem: 'Ítem nota',
      },
    },
    sources: {
      manual: 'Manual',
      whatsapp: 'WhatsApp',
      phone: 'Teléfono',
      walk_in: 'Mostrador',
      generated: 'Generado',
    },
    fulfillmentOptions: {
      standard: 'Estándar / sin definir',
      pickup: 'Retiro',
      own_delivery: 'Entrega propia',
      app_delivery: 'Entrega por app',
    },
    newPage: {
      title: 'Nuevo pedido',
      description:
        'Captura demanda rápido, incluso cuando el cliente o el ítem siguen siendo solo una etiqueta práctica.',
      calloutTitle: 'Captura rápida de pedidos',
      calloutBody:
        'Los datos obligatorios siguen visibles primero. Notas, etiquetas borrador y banderas de cocina quedan cerca cuando importan.',
    },
    recurringPage: {
      title: 'Nueva plantilla recurrente',
      description:
        'Captura una rutina de pedido repetible una sola vez y deja que SKOSS genere luego los pedidos fechados.',
      calloutTitle: 'La demanda recurrente debe seguir ligera.',
      calloutBody:
        'Esta plantilla crea trabajo repetido útil sin convertir el flujo en un sistema pesado de programación.',
    },
    recurringForm: {
      eyebrow: 'Pedido recurrente',
      title: 'Captura la rutina de cocina una vez',
      intro:
        'Mantén explícita la recurrencia: una etiqueta de cliente, una rutina simple diaria o semanal y la próxima fecha a generar.',
      basics: 'Base de la plantilla',
      basicsHelp:
        'Define primero la demanda repetible y deja los pedidos generados editables después.',
      customerOrRoute: 'Cliente o etiqueta de ruta',
      nextOccurrence: 'Próxima ocurrencia',
      recurrence: 'Recurrencia',
      generatedCalloutTitle:
        'Los pedidos generados siguen siendo editables después.',
      generatedCalloutBody:
        'Esta plantilla define la base, no un motor rígido de programación.',
      weeklyRhythm: 'Rutina semanal',
      weeklyRhythmHelp:
        'Solo los días seleccionados deben alimentar la generación recurrente futura.',
      weeklyDays: 'Días semanales',
      notes: 'Notas de plantilla',
      notesHelp:
        'Úsalo para recordatorios fijos de empaque o excepciones de ruta.',
      recurringLinesEyebrow: 'Líneas recurrentes',
      recurringLinesTitle: 'Mantén visible la demanda repetida',
      recurringLinesBody:
        'Los operadores todavía pueden usar nombres borrador aquí. Los pedidos generados siguen siendo editables después.',
      lineSectionLabel:
        'Usa solo las filas necesarias para la rutina real. Agrega y quita líneas a medida que evoluciona la ruta.',
      footerHint:
        'Guardar esta plantilla mantiene visible la rutina recurrente sin forzar una configuración pesada de programación.',
      save: 'Guardar plantilla recurrente',
      saving: 'Guardando plantilla recurrente…',
      placeholders: {
        customerOrRoute: 'Café Luna',
        notes: 'Recordatorio de empaque, excepción fija o nota de relevo',
      },
      frequency: {
        daily: 'Diaria',
        weekly: 'Semanal',
      },
    },
    editPage: {
      saved: 'Pedido guardado y marcado como visible para producción.',
      progressSaved: 'Avance de línea actualizado.',
      descriptionSeparator: '·',
      editDescription:
        'editar cantidades, detalles de despacho y actualizaciones rápidas de avance sin salir del espacio.',
      quickCompletion: 'Avance rápido',
      quickCompletionHelp:
        'Actualiza trabajo parcial por línea sin abrir una pantalla separada solo de cocina.',
      noExtraLineNote: 'Sin nota adicional de línea',
      customerMemory: 'Memoria de clientes',
      customerMemoryHelp:
        'Vincula un cliente guardado cuando importen el contacto repetido, la dirección o notas de entrega.',
      noSavedCustomer: 'Sin cliente guardado vinculado',
      openCustomer: 'Abrir detalle del cliente',
      noDeliveryAssignee: 'Sin responsable todavía',
      noDispatchNotes: 'Sin notas de despacho todavía',
      saveProgress: 'Guardar avance',
      savingProgress: 'Guardando avance…',
    },
  },
  customers: {
    workspace: 'Memoria de clientes',
    title: 'Clientes',
    description:
      'Mantén la memoria práctica del cliente cerca de la toma de pedidos, el cumplimiento y el relevo sin convertir SKOSS en un CRM comercial.',
    summary: 'clientes',
    saved: 'Memoria de cliente guardada.',
    listTitle: 'Lista de clientes',
    listHelp:
      'Mantén reutilizables los nombres, contactos y contexto de entrega sin exigir una estructura CRM pesada.',
    newTitle: 'Nuevo cliente',
    editTitle: 'Editar cliente',
    formHelp:
      'Captura solo los detalles prácticos que el equipo necesita para trabajar más rápido la próxima vez.',
    newAction: 'Crear una ficha nueva',
    createAction: 'Guardar cliente',
    editAction: 'Editar',
    actions: {
      importCsv: 'Importar CSV',
    },
    updateAction: 'Actualizar cliente',
    createOrderAction: 'Crear pedido vinculado',
    detailTitle: 'Contexto reciente del cliente',
    detailHelp:
      'Usa esta superficie para historial operativo liviano, no para seguimiento comercial.',
    recentOrdersTitle: 'Pedidos vinculados recientes',
    recentOrdersHelp:
      'Muestra el historial operativo más reciente de este cliente.',
    recentOrdersEmpty:
      'Aún no hay pedidos vinculados. Crea uno directo desde esta ficha cuando haga falta.',
    noContactYet: 'Todavía sin dato de contacto',
    noPreferredContact: 'Todavía no hay método de contacto preferido guardado.',
    preferredContactSummary: 'Contacto preferido: {{method}}.',
    lastUpdated: 'Última actualización',
    lastOrderOn: 'último pedido el',
    emptyTitle: 'Elige o crea una ficha de cliente',
    emptyBody:
      'Guarda solo la memoria que el equipo realmente usa: quién es, cómo contactarlo y qué contexto operativo importa.',
    listEmpty:
      'Todavía no hay fichas de clientes. Guarda la primera desde el formulario de la derecha.',
    stats: {
      active: 'Clientes activos',
      activeHelp: 'listos para vincular en pedidos nuevos',
      inactive: 'Clientes inactivos',
      inactiveHelp: 'se conservan para memoria e historial',
      linkedOrders: 'Pedidos vinculados',
      linkedOrdersHelp: 'pedidos ya unidos a memoria guardada del cliente',
    },
    contactMethods: {
      phone: 'Teléfono',
      email: 'Correo',
      whatsapp: 'WhatsApp',
    },
    fields: {
      displayName: 'Nombre del cliente',
      phone: 'Teléfono',
      email: 'Correo',
      preferredContactMethod: 'Método de contacto preferido',
      address: 'Dirección',
      deliveryNote: 'Nota de entrega',
      internalNote: 'Nota interna',
      active: 'Mantener cliente activo',
      activeHelp:
        'Desactívalo cuando el equipo deba conservar el historial pero dejar de vincularlo por defecto en pedidos nuevos.',
    },
    placeholders: {
      displayName: 'Café Luna o cumpleaños Sofía',
      phone: '+52 555 010 1442',
      email: 'pedidos@example.com',
      contactMethod: 'Sin preferencia guardada',
      address: 'Calle, colonia, referencia o detalle de retiro',
      deliveryNote:
        'Código de puerta, mejor hora de llegada o recordatorio de empaque',
      internalNote: 'Nota discreta para toma de pedidos, cumplimiento o relevo',
    },
  },
  production: {
    workspace: 'Espacio de cocina',
    title: 'Tablero de producción',
    description:
      'La demanda ahora muestra lo requerido, lo ya hecho, lo que sigue abierto y qué ítems cambiaron después de generar la base recurrente.',
    recordWip: 'Registrar WIP',
    boardSummary: 'pedidos visibles',
    readyWipEntries: 'registros WIP listos',
    handoffLogs: 'registros de relevo',
    changedFlaggedOrders: 'pedidos cambiados / marcados',
    totalRequired: 'Total requerido',
    totalRequiredHelp: 'suma de la demanda visible agrupada',
    alreadyDone: 'Ya hecho',
    alreadyDoneHelp: 'cantidad marcada como completa hasta ahora',
    stillPending: 'Aún pendiente',
    stillPendingHelp: 'trabajo de producción restante',
    ordersInProgress: 'Pedidos en progreso',
    ordersInProgressHelp: 'pedidos ya completados parcialmente',
    fulfillmentSummary: {
      standard: 'Pedidos estándar',
      standardHelp: 'guardados sin separar aún el modo de entrega',
      pickup: 'Pedidos para retiro',
      pickupHelp: 'esperando flujo de retiro del cliente',
      own_delivery: 'Pedidos con entrega propia',
      ownDeliveryHelp: 'entregas del equipo por empacar o asignar',
      app_delivery: 'Pedidos por app',
      appDeliveryHelp: 'handoff visible para courier tercero',
    },
    noDestinationYet: 'Sin destino todavía',
    orderLines: 'líneas de pedido',
    changedDemand: 'Demanda cambiada o sensible a borradores',
    changedDemandHelp:
      'Mantén visibles para cocina las ediciones tardías y el trabajo impulsado por borradores.',
    fulfillmentQueues: {
      pack: 'Vigilancia de empaque para entrega',
      packHelp:
        'Muestra pedidos de entrega que todavía necesitan empaque o producción.',
      assign: 'Vigilancia de asignación interna',
      assignHelp: 'Mantén visibles las entregas propias hasta asignarlas.',
      pickup: 'Vigilancia de retiro',
      pickupHelp: 'Muestra pedidos de retiro completos esperando al cliente.',
      remaining: 'pendiente',
    },
    currentWipSnapshot: 'Vista actual de WIP',
    currentWipSnapshotHelp:
      'Úsalo como lectura rápida antes de pasar a las actualizaciones de producción.',
    fastLineCompletion: 'Cierre rápido por línea',
    fastLineCompletionHelp:
      'Toca el avance parcial sin salir de la vista de producción.',
    liveUpdates: 'Actualizaciones en vivo por línea',
    complete: 'completo',
    completedField: 'Completado',
    save: 'Guardar',
    saving: 'Guardando…',
    recentHandoffNotes: 'Notas recientes de relevo',
    recentHandoffNotesHelp:
      'Muestra el contexto de turno más reciente junto a la demanda actual de producción.',
    hiddenFromBoard: 'Ocultos del tablero',
    hiddenFromBoardHelp:
      'Los pedidos guardados aquí quedan fuera de la demanda agrupada pero siguen visibles para operadores.',
    hiddenOrderHelp:
      'Oculto de la demanda agrupada pero conservado en pedidos guardados.',
    emptyTitle: 'Aún no hay tableros de producción.',
    emptyBody:
      'En cuanto existan pedidos guardados visibles, aquí aparecerán la demanda agrupada y el avance rápido.',
    termHint:
      '{{items}} aparecerán aquí cuando la demanda visible quede agrupada.',
    sectionNav: {
      demand: 'Demanda',
      fulfillment: 'Cumplimiento',
      handoff: 'WIP + relevo',
      updates: 'Actualización por línea',
    },
  },
  handoff: {
    eyebrow: 'WIP + relevo de turno',
    title: 'Revisión de la mañana',
    description:
      'Haz visible el trabajo preparado, formado, horneado y listo. Deja notas que el siguiente turno pueda entender en segundos.',
    savedUpdate: 'Actualización de {{item}} guardada.',
    snapshotTitle: 'foto de relevo',
    snapshotHelp:
      'Resumen principal del turno y puntos abiertos para la fecha foco actual.',
    nightShift: 'Turno noche',
    openItems: 'Puntos abiertos',
    handoffNote: 'Nota de relevo',
    noHandoffNote: 'Todavía no hay nota de relevo.',
    noSummaryTitle: 'Todavía no hay resumen de relevo para la fecha foco.',
    noSummaryBody:
      'Guarda la tarjeta principal de relevo abajo para crear el primer resumen visible.',
    readyOrPendingWip: 'WIP listo o pendiente',
    readyOrPendingWipHelp:
      'El siguiente turno debería poder escanear esta lista rápido desde un teléfono o tablet.',
    fulfillmentWatch: {
      pack: 'Vigilancia de entrega',
      packHelp:
        'Pedidos de entrega que aún necesitan empaque o cierre antes de salir.',
      assign: 'Vigilancia de asignación',
      assignHelp: 'Entregas propias que todavía necesitan responsable.',
      pickup: 'Vigilancia de retiro',
      pickupHelp: 'Pedidos listos esperando que el cliente los retire.',
      all: 'Todas las notas de fulfillment',
      allHelp:
        'Vista rápida de handoff para el contexto de retiro y entrega de hoy.',
      remaining: 'pendiente',
    },
    addWip: 'Agregar WIP',
    recordMotion: 'Registrar lo que ya está en movimiento',
    shiftHandoff: 'Relevo de turno',
    updateCard: 'Actualizar la tarjeta principal de relevo',
    shiftNote: 'Nota de turno',
    addQuickNote: 'Agregar una nota rápida a la línea de tiempo',
    timeline: 'Línea de tiempo',
    recentActivity: 'Actividad reciente de relevo',
    addShiftNote: 'Agregar nota de turno',
    addingNote: 'Agregando nota…',
    saveWip: 'Guardar WIP',
    savingWip: 'Guardando WIP…',
    saveHandoff: 'Guardar relevo',
    savingHandoff: 'Guardando relevo…',
    fields: {
      productionDay: 'Día de producción',
      shift: 'Turno',
      wipType: 'Tipo de WIP',
      label: 'Etiqueta',
      quantity: 'Cantidad',
      unit: 'Unidad',
      stage: 'Etapa',
      notes: 'Notas',
      promise: 'Hora prometida',
      status: 'Estado',
      summary: 'Resumen',
      openItems: 'Puntos abiertos (uno por línea)',
      handoffNote: 'Nota de relevo',
      workerRole: 'Persona / rol',
      state: 'Estado',
      linkedItem: 'Ítem o producto vinculado',
      note: 'Nota',
    },
    placeholders: {
      wipLabel: 'Masa de croissant',
      wipNotes: 'Lo que debe saber el siguiente turno',
      noteAuthor: 'Amanecer',
      linkedItem: 'Bandeja mini dulce o rack 2 croissants',
      note: 'Bandejas listas en rack 1, dulces aún pendientes',
    },
    wipTypes: {
      base_dough: 'Masa base',
      prep: 'Prep',
      baked_items: 'Horneados',
      packed_items: 'Empaquetados',
      other: 'Otro',
    },
    termHint:
      '{{destinations}} y otras etiquetas ingresadas por usuarios se guardan exactamente como se escriben.',
  },
  setup: {
    workspace: 'Espacio de configuración',
    title: 'Organización liviana',
    description:
      'La configuración sigue apoyando el trabajo en vez de bloquearlo. Pedidos, proveedores, materias primas, recetas y memoria de precios se mantienen visibles sin convertir SKOSS en una gran oficina administrativa.',
    saved: {
      supplier:
        'Proveedor guardado. Sigue agregando estructura solo donde ayude al trabajo diario.',
      rawMaterial:
        'Materia prima guardada. El costeo futuro de recetas ya puede apoyarse en una base real de ingredientes.',
      price:
        'Precio de proveedor guardado. Las comparaciones históricas ya están disponibles para costos y compras futuras.',
      recipe:
        'Receta guardada. Los vínculos entre productos y materias primas ya están listos para costeo liviano e impresiones de producción futuras.',
      preferences: 'Preferencias del espacio guardadas.',
      user: 'Usuario guardado. La navegación por rol y el espacio inicial ya quedaron listos.',
      import: 'Importación CSV completada.',
    },
    calloutTitle: 'Mantén la configuración práctica.',
    calloutBody:
      'Estas listas deben ayudar a los operadores a trabajar más rápido, no forzar mantenimiento pesado de datos antes del primer uso.',
    settingsSplitTitle: 'Preferencias vs configuración',
    settingsSplitBody:
      'El comportamiento personal ahora vive en una superficie de preferencias más liviana, mientras la estructura del negocio sigue aquí en configuración.',
    settingsAreaTitle: 'La configuración sigue siendo compartida',
    settingsAreaBody:
      'Productos, proveedores, recetas, usuarios y costos siguen siendo estructura compartida del sistema.',
    preferencesAreaTitle: 'Las preferencias siguen siendo personales',
    preferencesAreaBody:
      'Idioma, apariencia y espacio inicial ahora pertenecen a quien inicia sesión, no a todo el negocio.',
    openPreferences: 'Abrir preferencias',
    roleShapingNote:
      'Este rol se aleja de configuración por defecto, así que esta página debe quedar como algo secundario en el trabajo diario.',
    adminReadinessTitle: 'Administración lista para operar',
    adminReadinessHelp:
      'Usa estos accesos rápidos para moverte entre áreas de configuración sin perder contexto.',
    sections: {
      businessSetup: 'Base del negocio',
      teamUsers: 'Equipo y usuarios',
      catalogData: 'Catálogo y datos',
      preferencesSystem: 'Preferencias y sistema',
      users: 'Usuarios',
      suppliers: 'Proveedores',
      rawMaterials: 'Materias primas',
      recipes: 'Recetas',
      costing: 'Costeo',
      priceHistory: 'Historial de precios',
      customers: 'Clientes',
      orders: 'Pedidos',
      imports: 'Importaciones',
    },
    groups: {
      business: {
        title: 'Base del negocio',
        description:
          'Mantén memoria de clientes, puesta en marcha e importaciones cerca de la captura de pedidos.',
      },
      team: {
        title: 'Equipo y usuarios',
        description:
          'Agrupa roles, enfoque de espacios y límites entre preferencias personales y ajustes compartidos.',
      },
      catalog: {
        title: 'Catálogo y costo operativo',
        description:
          'Reúne proveedores, insumos, recetas, visibilidad de costo y evidencia de precios en un mismo flujo.',
      },
      system: {
        title: 'Preferencias y comportamiento del sistema',
        description:
          'Separa defaults personales de la configuración compartida para mantener liviana la vista operativa.',
      },
    },
    import: {
      title: 'Importación CSV (ligera)',
      description:
        'Importa clientes, proveedores o materias primas con mapeo simple y vista previa corta.',
      customers: 'Importar clientes',
      customersHelp:
        'Trae memoria de clientes repetidos rápido. Se permiten campos faltantes.',
      suppliers: 'Importar proveedores',
      suppliersHelp:
        'Trae listas de proveedores tal como están y ajusta contactos después.',
      materials: 'Importar materias primas',
      materialsHelp:
        'Trae listas de insumos rápido y mantén flexibles los campos opcionales.',
      hint: 'Usa CSV UTF-8 con encabezados en la primera fila.',
      chooseFile: 'Archivo CSV',
      noFile: 'Ningún archivo seleccionado.',
      mapping: 'Mapear columnas a campos',
      preview: 'Vista previa de primeras filas',
      emptyPreview: 'No se encontraron filas de datos en este archivo.',
      confirm: 'Confirmar importación',
      result:
        'Importación de {{entity}} completada: {{imported}} importadas, {{skipped}} omitidas.',
      entityLabels: {
        customers: 'clientes',
        suppliers: 'proveedores',
        rawMaterials: 'materias primas',
      },
      samples: {
        customers: 'name,phone,email,address',
        suppliers: 'name,contact,notes',
        materials: 'name,category,defaultUnit,brand',
      },
      errors: {
        noColumns: 'No se encontraron columnas en este archivo CSV.',
        readFailed: 'No se pudo leer el archivo CSV. Intenta nuevamente.',
      },
    },
    customerMemoryTitle: 'Memoria de clientes',
    customerMemoryHelp:
      'Usa fichas de clientes guardados sin perder la captura de pedidos en modo borrador cuando falten datos.',
    customerMemoryEmpty:
      'Todavía no hay clientes guardados. Crea uno para acelerar pedidos repetidos.',
    operabilityChecklistTitle: 'Checklist de operabilidad admin',
    operabilityChecklistHelp:
      'Estos enlaces mantienen la configuración práctica desde el primer uso y no como demo.',
    operabilityChecklist: {
      customerOrderLink: 'Cliente -> pedido',
      customerOrderLinkHelp:
        'Crea o edita clientes y abre captura de pedido ya vinculada al cliente seleccionado.',
      supplierMaterialLink: 'Proveedor + materia prima -> memoria de precios',
      supplierMaterialLinkHelp:
        'Guarda proveedores e insumos y mantén evidencia de precios append-only para costeo.',
      recipeProductLink: 'Producto -> receta',
      recipeProductLinkHelp:
        'Crea recetas vinculadas al producto directo desde la lista de productos para mantener conectado costo y producción.',
      userWorkspaceLink: 'Usuario -> rol -> espacio',
      userWorkspaceLinkHelp:
        'Ajusta rol y espacio inicial en un solo lugar y revisa de inmediato el impacto en espacios visibles.',
    },
    appearance: 'Apariencia',
    appearanceHelp:
      'La apariencia debe seguir siendo fácil de alcanzar desde el menú de usuario, mientras configuración conserva el contexto más amplio del sistema.',
    presetWorkspaceTitle: 'Énfasis del espacio según preset',
    presetWorkspaceHelp:
      'Hoy el preset seleccionado reordena y destaca los espacios más relevantes sin ocultar los demás.',
    starterSuggestionsTitle: 'Sugerencias iniciales',
    starterSuggestionsHelp:
      'Son empujes prácticos, no configuración bloqueada.',
    activeSuppliers: 'Proveedores activos',
    activeSuppliersHelp:
      'Contactos prácticos listos para conversaciones de reposición.',
    rawMaterials: 'Materias primas',
    rawMaterialsHelp:
      'Estructura de ingredientes a la que el costeo futuro de recetas puede apuntar.',
    recordedPrices: 'Precios registrados',
    recordedPricesHelp:
      'Precios históricos de proveedores listos para comparaciones y lógica de costo más adelante.',
    recipes: 'Recetas',
    recipesHelp:
      'Fórmulas livianas que conectan productos con materias primas sin obligar a cada producto a entrar en un modelo completo de manufactura.',
    productsAndVariants: 'Productos y variantes',
    productsAndVariantsHelp:
      'Usa nombres prácticos que el equipo ya entienda en la operación.',
    managedFromOrders:
      'Los productos y variantes se mantienen desde la captura de pedidos y plantillas recurrentes.',
    openOrderCapture: 'Abrir captura de pedido',
    destinations: 'Destinos',
    destinationsHelp: 'Deben seguir siendo reconocibles para ventas y cocina.',
    destinationsManagedFromOrders:
      'Los destinos se vuelven reutilizables desde captura de pedidos y recurrencias.',
    recurringRhythms: 'Ritmos recurrentes',
    recurringRhythmsHelp:
      'El trabajo repetido debe seguir explícito y fácil de revisar.',
    managedFromRecurring:
      'Los ritmos recurrentes se gestionan en el espacio de pedidos recurrentes.',
    openRecurringCapture: 'Abrir captura recurrente',
    users: 'Usuarios',
    usersHelp:
      'Los roles visibles apoyan relevo y responsabilidad sin sumar complejidad administrativa pesada.',
    usersEmpty:
      'Aún no hay usuarios. Agrega al primer integrante para empezar con espacios según rol.',
    addUser: 'Agregar usuario',
    addUserHelp:
      'Mantén el alta corta: quién es, cómo entra y dónde debería empezar su trabajo.',
    editUser: 'Editar usuario',
    editUserHelp:
      'Ajusta rol, énfasis de navegación o estado activo sin crear una matriz grande de permisos.',
    operationalDataLayer: 'Capa de datos operativa',
    operationalDataLayerHelp:
      'Estos registros agregan la estructura justa para comparar proveedores, limpiar ingredientes, vincular recetas y preparar costos futuros sin forzar una suite completa de compras.',
    draftFirstFriendly: 'Amigable con borrador primero',
    suppliers: 'Proveedores',
    suppliersHelp:
      'Mantén el contacto y la nota operativa que el equipo realmente usa.',
    suppliersEmpty:
      'Aún no hay proveedores. Agrega uno para empezar a registrar evidencia real de compra.',
    noExtraContactYet: 'Todavía no hay otro dato de contacto.',
    addSupplier: 'Agregar proveedor',
    addSupplierHelp:
      'Lo bastante simple para capturarlo ahora y lo bastante útil para comparaciones de compra más adelante.',
    editSupplier: 'Editar proveedor',
    editSupplierHelp:
      'Actualiza la ficha sin borrar su memoria histórica de precios.',
    rawMaterialsSection: 'Materias primas',
    rawMaterialsSectionHelp:
      'Mantén el lenguaje de ingredientes práctico para que los costos futuros se apoyen en insumos reales de cocina.',
    rawMaterialsEmpty:
      'Aún no hay materias primas. Agrega una para vincular recetas y precios de proveedores.',
    addRawMaterial: 'Agregar materia prima',
    addRawMaterialHelp:
      'Mantén los valores por defecto livianos. El detalle de receta y costo puede crecer después desde esta base.',
    editRawMaterial: 'Editar materia prima',
    editRawMaterialHelp:
      'Ajusta nombres o unidades sin convertir esto en un proyecto rígido de catálogo.',
    recipeFoundationTitle: 'Base de receta / fórmula',
    recipeFoundationHelp:
      'Vincula productos o variantes con líneas prácticas de ingredientes para que el costo y las notas de producción imprimibles puedan crecer después sin sumar MRP ni descuento de inventario.',
    recipeListTitle: 'Vínculos de recetas',
    recipeListHelp:
      'Mantén las fórmulas compactas. Un producto puede seguir sin receta hasta que el equipo la necesite.',
    recipeEmpty:
      'Todavía no se agregó ninguna receta. Los productos pueden seguir vendiéndose y produciéndose sin una.',
    addRecipe: 'Agregar receta',
    addRecipeHelp:
      'Empieza con el producto, unas pocas líneas de ingredientes y contexto de lote opcional. El detalle fino puede venir después.',
    editRecipe: 'Editar receta',
    editRecipeHelp:
      'Ajusta líneas o notas sin convertir esto en una pantalla pesada de manufactura.',
    recipeLinesTitle: 'Líneas de ingredientes',
    recipeLinesHelp:
      'Deja las filas extra en blanco. SKOSS solo guarda las líneas que tienen materia prima, cantidad y unidad.',
    recipeYieldHelp:
      'El rendimiento de lote es opcional. Solo ayuda a explicar la escala y un costo aproximado por rendimiento cuando quieres usarlo.',
    recipeRemoveLineHelp:
      'Las líneas sin marcar siguen en la receta. Marca esto cuando quieras quitar una línea existente al guardar.',
    recipeCostingTitle: 'Costo estimado de materiales',
    recipeCostingHelp:
      'Esta es una lectura liviana de los últimos precios de proveedor. Si faltan datos del empaque o las unidades no coinciden, la estimación sigue siendo honesta y no adivina.',
    recipeCostStart:
      'Guarda o abre una receta para revisar su estimación actual de materiales.',
    recipeCostEmpty:
      'Esta receta todavía no tiene líneas de ingredientes, así que no hay nada para estimar.',
    recipeCostComplete:
      'Cada línea pudo estimarse con el último precio registrado del proveedor.',
    recipeCostIncomplete:
      'El costo estimado está incompleto. Algunas líneas todavía necesitan un precio utilizable o una unidad más clara.',
    recipeCostMissingPrice:
      'Todavía no hay un precio utilizable registrado para este material.',
    recipeCostMissingPackage:
      'El último precio no tiene cantidad o unidad de empaque, así que SKOSS todavía no puede normalizarlo.',
    recipeCostUnitMismatch:
      'La unidad del empaque más reciente no coincide lo suficiente con esta línea para normalizarla automáticamente.',
    costingSnapshotTitle: 'Vista de costos',
    costingSnapshotHelp:
      'Revisa qué ya es utilizable, qué está incompleto y qué productos todavía necesitan receta o evidencia de precio. Sigue siendo una vista operativa y solo estimada.',
    costingListTitle: 'Resumen por receta y producto',
    costingListHelp:
      'Usa filtros rápidos para enfocarte en lo totalmente costeado, lo parcial, lo que no tiene evidencia o lo que sigue sin receta.',
    costingDetailTitle: 'Detalle de costo',
    costingDetailHelp:
      'El detalle por línea se mantiene compacto, pero igual muestra la evidencia de proveedor detrás de cada estimación cuando existe.',
    costingNoRecipe: 'Todavía no hay una receta vinculada.',
    costingNoRecipeHelp:
      'Este artículo todavía necesita una receta vinculada antes de que SKOSS pueda estimar un costo de materiales.',
    costingEmpty: 'Todavía no hay elementos de costo disponibles.',
    costingEmptyForFilter:
      'Todavía no hay elementos que coincidan con este filtro de costo.',
    costingSummary: {
      fullyCosted: 'Totalmente costeado',
      fullyCostedHelp:
        'Cada línea de la receta pudo normalizarse desde evidencia utilizable de proveedor.',
      partiallyCosted: 'Parcialmente costeado',
      partiallyCostedHelp:
        'Algunas líneas ya tienen costo, pero al menos una todavía necesita evidencia más clara.',
      missingEvidence: 'Falta evidencia de costo',
      missingEvidenceHelp:
        'La receta existe, pero la evidencia de proveedor aún no alcanza para costear ninguna línea.',
      noRecipe: 'Sin receta',
      noRecipeHelp:
        'Productos o variantes todavía necesitan una receta vinculada antes de mostrar un costo.',
    },
    costingFilters: {
      all: 'Todo',
      fully_costed: 'Totalmente costeado',
      partially_costed: 'Parcial',
      missing_cost_evidence: 'Sin evidencia',
      no_recipe: 'Sin receta',
    },
    costingStatuses: {
      fully_costed: 'Totalmente costeado',
      partially_costed: 'Parcialmente costeado',
      missing_cost_evidence: 'Falta evidencia de costo',
      no_recipe: 'Sin receta',
    },
    costingStatusesHelp: {
      fully_costed:
        'La evidencia más reciente de proveedor cubre cada línea de la receta, así que esta estimación se puede leer de punta a punta.',
      partially_costed:
        'Al menos una línea es utilizable y al menos una todavía necesita precio o detalle de empaque más claro.',
      missing_cost_evidence:
        'Hay receta, pero todavía no puede normalizarse ninguna línea en una estimación utilizable.',
      no_recipe:
        'Este producto o variante todavía no tiene una receta vinculada, así que el costo todavía no está disponible.',
    },
    costingLineStatuses: {
      costed: 'OK',
      missing_price: 'Falta precio',
      missing_package: 'Faltan detalles del empaque',
      unit_mismatch: 'Unidad no coincide',
    },
    costingLineStatusesHelp: {
      missing_price:
        'Todavía no hay un precio registrado de proveedor que pueda usarse para este material.',
      missing_package:
        'Existe un precio de proveedor, pero todavía falta la cantidad o la unidad del empaque.',
      unit_mismatch:
        'La unidad del empaque del proveedor y la unidad de la receta no coinciden lo suficiente para normalizar honestamente.',
    },
    costingLabels: {
      latestRecipeEvidence: 'Última evidencia de receta',
      items: 'elementos',
      batch: 'Lote',
      unit: 'Unidad',
      batchCost: 'Costo estimado del lote',
      unitCost: 'Costo estimado por unidad',
      noBatchEstimate: 'Todavía no hay costo de lote',
      noYield: 'Falta rendimiento',
      missingPrice: 'sin precio',
      missingPackage: 'sin detalle de empaque',
      unitMismatch: 'unidad no coincide',
      lineContribution: 'Costo estimado de la línea:',
      sourceEvidence: 'Basado en',
      lastSeenPrice: 'Último precio conocido:',
    },
    supplierPriceMemory: 'Memoria de precios de proveedor',
    supplierPriceMemoryHelp:
      'Registra lo que realmente se pagó con el tiempo para que SKOSS pueda comparar proveedores y alimentar el costeo de recetas sin adivinar desde un único precio actual.',
    addSupplierPrice: 'Agregar precio de proveedor',
    addSupplierPriceHelp:
      'Captura primero proveedor, fecha y precio. El detalle del empaque puede seguir liviano y SKOSS normalizará tasas más adelante.',
    history: {
      title: 'Historial de precios',
      help: 'Las entradas son append-only. Usa los enlaces de proveedor y material para acotar la vista tipo cuaderno.',
      supplierFilter: 'Proveedor',
      materialFilter: 'Material',
      allEntries: 'Mostrando todas las entradas registradas.',
      empty: 'Todavía no hay entradas de precio para esta vista.',
    },
    nextStepsTitle: 'Lo que sigue siendo liviano a propósito',
    nextStepsBody:
      'Este espacio ahora cubre CRUD y vínculos operativos reales. La automatización de compras, descuento de inventario y contabilidad siguen fuera de alcance por diseño.',
    fields: {
      userDisplayName: 'Nombre del usuario',
      loginIdentifier: 'Identificador de acceso',
      password: 'Contraseña',
      passwordCreateHelp: 'Puedes usar una contraseña temporal y cambiarla después.',
      passwordEditHelp: 'Déjala en blanco para mantener la contraseña actual.',
      resetPassword: 'Forzar reinicio de contraseña',
      resetPasswordHelp: 'Reinicia este usuario con la contraseña temporal por defecto.',
      role: 'Rol / función',
      defaultWorkspace: 'Espacio predeterminado',
      userActive: 'Usuario activo',
      userActiveHelp:
        'Los usuarios inactivos quedan en historial pero dejan de aparecer en el acceso rápido.',
      supplierName: 'Nombre del proveedor',
      contact: 'Contacto',
      notes: 'Notas',
      activeSupplier: 'Proveedor activo',
      activeSupplierHelp:
        'Desactívalo cuando deba quedar en historial pero fuera de las opciones activas.',
      rawMaterialName: 'Nombre de la materia prima',
      category: 'Categoría',
      defaultUnit: 'Unidad por defecto',
      unitQuickHelp:
        'Sugerencias rápidas de unidad: g, kg, ml, l, unit, piece, dozen, eggs.',
      brand: 'Marca',
      activeRawMaterial: 'Materia prima activa',
      activeRawMaterialHelp:
        'Los materiales inactivos siguen disponibles en historial para precios pasados y trazas futuras de costo.',
      supplier: 'Proveedor',
      rawMaterial: 'Materia prima',
      product: 'Producto',
      variant: 'Variante',
      quantity: 'Cantidad',
      unit: 'Unidad',
      recipeTitle: 'Título de la receta',
      batchYieldQuantity: 'Cantidad de rendimiento del lote',
      batchYieldUnit: 'Unidad de rendimiento del lote',
      instructions: 'Instrucciones / notas',
      presentation: 'Presentación',
      packageQuantity: 'Cantidad del empaque',
      packageUnit: 'Unidad del empaque',
      packageOptionalHelp:
        'Cantidad y unidad del empaque son opcionales, pero completa ambas juntas si las incluyes.',
      price: 'Precio',
      date: 'Fecha',
      note: 'Nota',
      activeRecipe: 'Receta activa',
      activeRecipeHelp:
        'Desactívala cuando quieras mantener la fórmula en historial sin mostrarla como la actual.',
    },
    placeholders: {
      userDisplayName: 'Lucía',
      password: 'Mínimo 8 caracteres',
      contact: 'María · WhatsApp · teléfono',
      supplierNotes:
        'Ritmo de entrega, pedido mínimo, recordatorio de pago o nota de ruta',
      rawMaterialName: 'Harina panadera',
      category: 'Harina, lácteos, empaque',
      defaultUnit: 'kg',
      brand: 'Marca por defecto o preferida',
      rawMaterialNotes:
        'Fuerza, nota de sustitución o recordatorio de preparación',
      recipeTitle: 'Mezcla base pan de campo',
      batchYieldQuantity: '24',
      batchYieldUnit: 'pieces',
      recipeInstructions:
        'Método corto, nota de etapa o recordatorio de impresión',
      recipeLineQuantity: '2.5',
      recipeLineUnit: 'kg',
      recipeLineNote: 'Tamizar primero, reservar 5 %, cobertura opcional',
      presentation: 'Saco de 25 kg, bloque de 5 kg, bandeja',
      supplierBrand: 'Marca del proveedor o etiqueta específica del pack',
      packageQuantity: '25',
      packageUnit: 'kg, L, dozen, eggs',
      price: '30',
      priceNote:
        'Promo, compra de emergencia, cambio de ruta o nota de calidad',
    },
    actions: {
      edit: 'Editar',
      openCustomer: 'Abrir cliente',
      newOrder: 'Nuevo pedido',
      manageCustomers: 'Gestionar clientes',
      addCustomer: 'Agregar cliente',
      viewHistory: 'Ver historial',
      clearHistoryFilters: 'Limpiar filtros de historial',
      cancelEdit: 'Cancelar edición',
      viewCosting: 'Ver costo',
      addRecipe: 'Agregar receta',
      editRecipe: 'Editar receta',
      saveUser: 'Guardar usuario',
      updateUser: 'Actualizar usuario',
      saveSupplier: 'Guardar proveedor',
      updateSupplier: 'Actualizar proveedor',
      saveRawMaterial: 'Guardar materia prima',
      updateRawMaterial: 'Actualizar materia prima',
      importSuppliersCsv: 'Importar CSV de proveedores',
      importRawMaterialsCsv: 'Importar CSV de materias primas',
      saveSupplierPrice: 'Guardar precio de proveedor',
      saveRecipe: 'Guardar receta',
      updateRecipe: 'Actualizar receta',
      removeLine: 'Quitar línea',
    },
    labels: {
      activeUsers: 'activos',
      inactiveUsers: 'inactivos',
      rolesInUse: 'roles en uso',
      password: 'Estado de contraseña',
      passwordReady: 'lista',
      passwordNeedsReset: 'requiere reinicio',
      defaultWorkspace: 'Espacio predeterminado',
      visibleWorkspaces: 'Espacios visibles',
      defaultUnitSuffix: 'por defecto',
      latest: 'último',
      noDefaultUnit: 'Todavía sin unidad por defecto',
      noPackageDetails: 'Sin detalle de empaque registrado',
      priceEntries: 'entradas de precio',
    },
    recipeLabels: {
      linkedProducts: 'productos vinculados',
      lines: 'líneas',
      incomplete: 'incompleto',
      noLinesYet: 'todavía sin líneas',
      costed: 'costeado',
      productLevel: 'Usar solo producto',
      selectMaterialOptional: 'Selecciona materia prima si hace falta',
      latestPricesOnly: 'Solo últimos precios',
      linesCosted: 'líneas costeadas',
      approxPerYield: 'Aprox. por rendimiento:',
      estimatedLineCost: 'Costo estimado de línea:',
    },
  },

  printing: {
    browserFirstBadge: 'Impresión desde navegador primero',
    browserFirstHelp:
      'Abre esta vista en el dispositivo cercano al flujo en papel y luego usa el diálogo de impresión del navegador. El enrutamiento futuro de impresoras puede seguir modular.',
    labels: {
      artifact: 'Artefacto',
      purpose: 'Propósito',
      sourceWorkspace: 'Espacio de origen',
    },
    actions: {
      printNow: 'Imprimir ahora',
      orderTicket: 'Ticket de pedido',
      productionTicket: 'Ticket de producción / preparación',
      handoffSlip: 'Slip de WIP / relevo',
      simpleLabel: 'Etiqueta simple',
      backToOrder: 'Volver al pedido',
      backToProduction: 'Volver a producción',
      backToHandoff: 'Volver a relevo',
    },
    artifacts: {
      order_ticket: 'Ticket de pedido',
      production_ticket: 'Ticket de producción / preparación',
      handoff_slip: 'Slip de WIP / relevo',
      simple_label: 'Etiqueta simple',
    },
    purposes: {
      kitchen_execution: 'Ejecución de cocina',
      frontdesk_handoff: 'Handoff de mostrador',
      shift_handoff: 'Relevo de turno',
      item_identification: 'Identificación de ítem',
    },
    documents: {
      shared: {
        lines: 'Líneas',
        notes: 'Notas',
        wipSnapshot: 'Resumen de WIP',
        recentNotes: 'Notas recientes',
        handoffDay: 'Día de relevo',
        openItems: 'Pendientes',
        fulfillmentWatch: 'Seguimiento de cumplimiento',
        shiftSummary: 'Resumen de turno',
      },
      orderTicket: {
        title: 'Ticket de pedido',
        description:
          'Detalle compacto del pedido para cocina, empaque o relevo de mostrador sin todo el cromo de la app.',
      },
      productionTicket: {
        title: 'Ticket de producción / preparación',
        description:
          'Un resumen imprimible de demanda para el día de producción activo, con WIP y contexto de relevo cerca.',
      },
      handoffSlip: {
        title: 'Slip de WIP / relevo',
        description:
          'Un resumen breve en papel para pasar entre turnos con trabajo abierto, WIP y seguimiento de cumplimiento.',
      },
      simpleLabel: {
        title: 'Etiqueta simple',
        description:
          'Una etiqueta liviana pensada primero para impresión de navegador en bandejas, bolsas, cajas u otros puntos operativos de relevo.',
        badge: 'Etiqueta',
      },
    },
  },

  preferences: {
    workspace: 'Preferencias personales',
    title: 'Preferencias',
    description:
      'Mantén livianos los valores personales: idioma, apariencia y qué espacio debe recibir primero a esta persona.',
    saved: 'Preferencias personales guardadas.',
    currentUserTitle: 'Usuario actual',
    currentUserHelp:
      'Esta sesión sigue siendo liviana. La identidad moldea la atención primero, no una política pesada de seguridad.',
    defaultWorkspace: 'Espacio predeterminado',
    settingsBoundaryTitle: 'La configuración sigue compartida',
    settingsBoundaryBody:
      'La configuración del negocio sigue viviendo en Configuración. Preferencias solo moldea comportamiento personal y el primer enfoque.',
    switchUser: 'Cambiar usuario',
    formTitle: 'Valores personales',
    formHelp:
      'Estas elecciones siguen a la persona conectada para que los dispositivos compartidos sigan sintiéndose orientados por rol.',
    fields: {
      language: 'Idioma',
      theme: 'Apariencia',
      defaultWorkspace: 'Espacio predeterminado',
    },
    saveAction: 'Guardar preferencias',
  },
  login: {
    eyebrow: 'Ingreso de equipo',
    title: 'Ingresar a SKOSS',
    description:
      'SKOSS ahora usa acceso con contraseña y sesión ligera para equipos pequeños en dispositivos compartidos, sin complejidad IAM empresarial.',
    manualTitle: 'Acceder',
    manualHelp: 'Usa tu identificador y contraseña.',
    demoPasswordHint: 'Los usuarios demo comparten la contraseña temporal: skoss-demo',
    submit: 'Iniciar sesión',
    fields: {
      loginIdentifier: 'Identificador de acceso',
      password: 'Contraseña',
    },
  },


  onboarding: {
    intro: {
      eyebrow: 'Configuración guiada',
      title: 'Empieza a operar con la información mínima útil',
      body: 'SKOSS recopilará solo lo necesario para comenzar trabajo real. Puedes terminar secciones ahora, saltarlas para después y volver sin perder avance.',
      minimumTitle: 'Primero lo mínimo',
      minimumBody: 'Comienza con los registros que hacen útil la captura de pedidos y el trabajo diario.',
      resumeTitle: 'Reanuda después',
      resumeBody: 'Salir de la configuración no descarta el avance. La siguiente sección incompleta queda disponible.',
      skipTitle: 'Saltar no es completar',
      skipBody: 'Una sección saltada queda diferida intencionalmente y sigue visible en el resumen de configuración.',
      expandTitle: 'Crece desde el trabajo real',
      expandBody: 'Empieza con listas pequeñas y después afina clientes, productos, recetas y detalles de entrega.',
    },
    overview: {
      title: 'Resumen de configuración operativa',
      description: 'Estado administrativo de las secciones de configuración. Usa la configuración guiada para el primer recorrido; usa esta página después para revisar qué está listo, saltado o incompleto.',
      resumeWizard: 'Reanudar configuración guiada',
    },
    progress: {
      label: 'Avance de configuración',
      intro: 'Antes del capítulo 1',
      chapterOf: 'Capítulo {{current}} de {{total}}',
      steps: 'Capítulos de configuración',
      nextRecommended: 'Siguiente capítulo recomendado: {{chapter}}',
    },
    status: {
      current: 'Actual',
      not_started: 'No iniciado',
      in_progress: 'En progreso',
      ready: 'Listo',
      skipped: 'Saltado por ahora',
    },
    actions: {
      start: 'Empezar configuración',
      setupOverview: 'Ir al resumen de configuración',
      openWizardStep: 'Abrir paso',
      openSetup: 'Abrir página de configuración',
      configure: 'Configurar esta sección',
      configureBusiness: 'Revisar ajustes del negocio',
      configureTeam: 'Agregar o editar usuarios',
      reviewShifts: 'Revisar configuración de turnos',
      configureCustomers: 'Agregar clientes',
      configureProducts: 'Agregar productos',
      configureRecipes: 'Agregar recetas',
      reviewDelivery: 'Revisar configuración de entrega',
      createFirstOrder: 'Crear primer pedido',
      returnToOnboarding: 'Volver a onboarding',
      back: 'Atrás',
      saveContinue: 'Guardar y continuar',
      skip: 'Saltar por ahora',
      return: 'Volver',
      exit: 'Salir y reanudar después',
      beginOperating: 'Empezar a operar',
      resumeNext: 'Reanudar siguiente sección',
    },
    return: {
      title: 'Abierto desde onboarding',
      body: 'Después de guardar aquí, vuelve a la configuración guiada para continuar la secuencia de capítulos.',
    },
    chapters: {
      business: { title: 'Perfil del negocio', purpose: 'Confirma la identidad del negocio y preferencias básicas del espacio.' },
      team: { title: 'Equipo y roles', purpose: 'Agrega las personas que necesitan acceso y espacios de trabajo prácticos.' },
      shifts: { title: 'Turnos', purpose: 'Registra el ritmo de trabajo y expectativas de relevo cuando se conozcan.' },
      customers: { title: 'Clientes', purpose: 'Agrega al menos un cliente usable o difiere intencionalmente la lista.' },
      products: { title: 'Productos', purpose: 'Agrega al menos un producto activo para capturar pedidos.' },
      recipes: { title: 'Recetas', purpose: 'Agrega datos de recetas cuando producción esté lista, o difiérelos.' },
      delivery: { title: 'Entrega y destinos', purpose: 'Agrega información de retiro, entrega o destinos cuando existan patrones reales.' },
      orders: { title: 'Pedidos iniciales', purpose: 'Crea el primer pedido real para probar captura y trabajo posterior.' },
    },
    chapter: {
      focusTitle: 'Tarea actual',
      focus: {
        business: 'Revisa nombre del espacio, idioma, modo operativo y apariencia.',
        team: 'Crea o actualiza usuarios del equipo. Ya existe un propietario/admin desde la activación.',
        shifts: 'La configuración de turnos aún es ligera; usa este paso para decidir si se difiere.',
        customers: 'Agrega un cliente repetido real, o salta esto hasta que los registros de clientes sean útiles.',
        products: 'Agrega nombre y unidad de un producto activo básico. Variantes y costos pueden esperar.',
        recipes: 'Agrega recetas solo si la cocina está lista para mantenerlas.',
        delivery: 'Agrega destinos desde patrones reales de retiro o entrega, no desde suposiciones.',
        initialOrders: 'Crea un pedido real con la información disponible ahora.',
      },
    },
    metrics: {
      business: 'Espacio: {{value}}',
      team: '{{value}} usuarios activos',
      customers: '{{value}} clientes activos',
      products: '{{value}} productos activos',
      recipes: '{{value}} recetas activas',
      delivery: '{{value}} señales de entrega',
      shifts: '{{value}} registros de turno',
      initialOrders: '{{value}} pedidos reales',
    },
    limitations: {
      shifts: 'La configuración dedicada de turnos aún no está completamente modelada, así que la preparación se deriva de registros de turno existentes o de una decisión explícita de diferir.',
      delivery: 'La configuración de destinos aún es ligera, así que la preparación se deriva de destinos activos o detalles reales de cumplimiento en pedidos.',
    },
    summary: {
      eyebrow: 'Resumen de configuración',
      title: 'Preparación para iniciar',
      body: 'Las secciones listas provienen de datos reales. Las secciones saltadas están diferidas, no completadas.',
      readyShort: 'listas',
      launchTitle: 'Preparación mínima de inicio',
      launchHelp: 'Negocio, clientes, productos y pedidos iniciales deben estar listos o saltados intencionalmente antes de iniciar.',
      viable: 'Viable',
      needsDecisions: 'Faltan decisiones',
      skippedCount: 'Secciones saltadas: {{count}}',
      readySections: 'Secciones listas',
      skippedSections: 'Secciones saltadas',
      incompleteSections: 'Secciones incompletas',
      none: 'Ninguna',
    },
  },
  activity: {
    homeTitle: 'Actividad reciente',
    homeHelp: 'Una vista ligera de lo que cambió en los flujos clave.',
    timelineTitle: 'Actividad en la línea de tiempo',
    timelineHelp: 'Actualizaciones recientes que cambian la atención del turno.',
    customerTitle: 'Actividad del cliente',
    customerHelp: 'Actualizaciones recientes vinculadas a este cliente.',
    empty: 'Todavía no hay actividad registrada.',
  },
  units: {
    g: 'gramos',
    kg: 'kilogramos',
    ml: 'mililitros',
    l: 'litros',
    unit: 'unidad',
    piece: 'pieza',
    dozen: 'docena',
    eggs: 'huevos',
  },
  shifts: {
    night: 'Noche',
    morning: 'Mañana',
    afternoon: 'Tarde',
  },
  weekdays: {
    sun: 'Dom',
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mié',
    thu: 'Jue',
    fri: 'Vie',
    sat: 'Sáb',
  },
  status: {
    draft: 'Borrador',
    active: 'Activo',
    changed: 'Cambiado',
    cancelled: 'Cancelado',
    completed: 'Completado',
    pending: 'Pendiente',
    in_progress: 'En progreso',
    done: 'Hecho',
    standard: 'Estándar / sin definir',
    pickup: 'Retiro',
    own_delivery: 'Entrega propia',
    app_delivery: 'Entrega por app',
    manual: 'Manual',
    whatsapp: 'WhatsApp',
    phone: 'Teléfono',
    walk_in: 'Mostrador',
    generated: 'Generado',
    prepared: 'Preparado',
    shaped: 'Formado',
    baked: 'Horneado',
    ready: 'Listo',
    open: 'Abierto',
    ready_for_handoff: 'Listo para relevo',
    acknowledged: 'Confirmado',
    closed: 'Cerrado',
    info: 'Info',
    watch: 'Atención',
    blocked: 'Bloqueado',
  },
} as const;

export default es;
