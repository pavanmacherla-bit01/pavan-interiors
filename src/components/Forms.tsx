import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, CheckCircle2, LoaderCircle, MessageCircle, Send } from 'lucide-react'
import { useData } from '../context/DataContext'
import { isValidEmail, isValidIndianMobile, todayISO } from '../lib/utils'
import { isSupabaseConfigured, supabase, supabaseSetupMessage } from '../lib/supabase'
import type { Booking } from '../lib/types'

const Field = ({
  label,
  error,
  children,
  full,
}: {
  label: string
  error?: string
  children: ReactNode
  full?: boolean
}) => (
  <label className={full ? 'sm:col-span-2' : ''}>
    <span className="field-label">{label}</span>
    {children}
    {error && <span className="mt-1 block text-[11px] text-red-600">{error}</span>}
  </label>
)

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'setup'

const StatusMessage = ({ status, message }: { status: Status; message: string }) => {
  if (status === 'idle') return null
  const icon =
    status === 'submitting' ? (
      <LoaderCircle size={16} className="animate-spin" />
    ) : status === 'success' ? (
      <CheckCircle2 size={16} />
    ) : (
      <AlertCircle size={16} />
    )
  const tone =
    status === 'success'
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : status === 'submitting'
        ? 'bg-stone/40 text-ink/70 border-ink/10'
        : 'bg-red-50 text-red-800 border-red-200'
  return (
    <div className={`flex items-start gap-2 border px-3 py-2.5 text-xs leading-5 ${tone}`}>
      <span className="mt-0.5 shrink-0">{icon}</span>
      <span>{message}</span>
    </div>
  )
}

const SubmitButton = ({ status, label }: { status: Status; label: string }) => (
  <button type="submit" className="btn btn-gold w-full sm:w-auto" disabled={status === 'submitting'}>
    {status === 'submitting' ? <LoaderCircle size={15} className="animate-spin" /> : <Send size={15} />}
    {status === 'submitting' ? 'Sending…' : label}
  </button>
)

const timeSlots = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 02:00 PM',
  '02:00 PM – 04:00 PM',
  '04:00 PM – 06:00 PM',
  '06:00 PM – 08:00 PM',
]

const budgets = ['Basic', 'Standard', 'Premium', 'Luxury', 'Not sure yet']

export const BookingForm = () => {
  const { propertyTypes, siteContent } = useData()
  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    email: '',
    city: '',
    property_type: '',
    property_area: '',
    preferred_date: todayISO(),
    preferred_time: '',
    design_requirements: '',
    budget_range: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [reference, setReference] = useState('')

  const set = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (form.full_name.trim().length < 2) nextErrors.full_name = 'Enter your full name.'
    if (!isValidIndianMobile(form.mobile)) nextErrors.mobile = 'Enter a valid 10-digit mobile number.'
    if (!isValidEmail(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (!form.city.trim()) nextErrors.city = 'Enter your city.'
    if (!form.property_type) nextErrors.property_type = 'Select a property type.'
    if (!Number(form.property_area) || Number(form.property_area) < 100) nextErrors.property_area = 'Enter area in square feet.'
    if (!form.preferred_date) nextErrors.preferred_date = 'Choose a preferred date.'
    if (!form.preferred_time) nextErrors.preferred_time = 'Choose a preferred time.'
    if (form.design_requirements.trim().length < 10) nextErrors.design_requirements = 'Tell us a little about your requirements.'
    if (!form.budget_range) nextErrors.budget_range = 'Select a budget range.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus('error')
      setMessage('Please check the highlighted fields.')
      return
    }

    if (!isSupabaseConfigured || !supabase) {
      setStatus('setup')
      setMessage(supabaseSetupMessage)
      return
    }

    setStatus('submitting')
    const payload: Booking = {
      ...form,
      property_area: String(Number(form.property_area)),
      full_name: form.full_name.trim(),
      email: form.email.trim().toLowerCase(),
    }
    const { data, error } = await supabase.from('bookings').insert([payload]).select('id').single()
    if (error) {
      setStatus('error')
      setMessage(`We could not save your booking: ${error.message}`)
      return
    }
    setReference(String(data.id).slice(0, 8).toUpperCase())
    setStatus('success')
    setMessage('Your consultation request has been received. We will contact you to confirm the appointment.')
  }

  const whatsappNumber = (siteContent.whatsapp || siteContent.phone).replace(/\D/g, '')
  const whatsappMessage = encodeURIComponent(
    `Consultation request — ${form.full_name}\nProperty: ${form.property_type}, ${form.property_area} sq ft\nCity: ${form.city}\nPreferred: ${form.preferred_date}, ${form.preferred_time}\nRequirements: ${form.design_requirements}`,
  )

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <StatusMessage status={status} message={message} />
      {status === 'success' && (
        <div className="border border-gold/40 bg-gold/10 p-4 text-xs leading-6 text-ink/70">
          <p className="font-bold uppercase tracking-widest text-gold-dark">Request saved</p>
          <p className="mt-1">Reference: {reference}</p>
          {whatsappNumber && (
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 font-semibold text-gold-dark underline underline-offset-4"
            >
              <MessageCircle size={14} /> Send these details on WhatsApp
            </a>
          )}
          <p className="mt-2">
            <Link to="/designs" className="underline underline-offset-4">Explore designs</Link> while you wait.
          </p>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" error={errors.full_name}>
          <input className="field" value={form.full_name} onChange={(e) => set('full_name', e.target.value)} placeholder="Your full name" autoComplete="name" />
        </Field>
        <Field label="Mobile Number" error={errors.mobile}>
          <input className="field" value={form.mobile} onChange={(e) => set('mobile', e.target.value)} placeholder="10-digit mobile number" inputMode="tel" autoComplete="tel" />
        </Field>
        <Field label="Email" error={errors.email}>
          <input className="field" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="you@example.com" autoComplete="email" />
        </Field>
        <Field label="City" error={errors.city}>
          <input className="field" value={form.city} onChange={(e) => set('city', e.target.value)} placeholder="Your city" autoComplete="address-level2" />
        </Field>
        <Field label="Property Type" error={errors.property_type}>
          <select className="field" value={form.property_type} onChange={(e) => set('property_type', e.target.value)}>
            <option value="">Select property type</option>
            {propertyTypes.map((property) => <option key={property.id} value={property.name}>{property.name}</option>)}
            <option value="Other">Other</option>
          </select>
        </Field>
        <Field label="Property Area (sq ft)" error={errors.property_area}>
          <input className="field" type="number" min={100} value={form.property_area} onChange={(e) => set('property_area', e.target.value)} placeholder="e.g. 1200" />
        </Field>
        <Field label="Preferred Consultation Date" error={errors.preferred_date}>
          <input className="field" type="date" min={todayISO()} value={form.preferred_date} onChange={(e) => set('preferred_date', e.target.value)} />
        </Field>
        <Field label="Preferred Time" error={errors.preferred_time}>
          <select className="field" value={form.preferred_time} onChange={(e) => set('preferred_time', e.target.value)}>
            <option value="">Select a time slot</option>
            {timeSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
          </select>
        </Field>
        <Field label="Budget Range" error={errors.budget_range}>
          <select className="field" value={form.budget_range} onChange={(e) => set('budget_range', e.target.value)}>
            <option value="">Select budget range</option>
            {budgets.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
          </select>
        </Field>
        <Field label="Design Requirements" error={errors.design_requirements}>
          <input className="field" value={form.design_requirements} onChange={(e) => set('design_requirements', e.target.value)} placeholder="e.g. Complete 2 BHK interiors" />
        </Field>
        <Field label="Additional Message" full>
          <textarea className="field min-h-24" value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="Anything else we should know?" />
        </Field>
      </div>
      <SubmitButton status={status} label="Book Free Consultation" />
    </form>
  )
}

export const QuoteForm = () => {
  const { propertyTypes } = useData()
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    property_type: '',
    area: '',
    scope: '',
    budget: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const set = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your name.'
    if (!isValidEmail(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (!isValidIndianMobile(form.mobile)) nextErrors.mobile = 'Enter a valid mobile number.'
    if (!form.property_type) nextErrors.property_type = 'Select a property type.'
    if (!Number(form.area) || Number(form.area) < 100) nextErrors.area = 'Enter area in square feet.'
    if (form.message.trim().length < 10) nextErrors.message = 'Describe the work you need quoted.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus('error')
      setMessage('Please check the highlighted fields.')
      return
    }
    if (!isSupabaseConfigured || !supabase) {
      setStatus('setup')
      setMessage(supabaseSetupMessage)
      return
    }
    setStatus('submitting')
    const { error } = await supabase.from('enquiries').insert([
      {
        type: 'quotation',
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        mobile: form.mobile,
        subject: `${form.property_type} — ${form.scope || 'quotation request'}`,
        message: form.message.trim(),
        details: {
          property_type: form.property_type,
          area_sqft: Number(form.area),
          scope: form.scope,
          budget: form.budget,
        },
        status: 'new',
      },
    ])
    if (error) {
      setStatus('error')
      setMessage(`We could not save your request: ${error.message}`)
      return
    }
    setForm({ name: '', email: '', mobile: '', property_type: '', area: '', scope: '', budget: '', message: '' })
    setStatus('success')
    setMessage('Your quotation request has been saved. Our team will review it and get in touch.')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <StatusMessage status={status} message={message} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name}>
          <input className="field" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your full name" />
        </Field>
        <Field label="Mobile Number" error={errors.mobile}>
          <input className="field" value={form.mobile} onChange={(e) => set('mobile', e.target.value)} inputMode="tel" placeholder="10-digit mobile number" />
        </Field>
        <Field label="Email" error={errors.email}>
          <input className="field" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="you@example.com" />
        </Field>
        <Field label="Property Type" error={errors.property_type}>
          <select className="field" value={form.property_type} onChange={(e) => set('property_type', e.target.value)}>
            <option value="">Select property type</option>
            {propertyTypes.map((property) => <option key={property.id} value={property.name}>{property.name}</option>)}
            <option value="Other">Other</option>
          </select>
        </Field>
        <Field label="Area (sq ft)" error={errors.area}>
          <input className="field" type="number" min={100} value={form.area} onChange={(e) => set('area', e.target.value)} placeholder="e.g. 1800" />
        </Field>
        <Field label="Scope of Work">
          <select className="field" value={form.scope} onChange={(e) => set('scope', e.target.value)}>
            <option value="">Select scope</option>
            <option value="Complete home interiors">Complete home interiors</option>
            <option value="Modular kitchen">Modular kitchen</option>
            <option value="Bedroom interiors">Bedroom interiors</option>
            <option value="Living room interiors">Living room interiors</option>
            <option value="Renovation">Renovation</option>
            <option value="Consultation only">Consultation only</option>
          </select>
        </Field>
        <Field label="Budget Range">
          <select className="field" value={form.budget} onChange={(e) => set('budget', e.target.value)}>
            <option value="">Select budget</option>
            {budgets.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
          </select>
        </Field>
        <Field label="Requirements" error={errors.message} full>
          <textarea className="field min-h-28" value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="Tell us what you would like designed or quoted." />
        </Field>
      </div>
      <SubmitButton status={status} label="Request Quotation" />
    </form>
  )
}

export const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const set = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your name.'
    if (!isValidEmail(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (form.subject.trim().length < 3) nextErrors.subject = 'Enter a subject.'
    if (form.message.trim().length < 10) nextErrors.message = 'Enter your message.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus('error')
      setMessage('Please check the highlighted fields.')
      return
    }
    if (!isSupabaseConfigured || !supabase) {
      setStatus('setup')
      setMessage(supabaseSetupMessage)
      return
    }
    setStatus('submitting')
    const { error } = await supabase.from('enquiries').insert([
      {
        type: 'contact',
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        status: 'new',
      },
    ])
    if (error) {
      setStatus('error')
      setMessage(`We could not send your message: ${error.message}`)
      return
    }
    setForm({ name: '', email: '', subject: '', message: '' })
    setStatus('success')
    setMessage('Your message has been saved. We will reply as soon as possible.')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <StatusMessage status={status} message={message} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name}>
          <input className="field" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your full name" />
        </Field>
        <Field label="Email" error={errors.email}>
          <input className="field" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="you@example.com" />
        </Field>
        <Field label="Subject" error={errors.subject} full>
          <input className="field" value={form.subject} onChange={(e) => set('subject', e.target.value)} placeholder="How can we help?" />
        </Field>
        <Field label="Message" error={errors.message} full>
          <textarea className="field min-h-32" value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="Write your message here." />
        </Field>
      </div>
      <SubmitButton status={status} label="Send Message" />
    </form>
  )
}

export const ReviewForm = () => {
  const [form, setForm] = useState({ name: '', rating: 5, projectType: '', review: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (form.name.trim().length < 2 || form.review.trim().length < 15 || !form.projectType) {
      setStatus('error')
      setMessage('Enter your name, project type and a review of at least 15 characters.')
      return
    }
    if (!isSupabaseConfigured || !supabase) {
      setStatus('setup')
      setMessage(supabaseSetupMessage)
      return
    }
    setStatus('submitting')
    const payload = {
      name: form.name.trim(),
      rating: form.rating,
      review: form.review.trim(),
      project_type: form.projectType,
      verified: false,
      demo: false,
    }
    const { error } = await supabase.from('reviews').insert([payload])
    if (error) {
      setStatus('error')
      setMessage(`We could not save your review: ${error.message}`)
      return
    }
    setForm({ name: '', rating: 5, projectType: '', review: '' })
    setStatus('success')
    setMessage('Thank you. Your review has been saved and will appear publicly after verification.')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <StatusMessage status={status} message={message} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your Name">
          <input className="field" value={form.name} onChange={(e) => setForm((c) => ({ ...c, name: e.target.value }))} placeholder="Your name" />
        </Field>
        <Field label="Project Type">
          <select className="field" value={form.projectType} onChange={(e) => setForm((c) => ({ ...c, projectType: e.target.value }))}>
            <option value="">Select project type</option>
            <option value="Complete Home Interiors">Complete Home Interiors</option>
            <option value="Modular Kitchen">Modular Kitchen</option>
            <option value="Bedroom Interiors">Bedroom Interiors</option>
            <option value="Living Room Interiors">Living Room Interiors</option>
            <option value="Bathroom Interiors">Bathroom Interiors</option>
          </select>
        </Field>
        <Field label="Rating">
          <select className="field" value={form.rating} onChange={(e) => setForm((c) => ({ ...c, rating: Number(e.target.value) }))}>
            {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value} star{value > 1 ? 's' : ''}</option>)}
          </select>
        </Field>
        <Field label="Your Review" full>
          <textarea className="field min-h-28" value={form.review} onChange={(e) => setForm((c) => ({ ...c, review: e.target.value }))} placeholder="Share your experience." />
        </Field>
      </div>
      <SubmitButton status={status} label="Submit Review" />
    </form>
  )
}
