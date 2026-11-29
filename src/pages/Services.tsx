import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SiteImage } from '../components/SiteImage'
import { PageHero, DemoNotice, Reveal, SectionHeading } from '../components/ui'
import { useData } from '../context/DataContext'
import { useSEO } from '../lib/seo'

export default function Services() {
  useSEO('Interior Design Services', 'Explore residential interior design, modular kitchens, bedrooms, bathrooms, false ceilings, 3D visualisation and renovation consultation.')
  const { services } = useData()

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Design for every part of home."
        description="A complete interior design practice covering planning, materials, visualisation and delivery — tailored to the way each household lives."
        image="/images/img-32.jpg"
        imageAlt="Modern kitchen with natural light and elegant finishes"
        hint="Modular Kitchen Design"
      >
        <DemoNotice>Sample service descriptions editable in admin</DemoNotice>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Capabilities"
            title={<>Thoughtful design, <em className="font-normal text-gold-dark">end to end.</em></>}
            description="Select a service to explore sample concepts in the design library, or book a consultation to discuss your own space."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={(index % 3) * 0.06}>
                <article className="group flex h-full flex-col border border-ink/10 bg-cream transition-all duration-500 hover:-translate-y-1 hover:border-gold/50">
                  <div className="image-zoom aspect-[16/10] overflow-hidden">
                    <SiteImage
                      src={service.image ?? '/images/img-02.jpg'}
                      alt={`${service.title} — sample interior design concept`}
                      hint={service.title}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">0{index + 1}</span>
                    <h3 className="mt-2 text-2xl leading-tight text-ink">{service.title}</h3>
                    <p className="mt-3 flex-1 text-xs leading-7 text-ink/60">{service.description}</p>
                    <div className="mt-6 flex gap-2 border-t border-ink/10 pt-4">
                      <Link to="/designs" className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                        View Concepts <ArrowRight size={13} />
                      </Link>
                      <Link to="/book" className="ml-auto text-[11px] font-semibold text-ink/45 hover:text-ink">Book consultation</Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream">
        <div className="container-x grid gap-8 lg:grid-cols-3">
          {[
            { title: 'Consultation', text: 'Understand your space, routine and budget before any design decision is made.' },
            { title: 'Visualisation', text: 'See layouts, finishes and lighting in 3D so you can decide with confidence.' },
            { title: 'Execution support', text: 'Detailed drawings and specifications that contractors and site teams can follow.' },
          ].map((item) => (
            <Reveal key={item.title}>
              <div className="border-l-2 border-gold bg-white p-6">
                <h3 className="text-2xl text-ink">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-ink/60">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
