import type { ReactNode } from 'react'

type SectionWrapperProps = {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
  background?: 'default' | 'alt'
}

const SectionWrapper = ({
  id,
  eyebrow,
  title,
  description,
  children,
  background = 'default',
}: SectionWrapperProps) => {
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 ${background === 'alt' ? 'bg-white/60' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">{eyebrow}</p>}
          <h2 className="mt-3 text-3xl font-semibold text-brand-dark sm:text-4xl">{title}</h2>
          {description && <p className="mt-4 text-base text-slate-600">{description}</p>}
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

export default SectionWrapper

