export const BASE = '/demo-aplicaciones/begroup-ecosistema/'

export const WHATSAPP = {
  asesor1: '5939880 00631'.replace(/\s/g, ''),
  link: (msg) =>
    `https://wa.me/593988000631?text=${encodeURIComponent(msg)}`,
}

export const NAV_LINKS = [
  { label: 'Inicio', href: BASE },
  { label: 'Para ti', href: `${BASE}para-ti/` },
  { label: 'Para empresas', href: `${BASE}para-empresas/` },
  { label: 'Para contadores', href: `${BASE}para-contadores/` },
]

export const STATS = [
  { value: '120.000+', label: 'firmas electrónicas emitidas' },
  { value: '5 años', label: 'impulsando negocios en Ecuador' },
  { value: '100%', label: 'servicio digital, sin papeleos' },
  { value: '24/7', label: 'soporte técnico real' },
]

export const NICHOS = [
  {
    id: 'para-ti',
    kicker: 'Usuario final',
    title: 'Para ti',
    href: `${BASE}para-ti/`,
    headline: 'Firma, factura y organiza tu negocio sin complicarte.',
    description:
      'Firmas electrónicas desde 7 días hasta 5 años, facturación con Amelia, organizador de documentos OREL, plantillas que resuelven décimos y auditorías, y cobros con tarjeta.',
    bullets: ['Firma electrónica en minutos', 'Facturador Amelia completo', 'Plantillas y OREL para tu contabilidad'],
  },
  {
    id: 'para-empresas',
    kicker: 'B2B · Empresas',
    title: 'Para empresas',
    href: `${BASE}para-empresas/`,
    headline: 'Tu marca al frente, nuestra tecnología por detrás.',
    description:
      'Marcas blancas de facturación y firmado electrónico, distribución de firmas y facturadores, cobros con BPay, páginas web y desarrollo a medida para tu operación.',
    bullets: ['Marca blanca de Amelia y del firmador', 'Distribución con márgenes reales', 'Desarrollo a medida'],
  },
  {
    id: 'para-contadores',
    kicker: 'Contadores y distribuidores',
    title: 'Para contadores',
    href: `${BASE}para-contadores/`,
    headline: 'Gestiona a todos tus clientes y genera nuevos ingresos.',
    description:
      'Panel de contadores en Amelia para navegar entre tus clientes, distribución de firmas sin inversión inicial, plantillas, OREL, capacitaciones y marcas blancas.',
    bullets: ['Panel multi-cliente en Amelia', 'Distribución sin precompra', 'Capacitaciones para el área contable'],
  },
]

export const PRODUCTOS = [
  {
    name: 'Firmas electrónicas',
    desc: 'Emisión 100% digital con vigencias de 7 días a 5 años, para personas naturales y jurídicas.',
    tag: 'Firma digital',
  },
  {
    name: 'Amelia · Facturación',
    desc: 'Sistema completo de facturación electrónica: emite, transmite por correo o WhatsApp y controla tu negocio.',
    tag: 'Facturación',
  },
  {
    name: 'Firmador web',
    desc: 'Firma documentos PDF en línea con validez legal y control total de quién firma y cuándo.',
    tag: 'Firma digital',
  },
  {
    name: 'OREL',
    desc: 'Organizador de documentos electrónicos: descarga y ordena tus XML del SRI de forma masiva.',
    tag: 'Herramienta contable',
  },
  {
    name: 'Plantillas contables',
    desc: 'Décimo tercero, décimo cuarto, auditorías con TXT y XML, Supercias y gestión tributaria en Excel.',
    tag: 'Herramienta contable',
  },
  {
    name: 'BPay',
    desc: 'Cobra con tarjeta de crédito y débito sin desarrollos complejos, ideal para servicios y comercios.',
    tag: 'Pagos',
  },
  {
    name: 'Capacitaciones y talleres',
    desc: 'Formación práctica en facturación, tributación y herramientas digitales para equipos contables.',
    tag: 'Formación',
  },
  {
    name: 'Desarrollo a medida',
    desc: 'Software, integraciones y páginas web construidas sobre la experiencia de nuestros productos.',
    tag: 'B2B',
  },
]

export const TESTIMONIOS = [
  {
    quote:
      'Las plantillas de Excel me ahorran horas cada mes. El cálculo de décimos que antes me tomaba una tarde ahora sale en minutos.',
    name: 'Contadora independiente',
    place: 'Quito',
  },
  {
    quote:
      'Con el Facturador Amelia llevo la facturación de varios clientes a la vez. El panel de contadores cambió mi forma de trabajar.',
    name: 'Estudio contable',
    place: 'Guayaquil',
  },
  {
    quote:
      'Empecé como distribuidora de firmas sin invertir nada. Hoy es un ingreso fijo adicional cada mes y el soporte siempre responde.',
    name: 'Distribuidora autorizada',
    place: 'Latacunga',
  },
]

export const FIRMA_PLANES = [
  { vigencia: '7 días', precio: '$5.00', tipo: 'Persona natural' },
  { vigencia: '15 días', precio: '$7.50', tipo: 'Persona natural' },
  { vigencia: '30 días', precio: '$12.00', tipo: 'Natural o jurídica' },
  { vigencia: '6 meses', precio: '$13.50', tipo: 'Natural o jurídica' },
  { vigencia: '1 año', precio: '$11.49', tipo: 'Natural o jurídica', destacado: true },
  { vigencia: '2 años', precio: '$17.49', tipo: 'Natural o jurídica' },
  { vigencia: '3 años', precio: '$25.50', tipo: 'Natural o jurídica' },
  { vigencia: '4 años', precio: '$32.50', tipo: 'Natural o jurídica' },
  { vigencia: '5 años', precio: '$37.50', tipo: 'Natural o jurídica' },
]

export const FAQS = {
  home: [
    {
      q: '¿Qué es Begroup EC?',
      a: 'Begroup (BEGROUP S.A.S., RUC 2390057019001) es una empresa ecuatoriana de tecnología especializada en firmas electrónicas, facturación electrónica y herramientas contables. Llevamos 5 años en el mercado y hemos emitido más de 120.000 firmas electrónicas en todo el Ecuador.',
    },
    {
      q: '¿Qué productos ofrece Begroup?',
      a: 'Firmas electrónicas con vigencias de 7 días a 5 años, el facturador electrónico Amelia, un firmador web de documentos PDF, el organizador de documentos OREL, plantillas contables en Excel, cobros con tarjeta BPay, capacitaciones y marcas blancas para empresas.',
    },
    {
      q: '¿Las firmas electrónicas de Begroup tienen validez legal?',
      a: 'Sí. Todas nuestras firmas electrónicas están amparadas en la Ley de Comercio Electrónico del Ecuador y sirven para personas naturales y jurídicas: facturación electrónica, firma de contratos, trámites con el SRI y más.',
    },
    {
      q: '¿Cómo contacto a un asesor de Begroup?',
      a: 'Escríbenos por WhatsApp al 098 800 0631, 099 481 9938 o 098 279 2618. Nuestro equipo de soporte técnico responde 24/7 y todo el proceso es 100% digital.',
    },
  ],
  'para-ti': [
    {
      q: '¿Qué necesito para obtener mi firma electrónica?',
      a: 'Para persona natural: cédula, nombres completos, código dactilar, correo electrónico y celular. Para persona jurídica se suma el RUC original del SRI y el nombramiento vigente del representante legal.',
    },
    {
      q: '¿Cuánto tarda la emisión de la firma electrónica?',
      a: 'El proceso es 100% digital y normalmente se completa el mismo día: una vez validada tu identidad, tu firma .p12 se emite en cuestión de minutos.',
    },
    {
      q: '¿Qué vigencias de firma electrónica existen?',
      a: 'Ofrecemos vigencias de 7 días, 15 días, 30 días, 6 meses y de 1 a 5 años, tanto para personas naturales como jurídicas.',
    },
    {
      q: '¿Qué es el facturador Amelia?',
      a: 'Amelia es un sistema completo de facturación electrónica autorizada por el SRI: emites comprobantes, los envías por correo o WhatsApp y controlas ventas, clientes y productos desde un solo lugar.',
    },
    {
      q: '¿Qué plantillas contables ofrece Begroup?',
      a: 'Plantillas en Excel para décimo tercero, décimo cuarto, auditorías con archivos TXT y XML, anexos para la Superintendencia de Compañías y gestión tributaria.',
    },
  ],
  'para-empresas': [
    {
      q: '¿Qué es una marca blanca de facturación?',
      a: 'Es tu propio sistema de facturación electrónica con tu logo, tus colores y tu dominio, construido sobre el motor probado de Amelia. Begroup se encarga de la plataforma, la conexión con el SRI, el soporte y las actualizaciones.',
    },
    {
      q: '¿Cuánto tarda lanzar una marca blanca?',
      a: 'Semanas, no años: la tecnología ya existe y está probada con miles de usuarios. Solo personalizamos identidad, dominio y flujos de tu operación.',
    },
    {
      q: '¿Mi empresa puede revender productos de Begroup?',
      a: 'Sí. Puedes distribuir firmas electrónicas, facturadores, el firmador web y BPay con precios de distribuidor, definiendo tus propios márgenes de venta.',
    },
    {
      q: '¿Begroup hace desarrollo de software a medida?',
      a: 'Sí. Diseñamos e implementamos software, integraciones y páginas web a la medida de tu operación, sobre la experiencia de nuestros productos en producción.',
    },
  ],
  'para-contadores': [
    {
      q: '¿Qué requisitos hay para ser distribuidor de firmas electrónicas?',
      a: 'Solo necesitas ser mayor de edad y tener cédula, correo electrónico y WhatsApp. No se requiere RUC, título profesional, experiencia previa ni inversión inicial.',
    },
    {
      q: '¿Cuánto cuesta una firma electrónica para distribuidores?',
      a: 'Los precios referenciales del programa van desde $5.00 (7 días) hasta $37.50 (5 años). La vigencia de 1 año, la más vendida, cuesta $11.49 para distribuidores. Tú defines tu precio de venta final.',
    },
    {
      q: '¿Qué es el panel de contadores de Amelia?',
      a: 'Es un módulo específico para distribuidores contadores: gestionas a todos tus clientes desde una sola cuenta, registras compras y ventas de cada uno y navegas entre empresas sin cerrar sesión.',
    },
    {
      q: '¿Necesito invertir dinero para empezar a distribuir?',
      a: 'No. El programa funciona sin precompra: pagas la firma cuando ya la vendiste a tu cliente. Además recibes capacitación personalizada y soporte técnico 24/7.',
    },
  ],
}

export const REDES = [
  { label: 'Facebook', handle: 'Be Group', followers: '3.400+' },
  { label: 'Instagram', handle: '@begroupec', followers: '829+' },
  { label: 'TikTok', handle: '@begroupecu', followers: '7.710+' },
  { label: 'YouTube', handle: '@BeGroupSAS', followers: '2.225+' },
]
