import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, MapPin, Ruler, Sparkles } from 'lucide-react'
import { SiteImage } from '../components/SiteImage'
import { PageHero, DemoNotice, Reveal } from '../components/ui'
import { useData } from '../context/DataContext'
import { useSEO } from '../lib/seo'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { projects } = useData()
  const project = projects.find((item) => item.slug === slug)
  useSEO(project ? project.title : 'Project', project?.description ?? 'Interior design project details.')

  if (!project) {
    return (
      <div className="container-x section-pad text-center">
        <h1 className="text-4xl text-ink">Project not found</h1>
        <p className="mt-3 text-sm text-ink/55">This sample project is no longer available.</p>
        <Link to="/projects" className="btn btn-dark mt-6">Back to Projects</Link>
      </div>
    )
  }

  const index = projects.findIndex((item) => item.slug === slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={project.title}
        description={project.description}
        image={project.images[0]}
        imageAlt={`${project.title} — ${project.category} project`}
        hint={`${project.category} ${project.propertyType}`}
      >
        {project.demo && <DemoNotice>Sample project — not a verified company commission</DemoNotice>}
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x">
          <Link to="/projects" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-gold-dark">
            <ArrowLeft size={14} /> All projects
          </Link>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-4">
              <Reveal className="image-zoom overflow-hidden">
                <SiteImage
                  src={project.images[0]}
                  alt={`${project.title} — main project view`}
                  hint={`${project.category} ${project.propertyType}`}
                  wrapperClassName="w-full"
                  className="aspect-[16/10] w-full object-cover"
                />
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.images.slice(1).map((image, imageIndex) => (
                  <Reveal key={image} delay={imageIndex * 0.06} className="image-zoom overflow-hidden">
                    <SiteImage
                      src={image}
                      alt={`${project.title} view ${imageIndex + 2}`}
                      hint={`${project.category} ${project.propertyType}`}
                      wrapperClassName="w-full"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </Reveal>
                ))}
              </div>
            </div>
            <aside className="h-fit border border-ink/10 bg-cream p-6">
              <h2 className="text-2xl text-ink">Project details</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="border-b border-ink/10 pb-3">
                  <dt className="field-label">Property type</dt>
                  <dd className="mt-1 text-ink/75">{project.propertyType}</dd>
                </div>
                <div className="border-b border-ink/10 pb-3">
                  <dt className="field-label">Design style</dt>
                  <dd className="mt-1 text-ink/75">{project.style}</dd>
                </div>
                <div className="border-b border-ink/10 pb-3">
                  <dt className="field-label">Location</dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-ink/75"><MapPin size={13} className="text-gold" /> {project.location}</dd>
                </div>
                <div className="border-b border-ink/10 pb-3">
                  <dt className="field-label">Category</dt>
                  <dd className="mt-1 text-ink/75">{project.category}</dd>
                </div>
              </dl>
              <div className="mt-5 space-y-2 text-xs leading-6 text-ink/60">
                <p className="flex gap-2"><Ruler size={14} className="mt-1 shrink-0 text-gold" /> Measurements and specifications are confirmed during consultation.</p>
                <p className="flex gap-2"><Sparkles size={14} className="mt-1 shrink-0 text-gold" /> Material and colour palettes are illustrative demo selections.</p>
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <Link to="/book" className="btn btn-gold">Book a Consultation</Link>
                <Link to="/3d-studio" className="btn btn-outline">Try This in 3D</Link>
              </div>
            </aside>
          </div>

          {next && (
            <div className="mt-14 flex flex-col gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="eyebrow">Next project</p>
                <h3 className="mt-2 text-2xl text-ink">{next.title}</h3>
              </div>
              <Link to={`/projects/${next.slug}`} className="btn btn-dark">View Project <ArrowRight size={15} /></Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
