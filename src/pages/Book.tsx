import { Link } from 'react-router-dom'
import { CalendarDays, Check, Clock, MessageCircle } from 'lucide-react'
import { BookingForm } from '../components/Forms'
import { PageHero, DemoNotice, Reveal } from '../components/ui'
import { useData } from '../context/DataContext'
import { useSEO } from '../lib/seo'

export default function Book() {
  useSEO('Book a Free Consultation', 'Book a professional interior design consultation with PAVAN INTERIORS.')
  const { siteContent } = useData()
  const whatsappNumber = (siteContent.whatsapp || siteContent.phone).replace(/\D/g, '')

  return (
    <>
      <PageHero
        eyebrow="Book Free Consultation"
        title="Your first step starts here."
        description="Tell us about your property and the way you want to live in it. We will use your details to prepare a focused, useful conversation."
        image="/images/img-02.jpg"
        imageAlt="Elegant modern living room for a design consultation"
        hint="Living Room"
      >
        <DemoNotice>Bookings save only when database is configured</DemoNotice>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[340px_1fr]">
          <Reveal>
            <div className="border border-ink/10 bg-cream p-6">
              <CalendarDays size={24} className="text-gold" strokeWidth={1.4} />
              <h2 className="mt-5 text-2xl text-ink">What happens next?</h2>
              <ol className="mt-5 space-y-4 text-xs leading-6 text-ink/65">
                {[
                  'Your request is saved to the bookings table.',
                  'The studio reviews your property details and preferences.',
                  'A team member contacts you to confirm date and time.',
                ].map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-gold/50 text-[10px] font-bold text-gold-dark">0{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
              <div className="mt-6 space-y-3 border-t border-ink/10 pt-5 text-xs text-ink/60">
                <p className="flex gap-2"><Check size={14} className="text-gold" /> No payment is required to book.</p>
                <p className="flex gap-2"><Clock size={14} className="text-gold" /> Confirmation is sent by phone or email.</p>
                {whatsappNumber && (
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" className="flex gap-2 text-gold-dark underline underline-offset-4">
                    <MessageCircle size={14} /> Prefer WhatsApp? Chat with us
                  </a>
                )}
              </div>
              <Link to="/quote" className="btn btn-outline mt-6 w-full">Request a Quotation Instead</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border border-ink/10 bg-cream p-6 md:p-9">
              <h2 className="text-3xl text-ink">Consultation request</h2>
              <p className="mt-2 text-xs text-ink/55">All fields marked by validation are required. Submitting saves a real database record once Supabase is configured.</p>
              <div className="mt-7"><BookingForm /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
