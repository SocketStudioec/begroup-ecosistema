import { MessageCircle, Facebook, Instagram, Youtube, Music2 } from 'lucide-react'
import { BASE, NAV_LINKS, WHATSAPP, REDES } from '../data/site'

const ICONS = {
  Facebook: Facebook,
  Instagram: Instagram,
  TikTok: Music2,
  YouTube: Youtube,
}

const URLS = {
  Facebook: 'https://www.facebook.com/begroupec',
  Instagram: 'https://www.instagram.com/begroupec',
  TikTok: 'https://www.tiktok.com/@begroupecu',
  YouTube: 'https://www.youtube.com/@BeGroupSAS',
}

export default function Footer() {
  return (
    <footer className="bg-royal-deep text-white">
      <div className="container-content py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href={BASE} className="flex items-center gap-2.5" aria-label="Begroup EC — Inicio">
              <img src={`${BASE}logo.png`} alt="Logo Begroup" className="h-9 w-auto brightness-0 invert" width="43" height="36" />
              <span className="font-display text-xl font-semibold tracking-tight">
                begroup<span className="text-cyan">.</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Empresa ecuatoriana de tecnología que impulsa a contadores, pymes y emprendedores
              con firmas electrónicas, facturación y herramientas contables. En Begroup, hacemos
              que la tecnología trabaje para ti.
            </p>
            <p className="mt-5 text-xs text-white/40">BEGROUP S.A.S. · RUC 2390057019001 · Ecuador</p>
          </div>

          <nav aria-label="Enlaces del sitio">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">Explora</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://www.begroupec.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  Sitio oficial begroupec.com
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">Comunidad</h3>
            <ul className="mt-5 space-y-3">
              {REDES.map((red) => {
                const Icon = ICONS[red.label]
                return (
                  <li key={red.label}>
                    <a
                      href={URLS[red.label]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white"
                    >
                      <Icon className="h-4 w-4 text-cyan/80" aria-hidden="true" />
                      <span>{red.handle}</span>
                      <span className="text-xs text-white/40">{red.followers}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">Asesores</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {[
                ['Asesor 1', '098 800 0631', '593988000631'],
                ['Asesor 2', '099 481 9938', '593994819938'],
                ['Asesor 3', '098 279 2618', '593982792618'],
              ].map(([label, visible, num]) => (
                <li key={num}>
                  <a
                    href={`https://wa.me/${num}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-cyan/80" aria-hidden="true" />
                    {label} · {visible}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP.link('Hola Begroup, quiero información sobre sus productos.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white mt-6 !px-5 !py-2.5 text-xs"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Begroup EC. Todos los derechos reservados.
          </p>
          <p className="text-xs text-white/40">
            Firmas electrónicas amparadas en la Ley de Comercio Electrónico del Ecuador.
          </p>
        </div>
      </div>
    </footer>
  )
}
