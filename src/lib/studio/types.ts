export type StudioCategoryId =
  | 'kitchens'
  | 'bedrooms'
  | 'wardrobes'
  | 'tv-units'
  | 'living-rooms'
  | 'bathrooms'
  | 'dining-rooms'
  | 'pooja-rooms'

export type StudioLayoutId =
  | 'l-shaped'
  | 'u-shaped'
  | 'parallel'
  | 'straight'
  | 'island'
  | 'modern-master'
  | 'minimal-bedroom'
  | 'luxury-bedroom'
  | 'sliding-wardrobe'
  | 'hinged-wardrobe'
  | 'walk-in-wardrobe'
  | 'floating-tv'
  | 'wooden-tv'
  | 'marble-tv'
  | 'minimal-tv'
  | 'luxury-tv'
  | 'open-living'
  | 'luxury-living'
  | 'compact-living'
  | 'spa-bathroom'
  | 'family-bathroom'
  | 'compact-bathroom'
  | 'classic-dining'
  | 'contemporary-dining'
  | 'compact-dining'
  | 'open-pooja'
  | 'niche-pooja'
  | 'cabinet-pooja'

export type ViewPreset = 'Perspective' | 'Front' | 'Side' | 'Top' | 'Corner' | 'Reset'

export type ViewerAction = {
  type: 'zoomIn' | 'zoomOut' | 'orbit' | 'pan'
  nonce: number
}

export type MaterialOption = {
  id: string
  name: string
  color: string
  roughness: number
  metalness: number
  texture?: 'wood' | 'marble' | 'stone' | 'terrazzo' | 'concrete' | 'tiles' | 'glass'
  accent?: string
  price: number
  unit: string
}

export type ThemeOption = {
  id: string
  name: string
  swatches: [string, string, string]
  lower: string
  upper: string
  countertop: string
  handle: string
  wall: string
  flooring: string
  accent: string
}

export type RoomDimensions = {
  length: number
  width: number
  height: number
}

export type KitchenDimensions = {
  totalLength: number
  counterHeight: number
  counterDepth: number
  cabinetHeight: number
  upperHeight: number
}

export type UnitDimensions = {
  width: number
  height: number
  depth: number
}

export type StudioConfig = {
  category: StudioCategoryId
  layout: StudioLayoutId
  theme: string
  room: RoomDimensions
  kitchen: KitchenDimensions
  wardrobe: UnitDimensions & { doors: number; shelves: number; drawers: number; hangingSections: number; glass: boolean; mirror: boolean; glassFinish: string; mirrorFinish: string }
  tv: UnitDimensions & { shelves: number; lighting: boolean; marbleTexture: boolean; woodTexture: boolean }
  living: { sofaColor: string; accentColor: string; rugColor: string; tableMaterial: string }
  dining: { tableMaterial: string; chairColor: string; seating: number; pendantFinish: string }
  pooja: { mandirMaterial: string; backlightColor: string; doors: number; decorative: boolean }
  lowerShutter: string
  upperShutter: string
  countertop: string
  handle: string
  wallPaint: string
  flooring: string
  bedColor: string
  headboardMaterial: string
  wardrobeColor: string
  curtainColor: string
  lighting: string
  tileColor: string
  tilePattern: string
  vanityMaterial: string
  mirrorDesign: string
  faucetFinish: string
  showerGlass: string
  accessories: string[]
}

export type LayoutOption = {
  id: StudioLayoutId
  name: string
  description: string
  dimensions: RoomDimensions
  complexity: number
}

export type CategoryDefinition = {
  id: StudioCategoryId
  name: string
  eyebrow: string
  description: string
  layouts: LayoutOption[]
}

export type StudioMaterialRow = {
  id: string
  name: string
  category: string
  color: string
  roughness: number
  metalness: number
  texture?: string | null
  accent?: string | null
  price: number
  unit: string
  active: boolean
}

export type StudioRateRow = {
  key: string
  label: string
  amount: number
  unit: string
  category: string
  active: boolean
}

export type EstimateLine = {
  id: string
  label: string
  basis: string
  amount: number
}

export type StudioSnapshot = {
  id: string
  name: string
  config: StudioConfig
  createdAt: string
}

export type StudioEnquiry = {
  type: 'quotation'
  name: string
  email: string
  mobile: string
  subject: string
  message: string
  details: {
    city: string
    property_type: string
    room_type: string
    room_dimensions: string
    selected_design: string
    selected_materials: string
    estimated_budget: number
    design_configuration: StudioConfig
    preview_image?: string
  }
}
