import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { useData } from '../context/DataContext'

export const WhatsAppButton = () => {
  const { siteContent } = useData()
  const number = (siteContent.whatsapp || siteContent.phone).replace(/\D/g, '')

  if (!number) {
    return (
      <Link
        to="/contact"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ink text-gold shadow-xl transition-transform hover:-translate-y-1"
        aria-label="WhatsApp number to be added later"
        title="WhatsApp number to be added later"
      >
        <MessageCircle size={21} />
      </Link>
    )
  }

  const message = encodeURIComponent(
    `Hello PAVAN INTERIORS, I would like to discuss an interior design project.`,
  )

  return (
    <a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:-translate-y-1"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={22} />
    </a>
  )
}
