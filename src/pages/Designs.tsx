import { Link } from 'react-router-dom'
import { ArrowRight, Box } from 'lucide-react'
import { PageHero } from '../components/ui'
import { DesignGallery } from '../components/DesignGallery'
import { useSEO } from '../lib/seo'

export default function Designs() {
  useSEO('Interior Design Gallery', 'Browse sample interior design concepts for kitchens, bedrooms, living rooms, bathrooms and more. Filter by room, style, budget and colour.')
  return (
    <>
      <PageHero
        eyebrow="Design Explorer"
        title="Find a direction you love."
        description="Twelve room categories, multiple styles and transparent sample budgets. Open any concept to see its materials, palette and next steps."
        image="/images/img-09.jpg"
        imageAlt="Modern living room interior used for design exploration"
        hint="Interior Design Gallery"
      >
        <Link to="/3d-studio" className="btn btn-gold"><Box size={15} /> Customise in 3D</Link>
        <Link to="/pricing" className="btn btn-light">Budget Calculator <ArrowRight size={15} /></Link>
      </PageHero>
      <DesignGallery />
    </>
  )
}
