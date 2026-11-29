import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CalendarCheck, Menu, X } from 'lucide-react'
import { useData } from '../context/DataContext'
import { BrandLogo } from './BrandLogo'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: '3D Designs', to: '/3d-studio' },
  { label: 'Projects', to: '/projects' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
]

export const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { siteContent } = useData()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled ? 'border-gold/15 bg-charcoal/95 shadow-[0_8px_30px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl' : 'border-transparent bg-charcoal'
      }`}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" className="group flex items-center" aria-label="Pavan Interiors home">
          <BrandLogo className="transition-opacity duration-300 group-hover:opacity-80" />
        </Link>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-7" aria-label="Primary navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive ? 'text-gold' : 'text-ivory/65 hover:text-ivory'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && <span className="absolute -bottom-0.5 left-0 h-px w-full bg-gold" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/book" className="btn btn-gold hidden !min-h-[2.5rem] !px-4 sm:inline-flex">
            <CalendarCheck size={14} />
            Book Consultation
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-gold/15 bg-charcoal lg:hidden"
          >
            <nav className="container-x flex flex-col py-4" aria-label="Mobile navigation">
              {links.map((link, index) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-ivory/10 py-3.5 text-sm font-semibold tracking-wide ${
                      isActive ? 'text-gold' : 'text-ivory'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      <span className="text-[10px] text-ivory/30">0{index + 1}</span>
                      {isActive && <ArrowUpRight size={14} className="text-gold" />}
                    </>
                  )}
                </NavLink>
              ))}
              <div className="mt-5 flex flex-col gap-3">
                <Link to="/book" className="btn btn-gold">
                  Book Free Consultation
                </Link>
                <Link to="/quote" className="btn border border-ivory/25 text-ivory hover:border-gold hover:text-gold">
                  Request a Quotation
                </Link>
              </div>
              {siteContent.phone && (
                <a href={`tel:${siteContent.phone}`} className="mt-4 text-xs text-ivory/55">
                  {siteContent.phone}
                </a>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
