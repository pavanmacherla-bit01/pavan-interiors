import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import type { Project } from '../lib/types'
import { SiteImage } from './SiteImage'
import { DemoNotice } from './ui'

export const ProjectCard = ({ project, featured = false }: { project: Project; featured?: boolean }) => (
  <article className={`group relative overflow-hidden bg-ink ${featured ? 'aspect-[4/5] md:aspect-[16/11]' : 'aspect-[4/3]'}`}>
    <SiteImage
      src={project.images[0]}
      alt={`${project.title} — ${project.category} project`}
      hint={`${project.category} ${project.propertyType}`}
      wrapperClassName="absolute inset-0"
      className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
    <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
      {project.demo && <DemoNotice>Sample portfolio</DemoNotice>}
      <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gold">{project.category}</p>
      <h3 className="mt-1.5 text-2xl leading-tight text-white md:text-3xl">{project.title}</h3>
      <p className="mt-2 flex items-center gap-1.5 text-[11px] text-white/60"><MapPin size={12} /> {project.location}</p>
      <p className="mt-2 line-clamp-2 text-xs leading-6 text-white/65">{project.description}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-[10px] uppercase tracking-wider text-white/45">{project.propertyType} · {project.style}</span>
        <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 border-b border-gold pb-1 text-[10px] font-bold uppercase tracking-wider text-gold">
          View Project <ArrowUpRight size={13} />
        </Link>
      </div>
    </div>
  </article>
)
