import { Link } from 'react-router-dom'
import { ArrowRight, Check, Info } from 'lucide-react'
import { PageHero, DemoNotice, Reveal } from '../components/ui'
import { BudgetCalculator } from '../components/BudgetCalculator'
import { useData } from '../context/DataContext'
import { useSEO } from '../lib/seo'
import { formatCurrency } from '../lib/utils'
import type { BudgetTier } from '../lib/types'

const tiers: BudgetTier[] = ['Basic', 'Standard', 'Premium', 'Luxury']

export default function Pricing() {
  useSEO('Interior Design Budget & Pricing', 'Use the interactive interior budget estimator and review configurable sample pricing tiers for basic, standard, premium and luxury interiors.')
  const { pricing } = useData()

  return (
    <>
      <PageHero
        eyebrow="Pricing & Budget"
        title="Plan with confidence."
        description="No hidden market claims. Every number below comes from configurable sample rates, and the calculator shows exactly how your estimate is built."
        image="/images/img-34.jpg"
        imageAlt="Contemporary minimalist kitchen with clean finishes"
        hint="Modular Kitchen"
      >
        <DemoNotice>Indicative sample pricing only</DemoNotice>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier, index) => (
              <Reveal key={tier} delay={index * 0.06}>
                <div className={`h-full border p-6 ${index === 2 ? 'border-gold bg-ink text-white' : 'border-ink/10 bg-cream text-ink'}`}>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${index === 2 ? 'text-gold' : 'text-gold-dark'}`}>{tier}</p>
                  <p className="mt-4 font-display text-3xl">
                    {formatCurrency((pricing[0]?.[tier.toLowerCase() as keyof typeof pricing[0]] as number) ?? 0)}
                  </p>
                  <p className={`mt-1 text-[10px] ${index === 2 ? 'text-white/50' : 'text-ink/45'}`}>per sq ft · base interior rate</p>
                  <ul className="mt-6 space-y-2 text-xs leading-6">
                    {['Layout & design coordination', 'Material specification', 'Detailed drawing set'].map((item) => (
                      <li key={item} className={`flex gap-2 ${index === 2 ? 'text-white/70' : 'text-ink/60'}`}>
                        <Check size={13} className="mt-1 shrink-0 text-gold" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="notice mt-8 flex items-start gap-3 rounded-sm p-4">
            <Info size={16} className="mt-0.5 shrink-0" />
            <p>
              Prices are demonstration values configured in the admin dashboard. They are not a quotation. Final prices require measurements, drawings, material selections and a consultation.
            </p>
          </div>
        </div>
      </section>

      <BudgetCalculator standalone />

      <section className="section-pad bg-white">
        <div className="container-x">
          <Reveal>
            <div className="border border-ink/10">
              <div className="border-b border-ink/10 bg-ink px-5 py-4 text-white">
                <h2 className="text-2xl">Configurable rate card</h2>
                <p className="mt-1 text-xs text-white/55">Stored in the pricing table and editable by an administrator.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="bg-cream text-[10px] uppercase tracking-[0.16em] text-ink/50">
                    <tr>
                      <th className="px-5 py-3">Item</th>
                      {tiers.map((tier) => <th key={tier} className="px-5 py-3">{tier}</th>)}
                      <th className="px-5 py-3">Unit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pricing.map((row) => (
                      <tr key={row.id} className="border-t border-ink/8">
                        <td className="px-5 py-3 text-ink/75">{row.label}</td>
                        {tiers.map((tier) => (
                          <td key={tier} className="px-5 py-3 font-semibold text-ink">
                            {formatCurrency(row[tier.toLowerCase() as keyof typeof row] as number)}
                          </td>
                        ))}
                        <td className="px-5 py-3 text-xs text-ink/45">{row.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/quote" className="btn btn-gold">Request a Formal Quotation <ArrowRight size={15} /></Link>
            <Link to="/book" className="btn btn-outline">Book Free Consultation</Link>
          </div>
        </div>
      </section>
    </>
  )
}
