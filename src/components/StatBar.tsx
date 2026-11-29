import { useData } from '../context/DataContext'
import { Reveal } from './ui'

export const StatBar = () => {
  const { siteContent } = useData()

  return (
    <section className="border-y border-ink/8 bg-beige/45">
      <div className="container-x grid grid-cols-2 gap-px bg-ink/8 lg:grid-cols-4">
        {siteContent.stats.map((stat) => (
          <Reveal key={stat.label} className="bg-cream px-5 py-8 md:px-8 md:py-10">
            <p className="font-display text-4xl text-gold-dark md:text-5xl">{stat.value}</p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/70">
              {stat.label}
            </p>
            <p className="mt-1 text-[10px] leading-4 text-ink/35">{stat.note}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
