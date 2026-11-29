import { useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import type { MaterialOption } from '../../lib/studio/types'

export const ControlSection = ({
  title,
  eyebrow,
  children,
  defaultOpen = false,
}: {
  title: string
  eyebrow?: string
  children: ReactNode
  defaultOpen?: boolean
}) => {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className="overflow-hidden rounded-[26px] border border-ink/10 bg-white shadow-[0_24px_70px_-60px_rgba(11,10,9,0.7)]">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream/50 sm:px-8 sm:py-6"
      >
        <span>
          {eyebrow && <span className="block text-[10px] font-bold uppercase tracking-[0.26em] text-gold-dark">{eyebrow}</span>}
          <span className="mt-2 block font-display text-2xl text-ink sm:text-[28px]">{title}</span>
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 text-ink/50 transition-colors group-hover:border-gold">
          <ChevronDown size={17} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-ink/8 px-6 pb-7 pt-6 sm:px-8">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

const textureBackground = (texture: MaterialOption['texture']) => {
  if (texture === 'wood') return 'repeating-linear-gradient(90deg, transparent 0 4px, rgba(60,40,25,0.4) 5px 6px)'
  if (texture === 'marble') return 'linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.75) 36% 39%, transparent 40%), linear-gradient(65deg, transparent 62%, rgba(80,70,60,0.32) 63% 64%, transparent 65%)'
  if (texture === 'terrazzo') return 'radial-gradient(circle at 20% 30%, rgba(70,60,50,0.5) 1px, transparent 2px), radial-gradient(circle at 70% 60%, rgba(180,120,80,0.5) 2px, transparent 3px)'
  if (texture === 'concrete' || texture === 'stone') return 'radial-gradient(circle at 30% 40%, rgba(40,40,40,0.2) 1px, transparent 2px)'
  if (texture === 'tiles') return 'linear-gradient(90deg, transparent 48%, rgba(60,55,50,0.3) 49% 51%, transparent 52%), linear-gradient(0deg, transparent 48%, rgba(60,55,50,0.3) 49% 51%, transparent 52%)'
  if (texture === 'glass') return 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.7) 44% 52%, transparent 66%)'
  return 'linear-gradient(90deg, transparent 48%, rgba(60,55,50,0.3) 49% 51%, transparent 52%)'
}

export const MaterialSwatches = ({
  options,
  value,
  onChange,
  columns = 3,
}: {
  options: MaterialOption[]
  value: string
  onChange: (id: string) => void
  columns?: 2 | 3 | 4
}) => (
  <div className={`grid gap-3 sm:gap-4 ${columns === 2 ? 'grid-cols-2 sm:grid-cols-2' : columns === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3'}`}>
    {options.map((option) => {
      const active = value === option.id || value === option.color
      return (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.id)}
          aria-pressed={active}
          title={`${option.name} · demo rate ${option.price} ${option.unit}`}
          className={`group flex flex-col items-center gap-2 rounded-2xl border p-3 text-center transition-all sm:p-4 ${
            active
              ? 'border-gold bg-gold/8 shadow-[0_14px_36px_-24px_rgba(143,115,62,0.9)]'
              : 'border-ink/10 bg-white hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_12px_30px_-26px_rgba(11,10,9,0.8)]'
          }`}
        >
          <span
            className={`relative block h-14 w-14 overflow-hidden rounded-2xl border border-black/10 shadow-inner transition-transform group-hover:scale-[1.04] sm:h-16 sm:w-16 ${
              active ? 'ring-2 ring-gold ring-offset-2 ring-offset-white' : ''
            }`}
            style={{ background: option.color }}
          >
            {option.texture && (
              <span className="absolute inset-0 opacity-35" style={{ backgroundImage: textureBackground(option.texture) }} />
            )}
            {active && (
              <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white shadow-sm">
                <Check size={11} />
              </span>
            )}
          </span>
          <span className="text-[11px] font-semibold leading-4 text-ink/75">{option.name}</span>
        </button>
      )
    })}
  </div>
)

export const OptionChips = ({
  options,
  value,
  onChange,
}: {
  options: { id: string; name: string; color?: string }[]
  value: string
  onChange: (id: string) => void
}) => (
  <div className="flex flex-wrap gap-2">
    {options.map((option) => {
      const active = option.id === value || option.name === value
      return (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.name)}
          aria-pressed={active}
          className={`flex items-center gap-2 rounded-full border px-3 py-2 text-[11px] font-semibold transition-colors ${
            active ? 'border-ink bg-ink text-white' : 'border-ink/12 bg-white text-ink/60 hover:border-gold'
          }`}
        >
          {option.color && <span className="h-3 w-3 rounded-full border border-black/10" style={{ background: option.color }} />}
          {option.name}
        </button>
      )
    })}
  </div>
)
