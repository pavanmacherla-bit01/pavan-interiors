import { Link } from 'react-router-dom'
import { ArrowRight, FileText, IndianRupee } from 'lucide-react'
import { QuoteForm } from '../components/Forms'
import { PageHero, Reveal } from '../components/ui'
import { useSEO } from '../lib/seo'

export default function Quote() {
  useSEO('Request a Quotation', 'Request a detailed interior design quotation from PAVAN INTERIORS.')
  return (
    <>
      <PageHero
        eyebrow="Request a Quotation"
        title="A quote built around your brief."
        description="Give us the essentials now. A measured quotation follows after consultation, drawings and confirmed material selections."
        image="/images/img-33.jpg"
        imageAlt="Modern minimalist kitchen with marble backsplash"
        hint="Modular Kitchen"
      />
      <section className="section-pad bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_320px]">
          <Reveal>
            <div className="border border-ink/10 bg-cream p-6 md:p-9">
              <h2 className="text-3xl text-ink">Project details</h2>
              <div className="mt-7"><QuoteForm /></div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-4">
              <div className="border border-ink/10 bg-cream p-6">
                <FileText size={22} className="text-gold" strokeWidth={1.4} />
                <h3 className="mt-4 text-xl text-ink">What you will receive</h3>
                <p className="mt-2 text-xs leading-6 text-ink/60">A scope-based quotation with clear line items after measurements and specification are agreed.</p>
              </div>
              <div className="border border-ink/10 bg-cream p-6">
                <IndianRupee size={22} className="text-gold" strokeWidth={1.4} />
                <h3 className="mt-4 text-xl text-ink">Transparent by design</h3>
                <p className="mt-2 text-xs leading-6 text-ink/60">Use the budget calculator first if you want an indicative range before submitting a request.</p>
                <Link to="/pricing" className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                  Open calculator <ArrowRight size={13} />
                </Link>
              </div>
              <Link to="/book" className="btn btn-outline w-full">Book Consultation</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
