import { Link } from 'react-router-dom'
import { ArrowRight, Check, Compass, Gem, NotebookPen, Ruler } from 'lucide-react'
import { SiteImage } from '../components/SiteImage'
import { PageHero, DemoNotice, Reveal, SectionHeading } from '../components/ui'
import { useData } from '../context/DataContext'
import { useSEO } from '../lib/seo'

const processIcons = [Compass, NotebookPen, Ruler, Gem]

export default function About() {
  useSEO('About Us', 'Learn the design philosophy, process and quality commitments presented by PAVAN INTERIORS.')
  const { siteContent, services } = useData()

  return (
    <>
      <PageHero
        eyebrow="About Pavan Interiors"
        title="Design with intention."
        description={siteContent.aboutIntro}
        image="/images/img-22.jpg"
        imageAlt="Contemporary two-storey home with warm furnished interiors"
        hint="Complete Home Interiors"
      >
        <DemoNotice>Studio profile awaiting verified business details</DemoNotice>
      </PageHero>

      <section className="section-pad bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal className="relative">
            <div className="image-zoom aspect-[4/5] overflow-hidden">
              <SiteImage
                src="/images/img-12.jpg"
                alt="Apartment interior with a bed, study table and layered neutral finishes"
                hint="Bedroom"
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-0 w-56 border border-gold/40 bg-white p-6 md:-right-6">
              <p className="font-display text-3xl text-gold-dark">Bespoke</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-ink/45">Design approach</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Our philosophy</span>
            <h2 className="section-title mt-5 text-ink">Beauty that works as hard as the room does.</h2>
            <p className="mt-6 text-sm leading-8 text-ink/65">{siteContent.designPhilosophy}</p>
            <p className="mt-4 text-sm leading-8 text-ink/65">{siteContent.qualityCommitment}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {siteContent.whyChooseUs.map((item) => (
                <div key={item} className="flex gap-3 text-xs leading-6 text-ink/65">
                  <Check size={15} className="mt-0.5 shrink-0 text-gold" /> {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Process"
            title={<>A clear path from <em className="font-normal text-gold-dark">idea to home.</em></>}
            description="Each stage has a defined outcome, so you always know what is being decided and what comes next."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {siteContent.process.map((step, index) => {
              const Icon = processIcons[index % processIcons.length]
              return (
                <Reveal key={step.title} delay={index * 0.07}>
                  <div className="group h-full border-t-2 border-gold/50 bg-cream p-6 transition-colors hover:border-gold">
                    <div className="flex items-center justify-between">
                      <Icon size={24} className="text-gold" strokeWidth={1.4} />
                      <span className="font-display text-3xl text-ink/15">0{index + 1}</span>
                    </div>
                    <h3 className="mt-6 text-2xl text-ink">{step.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-ink/60">{step.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Services"
            title={<>From one room to <em className="font-normal text-gold-dark">entire homes.</em></>}
            action={<Link to="/services" className="btn btn-outline">Explore Services <ArrowRight size={15} /></Link>}
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Reveal key={service.id}>
                <div className="flex h-full items-start gap-4 border border-ink/10 bg-white p-5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-gold" />
                  <div>
                    <h3 className="text-lg text-ink">{service.title}</h3>
                    <p className="mt-1 text-xs leading-6 text-ink/55">{service.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white md:py-20">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="eyebrow !text-gold">Work with us</span>
            <h2 className="mt-4 font-display text-3xl md:text-4xl">Tell us about your home.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/book" className="btn btn-gold">Book a Consultation</Link>
            <Link to="/contact" className="btn btn-light">Contact Studio</Link>
          </div>
        </div>
      </section>
    </>
  )
}
