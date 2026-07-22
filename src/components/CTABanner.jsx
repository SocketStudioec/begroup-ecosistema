import { ArrowRight, MessageCircle } from 'lucide-react'
import Reveal from './Reveal'
import { WHATSAPP } from '../data/site'

export default function CTABanner({
  title = '¿Listo para que la tecnología trabaje para ti?',
  description = 'Escríbenos por WhatsApp y un asesor te guiará al producto exacto que tu negocio necesita.',
  primaryLabel = 'Hablar con un asesor',
  primaryMessage = 'Hola Begroup, quiero asesoría sobre sus productos.',
  secondary,
}) {
  return (
    <section className="container-content py-20 lg:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-royal-deep px-8 py-16 text-center sm:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-royal/60 blur-[100px]"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              {description}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={WHATSAPP.link(primaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {primaryLabel}
              </a>
              {secondary && (
                <a
                  href={secondary.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan hover:text-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {secondary.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
