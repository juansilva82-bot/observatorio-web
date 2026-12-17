/* Huella Verde · criterios por tipo de prestador.
   La cartilla de CORPOCALDAS (v1.0, 2025) está pensada para establecimientos con sede física
   (alojamientos, fincas, restaurantes). Para agencias, operadores y guías se proponen versiones
   adaptadas de las 30 preguntas, con los mismos seis módulos, pesos y escala, para que los
   puntajes sigan siendo comparables por módulo. Adaptación propuesta, para validar con CORPOCALDAS.
   Referentes: NTS-TS 003 (agencias de viajes), Ley 300 de 1996 (guías de turismo),
   Ley 1336 de 2009 (prevención de la ESCNNA), Ley 2232 de 2022 (plásticos de un solo uso). */
window.HV_PERFILES = {
  porTipo: {
    "Hotel": "aloj", "Posada": "aloj", "Finca turística": "aloj", "Alojamiento rural": "aloj",
    "Restaurante": "aloj", "Otra empresa privada": "aloj",
    "Agencia de viajes": "oper", "Operador turístico": "oper",
    "Guía de turismo": "guia"
  },
  nombres: { aloj: "Alojamientos y restaurantes", oper: "Agencias y operadores", guia: "Guías de turismo" },
  intro: {
    aloj: "Preguntas de la cartilla Huella Verde de CORPOCALDAS para establecimientos con sede: hoteles, posadas, fincas, alojamientos rurales y restaurantes.",
    oper: "Preguntas adaptadas para agencias de viajes y operadores: miden la huella de los recorridos, el transporte y los proveedores que usted contrata, además de su oficina.",
    guia: "Preguntas adaptadas para guías de turismo: miden cómo conduce al grupo en el territorio, su formación y su relación con la comunidad local."
  },

  /* ---------- Agencias de viajes y operadores turísticos ---------- */
  oper: {
    d: {
      A: "Agua en la oficina, en los recorridos y en los proveedores que usted contrata.",
      B: "Transporte de los recorridos: el principal origen de emisiones de un operador.",
      C: "Residuos que generan los recorridos, los refrigerios y la promoción.",
      D: "Cómo se visitan las áreas protegidas y los sitios naturales.",
      E: "Proveedores locales, guías y prestadores formales en sus paquetes.",
      F: "Responsable ambiental, certificación y conducta del viajero."
    },
    q: {
      A1: ["¿Llevan registro del consumo de agua de su oficina o sede?", "Si no tiene medidor propio, use las facturas del último año como línea base."],
      A2: ["¿Prefieren alojamientos y restaurantes aliados que ahorran agua y tratan sus vertimientos?", "Pida a sus aliados su resultado en la cartilla Huella Verde: es una forma sencilla de elegirlos."],
      A3: ["¿Sus recorridos evitan contaminar ríos, quebradas y nacimientos (sin lavar vehículos ni equipos en fuentes de agua y con baños adecuados en ruta)?", "Las fuentes de agua de alta montaña abastecen a los municipios de Caldas; un solo grupo puede afectarlas."],
      A4: ["¿Entregan al viajero agua potable para recargar en lugar de botellas desechables?", "Un dispensador en el vehículo y un termo en el kit de bienvenida eliminan decenas de botellas por salida."],
      A5: ["¿El personal explica al viajero cómo cuidar el agua en los sitios que visita?", "Una indicación breve al inicio del recorrido cambia el comportamiento del grupo."]
    ,
      B1: ["¿Llevan registro del combustible o de los kilómetros recorridos por los vehículos propios o contratados?", "Con el registro mensual se calcula la huella de carbono y se detectan rutas ineficientes."],
      B2: ["¿Planean rutas y ocupación para reducir kilómetros y evitar viajes con vehículos medio vacíos?", "Agrupar salidas y compartir transporte entre grupos baja costos y emisiones."],
      B3: ["¿Los vehículos tienen mantenimiento preventivo y la revisión técnico-mecánica y de gases al día?", "Un vehículo bien mantenido consume menos y contamina menos; además es una exigencia legal."],
      B4: ["¿Ofrecen alternativas de menor emisión, como caminatas, bicicleta, cable aéreo o vehículos eléctricos o híbridos?", "En Manizales el cable aéreo conecta varios atractivos y es parte de la experiencia."],
      B5: ["¿Miden la huella de carbono de sus paquetes o le explican al viajero cómo compensarla?", "Empiece por el transporte terrestre: es lo que usted controla directamente."]
    ,
      C1: ["¿Todo residuo generado en los recorridos regresa con el grupo («lo que entra, sale»)?", "Lleve bolsas para residuos en cada vehículo y en la mochila del guía."],
      C2: ["¿Eliminaron los plásticos de un solo uso en refrigerios, kits y material para el viajero?", "La Ley 2232 de 2022 reduce gradualmente los plásticos de un solo uso."],
      C3: ["¿Separan los residuos en la oficina y en los vehículos y los entregan a reciclaje?", "Tres recipientes bastan para empezar: aprovechables, orgánicos y no aprovechables."],
      C4: ["¿Usan promoción y documentos de viaje digitales o reutilizables en lugar de impresos desechables?", "Vouchers, itinerarios y mapas por mensaje reducen papel y costos."],
      C5: ["¿Informan al viajero antes de la salida cómo manejar sus residuos en los sitios visitados?", "Inclúyalo en el mensaje de confirmación de la reserva."]
    ,
      D1: ["¿Respetan la capacidad de carga, los horarios y las reglas de las áreas protegidas y sitios naturales que visitan?", "Consulte con Parques Nacionales y CORPOCALDAS los cupos y cierres antes de vender el paquete."],
      D2: ["¿Limitan el tamaño de los grupos y los mantienen en senderos autorizados?", "Grupos pequeños generan menos erosión y ruido, y mejoran la observación de fauna."],
      D3: ["¿Tienen una política escrita que prohíbe alimentar, tocar o perseguir fauna y comprar productos de fauna o flora silvestres?", "La tenencia o el comercio de fauna silvestre es delito en Colombia (Ley 599 de 2000, art. 328)."],
      D4: ["¿Destinan parte de sus ingresos o hacen alianzas para conservar o restaurar los sitios que visitan?", "Un aporte fijo por viajero a una reserva o a un programa de siembra es fácil de explicar y de verificar."],
      D5: ["¿Sus recorridos incluyen interpretación ambiental (aves, palma de cera, páramo, bosque de niebla)?", "La interpretación convierte el paisaje en experiencia y aumenta el valor del producto."]
    ,
      E1: ["¿Más del 50 % de sus proveedores (alojamiento, alimentación, transporte, guianza) son del departamento?", "Comprar local reduce traslados y deja el ingreso del turismo en el territorio."],
      E2: ["¿Contratan guías con tarjeta profesional y prestadores con Registro Nacional de Turismo vigente?", "Trabajar con prestadores formales protege al viajero y a su empresa."],
      E3: ["¿Evalúan a sus proveedores con criterios ambientales (cartilla Huella Verde, certificaciones o visitas)?", "Una lista de chequeo de una página por proveedor es suficiente para empezar."],
      E4: ["¿Sus paquetes incluyen experiencias con comunidades, artesanos o productores locales con pago justo?", "Acuerde el precio con la comunidad antes de venderlo y páguelo a tiempo."],
      E5: ["¿Informan al viajero los criterios de sostenibilidad de los servicios que le venden?", "El viajero informado elige mejor y valora más el producto."]
    ,
      F1: ["¿Existe un responsable designado, aunque sea informalmente, para los temas ambientales de la empresa?", "No tiene que ser un cargo exclusivo; lo importante es que alguien responda por el tema."],
      F2: ["¿La empresa ha gestionado o recibido una certificación de turismo sostenible (por ejemplo, NTS-TS 003 para agencias de viajes)?", "La norma técnica sectorial para agencias de viajes es la NTS-TS 003."],
      F3: ["¿Entregan al viajero un código de conducta que incluye la prevención de la explotación sexual de niños, niñas y adolescentes (Ley 1336 de 2009)?", "El código de conducta contra la ESCNNA es obligatorio para los prestadores turísticos."],
      F4: ["¿Existe un canal para que viajeros, comunidades o aliados reporten impactos ambientales negativos?", "Una encuesta de salida con una pregunta ambiental ya es un canal."],
      F5: ["¿La empresa tiene un plan ambiental con metas medibles a corto plazo?", "Ejemplo: cero botellas desechables en todos los recorridos en seis meses."]
    },
    plan: [
      { A: ["Incluya un termo o dispensador de agua en cada salida.", "Pida a sus alojamientos aliados su resultado en Huella Verde."],
        B: ["Registre cada mes los kilómetros o el combustible de los recorridos.", "Ponga al día la revisión técnico-mecánica de todos los vehículos."],
        C: ["Lleve bolsas de residuos en cada vehículo y aplique «lo que entra, sale».", "Retire pitillos, bolsas y envases desechables de los refrigerios."],
        D: ["Escriba una política de una página sobre fauna silvestre y entréguela a sus guías.", "Consulte los cupos y horarios de las áreas protegidas antes de vender."],
        E: ["Haga la lista de sus proveedores y marque cuáles son del departamento.", "Verifique la tarjeta profesional de sus guías y el RNT de sus proveedores."],
        F: ["Designe a una persona responsable de los temas ambientales.", "Entregue a cada viajero el código de conducta contra la ESCNNA."] },
      { A: ["Fije un criterio de agua en la selección de alojamientos aliados.", "Dé al viajero una indicación breve sobre cuidado del agua en cada recorrido."],
        B: ["Agrupe salidas para aumentar la ocupación de los vehículos.", "Incluya al menos un recorrido a pie, en bicicleta o en cable aéreo."],
        C: ["Pase vouchers e itinerarios a formato digital.", "Separe residuos en oficina y vehículos y entréguelos a reciclaje."],
        D: ["Limite el tamaño de los grupos según el sitio.", "Agregue interpretación ambiental en sus tres recorridos principales."],
        E: ["Lleve al 50 % los proveedores del departamento.", "Aplique una lista de chequeo ambiental a sus principales proveedores."],
        F: ["Elabore un plan ambiental de una página con tres metas.", "Agregue una pregunta ambiental a la encuesta de satisfacción."] },
      { A: ["Exija a todos sus aliados de alojamiento la cartilla Huella Verde diligenciada.", "Instale baños ecológicos o acuerdos de uso de baños en ruta."],
        B: ["Calcule la huella de carbono anual de sus recorridos.", "Pruebe un vehículo eléctrico o híbrido en una ruta urbana."],
        C: ["Logre cero plásticos de un solo uso en todos los paquetes.", "Entregue un kit reutilizable al viajero (termo, bolsa)."],
        D: ["Destine un aporte fijo por viajero a conservación o siembra.", "Forme a sus guías en avistamiento de aves o interpretación."],
        E: ["Incluya una experiencia comunitaria con pago justo en cada paquete.", "Publique los criterios de sostenibilidad de sus servicios."],
        F: ["Inicie la certificación NTS-TS 003.", "Publique un informe corto de resultados ambientales del año."] },
      { A: ["Publique indicadores de agua de su cadena de proveedores.", "Apoye un proyecto de protección de una fuente de agua visitada."],
        B: ["Compense con proyectos verificados la huella de sus recorridos.", "Ofrezca paquetes de baja emisión como producto destacado."],
        C: ["Declare sus recorridos «cero residuos» y verifíquelo.", "Diseñe con proveedores y comunidad un programa de economía circular."],
        D: ["Firme un acuerdo de conservación con una reserva o área protegida.", "Apoye monitoreo de fauna con la academia o ciencia ciudadana."],
        E: ["Formalice acuerdos de largo plazo con proveedores comunitarios.", "Publique una guía abierta de proveedores locales sostenibles."],
        F: ["Postúlese a premios de turismo sostenible.", "Acompañe a otros operadores de Caldas en su cartilla Huella Verde."] }
    ],
    alertas: [
      ["D", 2, 1, "Sin política sobre fauna silvestre: su tenencia o comercio es delito (Ley 599 de 2000, art. 328)."],
      ["B", 2, 0, "Vehículos sin revisión técnico-mecánica y de gases al día: es una exigencia legal para el transporte de pasajeros."],
      ["E", 1, 0, "Guías sin tarjeta profesional o proveedores sin Registro Nacional de Turismo: riesgo legal para la empresa y el viajero."],
      ["F", 2, 0, "Sin código de conducta contra la ESCNNA: es obligatorio para los prestadores turísticos (Ley 1336 de 2009)."]
    ]
  },

  /* ---------- Guías de turismo ---------- */
  guia: {
    d: {
      A: "Cuidado de ríos, quebradas y nacimientos durante los recorridos.",
      B: "Transporte para llegar al territorio y equipos que usa el guía.",
      C: "Residuos del grupo en senderos y sitios visitados.",
      D: "Conducta del grupo frente a la fauna, la flora y las áreas protegidas.",
      E: "Economía local: a quién compra el grupo y qué se le recomienda.",
      F: "Formación, formalización y conducta profesional del guía."
    },
    q: {
      A1: ["¿Planea paradas y baños en ruta para que nadie haga sus necesidades cerca de ríos, quebradas o nacimientos?", "La regla básica es alejarse al menos 60 metros de cualquier fuente de agua."],
      A2: ["¿Lleva y promueve en el grupo recipientes recargables de agua en lugar de botellas desechables?", "Pídalo en el mensaje previo a la salida: casi todos los viajeros lo aceptan."],
      A3: ["¿Evita que el grupo lave utensilios o use jabones y bloqueadores dentro de fuentes de agua?", "Jabones y bloqueadores afectan la vida acuática aun en pequeñas cantidades."],
      A4: ["¿Explica al grupo de dónde viene el agua del lugar (páramo, bosque de niebla, cuencas)?", "En Caldas el páramo y el bosque de niebla abastecen de agua a los municipios: es una historia que el viajero recuerda."],
      A5: ["¿Reporta a la autoridad ambiental la contaminación o los daños a fuentes de agua que observa en ruta?", "Puede reportar a CORPOCALDAS; guarde foto, lugar y fecha."]
    ,
      B1: ["¿Promueve que el grupo llegue en transporte colectivo o compartido al punto de inicio?", "Un solo vehículo para todo el grupo reduce emisiones y facilita el parqueo en zonas rurales."],
      B2: ["¿Ofrece recorridos a pie, en bicicleta o en transporte público cuando es posible?", "Muchos atractivos urbanos y periurbanos de Caldas se pueden recorrer a pie o en cable aéreo."],
      B3: ["Si usa vehículo propio, ¿lo mantiene en buen estado y con la revisión técnico-mecánica al día?", "Si no usa vehículo propio, responda 2: no genera esa emisión."],
      B4: ["¿Usa linternas, radios y equipos recargables en lugar de pilas desechables?", "Las pilas desechables son residuos peligrosos y no deben quedar en la basura común."],
      B5: ["¿Le explica al grupo cómo reducir o compensar la huella de carbono de su viaje?", "Una recomendación concreta (siembra, transporte colectivo) es suficiente."]
    ,
      C1: ["¿Aplica y exige al grupo «lo que entra, sale»: todo residuo regresa con el grupo?", "Lleve siempre bolsas para residuos en su equipo de guía."],
      C2: ["¿Recoge con el grupo la basura que encuentra en el sendero?", "Recoger un poco de basura en cada salida enseña con el ejemplo."],
      C3: ["¿Evita entregar refrigerios o materiales con plásticos de un solo uso?", "La Ley 2232 de 2022 reduce gradualmente los plásticos de un solo uso."],
      C4: ["¿Separa los residuos del recorrido y los entrega a reciclaje al regresar?", "Separe al menos en aprovechables y no aprovechables."],
      C5: ["¿Explica antes de salir las reglas de manejo de residuos del lugar?", "Las reglas dichas al inicio se cumplen mejor que las recordadas al final."]
    ,
      D1: ["¿Mantiene al grupo en senderos autorizados y respeta los cierres y horarios de las áreas protegidas?", "Consulte antes de cada salida los cierres de Parques Nacionales y el nivel de alerta del volcán."],
      D2: ["¿Ajusta el tamaño del grupo a lo que el sitio permite?", "Grupos pequeños ven más fauna y dejan menos huella."],
      D3: ["¿Prohíbe al grupo alimentar, tocar, perseguir o capturar fauna, y extraer plantas, semillas o rocas?", "La tenencia o el comercio de fauna silvestre es delito en Colombia (Ley 599 de 2000, art. 328)."],
      D4: ["¿Participa en monitoreo de fauna (conteos de aves, ciencia ciudadana) o en jornadas de siembra y limpieza?", "Los conteos de aves y plataformas de ciencia ciudadana reciben registros de guías locales."],
      D5: ["¿Sus recorridos incluyen interpretación de la biodiversidad (aves, palma de cera, páramo, bosque de niebla)?", "Caldas tiene más de 900 especies de aves: la interpretación es su mayor valor agregado."]
    ,
      E1: ["¿Lleva al grupo a comprar a productores, artesanos y restaurantes locales?", "Cada compra local deja el ingreso del turismo en la comunidad."],
      E2: ["Cuando organiza el servicio, ¿contrata transporte y alimentación con proveedores locales?", "Prefiera prestadores con Registro Nacional de Turismo."],
      E3: ["¿Usa equipos durables, reparables o de segunda mano en lugar de desechables?", "Un buen equipo dura años y reduce residuos."],
      E4: ["¿Desaconseja comprar productos hechos con fauna o flora silvestre y explica por qué?", "Plumas, pieles, palma de cera o musgo en recuerdos alimentan el tráfico ilegal."],
      E5: ["¿Integra en el recorrido saberes locales contados por sus protagonistas (caficultores, campesinos, comunidades)?", "Pague a quien comparte su saber; es parte del valor de la experiencia."]
    ,
      F1: ["¿Tiene vigentes la tarjeta profesional de guía de turismo y el Registro Nacional de Turismo?", "Son requisitos para ejercer la guianza en Colombia (Ley 300 de 1996)."],
      F2: ["¿Se ha capacitado en el último año en interpretación ambiental, primeros auxilios o normas técnicas de guianza?", "El SENA, las universidades y CORPOCALDAS ofrecen formación para guías."],
      F3: ["¿Entrega al grupo un código de conducta que incluye la prevención de la explotación sexual de niños, niñas y adolescentes?", "El código de conducta contra la ESCNNA es obligatorio para los prestadores turísticos (Ley 1336 de 2009)."],
      F4: ["¿Tiene un canal para que viajeros o comunidades le reporten impactos o quejas?", "Un formulario corto o un número de contacto en la despedida es suficiente."],
      F5: ["¿Tiene metas propias de mejora ambiental, como cero residuos en ruta o más recorridos con interpretación?", "Escriba dos metas para los próximos seis meses y revíselas cada mes."]
    },
    plan: [
      { A: ["Defina las paradas y baños de cada ruta lejos de fuentes de agua.", "Pida a cada viajero llevar su recipiente recargable."],
        B: ["Proponga transporte compartido para llegar al punto de inicio.", "Cambie a linternas y radios recargables."],
        C: ["Lleve bolsas de residuos en cada salida y aplique «lo que entra, sale».", "Explique las reglas de residuos antes de empezar."],
        D: ["Diga al grupo, al inicio, que no se alimenta ni se toca la fauna.", "Revise los cierres de las áreas protegidas antes de cada salida."],
        E: ["Incluya una parada en un productor o artesano local.", "Explique por qué no comprar recuerdos de fauna o flora silvestre."],
        F: ["Ponga al día su tarjeta profesional y su RNT.", "Entregue al grupo el código de conducta contra la ESCNNA."] },
      { A: ["Explique en cada recorrido de dónde viene el agua del lugar.", "Evite jabones y bloqueadores dentro de fuentes de agua."],
        B: ["Ofrezca al menos un recorrido a pie, en bicicleta o en cable aéreo.", "Ponga al día la revisión de su vehículo, si lo usa."],
        C: ["Separe los residuos del recorrido y llévelos a reciclaje.", "Recoja con el grupo la basura que encuentre en el sendero."],
        D: ["Ajuste el tamaño de sus grupos a lo que cada sitio permite.", "Agregue interpretación de aves o palma de cera en su recorrido principal."],
        E: ["Contrate transporte y alimentación con proveedores locales.", "Invite a un caficultor o campesino a contar su historia, con pago."],
        F: ["Tome un curso de interpretación ambiental o primeros auxilios.", "Escriba dos metas ambientales para los próximos seis meses."] },
      { A: ["Reporte a CORPOCALDAS los daños a fuentes de agua que observe.", "Diseñe un recorrido temático sobre el agua."],
        B: ["Explique al grupo cómo compensar la huella de su viaje.", "Coordine con otros guías transporte compartido en temporada alta."],
        C: ["Logre cero plásticos de un solo uso en sus refrigerios.", "Organice una jornada de limpieza de sendero al año."],
        D: ["Registre sus avistamientos en plataformas de ciencia ciudadana.", "Participe en una jornada de siembra o restauración."],
        E: ["Arme una red de proveedores locales para sus recorridos.", "Cambie equipos desechables por durables o reparables."],
        F: ["Habilite un canal de quejas y sugerencias para viajeros.", "Comparta su cartilla Huella Verde con la agencia que lo contrata."] },
      { A: ["Apoye un proyecto de protección de una fuente de agua de su ruta.", "Forme a otros guías en buenas prácticas de agua."],
        B: ["Ofrezca recorridos de baja emisión como producto destacado.", "Mida la huella de sus salidas durante un año."],
        C: ["Declare sus recorridos «cero residuos» y documente el resultado.", "Lidere una campaña de residuos con la comunidad del sitio."],
        D: ["Aporte datos de fauna a la academia o al Observatorio.", "Lidere un programa de educación ambiental con escuelas locales."],
        E: ["Formalice acuerdos de pago justo con las familias que visita.", "Publique una guía de proveedores locales para viajeros."],
        F: ["Sea mentor de guías jóvenes de su municipio.", "Postúlese a reconocimientos de guianza sostenible."] }
    ],
    alertas: [
      ["F", 0, 0, "Sin tarjeta profesional o RNT vigentes: son requisitos para ejercer la guianza (Ley 300 de 1996)."],
      ["D", 2, 1, "Sin regla clara sobre fauna y flora silvestre: su tenencia o comercio es delito (Ley 599 de 2000, art. 328)."],
      ["F", 2, 0, "Sin código de conducta contra la ESCNNA: es obligatorio para los prestadores turísticos (Ley 1336 de 2009)."]
    ]
  }
};
