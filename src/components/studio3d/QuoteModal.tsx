import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, LoaderCircle, X } from 'lucide-react'
import { useStudio } from '../../context/StudioContext'
import { useData } from '../../context/DataContext'
import { findCategory, findLayout, findMaterial } from '../../lib/studio/data'
import { calculateEstimate } from '../../lib/studio/estimate'
import { isSupabaseConfigured, supabase } from '../../lib/supabase'
import { isValidEmail, isValidIndianMobile } from '../../lib/utils'
import type { StudioEnquiry } from '../../lib/studio/types'

type Props = {
  open: boolean
  onClose: () => void
  getPreview?: () => string | undefined
}

export const QuoteModal = ({ open, onClose, getPreview }: Props) => {
  const { config } = useStudio()
  const { studioMaterials, studioRates } = useData()
  const overrides = useMemo(() => ({
    materials: Object.fromEntries(studioMaterials.map((item) => [item.id, Number(item.price)])),
    rates: Object.fromEntries(studioRates.map((item) => [item.key, Number(item.amount)])),
  }), [studioMaterials, studioRates])
  const estimate = useMemo(() => calculateEstimate(config, overrides), [config, overrides])
  const [form, setForm] = useState({ name: '', email: '', mobile: '', city: '', propertyType: 'Residential Apartment', roomType: findCategory(config.category).name, requirements: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [status, setStatus] = useState('')

  const set = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }))

  const submit = async (event?: React.FormEvent) => {
    event?.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your full name.'
    if (!isValidEmail(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (!isValidIndianMobile(form.mobile)) nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number.'
    if (form.requirements.trim().length < 10) nextErrors.requirements = 'Tell us a little more about your project.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    if (!supabase) {
      setStatus(isSupabaseConfigured ? 'Supabase is unavailable right now. Please try again.' : 'Online quote saving is not configured yet. Please contact the studio directly.')
      return
    }

    setSending(true)
    setStatus('')
    const materials = [findMaterial(config.lowerShutter).name, findMaterial(config.upperShutter).name, findMaterial(config.countertop).name, findMaterial(config.flooring).name]
    const payload: StudioEnquiry = {
      type: 'quotation',
      name: form.name.trim(),
      email: form.email.trim(),
      mobile: form.mobile.replace(/\D/g, ''),
      subject: `3D Studio quote · ${findCategory(config.category).name}`,
      message: form.requirements.trim(),
      details: {
        city: form.city.trim(),
        property_type: form.propertyType,
        room_type: form.roomType,
        room_dimensions: `${config.room.length.toFixed(2)} × ${config.room.width.toFixed(2)} × ${config.room.height.toFixed(2)} m`,
        selected_design: findLayout(config.layout).name,
        selected_materials: materials.join(', '),
        estimated_budget: estimate.total,
        design_configuration: config,
        preview_image: getPreview?.(),
      },
    }
    const { error } = await supabase.from('enquiries').insert([payload])
    let configError = null
    if (!error) {
      const configResult = await supabase.from('studio_configs').insert([{
        name: `${findCategory(config.category).name} · ${findLayout(config.layout).name}`,
        category: config.category,
        layout: config.layout,
        config,
        estimate: estimate.total,
        customer_name: form.name.trim(),
        customer_email: form.email.trim(),
        customer_mobile: form.mobile.replace(/\D/g, ''),
      }])
      configError = configResult.error
    }
    setSending(false)
    if (error) {
      setStatus(`We could not send your quote request: ${error.message}`)
      return
    }
    setSent(true)
    setStatus(configError
      ? `Quote request saved, but the design record could not be stored: ${configError.message}`
      : 'Your 3D design and quote request have been saved. Our studio will contact you with a measured quotation.')
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink/60 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="my-6 w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl md:p-8" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow">Studio quotation</span>
                <h2 className="mt-2 font-display text-3xl text-ink">Send this design to the studio</h2>
                <p className="mt-2 text-xs leading-5 text-ink/55">We will use this configuration as the starting point for a measured quotation.</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close quote form" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 text-ink/60 hover:border-gold"><X size={16} /></button>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label className="block"><span className="field-label">Full name</span><input className="field mt-1" value={form.name} onChange={(event) => set('name', event.target.value)} />{errors.name && <span className="mt-1 block text-[10px] text-red-600">{errors.name}</span>}</label>
              <label className="block"><span className="field-label">Email</span><input className="field mt-1" type="email" value={form.email} onChange={(event) => set('email', event.target.value)} />{errors.email && <span className="mt-1 block text-[10px] text-red-600">{errors.email}</span>}</label>
              <label className="block"><span className="field-label">Mobile</span><input className="field mt-1" value={form.mobile} onChange={(event) => set('mobile', event.target.value)} />{errors.mobile && <span className="mt-1 block text-[10px] text-red-600">{errors.mobile}</span>}</label>
              <label className="block"><span className="field-label">City</span><input className="field mt-1" value={form.city} onChange={(event) => set('city', event.target.value)} /></label>
              <label className="block"><span className="field-label">Property type</span><select className="field mt-1" value={form.propertyType} onChange={(event) => set('propertyType', event.target.value)}><option>Residential Apartment</option><option>Independent House</option><option>Villa</option><option>Commercial Space</option></select></label>
              <label className="block"><span className="field-label">Room type</span><input className="field mt-1" value={form.roomType} onChange={(event) => set('roomType', event.target.value)} /></label>
            </div>

            <label className="mt-3 block"><span className="field-label">Additional requirements</span><textarea className="field mt-1 min-h-24" value={form.requirements} onChange={(event) => set('requirements', event.target.value)} placeholder="Tell us about timelines, site readiness, family needs or anything else we should know." />{errors.requirements && <span className="mt-1 block text-[10px] text-red-600">{errors.requirements}</span>}</label>

            <div className="mt-4 rounded-2xl border border-gold/25 bg-gold/5 p-4 text-xs leading-6 text-ink/60">
              <span className="font-semibold text-gold-dark">Attached with your request:</span> {findLayout(config.layout).name}, {config.room.length.toFixed(2)} × {config.room.width.toFixed(2)} m, indicative estimate ₹{estimate.total.toLocaleString('en-IN')} and the selected materials.
            </div>

            {status && <p className={`mt-4 text-xs leading-5 ${sent ? 'text-emerald-700' : 'text-red-600'}`}>{status}</p>}

            {!sent ? (
              <button type="button" onClick={() => void submit()} disabled={sending} className="btn btn-gold mt-5 w-full">
                {sending ? <LoaderCircle size={15} className="animate-spin" /> : <Check size={15} />}
                {sending ? 'Sending…' : 'Send quote request'}
              </button>
            ) : (
              <button type="button" onClick={onClose} className="btn btn-outline mt-5 w-full">Done</button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
