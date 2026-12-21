import type { ServiceZone } from '../types/site';

export const SERVICE_ZONES: ServiceZone[] = [
  {
    slug: 'galapagar',
    name: 'Galapagar',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28260',
    travelNote: 'Base operativa · desplazamiento gratuito',
    seoTitle: 'Reparación de ordenadores y soporte informático en Galapagar | ID Sierra',
    seoDescription:
      'Servicio técnico informático en Galapagar (28260): reparación de ordenadores y portátiles, redes Wi-Fi, mantenimiento para empresas y soporte a domicilio sin coste de desplazamiento.',
    h1: 'Reparación de ordenadores y soporte informático en Galapagar',
    summary:
      'Nuestra base está en Calle Ónice, 24 (Galapagar), lo que nos permite dar la respuesta más rápida a vecinos, urbanizaciones y negocios del municipio.',
    localContext:
      'Atendemos tanto el casco urbano como urbanizaciones amplias (Parquelagos, La Navata, El Guijo, Colonia España), donde los muros gruesos y varias plantas suelen provocar cortes de Wi-Fi y problemas de teletrabajo.',
    accessRoute: 'Base directa en Galapagar (M-505 / M-510)',
    responseEstimate: 'Mismo día o < 24 h laborables',
    homeTip:
      'Revisión a domicilio de portátiles lentos, ampliación a SSD, eliminación de virus y mejora de Wi-Fi en casa sin cobrar desplazamiento.',
    businessTip:
      'Igualas de mantenimiento para comercios, clínicas y gestorías locales con supervisión de copias de seguridad y atención 7 días.',
    commonNeeds: [
      'Reparación urgente de portátiles y PC de sobremesa a domicilio',
      'Cobertura Wi-Fi estable y cableado Ethernet para chalets y teletrabajo',
      'Mantenimiento informático para comercios, clínicas y gestorías locales',
      'Sustitución de disco duro por SSD y limpieza de virus sin perder datos',
    ],
    targetKeywords: [
      'reparación de ordenadores Galapagar',
      'informático a domicilio Galapagar',
      'mantenimiento informático Galapagar',
      'tienda de informática Galapagar',
    ],
    localFaq: [
      {
        question: '¿Cuánto tardáis en acudir a un domicilio en Galapagar o La Navata?',
        answer:
          'Al estar ubicados en Galapagar, podemos valorar tu incidencia al instante por teléfono o remoto y coordinar visita presencial en el mismo día o en menos de 24 h sin cobrar desplazamiento.',
      },
      {
        question: '¿Se puede reparar un portátil lento sin perder fotos ni programas?',
        answer:
          'Sí. Clonamos tu disco actual a una unidad SSD o hacemos copia de seguridad cifrada antes de intervenir para que conserves tus carpetas, correos y certificados.',
      },
    ],
    includedTowns: ['Galapagar centro', 'La Navata', 'Parquelagos', 'Colmenarejo'],
    nearbyZoneSlugs: ['collado-villalba', 'torrelodones', 'el-escorial-san-lorenzo'],
    relatedArticleSlugs: [
      'cuando-cambiar-disco-duro-por-ssd-nvme',
      'mejorar-cobertura-wifi-chalets-oficinas-sierra',
    ],
  },
  {
    slug: 'el-escorial-san-lorenzo',
    name: 'El Escorial y San Lorenzo',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28280 · 28200',
    travelNote: 'Cobertura habitual sin sobrecoste',
    seoTitle: 'Reparar ordenador en El Escorial y San Lorenzo | Servicio técnico ID Sierra',
    seoDescription:
      '¿Necesitas reparar tu ordenador en El Escorial o San Lorenzo de El Escorial? Asistencia técnica a domicilio sin sobrecoste, ampliación SSD, redes Wi-Fi y mantenimiento para empresas.',
    h1: 'Reparar ordenador y soporte técnico en El Escorial y San Lorenzo',
    summary:
      'Soporte informático directo para viviendas, despachos, hostelería y comercios en ambos municipios y Las Zorreras.',
    localContext:
      'Las edificaciones históricas de piedra en San Lorenzo y los chalets de El Escorial presentan una fuerte atenuación de señal Wi-Fi entre plantas. Además, muchos clientes evitan bajar a Madrid combinando nuestra asistencia remota en el día con desplazamientos rápidos por la M-505.',
    accessRoute: '15 min desde Galapagar por M-505',
    responseEstimate: 'Remoto en el día · visita < 24 h',
    homeTip:
      'Reparación de ordenadores Windows y Mac que no encienden, cambio a disco SSD, limpieza térmica y redes Wi-Fi para casas de piedra o chalets.',
    businessTip:
      'Mantenimiento para hoteles, restaurantes, despachos y comercios de San Lorenzo y El Escorial: TPV, Wi-Fi de clientes y copias en la nube.',
    commonNeeds: [
      'Reparación de ordenadores y portátiles en El Escorial y San Lorenzo',
      'Redes Wi-Fi profesionales para casas de piedra, comercios y hostelería',
      'Ampliación de SSD y RAM sin perder documentos ni certificados digitales',
      'Respaldo seguro en la nube y recuperación de datos',
    ],
    targetKeywords: [
      'reparar ordenador El Escorial',
      'reparación de ordenadores El Escorial',
      'informático San Lorenzo de El Escorial',
      'técnico informático El Escorial a domicilio',
    ],
    localFaq: [
      {
        question: '¿Dais servicio para reparar un ordenador tanto en El Escorial como en San Lorenzo?',
        answer:
          'Sí. Cubrimos el casco de El Escorial, Las Zorreras, Los Arroyos, San Lorenzo de El Escorial y municipios vecinos como Valdemorillo con cita programada o asistencia remota inmediata.',
      },
      {
        question: '¿Cuánto cuesta diagnosticar un ordenador en El Escorial?',
        answer:
          'Valoramos primero el síntoma por teléfono sin compromiso. Si requiere intervención presencial, te indicamos el presupuesto claro antes de cambiar cualquier componente.',
      },
      {
        question: '¿Por qué mi Wi-Fi no llega bien a la planta de arriba en casas de piedra?',
        answer:
          'Los muros de granito y piedra atenúan notablemente la señal de 5 GHz. La solución estable consiste en llevar cable Ethernet por canalización existente o instalar puntos de acceso bien distribuidos.',
      },
    ],
    includedTowns: ['El Escorial', 'San Lorenzo de El Escorial', 'Las Zorreras', 'Valdemorillo'],
    nearbyZoneSlugs: ['galapagar', 'moralzarzal-alpedrete-guadarrama', 'collado-villalba'],
    relatedArticleSlugs: [
      'solucionar-ordenador-no-enciende-windows',
      'mejorar-cobertura-wifi-chalets-oficinas-sierra',
    ],
  },
  {
    slug: 'collado-villalba',
    name: 'Collado Villalba',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28400',
    travelNote: 'Desplazamiento gratuito desde Galapagar',
    seoTitle: 'Reparación de ordenadores en Collado Villalba | Soporte IT | ID Sierra',
    seoDescription:
      'Reparación de portátiles y PC, cableado estructurado e igualas de mantenimiento informático en Collado Villalba (28400) para empresas, Polígono P-29 y particulares.',
    h1: 'Reparación de ordenadores y soporte informático en Collado Villalba',
    summary:
      'Cobertura directa para el tejido comercial, despachos, el Polígono P-29 y viviendas de Collado Villalba.',
    localContext:
      'Collado Villalba concentra la mayor actividad empresarial y comercial de la comarca. Aquí predominan las incidencias de red local, servidores, copias de seguridad 3-2-1, TPV de comercios y asistencia prioritaria para puestos de trabajo.',
    accessRoute: '10 – 15 min por M-510 / A-6',
    responseEstimate: 'Mismo día en urgencias de empresa',
    homeTip:
      'Arreglo de portátiles, ampliación de memoria y SSD, formateo seguro y configuración de impresoras en Villalba Estación y Los Negrales.',
    businessTip:
      'Igualas de mantenimiento IT, cableado Cat6 y soporte 7 días para oficinas, clínicas y naves del Polígono P-29.',
    commonNeeds: [
      'Igualas de mantenimiento informático para pymes y naves del P-29',
      'Cableado estructurado, armarios rack y redes Wi-Fi profesionales',
      'Reparación rápida de ordenadores de oficina y portátiles de trabajo',
      'Copias de seguridad automatizadas y migración a la nube',
    ],
    targetKeywords: [
      'reparación de ordenadores Villalba',
      'técnico informático Collado Villalba',
      'mantenimiento informático Villalba',
      'arreglar portátil Collado Villalba',
    ],
    localFaq: [
      {
        question: '¿Atendéis urgencias de empresas en Collado Villalba en fin de semana?',
        answer:
          'Sí. Disponemos de soporte prioritario los 7 días de la semana según necesidad para comercios, clínicas y empresas de Collado Villalba.',
      },
      {
        question: '¿Podéis reorganizar el armario rack y cableado de nuestra oficina en el P-29?',
        answer:
          'Sí. Auditamos las tomas actuales, etiquetamos y peinamos el cableado Ethernet e instalamos switches o puntos de acceso Wi-Fi profesionales sin interrumpir tu jornada.',
      },
    ],
    includedTowns: ['Collado Villalba', 'Polígono P-29', 'Villalba Estación', 'Los Negrales'],
    nearbyZoneSlugs: ['galapagar', 'torrelodones', 'moralzarzal-alpedrete-guadarrama'],
    relatedArticleSlugs: [
      'regla-copias-seguridad-3-2-1-pymes',
      'cuando-cambiar-disco-duro-por-ssd-nvme',
    ],
  },
  {
    slug: 'torrelodones',
    name: 'Torrelodones',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28250',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Informático a domicilio y reparación de ordenadores en Torrelodones | ID Sierra',
    seoDescription:
      'Reparación de ordenadores, redes Wi-Fi para chalets y soporte informático en Torrelodones (28250). Asistencia presencial sin desplazamiento y soporte remoto.',
    h1: 'Informático a domicilio y reparación de ordenadores en Torrelodones',
    summary:
      'Asistencia técnica en el casco urbano, Torrelodones Colonia y urbanizaciones residenciales junto a la A-6.',
    localContext:
      'Muchos clientes en Torrelodones teletrabajan desde viviendas de dos o tres plantas (Los Peñascales, Los Robles, La Berzosilla) y requieren fibra optimizada, puntos de acceso cableados, VPN corporativa y soporte ágil.',
    accessRoute: '12 min por M-519 / A-6',
    responseEstimate: 'Mismo día o < 24 h',
    homeTip:
      'Redes Wi-Fi Mesh cableadas para chalets, puestos de teletrabajo ergonómicos, reparación de PC y Mac y copias de seguridad domésticas.',
    businessTip:
      'Asistencia técnica para despachos profesionales, clínicas y comercios locales de Torrelodones y Hoyo de Manzanares.',
    commonNeeds: [
      'Eliminación de zonas sin Wi-Fi en viviendas grandes y despachos',
      'Configuración de VPN, impresoras en red y puestos de teletrabajo',
      'Reparación de ordenadores Windows y Mac a domicilio',
      'Asesoramiento y suministro de equipos nuevos listos para usar',
    ],
    targetKeywords: [
      'reparación de ordenadores Torrelodones',
      'informático a domicilio Torrelodones',
      'instalar Wi-Fi chalet Torrelodones',
      'soporte informático Torrelodones',
    ],
    localFaq: [
      {
        question: '¿Solucionáis problemas de señal Wi-Fi entre plantas en chalets?',
        answer:
          'Sí. Revisamos las canalizaciones existentes para llevar cable Ethernet si es viable o desplegar una red Mesh estable sin depender de repetidores de enchufe.',
      },
      {
        question: '¿Ayudáis con portátiles de empresa y VPN para teletrabajar?',
        answer:
          'Sí. Configuramos VPN seguras, monitores externos, bases USB-C, impresoras de red y optimización de videollamadas.',
      },
    ],
    includedTowns: ['Torrelodones pueblo', 'La Colonia', 'Los Peñascales', 'Hoyo de Manzanares'],
    nearbyZoneSlugs: ['galapagar', 'las-rozas-majadahonda', 'collado-villalba'],
    relatedArticleSlugs: [
      'mejorar-cobertura-wifi-chalets-oficinas-sierra',
      'mantenimiento-termico-portatil-sobrecalentamiento',
    ],
  },
  {
    slug: 'las-rozas-majadahonda',
    name: 'Las Rozas y Majadahonda',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28230 – 28232 · 28220',
    travelNote: 'Atención a empresas y domicilios',
    seoTitle: 'Mantenimiento y reparación de ordenadores en Las Rozas y Majadahonda | ID Sierra',
    seoDescription:
      'Soporte informático, redes empresariales, nube y reparación de ordenadores en Las Rozas y Majadahonda. Atención presencial y remota para pymes y particulares.',
    h1: 'Mantenimiento informático y reparación en Las Rozas y Majadahonda',
    summary:
      'Servicio técnico ágil para el corredor empresarial de la A-6, centros de negocios y urbanizaciones.',
    localContext:
      'Ideal para pymes, clínicas y autónomos de Las Rozas (Europolis, Parque Empresarial) y Majadahonda que buscan un técnico de confianza cercano, sin tiempos de espera de grandes subcontratas.',
    accessRoute: '18 – 22 min por A-6 / M-50',
    responseEstimate: 'Remoto < 2 h · visita concertada',
    homeTip:
      'Reparación y ampliación de portátiles, migración a equipo nuevo y solución de problemas de red Wi-Fi en viviendas.',
    businessTip:
      'Contratos de mantenimiento IT, correo corporativo, seguridad frente a phishing/ransomware y cableado de oficinas.',
    commonNeeds: [
      'Contratos de mantenimiento IT y soporte prioritario para pymes',
      'Migración de correo corporativo, Microsoft 365 y backups cifrados',
      'Suministro y puesta en marcha de equipos profesionales',
      'Cableado estructurado y redes Wi-Fi para oficinas y clínicas',
    ],
    targetKeywords: [
      'mantenimiento informático Las Rozas',
      'reparación de ordenadores Las Rozas',
      'soporte informático Majadahonda',
      'informático empresas A-6',
    ],
    localFaq: [
      {
        question: '¿Cómo funcionáis para dar soporte diario a oficinas en Las Rozas o Majadahonda?',
        answer:
          'Combinamos resolución remota inmediata para el día a día con visitas presenciales programadas o urgentes en el mismo día por el corredor de la A-6.',
      },
      {
        question: '¿Realizáis renovación de varios equipos para pequeñas oficinas?',
        answer:
          'Sí. Asesoramos en la compra, configuramos cuentas, seguridad y migración de datos para entregar los puestos listos para trabajar.',
      },
    ],
    includedTowns: ['Las Rozas', 'Las Matas', 'Europolis', 'Majadahonda'],
    nearbyZoneSlugs: ['torrelodones', 'madrid', 'galapagar'],
    relatedArticleSlugs: [
      'detectar-phishing-facturas-falsas-pymes',
      'regla-copias-seguridad-3-2-1-pymes',
    ],
  },
  {
    slug: 'madrid',
    name: 'Madrid (Eje Norte y A-6)',
    region: 'Madrid Capital · Eje Norte / A-6',
    postalCodes: '28023 · 28034 · 28035 · 28049 · 28050',
    travelNote: 'Remoto en toda la ciudad · presencial norte/A-6',
    seoTitle: 'Soporte informático y reparación de ordenadores en Madrid Norte y A-6 | ID Sierra',
    seoDescription:
      'Soporte informático para empresas y particulares en Madrid (Moncloa-Aravaca, Fuencarral, Las Tablas, Sanchinarro, Mirasierra y Tetuán). Asistencia remota rápida y visita concertada.',
    h1: 'Soporte informático y mantenimiento en Madrid (corredor Norte y A-6)',
    summary:
      'Atención ágil para pymes, despachos y particulares de Madrid conectados con nuestros ejes A-6 y M-607, con soporte remoto inmediato en toda la capital.',
    localContext:
      'En lugar de competir como un macro-taller impersonal del centro, atendemos con trato directo a empresas y teletrabajadores de Moncloa-Aravaca, Puerta de Hierro, Mirasierra, Barrio del Pilar, Las Tablas, Sanchinarro, Chamartín y Chamberí, evitando atascos con soporte remoto prioritario.',
    accessRoute: 'Acceso directo por A-6 y M-607 (20 – 30 min)',
    responseEstimate: 'Remoto inmediato · visita programada',
    homeTip:
      'Asistencia remota rápida para virus, lentitud, correo y Windows, y visita concertada para redes Wi-Fi o entrega de equipos configurados.',
    businessTip:
      'Mantenimiento IT cercano para pymes, estudios y asesorías del norte de Madrid: backups 3-2-1, ciberseguridad y cableado estructurado.',
    commonNeeds: [
      'Mantenimiento informático recurrente para oficinas en Madrid Norte y A-6',
      'Soporte técnico remoto inmediato sin esperar turnos de call center',
      'Optimización de Wi-Fi, VPN y seguridad para equipos de teletrabajo',
      'Copias de seguridad automáticas y migración de correo profesional',
    ],
    targetKeywords: [
      'soporte informático Madrid Norte',
      'mantenimiento informático pymes Madrid',
      'informático a domicilio Aravaca Moncloa',
      'reparación de ordenadores Las Tablas Mirasierra',
    ],
    localFaq: [
      {
        question: '¿A qué distritos de Madrid acudís presencialmente?',
        answer:
          'Priorizamos las zonas mejor conectadas con nuestros ejes de trabajo: Moncloa-Aravaca, Fuencarral-El Pardo (Mirasierra, Barrio del Pilar, Las Tablas, Sanchinarro), Chamartín, Tetuán y Chamberí. Para cualquier otro distrito atendemos incidencias de software al instante por soporte remoto.',
      },
      {
        question: '¿Aplicáis las mismas condiciones de iguala de mantenimiento que en la Sierra?',
        answer:
          'Sí. Evaluamos el número de puestos y si necesitas soporte principalmente remoto o visitas periódicas presenciales para ofrecerte una cuota mensual transparente.',
      },
    ],
    includedTowns: [
      'Moncloa-Aravaca',
      'Mirasierra',
      'Las Tablas / Sanchinarro',
      'Fuencarral-El Pardo',
      'Chamartín / Chamberí',
    ],
    nearbyZoneSlugs: ['las-rozas-majadahonda', 'colmenar-viejo-tres-cantos', 'torrelodones'],
    relatedArticleSlugs: [
      'regla-copias-seguridad-3-2-1-pymes',
      'detectar-phishing-facturas-falsas-pymes',
    ],
  },
  {
    slug: 'moralzarzal-alpedrete-guadarrama',
    name: 'Moralzarzal, Alpedrete y Guadarrama',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28411 · 28430 · 28440',
    travelNote: 'Cobertura Sierra Alta · consulta cita',
    seoTitle: 'Reparación de ordenadores en Moralzarzal, Alpedrete y Guadarrama | ID Sierra',
    seoDescription:
      'Técnico informático a domicilio en Moralzarzal, Alpedrete, Guadarrama y Cercedilla. Reparación de PC y portátiles, redes Wi-Fi y mantenimiento para negocios.',
    h1: 'Reparación de ordenadores en Moralzarzal, Alpedrete y Guadarrama',
    summary:
      'Servicio presencial y remoto para municipios y urbanizaciones de la zona alta de la Sierra de Guadarrama.',
    localContext:
      'En zonas de montaña como Guadarrama, Becerril de la Sierra o Navacerrada, las subidas de tensión eléctrica y cortes de conectividad afectan con frecuencia a routers, fuentes de alimentación y discos duros.',
    accessRoute: '18 – 25 min por M-607 / M-608 / A-6',
    responseEstimate: 'Remoto en el día · visita 24 – 48 h',
    homeTip:
      'Sustitución de fuentes, discos SSD y baterías, protección SAI frente a apagones y solución de lentitud sin bajar a Madrid.',
    businessTip:
      'Soporte de red, TPV, backups y equipos para comercios, clínicas y alojamientos de la Sierra de Guadarrama.',
    commonNeeds: [
      'Protección frente a subidas de tensión (SAI/UPS) y recuperación tras apagones',
      'Reparación de ordenadores lentos y sustitución de fuentes o discos',
      'Optimización de conexión a Internet y Wi-Fi en viviendas y alojamientos',
      'Soporte remoto rápido sin necesidad de bajar al centro de Madrid',
    ],
    targetKeywords: [
      'reparación de ordenadores Guadarrama',
      'informático Moralzarzal',
      'técnico informático Alpedrete',
      'arreglar ordenador Cercedilla',
    ],
    localFaq: [
      {
        question: '¿Os desplazáis a Cercedilla, Los Molinos o Becerril de la Sierra?',
        answer:
          'Sí. Agendamos visitas presenciales en toda la zona de la Sierra de Guadarrama y resolvemos primero por remoto cualquier incidencia de software para ahorrarte tiempo.',
      },
      {
        question: '¿Qué hago si mi PC no enciende tras una tormenta o corte de luz?',
        answer:
          'Desenchúfalo de la corriente y no insistas con el botón de encendido. Revisamos si el fallo está en la fuente de alimentación, regleta o placa base y comprobamos tus datos.',
      },
    ],
    includedTowns: ['Moralzarzal', 'Alpedrete', 'Guadarrama', 'Becerril', 'Cercedilla'],
    nearbyZoneSlugs: ['collado-villalba', 'el-escorial-san-lorenzo', 'soto-del-real-guadalix'],
    relatedArticleSlugs: [
      'solucionar-ordenador-no-enciende-windows',
      'mantenimiento-termico-portatil-sobrecalentamiento',
    ],
  },
  {
    slug: 'colmenar-viejo-tres-cantos',
    name: 'Colmenar Viejo y Tres Cantos',
    region: 'Sierra Norte · M-607 / A-1',
    postalCodes: '28770 · 28760',
    travelNote: 'Soporte empresas y cita previa presencial',
    seoTitle: 'Soporte y mantenimiento informático en Colmenar Viejo y Tres Cantos | ID Sierra',
    seoDescription:
      'Mantenimiento informático para pymes, redes, nube y reparación de equipos en Colmenar Viejo y Tres Cantos (eje M-607). Soporte remoto y presencial.',
    h1: 'Mantenimiento informático y reparación en Colmenar Viejo y Tres Cantos',
    summary:
      'Cobertura técnica profesional para el corredor de la M-607: empresas, polígonos, autónomos y particulares.',
    localContext:
      'Tres Cantos y Colmenar Viejo agrupan numerosos despachos, ingenierías y naves industriales que necesitan soporte IT cercano, copias de seguridad fiables, cableado estructurado y respuesta ágil en remoto e in situ.',
    accessRoute: 'Eje M-607 / M-609 (acceso rápido Sierra Norte)',
    responseEstimate: 'Remoto < 2 h · visita programada',
    homeTip:
      'Reparación de software, eliminación de virus, mejora de velocidad con SSD y Wi-Fi estable en pisos y chalets.',
    businessTip:
      'Igualas de mantenimiento, seguridad frente a ransomware, cableado Ethernet y soporte prioritario para pymes.',
    commonNeeds: [
      'Igualas de mantenimiento IT y asistencia remota inmediata',
      'Redes Ethernet cableadas, switches y Wi-Fi profesional para oficinas',
      'Copias de seguridad 3-2-1 y protección frente a ransomware',
      'Renovación de flotas de portátiles y puestos de sobremesa',
    ],
    targetKeywords: [
      'mantenimiento informático Tres Cantos',
      'reparación de ordenadores Colmenar Viejo',
      'soporte informático pymes Colmenar Viejo',
      'técnico informático Tres Cantos',
    ],
    localFaq: [
      {
        question: '¿Cómo coordináis el desplazamiento a Tres Cantos y Colmenar Viejo?',
        answer:
          'Resolvemos el día a día por soporte remoto inmediato y programamos visitas presenciales por el eje M-607 para instalaciones de red, cableado, servidores o averías de hardware.',
      },
      {
        question: '¿Podéis auditar nuestras copias de seguridad actuales?',
        answer:
          'Sí. Comprobamos si los respaldos se restauran correctamente y diseñamos un esquema 3-2-1 adaptado al tamaño de tu empresa.',
      },
    ],
    includedTowns: ['Colmenar Viejo', 'Tres Cantos', 'Manzanares el Real'],
    nearbyZoneSlugs: ['soto-del-real-guadalix', 'madrid', 'buitrago-sierra-norte'],
    relatedArticleSlugs: [
      'regla-copias-seguridad-3-2-1-pymes',
      'detectar-phishing-facturas-falsas-pymes',
    ],
  },
  {
    slug: 'soto-del-real-guadalix',
    name: 'Soto del Real y Guadalix de la Sierra',
    region: 'Sierra Norte · M-607 / A-1',
    postalCodes: '28791 · 28794',
    travelNote: 'Soporte remoto + visita programada',
    seoTitle: 'Informática y soporte técnico en Soto del Real y Guadalix | ID Sierra',
    seoDescription:
      'Reparación de ordenadores, redes Wi-Fi, copias de seguridad y soporte técnico para empresas y viviendas en Soto del Real, Miraflores y Guadalix de la Sierra.',
    h1: 'Informática y soporte técnico en Soto del Real y Guadalix de la Sierra',
    summary:
      'Asistencia técnica adaptada a comercios, autónomos, alojamientos rurales y viviendas de la cuenca del Manzanares.',
    localContext:
      'En localidades residenciales y de teletrabajo como Soto del Real, Miraflores de la Sierra o Guadalix es habitual necesitar redes Wi-Fi de largo alcance, asesoría en fibra/router y soporte técnico sin bajar a Madrid.',
    accessRoute: 'M-608 / M-607',
    responseEstimate: 'Remoto en el día · visita concertada',
    homeTip:
      'Optimización de ordenadores, solución de correo e impresoras por remoto y mejora de cobertura Wi-Fi en viviendas.',
    businessTip:
      'Redes para casas rurales y comercios locales, copias en la nube y soporte ágil para autónomos.',
    commonNeeds: [
      'Asistencia remota rápida para averías de software, correo y certificados',
      'Redes Wi-Fi estables para casas rurales, hoteles pequeños y chalets',
      'Reparación y optimización de portátiles y equipos de oficina',
      'Copias de seguridad automáticas en nube y disco externo',
    ],
    targetKeywords: [
      'informático Soto del Real',
      'reparación de ordenadores Soto del Real',
      'soporte técnico Guadalix de la Sierra',
      'técnico informático Miraflores de la Sierra',
    ],
    localFaq: [
      {
        question: '¿Es mejor resolver primero por soporte remoto en estos municipios?',
        answer:
          'Sí. Gran parte de las incidencias de correo, Windows, impresoras y configuración se solucionan en menos de una hora por conexión remota, y concertamos visita si se trata de hardware o red.',
      },
    ],
    includedTowns: ['Soto del Real', 'Miraflores de la Sierra', 'Guadalix de la Sierra'],
    nearbyZoneSlugs: ['colmenar-viejo-tres-cantos', 'buitrago-sierra-norte', 'moralzarzal-alpedrete-guadarrama'],
    relatedArticleSlugs: [
      'mejorar-cobertura-wifi-chalets-oficinas-sierra',
      'cuando-cambiar-disco-duro-por-ssd-nvme',
    ],
  },
  {
    slug: 'buitrago-sierra-norte',
    name: 'Buitrago del Lozoya y Sierra Norte',
    region: 'Sierra Norte · M-607 / A-1',
    postalCodes: '28730 · 28720 – 28750',
    travelNote: 'Prioridad soporte remoto + desplazamiento concertado',
    seoTitle: 'Soporte informático y redes en Buitrago y Sierra Norte de Madrid | ID Sierra',
    seoDescription:
      'Soporte informático remoto y presencial concertado para pymes, comercios y particulares en Buitrago del Lozoya, El Molar, Venturada y la Sierra Norte de Madrid.',
    h1: 'Soporte informático y redes en Buitrago y la Sierra Norte de Madrid',
    summary:
      'Atención cercana para negocios rurales, comercios y teletrabajadores del eje de la A-1.',
    localContext:
      'En los pueblos del norte de la Comunidad de Madrid la escasez de técnicos cercanos obliga a perder una mañana entera. Combinamos soporte remoto prioritario con desplazamientos concertados para proyectos de red o hardware.',
    accessRoute: 'Eje A-1 (El Molar, Venturada, Buitrago del Lozoya)',
    responseEstimate: 'Remoto prioritario · visita concertada',
    homeTip:
      'Asistencia técnica online rápida sin bajar a Madrid y entrega de ordenadores nuevos ya configurados con tus archivos.',
    businessTip:
      'Redes Wi-Fi para negocios y turismo rural, copias de seguridad en la nube y soporte continuado para comercios.',
    commonNeeds: [
      'Asistencia técnica remota prioritaria para evitar desplazamientos largos',
      'Instalación de redes Wi-Fi y comunicaciones en negocios y casas rurales',
      'Copias de seguridad y protección de datos para comercios y oficinas',
      'Suministro de equipos nuevos ya configurados con tus datos',
    ],
    targetKeywords: [
      'informática Sierra Norte Madrid',
      'soporte informático Buitrago del Lozoya',
      'técnico informático El Molar',
      'reparación ordenadores Venturada',
    ],
    localFaq: [
      {
        question: '¿Cubrís pueblos del eje A-1 como El Molar, Venturada o Lozoyuela?',
        answer:
          'Sí. Ofrecemos atención remota inmediata en toda la Sierra Norte y programamos desplazamiento presencial para averías físicas, instalaciones de red o entrega de equipos.',
      },
    ],
    includedTowns: ['Buitrago del Lozoya', 'El Molar', 'Venturada', 'Lozoyuela', 'Torrelaguna'],
    nearbyZoneSlugs: ['soto-del-real-guadalix', 'colmenar-viejo-tres-cantos', 'madrid'],
    relatedArticleSlugs: [
      'regla-copias-seguridad-3-2-1-pymes',
      'solucionar-ordenador-no-enciende-windows',
    ],
  },
];

export const GBP_PRIORITY_MUNICIPALITIES = [
  'Galapagar',
  'Collado Villalba',
  'Torrelodones',
  'Las Rozas de Madrid',
  'Majadahonda',
  'El Escorial',
  'San Lorenzo de El Escorial',
  'Colmenarejo',
  'Valdemorillo',
  'Alpedrete',
  'Moralzarzal',
  'Guadarrama',
  'Becerril de la Sierra',
  'Cercedilla',
  'Colmenar Viejo',
  'Tres Cantos',
  'Soto del Real',
  'Miraflores de la Sierra',
  'Buitrago del Lozoya',
  'Madrid',
];
