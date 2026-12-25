import type { ServiceZone } from '../types/site';

export const SERVICE_ZONES: ServiceZone[] = [
  {
    slug: 'galapagar',
    updatedAt: '2026-12-25',
    name: 'Galapagar',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28260',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Reparación de ordenadores en Galapagar | ID Sierra',
    seoDescription:
      'Informático a domicilio en Galapagar (28260): reparamos ordenadores y portátiles e instalamos Wi-Fi. Vamos a tu casa sin cobrar el desplazamiento.',
    h1: 'Informático a domicilio y reparación de ordenadores en Galapagar',
    localContext:
      'Nuestro taller está en Galapagar, así que llegamos rápido a tu casa o negocio. Vamos al casco urbano y a urbanizaciones como Parquelagos, La Navata, El Guijo o Colonia España, donde los muros gruesos y las casas de varias plantas suelen cortar el Wi-Fi.',
    accessRoute: 'Desde el taller, en Galapagar (M-505 / M-510)',
    responseEstimate: 'El mismo día o en menos de 24 h laborables',
    homeTip:
      'Vamos a tu casa sin cobrar el desplazamiento: revisamos portátiles lentos, cambiamos el disco por un SSD, quitamos virus y mejoramos el Wi-Fi.',
    businessTip:
      'Planes de mantenimiento para comercios, clínicas y gestorías de Galapagar: vigilamos las copias de seguridad y atendemos los 7 días.',
    commonNeeds: [
      { text: 'Reparación urgente de portátiles y PC de sobremesa a domicilio', serviceId: 'reparacion-mantenimiento' },
      { text: 'Wi-Fi estable y cableado Ethernet para chalets y teletrabajo', serviceId: 'redes-cableado-estructurado' },
      { text: 'Mantenimiento informático para comercios, clínicas y gestorías', serviceId: 'igualas-mantenimiento' },
      { text: 'Cambio de disco duro por SSD y limpieza de virus sin perder datos', serviceId: 'reparacion-mantenimiento' },
    ],
    localFaq: [
      {
        question: '¿Cuánto tardáis en venir a casa en Galapagar o La Navata?',
        answer:
          'Estamos en Galapagar, así que miramos tu problema al momento por teléfono o en remoto y vamos a tu casa el mismo día o en menos de 24 h, sin cobrar el desplazamiento.',
      },
      {
        question: '¿Se puede reparar un portátil lento sin perder fotos ni programas?',
        answer:
          'Sí. Antes de tocar nada clonamos tu disco a un SSD o hacemos una copia de seguridad cifrada, para que conserves tus carpetas, correos y certificados.',
      },
    ],
    includedTowns: ['Galapagar centro', 'La Navata', 'Parquelagos', 'Colmenarejo'],
    nearbyZoneSlugs: ['collado-villalba', 'torrelodones', 'el-escorial-san-lorenzo'],
    relatedArticleSlugs: [
      'cuanto-cobra-informatico-a-domicilio',
      'cuando-cambiar-disco-duro-por-ssd-nvme',
      'mejorar-cobertura-wifi-chalets-oficinas-sierra',
    ],
  },
  {
    slug: 'el-escorial-san-lorenzo',
    updatedAt: '2026-12-25',
    name: 'El Escorial y San Lorenzo',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28280 · 28200',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Reparar ordenador en El Escorial y San Lorenzo | ID Sierra',
    seoDescription:
      '¿Necesitas reparar tu ordenador en El Escorial o San Lorenzo? Vamos a tu casa sin cobrar el desplazamiento. Cambio a SSD, Wi-Fi y mantenimiento para empresas.',
    h1: 'Reparación de ordenadores a domicilio en El Escorial y San Lorenzo',
    localContext:
      'Vamos a tu casa o negocio en El Escorial y San Lorenzo, a 15 minutos de nuestro taller por la M-505. En las casas de piedra de San Lorenzo y los chalets de El Escorial el Wi-Fi pierde mucha señal entre plantas, y lo arreglamos sin que tengas que bajar a Madrid.',
    accessRoute: '15 min desde Galapagar por la M-505',
    responseEstimate: 'Remoto en el día · visita en menos de 24 h',
    homeTip:
      'Reparamos ordenadores Windows y Mac que no encienden, cambiamos el disco por un SSD, limpiamos el interior e instalamos Wi-Fi en casas de piedra y chalets.',
    businessTip:
      'Mantenimiento para hoteles, restaurantes, despachos y comercios de San Lorenzo y El Escorial: TPV, Wi-Fi para clientes y copias de seguridad en la nube.',
    commonNeeds: [
      { text: 'Reparación de ordenadores y portátiles en El Escorial y San Lorenzo', serviceId: 'reparacion-mantenimiento' },
      { text: 'Redes Wi-Fi profesionales para casas de piedra, comercios y hostelería', serviceId: 'redes-cableado-estructurado' },
      { text: 'Cambio a SSD y ampliación de RAM sin perder documentos ni certificados digitales', serviceId: 'reparacion-mantenimiento' },
      { text: 'Copia de seguridad en la nube y recuperación de datos', serviceId: 'nube-copias-seguridad' },
    ],
    localFaq: [
      {
        question: '¿Reparáis ordenadores tanto en El Escorial como en San Lorenzo?',
        answer:
          'Sí. Vamos a El Escorial, Las Zorreras, Los Arroyos, San Lorenzo de El Escorial y pueblos vecinos como Valdemorillo, con cita o con asistencia remota al momento.',
      },
      {
        question: '¿Cuánto cuesta diagnosticar un ordenador en El Escorial?',
        answer:
          'Primero nos cuentas por teléfono qué le pasa, sin compromiso. Si hace falta una visita, te damos un presupuesto claro antes de cambiar ninguna pieza.',
      },
      {
        question: '¿Por qué mi Wi-Fi no llega bien a la planta de arriba en casas de piedra?',
        answer:
          'Los muros de granito y piedra frenan mucho la señal de 5 GHz. Lo que funciona es llevar cable Ethernet por los tubos que ya hay o instalar puntos de acceso bien repartidos.',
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
    updatedAt: '2026-12-25',
    name: 'Collado Villalba',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28400',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Reparación de ordenadores en Collado Villalba | ID Sierra',
    seoDescription:
      'Reparación de portátiles y PC, cableado estructurado y planes de mantenimiento en Collado Villalba (28400) para empresas, Polígono P-29 y particulares. Desplazamiento gratuito.',
    h1: 'Reparación de ordenadores y soporte informático en Collado Villalba',
    localContext:
      'Collado Villalba es donde más empresas y comercios hay en la zona. Vamos a tu oficina, a tu nave del P-29 o a tu casa para arreglar la red, los servidores, las copias de seguridad, el TPV o los ordenadores de trabajo.',
    accessRoute: '10 – 15 min por la M-510 o la A-6',
    responseEstimate: 'El mismo día en urgencias de empresa',
    homeTip:
      'Arreglamos portátiles, ampliamos la memoria y el disco SSD, formateamos con tus datos a salvo y configuramos impresoras, también en Villalba Estación y Los Negrales.',
    businessTip:
      'Planes de mantenimiento informático, cableado Cat6 y soporte los 7 días para oficinas, clínicas y naves del Polígono P-29.',
    commonNeeds: [
      { text: 'Planes de mantenimiento informático para pymes y naves del P-29', serviceId: 'igualas-mantenimiento' },
      { text: 'Cableado estructurado, armarios rack y redes Wi-Fi profesionales', serviceId: 'redes-cableado-estructurado' },
      { text: 'Reparación rápida de ordenadores de oficina y portátiles de trabajo', serviceId: 'reparacion-mantenimiento' },
      { text: 'Copias de seguridad automáticas y paso a la nube', serviceId: 'nube-copias-seguridad' },
    ],
    localFaq: [
      {
        question: '¿Atendéis urgencias de empresas en Collado Villalba en fin de semana?',
        answer:
          'Sí. Damos soporte prioritario los 7 días de la semana, según lo que necesites, a comercios, clínicas y empresas de Collado Villalba.',
      },
      {
        question: '¿Podéis reorganizar el armario rack y el cableado de nuestra oficina en el P-29?',
        answer:
          'Sí. Revisamos las tomas que hay, etiquetamos y ordenamos el cableado Ethernet e instalamos switches o puntos de acceso Wi-Fi profesionales sin interrumpir tu jornada.',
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
    updatedAt: '2026-12-25',
    name: 'Torrelodones',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28250',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Informático a domicilio en Torrelodones | ID Sierra',
    seoDescription:
      'Informático a domicilio en Torrelodones (28250): reparamos ordenadores e instalamos Wi-Fi en chalets. Vamos sin cobrar el desplazamiento, o en remoto.',
    h1: 'Informático a domicilio y reparación de ordenadores en Torrelodones',
    localContext:
      'En Torrelodones mucha gente teletrabaja desde casas de dos o tres plantas (Los Peñascales, Los Robles, La Berzosilla). Vamos a tu casa, instalamos puntos de acceso por cable para que el Wi-Fi llegue a todas las plantas y dejamos funcionando la VPN de tu empresa.',
    accessRoute: '12 min por la M-519 o la A-6',
    responseEstimate: 'El mismo día o en menos de 24 h',
    homeTip:
      'Instalamos Wi-Fi Mesh por cable en chalets, montamos un puesto de teletrabajo cómodo, reparamos PC y Mac y dejamos hechas las copias de seguridad de casa.',
    businessTip:
      'Soporte técnico para despachos, clínicas y comercios de Torrelodones y Hoyo de Manzanares, en tu oficina o en remoto.',
    commonNeeds: [
      { text: 'Wi-Fi sin zonas muertas en casas grandes y despachos', serviceId: 'redes-cableado-estructurado' },
      { text: 'Configuración de VPN, impresoras en red y puestos de teletrabajo', serviceId: 'internet-comunicaciones' },
      { text: 'Reparación de ordenadores Windows y Mac a domicilio', serviceId: 'reparacion-mantenimiento' },
      { text: 'Consejo y venta de ordenadores nuevos, listos para usar', serviceId: 'venta-asesoramiento-equipos' },
    ],
    localFaq: [
      {
        question: '¿Arregláis el Wi-Fi que no llega de una planta a otra en un chalet?',
        answer:
          'Sí. Miramos si se puede llevar cable Ethernet por los tubos que ya hay. Si no, instalamos una red Mesh estable, sin depender de repetidores de enchufe.',
      },
      {
        question: '¿Ayudáis con portátiles de empresa y VPN para teletrabajar?',
        answer:
          'Sí. Configuramos la VPN, los monitores externos, las bases USB-C y las impresoras de red, y dejamos las videollamadas estables.',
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
    updatedAt: '2026-12-25',
    name: 'Las Rozas y Majadahonda',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28230 – 28232 · 28220',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Soporte informático en Las Rozas y Majadahonda | ID Sierra',
    seoDescription:
      'Soporte informático, redes, nube y reparación de ordenadores en Las Rozas y Majadahonda. Vamos a tu oficina o tu casa, o lo vemos en remoto. Desplazamiento gratuito.',
    h1: 'Mantenimiento informático y reparación en Las Rozas y Majadahonda',
    localContext:
      'Para pymes, clínicas y autónomos de Las Rozas (Európolis, Parque Empresarial) y Majadahonda que quieren un técnico de confianza cerca. Vamos a tu oficina o a tu casa, y no tienes que esperar como con las grandes empresas subcontratadas.',
    accessRoute: '18 – 22 min por la A-6 o la M-50',
    responseEstimate: 'Remoto en menos de 2 h · visita con cita',
    homeTip:
      'Reparamos y ampliamos portátiles, pasamos tus datos a un ordenador nuevo y arreglamos el Wi-Fi de casa.',
    businessTip:
      'Planes de mantenimiento informático, correo de empresa, protección contra phishing y ransomware, y cableado de oficinas.',
    commonNeeds: [
      { text: 'Planes de mantenimiento informático y soporte prioritario para pymes', serviceId: 'igualas-mantenimiento' },
      { text: 'Correo de empresa, Microsoft 365 y copias de seguridad cifradas', serviceId: 'nube-copias-seguridad' },
      { text: 'Venta y puesta en marcha de equipos profesionales', serviceId: 'venta-asesoramiento-equipos' },
      { text: 'Cableado estructurado y redes Wi-Fi para oficinas y clínicas', serviceId: 'redes-cableado-estructurado' },
    ],
    localFaq: [
      {
        question: '¿Cómo dais soporte en el día a día a oficinas de Las Rozas o Majadahonda?',
        answer:
          'El día a día lo resolvemos en remoto al momento. Además vamos a tu oficina por la A-6, con cita o el mismo día si es urgente.',
      },
      {
        question: '¿Renováis varios equipos a la vez para pequeñas oficinas?',
        answer:
          'Sí. Te aconsejamos en la compra, configuramos las cuentas y la seguridad y pasamos los datos, para entregar los puestos listos para trabajar.',
      },
    ],
    includedTowns: ['Las Rozas', 'Las Matas', 'Európolis', 'Majadahonda'],
    nearbyZoneSlugs: ['torrelodones', 'madrid', 'galapagar'],
    relatedArticleSlugs: [
      'detectar-phishing-facturas-falsas-pymes',
      'regla-copias-seguridad-3-2-1-pymes',
    ],
  },
  {
    slug: 'madrid',
    updatedAt: '2026-12-25',
    name: 'Madrid (zona norte y A-6)',
    region: 'Madrid capital · zona norte / A-6',
    postalCodes: '28023 · 28034 · 28035 · 28049 · 28050',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Soporte informático en Madrid Norte y A-6 | ID Sierra',
    seoDescription:
      'Soporte informático para empresas y particulares en Madrid (Moncloa-Aravaca, Fuencarral, Las Tablas, Sanchinarro, Tetuán). Remoto y visita con cita. Desplazamiento gratuito.',
    h1: 'Soporte informático y mantenimiento en Madrid (zona norte y A-6)',
    localContext:
      'No somos un gran taller del centro: hablas directamente con el técnico. Hacemos reparación de ordenadores a domicilio en Madrid Norte: vamos con cita a empresas y casas de Moncloa-Aravaca, Puerta de Hierro, Mirasierra, Barrio del Pilar, Las Tablas, Sanchinarro, Chamartín y Chamberí, y lo que se puede lo resolvemos antes en remoto.',
    accessRoute: '20 – 30 min por la A-6 y la M-607',
    responseEstimate: 'Remoto al momento · visita con cita',
    homeTip:
      'Damos soporte técnico en remoto: arreglamos virus, lentitud, correo y fallos de Windows. Para instalar Wi-Fi, hacer un montaje de ordenadores a medida o entregarte un equipo ya configurado, vamos con cita.',
    businessTip:
      'Mantenimiento informático cercano para pymes, estudios y asesorías del norte de Madrid: copias de seguridad 3-2-1, ciberseguridad y cableado estructurado.',
    commonNeeds: [
      { text: 'Mantenimiento informático para oficinas del norte de Madrid y la A-6', serviceId: 'igualas-mantenimiento' },
      { text: 'Soporte remoto al momento, sin esperar turno en una centralita', serviceId: 'soporte-in-situ-remoto' },
      { text: 'Wi-Fi, VPN y seguridad para quienes teletrabajan', serviceId: 'internet-comunicaciones' },
      { text: 'Copias de seguridad automáticas y correo profesional', serviceId: 'nube-copias-seguridad' },
      { text: 'Montaje de ordenadores a medida y equipos reacondicionados', serviceId: 'equipos-reacondicionados-montaje-medida' },
    ],
    localFaq: [
      {
        question: '¿A qué distritos de Madrid vais en persona?',
        answer:
          'Vamos sobre todo a los distritos mejor conectados con la Sierra: Moncloa-Aravaca, Fuencarral-El Pardo (Mirasierra, Barrio del Pilar, Las Tablas, Sanchinarro), Chamartín, Tetuán y Chamberí. En el resto de Madrid resolvemos los problemas de software al momento en remoto.',
      },
      {
        question: '¿El plan de mantenimiento tiene las mismas condiciones que en la Sierra?',
        answer:
          'Sí. Vemos cuántos puestos tienes y si necesitas sobre todo soporte remoto o visitas periódicas, y te proponemos una cuota mensual clara.',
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
    updatedAt: '2026-12-25',
    name: 'Moralzarzal, Alpedrete y Guadarrama',
    region: 'Sierra Noroeste · A-6',
    postalCodes: '28411 · 28430 · 28440',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Reparar ordenador en Moralzarzal, Alpedrete y Guadarrama',
    seoDescription:
      'Técnico informático a domicilio en Moralzarzal, Alpedrete, Guadarrama y Cercedilla. Reparación de PC y portátiles, Wi-Fi y mantenimiento para negocios. Desplazamiento gratuito.',
    h1: 'Reparación de ordenadores en Moralzarzal, Alpedrete y Guadarrama',
    localContext:
      'En pueblos de montaña como Guadarrama, Becerril de la Sierra o Navacerrada, las subidas de tensión y los cortes de conexión afectan a menudo a routers, fuentes de alimentación y discos duros. Vamos a tu casa o negocio con cita, y lo que sea de software lo miramos antes en remoto.',
    accessRoute: '18 – 25 min por la M-607, la M-608 o la A-6',
    responseEstimate: 'Remoto en el día · visita en 24 – 48 h',
    homeTip:
      'Cambiamos fuentes, discos SSD y baterías, instalamos un SAI que protege de los apagones y arreglamos la lentitud sin que bajes a Madrid.',
    businessTip:
      'Nos ocupamos de la red, el TPV, las copias de seguridad y los ordenadores de comercios, clínicas y alojamientos de la Sierra de Guadarrama.',
    commonNeeds: [
      { text: 'Protección contra subidas de tensión (SAI) y puesta en marcha tras un apagón' },
      { text: 'Reparación de ordenadores lentos y cambio de fuentes o discos', serviceId: 'reparacion-mantenimiento' },
      { text: 'Mejora de la conexión a Internet y del Wi-Fi en casas y alojamientos', serviceId: 'internet-comunicaciones' },
      { text: 'Soporte remoto rápido, sin bajar a Madrid', serviceId: 'soporte-in-situ-remoto' },
    ],
    localFaq: [
      {
        question: '¿Vais a Cercedilla, Los Molinos o Becerril de la Sierra?',
        answer:
          'Sí. Vamos con cita a toda la zona de la Sierra de Guadarrama. Si el problema es de software, lo resolvemos antes en remoto para ahorrarte tiempo.',
      },
      {
        question: '¿Qué hago si mi PC no enciende tras una tormenta o corte de luz?',
        answer:
          'Desenchúfalo de la corriente y no insistas con el botón de encendido. Miramos si el fallo está en la fuente de alimentación, la regleta o la placa base, y comprobamos que tus datos están bien.',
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
    updatedAt: '2026-12-25',
    name: 'Colmenar Viejo y Tres Cantos',
    region: 'Sierra Norte · M-607 / A-1',
    postalCodes: '28770 · 28760',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Informático en Colmenar Viejo y Tres Cantos | ID Sierra',
    seoDescription:
      'Mantenimiento informático para pymes, redes, nube y reparación de equipos en Colmenar Viejo y Tres Cantos (M-607). Soporte remoto y en tu oficina. Desplazamiento gratuito.',
    h1: 'Mantenimiento informático y reparación en Colmenar Viejo y Tres Cantos',
    localContext:
      'En Tres Cantos y Colmenar Viejo hay muchos despachos, ingenierías y naves industriales. Les damos soporte informático cercano: copias de seguridad fiables, cableado estructurado y respuesta rápida, en remoto o en la oficina.',
    accessRoute: 'Por la M-607 y la M-609',
    responseEstimate: 'Remoto en menos de 2 h · visita con cita',
    homeTip:
      'Arreglamos fallos de software, quitamos virus, aceleramos el ordenador con un SSD y dejamos un Wi-Fi estable en pisos y chalets.',
    businessTip:
      'Planes de mantenimiento, protección contra ransomware, cableado Ethernet y soporte prioritario para pymes.',
    commonNeeds: [
      { text: 'Planes de mantenimiento informático y asistencia remota al momento', serviceId: 'igualas-mantenimiento' },
      { text: 'Redes por cable, switches y Wi-Fi profesional para oficinas', serviceId: 'redes-cableado-estructurado' },
      { text: 'Copias de seguridad 3-2-1 y protección contra ransomware', serviceId: 'nube-copias-seguridad' },
      { text: 'Renovación de varios portátiles y ordenadores de sobremesa a la vez', serviceId: 'venta-asesoramiento-equipos' },
    ],
    localFaq: [
      {
        question: '¿Cómo os organizáis para venir a Tres Cantos y Colmenar Viejo?',
        answer:
          'El día a día lo resolvemos en remoto al momento. Para instalar redes, cableado o servidores, o reparar averías de hardware, vamos con cita por la M-607.',
      },
      {
        question: '¿Podéis revisar las copias de seguridad que tenemos ahora?',
        answer:
          'Sí. Comprobamos que las copias se pueden restaurar y preparamos un sistema 3-2-1 a la medida de tu empresa.',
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
    updatedAt: '2026-12-25',
    name: 'Soto del Real y Guadalix de la Sierra',
    region: 'Sierra Norte · M-607 / A-1',
    postalCodes: '28791 · 28794',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Soporte informático en Soto del Real y Guadalix | ID Sierra',
    seoDescription:
      'Reparación de ordenadores, Wi-Fi, copias de seguridad y soporte técnico para empresas y casas en Soto del Real, Miraflores y Guadalix de la Sierra. Desplazamiento gratuito.',
    h1: 'Informático y soporte técnico en Soto del Real y Guadalix de la Sierra',
    localContext:
      'En pueblos residenciales y de teletrabajo como Soto del Real, Miraflores de la Sierra o Guadalix suele hacer falta un Wi-Fi con buena cobertura, consejo sobre la fibra y el router, y un técnico que te atienda sin bajar a Madrid. Empezamos en remoto y vamos con cita.',
    accessRoute: 'Por la M-608 y la M-607',
    responseEstimate: 'Remoto en el día · visita con cita',
    homeTip:
      'Ponemos a punto tu ordenador, arreglamos el correo y las impresoras en remoto y mejoramos la cobertura Wi-Fi de casa.',
    businessTip:
      'Redes para casas rurales y comercios, copias de seguridad en la nube y soporte rápido para autónomos.',
    commonNeeds: [
      { text: 'Asistencia remota rápida para fallos de software, correo y certificados', serviceId: 'soporte-in-situ-remoto' },
      { text: 'Redes Wi-Fi estables para casas rurales, hoteles pequeños y chalets', serviceId: 'redes-cableado-estructurado' },
      { text: 'Reparación y puesta a punto de portátiles y ordenadores de oficina', serviceId: 'reparacion-mantenimiento' },
      { text: 'Copias de seguridad automáticas en la nube y en disco externo', serviceId: 'nube-copias-seguridad' },
    ],
    localFaq: [
      {
        question: '¿Es mejor empezar por el soporte remoto en estos pueblos?',
        answer:
          'Sí. Muchos problemas de correo, Windows, impresoras y configuración se arreglan en menos de una hora en remoto. Si es cosa del equipo o de la red, quedamos para una visita.',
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
    updatedAt: '2026-12-25',
    name: 'Buitrago del Lozoya y Sierra Norte',
    region: 'Sierra Norte · M-607 / A-1',
    postalCodes: '28730 · 28720 – 28750',
    travelNote: 'Desplazamiento gratuito',
    seoTitle: 'Soporte informático en Buitrago y Sierra Norte | ID Sierra',
    seoDescription:
      'Soporte informático remoto y visitas con cita para pymes, comercios y particulares en Buitrago del Lozoya, El Molar, Venturada y la Sierra Norte. Desplazamiento gratuito.',
    h1: 'Soporte informático y redes en Buitrago y la Sierra Norte de Madrid',
    localContext:
      'En los pueblos del norte de la Comunidad de Madrid hay pocos técnicos cerca, y arreglar un ordenador suele costar una mañana entera. Te atendemos primero en remoto y vamos con cita cuando hay que instalar una red o reparar el equipo.',
    accessRoute: 'Por la A-1 (El Molar, Venturada, Buitrago del Lozoya)',
    responseEstimate: 'Remoto prioritario · visita con cita',
    homeTip:
      'Te atendemos en remoto sin que bajes a Madrid y te entregamos el ordenador nuevo ya configurado y con tus archivos.',
    businessTip:
      'Wi-Fi para negocios y turismo rural, copias de seguridad en la nube y soporte continuo para comercios.',
    commonNeeds: [
      { text: 'Soporte remoto prioritario, para que no tengas que desplazarte', serviceId: 'soporte-in-situ-remoto' },
      { text: 'Instalación de Wi-Fi e Internet en negocios y casas rurales', serviceId: 'redes-cableado-estructurado' },
      { text: 'Copias de seguridad y protección de datos para comercios y oficinas', serviceId: 'nube-copias-seguridad' },
      { text: 'Ordenadores nuevos, entregados ya configurados y con tus datos', serviceId: 'venta-asesoramiento-equipos' },
    ],
    localFaq: [
      {
        question: '¿Vais a pueblos de la A-1 como El Molar, Venturada o Lozoyuela?',
        answer:
          'Sí. Atendemos en remoto al momento en toda la Sierra Norte y vamos con cita para averías físicas, instalaciones de red o entrega de equipos.',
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
