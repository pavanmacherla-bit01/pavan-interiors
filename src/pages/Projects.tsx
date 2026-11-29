import { useMemo, useState } from 'react'
import { PageHero, DemoNotice } from '../components/ui'
import { ProjectCard } from '../components/ProjectCard'
import { useData } from '../context/DataContext'
import { useSEO } from '../lib/seo'

export default function Projects() {
  useSEO('Interior Design Projects', 'Browse sample interior design projects across kitchens, bedrooms, living rooms, villas, apartments and complete homes.')
  const { projects } = useData()
  const [category, setCategory] = useState('All')
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects],
  )
  const filtered = category === 'All' ? projects : projects.filter((project) => project.category === category)

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Spaces with a story."
        description="A demonstration portfolio spanning complete homes, kitchens, bedrooms, living rooms and bathrooms. Each card opens a detailed project view."
        image="/images/img-23.jpg"
        imageAlt="Elegant modern interior with marble detailing"
        hint="Interior Design Projects"
      >
        <DemoNotice>Sample portfolio photographs</DemoNotice>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="flex flex-wrap items-center gap-2 border-b border-ink/10 pb-5">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`border px-3 py-2 text-[10px] font-bold uppercase tracking-[0.13em] transition-colors ${
                  category === item ? 'border-ink bg-ink text-white' : 'border-ink/12 text-ink/55 hover:border-gold'
                }`}
              >
                {item}
              </button>
            ))}
            <span className="ml-auto text-xs text-ink/40">{filtered.length} projects</span>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
          {filtered.length === 0 && (
            <p className="mt-10 text-center text-sm text-ink/50">No projects in this category yet.</p>
          )}
        </div>
      </section>
    </>
  )
}
