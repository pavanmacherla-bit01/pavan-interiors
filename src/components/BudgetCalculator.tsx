import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Calculator, LoaderCircle, MessageCircle, RotateCcw } from 'lucide-react'
import { useData } from '../context/DataContext'
import { defaultPricing } from '../lib/data'
import { isSupabaseConfigured, supabase, supabaseSetupMessage } from '../lib/supabase'
import { formatCurrency, isValidEmail, isValidIndianMobile } from '../lib/utils'
import type { BudgetTier, EstimateSubmission } from '../lib/types'
import { DemoNotice, Reveal, SectionHeading } from './ui'

const tiers: BudgetTier[] = ['Basic', 'Standard', 'Premium', 'Luxury']
const roomOptions = [
  'Kitchen',
  'Bedrooms',
  'Living Room',
  'Bathrooms',
  'Dining Room',
  'Balcony',
  'Pooja Room',
  'Home Office',
  'Wardrobes',
] as const

const roomWeights: Record<string, number> = {
  Kitchen: 0.18,
  Bedrooms: 0.26,
  'Living Room': 0.2,
  Bathrooms: 0.12,
  'Dining Room': 0.08,
  Balcony: 0.04,
  'Pooja Room': 0.04,
  'Home Office': 0.07,
  Wardrobes: 0.09,
}

const styleMultipliers: Record<string, number> = {
  Modern: 1,
  Contemporary: 1.08,
  Classic: 1.15,
  Luxury: 1.3,
}

type CalculatorState = {
  propertyType: string
  bedrooms: number
  area: number
  style: string
  quality: BudgetTier
  furniture: 'None' | 'Basic' | 'Full'
  modularKitchen: boolean
  falseCeiling: boolean
  lighting: boolean
  storage: boolean
  rooms: string[]
}

const initialState: CalculatorState = {
  propertyType: '2 BHK',
  bedrooms: 2,
  area: 1200,
  style: 'Modern',
  quality: 'Standard',
  furniture: 'Basic',
  modularKitchen: true,
  falseCeiling: true,
  lighting: true,
  storage: true,
  rooms: ['Kitchen', 'Bedrooms', 'Living Room', 'Bathrooms'],
}

const Toggle = ({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (value: boolean) => void
}) => (
  <label className="flex cursor-pointer items-center gap-2.5 text-xs text-ink/75">
    <input
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      className="h-4 w-4 accent-[#b9975b]"
    />
    <span>{label}</span>
  </label>
)

export const BudgetCalculator = ({ standalone = false }: { standalone?: boolean }) => {
  const { propertyTypes, pricing, siteContent } = useData()
  const [state, setState] = useState<CalculatorState>(initialState)
  const [contact, setContact] = useState({ name: '', email: '', mobile: '' })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'setup'>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [reference, setReference] = useState('')

  const priceRows = pricing.length ? pricing : defaultPricing

  const rowValue = (key: string, tier: BudgetTier) => {
    const row = priceRows.find((item) => item.key === key)
    return row ? Number(row[tier.toLowerCase() as keyof typeof row] ?? 0) : 0
  }

  const calculate = (tier: BudgetTier) => {
    const baseRate = rowValue('base_rate', tier)
    const styleFactor = styleMultipliers[state.style] ?? 1
    const areaBase = state.area * baseRate * styleFactor
    const totalWeight = state.rooms.reduce((sum, room) => sum + (roomWeights[room] ?? 0), 0) || 1
    const roomBreakdown = state.rooms.map((room) => ({
      room,
      amount: areaBase * ((roomWeights[room] ?? 0) / totalWeight),
    }))
    const amountFor = (room: string) => roomBreakdown.find((item) => item.room === room)?.amount ?? 0

    const kitchenAddon = state.modularKitchen
      ? rowValue('modular_kitchen', tier) * (1 + Math.max(0, state.bedrooms - 2) * 0.08)
      : 0
    const ceilingAreaFactor = Math.min(1.6, Math.max(0.7, state.area / 1000))
    const ceilingAddon = state.falseCeiling ? rowValue('false_ceiling', tier) * ceilingAreaFactor : 0
    const lightingRoomsFactor = Math.min(1.8, Math.max(0.6, state.rooms.length / 4))
    const lightingAddon = state.lighting ? rowValue('lighting', tier) * lightingRoomsFactor : 0
    const storageAddon = state.storage
      ? rowValue('storage', tier) * Math.max(0.5, state.bedrooms / 2)
      : 0
    const furnitureAddon = rowValue('furniture', tier) * (state.furniture === 'Full' ? 1 : state.furniture === 'Basic' ? 0.4 : 0)

    const total =
      areaBase + kitchenAddon + ceilingAddon + lightingAddon + storageAddon + furnitureAddon

    return {
      tier,
      total,
      areaBase,
      roomBreakdown,
      kitchen: amountFor('Kitchen') + kitchenAddon,
      bedrooms: amountFor('Bedrooms') + storageAddon,
      living: amountFor('Living Room'),
      bathrooms: amountFor('Bathrooms'),
      furniture: furnitureAddon,
      lighting: lightingAddon,
      materials: areaBase * 0.38,
      ceiling: ceilingAddon,
      storage: storageAddon,
    }
  }

  const results = tiers.map((tier) => calculate(tier))
  const selected = results.find((result) => result.tier === state.quality) ?? results[1]

  const set = <K extends keyof CalculatorState>(key: K, value: CalculatorState[K]) =>
    setState((current) => ({ ...current, [key]: value }))

  const toggleRoom = (room: string) =>
    setState((current) => ({
      ...current,
      rooms: current.rooms.includes(room)
        ? current.rooms.filter((item) => item !== room)
        : [...current.rooms, room],
    }))

  const submitEstimate = async (event: FormEvent) => {
    event.preventDefault()
    if (!contact.name.trim() || !isValidEmail(contact.email) || !isValidIndianMobile(contact.mobile)) {
      setStatus('error')
      setStatusMessage('Enter your name, a valid email and a 10-digit mobile number.')
      return
    }
    if (!isSupabaseConfigured || !supabase) {
      setStatus('setup')
      setStatusMessage(supabaseSetupMessage)
      return
    }
    setStatus('submitting')
    const payload: EstimateSubmission = {
      name: contact.name.trim(),
      email: contact.email.trim().toLowerCase(),
      mobile: contact.mobile,
      total: Math.round(selected.total),
      breakdown: {
        kitchen: Math.round(selected.kitchen),
        bedrooms: Math.round(selected.bedrooms),
        living: Math.round(selected.living),
        bathrooms: Math.round(selected.bathrooms),
        furniture: Math.round(selected.furniture),
        lighting: Math.round(selected.lighting),
        materials: Math.round(selected.materials),
        ceiling: Math.round(selected.ceiling),
        storage: Math.round(selected.storage),
      },
      inputs: { ...state },
    }
    const { data, error } = await supabase.from('estimates').insert([payload]).select('id').single()
    if (error) {
      setStatus('error')
      setStatusMessage(`We could not save your estimate: ${error.message}`)
      return
    }
    setReference(String(data.id).slice(0, 8).toUpperCase())
    setStatus('success')
    setStatusMessage('Your estimate has been saved. Our team will contact you with a measured quotation.')
  }

  const whatsappNumber = (siteContent.whatsapp || siteContent.phone).replace(/\D/g, '')
  const whatsappMessage = encodeURIComponent(
    `Interior estimate request\nProperty: ${state.propertyType}, ${state.area} sq ft\nStyle: ${state.style}, ${state.quality}\nEstimated budget: ${formatCurrency(Math.round(selected.total))}`,
  )

  return (
    <section className={standalone ? 'section-pad bg-cream' : 'bg-white'}>
      <div className="container-x">
        {!standalone && (
          <SectionHeading
            eyebrow="Budget Estimation Calculator"
            title={
              <>
                Clarity before <em className="font-normal text-gold-dark">commitment.</em>
              </>
            }
            description="Adjust the inputs to see an indicative breakdown. Every rate comes from configurable pricing, not a hidden market claim."
            action={<DemoNotice>Indicative sample rates</DemoNotice>}
          />
        )}

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_1fr]">
          <Reveal className="surface p-5 md:p-7">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl text-ink">Your project details</h3>
              <button
                type="button"
                onClick={() => setState(initialState)}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-dark hover:text-ink"
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label>
                <span className="field-label">Property type</span>
                <select className="field" value={state.propertyType} onChange={(e) => set('propertyType', e.target.value)}>
                  {propertyTypes.map((property) => <option key={property.id} value={property.name}>{property.name}</option>)}
                  <option value="Other">Other</option>
                </select>
              </label>
              <label>
                <span className="field-label">Bedrooms</span>
                <input className="field" type="number" min={1} max={10} value={state.bedrooms} onChange={(e) => set('bedrooms', Math.max(1, Number(e.target.value) || 1))} />
              </label>
              <label>
                <span className="field-label">Total area (sq ft)</span>
                <input className="field" type="number" min={100} max={20000} value={state.area} onChange={(e) => set('area', Math.max(100, Number(e.target.value) || 100))} />
              </label>
              <label>
                <span className="field-label">Design style</span>
                <select className="field" value={state.style} onChange={(e) => set('style', e.target.value)}>
                  {Object.keys(styleMultipliers).map((style) => <option key={style} value={style}>{style}</option>)}
                </select>
              </label>
              <label>
                <span className="field-label">Material quality</span>
                <select className="field" value={state.quality} onChange={(e) => set('quality', e.target.value as BudgetTier)}>
                  {tiers.map((tier) => <option key={tier} value={tier}>{tier}</option>)}
                </select>
              </label>
              <label>
                <span className="field-label">Furniture requirement</span>
                <select className="field" value={state.furniture} onChange={(e) => set('furniture', e.target.value as CalculatorState['furniture'])}>
                  <option value="None">No furniture</option>
                  <option value="Basic">Essential furniture</option>
                  <option value="Full">Complete furniture package</option>
                </select>
              </label>
            </div>

            <div className="mt-7">
              <p className="field-label">Rooms to design</p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
                {roomOptions.map((room) => (
                  <Toggle key={room} label={room} checked={state.rooms.includes(room)} onChange={() => toggleRoom(room)} />
                ))}
              </div>
            </div>

            <div className="mt-7 border-t border-ink/10 pt-6">
              <p className="field-label">Additional requirements</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Toggle label="Modular kitchen" checked={state.modularKitchen} onChange={(value) => set('modularKitchen', value)} />
                <Toggle label="False ceiling" checked={state.falseCeiling} onChange={(value) => set('falseCeiling', value)} />
                <Toggle label="Lighting scheme" checked={state.lighting} onChange={(value) => set('lighting', value)} />
                <Toggle label="Extra storage" checked={state.storage} onChange={(value) => set('storage', value)} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {results.map((result) => (
                <button
                  key={result.tier}
                  type="button"
                  onClick={() => set('quality', result.tier)}
                  className={`border p-3 text-left transition-all ${
                    state.quality === result.tier
                      ? 'border-gold bg-ink text-white'
                      : 'border-ink/10 bg-white text-ink hover:border-gold/50'
                  }`}
                >
                  <span className={`text-[10px] font-bold uppercase tracking-[0.14em] ${state.quality === result.tier ? 'text-gold' : 'text-ink/45'}`}>
                    {result.tier}
                  </span>
                  <span className="mt-2 block text-sm font-semibold">{formatCurrency(Math.round(result.total))}</span>
                </button>
              ))}
            </div>

            <div className="bg-ink p-6 text-white md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Estimated total</p>
                  <p className="mt-2 font-display text-4xl md:text-5xl">{formatCurrency(Math.round(selected.total))}</p>
                </div>
                <span className="border border-white/20 px-3 py-1.5 text-[11px] uppercase tracking-widest text-white/70">
                  {state.quality} · {state.style}
                </span>
              </div>
              <p className="mt-4 text-xs leading-6 text-white/55">
                Indicative only. Final pricing requires site measurements, drawings and a confirmed material specification.
              </p>
            </div>

            <div className="surface p-5 md:p-7">
              <div className="flex items-center gap-2">
                <Calculator size={17} className="text-gold" />
                <h3 className="text-xl text-ink">Transparent cost breakdown</h3>
              </div>
              <div className="mt-5 space-y-3 text-sm">
                {[
                  { label: 'Kitchen (incl. modular add-on)', value: selected.kitchen },
                  { label: 'Bedroom interiors (incl. storage)', value: selected.bedrooms },
                  { label: 'Living room interiors', value: selected.living },
                  { label: 'Bathroom interiors', value: selected.bathrooms },
                  { label: 'Furniture package', value: selected.furniture },
                  { label: 'Lighting scheme', value: selected.lighting },
                  { label: 'False ceiling', value: selected.ceiling },
                  { label: 'Materials share (included above, not added again)', value: selected.materials, included: true },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4 border-b border-ink/8 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-ink/60">{item.label}</span>
                    <span className={`shrink-0 font-semibold ${item.included ? 'text-gold-dark' : 'text-ink'}`}>
                      {formatCurrency(Math.round(item.value))}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t-2 border-ink pt-4 text-base font-bold">
                <span>Estimated total</span>
                <span>{formatCurrency(Math.round(selected.total))}</span>
              </div>
            </div>

            <form onSubmit={submitEstimate} className="surface p-5 md:p-7">
              <h3 className="text-xl text-ink">Send this estimate for a quotation</h3>
              <p className="mt-2 text-xs leading-6 text-ink/55">We will use your inputs as the starting point for a measured, professional quotation.</p>
              {status !== 'idle' && (
                <div className={`mt-4 flex items-start gap-2 border px-3 py-2.5 text-xs leading-5 ${
                  status === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : status === 'submitting'
                      ? 'border-ink/10 bg-stone/40 text-ink/70'
                      : status === 'setup'
                        ? 'notice'
                        : 'border-red-200 bg-red-50 text-red-800'
                }`}>
                  {status === 'submitting' ? <LoaderCircle size={15} className="animate-spin" /> : status === 'success' ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
                  <span>
                    {statusMessage}
                    {status === 'success' && reference && <> Reference: {reference}.</>}
                  </span>
                </div>
              )}
              {status === 'success' && whatsappNumber && (
                <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-gold-dark underline underline-offset-4">
                  <MessageCircle size={14} /> Discuss on WhatsApp
                </a>
              )}
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <input className="field" value={contact.name} onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))} placeholder="Your name" aria-label="Your name" />
                <input className="field" type="email" value={contact.email} onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))} placeholder="Email address" aria-label="Email address" />
                <input className="field" value={contact.mobile} onChange={(e) => setContact((c) => ({ ...c, mobile: e.target.value }))} placeholder="Mobile number" inputMode="tel" aria-label="Mobile number" />
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="submit" className="btn btn-gold" disabled={status === 'submitting'}>
                  {status === 'submitting' ? 'Saving…' : 'Submit for Quotation'}
                </button>
                <Link to="/quote" className="btn btn-outline">Full Quotation Form</Link>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
