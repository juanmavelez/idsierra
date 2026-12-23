import type { BlogArticle, FaqItem, ServiceItem } from '../types/site';

export const BUSINESS_INFO = {
  name: 'ID Sierra',
  brandFullName: 'Informática de la Sierra',
  legalName: 'Informática de la Sierra (ID Sierra)',
  domain: 'https://www.idsierra.net',
  tagline: 'Informático a domicilio y reparación de ordenadores en Galapagar y la Sierra de Madrid',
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
    { label: 'Teléfono fijo', display: '91 858 82 04', href: 'tel:+34918588204' },
    { label: 'Otro móvil', display: '690 82 84 20', href: 'tel:+34690828420' },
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
    'Vamos a tu casa u oficina sin cobrar el desplazamiento en Galapagar y alrededores. También recogemos el equipo o te atendemos en el taller con cita previa.',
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
  { value: '0 €', label: 'Desplazamiento en Galapagar y alrededores' },
  { value: '7 días', label: 'Urgencias también en fin de semana' },
  { value: 'A domicilio y remoto', label: 'Para particulares y empresas' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'soporte-in-situ-remoto',
    number: '01.',
    title: 'Soporte técnico a domicilio y asistencia remota',
    seoTitle: 'Soporte técnico a domicilio y asistencia remota | ID Sierra',
    category: 'Reparación',
    audience: 'Ambos',
    shortDescription:
      'Vamos a tu casa u oficina sin cobrar el desplazamiento en la zona, o nos conectamos en remoto para arreglar fallos de software y configuración.',
    fullDescription:
      'No siempre se puede desenchufar el ordenador y llevarlo a un taller. Vamos a tu casa o negocio en Galapagar y la Sierra de Madrid, o nos conectamos en remoto con tu permiso para arreglar en el momento problemas de correo, impresoras o sistema.',
    priceLabel: '0 € desplazamiento',
    priceNote: 'Presupuesto cerrado según el trabajo',
    turnaround: 'En el día según disponibilidad',
    warranty: 'Garantía directa sobre la reparación',
    includes: [
      'Vamos a tu casa u oficina sin cobrar el desplazamiento en Galapagar y nuestra zona habitual de la Sierra',
      'Nos conectamos en remoto con Splashtop SOS y un código temporal que tú nos das',
      'Configuramos impresoras, escáneres y puestos de teletrabajo',
      'Arreglamos bloqueos, lentitud y errores de Windows o macOS',
      'Al terminar te explicamos qué ha pasado y cómo evitar que se repita',
    ],
    idealFor: 'Particulares, personas que teletrabajan y oficinas que necesitan una respuesta rápida.',
    commonCases: [
      'La impresora o el escáner han dejado de funcionar',
      'El ordenador va lento o se queda bloqueado',
      'El correo no envía o no recibe',
      'Windows o macOS dan un error que no sabes resolver',
      'Hay que dejar listo un puesto para teletrabajar',
    ],
    process: [
      {
        title: 'Nos cuentas qué pasa',
        text: 'Por teléfono o WhatsApp. Puedes mandarnos una foto de la pantalla o del error.',
      },
      {
        title: 'Primero, en remoto',
        text: 'Si es un fallo de software, nos conectamos con Splashtop SOS y lo arreglamos en el momento.',
      },
      {
        title: 'Si hace falta, vamos',
        text: 'Vamos a tu casa u oficina, en el día según disponibilidad, sin cobrar el desplazamiento en la zona.',
      },
      {
        title: 'Presupuesto y explicación',
        text: 'Te damos un presupuesto cerrado según el trabajo y, al terminar, te explicamos la causa.',
      },
    ],
    faqs: [
      {
        question: '¿Cobráis el desplazamiento por venir a casa?',
        answer:
          'No. Vamos a tu casa u oficina sin cobrar el desplazamiento en Galapagar y en nuestra zona habitual de la Sierra Noroeste de Madrid.',
      },
      {
        question: '¿Es seguro el acceso remoto a mi ordenador?',
        answer:
          'Sí. Usamos Splashtop SOS: solo nos conectamos mientras tú autorizas la sesión con un código temporal de 9 dígitos, y ves en todo momento lo que hace el técnico.',
      },
    ],
  },
  {
    id: 'reparacion-mantenimiento',
    number: '02.',
    title: 'Reparación y mantenimiento de ordenadores y portátiles',
    seoTitle: 'Reparación de ordenadores y portátiles | ID Sierra',
    category: 'Reparación',
    audience: 'Ambos',
    shortDescription:
      'Reparamos ordenadores de sobremesa y portátiles: discos SSD, memoria RAM, fuentes, pantallas, baterías, virus y limpieza interna.',
    fullDescription:
      'Revisamos ordenadores que van lentos, no arrancan, se apagan por el calor o dan fallos de disco. Antes de cambiar ninguna pieza te decimos si compensa reparar, ampliar o comprar otro.',
    priceLabel: 'Presupuesto previo',
    priceNote: 'Te decimos qué falla antes de reparar',
    turnaround: '24 – 72 h según pieza en stock',
    warranty: 'Garantía en mano de obra y componentes',
    includes: [
      'Revisamos placa base, fuente de alimentación, memoria y disco',
      'Ampliamos a SSD y más memoria RAM conservando tus archivos y programas',
      'Limpiamos el interior y cambiamos la pasta térmica',
      'Reinstalamos el sistema operativo en limpio y lo dejamos a punto',
      'Quitamos virus, malware y ventanas emergentes',
    ],
    idealFor: 'Ordenadores lentos, portátiles que se calientan o PC que no encienden.',
    commonCases: [
      'El ordenador tarda minutos en arrancar o el disco aparece al 100 % en el Administrador de tareas',
      'El portátil no enciende o se queda en pantalla negra tras una actualización de Windows',
      'El ventilador suena sin parar y el equipo se apaga por el calor',
      'Aparecen ventanas emergentes, virus o programas que no has instalado',
      'Da errores al guardar archivos o se bloquea varios segundos porque el disco empieza a fallar',
      'La pantalla está dañada o la batería ya no aguanta',
    ],
    process: [
      {
        title: 'Nos cuentas qué le pasa',
        text: 'Por teléfono o WhatsApp. Si el fallo es de software, podemos verlo en remoto sin mover el ordenador.',
      },
      {
        title: 'Diagnóstico en el taller',
        text: 'Lo recogemos en tu casa sin coste en la zona, o lo traes con cita. En el taller de Galapagar revisamos alimentación, memoria, disco y temperatura.',
      },
      {
        title: 'Presupuesto antes de reparar',
        text: 'Antes de cambiar ninguna pieza te decimos qué falla y si compensa reparar, ampliar o comprar otro.',
      },
      {
        title: 'Reparación y entrega',
        text: 'Copiamos o clonamos tus datos antes de tocar nada y te devolvemos el ordenador probado y listo para usar.',
      },
    ],
    faqs: [
      {
        question: '¿Perderé mis documentos y fotos al ampliar o reparar el equipo?',
        answer:
          'No. Antes de tocar el disco hacemos copia de seguridad o lo clonamos, para que conserves tus carpetas, correos y programas.',
      },
      {
        question: '¿Compensa reparar un ordenador de hace varios años?',
        answer:
          'Depende del procesador y del estado general. Si todavía te vale para el día a día y la pantalla y la batería aguantan, pasar a SSD y ampliar la memoria le da varios años más por mucho menos de lo que cuesta uno nuevo. Si acumula varias averías físicas, te lo decimos antes de que gastes en él.',
      },
      {
        question: '¿Tengo que llevar el ordenador al taller?',
        answer:
          'No hace falta. Lo recogemos y te lo devolvemos sin cobrar el desplazamiento en Galapagar y nuestra zona habitual de la Sierra. Si prefieres traerlo, en el taller de Galapagar atendemos con cita previa. Los problemas de software se pueden resolver en remoto.',
      },
      {
        question: '¿Cada cuánto conviene hacer una limpieza interna?',
        answer:
          'Como orientación, cada 18 – 24 meses si notas que el ventilador hace cada vez más ruido. Abrimos el equipo, quitamos el polvo del disipador y cambiamos la pasta térmica. Soplar aire a presión desde fuera suele apelmazar la pelusa dentro del ventilador.',
      },
    ],
  },
  {
    id: 'igualas-mantenimiento',
    number: '03.',
    title: 'Planes de mantenimiento informático para empresas',
    seoTitle: 'Igualas de mantenimiento informático para pymes | ID Sierra',
    category: 'Empresas',
    audience: 'Empresa',
    shortDescription:
      'Soporte prioritario y revisiones preventivas para oficinas y negocios de la Sierra de Madrid: en tu oficina, en remoto y con disponibilidad 7 días.',
    fullDescription:
      'Para pymes, despachos y comercios que no pueden permitirse horas paradas. Nos ocupamos de los ordenadores, los servidores, las copias de seguridad y las comunicaciones por una cuota clara, y hablas siempre con un técnico que conoce tu instalación.',
    priceLabel: 'A medida',
    priceNote: 'Según el número de equipos y la cobertura',
    turnaround: 'Atención prioritaria 7 días',
    warranty: 'Acuerdo de mantenimiento sin sorpresas',
    includes: [
      'Te atendemos en remoto y en tu oficina, sin cobrar el desplazamiento en nuestra zona habitual',
      'Revisamos ordenadores, portátiles, servidores y TPV antes de que fallen',
      'Vigilamos las copias de seguridad, el antivirus y las actualizaciones críticas',
      'Soporte prioritario los 7 días de la semana para urgencias del negocio',
      'Te aconsejamos cuándo y cómo renovar equipos y programas',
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
        text: 'Vamos a tu oficina y revisamos equipos, red y copias de seguridad para ver qué conviene resolver primero.',
      },
      {
        title: 'Propuesta de cuota',
        text: 'Una cuota mensual según el número de puestos y lo que necesites cubrir: horario base o 7 días, copias de seguridad, red y VPN.',
      },
      {
        title: 'Puesta al día',
        text: 'Dejamos actualizaciones, antivirus y copias funcionando antes de empezar el mantenimiento periódico.',
      },
      {
        title: 'Soporte continuo',
        text: 'Nos avisas por teléfono, WhatsApp o sesión remota y te atiende el técnico que conoce tu instalación. Además, pasamos por la oficina para las revisiones preventivas.',
      },
    ],
    faqs: [
      {
        question: '¿Cómo se contrata un plan de mantenimiento (iguala)?',
        answer:
          'Empezamos con una revisión gratuita de tus equipos y tu red. Con eso te proponemos una cuota mensual ajustada a tu tamaño real y a lo que necesitas.',
      },
      {
        question: '¿Qué pasa si la avería ocurre en fin de semana?',
        answer:
          'Fuera del horario base de lunes a viernes atendemos urgencias por WhatsApp. Si tu negocio abre en fin de semana, el plan puede incluir cobertura los 7 días.',
      },
      {
        question: '¿El plan incluye las visitas a la oficina?',
        answer:
          'Sí. En nuestra zona habitual no cobramos el desplazamiento. La frecuencia de las revisiones preventivas depende del tamaño de la oficina: bajo demanda en despachos pequeños y programadas en pymes con más puestos.',
      },
      {
        question: '¿Sirve para un autónomo o un despacho de dos o tres puestos?',
        answer:
          'Sí. Hay planes para entre uno y cuatro puestos, con soporte remoto y visitas bajo demanda.',
      },
    ],
  },
  {
    id: 'redes-cableado-estructurado',
    number: '04.',
    title: 'Instalación de redes Wi-Fi y cableado estructurado',
    seoTitle: 'Instalación de Wi-Fi y cableado estructurado | ID Sierra',
    category: 'Redes y seguridad',
    audience: 'Ambos',
    shortDescription:
      'Diseñamos e instalamos redes de cable Ethernet y Wi-Fi profesional en casas de varias plantas, chalets, oficinas y locales comerciales.',
    fullDescription:
      'Acabamos con los cortes y las zonas sin cobertura: puntos de acceso bien colocados, cableado estructurado Cat6, armarios rack ordenados y una red separada para los equipos de trabajo, los invitados y los dispositivos conectados (IoT).',
    priceLabel: 'Presupuesto a medida',
    priceNote: 'Estudio previo según metros y plantas',
    turnaround: '1 – 2 jornadas según instalación',
    warranty: 'Instalación certificada y documentada',
    includes: [
      'Diseñamos la red de cable Ethernet y el Wi-Fi o Mesh, sin zonas muertas',
      'Tendemos y ordenamos el cableado estructurado en negocios y chalets',
      'Instalamos switches, puntos de acceso y armarios rack',
      'Separamos la red de trabajo, la de invitados y la de cámaras o TPV',
      'Te dejamos documentadas las conexiones y las claves de administración',
    ],
    idealFor: 'Oficinas, chalets de la Sierra con muros gruesos y locales con mala señal Wi-Fi.',
    faqs: [
      {
        question: '¿Es compatible con mi router de fibra actual?',
        answer:
          'Sí. Conectamos la red a tu operador actual (Movistar, Digi, Orange, Vodafone u operadores locales) para que aproveches toda la velocidad contratada.',
      },
    ],
  },
  {
    id: 'internet-comunicaciones',
    number: '05.',
    title: 'Internet y comunicaciones',
    seoTitle: 'Internet, routers y VPN en la Sierra de Madrid | ID Sierra',
    category: 'Redes y seguridad',
    audience: 'Empresa',
    shortDescription:
      'Configuramos routers, sacamos partido a tu fibra, montamos una VPN segura para teletrabajar y dejamos las videollamadas estables.',
    fullDescription:
      'Revisamos tu conexión a Internet desde la entrada hasta cada puesto de trabajo para quitar cuellos de botella, configurar la redirección de puertos o la VPN de la empresa y dejar unas comunicaciones fiables.',
    priceLabel: 'Presupuesto previo',
    priceNote: 'Sin compromiso · en remoto o a domicilio',
    turnaround: '24 h laborables',
    warranty: 'Configuración probada contigo',
    includes: [
      'Configuramos con seguridad routers neutros y de operador',
      'Ajustamos canales, DNS y prioridad de tráfico para videollamadas',
      'Montamos una VPN para conectarte a la oficina desde casa',
      'Resolvemos problemas de doble NAT, IP fija y telefonía IP',
      'Medimos la velocidad real por cable y por Wi-Fi',
    ],
    idealFor: 'Profesionales que teletrabajan y pymes con varias sedes o acceso remoto.',
    faqs: [
      {
        question: '¿Podéis ayudarme a conectar dos oficinas o trabajar desde casa como si estuviera allí?',
        answer:
          'Sí. Configuramos túneles VPN cifrados para que entres a las carpetas compartidas y a los programas de gestión desde cualquier sitio, sin exponer tu servidor a Internet.',
      },
    ],
  },
  {
    id: 'nube-copias-seguridad',
    number: '06.',
    title: 'Servicios en la nube y copias de seguridad',
    seoTitle: 'Servicios en la nube y copias de seguridad | ID Sierra',
    category: 'Datos y nube',
    audience: 'Empresa',
    shortDescription:
      'Almacenamiento seguro, archivos sincronizados en la nube, correo profesional y copias de seguridad automáticas contra averías o ransomware.',
    fullDescription:
      'Protegemos lo importante de tu casa o tu negocio con una copia local y otra fuera, en la nube. También pasamos tu correo y tus archivos a la nube para que entres a tus documentos con seguridad desde cualquier dispositivo.',
    priceLabel: 'A medida',
    priceNote: 'Según capacidad y número de usuarios',
    turnaround: '24 – 48 h de puesta en marcha',
    warranty: 'Pruebas periódicas de restauración',
    includes: [
      'Configuramos copias de seguridad automáticas, locales y en la nube',
      'Almacenamiento y acceso remoto seguro a tus archivos',
      'Pasamos el correo de empresa y las carpetas compartidas a la nube',
      'Protección contra ransomware y verificación en dos pasos (2FA)',
      'Recuperamos archivos y revisamos discos si algo falla',
    ],
    idealFor: 'Negocios que manejan facturación, clientes y proyectos, y familias con muchas fotos guardadas.',
    faqs: [
      {
        question: '¿Una carpeta en Google Drive o OneDrive ya es una copia de seguridad?',
        answer:
          'No del todo. La sincronización también copia los borrados por error y los archivos cifrados por un virus. Por eso añadimos copias independientes con historial de versiones.',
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
      'Ordenadores de sobremesa, portátiles, componentes y periféricos elegidos según tu uso real y tu presupuesto, entregados listos para usar.',
    fullDescription:
      'Te ahorramos pagar de más por prestaciones que no necesitas, o quedarte corto de memoria y de disco. Elegimos equipos fiables, los preparamos en limpio y pasamos todos tus datos y programas desde el ordenador antiguo.',
    priceLabel: 'Presupuesto cerrado',
    priceNote: 'Sin compromiso · entregado y configurado',
    turnaround: 'Según disponibilidad del fabricante',
    warranty: 'Garantía oficial + puesta en marcha',
    includes: [
      'Te aconsejamos comparando marcas y lo que duran de verdad',
      'Ordenadores de sobremesa, portátiles, monitores e impresoras',
      'Instalación inicial, actualizaciones y configuración de seguridad',
      'Pasamos todos tus documentos, fotos, correo y certificados',
      'Lo dejamos funcionando en tu casa u oficina si lo necesitas',
    ],
    idealFor: 'Quienes quieren cambiar de ordenador sin complicaciones técnicas ni sorpresas.',
    faqs: [
      {
        question: '¿Entregáis el ordenador nuevo con mis datos ya pasados?',
        answer:
          'Sí. Preparamos el ordenador y pasamos tus carpetas, tu correo y los programas compatibles para que lo uses desde el primer minuto.',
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
      'Ordenadores profesionales reacondicionados, revisados y con garantía, y montaje de PC a medida para oficina, estudio, diseño o gaming.',
    fullDescription:
      'Elegimos equipos reacondicionados de gama profesional, con disco SSD y memoria comprobada, que duran mucho por un precio contenido. Si necesitas un rendimiento concreto, diseñamos y montamos tu ordenador de sobremesa por piezas, lo probamos bajo carga y te lo entregamos listo para usar.',
    priceLabel: 'Presupuesto a medida',
    priceNote: 'Revisados, probados y con garantía',
    turnaround: '2 – 5 días laborables según componentes',
    warranty: 'Garantía directa en equipo y montaje',
    includes: [
      'Portátiles y sobremesas profesionales reacondicionados, con SSD y revisión térmica',
      'Diseñamos y montamos PC a medida para oficina, CAD, edición o gaming',
      'Elegimos componentes equilibrados, sin cuellos de botella ni sobreprecio',
      'Instalamos en limpio el sistema operativo y los controladores, y hacemos pruebas de estabilidad',
      'Si quieres, pasamos los datos de tu ordenador anterior',
    ],
    idealFor: 'Empresas que renuevan varios puestos, estudiantes, creadores y particulares que buscan un equipo fiable.',
    faqs: [
      {
        question: '¿Qué diferencia hay entre un equipo reacondicionado profesional y uno de segunda mano?',
        answer:
          'Los reacondicionados que vendemos vienen de gama empresarial, se limpian y revisan por completo, llevan el disco y la batería comprobados y tienen garantía directa de ID Sierra.',
      },
    ],
  },
  {
    id: 'recuperacion-avanzada-datos',
    number: '09.',
    title: 'Recuperación avanzada de datos',
    seoTitle: 'Recuperación avanzada de datos en Galapagar | ID Sierra',
    category: 'Datos y nube',
    audience: 'Ambos',
    shortDescription:
      'Recuperamos archivos de discos duros, SSD, pendrives y tarjetas dañadas, borrados por error o con particiones corruptas. Diagnóstico previo.',
    fullDescription:
      'Cuando un disco deja de aparecer, hace ruidos o se formatea por error, lo decisivo es no seguir escribiendo en él. Valoramos el alcance del fallo en nuestro taller de Galapagar, lo clonamos sector a sector cuando es posible y, si la avería física es grave, trabajamos con un laboratorio especializado.',
    priceLabel: 'Diagnóstico previo',
    priceNote: 'Presupuesto antes de recuperar',
    turnaround: '24 – 72 h en fallos lógicos',
    warranty: 'Confidencialidad total de tus archivos',
    includes: [
      'Diagnosticamos sin escribir en el disco: HDD, SSD, USB y tarjetas SD',
      'Recuperamos archivos borrados, particiones dañadas o discos que piden formatear',
      'Clonamos las unidades con sectores defectuosos antes de que fallen del todo',
      'Te entregamos los datos en un disco nuevo o en una copia de seguridad',
      'Si la avería mecánica es grave, gestionamos el envío a un laboratorio de cámara limpia',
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
        text: 'Apágalo y desconéctalo. Cada intento de lectura o programa de reparación puede sobrescribir lo que todavía se puede recuperar.',
      },
      {
        title: 'Diagnóstico sin escribir en el disco',
        text: 'En el taller de Galapagar comprobamos si el fallo es lógico o físico sin escribir nada en la unidad.',
      },
      {
        title: 'Presupuesto y clonación',
        text: 'Cuando sabemos el alcance, te damos presupuesto. Si es posible, clonamos la unidad sector a sector antes de que se deteriore más.',
      },
      {
        title: 'Entrega de tus archivos',
        text: 'Recibes los datos recuperados en un disco nuevo o en una copia de seguridad. Si la avería mecánica es grave, gestionamos el laboratorio de cámara limpia.',
      },
    ],
    faqs: [
      {
        question: '¿Qué hago si mi disco duro hace ruido o no se abre?',
        answer:
          'Apágalo y desconéctalo enseguida. No pases programas de reparación ni intentes leerlo una y otra vez: puedes dañar los platos o sobrescribir archivos que aún se pueden recuperar.',
      },
      {
        question: '¿Se pueden recuperar archivos después de formatear?',
        answer:
          'En muchos casos sí, siempre que no se haya seguido escribiendo en la unidad. Por eso conviene dejar de usarla en cuanto notes el error y traerla tal cual está.',
      },
      {
        question: '¿Y si el disco tiene una avería mecánica?',
        answer:
          'Lo vemos en el diagnóstico. Si necesita cámara limpia, gestionamos el envío a un laboratorio especializado y te damos el presupuesto antes de seguir.',
      },
      {
        question: '¿Quién ve mis archivos durante la recuperación?',
        answer:
          'Tratamos todo el contenido como confidencial. Solo comprobamos que los archivos recuperados se abren bien antes de entregártelos.',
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
      'Muchas viviendas y locales de Galapagar y la Sierra tienen canalizaciones interiores que permiten pasar cable de red sin obras visibles.',
  },
  {
    slug: 'regla-copias-seguridad-3-2-1-pymes',
    title: 'La regla 3-2-1 para copias de seguridad: evita perder datos por ransomware o avería',
    seoTitle: 'Regla 3-2-1 de copias de seguridad para pymes y hogares',
    seoDescription:
      'Guía práctica para aplicar copias de seguridad 3-2-1 en pymes, autónomos y hogares: copia local, nube externa y pruebas de restauración.',
    topic: 'Seguridad',
    publishedDate: '26 nov 2026',
    isoDate: '2026-11-26',
    readingMinutes: 5,
    author: 'Equipo técnico ID Sierra',
    authorRole: 'Nube y copias de seguridad',
    excerpt:
      'Tener un disco duro externo enchufado permanentemente al ordenador no te protege frente a un cifrado por ransomware ni frente a una subida de tensión. Así se organiza una copia de seguridad fiable.',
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
          '3 copias de tus datos importantes: el original y dos copias.',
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
        heading: 'Sincronización en la nube no es lo mismo que copia de seguridad',
        paragraphs: [
          'Los discos en la nube sincronizan cambios al instante: si un equipo borra archivos por error o sufre un virus, la modificación puede copiarse también a la nube. Utiliza siempre copias con historial de versiones o una copia independiente.',
        ],
      },
    ],
    summaryTip:
      'Si necesitas implantar un sistema automático de copias locales y en la nube para tu empresa en la Sierra de Madrid, consúltanos sin compromiso.',
  },
  {
    slug: 'solucionar-ordenador-no-enciende-windows',
    title: 'Mi ordenador Windows no arranca o se queda en pantalla negra: comprobaciones rápidas',
    seoTitle: 'Windows no arranca o pantalla negra: comprobaciones rápidas',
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
      'Por qué se sobrecalienta un portátil, qué temperaturas son habituales y cuándo conviene hacer limpieza interna y cambio de pasta térmica.',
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
          'Haz mantenimiento interno cada 18 – 24 meses si notas ruido creciente.',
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
    question: '¿Cobráis desplazamiento por ir a domicilio en Galapagar y la Sierra?',
    answer:
      'No. Vamos a tu casa u oficina sin cobrar el desplazamiento en Galapagar y en nuestra zona habitual de la Sierra Noroeste de Madrid.',
  },
  {
    id: 'faq-remoto',
    audience: 'Ambos',
    question: '¿Cómo funciona vuestro soporte técnico remoto con Splashtop?',
    answer:
      'Si el fallo es de software, correo, impresoras o configuración, llámanos o escríbenos por WhatsApp al 616 99 17 41. Abres Splashtop SOS, nos pasas el código temporal de 9 dígitos y lo arreglamos viendo tu pantalla. Solo nos conectamos mientras tú lo autorizas.',
  },
  {
    id: 'faq-findes',
    audience: 'Empresa',
    question: '¿Atendéis urgencias en fin de semana?',
    answer:
      'Sí. Fuera del horario de lunes a viernes, escríbenos por WhatsApp. Las empresas, comercios y clientes con plan de mantenimiento tienen soporte prioritario los 7 días, según lo que necesiten.',
  },
  {
    id: 'faq-municipios',
    audience: 'Ambos',
    question: '¿A qué municipios de la Sierra y Madrid vais a domicilio?',
    answer:
      'Vamos a menudo a Galapagar, El Escorial, San Lorenzo de El Escorial, Collado Villalba, Torrelodones, Las Rozas, Majadahonda, Moralzarzal, Alpedrete, Guadarrama, Colmenar Viejo, Tres Cantos, Soto del Real, Buitrago del Lozoya y la zona norte / A-6 de Madrid capital. También a urbanizaciones, pueblos cercanos y otros puntos de la Comunidad de Madrid. En remoto, con Splashtop SOS, atendemos desde cualquier sitio.',
  },
  {
    id: 'faq-venta',
    question: '¿Vendéis ordenadores y configuráis los equipos nuevos con mis datos?',
    answer:
      'Sí. Te ayudamos a elegir ordenador de sobremesa, portátil, componentes o periféricos, y te lo entregamos listo para usar, con tus programas, correo y archivos ya pasados.',
  },
];
