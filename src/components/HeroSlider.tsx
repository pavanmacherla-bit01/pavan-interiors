import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { heroSlides } from '../lib/data'
import { SiteImage } from './SiteImage'

export const HeroSlider = () => {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [index, paused])

  const go = (direction: number) =>
    setIndex((current) => (current + direction + heroSlides.length) % heroSlides.length)

  const slide = heroSlides[index]

  return (
    <section
      className="relative isolate min-h-[640px] overflow-hidden bg-ink text-white md:min-h-[720px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured interior design concepts"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <SiteImage
            src={slide.image}
            alt={`${slide.title} — interior design inspiration by Pavan Interiors`}
            hint={slide.eyebrow}
            wrapperClassName="h-full w-full"
            className="hero-image-active h-full w-full object-cover"
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : undefined}
          />
        </motion.div>
      </AnimatePresence>
      <div className="hero-scrim absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-ink/25" />

      <div className="container-x relative z-10 flex min-h-[640px] flex-col justify-center py-24 md:min-h-[720px] md:py-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="eyebrow !text-gold">{slide.eyebrow}</span>
            <h1 className="display-title mt-6 text-white">{slide.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              {slide.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/designs" className="btn btn-gold">
                Discover Designs <ArrowRight size={15} />
              </Link>
              <Link to="/book" className="btn btn-light">
                Book Free Consultation
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-16 flex items-end justify-between gap-6 md:mt-20">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a slide">
            {heroSlides.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === itemIndex}
                aria-label={`Show slide ${itemIndex + 1}: ${item.title}`}
                onClick={() => setIndex(itemIndex)}
                className={`h-[3px] transition-all duration-500 ${
                  index === itemIndex ? 'w-14 bg-gold' : 'w-7 bg-white/35 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
