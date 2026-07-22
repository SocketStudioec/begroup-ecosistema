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

export const REDES = [
  { label: 'Facebook', handle: 'Be Group', followers: '3.400+' },
  { label: 'Instagram', handle: '@begroupec', followers: '829+' },
  { label: 'TikTok', handle: '@begroupecu', followers: '7.710+' },
  { label: 'YouTube', handle: '@BeGroupSAS', followers: '2.225+' },
]
