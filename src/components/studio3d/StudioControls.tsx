import type { LucideIcon } from 'lucide-react'
import { Archive, Boxes, Check, Lamp, Layers, Lightbulb, Sparkles, Sun, Warehouse } from 'lucide-react'
import { useStudio } from '../../context/StudioContext'
import {
  accessories,
  countertopMaterials,
  findCategory,
  handleMaterials,
  shutterMaterials,
  themes,
} from '../../lib/studio/data'
import type { StudioLayoutId } from '../../lib/studio/types'
import { ControlSection, MaterialSwatches } from './controls'
import { DimensionControls } from './DimensionControls'
import { CategoryControls } from './CategoryControls'
import { StudioSummary } from './StudioSummary'

const LayoutPlan = ({ id, active }: { id: StudioLayoutId; active: boolean }) => (
  <svg
    viewBox="0 0 80 64"
    className={`h-full w-full transition-colors ${active ? 'text-gold-dark' : 'text-ink/25'}`}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="76" height="60" rx="7" strokeOpacity={0.28} />
    {id === 'l-shaped' && <path d="M14 14h52v20H40v18H14z" />}
    {id === 'u-shaped' && <path d="M14 14h52v36H54V30H26v20H14z" />}
    {id === 'parallel' && (
      <>
        <rect x="14" y="14" width="52" height="11" rx="2" />
        <rect x="14" y="39" width="52" height="11" rx="2" />
      </>
    )}
    {id === 'straight' && <rect x="14" y="26" width="52" height="12" rx="2" />}
    {id === 'island' && (
      <>
        <rect x="10" y="10" width="60" height="44" rx="4" strokeOpacity={0.35} />
        <rect x="29" y="23" width="22" height="18" rx="3" />
      </>
    )}
    {!['l-shaped', 'u-shaped', 'parallel', 'straight', 'island'].includes(id) && <rect x="16" y="16" width="48" height="32" rx="3" />}
  </svg>
)

const LayoutControl = () => {
  const { config, setLayout } = useStudio()
  const category = findCategory(config.category)
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {category.layouts.map((layout) => {
        const active = config.layout === layout.id
        const note = layout.description.split(' · ')[1]
        return (
          <button
            key={layout.id}
            type="button"
            onClick={() => setLayout(layout.id)}
            aria-pressed={active}
            className={`group rounded-2xl border p-3 text-left transition-all ${
              active
                ? 'border-gold bg-gradient-to-br from-gold/10 to-white shadow-[0_16px_42px_-32px_rgba(143,115,62,0.95)]'
                : 'border-ink/10 bg-white hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_16px_36px_-32px_rgba(11,10,9,0.9)]'
            }`}
          >
            <span className="relative block h-28 overflow-hidden rounded-2xl border border-ink/8 bg-cream">
              <LayoutPlan id={layout.id} active={active} />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-ink/50">
                {layout.complexity.toFixed(2)}× complexity
              </span>
            </span>
            <span className="mt-3 flex items-start justify-between gap-3">
              <span className="min-w-0">
                <span className="block text-[13px] font-semibold text-ink">{layout.name}</span>
                <span className="mt-1 block text-[10px] font-semibold text-gold-dark">
                  {layout.dimensions.length.toFixed(1)} × {layout.dimensions.width.toFixed(1)} m
                </span>
                {note && <span className="mt-1 block text-[10px] leading-4 text-ink/45">{note}</span>}
              </span>
              {active && (
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <Check size={13} />
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}

const ThemeControl = () => {
  const { config, setTheme } = useStudio()
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {themes.map((theme) => {
        const active = config.theme === theme.id
        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => setTheme(theme.id)}
            aria-pressed={active}
            className={`rounded-2xl border p-4 text-left transition-all ${
              active
                ? 'border-gold bg-gold/8 shadow-[0_16px_40px_-30px_rgba(143,115,62,0.95)]'
                : 'border-ink/10 bg-white hover:-translate-y-0.5 hover:border-gold/60'
            }`}
          >
            <span className="flex h-12 gap-1 overflow-hidden rounded-xl border border-black/8">
              {theme.swatches.map((color) => (
                <span key={color} className="h-full flex-1" style={{ background: color }} />
              ))}
            </span>
            <span className="mt-3 flex items-center justify-between gap-2">
              <span className="truncate text-[12px] font-semibold text-ink">{theme.name}</span>
              {active && (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <Check size={11} />
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}

const accessoryIcons: Record<string, LucideIcon> = {
  'soft-close': Layers,
  'undercab-light': Lightbulb,
  'tall-unit': Warehouse,
  organiser: Archive,
  'cove-lighting': Sun,
  'statement-pendant': Lamp,
  'mirror-light': Lightbulb,
  'smart-storage': Boxes,
}

const AccessoryControl = () => {
  const { config, toggleAccessory } = useStudio()
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {accessories.map((item) => {
        const checked = config.accessories.includes(item.id)
        const Icon = accessoryIcons[item.id] ?? Sparkles
        return (
          <label
            key={item.id}
            className={`relative flex cursor-pointer gap-3 rounded-2xl border p-4 transition-all ${
              checked ? 'border-gold bg-gold/8 shadow-[0_14px_38px_-30px_rgba(143,115,62,0.95)]' : 'border-ink/10 bg-white hover:border-gold/60'
            }`}
          >
            <input type="checkbox" checked={checked} onChange={() => toggleAccessory(item.id)} className="sr-only" />
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                checked ? 'border-gold bg-gold/15 text-gold-dark' : 'border-ink/10 bg-cream text-ink/45'
              }`}
            >
              <Icon size={19} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12px] font-semibold text-ink">{item.name}</span>
              <span className="mt-1 block text-[10px] leading-4 text-ink/45">{item.description}</span>
              <span className="mt-2 block text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                ₹{item.price.toLocaleString('en-IN')} indicative
              </span>
            </span>
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                checked ? 'border-ink bg-ink text-white' : 'border-ink/20'
              }`}
            >
              {checked && <Check size={11} />}
            </span>
          </label>
        )
      })}
    </div>
  )
}

export const StudioControls = ({ getPreview }: { getPreview?: () => string | undefined }) => {
  const { config, update } = useStudio()
  const isKitchen = config.category === 'kitchens'

  return (
    <div className="space-y-5">
      <div className="rounded-[26px] bg-ink px-6 py-7 text-ivory sm:px-8 sm:py-8">
        <span className="eyebrow !text-gold">Customisation</span>
        <h2 className="mt-3 font-display text-3xl text-ivory sm:text-4xl">Make it yours</h2>
        <p className="mt-3 max-w-3xl text-[11px] leading-6 text-ivory/60 sm:text-xs">
          Every option updates the 3D scene instantly. Rates shown in tooltips are demo values and can be changed in admin.
        </p>
      </div>

      <ControlSection title="Layout" eyebrow="Plan" defaultOpen>
        <LayoutControl />
      </ControlSection>

      <ControlSection title="Ready Looks" eyebrow="Curated palettes" defaultOpen>
        <ThemeControl />
      </ControlSection>

      {isKitchen && (
        <>
          <ControlSection title="Lower Shutters" eyebrow="Material and finish" defaultOpen>
            <MaterialSwatches options={shutterMaterials} value={config.lowerShutter} onChange={(id) => update({ lowerShutter: id, theme: 'custom' })} columns={4} />
          </ControlSection>
          <ControlSection title="Upper Shutters" eyebrow="Independent finish" defaultOpen>
            <MaterialSwatches options={shutterMaterials} value={config.upperShutter} onChange={(id) => update({ upperShutter: id, theme: 'custom' })} columns={4} />
          </ControlSection>
          <ControlSection title="Countertop" eyebrow="Work surface" defaultOpen>
            <MaterialSwatches options={countertopMaterials} value={config.countertop} onChange={(id) => update({ countertop: id, theme: 'custom' })} columns={3} />
          </ControlSection>
          <ControlSection title="Handles" eyebrow="Hardware" defaultOpen>
            <MaterialSwatches options={handleMaterials} value={config.handle} onChange={(id) => update({ handle: id, theme: 'custom' })} columns={3} />
          </ControlSection>
        </>
      )}

      {!isKitchen && <CategoryControls />}

      <DimensionControls />

      <ControlSection title="Accessories" eyebrow="Additions" defaultOpen>
        <AccessoryControl />
      </ControlSection>

      <StudioSummary getPreview={getPreview} />

      <div className="flex items-start gap-3 rounded-[26px] border border-gold/25 bg-gold/6 p-5 text-[11px] leading-6 text-ink/55">
        <Sparkles size={15} className="mt-1 shrink-0 text-gold-dark" />
        <span>Demo material pricing is indicative. Final rates are configured by the studio in the admin dashboard.</span>
      </div>
    </div>
  )
}
