import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import { BASE, NAV_LINKS, WHATSAPP } from '../data/site'

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-sm shadow-ink/5 backdrop-blur-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container-content flex h-16 items-center justify-between sm:h-[72px]" aria-label="Navegación principal">
        <a href={BASE} className="flex items-center gap-2.5" aria-label="Begroup EC — Inicio">
          <img src={`${BASE}logo.png`} alt="Logo Begroup" className="h-8 w-auto sm:h-9" width="38" height="32" />
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            begroup<span className="text-cyan">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.label ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === link.label
                  ? 'bg-royal/[0.06] text-royal'
                  : 'text-ink/70 hover:bg-mist hover:text-ink'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href={WHATSAPP.link('Hola Begroup, quiero información sobre sus productos.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !px-5 !py-2.5"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Hablar con un asesor
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-mist md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-line bg-white md:hidden"
          >
            <div className="container-content flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active === link.label ? 'page' : undefined}
                  className={`rounded-xl px-4 py-3 text-base font-medium ${
                    active === link.label ? 'bg-royal/[0.06] text-royal' : 'text-ink/80 hover:bg-mist'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={WHATSAPP.link('Hola Begroup, quiero información sobre sus productos.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-3 w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Hablar con un asesor
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
