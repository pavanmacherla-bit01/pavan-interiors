import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { SiteImage } from './SiteImage'

export const Reveal = ({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 26 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
)

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
}: {
  eyebrow: string
  title: ReactNode
  description?: string
  action?: ReactNode
  align?: 'left' | 'center'
}) => (
  <div
    className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${
      align === 'center' ? 'md:flex-col md:items-center md:text-center' : ''
    }`}
  >
    <div className={align === 'center' ? 'max-w-3xl' : 'max-w-2xl'}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title mt-4 text-ink">{title}</h2>
      {description && <p className="mt-4 max-w-xl text-sm leading-7 text-ink/60">{description}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
)

export const DemoNotice = ({ children }: { children?: ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
    {children ?? 'Demo content'}
  </span>
)

export const PageHero = ({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  hint,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  image?: string
  imageAlt?: string
  hint?: string
  children?: ReactNode
}) => (
  <section className="relative isolate overflow-hidden bg-ink text-white">
    {image && (
      <SiteImage
        src={image}
        alt={imageAlt ?? `${title} interior design concept`}
        hint={hint ?? title}
        wrapperClassName="absolute inset-0"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
        loading="eager"
      />
    )}
    <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
    <div className="container-x relative z-10 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl"
      >
        <span className="eyebrow !text-gold">{eyebrow}</span>
        <h1 className="display-title mt-5 text-white">{title}</h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 md:text-base">{description}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </motion.div>
    </div>
  </section>
)

export const EmptyState = ({ title, message }: { title: string; message: string }) => (
  <div className="surface rounded-sm border-dashed p-10 text-center">
    <h3 className="text-xl text-ink">{title}</h3>
    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink/55">{message}</p>
  </div>
)

export const StatusPill = ({ status }: { status?: string }) => {
  const value = (status ?? 'new').toLowerCase()
  const tone = value.includes('confirm') || value.includes('done') || value.includes('paid')
    ? 'bg-emerald-100 text-emerald-800'
    : value.includes('cancel')
      ? 'bg-red-100 text-red-700'
      : value.includes('progress') || value.includes('contact')
        ? 'bg-amber-100 text-amber-800'
        : 'bg-stone text-ink/70'
  return (
    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${tone}`}>
      {status ?? 'new'}
    </span>
  )
}
