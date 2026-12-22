import type { BlogArticle, FaqItem, ServiceItem } from '../types/site';

export const BUSINESS_INFO = {
  name: 'ID Sierra',
  brandFullName: 'Informática de la Sierra',
  legalName: 'Informática de la Sierra (ID Sierra)',
  domain: 'https://www.idsierra.net',
  tagline: 'Soporte informático y reparación de equipos en Galapagar y la Sierra de Madrid',
  address: 'Calle Ónice, 24, Bajo',
  cityLine: '28260 Galapagar, Madrid',
  district: 'Galapagar · Sierra de Madrid',
  phoneDisplay: '616 99 17 41',
  phoneHref: 'tel:+34616991741',
  whatsappDisplay: '+34 616 99 17 41',
  whatsappHref:
    'https://wa.me/34616991741?text=Hola%20ID%20Sierra%2C%20necesito%20ayuda%20inform%C3%A1tica.',
  remoteToolName: 'Splashtop SOS',
  remoteToolUrl: 'https://sos.splashtop.eu',
  secondaryPhones: [
    { label: 'Soporte fijo', display: '91 858 82 04', href: 'tel:+34918588204' },
    { label: 'Atención / móvil', display: '690 82 84 20', href: 'tel:+34690828420' },
  ],
  email: 'soporte@idsierra.net',
  emailHref: 'mailto:soporte@idsierra.net',
  directEmail: 'juanpvelez@idsierra.net',
  directEmailHref: 'mailto:juanpvelez@idsierra.net',
  hoursSummary: 'Lunes a viernes: 08:30 – 20:30',
  weekendHoursNote:
    'Fuera de ese horario o en fines de semana, escríbenos por WhatsApp (+34 616 99 17 41)',
  foundingDate: '2004-04-03',
  googleMapsUrl:
    'https://www.google.com/maps/place/Inform%C3%A1tica+de+la+Sierra/@40.6075118,-4.0337597,17z/data=!3m1!4b1!4m6!3m5!1s0xd4175f266e7a149:0x70aa6166bc56a47c!8m2!3d40.6075078!4d-4.0311901!16s%2Fg%2F11stghsh2t',
  coordinates: {
    lat: 40.6075078,
    lng: -4.0311901,
  },
  accessNote:
    'Asistencia técnica a domicilio e in situ sin coste de desplazamiento en Galapagar y área cercana, más recogida o atención presencial en base con cita previa.',
  serviceAreas: [
    'Galapagar',
    'Torrelodones',
    'Collado Villalba',
    'Las Rozas',
    'Colmenarejo',
    'El Escorial',
    'San Lorenzo de El Escorial',
    'Valdemorillo',
    'Alpedrete',
    'Moralzarzal',
    'Majadahonda',
  ],
};

export const PROOF_METRICS = [
  { value: '+20 años', label: 'De experiencia en la Sierra de Madrid' },
  { value: '0 €', label: 'Coste de desplazamiento local' },
  { value: '7 días', label: 'Disponibilidad según necesidad' },
  { value: 'In situ y remoto', label: 'Atención a empresas y particulares' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'reparacion-mantenimiento',
    number: '01.',
    title: 'Reparación y mantenimiento de ordenadores y portátiles',
    seoTitle: 'Reparación de ordenadores y portátiles | ID Sierra',
    category: 'Reparación',
    audience: 'Ambos',
    shortDescription:
      'Diagnóstico y reparación de hardware y software en sobremesa y portátiles: discos SSD, memoria RAM, fuentes, pantallas, baterías y limpieza interna.',
    fullDescription:
      'Revisamos equipos lentos, que no arrancan, se apagan por temperatura o muestran fallos de disco. Antes de sustituir ninguna pieza te indicamos con transparencia si compensa reparar, ampliar o renovar el ordenador.',
    priceLabel: 'Presupuesto previo',
    priceNote: 'Diagnóstico claro antes de reparar',
    turnaround: '24 – 72 h según pieza en stock',
    warranty: 'Garantía en mano de obra y componentes',
    includes: [
      'Diagnóstico de placa base, fuente de alimentación, memoria y disco',
      'Ampliación a SSD y memoria RAM conservando tus archivos y programas',
      'Limpieza térmica interna y sustitución de pasta disipadora',
      'Reinstalación limpia de sistema operativo y puesta a punto',
      'Eliminación de virus, malware y ventanas emergentes',
    ],
    idealFor: 'Equipos lentos, portátiles que se calientan o PC que no encienden.',
    commonCases: [
      'El ordenador tarda minutos en arrancar o el disco aparece al 100 % en el Administrador de tareas',
      'El portátil no enciende o se queda en pantalla negra tras una actualización de Windows',
      'El ventilador suena sin parar y el equipo se apaga por temperatura',
      'Aparecen ventanas emergentes, virus o programas que no has instalado',
      'Errores al guardar archivos o bloqueos de varios segundos por un disco que empieza a fallar',
      'Pantalla dañada o batería que ya no aguanta',
    ],
    process: [
      {
        title: 'Nos cuentas el síntoma',
        text: 'Por teléfono o WhatsApp. Si el fallo es de software, podemos revisarlo en remoto sin mover el equipo.',
      },
      {
        title: 'Diagnóstico en taller',
        text: 'Revisamos alimentación, memoria, disco y temperatura en nuestra base de Galapagar, con recogida sin coste en la zona local.',
      },
      {
        title: 'Presupuesto antes de reparar',
        text: 'Antes de sustituir ninguna pieza te decimos qué falla y si compensa reparar, ampliar o renovar.',
      },
      {
        title: 'Reparación y entrega',
        text: 'Respaldamos o clonamos tus datos antes de intervenir y te devolvemos el equipo probado y listo para usar.',
      },
    ],
    faqs: [
      {
        question: '¿Perderé mis documentos y fotos al ampliar o reparar el equipo?',
        answer:
          'No. Realizamos respaldo o clonación de tus datos antes de intervenir el almacenamiento para que conserves tus carpetas, correos y programas.',
      },
      {
        question: '¿Compensa reparar un ordenador de hace varios años?',
        answer:
          'Depende del procesador y del estado general. Si sigue siendo válido para tu uso diario y la pantalla y la batería responden bien, pasar a SSD y ampliar la memoria alarga su vida útil varios años por mucho menos que un equipo nuevo. Si acumula varias averías físicas, te lo decimos antes de que gastes en él.',
      },
      {
        question: '¿Tengo que llevar el equipo al taller?',
        answer:
          'No necesariamente. Recogemos y entregamos sin coste de desplazamiento en Galapagar y nuestra zona habitual de la Sierra, y en la base de Galapagar atendemos con cita previa. Las incidencias de software se pueden resolver en remoto.',
      },
      {
        question: '¿Cada cuánto conviene hacer una limpieza interna?',
        answer:
          'Como orientación, cada 18 – 24 meses si notas que el ruido del ventilador va en aumento. Abrimos el equipo, retiramos el polvo del disipador y renovamos la pasta térmica; soplar aire a presión desde fuera suele compactar la pelusa dentro del ventilador.',
      },
    ],
  },
  {
    id: 'soporte-in-situ-remoto',
    number: '02.',
    title: 'Soporte técnico a domicilio y asistencia remota',
    seoTitle: 'Soporte técnico a domicilio y asistencia remota | ID Sierra',
    category: 'Reparación',
    audience: 'Ambos',
    shortDescription:
      'Resolución directa en tu casa u oficina sin coste de desplazamiento local, o mediante conexión remota segura para averías de software y configuración.',
    fullDescription:
      'No siempre es viable desconectar el ordenador y llevarlo a un taller. Acudimos directamente a tu domicilio o negocio en Galapagar y la Sierra de Madrid, o nos conectamos de forma remota con tu autorización para solucionar incidencias de correo, impresoras o sistema en el momento.',
    priceLabel: '0 € desplazamiento',
    priceNote: 'Presupuesto cerrado según intervención',
    turnaround: 'En el día según disponibilidad',
    warranty: 'Garantía directa sobre la reparación',
    includes: [
      'Desplazamiento gratuito en Galapagar y zona habitual de la Sierra',
      'Conexión remota segura con Splashtop SOS mediante código temporal',
      'Configuración de impresoras, escáneres y puestos de teletrabajo',
      'Resolución de bloqueos, lentitud y errores de Windows o macOS',
      'Explicación clara de la causa y medidas preventivas al finalizar',
    ],
    idealFor: 'Particulares, personas que teletrabajan y oficinas que necesitan respuesta ágil.',
    faqs: [
      {
        question: '¿Es seguro el acceso remoto a mi ordenador?',
        answer:
          'Sí. Trabajamos con Splashtop SOS: solo nos conectamos mientras tú autorizas la sesión con un código temporal de 9 dígitos y ves en todo momento lo que realiza el técnico.',
      },
    ],
  },
  {
    id: 'igualas-mantenimiento',
    number: '03.',
    title: 'Igualas y mantenimiento informático para empresas',
    seoTitle: 'Igualas de mantenimiento informático para pymes | ID Sierra',
    category: 'Empresas',
    audience: 'Empresa',
    shortDescription:
      'Contratos de soporte prioritario y revisiones preventivas para oficinas y negocios de la Sierra de Madrid, con atención in situ, remota y disponibilidad 7 días.',
    fullDescription:
      'Pensado para pymes, despachos y comercios que no pueden permitirse horas de inactividad. Nos encargamos de la salud de los puestos, servidores, copias de seguridad y comunicaciones mediante una cuota clara y contacto directo con un técnico que conoce tu instalación.',
    priceLabel: 'A medida',
    priceNote: 'Según número de equipos y nivel de cobertura',
    turnaround: 'Atención prioritaria 7 días',
    warranty: 'Acuerdo de mantenimiento sin sorpresas',
    includes: [
      'Asistencia técnica remota e in situ en tus instalaciones sin coste de desplazamiento',
      'Mantenimiento preventivo de ordenadores, portátiles, servidores y TPV',
      'Supervisión de copias de seguridad, antivirus y actualizaciones críticas',
      'Soporte prioritario los 7 días de la semana para incidencias de negocio',
      'Asesoramiento continuo en renovación de equipos y software',
    ],
    idealFor: 'Empresas, gestorías, clínicas, comercios y autónomos de Galapagar y alrededores.',
    commonCases: [
      'Un puesto se bloquea o va lento y la oficina no puede esperar días a que llegue un técnico',
      'Nadie comprueba si las copias de seguridad se están haciendo de verdad',
      'Windows y el antivirus llevan meses sin actualizarse en varios equipos',
      'El TPV, la impresora o el programa de gestión fallan en plena jornada',
      'Hay que renovar varios puestos y no está claro qué comprar ni cuándo',
      'Alguien ha abierto un correo sospechoso y hay que revisarlo cuanto antes',
    ],
    process: [
      {
        title: 'Revisión inicial gratuita',
        text: 'Visitamos la oficina y revisamos equipos, red y copias de seguridad para saber qué conviene resolver primero.',
      },
      {
        title: 'Propuesta de cuota',
        text: 'Cuota mensual según el número de puestos y la cobertura que necesitas: horario base o 7 días, copias de seguridad, red y VPN.',
      },
      {
        title: 'Puesta al día',
        text: 'Dejamos actualizaciones, antivirus y copias funcionando antes de empezar el mantenimiento periódico.',
      },
      {
        title: 'Soporte continuo',
        text: 'Incidencias por teléfono, WhatsApp o sesión remota con el técnico que conoce tu instalación, y revisiones preventivas en la oficina.',
      },
    ],
    faqs: [
      {
        question: '¿Cómo se contrata una iguala de mantenimiento?',
        answer:
          'Realizamos una primera revisión gratuita de tus equipos y red actual para proponerte una cuota mensual ajustada a tu tamaño real y necesidades.',
      },
      {
        question: '¿Qué pasa si la avería ocurre en fin de semana?',
        answer:
          'Fuera del horario base de lunes a viernes atendemos urgencias por WhatsApp. Si tu negocio abre en fin de semana, la iguala puede incluir cobertura los 7 días.',
      },
      {
        question: '¿La iguala incluye las visitas a la oficina?',
        answer:
          'Sí. La asistencia in situ no tiene coste de desplazamiento en nuestra zona habitual, y la frecuencia de las revisiones preventivas se ajusta al tamaño de la oficina: bajo demanda en despachos pequeños y programadas en pymes con más puestos.',
      },
      {
        question: '¿Sirve para un autónomo o un despacho de dos o tres puestos?',
        answer:
          'Sí. Hay igualas pensadas para entre uno y cuatro puestos, con soporte remoto y visitas bajo demanda.',
      },
    ],
  },
  {
    id: 'redes-cableado-estructurado',
    number: '04.',
    title: 'Instalación de redes Wi-Fi y cableado estructurado',
    seoTitle: 'Instalación de Wi-Fi y cableado estructurado | ID Sierra',
    category: 'Redes y Seguridad',
    audience: 'Ambos',
    shortDescription:
      'Diseño e instalación de redes cableadas Ethernet y Wi-Fi profesionales para viviendas de varias plantas, chalets, oficinas y locales comerciales.',
    fullDescription:
      'Eliminamos cortes y zonas sin cobertura mediante puntos de acceso bien ubicados, cableado estructurado Cat6, armarios rack ordenados y segmentación de red para separar los equipos de trabajo de los dispositivos de invitados o IoT.',
    priceLabel: 'Presupuesto a medida',
    priceNote: 'Estudio previo según metros y plantas',
    turnaround: '1 – 2 jornadas según instalación',
    warranty: 'Instalación certificada y documentada',
    includes: [
      'Diseño de red cableada Ethernet y cobertura Wi-Fi / Mesh sin zonas muertas',
      'Tendido y organización de cableado estructurado para negocios y chalets',
      'Instalación de switches, puntos de acceso y armarios rack',
      'Separación de red corporativa, invitados y cámaras/TPV',
      'Documentación clara de conexiones y claves de administración',
    ],
    idealFor: 'Oficinas, chalets de la Sierra con muros gruesos y locales con mala señal Wi-Fi.',
    faqs: [
      {
        question: '¿Es compatible con mi router de fibra actual?',
        answer:
          'Sí. Integramos la red profesional directamente con tu operador actual (Movistar, Digi, Orange, Vodafone u operadores locales) para aprovechar toda la velocidad contratada.',
      },
    ],
  },
  {
    id: 'internet-comunicaciones',
    number: '05.',
    title: 'Internet y comunicaciones',
    seoTitle: 'Internet, routers y VPN en la Sierra de Madrid | ID Sierra',
    category: 'Redes y Seguridad',
    audience: 'Empresa',
    shortDescription:
      'Configuración avanzada de routers, optimización de enlaces de fibra, acceso VPN seguro para teletrabajo y estabilidad en videollamadas.',
    fullDescription:
      'Auditamos tu conexión de Internet desde el punto de entrada hasta cada puesto de trabajo para eliminar cuellos de botella, configurar redirección de puertos o VPN de empresa y garantizar comunicaciones fiables.',
    priceLabel: 'Presupuesto previo',
    priceNote: 'Sin compromiso · remoto o in situ',
    turnaround: '24 h laborables',
    warranty: 'Configuración probada con el cliente',
    includes: [
      'Configuración segura de routers neutros y de operador',
      'Optimización de canales, DNS y prioridad de tráfico para videollamadas',
      'Implantación de acceso VPN para conectarse a la oficina desde casa',
      'Solución de problemas de doble NAT, IP fija y telefonía IP',
      'Comprobación de rendimiento real por cable y Wi-Fi',
    ],
    idealFor: 'Profesionales que teletrabajan y pymes con varias sedes o acceso remoto.',
    faqs: [
      {
        question: '¿Podéis ayudarme a conectar dos oficinas o trabajar desde casa como si estuviera allí?',
        answer:
          'Sí. Configuramos túneles VPN cifrados para acceder a carpetas compartidas y programas de gestión desde cualquier lugar sin exponer tu servidor a Internet.',
      },
    ],
  },
  {
    id: 'nube-copias-seguridad',
    number: '06.',
    title: 'Servicios en la nube y copias de seguridad',
    seoTitle: 'Servicios en la nube y copias de seguridad | ID Sierra',
    category: 'Datos y Nube',
    audience: 'Empresa',
    shortDescription:
      'Almacenamiento seguro, sincronización en la nube, correo profesional y copias de seguridad automatizadas frente a averías o ransomware.',
    fullDescription:
      'Protegemos la información clave de tu hogar o negocio combinando respaldo local y copia externa en la nube. También migramos correos y archivos para que puedas acceder a tus documentos con seguridad desde cualquier dispositivo.',
    priceLabel: 'A medida',
    priceNote: 'Según capacidad y número de usuarios',
    turnaround: '24 – 48 h de despliegue',
    warranty: 'Pruebas periódicas de restauración',
    includes: [
      'Configuración de copias de seguridad automatizadas locales y en la nube',
      'Soluciones de almacenamiento y acceso remoto seguro a archivos',
      'Migración de correo corporativo y carpetas compartidas en la nube',
      'Protección contra ransomware y verificación en dos pasos (2FA)',
      'Recuperación de archivos y revisión de discos en caso de fallo',
    ],
    idealFor: 'Negocios que manejan facturación, clientes y proyectos y familias con archivo fotográfico.',
    faqs: [
      {
        question: '¿Una carpeta en Google Drive o OneDrive ya es una copia de seguridad?',
        answer:
          'No completamente. La sincronización replica borrados accidentales y cifrados por virus; por eso combinamos copias independientes con historial de versiones.',
      },
    ],
  },
  {
    id: 'venta-asesoramiento-equipos',
    number: '07.',
    title: 'Venta y asesoramiento de equipos informáticos',
    seoTitle: 'Venta y asesoramiento de equipos informáticos | ID Sierra',
    category: 'Reparación',
    audience: 'Particular',
    shortDescription:
      'Equipos de sobremesa, portátiles, componentes y periféricos recomendados según tu uso real y presupuesto, entregados listos para trabajar.',
    fullDescription:
      'Te evitamos pagar de más por prestaciones que no necesitas o comprar equipos cortos de memoria y almacenamiento. Seleccionamos hardware fiable, lo preparamos en limpio y trasladamos todos tus datos y programas desde el ordenador antiguo.',
    priceLabel: 'Presupuesto cerrado',
    priceNote: 'Sin compromiso · entrega configurada',
    turnaround: 'Según disponibilidad de fabricante',
    warranty: 'Garantía oficial + puesta en marcha',
    includes: [
      'Asesoramiento honesto comparando marcas y durabilidad real',
      'Suministro de ordenadores de sobremesa, portátiles, monitores e impresoras',
      'Instalación inicial, actualizaciones y configuración de seguridad',
      'Traspaso completo de documentos, fotos, correo y certificados',
      'Puesta en marcha en tu domicilio u oficina si lo necesitas',
    ],
    idealFor: 'Quienes buscan renovar equipo sin complicaciones técnicas ni sorpresas.',
    faqs: [
      {
        question: '¿Entregáis el ordenador nuevo con mis datos ya pasados?',
        answer:
          'Sí. Preparamos el equipo y migramos tus carpetas, correo y programas compatibles para que puedas empezar a usarlo desde el primer minuto.',
      },
    ],
  },
  {
    id: 'equipos-reacondicionados-montaje-medida',
    number: '08.',
    title: 'Equipos reacondicionados y montaje a medida',
    seoTitle: 'Equipos reacondicionados y montaje a medida | ID Sierra',
    category: 'Reparación',
    audience: 'Ambos',
    shortDescription:
      'Ordenadores profesionales reacondicionados, revisados y garantizados, además de montaje de PC a medida para oficina, estudio, diseño o gaming.',
    fullDescription:
      'Seleccionamos equipos de gama profesional reacondicionados con almacenamiento SSD y memoria verificada para ofrecer gran durabilidad a un coste contenido. Si necesitas un rendimiento específico, también diseñamos y montamos tu ordenador de sobremesa por piezas, probado bajo carga y entregado listo para trabajar.',
    priceLabel: 'Presupuesto a medida',
    priceNote: 'Revisados, probados y con garantía',
    turnaround: '2 – 5 días laborables según componentes',
    warranty: 'Garantía directa en equipo y montaje',
    includes: [
      'Portátiles y sobremesa profesionales reacondicionados con SSD y revisión térmica',
      'Diseño y montaje de PC a medida para oficina, CAD, edición o gaming',
      'Selección equilibrada de componentes sin cuellos de botella ni sobreprecio',
      'Instalación limpia de sistema operativo, controladores y pruebas de estabilidad',
      'Migración opcional de datos desde tu ordenador anterior',
    ],
    idealFor: 'Empresas que renuevan varios puestos, estudiantes, creadores y particulares que buscan fiabilidad.',
    faqs: [
      {
        question: '¿Qué diferencia hay entre un equipo reacondicionado profesional y uno de segunda mano?',
        answer:
          'Los equipos reacondicionados que suministramos provienen de gama empresarial, se limpian y revisan por completo, llevan disco y batería comprobados e incluyen garantía directa de ID Sierra.',
      },
    ],
  },
  {
    id: 'recuperacion-avanzada-datos',
    number: '09.',
    title: 'Recuperación avanzada de datos',
    seoTitle: 'Recuperación avanzada de datos en Galapagar | ID Sierra',
    category: 'Datos y Nube',
    audience: 'Ambos',
    shortDescription:
      'Diagnóstico y rescate de archivos en discos duros HDD, unidades SSD, pendrives y tarjetas dañadas, borrados accidentales o particiones corruptas.',
    fullDescription:
      'Cuando un disco deja de aparecer, emite ruidos o se formatea por error, evitar seguir escribiendo en él es decisivo. Evaluamos el alcance del fallo en nuestro taller de Galapagar, realizamos clonación segura sector a sector cuando es viable y coordinamos laboratorio especializado en fallos físicos críticos.',
    priceLabel: 'Diagnóstico previo',
    priceNote: 'Presupuesto antes de recuperar',
    turnaround: '24 – 72 h en fallos lógicos',
    warranty: 'Confidencialidad total de tus archivos',
    includes: [
      'Diagnóstico sin escritura destructiva en discos HDD, SSD, USB y tarjetas SD',
      'Recuperación de archivos borrados, particiones dañadas o discos que piden formateo',
      'Clonación segura de unidades con sectores defectuosos antes de su deterioro total',
      'Traspaso de los datos recuperados a un disco nuevo o copia de seguridad segura',
      'Derivación y gestión con laboratorio de cámara limpia si existe avería mecánica grave',
    ],
    idealFor: 'Particulares con fotos o documentos importantes y empresas con bases de datos o contabilidad.',
    commonCases: [
      'El disco externo ya no aparece en el ordenador o pide formatear',
      'El disco hace clics o ruidos extraños al encenderlo',
      'Has borrado una carpeta o formateado una tarjeta por error',
      'Un pendrive o la tarjeta SD de la cámara da error de lectura',
      'El ordenador no arranca y dentro están las fotos o la contabilidad',
    ],
    process: [
      {
        title: 'Deja de usar el dispositivo',
        text: 'Apágalo y desconéctalo. Cada intento de lectura o programa de reparación puede sobrescribir lo que aún es recuperable.',
      },
      {
        title: 'Diagnóstico sin escritura',
        text: 'En el taller de Galapagar comprobamos si el fallo es lógico o físico sin escribir nada en la unidad.',
      },
      {
        title: 'Presupuesto y clonación',
        text: 'Con el alcance claro te damos presupuesto. Si es viable, clonamos la unidad sector a sector antes de que se deteriore más.',
      },
      {
        title: 'Entrega de tus archivos',
        text: 'Recibes los datos recuperados en un disco nuevo o en una copia de seguridad. Si la avería es mecánica grave, gestionamos el laboratorio de cámara limpia.',
      },
    ],
    faqs: [
      {
        question: '¿Qué debo hacer si mi disco duro hace ruido o no se abre?',
        answer:
          'Apágalo y desconéctalo de inmediato. No ejecutes programas de reparación ni intentos repetidos de lectura, ya que podrían dañar los platos o sobrescribir archivos recuperables.',
      },
      {
        question: '¿Se pueden recuperar archivos después de formatear?',
        answer:
          'En muchos casos sí, siempre que no se haya seguido escribiendo en la unidad. Por eso conviene dejar de usarla en cuanto notes el error y traerla tal cual está.',
      },
      {
        question: '¿Y si el disco tiene una avería mecánica?',
        answer:
          'Lo valoramos en el diagnóstico. Si necesita cámara limpia, gestionamos el envío a un laboratorio especializado y te informamos del presupuesto antes de seguir adelante.',
      },
      {
        question: '¿Quién ve mis archivos durante la recuperación?',
        answer:
          'Tratamos todo el contenido como confidencial: solo comprobamos que los archivos recuperados se abren correctamente antes de entregártelos.',
      },
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'cuando-cambiar-disco-duro-por-ssd-nvme',
    title: 'Cómo saber si tu portátil necesita un SSD NVMe antes de comprar otro',
    seoTitle: 'Cómo saber si tu portátil lento necesita un SSD NVMe',
    seoDescription:
      'Señales claras para identificar si tu ordenador lento solo necesita un cambio a disco SSD NVMe o más memoria RAM. Guía práctica de soporte técnico de ID Sierra.',
    topic: 'Hardware',
    publishedDate: '12 dic 2026',
    isoDate: '2026-12-12',
    readingMinutes: 5,
    author: 'Equipo técnico ID Sierra',
    authorRole: 'Soporte de hardware en Galapagar',
    excerpt:
      'Antes de jubilar un ordenador de cuatro o cinco años, revisa el uso de disco y memoria en el Administrador de tareas. En muchos casos basta una ampliación para recuperar fluidez.',
    featured: true,
    difficulty: 'Básico',
    relatedServiceId: 'reparacion-mantenimiento',
    relatedZoneSlugs: ['galapagar', 'el-escorial-san-lorenzo', 'collado-villalba'],
    sections: [
      {
        heading: '1. El síntoma más fiable: disco al 100 % en reposo',
        paragraphs: [
          'Muchos usuarios piensan que su procesador está obsoleto cuando Windows tarda más de dos minutos en quedar listo. Sin embargo, al abrir el Administrador de tareas suele verse la CPU al 15 % y el disco clavado al 100 %.',
          'Los discos mecánicos (HDD) rondan los 120 MB/s. Un SSD SATA multiplica esa cifra por cuatro y un SSD NVMe actual supera los 3.000 MB/s en lectura secuencial.',
        ],
        steps: [
          'Pulsa Ctrl + Mayús + Esc para abrir el Administrador de tareas.',
          'Abre la pestaña Rendimiento y selecciona el bloque Disco 0.',
          'Comprueba si indica HDD o SSD y si el porcentaje sube al 100 % al abrir programas.',
          'Revisa la memoria RAM: si supera el 85 % con tus tareas normales, conviene ampliar de 8 GB a 16 GB.',
        ],
      },
      {
        heading: '2. Comprobar la salud básica del disco desde consola',
        paragraphs: [
          'Si además de lentitud notas bloqueos de varios segundos o errores al guardar archivos, comprueba el estado básico de salud de la unidad desde PowerShell.',
        ],
        command: {
          label: 'PowerShell (Windows 10 / 11)',
          code: 'Get-PhysicalDisk | Select-Object FriendlyName, MediaType, HealthStatus, Size',
        },
      },
      {
        heading: '3. ¿Compensa ampliar un equipo de hace varios años?',
        paragraphs: [
          'Si el procesador sigue siendo válido para tu uso diario (por ejemplo Intel Core i5/i7 de 8.ª generación en adelante o AMD Ryzen 3000+) y la pantalla y batería responden bien, pasar a SSD y ampliar RAM alarga su vida útil varios años por mucho menos que un equipo nuevo.',
          'En ordenadores muy antiguos o con varias averías físicas acumuladas, te asesoramos honestamente sobre si es preferible renovar.',
        ],
      },
    ],
    summaryTip:
      'Haz siempre copia de tus documentos antes de abrir el equipo o clonar el disco. Si prefieres no asumir riesgos, en ID Sierra lo hacemos sin perder tus datos.',
  },
  {
    slug: 'mejorar-cobertura-wifi-chalets-oficinas-sierra',
    title: 'Wi-Fi lento o con cortes en chalets y oficinas: 6 ajustes antes de cambiar de router',
    seoTitle: 'Wi-Fi lento o con cortes: 6 ajustes sin cambiar de router',
    seoDescription:
      'Cómo diagnosticar interferencias Wi-Fi, elegir el canal correcto y cuándo instalar cableado estructurado o puntos de acceso en viviendas y oficinas.',
    topic: 'Redes Wi-Fi',
    publishedDate: '4 dic 2026',
    isoDate: '2026-12-04',
    readingMinutes: 6,
    author: 'Equipo técnico ID Sierra',
    authorRole: 'Especialistas en redes y cableado',
    excerpt:
      'En viviendas amplias y chalets de la Sierra con muros gruesos o varias plantas, contratar más megas de fibra no resuelve las zonas muertas. Así se diagnostica correctamente.',
    difficulty: 'Básico',
    relatedServiceId: 'redes-cableado-estructurado',
    relatedZoneSlugs: ['torrelodones', 'el-escorial-san-lorenzo', 'soto-del-real-guadalix'],
    sections: [
      {
        heading: '1. La prueba obligatoria por cable Ethernet',
        paragraphs: [
          'Antes de reclamar a tu operadora, conecta un ordenador directamente al router con un cable Ethernet Cat5e o Cat6 y ejecuta una prueba de velocidad. Si recibes cerca del 90 % de tu tarifa contratada, el cuello de botella está en tu red Wi-Fi interna.',
        ],
      },
      {
        heading: '2. Banda de 2,4 GHz frente a 5 GHz',
        paragraphs: [
          'La banda de 2,4 GHz atraviesa mejor los muros pero sufre más interferencias y menor velocidad. Para teletrabajo, videollamadas y ordenadores principales conviene priorizar 5 GHz cerca de un punto de acceso.',
        ],
        steps: [
          'Evita colocar el router dentro de armarios metálicos, detrás del televisor o junto al suelo.',
          'Fija canales no solapados en 2,4 GHz (1, 6 u 11).',
          'Comprueba que el cableado hacia las plantas superiores soporte Gigabit (Cat5e/Cat6 de 8 hilos).',
          'En varias plantas, prioriza puntos de acceso cableados frente a repetidores de enchufe económicos.',
        ],
      },
      {
        heading: '3. Repetidores sencillos frente a red cableada estructurada',
        paragraphs: [
          'Un repetidor puesto donde ya casi no llega señal reduce drásticamente el rendimiento y provoca microcortes al cambiar de habitación. Llevar un cable Ethernet hasta un segundo punto de acceso o un sistema Mesh con retorno por cable ofrece cobertura estable real en toda la casa u oficina.',
        ],
      },
    ],
    summaryTip:
      'Muchas viviendas y locales de Galapagar y la Sierra cuentan con canalizaciones interiores que permiten pasar cable de red sin obras visibles.',
  },
  {
    slug: 'regla-copias-seguridad-3-2-1-pymes',
    title: 'La regla 3-2-1 para copias de seguridad: evita perder datos por ransomware o avería',
    seoTitle: 'Regla 3-2-1 de copias de seguridad para pymes y hogares',
    seoDescription:
      'Guía práctica para aplicar copias de seguridad 3-2-1 en pymes, autónomos y hogares: respaldo local, nube externa y pruebas de restauración.',
    topic: 'Seguridad',
    publishedDate: '26 nov 2026',
    isoDate: '2026-11-26',
    readingMinutes: 5,
    author: 'Equipo técnico ID Sierra',
    authorRole: 'Nube y copias de seguridad',
    excerpt:
      'Tener un disco duro externo enchufado permanentemente al ordenador no te protege frente a un cifrado por ransomware ni frente a una subida de tensión. Así se estructura un respaldo seguro.',
    difficulty: 'Intermedio',
    relatedServiceId: 'nube-copias-seguridad',
    relatedZoneSlugs: ['collado-villalba', 'colmenar-viejo-tres-cantos', 'madrid'],
    sections: [
      {
        heading: 'Qué significa exactamente la regla 3-2-1',
        paragraphs: [
          'Es el estándar práctico más sencillo para cualquier oficina, comercio o familia que quiera proteger sus documentos y facturación.',
        ],
        steps: [
          '3 copias de tus datos importantes: el original y dos respaldos.',
          '2 soportes distintos: por ejemplo, disco/NAS local y almacenamiento en la nube.',
          '1 copia fuera del inmueble: en la nube cifrada o en una unidad externa guardada en otro lugar.',
        ],
      },
      {
        heading: 'Comprueba que la restauración funciona de verdad',
        paragraphs: [
          'El fallo más habitual no es carecer de copia, sino descubrir demasiado tarde que llevaba semanas sin ejecutarse o que una carpeta clave quedó excluida. Reserva unos minutos periódicamente para restaurar dos o tres archivos de prueba.',
        ],
      },
      {
        heading: 'Sincronización en la nube no es lo mismo que backup',
        paragraphs: [
          'Los discos en la nube sincronizan cambios al instante: si un equipo borra archivos por error o sufre un virus, la modificación puede copiarse también a la nube. Utiliza siempre copias con historial de versiones o respaldo independiente.',
        ],
      },
    ],
    summaryTip:
      'Si necesitas implantar un sistema automático de copias locales y en la nube para tu empresa en la Sierra de Madrid, consúltanos sin compromiso.',
  },
  {
    slug: 'solucionar-ordenador-no-enciende-windows',
    title: 'Mi ordenador Windows no arranca o se queda en pantalla negra: checklist rápido',
    seoTitle: 'Windows no arranca o pantalla negra: checklist rápido',
    seoDescription:
      'Comprobaciones seguras cuando un PC o portátil no enciende o muestra pantalla negra tras actualizar Windows.',
    topic: 'Windows',
    publishedDate: '18 nov 2026',
    isoDate: '2026-11-18',
    readingMinutes: 4,
    author: 'Equipo técnico ID Sierra',
    authorRole: 'Soporte técnico en Galapagar',
    excerpt:
      'Antes de pensar que la placa base está averiada, descarta carga residual, periféricos USB en conflicto y fallos del controlador de vídeo tras una actualización.',
    difficulty: 'Básico',
    relatedServiceId: 'reparacion-mantenimiento',
    relatedZoneSlugs: ['el-escorial-san-lorenzo', 'moralzarzal-alpedrete-guadarrama', 'galapagar'],
    sections: [
      {
        heading: '1. Descarga de energía residual',
        paragraphs: [
          'En muchos portátiles modernos con USB-C el circuito de carga queda bloqueado tras una suspensión fallida o una pequeña variación eléctrica.',
        ],
        steps: [
          'Desconecta el cargador y cualquier memoria USB, disco externo o pantalla secundaria.',
          'Mantén pulsado el botón de encendido durante 30 segundos seguidos.',
          'Vuelve a conectar solo el cargador original e intenta encender de nuevo.',
        ],
      },
      {
        heading: '2. Reiniciar el controlador gráfico',
        paragraphs: [
          'Si escuchas los ventiladores pero la pantalla sigue negra, pulsa simultáneamente Win + Ctrl + Mayús + B para reiniciar el controlador gráfico.',
        ],
      },
      {
        heading: '3. Revisar integridad de Windows',
        paragraphs: [
          'Si logras entrar en modo seguro o recuperar escritorio de forma intermitente, ejecuta la comprobación estándar de archivos de sistema.',
        ],
        command: {
          label: 'CMD (Administrador)',
          code: 'sfc /scannow',
        },
      },
    ],
    summaryTip:
      'Si el equipo se mojó o percibes olor eléctrico, desconéctalo de la corriente y no vuelvas a intentar encenderlo.',
  },
  {
    slug: 'mantenimiento-termico-portatil-sobrecalentamiento',
    title: 'Ventilador muy ruidoso y calor excesivo: cada cuánto limpiar tu portátil',
    seoTitle: 'Portátil ruidoso y caliente: cada cuánto limpiarlo',
    seoDescription:
      'Por qué se sobrecalienta un portátil, qué temperaturas son habituales y cuándo conviene realizar limpieza interna y cambio de pasta térmica.',
    topic: 'Mantenimiento',
    publishedDate: '9 nov 2026',
    isoDate: '2026-11-09',
    readingMinutes: 4,
    author: 'Equipo técnico ID Sierra',
    authorRole: 'Mantenimiento de equipos',
    excerpt:
      'El polvo acumulado en el disipador hace que el equipo pierda rendimiento, haga ruido constante y degrade antes la batería. Señales claras para actuar a tiempo.',
    difficulty: 'Básico',
    relatedServiceId: 'reparacion-mantenimiento',
    relatedZoneSlugs: ['torrelodones', 'moralzarzal-alpedrete-guadarrama', 'galapagar'],
    sections: [
      {
        heading: 'Temperaturas orientativas en trabajo de oficina',
        paragraphs: [
          'En tareas habituales (navegador, correo, documentos), lo normal es moverse entre 40 °C y 65 °C. Superar de forma constante los 85 °C en reposo indica que la refrigeración necesita revisión.',
        ],
      },
      {
        heading: 'Evita usar aire comprimido desde fuera',
        paragraphs: [
          'Soplar aire a presión hacia las rejillas exteriores suele compactar la pelusa dentro del ventilador. La limpieza correcta implica abrir el equipo, retirar el polvo del disipador y renovar la pasta térmica.',
        ],
        steps: [
          'Apoya siempre el portátil sobre superficies firmes y despejadas.',
          'Revisa que las salidas de aire laterales o traseras no queden tapadas.',
          'Realiza mantenimiento interno cada 18 – 24 meses si notas ruido creciente.',
        ],
      },
    ],
    summaryTip:
      'Un mantenimiento preventivo a tiempo suele evitar averías mucho más costosas en placa base o batería.',
  },
  {
    slug: 'detectar-phishing-facturas-falsas-pymes',
    title: 'Cómo detectar correos de phishing y facturas falsas antes de hacer clic',
    seoTitle: 'Cómo detectar correos de phishing y facturas falsas',
    seoDescription:
      'Recomendaciones prácticas de ciberseguridad para pymes y particulares frente a fraudes por correo electrónico, suplantación de bancos y enlaces maliciosos.',
    topic: 'Seguridad',
    publishedDate: '30 oct 2026',
    isoDate: '2026-10-30',
    readingMinutes: 5,
    author: 'Equipo técnico ID Sierra',
    authorRole: 'Redes y seguridad informática',
    excerpt:
      'La mayoría de incidentes de seguridad empiezan con un correo aparentemente urgente de un banco, proveedor o empresa de mensajería.',
    difficulty: 'Intermedio',
    relatedServiceId: 'nube-copias-seguridad',
    relatedZoneSlugs: ['las-rozas-majadahonda', 'madrid', 'colmenar-viejo-tres-cantos'],
    sections: [
      {
        heading: 'Cuatro comprobaciones rápidas antes de abrir adjuntos',
        paragraphs: [
          'Aplicar estos cuatro filtros durante diez segundos evita casi todos los intentos de suplantación habituales en pequeñas empresas.',
        ],
        steps: [
          'Revisa siempre la dirección completa del remitente, no solo el nombre visible.',
          'Desconfía de mensajes con urgencia extrema, bloqueos de cuenta o recargos inmediatos.',
          'Pasa el cursor por encima del enlace antes de pulsar para verificar el dominio real.',
          'Si un proveedor notifica un cambio de cuenta bancaria, confírmalo llamando al teléfono que ya tenías guardado.',
        ],
      },
      {
        heading: 'Si ya introdujiste tus credenciales',
        paragraphs: [
          'Cambia la contraseña desde otro dispositivo seguro, cierra las sesiones activas, activa la verificación en dos pasos (2FA) y comprueba que no existan reglas automáticas de reenvío en tu correo.',
        ],
      },
    ],
    summaryTip:
      'Si sospechas que tu equipo o correo ha sido comprometido, desconéctalo de la red y llámanos al 616 99 17 41 para revisarlo cuanto antes.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-desplazamiento',
    audience: 'Ambos',
    question: '¿Cobráis desplazamiento por acudir a domicilio en Galapagar y la Sierra?',
    answer:
      'No. En ID Sierra ofrecemos asistencia técnica in situ sin coste de desplazamiento dentro de Galapagar y nuestra área de servicio habitual en la Sierra Noroeste de Madrid.',
  },
  {
    id: 'faq-remoto',
    audience: 'Ambos',
    question: '¿Cómo funciona vuestro soporte técnico remoto con Splashtop?',
    answer:
      'Si la incidencia es de software, correo, impresoras o configuración, llámanos o escríbenos por WhatsApp al 616 99 17 41. Abre Splashtop SOS, pásanos el código temporal de 9 dígitos y resolvemos el problema viendo tu pantalla con total seguridad.',
  },
  {
    id: 'faq-findes',
    audience: 'Empresa',
    question: '¿Tenéis disponibilidad los fines de semana para urgencias o empresas?',
    answer:
      'Sí. Ofrecemos atención y soporte prioritario con disponibilidad los 7 días de la semana según necesidad, especialmente orientado a empresas, comercios y clientes con iguala de mantenimiento.',
  },
  {
    id: 'faq-municipios',
    audience: 'Ambos',
    question: '¿En qué municipios de la Sierra y Madrid dais servicio presencial?',
    answer:
      'Entre nuestros ejemplos más habituales están Galapagar, El Escorial, San Lorenzo de El Escorial, Collado Villalba, Torrelodones, Las Rozas, Majadahonda, Moralzarzal, Alpedrete, Guadarrama, Colmenar Viejo, Tres Cantos, Soto del Real, Buitrago del Lozoya y el eje norte / A-6 de Madrid capital. No obstante, también acudimos a urbanizaciones, pueblos cercanos y otros puntos de la Comunidad de Madrid, y atendemos cualquier ubicación en remoto con Splashtop SOS.',
  },
  {
    id: 'faq-venta',
    question: '¿Vendéis ordenadores y configuráis los equipos nuevos con mis datos?',
    answer:
      'Sí. Asesoramos en la compra de ordenadores de sobremesa, portátiles, componentes y periféricos, y los entregamos listos para trabajar con tus programas, correo y archivos trasladados.',
  },
];
