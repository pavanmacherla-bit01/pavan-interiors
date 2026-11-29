import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, IndianRupee } from 'lucide-react'
import { useData } from '../context/DataContext'
import { SiteImage } from './SiteImage'
import { DemoNotice, Reveal, SectionHeading } from './ui'

const packageTiers = ['Essential', 'Premium', 'Luxury']

export const PropertyExplorer = ({ compact = false }: { compact?: boolean }) => {
  const { propertyTypes } = useData()

  return (
    <section className={`section-pad ${compact ? '' : 'bg-white'}`}>
      <div className="container-x">
        <SectionHeading
          eyebrow="Property Packages"
          title={
            <>
              Packages shaped around <em className="font-normal text-gold-dark">your home.</em>
            </>
          }
          description="Explore indicative packages for 1 BHK, 2 BHK, 3 BHK, 4 BHK and villas, with Essential, Premium and Luxury options. Final inclusions and pricing are confirmed after consultation."
          action={
            <div className="flex flex-wrap items-center gap-3">
              <DemoNotice>Indicative estimates in studio</DemoNotice>
              <Link to="/pricing" className="btn btn-outline">View Pricing <ArrowUpRight size={14} /></Link>
            </div>
          }
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {propertyTypes.map((property, index) => (
            <Reveal key={property.id} delay={(index % 4) * 0.07}>
              <article className="group flex h-full flex-col border border-ink/10 bg-cream transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_28px_60px_-40px_rgba(23,22,20,0.55)]">
                <Link to={`/designs?property=${property.slug}`} className="image-zoom block aspect-[4/3] overflow-hidden">
                  <SiteImage
                    src={property.image}
                    alt={`${property.name} interior design concept`}
                    hint={property.name}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-2xl text-ink">{property.name}</h3>
                    <ArrowUpRight
                      size={17}
                      className="mt-1 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-6 text-ink/55">{property.description}</p>
                  <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                    {packageTiers.join(' · ')}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {property.rooms.slice(0, 4).map((room) => (
                      <span
                        key={room}
                        className="inline-flex items-center gap-1 border border-ink/8 bg-white px-2 py-1 text-[10px] text-ink/60"
                      >
                        <Check size={10} className="text-gold" /> {room}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 flex items-center gap-1.5 text-[11px] text-ink/45">
                    <IndianRupee size={12} className="text-gold" /> {property.budgetRange}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-ink/8 pt-4">
                    <Link
                      to={`/designs?property=${property.slug}`}
                      className="btn btn-dark !min-h-[2.4rem] !px-3 !text-[10px]"
                    >
                      Explore Designs
                    </Link>
                    <Link
                      to="/pricing"
                      className="btn btn-outline !min-h-[2.4rem] !px-3 !text-[10px]"
                    >
                      View Packages
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
