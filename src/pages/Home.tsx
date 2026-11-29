import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bath,
  BedDouble,
  Box,
  Building2,
  CookingPot,
  Home as HomeIcon,
  Layers,
  Ruler,
  Sofa,
  Sparkles,
  Tv,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { HeroSlider } from '../components/HeroSlider'
import { StatBar } from '../components/StatBar'
import { PropertyExplorer } from '../components/PropertyExplorer'
import { DesignGallery } from '../components/DesignGallery'
import { BudgetCalculator } from '../components/BudgetCalculator'
import { ProjectCard } from '../components/ProjectCard'
import { Testimonials } from '../components/Testimonials'
import { SiteImage } from '../components/SiteImage'
import { DemoNotice, Reveal, SectionHeading } from '../components/ui'
import { useData } from '../context/DataContext'
import { useSEO } from '../lib/seo'

const iconMap: Record<string, LucideIcon> = {
  Home: HomeIcon,
  CookingPot,
  BedDouble,
  Sofa,
  Bath,
  Tv,
  Layers,
  Building2,
  Box,
  Ruler,
}

export default function Home() {
  useSEO('Interior Design Studio', 'PAVAN INTERIORS — premium residential interiors, modular kitchens, 3D design studio, transparent budget estimation and consultation booking.')
  const { siteContent, services, projects } = useData()
  const curatedServices = services.filter((service) => service.featured).slice(0, 6)
  const displayedServices = curatedServices.length ? curatedServices : services.slice(0, 6)
  const curatedProjects = projects.filter((project) => project.featured).slice(0, 3)
  const displayedProjects = curatedProjects.length ? curatedProjects : projects.slice(0, 3)

  return (
    <>
      <HeroSlider />
      <StatBar />

      <section className="section-pad bg-cream">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <span className="eyebrow">About Pavan Interiors</span>
            <h2 className="section-title mt-5 text-ink">
              A home should feel <em className="font-normal text-gold-dark">effortlessly yours.</em>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-8 text-ink/65">{siteContent.aboutIntro}</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {siteContent.whyChooseUs.slice(0, 4).map((item) => (
                <div key={item} className="flex gap-3 border-l-2 border-gold/60 pl-4 text-xs leading-6 text-ink/65">
                  <Sparkles size={14} className="mt-1 shrink-0 text-gold" />
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/about" className="btn btn-dark">Our Approach <ArrowRight size={15} /></Link>
              <Link to="/services" className="btn btn-outline">Our Services</Link>
            </div>
          </Reveal>
          <Reveal delay={0.12} className="relative">
            <div className="image-zoom aspect-[4/5] overflow-hidden">
              <SiteImage
                src="/images/img-02.jpg"
                alt="Premium contemporary living room interior"
                hint="Living Room"
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-2 w-48 border border-gold/40 bg-ink p-5 text-white md:-left-10 md:w-56">
              <p className="font-display text-3xl text-gold">01</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/60">Concept to completion</p>
              <p className="mt-2 text-xs leading-5 text-white/75">Design, detail and delivery under one roof.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <PropertyExplorer />

      <DesignGallery limit={8} />

      <section className="section-pad bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Featured Services"
            title={
              <>
                Every room, <em className="font-normal text-gold-dark">considered.</em>
              </>
            }
            description="A focused selection of the design services available in the demo library, from first layout sketch to final styling."
            action={
              <div className="flex flex-wrap items-center gap-3">
                <DemoNotice>Sample service catalogue</DemoNotice>
                <Link to="/services" className="btn btn-outline">All Services <ArrowRight size={15} /></Link>
              </div>
            }
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayedServices.map((service, index) => {
              const Icon = iconMap[service.icon] ?? HomeIcon
              return (
                <Reveal key={service.id} delay={(index % 3) * 0.05}>
                  <Link to="/services" className="group flex h-full flex-col border border-ink/10 bg-cream p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_24px_50px_-40px_rgba(23,22,20,0.55)]">
                    <span className="flex h-11 w-11 items-center justify-center border border-gold/35 bg-gold/10">
                      <Icon size={22} className="text-gold" strokeWidth={1.4} />
                    </span>
                    <h3 className="mt-5 text-2xl leading-tight text-ink">{service.title}</h3>
                    <p className="mt-2 flex-1 text-xs leading-6 text-ink/55">{service.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                      Explore Service <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink text-white">
        <SiteImage
          src="/images/img-23.jpg"
          alt="3D interior visualisation concept"
          hint="3D Interior Visualisation"
          wrapperClassName="absolute inset-0"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="container-x relative z-10 grid gap-10 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <span className="eyebrow !text-gold">Interactive 3D Studio</span>
            <h2 className="section-title mt-5 text-white">Walk through your idea before it becomes real.</h2>
            <p className="mt-5 max-w-xl text-sm leading-8 text-white/65">
              Choose a room, change wall and furniture colours, switch materials and lighting, adjust dimensions and view the space from every angle. Save or share your configuration instantly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/3d-studio" className="btn btn-gold"><Box size={15} /> Open 3D Studio</Link>
              <Link to="/designs" className="btn btn-light">Browse Designs</Link>
            </div>
          </Reveal>
          <Reveal delay={0.12} className="grid grid-cols-2 gap-3">
            {['Kitchen', 'Bedroom', 'Bathroom', 'Living Room'].map((room) => (
              <div key={room} className="border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
                <p className="font-display text-2xl text-gold">{room}</p>
                <p className="mt-2 text-[11px] leading-5 text-white/50">Customisable procedural environment</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <BudgetCalculator />

      <section className="section-pad bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Featured Projects"
            title={
              <>
                Spaces we <em className="font-normal text-gold-dark">imagine.</em>
              </>
            }
            description="A curated sample portfolio showing the range of rooms and styles the studio can present. Replace with verified company photographs when available."
            action={<Link to="/projects" className="btn btn-outline">View All Projects <ArrowRight size={15} /></Link>}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {displayedProjects.map((project, index) => (
              <Reveal key={project.id} delay={(index % 3) * 0.07}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
          <div className="mt-6"><DemoNotice>Project images and locations are demonstration content</DemoNotice></div>
        </div>
      </section>

      <Testimonials />

      <section className="bg-ink py-16 text-white md:py-20">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="eyebrow !text-gold">Start a conversation</span>
            <h2 className="mt-4 font-display text-3xl md:text-4xl">Let&apos;s design something lasting.</h2>
            <p className="mt-2 max-w-xl text-sm text-white/55">{siteContent.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/book" className="btn btn-gold">Book Free Consultation</Link>
            <Link to="/quote" className="btn btn-light">Request a Quotation</Link>
          </div>
        </div>
      </section>
    </>
  )
}
