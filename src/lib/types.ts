export type BudgetTier = 'Basic' | 'Standard' | 'Premium' | 'Luxury'

export type HeroSlide = {
  id: string
  image: string
  eyebrow: string
  title: string
  subtitle: string
}

export type Stat = {
  label: string
  value: string
  note: string
}

export type ProcessStep = {
  title: string
  description: string
}

export type SiteContent = {
  brandName: string
  tagline: string
  phone: string
  whatsapp: string
  email: string
  address: string
  businessHours: string
  mapEmbedUrl: string
  aboutIntro: string
  designPhilosophy: string
  qualityCommitment: string
  whyChooseUs: string[]
  process: ProcessStep[]
  stats: Stat[]
}

export type PropertyType = {
  id: string
  slug: string
  name: string
  description: string
  image: string
  rooms: string[]
  budgetRange: string
  active?: boolean
}

export type DesignStyle = 'Modern' | 'Contemporary' | 'Classic' | 'Luxury'

export type Design = {
  id: string
  name: string
  category: string
  style: DesignStyle
  tier: BudgetTier
  estimatedCost: number
  color: string
  materials: string[]
  colors: string[]
  image: string
  description: string
  propertyTypes: string[]
}

export type Project = {
  id: string
  slug: string
  title: string
  category: string
  propertyType: string
  style: string
  location: string
  description: string
  images: string[]
  featured?: boolean
  active?: boolean
  demo?: boolean
  created_at?: string
}

export type Review = {
  id?: string
  name: string
  rating: number
  review: string
  projectType: string
  avatar?: string
  verified?: boolean
  demo?: boolean
  created_at?: string
}

export type Service = {
  id: string
  title: string
  description: string
  icon: string
  image?: string
  featured?: boolean
  active?: boolean
}

export type PricingRow = {
  id: string
  key: string
  label: string
  category: string
  unit: string
  basic: number
  standard: number
  premium: number
  luxury: number
  active?: boolean
}

export type Booking = {
  id?: string
  full_name: string
  mobile: string
  email: string
  city: string
  property_type: string
  property_area: string
  preferred_date: string
  preferred_time: string
  design_requirements: string
  budget_range: string
  message?: string
  status?: string
  created_at?: string
}

export type Enquiry = {
  id?: string
  type: string
  name: string
  email: string
  mobile?: string
  subject?: string
  message: string
  details?: Record<string, unknown>
  status?: string
  created_at?: string
}

export type EstimateSubmission = {
  id?: string
  name: string
  email: string
  mobile: string
  total: number
  breakdown: Record<string, number>
  inputs: Record<string, unknown>
  created_at?: string
}

export type RoomConfig = {
  length: number
  width: number
  height: number
  wallColor: string
  floorColor: string
  cabinetColor: string
  wardrobeColor: string
  furnitureMaterial: 'Natural Wood' | 'Walnut' | 'Fabric' | 'Metal'
  countertop: 'Quartz' | 'Granite' | 'Marble' | 'Wood'
  tile: 'Ceramic' | 'Vitrified' | 'Marble' | 'Mosaic'
  lighting: 'Warm' | 'Neutral' | 'Cool' | 'Ambient'
  sofaColor: string
  curtainColor: string
  theme: 'Serene' | 'Contemporary' | 'Heritage' | 'Luxury'
}

export type SavedDesign = {
  id: string
  name: string
  room: StudioRoom
  config: RoomConfig
  createdAt: string
}

export type StudioRoom = 'Kitchen' | 'Bedroom' | 'Bathroom' | 'Living Room' | 'TV Room'
