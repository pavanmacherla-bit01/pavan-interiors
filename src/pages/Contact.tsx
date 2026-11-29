import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { ContactForm } from '../components/Forms'
import { PageHero, DemoNotice, Reveal } from '../components/ui'
import { useData } from '../context/DataContext'
import { useSEO } from '../lib/seo'

export default function Contact() {
  useSEO('Contact Pavan Interiors', 'Contact the studio for interior design consultations, quotations and project enquiries.')
  const { siteContent } = useData()
  const whatsappNumber = (siteContent.whatsapp || siteContent.phone).replace(/\D/g, '')

  const details = [
    {
      icon: Phone,
      label: 'Phone',
      value: siteContent.phone || 'To be added later',
      href: siteContent.phone ? `tel:${siteContent.phone}` : undefined,
    },
    {
      icon: Mail,
      label: 'Email',
      value: siteContent.email || 'To be added later',
      href: siteContent.email ? `mailto:${siteContent.email}` : undefined,
    },
    {
      icon: MapPin,
      label: 'Address',
      value: siteContent.address || 'To be added in admin settings',
    },
    {
      icon: Clock,
      label: 'Business hours',
      value: siteContent.businessHours || 'To be confirmed',
    },
  ]

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your space."
        description="Share a few details and we will help you find the right next step — a design consultation, a quotation or simply a conversation about possibilities."
        image="/images/img-01.jpg"
        imageAlt="Modern living room with green sofas and indoor plants"
        hint="Living Room"
      >
        <DemoNotice>Phone, WhatsApp, email, hours and map details to be added later</DemoNotice>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <span className="eyebrow">Studio details</span>
            <h2 className="section-title mt-5 text-ink">Reach us.</h2>
            <div className="mt-8 space-y-4">
              {details.map((detail) => (
                <div key={detail.label} className="flex gap-4 border border-ink/10 bg-cream p-5">
                  <detail.icon size={19} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.5} />
                  <div>
                    <p className="field-label">{detail.label}</p>
                    {detail.href ? (
                      <a href={detail.href} className="mt-1 block break-words text-sm text-ink/75 hover:text-gold-dark">{detail.value}</a>
                    ) : (
                      <p className="mt-1 text-sm leading-6 text-ink/75">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {whatsappNumber ? (
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello PAVAN INTERIORS, I would like to discuss a project.')}`}
                target="_blank"
                rel="noreferrer"
                className="btn mt-6 w-full bg-[#25D366] !text-white"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            ) : (
              <p className="notice mt-6 rounded-sm p-4">WhatsApp number to be added later in admin settings.</p>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-ink/10 bg-cream p-6 md:p-9">
              <h2 className="text-3xl text-ink">Send a message</h2>
              <p className="mt-2 text-xs text-ink/55">Messages are saved only when the database is configured — no simulated confirmations.</p>
              <div className="mt-7"><ContactForm /></div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12">
          <p className="field-label mb-3">Find the studio</p>
          {siteContent.mapEmbedUrl ? (
            <iframe
              title="PAVAN INTERIORS location map"
              src={siteContent.mapEmbedUrl}
              className="h-[360px] w-full border border-ink/10 grayscale-[35%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="flex h-64 flex-col items-center justify-center border border-dashed border-ink/15 bg-cream text-center">
              <MapPin size={26} className="text-gold" />
              <p className="mt-3 text-sm font-semibold text-ink">Map embed pending</p>
              <p className="mt-1 max-w-md text-xs leading-6 text-ink/50">Google Maps embed URL to be added later in admin settings.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
