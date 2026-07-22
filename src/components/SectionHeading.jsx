import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, align = 'left', light = false }) {
  const alignCls = align === 'center' ? 'mx-auto text-center' : ''
  return (
    <Reveal className={`max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <p className={`eyebrow ${light ? '!text-cyan' : ''}`}>
          <span className={`h-px w-6 ${light ? 'bg-cyan' : 'bg-royal'}`} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem] ${light ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-white/65' : 'text-ink/60'}`}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
