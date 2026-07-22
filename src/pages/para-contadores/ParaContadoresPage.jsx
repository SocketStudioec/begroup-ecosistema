import { motion } from 'framer-motion'
import {
  ArrowRight,
  BadgeDollarSign,
  CheckCircle2,
  ChevronRight,
  FileSpreadsheet,
  FolderCog,
  GraduationCap,
  LayoutDashboard,
  MessageCircle,
  PenLine,
  Search,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import WhatsAppFloat from '../../components/WhatsAppFloat'
import CTABanner from '../../components/CTABanner'
import FAQSection from '../../components/FAQSection'
import { BASE, FAQS, FIRMA_PLANES, WHATSAPP } from '../../data/site'

const PANEL_FEATURES = [
  {
    icon: Users,
    title: 'Todos tus clientes en un solo panel',
    desc: 'Navega entre las empresas y personas que gestionas sin cerrar sesión ni cambiar de sistema.',
  },
  {
    icon: LayoutDashboard,
    title: 'Registra compras y ventas',
    desc: 'Lleva el registro de compras y ventas de cada cliente directamente en Amelia, listo para declaraciones.',
  },
  {
    icon: TrendingUp,
    title: 'Diseñado para escalar tu cartera',
    desc: 'Suma clientes sin sumar caos: cada uno con su historial, sus comprobantes y su facturación al día.',
  },
]

const BENEFICIOS_DISTRIBUCION = [
  { icon: Wallet, title: 'Sin inversión inicial', desc: 'No necesitas precomprar stock: pagas la firma cuando ya la vendiste.' },
  { icon: BadgeDollarSign, title: 'Precios de distribuidor', desc: 'Márgenes reales sobre cada firma. Tú decides tu precio de venta final.' },
  { icon: GraduationCap, title: 'Capacitación personalizada', desc: 'Te enseñamos el proceso, los requisitos y cómo vender más.' },
  { icon: ShieldCheck, title: 'Soporte técnico 24/7', desc: 'Nunca estás solo frente a un cliente: nuestro equipo responde.' },
]

const PRODUCTOS_EXTRA = [
  {
    icon: FolderCog,
    name: 'OREL',
    desc: 'Descarga masiva y organización de XML del SRI para todos tus clientes.',
  },
  {
    icon: FileSpreadsheet,
    name: 'Plantillas contables',
    desc: 'Décimos, auditorías TXT/XML, Supercias y gestión tributaria en Excel.',
  },
  {
    icon: PenLine,
    name: 'Firmador web',
    desc: 'Firma y haz firmar documentos con trazabilidad completa, o revéndelo con tu marca.',
  },
  {
    icon: GraduationCap,
    name: 'Capacitaciones',
    desc: 'Talleres para ti y tu equipo: tributación, herramientas y actualización normativa.',
  },
]

const REQUISITOS = ['Ser mayor de edad', 'Cédula de identidad', 'Correo electrónico', 'WhatsApp activo']

function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-12%] h-[30rem] w-[30rem] rounded-full bg-cyan/[0.12] blur-[120px]"
      />
      <div className="container-content relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              <span className="h-px w-6 bg-royal" aria-hidden="true" />
              Para contadores y distribuidores
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-[2.5rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              Tu profesión, <span className="text-royal">potenciada</span>. Tus ingresos, multiplicados.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-ink/60"
            >
              Gestiona a todos tus clientes desde el panel de contadores de Amelia y genera un
              ingreso adicional distribuyendo firmas electrónicas — sin invertir un dólar por
              adelantado.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href={WHATSAPP.link('Hola Begroup, soy contador/a y quiero registrarme como distribuidor.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Registrarme como distribuidor
              </a>
              <a href="#panel" className="btn-secondary">
                Conocer el panel Amelia
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Mockup: panel de contadores Amelia */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto hidden w-full max-w-md lg:block"
            aria-hidden="true"
          >
            <div className="rounded-3xl border border-line bg-white p-6 shadow-2xl shadow-royal/10">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div>
                  <p className="text-sm font-semibold text-ink">Panel de contadores</p>
                  <p className="text-xs text-ink/50">Amelia · Distribuidor contador</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-paper px-3 py-1.5">
                  <Search className="h-3.5 w-3.5 text-ink/40" />
                  <span className="text-xs text-ink/40">Buscar cliente…</span>
                </div>
              </div>
              <div className="space-y-2.5 py-4">
                {[
                  ['Comercial Andrade S.A.', '32 comprobantes este mes', true],
                  ['Ferretería El Tornillo', '18 comprobantes este mes', false],
                  ['Dra. María Sánchez', '7 comprobantes este mes', false],
                ].map(([name, sub, active]) => (
                  <div
                    key={name}
                    className={`flex items-center justify-between rounded-2xl border p-3.5 ${
                      active ? 'border-royal/25 bg-royal/[0.04]' : 'border-line bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-soft text-xs font-bold text-royal">
                        {String(name).charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink">{name}</p>
                        <p className="text-[11px] text-ink/50">{sub}</p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-ink/30" />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-paper p-4">
                  <p className="text-[11px] font-medium text-ink/50">Compras registradas</p>
                  <p className="mt-1 font-display text-xl font-semibold tabular-nums text-royal">1.284</p>
                </div>
                <div className="rounded-2xl bg-paper p-4">
                  <p className="text-[11px] font-medium text-ink/50">Ventas registradas</p>
                  <p className="mt-1 font-display text-xl font-semibold tabular-nums text-royal">2.031</p>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-8 -right-8 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-lg shadow-royal/10"
            >
              <Star className="h-5 w-5 text-cyan" />
              <div>
                <p className="text-xs font-semibold text-ink">Ingreso extra mensual</p>
                <p className="text-[11px] text-ink/50">distribuyendo firmas a tus clientes</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function PanelSection() {
  return (
    <section id="panel" className="container-content py-20 lg:py-28">
      <SectionHeading
        eyebrow="Panel de contadores · Amelia"
        title="Un módulo hecho para cómo trabaja un contador"
        description="No adaptamos un facturador genérico: construimos un módulo específico para distribuidores contadores, con navegación multi-cliente y registro de compras y ventas."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {PANEL_FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.1}>
            <article className="card-hover h-full rounded-3xl border border-line bg-white p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal/[0.07]">
                <f.icon className="h-5 w-5 text-royal" aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{f.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function DistribucionSection() {
  return (
    <section id="distribuidor" className="bg-royal-deep py-20 text-white lg:py-28">
      <div className="container-content">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              light
              eyebrow="Distribución de firmas"
              title="Convierte cada cliente en un ingreso adicional"
              description="Tus clientes ya te piden firmas electrónicas. Con Begroup las emites tú, al precio de distribuidor, y te quedas con el margen. Más de 120.000 firmas emitidas respaldan el proceso."
            />
            <Reveal delay={0.15}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {BENEFICIOS_DISTRIBUCION.map((b) => (
                  <div key={b.title} className="rounded-3xl border border-white/10 bg-white/[0.05] p-6">
                    <b.icon className="h-6 w-6 text-cyan" aria-hidden="true" />
                    <h3 className="mt-4 font-semibold text-white">{b.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/60">{b.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 rounded-3xl border border-cyan/25 bg-cyan/10 p-6">
                <p className="text-sm font-semibold text-cyan">Requisitos para ser distribuidor</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {REQUISITOS.map((r) => (
                    <li key={r} className="flex items-center gap-2.5 text-sm text-white/80">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-white/50">
                  No necesitas RUC, título profesional ni experiencia previa.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-[2rem] bg-white p-8 shadow-2xl lg:p-10">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  Precios de distribuidor
                </h3>
                <span className="rounded-full bg-cyan-soft px-3 py-1 text-xs font-semibold text-royal">
                  Sin precompra
                </span>
              </div>
              <p className="mt-2 text-sm text-ink/55">
                Firma electrónica para persona natural y jurídica. Tú defines tu precio de venta.
              </p>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">Precios de distribuidor de firmas electrónicas por vigencia</caption>
                  <thead>
                    <tr className="border-b border-line text-xs uppercase tracking-wide text-ink/45">
                      <th scope="col" className="py-3 pr-4 font-semibold">Vigencia</th>
                      <th scope="col" className="py-3 pr-4 font-semibold">Tipo</th>
                      <th scope="col" className="py-3 text-right font-semibold">Precio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FIRMA_PLANES.map((plan) => (
                      <tr
                        key={plan.vigencia}
                        className={`border-b border-line/60 ${plan.destacado ? 'bg-cyan-soft/50' : ''}`}
                      >
                        <td className="py-3 pr-4 font-medium text-ink">
                          {plan.vigencia}
                          {plan.destacado && (
                            <span className="ml-2 rounded-full bg-royal px-2 py-0.5 text-[10px] font-semibold text-white">
                              Más vendida
                            </span>
                          )}
                        </td>
                        <td className="py-3 pr-4 text-ink/60">{plan.tipo}</td>
                        <td className="py-3 text-right font-semibold tabular-nums text-royal">{plan.precio}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <a
                href={WHATSAPP.link('Hola Begroup, quiero registrarme como distribuidor de firmas electrónicas.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-7 w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Quiero estos precios
              </a>
              <p className="mt-3 text-center text-xs text-ink/45">
                Precios referenciales del programa de distribuidores. Confirma condiciones vigentes con tu asesor.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ProductosExtra() {
  return (
    <section className="container-content py-20 lg:py-28">
      <SectionHeading
        eyebrow="Caja de herramientas del contador"
        title="Más productos que puedes usar — o revender"
        description="Cada herramienta del ecosistema tiene doble valor para ti: úsala en tu práctica diaria o distribúyela a tus clientes con margen."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTOS_EXTRA.map((p, i) => (
          <Reveal key={p.name} delay={(i % 4) * 0.08}>
            <article className="card-hover flex h-full flex-col rounded-3xl border border-line bg-white p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/[0.07]">
                <p.icon className="h-5 w-5 text-royal" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{p.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.15}>
        <div className="mt-10 rounded-3xl border border-line bg-white p-8 lg:flex lg:items-center lg:justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
              ¿Tu estudio contable quiere su propia plataforma?
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/60">
              El firmador web y el facturador también existen en versión marca blanca para estudios
              contables y jurídicos que quieren operar con identidad propia.
            </p>
          </div>
          <a href={`${BASE}para-empresas/`} className="btn-secondary mt-6 shrink-0 lg:mt-0">
            Ver marcas blancas
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </section>
  )
}

export default function ParaContadoresPage() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-royal focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>
      <Navbar active="Para contadores" />
      <main id="contenido">
        <Hero />
        <PanelSection />
        <DistribucionSection />
        <ProductosExtra />
        <FAQSection faqs={FAQS['para-contadores']} title="Preguntas frecuentes de contadores y distribuidores" />
        <CTABanner
          title="Únete a la red de distribuidores contadores"
          description="Regístrate hoy sin inversión inicial. Capacitación, precios preferenciales y soporte 24/7 desde el primer día."
          primaryLabel="Registrarme como distribuidor"
          primaryMessage="Hola Begroup, soy contador/a y quiero unirme a la red de distribuidores."
        />
      </main>
      <Footer />
      <WhatsAppFloat message="Hola Begroup, soy contador/a y quiero información del panel y la distribución." />
    </>
  )
}
