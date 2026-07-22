import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  CheckCircle2,
  FileSignature,
  FileSpreadsheet,
  FolderCog,
  GraduationCap,
  MessageCircle,
  PenLine,
  Quote,
  Receipt,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import WhatsAppFloat from '../../components/WhatsAppFloat'
import CTABanner from '../../components/CTABanner'
import FAQSection from '../../components/FAQSection'
import { BASE, FAQS, NICHOS, PRODUCTOS, STATS, TESTIMONIOS, WHATSAPP } from '../../data/site'

const PRODUCT_ICONS = [FileSignature, Receipt, PenLine, FolderCog, FileSpreadsheet, Banknote, GraduationCap, Wrench]

const NICHO_ICONS = { 'para-ti': BadgeCheck, 'para-empresas': ShieldCheck, 'para-contadores': Users }

function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-cyan/[0.12] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-15%] top-40 h-[28rem] w-[28rem] rounded-full bg-royal/[0.07] blur-[120px]"
      />

      <div className="container-content relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              <span className="h-px w-6 bg-royal" aria-hidden="true" />
              Tecnología contable · Ecuador
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-[4.2rem]"
            >
              La tecnología que lleva las cuentas{' '}
              <span className="relative whitespace-nowrap text-royal">
                del Ecuador
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  className="absolute -bottom-1 left-0 h-2.5 w-full text-cyan"
                  preserveAspectRatio="none"
                >
                  <path d="M2 9C60 3 160 3 218 8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
                </svg>
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-ink/60"
            >
              Firmas electrónicas, facturación con Amelia y herramientas contables para
              emprendedores, empresas y contadores. Un solo ecosistema, tres formas de crecer.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href={WHATSAPP.link('Hola Begroup, quiero mi firma electrónica.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Obtener mi firma electrónica
              </a>
              <a href="#nichos" className="btn-secondary">
                Descubrir el ecosistema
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
            {/* Mockup: firma emitida */}
            <div className="rounded-3xl border border-line bg-white p-6 shadow-2xl shadow-royal/10">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal/[0.07]">
                    <FileSignature className="h-5 w-5 text-royal" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">Firma electrónica</p>
                    <p className="text-xs text-ink/50">Persona natural · 1 año</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                  Emitida
                </span>
              </div>
              <div className="space-y-3 py-4">
                {[
                  ['Solicitud recibida', '09:41'],
                  ['Identidad validada', '09:44'],
                  ['Firma .p12 emitida', '09:52'],
                ].map(([step, time]) => (
                  <div key={step} className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-cyan" />
                      <span className="text-sm text-ink/75">{step}</span>
                    </div>
                    <span className="text-xs tabular-nums text-ink/40">{time}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-paper p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-ink/50">Tiempo total de emisión</span>
                  <span className="font-display text-lg font-semibold text-royal">11 min</span>
                </div>
              </div>
            </div>

            {/* Mockup flotante: factura Amelia */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-10 -left-14 w-60 rounded-2xl border border-line bg-white p-4 shadow-xl shadow-royal/10"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-soft">
                  <Receipt className="h-4 w-4 text-royal" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink">Amelia · Factura 001-002-456</p>
                  <p className="text-[11px] text-ink/50">Autorizada por el SRI</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-paper px-3 py-2">
                <span className="text-[11px] text-ink/50">Enviada por WhatsApp</span>
                <span className="text-xs font-semibold tabular-nums text-emerald-600">$ 148.50</span>
              </div>
            </motion.div>

            {/* Badge flotante */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -right-8 -top-8 flex items-center gap-2.5 rounded-2xl border border-line bg-white px-4 py-3 shadow-lg shadow-royal/10"
            >
              <ShieldCheck className="h-5 w-5 text-royal" />
              <div>
                <p className="text-xs font-semibold text-ink">120.000+ firmas</p>
                <p className="text-[11px] text-ink/50">emitidas en Ecuador</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function AudienceRouter() {
  return (
    <section id="nichos" className="container-content pb-8 pt-20 lg:pt-28">
      <SectionHeading
        eyebrow="¿Quién eres tú?"
        title="Un ecosistema, tres caminos"
        description="Elige tu perfil y te mostramos exactamente lo que Begroup puede hacer por ti."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {NICHOS.map((nicho, i) => {
          const Icon = NICHO_ICONS[nicho.id]
          return (
            <Reveal key={nicho.id} delay={i * 0.1}>
              <a
                href={nicho.href}
                className="card-hover group flex h-full flex-col rounded-3xl border border-line bg-white p-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal/[0.07] transition-colors group-hover:bg-royal group-hover:text-white">
                    <Icon className="h-5 w-5 text-royal transition-colors group-hover:text-white" aria-hidden="true" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-ink/25 transition-all group-hover:translate-x-0.5 group-hover:text-royal" aria-hidden="true" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">{nicho.kicker}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">{nicho.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">{nicho.headline}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {nicho.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-ink/70">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </a>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="container-content py-16 lg:py-20">
      <Reveal>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-white px-8 py-10">
              <p className="font-display text-4xl font-semibold tracking-tight text-royal lg:text-[2.75rem]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-ink/55">{stat.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

function Ecosistema() {
  return (
    <section className="bg-mist/60 py-20 lg:py-28">
      <div className="container-content">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Ecosistema Begroup"
            title="Todo lo que tu negocio necesita, en un solo lugar"
            description="Ocho líneas de producto que se complementan entre sí: desde tu primera firma electrónica hasta la marca blanca de tu propia plataforma."
          />
          <Reveal delay={0.15}>
            <a
              href={WHATSAPP.link('Hola Begroup, quiero conocer todos sus productos.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary shrink-0"
            >
              Pedir catálogo por WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTOS.map((producto, i) => {
            const Icon = PRODUCT_ICONS[i]
            return (
              <Reveal key={producto.name} delay={(i % 4) * 0.08}>
                <article className="card-hover flex h-full flex-col rounded-3xl border border-line bg-white p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/[0.07]">
                    <Icon className="h-5 w-5 text-royal" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">{producto.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{producto.desc}</p>
                  <span className="mt-5 inline-flex w-fit rounded-full bg-mist px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink/50">
                    {producto.tag}
                  </span>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function NichosEditorial() {
  return (
    <section className="container-content space-y-20 py-20 lg:space-y-28 lg:py-28">
      {NICHOS.map((nicho, i) => {
        const Icon = NICHO_ICONS[nicho.id]
        const reverse = i % 2 === 1
        return (
          <div
            key={nicho.id}
            className={`grid items-center gap-12 lg:grid-cols-2 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}
          >
            <Reveal>
              <p className="eyebrow">
                <span className="h-px w-6 bg-royal" aria-hidden="true" />
                {nicho.kicker}
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-4xl">
                {nicho.headline}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink/60 sm:text-lg">{nicho.description}</p>
              <a href={nicho.href} className="btn-primary mt-8">
                Ver soluciones {nicho.title.toLowerCase()}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-royal-deep to-royal p-10 lg:p-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan/25 blur-[80px]"
                />
                <Icon className="h-10 w-10 text-cyan" aria-hidden="true" />
                <p className="mt-8 font-display text-2xl font-medium leading-snug text-white lg:text-[1.7rem]">
                  {nicho.bullets[0]}
                </p>
                <ul className="mt-8 space-y-3 border-t border-white/15 pt-6">
                  {nicho.bullets.slice(1).map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm text-white/75">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        )
      })}
    </section>
  )
}

function Testimonios() {
  return (
    <section className="bg-mist/60 py-20 lg:py-28">
      <div className="container-content">
        <SectionHeading
          align="center"
          eyebrow="Lo que dicen nuestros clientes"
          title="Miles de negocios ya confían en Begroup"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIOS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="card-hover flex h-full flex-col rounded-3xl border border-line bg-white p-8">
                <Quote className="h-7 w-7 text-cyan" aria-hidden="true" />
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink/75">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink/50">{t.place}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-royal focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>
      <Navbar active="Inicio" />
      <main id="contenido">
        <Hero />
        <AudienceRouter />
        <Stats />
        <Ecosistema />
        <NichosEditorial />
        <Testimonios />
        <FAQSection faqs={FAQS.home} title="Preguntas frecuentes sobre Begroup" />
        <CTABanner
          secondary={{ label: 'Quiero ser distribuidor', href: `${BASE}para-contadores/#distribuidor` }}
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
