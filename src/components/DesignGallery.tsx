import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Box, Check, Filter, X } from 'lucide-react'
import { useData } from '../context/DataContext'
import { compactCurrency } from '../lib/utils'
import type { BudgetTier, Design } from '../lib/types'
import { SiteImage } from './SiteImage'
import { DemoNotice, Reveal, SectionHeading } from './ui'

const tiers: BudgetTier[] = ['Basic', 'Standard', 'Premium', 'Luxury']
const styles = ['Modern', 'Contemporary', 'Classic', 'Luxury']

export const DesignGallery = ({
  limit,
  showFilters = true,
  syncUrl = true,
  title,
  eyebrow = 'Interior Design Explorer',
  description,
}: {
  limit?: number
  showFilters?: boolean
  syncUrl?: boolean
  title?: ReactNode
  eyebrow?: string
  description?: string
}) => {
  const { designs, designCategories } = useData()
  const [searchParams, setSearchParams] = useSearchParams()
  const [room, setRoom] = useState(searchParams.get('room') ?? searchParams.get('property') ?? 'All')
  const [style, setStyle] = useState('All')
  const [tier, setTier] = useState('All')
  const [color, setColor] = useState('All')
  const [selected, setSelected] = useState<Design | null>(null)

  const propertyParam = syncUrl ? searchParams.get('property') : null

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  const colors = useMemo(
    () => Array.from(new Set(designs.flatMap((design) => design.colors))).sort(),
    [designs],
  )

  const filtered = useMemo(() => {
    const result = designs.filter((design) => {
      const matchesProperty = !propertyParam || design.propertyTypes.includes(propertyParam)
      const matchesRoom = room === 'All' || design.category === room
      const matchesStyle = style === 'All' || design.style === style
      const matchesTier = tier === 'All' || design.tier === tier
      const matchesColor = color === 'All' || design.colors.includes(color)
      return matchesProperty && matchesRoom && matchesStyle && matchesTier && matchesColor
    })
    return limit ? result.slice(0, limit) : result
  }, [designs, propertyParam, room, style, tier, color, limit])

  const activeFilters = [room, style, tier, color].filter((value) => value !== 'All').length

  const clearFilters = () => {
    setRoom('All')
    setStyle('All')
    setTier('All')
    setColor('All')
    if (syncUrl) setSearchParams({}, { replace: true })
  }

  const updateRoom = (value: string) => {
    setRoom(value)
    if (syncUrl) {
      const next = new URLSearchParams(searchParams)
      if (value === 'All') next.delete('room')
      else next.set('room', value)
      next.delete('property')
      setSearchParams(next, { replace: true })
    }
  }

  return (
    <section className="section-pad bg-cream" id="design-gallery">
      <div className="container-x">
        <SectionHeading
          eyebrow={eyebrow}
          title={title ?? <>A design library for <em className="font-normal text-gold-dark">every room.</em></>}
          description={
            description ??
            'Browse sample concepts across twelve room categories. Refine by room, style, budget and palette, then open a design for its material story.'
          }
          action={<DemoNotice>Sample concepts &amp; budgets</DemoNotice>}
        />

        {showFilters && (
          <div className="mt-9 border border-ink/10 bg-white p-4 md:p-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">
                <Filter size={15} className="text-gold" /> Filters
              </span>
              <select className="field !w-auto min-w-[9rem] !min-h-[2.5rem] !py-1.5 !text-xs" value={room} onChange={(event) => updateRoom(event.target.value)} aria-label="Filter by room type">
                <option value="All">All rooms</option>
                {designCategories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <select className="field !w-auto min-w-[8rem] !min-h-[2.5rem] !py-1.5 !text-xs" value={style} onChange={(event) => setStyle(event.target.value)} aria-label="Filter by style">
                <option value="All">All styles</option>
                {styles.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <select className="field !w-auto min-w-[8rem] !min-h-[2.5rem] !py-1.5 !text-xs" value={tier} onChange={(event) => setTier(event.target.value)} aria-label="Filter by budget">
                <option value="All">All budgets</option>
                {tiers.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <select className="field !w-auto min-w-[9rem] !min-h-[2.5rem] !py-1.5 !text-xs" value={color} onChange={(event) => setColor(event.target.value)} aria-label="Filter by colour">
                <option value="All">All colours</option>
                {colors.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <button type="button" onClick={clearFilters} className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark underline underline-offset-4 disabled:opacity-30" disabled={!activeFilters && !propertyParam}>
                Clear all
              </button>
              <span className="ml-auto text-xs text-ink/45">{filtered.length} concepts</span>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((design, index) => (
            <Reveal key={design.id} delay={(index % 4) * 0.05}>
              <article className="group flex h-full flex-col border border-ink/8 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_26px_55px_-42px_rgba(23,22,20,0.6)]">
                <div className="image-zoom relative aspect-[4/3] overflow-hidden">
                  <SiteImage
                    src={design.image}
                    alt={`${design.name} — ${design.category} design concept`}
                    hint={design.category}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-ink/85 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
                    {design.style}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-cream/95 px-2.5 py-1 text-[10px] font-semibold text-ink">
                    {compactCurrency(design.estimatedCost)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-dark">{design.category}</p>
                  <h3 className="mt-2 text-xl leading-tight text-ink">{design.name}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-6 text-ink/55">{design.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {design.materials.slice(0, 2).map((material) => (
                      <span key={material} className="border border-ink/8 bg-cream px-2 py-1 text-[10px] text-ink/55">{material}</span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-ink/8 pt-4">
                    <span className="text-[10px] text-ink/45">{design.color} · {design.tier}</span>
                    <button type="button" onClick={() => setSelected(design)} className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-gold-dark hover:text-ink">
                      View Design <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 border border-dashed border-ink/15 p-10 text-center text-sm text-ink/55">
            No sample concepts match these filters. Try clearing one or more filters.
          </div>
        )}

        {limit && (
          <div className="mt-10 text-center">
            <Link to="/designs" className="btn btn-outline">
              View Full Design Library <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.name} design details`}
              className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-cream md:grid-cols-2"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-ink text-white"
                aria-label="Close design details"
              >
                <X size={17} />
              </button>
              <SiteImage
                src={selected.image}
                alt={`${selected.name} — ${selected.category} design concept`}
                hint={selected.category}
                wrapperClassName="h-64 w-full md:h-full"
                className="h-full w-full object-cover"
              />
              <div className="p-6 md:p-9">
                <span className="eyebrow">{selected.category}</span>
                <h3 className="mt-4 text-3xl text-ink">{selected.name}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/60">{selected.description}</p>
                <div className="mt-6 space-y-4 text-sm">
                  <div>
                    <p className="field-label">Materials used</p>
                    <ul className="mt-2 space-y-1.5 text-ink/70">
                      {selected.materials.map((material) => (
                        <li key={material} className="flex items-center gap-2"><Check size={13} className="text-gold" />{material}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="field-label">Colour combination</p>
                    <p className="text-ink/70">{selected.colors.join(' + ')}</p>
                  </div>
                  <div className="flex items-center justify-between border-y border-ink/10 py-3">
                    <span className="field-label !mb-0">Sample budget</span>
                    <span className="font-display text-2xl text-gold-dark">{compactCurrency(selected.estimatedCost)}</span>
                  </div>
                </div>
                <p className="notice mt-4 rounded-sm p-3">Indicative sample price only. Final cost depends on measurements, materials and site conditions.</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Link to="/3d-studio" className="btn btn-dark"><Box size={14} /> Customise in 3D</Link>
                  <Link to="/book" className="btn btn-gold">Book Consultation</Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
