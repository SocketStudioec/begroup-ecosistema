import { motion } from 'framer-motion'
import {
  ArrowRight,
  Banknote,
  Blocks,
  CheckCircle2,
  Code2,
  Globe,
  Handshake,
  Layers,
  MessageCircle,
  Palette,
  PenLine,
  Receipt,
  Rocket,
  ShieldCheck,
  Store,
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import WhatsAppFloat from '../../components/WhatsAppFloat'
import CTABanner from '../../components/CTABanner'
import FAQSection from '../../components/FAQSection'
import { BASE, FAQS, WHATSAPP } from '../../data/site'

const MARCAS_BLANCAS = [
  {
    icon: Receipt,
    name: 'Facturación electrónica con tu marca',
    desc: 'Lanza tu propio sistema de facturación sobre la tecnología probada de Amelia. Tu logo, tus colores, tus clientes — nosotros ponemos la plataforma, el SRI y el soporte.',
  },
  {
    icon: PenLine,
    name: 'Firmador web con tu marca',
    desc: 'Ofrece firmado electrónico de documentos a estudios contables y jurídicos bajo tu propia marca, con control total de quién firma, cuándo y qué.',
  },
  {
    icon: ShieldCheck,
    name: 'Sistema de firmas con tu marca',
    desc: 'Comercializa firmas electrónicas desde tu propia plataforma de emisión, con procesos de validación 100% digitales.',
  },
]

const SERVICIOS = [
  {
    icon: Store,
    name: 'Distribución de firmas y facturadores',
    desc: 'Conviértete en distribuidor autorizado con precios preferenciales, sin precompra y con márgenes que tú defines.',
  },
  {
    icon: Banknote,
    name: 'BPay · Cobros con tarjeta',
    desc: 'Integra cobros con tarjeta de crédito y débito en tu operación o revéndelo como servicio a tus propios clientes.',
  },
  {
    icon: Globe,
    name: 'Páginas web para tu negocio',
    desc: 'Sitios web profesionales listos para vender, conectados a tus herramientas de facturación y cobro.',
  },
  {
    icon: Code2,
    name: 'Desarrollo a medida',
    desc: '¿Necesitas algo que no existe? Diseñamos e implementamos software a la medida de tu operación, sobre la experiencia de nuestros productos.',
  },
]

const PROCESO = [
  { icon: MessageCircle, title: 'Conversamos', desc: 'Nos cuentas tu modelo de negocio y qué quieres ofrecer a tus clientes.' },
  { icon: Layers, title: 'Definimos la solución', desc: 'Marca blanca, distribución, desarrollo o una combinación. Con números claros.' },
  { icon: Palette, title: 'Personalizamos', desc: 'Aplicamos tu identidad: logo, colores, dominio y flujos de tu operación.' },
  { icon: Rocket, title: 'Lanzas y vendes', desc: 'Sales a producción con capacitación, soporte técnico y acompañamiento comercial.' },
]

function Hero() {
  return (
    <section className="relative overflow-hidden bg-royal-deep pt-28 text-white sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-cyan/[0.15] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[24rem] w-[24rem] rounded-full bg-royal/50 blur-[110px]"
      />
      <div className="container-content relative pb-24 lg:pb-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow !text-cyan"
            >
              <span className="h-px w-6 bg-cyan" aria-hidden="true" />
              Para empresas · B2B
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-[2.5rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Tu marca al frente. <br />
              <span className="text-cyan">Nuestra tecnología</span> por detrás.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/65"
            >
              Marcas blancas de facturación y firmado, distribución de firmas electrónicas,
              cobros con tarjeta y desarrollo a medida. Lanza productos digitales sin construirlos
              desde cero.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href={WHATSAPP.link('Hola Begroup, me interesa una marca blanca / alianza B2B para mi empresa.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white"
              >
                <Handshake className="h-4 w-4" aria-hidden="true" />
                Agendar una reunión
              </a>
              <a
                href="#marcas-blancas"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan hover:text-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Ver marcas blancas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto hidden w-full max-w-md lg:block"
            aria-hidden="true"
          >
            {/* Mockup marca blanca */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan/15">
                    <Blocks className="h-5 w-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">TuMarca Facturación</p>
                    <p className="text-xs text-white/50">powered by Begroup</p>
                  </div>
                </div>
                <span className="rounded-full bg-cyan/15 px-3 py-1 text-xs font-semibold text-cyan">Marca blanca</span>
              </div>
              <div className="space-y-3 py-4">
                {[
                  ['Tu logo y tus colores', 'Identidad 100% tuya'],
                  ['Facturación SRI incluida', 'Motor Amelia probado'],
                  ['Soporte y actualizaciones', 'Nos encargamos nosotros'],
                ].map(([title, sub]) => (
                  <div key={title} className="flex items-start gap-3 rounded-2xl bg-white/[0.05] p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <div>
                      <p className="text-sm font-medium text-white">{title}</p>
                      <p className="text-xs text-white/50">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-cyan/10 px-4 py-3">
                <span className="text-xs font-medium text-white/70">Tiempo típico de lanzamiento</span>
                <span className="font-display text-lg font-semibold text-cyan">semanas, no años</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function MarcasBlancas() {
  return (
    <section id="marcas-blancas" className="container-content py-20 lg:py-28">
      <SectionHeading
        eyebrow="Marcas blancas"
        title="Lanza tu propio producto digital en semanas"
        description="La tecnología ya existe y está probada con miles de usuarios. Tú pones la marca y la relación con tus clientes; nosotros, la plataforma, la infraestructura y el soporte."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {MARCAS_BLANCAS.map((m, i) => (
          <Reveal key={m.name} delay={i * 0.1}>
            <article className="card-hover flex h-full flex-col rounded-3xl border border-line bg-white p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal/[0.07]">
                <m.icon className="h-5 w-5 text-royal" aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">{m.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">{m.desc}</p>
              <a
                href={WHATSAPP.link(`Hola Begroup, me interesa la marca blanca: ${m.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-royal transition-colors hover:text-royal-dark"
              >
                Cotizar esta marca blanca
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Servicios() {
  return (
    <section className="bg-mist/60 py-20 lg:py-28">
      <div className="container-content">
        <SectionHeading
          eyebrow="Más formas de crecer juntos"
          title="Distribución, pagos, web y desarrollo a medida"
          description="Si tu empresa necesita revender, cobrar o construir, tenemos un camino listo."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICIOS.map((s, i) => (
            <Reveal key={s.name} delay={(i % 2) * 0.1}>
              <article className="card-hover flex h-full gap-6 rounded-3xl border border-line bg-white p-8">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-royal/[0.07]">
                  <s.icon className="h-5 w-5 text-royal" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{s.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/60">{s.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Proceso() {
  return (
    <section className="container-content py-20 lg:py-28">
      <SectionHeading
        align="center"
        eyebrow="Cómo trabajamos"
        title="De la primera llamada al lanzamiento"
      />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PROCESO.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.09}>
            <div className="relative h-full rounded-3xl border border-line bg-white p-7">
              <span className="absolute right-6 top-6 font-display text-4xl font-semibold text-mist" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/[0.07]">
                <p.icon className="h-5 w-5 text-royal" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{p.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function CrossLinks() {
  return (
    <section className="container-content pb-4">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          <a href={`${BASE}para-ti/`} className="card-hover group rounded-3xl border border-line bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">¿Buscas algo personal?</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink group-hover:text-royal">
              Firmas, facturación y herramientas para tu día a día
            </h3>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-royal">
              Ir a Para ti <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </a>
          <a href={`${BASE}para-contadores/`} className="card-hover group rounded-3xl border border-line bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">¿Tu equipo es contable?</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink group-hover:text-royal">
              El panel de contadores y la distribución para profesionales
            </h3>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-royal">
              Ir a Para contadores <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  )
}

export default function ParaEmpresasPage() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-royal focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>
      <Navbar active="Para empresas" />
      <main id="contenido">
        <Hero />
        <MarcasBlancas />
        <Servicios />
        <Proceso />
        <FAQSection faqs={FAQS['para-empresas']} title="Preguntas frecuentes sobre alianzas B2B" />
        <CrossLinks />
        <CTABanner
          title="Hablemos de tu próximo producto digital"
          description="Cuéntanos tu modelo de negocio y te proponemos la ruta más rápida para lanzarlo: marca blanca, distribución o desarrollo a medida."
          primaryLabel="Agendar una reunión"
          primaryMessage="Hola Begroup, quiero agendar una reunión para hablar de una alianza B2B."
        />
      </main>
      <Footer />
      <WhatsAppFloat message="Hola Begroup, me interesa una alianza B2B." />
    </>
  )
}
