import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { useData } from '../context/DataContext'
import { DemoNotice } from './ui'
import { BrandLogo } from './BrandLogo'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Design Gallery', to: '/designs' },
  { label: '3D Studio', to: '/3d-studio' },
  { label: 'Projects', to: '/projects' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
]

export const Footer = () => {
  const { siteContent, services } = useData()

  return (
    <footer className="bg-ink text-ivory">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo loading="lazy" />
            <p className="mt-6 max-w-xs text-sm leading-7 text-ivory/55">{siteContent.tagline}</p>
            <div className="mt-6">
              <DemoNotice>Sample content pending business details</DemoNotice>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Explore</h3>
            <ul className="mt-6 grid grid-cols-2 gap-y-3 text-sm text-ivory/60">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Services</h3>
            <ul className="mt-6 space-y-3 text-sm text-ivory/60">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link to="/services" className="transition-colors hover:text-gold">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="inline-flex items-center gap-1 text-gold">
                  View all services <ArrowUpRight size={13} />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Contact</h3>
            <div className="mt-6 space-y-4 text-sm text-ivory/60">
              <p className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{siteContent.address || 'Business address to be added in admin settings.'}</span>
              </p>
              <p className="flex gap-3">
                <Phone size={16} className="shrink-0 text-gold" />
                <span>{siteContent.phone || 'Phone number to be added later.'}</span>
              </p>
              <p className="flex gap-3 break-all">
                <Mail size={16} className="shrink-0 text-gold" />
                <span>{siteContent.email || 'Email address to be added later.'}</span>
              </p>
              {siteContent.businessHours && (
                <p className="text-ivory/45">{siteContent.businessHours}</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PAVAN INTERIORS. Demo website build.</p>
          <p>Demo photography licensed from Pexels; not client project photographs.</p>
        </div>
      </div>
    </footer>
  )
}
