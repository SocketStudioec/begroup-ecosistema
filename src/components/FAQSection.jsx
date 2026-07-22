import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function FAQItem({ faq, index, open, onToggle }) {
  const panelId = `faq-panel-${index}`
  const buttonId = `faq-button-${index}`
  return (
    <div className="rounded-3xl border border-line bg-white transition-colors hover:border-royal/25">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-7 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
        >
          <span className="font-semibold text-ink">{faq.q}</span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-royal transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <p className="px-7 pb-6 text-sm leading-relaxed text-ink/65">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQSection({ faqs, title = 'Preguntas frecuentes', eyebrow = 'Resolvemos tus dudas' }) {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <section className="bg-mist/60 py-20 lg:py-28" aria-label="Preguntas frecuentes">
      <div className="container-content">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description="Si tu pregunta no está aquí, un asesor real te responde por WhatsApp en minutos."
          />
          <Reveal delay={0.1}>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <FAQItem
                  key={faq.q}
                  faq={faq}
                  index={i}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
