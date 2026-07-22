import { motion } from 'framer-motion'
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  Clock,
  FileSignature,
  FileSpreadsheet,
  FolderCog,
  GraduationCap,
  KeyRound,
  MessageCircle,
  PenLine,
  Receipt,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import WhatsAppFloat from '../../components/WhatsAppFloat'
import CTABanner from '../../components/CTABanner'
import FAQSection from '../../components/FAQSection'
import { BASE, FAQS, WHATSAPP } from '../../data/site'

const HERRAMIENTAS = [
  {
    icon: Receipt,
    name: 'Amelia · Facturación electrónica',
    desc: 'Emite facturas autorizadas por el SRI y envíalas por correo o WhatsApp en segundos. Un sistema completo para controlar ventas, clientes y productos.',
    highlights: ['Autorizada por el SRI', 'Envío por correo y WhatsApp', 'Control de ventas y clientes'],
  },
  {
    icon: PenLine,
    name: 'Firmador web',
    desc: 'Firma documentos PDF en línea con tu firma electrónica, sin instalar nada. Validez legal completa y trazabilidad de cada firma.',
    highlights: ['Sin instalaciones', 'Validez legal', 'Historial de documentos firmados'],
  },
  {
    icon: FolderCog,
    name: 'OREL · Organizador de documentos',
    desc: 'Descarga masivamente tus comprobantes electrónicos del SRI y organízalos automáticamente. Deja de perseguir XML uno por uno.',
    highlights: ['Descarga masiva de XML', 'Organización automática', 'Ideal para declaraciones'],
  },
  {
    icon: FileSpreadsheet,
    name: 'Plantillas contables en Excel',
    desc: 'Resuelve décimo tercero, décimo cuarto, auditorías con TXT y XML, anexos Supercias y gestión tributaria con plantillas listas para usar.',
    highlights: ['Décimos en minutos', 'Auditoría con TXT y XML', 'Supercias y tributación'],
  },
  {
    icon: Banknote,
    name: 'BPay · Cobros con tarjeta',
    desc: 'Acepta pagos con tarjeta de crédito y débito en tu negocio sin desarrollos complejos ni costos ocultos.',
    highlights: ['Tarjetas de crédito y débito', 'Sin desarrollos complejos', 'Ideal para servicios'],
  },
  {
    icon: GraduationCap,
    name: 'Capacitaciones y talleres',
    desc: 'Aprende facturación, tributación y herramientas digitales con talleres prácticos dictados por especialistas.',
    highlights: ['Talleres prácticos', 'Especialistas reales', 'Presencial y en línea'],
  },
]

const PASOS_FIRMA = [
  { icon: Smartphone, title: 'Escríbenos por WhatsApp', desc: 'Envíanos tu cédula, correo y celular. Sin filas ni papeleo.' },
  { icon: ShieldCheck, title: 'Validamos tu identidad', desc: 'Verificación 100% digital con tu código dactilar.' },
  { icon: KeyRound, title: 'Recibe tu firma .p12', desc: 'En minutos tienes tu firma lista para facturar y firmar.' },
]

function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-12%] h-[30rem] w-[30rem] rounded-full bg-cyan/[0.12] blur-[120px]"
      />
      <div className="container-content relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow justify-center"
          >
            <span className="h-px w-6 bg-royal" aria-hidden="true" />
            Para ti · Usuario final
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-[2.5rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Tu firma, tu facturación y tu contabilidad, <span className="text-royal">sin complicaciones</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/60"
          >
            Obtén tu firma electrónica en minutos, factura con Amelia y resuelve tu contabilidad
            con herramientas hechas para el Ecuador. Todo 100% digital.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href={WHATSAPP.link('Hola Begroup, quiero obtener mi firma electrónica hoy.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Quiero mi firma hoy
            </a>
            <a href="#herramientas" className="btn-secondary">
              Ver todas las herramientas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-ink/50"
          >
            <span className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-cyan" aria-hidden="true" /> Emisión en minutos
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-cyan" aria-hidden="true" /> Validez legal en Ecuador
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-cyan" aria-hidden="true" /> Soporte 24/7
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function FirmaSection() {
  return (
    <section className="container-content py-20 lg:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <SectionHeading
          eyebrow="Firma electrónica"
          title="Tu firma electrónica, emitida el mismo día"
          description="Vigencias desde 7 días hasta 5 años para personas naturales y jurídicas, amparadas en la Ley de Comercio Electrónico. Solo necesitas tu cédula, código dactilar, correo y celular."
        />
        <Reveal delay={0.12}>
          <div className="rounded-[2rem] border border-line bg-white p-8 shadow-xl shadow-royal/[0.06] lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">Así de simple</p>
            <ol className="mt-6 space-y-6">
              {PASOS_FIRMA.map((paso, i) => (
                <li key={paso.title} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-royal/[0.07]">
                      <paso.icon className="h-5 w-5 text-royal" aria-hidden="true" />
                    </div>
                    {i < PASOS_FIRMA.length - 1 && <div className="mt-2 w-px flex-1 bg-line" aria-hidden="true" />}
                  </div>
                  <div className="pb-2">
                    <p className="font-semibold text-ink">
                      <span className="mr-2 font-display text-royal">{i + 1}.</span>
                      {paso.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{paso.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href={WHATSAPP.link('Hola Begroup, quiero emitir mi firma electrónica. Mis datos son:')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-4 w-full"
            >
              <FileSignature className="h-4 w-4" aria-hidden="true" />
              Empezar por WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Herramientas() {
  return (
    <section id="herramientas" className="bg-mist/60 py-20 lg:py-28">
      <div className="container-content">
        <SectionHeading
          eyebrow="Herramientas para tu negocio"
          title="Todo lo que necesitas después de tu firma"
          description="Cada herramienta resuelve un dolor real: facturar, firmar, organizar documentos, calcular décimos o cobrar con tarjeta."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {HERRAMIENTAS.map((h, i) => (
            <Reveal key={h.name} delay={(i % 3) * 0.08}>
              <article className="card-hover flex h-full flex-col rounded-3xl border border-line bg-white p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal/[0.07]">
                  <h.icon className="h-5 w-5 text-royal" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">{h.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">{h.desc}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {h.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5 text-sm text-ink/70">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                      {hl}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CrossLinks() {
  return (
    <section className="container-content py-20 lg:py-24">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          <a
            href={`${BASE}para-empresas/`}
            className="card-hover group rounded-3xl border border-line bg-white p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">¿Tienes una empresa?</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink group-hover:text-royal">
              Conoce las marcas blancas y la distribución B2B
            </h3>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-royal">
              Ir a Para empresas <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </a>
          <a
            href={`${BASE}para-contadores/`}
            className="card-hover group rounded-3xl border border-line bg-white p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">¿Eres contador?</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink group-hover:text-royal">
              Gestiona a tus clientes y genera ingresos extra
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

export default function ParaTiPage() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-royal focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>
      <Navbar active="Para ti" />
      <main id="contenido">
        <Hero />
        <FirmaSection />
        <Herramientas />
        <FAQSection faqs={FAQS['para-ti']} title="Preguntas frecuentes sobre tu firma y facturación" />
        <CrossLinks />
        <CTABanner
          title="Empieza hoy con tu firma electrónica"
          description="Un asesor real te acompaña por WhatsApp en todo el proceso. En minutos estás firmando y facturando."
          primaryMessage="Hola Begroup, quiero mi firma electrónica y conocer las herramientas para mi negocio."
        />
      </main>
      <Footer />
      <WhatsAppFloat message="Hola Begroup, quiero mi firma electrónica." />
    </>
  )
}
