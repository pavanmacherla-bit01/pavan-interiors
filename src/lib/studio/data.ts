import type {
  CategoryDefinition,
  LayoutOption,
  MaterialOption,
  StudioCategoryId,
  StudioConfig,
  StudioLayoutId,
  ThemeOption,
} from './types'

export const studioCategories: CategoryDefinition[] = [
  {
    id: 'kitchens',
    name: 'Kitchens',
    eyebrow: 'Modular kitchen studio',
    description: 'Plan the working triangle, then refine every shutter, worktop and detail in real time.',
    layouts: [
      { id: 'l-shaped', name: 'L-Shaped Kitchen', description: '2.7 × 2.7 m · efficient two-wall planning', dimensions: { length: 2.7, width: 2.7, height: 2.7 }, complexity: 1.1 },
      { id: 'u-shaped', name: 'U-Shaped Kitchen', description: '3.3 × 2.4 m · maximum storage and prep', dimensions: { length: 2.4, width: 3.3, height: 2.7 }, complexity: 1.25 },
      { id: 'parallel', name: 'Parallel Kitchen', description: '3.0 × 2.6 m · compact galley workflow', dimensions: { length: 2.6, width: 3.0, height: 2.7 }, complexity: 1.15 },
      { id: 'straight', name: 'Straight Kitchen', description: '3.6 m run · clean single-wall design', dimensions: { length: 2.6, width: 3.8, height: 2.7 }, complexity: 1 },
      { id: 'island', name: 'Island Kitchen', description: '3.6 × 2.0 m island · social centre', dimensions: { length: 3.2, width: 4.2, height: 2.8 }, complexity: 1.4 },
    ],
  },
  {
    id: 'bedrooms',
    name: 'Bedrooms',
    eyebrow: 'Bedroom studio',
    description: 'Layer a calm palette, tailored storage and lighting that changes with the mood.',
    layouts: [
      { id: 'modern-master', name: 'Modern Master Bedroom', description: '3.8 × 3.4 m · balanced retreat', dimensions: { length: 3.4, width: 3.8, height: 2.9 }, complexity: 1.2 },
      { id: 'minimal-bedroom', name: 'Minimalist Bedroom', description: '3.2 × 3.0 m · uncluttered and calm', dimensions: { length: 3.0, width: 3.2, height: 2.8 }, complexity: 1 },
      { id: 'luxury-bedroom', name: 'Luxury Bedroom', description: '4.6 × 4.0 m · hotel-suite presence', dimensions: { length: 4.0, width: 4.6, height: 3.1 }, complexity: 1.5 },
    ],
  },
  {
    id: 'wardrobes',
    name: 'Wardrobes',
    eyebrow: 'Wardrobe studio',
    description: 'Configure doors, interiors, mirrors and finishes around the way you store your wardrobe.',
    layouts: [
      { id: 'sliding-wardrobe', name: 'Sliding Wardrobe', description: '2.4 m wide · space-saving doors', dimensions: { length: 2.4, width: 3.2, height: 2.8 }, complexity: 1 },
      { id: 'hinged-wardrobe', name: 'Hinged Wardrobe', description: '2.2 m wide · classic access', dimensions: { length: 2.4, width: 3.2, height: 2.8 }, complexity: 1.05 },
      { id: 'walk-in-wardrobe', name: 'Walk-In Wardrobe', description: '3.2 m wide · dedicated dressing room', dimensions: { length: 3.4, width: 4.2, height: 2.9 }, complexity: 1.45 },
    ],
  },
  {
    id: 'tv-units',
    name: 'TV Units',
    eyebrow: 'Media wall studio',
    description: 'Design a media wall with the right proportion, texture, shelves and concealed glow.',
    layouts: [
      { id: 'floating-tv', name: 'Floating TV Unit', description: '2.4 m wide · light, minimal profile', dimensions: { length: 2.4, width: 3.4, height: 2.8 }, complexity: 1 },
      { id: 'wooden-tv', name: 'Modern Wooden TV Unit', description: '2.6 m wide · warm timber tones', dimensions: { length: 2.5, width: 3.6, height: 2.8 }, complexity: 1.1 },
      { id: 'marble-tv', name: 'Marble TV Unit', description: '2.8 m wide · stone statement', dimensions: { length: 2.6, width: 3.8, height: 2.9 }, complexity: 1.3 },
      { id: 'minimal-tv', name: 'Minimalist TV Wall', description: '3.0 m wide · almost invisible storage', dimensions: { length: 2.6, width: 4.0, height: 2.9 }, complexity: 1.05 },
      { id: 'luxury-tv', name: 'Luxury Panel TV Unit', description: '3.4 m wide · layered panel design', dimensions: { length: 2.8, width: 4.4, height: 3.0 }, complexity: 1.5 },
    ],
  },
  {
    id: 'living-rooms',
    name: 'Living Rooms',
    eyebrow: 'Living room studio',
    description: 'Arrange seating, joinery and accents in a room that feels generous and lived-in.',
    layouts: [
      { id: 'open-living', name: 'Open Living Room', description: '4.2 × 3.8 m · flexible conversation layout', dimensions: { length: 3.8, width: 4.2, height: 2.9 }, complexity: 1.2 },
      { id: 'luxury-living', name: 'Luxury Lounge', description: '5.0 × 4.4 m · statement seating', dimensions: { length: 4.4, width: 5.0, height: 3.1 }, complexity: 1.5 },
      { id: 'compact-living', name: 'Compact Living Room', description: '3.2 × 3.0 m · efficient planning', dimensions: { length: 3.0, width: 3.2, height: 2.8 }, complexity: 1 },
    ],
  },
  {
    id: 'bathrooms',
    name: 'Bathrooms',
    eyebrow: 'Bathroom studio',
    description: 'Balance wet-room practicality with spa-like finishes, glass and layered lighting.',
    layouts: [
      { id: 'spa-bathroom', name: 'Spa Bathroom', description: '2.8 × 2.4 m · walk-in shower', dimensions: { length: 2.4, width: 2.8, height: 2.7 }, complexity: 1.35 },
      { id: 'family-bathroom', name: 'Family Bathroom', description: '3.0 × 2.4 m · balanced storage', dimensions: { length: 2.4, width: 3.0, height: 2.7 }, complexity: 1.15 },
      { id: 'compact-bathroom', name: 'Compact Bathroom', description: '2.2 × 1.8 m · smart use of space', dimensions: { length: 1.8, width: 2.2, height: 2.6 }, complexity: 1 },
    ],
  },
  {
    id: 'dining-rooms',
    name: 'Dining Rooms',
    eyebrow: 'Dining studio',
    description: 'Set the table, lighting and storage for everyday meals and memorable gatherings.',
    layouts: [
      { id: 'classic-dining', name: 'Classic Dining Room', description: '3.8 × 3.2 m · formal six-seater', dimensions: { length: 3.2, width: 3.8, height: 2.9 }, complexity: 1.3 },
      { id: 'contemporary-dining', name: 'Contemporary Dining', description: '3.6 × 3.2 m · open and relaxed', dimensions: { length: 3.2, width: 3.6, height: 2.9 }, complexity: 1.15 },
      { id: 'compact-dining', name: 'Compact Dining Nook', description: '2.6 × 2.4 m · four-seater', dimensions: { length: 2.4, width: 2.6, height: 2.7 }, complexity: 1 },
    ],
  },
  {
    id: 'pooja-rooms',
    name: 'Pooja Rooms',
    eyebrow: 'Pooja studio',
    description: 'Create a serene focal point with warm backlighting, natural materials and quiet detail.',
    layouts: [
      { id: 'open-pooja', name: 'Open Pooja Corner', description: '2.2 × 2.0 m · open and airy', dimensions: { length: 2.0, width: 2.2, height: 2.7 }, complexity: 1 },
      { id: 'niche-pooja', name: 'Pooja Niche', description: '2.4 × 2.2 m · recessed feature', dimensions: { length: 2.2, width: 2.4, height: 2.8 }, complexity: 1.15 },
      { id: 'cabinet-pooja', name: 'Pooja Cabinet', description: '2.0 × 1.8 m · closed cabinet', dimensions: { length: 1.8, width: 2.0, height: 2.7 }, complexity: 1.05 },
    ],
  },
]

export const shutterMaterials: MaterialOption[] = [
  { id: 'acrylic-white', name: 'Acrylic White', color: '#f4f1ea', roughness: 0.22, metalness: 0.02, price: 3200, unit: 'sq m' },
  { id: 'walnut-laminate', name: 'Walnut Laminate', color: '#6d4830', roughness: 0.58, metalness: 0.02, texture: 'wood', price: 4700, unit: 'sq m' },
  { id: 'sage-pu', name: 'Sage PU', color: '#879b82', roughness: 0.36, metalness: 0.02, price: 5100, unit: 'sq m' },
  { id: 'graphite-matte', name: 'Graphite Matte', color: '#3f4345', roughness: 0.78, metalness: 0.04, price: 4300, unit: 'sq m' },
  { id: 'light-oak', name: 'Light Oak', color: '#c9a77b', roughness: 0.62, metalness: 0.02, texture: 'wood', price: 4900, unit: 'sq m' },
  { id: 'teak-veneer', name: 'Teak Veneer', color: '#9b6b3f', roughness: 0.48, metalness: 0.02, texture: 'wood', price: 6200, unit: 'sq m' },
  { id: 'ivory-matte', name: 'Ivory Matte', color: '#e8dfd0', roughness: 0.72, metalness: 0.01, price: 3600, unit: 'sq m' },
  { id: 'cashmere-grey', name: 'Cashmere Grey', color: '#aaa49b', roughness: 0.66, metalness: 0.02, price: 4100, unit: 'sq m' },
  { id: 'olive-green', name: 'Olive Green', color: '#69704b', roughness: 0.55, metalness: 0.02, price: 4600, unit: 'sq m' },
  { id: 'navy-blue', name: 'Navy Blue', color: '#2c3d56', roughness: 0.42, metalness: 0.03, price: 4800, unit: 'sq m' },
  { id: 'terracotta-lacquer', name: 'Terracotta Lacquer', color: '#b46c50', roughness: 0.34, metalness: 0.02, price: 5400, unit: 'sq m' },
  { id: 'glossy-black', name: 'Glossy Black', color: '#1c1d1d', roughness: 0.12, metalness: 0.08, price: 5600, unit: 'sq m' },
]

export const countertopMaterials: MaterialOption[] = [
  { id: 'white-quartz', name: 'White Quartz', color: '#f1eee8', roughness: 0.24, metalness: 0.03, texture: 'stone', price: 6800, unit: 'sq m' },
  { id: 'statuario-marble', name: 'Statuario Marble', color: '#f5f2ec', roughness: 0.18, metalness: 0.02, texture: 'marble', accent: '#9d9a93', price: 11200, unit: 'sq m' },
  { id: 'black-granite', name: 'Black Granite', color: '#343433', roughness: 0.32, metalness: 0.05, texture: 'stone', price: 5600, unit: 'sq m' },
  { id: 'calacatta-gold', name: 'Calacatta Gold', color: '#f2ede3', roughness: 0.2, metalness: 0.03, texture: 'marble', accent: '#b59a62', price: 13800, unit: 'sq m' },
  { id: 'nero-marquina', name: 'Nero Marquina', color: '#242526', roughness: 0.22, metalness: 0.03, texture: 'marble', accent: '#a7a7a2', price: 12600, unit: 'sq m' },
  { id: 'kashmir-beige', name: 'Kashmir Beige', color: '#c9b79d', roughness: 0.36, metalness: 0.02, texture: 'marble', accent: '#8f7f68', price: 9400, unit: 'sq m' },
  { id: 'concrete-grey', name: 'Concrete Grey', color: '#85837e', roughness: 0.72, metalness: 0.02, texture: 'concrete', price: 5200, unit: 'sq m' },
  { id: 'terrazzo', name: 'Terrazzo', color: '#e6e1d6', roughness: 0.38, metalness: 0.02, texture: 'terrazzo', price: 8900, unit: 'sq m' },
  { id: 'oak-wood', name: 'Oak Wood', color: '#a87a4c', roughness: 0.5, metalness: 0.01, texture: 'wood', price: 6100, unit: 'sq m' },
]

export const handleMaterials: MaterialOption[] = [
  { id: 'black-profile', name: 'Black Profile', color: '#1d1d1c', roughness: 0.36, metalness: 0.65, price: 650, unit: 'running m' },
  { id: 'brushed-brass', name: 'Brushed Brass', color: '#b99651', roughness: 0.3, metalness: 0.85, price: 1450, unit: 'running m' },
  { id: 'chrome', name: 'Chrome', color: '#c9ced0', roughness: 0.14, metalness: 0.95, price: 780, unit: 'running m' },
  { id: 'rose-gold', name: 'Rose Gold', color: '#c58b79', roughness: 0.25, metalness: 0.86, price: 1650, unit: 'running m' },
  { id: 'gunmetal', name: 'Gunmetal', color: '#565b5d', roughness: 0.34, metalness: 0.78, price: 980, unit: 'running m' },
  { id: 'handleless', name: 'Handleless', color: '#d6d1c7', roughness: 0.4, metalness: 0.1, price: 0, unit: 'running m' },
]

export const materialCatalog: MaterialOption[] = [...shutterMaterials, ...countertopMaterials, ...handleMaterials]

export const themes: ThemeOption[] = [
  { id: 'warm-walnut', name: 'Warm Walnut', swatches: ['#7c5436', '#d9c5a6', '#f1ece3'], lower: 'walnut-laminate', upper: 'ivory-matte', countertop: 'white-quartz', handle: 'brushed-brass', wall: '#eee6da', flooring: '#a9825e', accent: '#9b7149' },
  { id: 'scandi-oak', name: 'Scandi Oak', swatches: ['#c9a77b', '#f4f1ea', '#dfe4dc'], lower: 'light-oak', upper: 'acrylic-white', countertop: 'white-quartz', handle: 'chrome', wall: '#f4f1ea', flooring: '#d6c6ae', accent: '#b7a486' },
  { id: 'modern-graphite', name: 'Modern Graphite', swatches: ['#3f4345', '#d8d5ce', '#b99651'], lower: 'graphite-matte', upper: 'cashmere-grey', countertop: 'concrete-grey', handle: 'black-profile', wall: '#e4e1dc', flooring: '#77746e', accent: '#8f8b84' },
  { id: 'royal-navy', name: 'Royal Navy', swatches: ['#2c3d56', '#e8dfd0', '#b99651'], lower: 'navy-blue', upper: 'acrylic-white', countertop: 'calacatta-gold', handle: 'brushed-brass', wall: '#eee7db', flooring: '#7e623f', accent: '#b99651' },
  { id: 'sage-teak', name: 'Sage & Teak', swatches: ['#879b82', '#9b6b3f', '#f2efe8'], lower: 'sage-pu', upper: 'ivory-matte', countertop: 'oak-wood', handle: 'gunmetal', wall: '#f0efe7', flooring: '#a9825e', accent: '#7c8b73' },
  { id: 'glossy-noir', name: 'Glossy Noir', swatches: ['#1c1d1d', '#f5f2ec', '#c9ced0'], lower: 'glossy-black', upper: 'glossy-black', countertop: 'nero-marquina', handle: 'chrome', wall: '#dcd9d4', flooring: '#3f3d3a', accent: '#8b8882' },
  { id: 'earthy-terracotta', name: 'Earthy Terracotta', swatches: ['#b46c50', '#e8dfd0', '#9b6b3f'], lower: 'terracotta-lacquer', upper: 'ivory-matte', countertop: 'kashmir-beige', handle: 'brushed-brass', wall: '#f1e8dc', flooring: '#b38e69', accent: '#b46c50' },
  { id: 'urban-concrete', name: 'Urban Concrete', swatches: ['#85837e', '#565b5d', '#c9a77b'], lower: 'cashmere-grey', upper: 'graphite-matte', countertop: 'concrete-grey', handle: 'gunmetal', wall: '#dddad4', flooring: '#8b8882', accent: '#6f6d68' },
]

export const accessories: { id: string; name: string; description: string; price: number }[] = [
  { id: 'soft-close', name: 'Soft-close hardware', description: 'Gentle, quiet closure for shutters and drawers', price: 24000 },
  { id: 'undercab-light', name: 'Under-cabinet lighting', description: 'Warm LED strips beneath upper units', price: 18000 },
  { id: 'tall-unit', name: 'Tall pantry unit', description: 'Full-height organised dry storage', price: 32000 },
  { id: 'organiser', name: 'Modular organisers', description: 'Pull-out trays, baskets and separators', price: 21000 },
  { id: 'cove-lighting', name: 'Ceiling cove lighting', description: 'Indirect ambient wash around the room', price: 28000 },
  { id: 'statement-pendant', name: 'Statement pendant', description: 'Feature light above island or dining table', price: 19500 },
  { id: 'mirror-light', name: 'LED mirror lighting', description: 'Integrated task light around mirror', price: 14500 },
  { id: 'smart-storage', name: 'Smart internal fittings', description: 'Lift mechanisms and fitted wardrobe accessories', price: 26500 },
]

export const flooringMaterials: MaterialOption[] = [
  { id: 'warm-oak-floor', name: 'Warm Oak', color: '#b48d65', roughness: 0.62, metalness: 0.01, texture: 'wood', price: 4200, unit: 'sq m' },
  { id: 'walnut-floor', name: 'Walnut', color: '#755137', roughness: 0.55, metalness: 0.01, texture: 'wood', price: 5200, unit: 'sq m' },
  { id: 'travertine-floor', name: 'Travertine Look', color: '#d5c7b1', roughness: 0.48, metalness: 0.02, texture: 'stone', price: 5600, unit: 'sq m' },
  { id: 'concrete-floor', name: 'Concrete Grey', color: '#8b8882', roughness: 0.75, metalness: 0.02, texture: 'concrete', price: 3800, unit: 'sq m' },
  { id: 'ivory-tile-floor', name: 'Ivory Vitrified Tile', color: '#e4ded4', roughness: 0.35, metalness: 0.03, texture: 'tiles', price: 3400, unit: 'sq m' },
  { id: 'terrazzo-floor', name: 'Terrazzo', color: '#ddd7ca', roughness: 0.42, metalness: 0.02, texture: 'terrazzo', price: 5900, unit: 'sq m' },
]

export const wallPaintColors = [
  { id: 'warm-ivory', name: 'Warm Ivory', color: '#f1ece3' },
  { id: 'soft-linen', name: 'Soft Linen', color: '#e7ded1' },
  { id: 'sage-mist', name: 'Sage Mist', color: '#dbe0d4' },
  { id: 'stone-grey', name: 'Stone Grey', color: '#d8d5ce' },
  { id: 'clay-blush', name: 'Clay Blush', color: '#ddc7bb' },
  { id: 'deep-navy', name: 'Deep Navy', color: '#34445b' },
  { id: 'charcoal', name: 'Charcoal', color: '#3d3c39' },
  { id: 'olive', name: 'Olive', color: '#707752' },
]

export const lightingOptions = [
  { id: 'warm', name: 'Warm Ambient', color: '#ffd6a0', intensity: 1.1 },
  { id: 'neutral', name: 'Neutral Daylight', color: '#fff2df', intensity: 1.25 },
  { id: 'cool', name: 'Cool Modern', color: '#dce9ff', intensity: 1.3 },
  { id: 'dim', name: 'Evening Dim', color: '#ffc98a', intensity: 0.72 },
]

export const tilePatterns = ['Large Format', 'Grid', 'Subway', 'Mosaic', 'Chevron']
export const mirrorDesigns = ['Round', 'Rectangle', 'Arch', 'Cabinet']
export const faucetFinishes = ['Chrome', 'Brushed Brass', 'Gunmetal', 'Rose Gold']
export const showerGlassOptions = ['Clear', 'Smoke', 'Frosted', 'Bronze']
export const headboardMaterials = ['Upholstered Fabric', 'Walnut Veneer', 'Oak Slats', 'Leather', 'Fluted Panel']

export const defaultConfig: StudioConfig = {
  category: 'kitchens',
  layout: 'l-shaped',
  theme: 'warm-walnut',
  room: { ...studioCategories[0].layouts[0].dimensions },
  kitchen: { totalLength: 2.7, counterHeight: 0.88, counterDepth: 0.6, cabinetHeight: 0.82, upperHeight: 0.68 },
  wardrobe: { width: 2.4, height: 2.4, depth: 0.6, doors: 3, shelves: 4, drawers: 2, hangingSections: 2, glass: false, mirror: false, glassFinish: 'Smoke', mirrorFinish: 'Polished' },
  tv: { width: 2.4, height: 2.4, depth: 0.42, shelves: 3, lighting: true, marbleTexture: false, woodTexture: true },
  living: { sofaColor: '#9a958b', accentColor: '#b99651', rugColor: '#d8cbbb', tableMaterial: 'light-oak' },
  dining: { tableMaterial: 'teak-veneer', chairColor: '#b9aa96', seating: 6, pendantFinish: 'Brushed Brass' },
  pooja: { mandirMaterial: 'teak-veneer', backlightColor: '#ffd79a', doors: 2, decorative: true },
  lowerShutter: 'walnut-laminate',
  upperShutter: 'ivory-matte',
  countertop: 'white-quartz',
  handle: 'brushed-brass',
  wallPaint: 'warm-ivory',
  flooring: 'warm-oak-floor',
  bedColor: '#c9b8a3',
  headboardMaterial: 'Upholstered Fabric',
  wardrobeColor: 'ivory-matte',
  curtainColor: '#e8dfd1',
  lighting: 'warm',
  tileColor: '#e6e0d6',
  tilePattern: 'Large Format',
  vanityMaterial: 'light-oak',
  mirrorDesign: 'Round',
  faucetFinish: 'Brushed Brass',
  showerGlass: 'Clear',
  accessories: ['soft-close', 'undercab-light'],
}

export const findCategory = (id: StudioCategoryId) =>
  studioCategories.find((category) => category.id === id) ?? studioCategories[0]

export const findLayout = (id: StudioLayoutId): LayoutOption =>
  studioCategories.flatMap((category) => category.layouts).find((layout) => layout.id === id) ?? studioCategories[0].layouts[0]

export const findMaterial = (id: string): MaterialOption =>
  materialCatalog.find((item) => item.id === id) ?? shutterMaterials[0]

export const findTheme = (id: string): ThemeOption =>
  themes.find((item) => item.id === id) ?? themes[0]

export const allLayouts = studioCategories.flatMap((category) => category.layouts)

const layoutUnitDefaults: Partial<Record<StudioLayoutId, Partial<StudioConfig>>> = {
  'sliding-wardrobe': { wardrobe: { width: 2.4, height: 2.4, depth: 0.6, doors: 3, shelves: 4, drawers: 2, hangingSections: 2, glass: false, mirror: true, glassFinish: 'Smoke', mirrorFinish: 'Polished' } },
  'hinged-wardrobe': { wardrobe: { width: 2.2, height: 2.4, depth: 0.62, doors: 4, shelves: 5, drawers: 3, hangingSections: 2, glass: false, mirror: false, glassFinish: 'Clear', mirrorFinish: 'Polished' } },
  'walk-in-wardrobe': { wardrobe: { width: 3.2, height: 2.6, depth: 0.65, doors: 6, shelves: 6, drawers: 4, hangingSections: 3, glass: true, mirror: true, glassFinish: 'Smoke', mirrorFinish: 'Bronzed' } },
  'floating-tv': { tv: { width: 2.4, height: 2.4, depth: 0.32, shelves: 2, lighting: true, marbleTexture: false, woodTexture: true } },
  'wooden-tv': { tv: { width: 2.6, height: 2.4, depth: 0.42, shelves: 3, lighting: false, marbleTexture: false, woodTexture: true } },
  'marble-tv': { tv: { width: 2.8, height: 2.5, depth: 0.45, shelves: 3, lighting: true, marbleTexture: true, woodTexture: false } },
  'minimal-tv': { tv: { width: 3.0, height: 2.4, depth: 0.28, shelves: 1, lighting: true, marbleTexture: false, woodTexture: false } },
  'luxury-tv': { tv: { width: 3.4, height: 2.7, depth: 0.55, shelves: 5, lighting: true, marbleTexture: true, woodTexture: true } },
  'open-living': { living: { sofaColor: '#9a958b', accentColor: '#879b82', rugColor: '#e1d8c9', tableMaterial: 'light-oak' } },
  'luxury-living': { living: { sofaColor: '#c3b8a8', accentColor: '#b99651', rugColor: '#c6b49a', tableMaterial: 'statuario-marble' } },
  'compact-living': { living: { sofaColor: '#aaa49b', accentColor: '#69798e', rugColor: '#e8e2d8', tableMaterial: 'light-oak' } },
  'classic-dining': { dining: { tableMaterial: 'teak-veneer', chairColor: '#a4937d', seating: 6, pendantFinish: 'Brushed Brass' } },
  'contemporary-dining': { dining: { tableMaterial: 'walnut-laminate', chairColor: '#8b8e91', seating: 6, pendantFinish: 'Black Profile' } },
  'compact-dining': { dining: { tableMaterial: 'light-oak', chairColor: '#b9aa96', seating: 4, pendantFinish: 'Brushed Brass' } },
  'open-pooja': { pooja: { mandirMaterial: 'light-oak', backlightColor: '#ffd79a', doors: 0, decorative: true } },
  'niche-pooja': { pooja: { mandirMaterial: 'walnut-laminate', backlightColor: '#ffcb85', doors: 0, decorative: true } },
  'cabinet-pooja': { pooja: { mandirMaterial: 'teak-veneer', backlightColor: '#ffd79a', doors: 2, decorative: false } },
}

export const applyLayout = (config: StudioConfig, category: StudioCategoryId, layout: StudioLayoutId): StudioConfig => {
  const definition = findCategory(category)
  const selected = definition.layouts.find((item) => item.id === layout) ?? definition.layouts[0]
  return {
    ...config,
    category,
    layout: selected.id,
    room: { ...selected.dimensions },
    ...(layoutUnitDefaults[selected.id] ?? {}),
  }
}

export const createDefaultConfig = (category: StudioCategoryId = 'kitchens', layout?: StudioLayoutId): StudioConfig =>
  applyLayout({ ...defaultConfig, room: { ...defaultConfig.room }, kitchen: { ...defaultConfig.kitchen }, wardrobe: { ...defaultConfig.wardrobe }, tv: { ...defaultConfig.tv }, living: { ...defaultConfig.living }, dining: { ...defaultConfig.dining }, pooja: { ...defaultConfig.pooja }, accessories: [...defaultConfig.accessories] }, category, layout ?? findCategory(category).layouts[0].id)

export const normalizeConfig = (value: unknown): StudioConfig => {
  const source = value && typeof value === 'object' ? (value as Partial<StudioConfig>) : {}
  const category = source.category && studioCategories.some((item) => item.id === source.category) ? source.category : 'kitchens'
  const layout = source.layout && allLayouts.some((item) => item.id === source.layout) ? source.layout : findCategory(category).layouts[0].id
  return {
    ...createDefaultConfig(category, layout),
    ...source,
    category,
    layout,
    room: { ...defaultConfig.room, ...(source.room ?? {}) },
    kitchen: { ...defaultConfig.kitchen, ...(source.kitchen ?? {}) },
    wardrobe: { ...defaultConfig.wardrobe, ...(source.wardrobe ?? {}) },
    tv: { ...defaultConfig.tv, ...(source.tv ?? {}) },
    living: { ...defaultConfig.living, ...(source.living ?? {}) },
    dining: { ...defaultConfig.dining, ...(source.dining ?? {}) },
    pooja: { ...defaultConfig.pooja, ...(source.pooja ?? {}) },
    accessories: Array.isArray(source.accessories) ? source.accessories.filter((item): item is string => typeof item === 'string') : [...defaultConfig.accessories],
  }
}

export const dimensionBounds = {
  length: { min: 1.5, max: 12 },
  width: { min: 1.5, max: 10 },
  height: { min: 2.2, max: 5 },
  totalLength: { min: 1.2, max: 8 },
  counterHeight: { min: 0.75, max: 1.05 },
  counterDepth: { min: 0.5, max: 0.8 },
  cabinetHeight: { min: 0.7, max: 1.0 },
  upperHeight: { min: 0.45, max: 1.0 },
  unitWidth: { min: 0.8, max: 6 },
  unitHeight: { min: 1.8, max: 3.2 },
  unitDepth: { min: 0.35, max: 0.8 },
} as const

export const clampDimension = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isFinite(value) ? value : min))

export const validateConfig = (config: StudioConfig): string[] => {
  const errors: string[] = []
  const { room, kitchen, wardrobe, tv } = config
  if (room.length < 1.5 || room.length > 12) errors.push('Room length must be between 1.5 and 12 m.')
  if (room.width < 1.5 || room.width > 10) errors.push('Room width must be between 1.5 and 10 m.')
  if (room.height < 2.2 || room.height > 5) errors.push('Room height must be between 2.2 and 5 m.')
  if (kitchen.totalLength > room.width + 0.2) errors.push('Kitchen run should not exceed the room width.')
  if (kitchen.counterHeight < 0.75 || kitchen.counterHeight > 1.05) errors.push('Countertop height must be between 0.75 and 1.05 m.')
  if (wardrobe.width > room.width || wardrobe.height > room.height) errors.push('Wardrobe dimensions exceed the room.')
  if (tv.width > room.width || tv.height > room.height) errors.push('TV unit dimensions exceed the room.')
  return errors
}

export const formatMeters = (value: number) => `${value.toFixed(2)} m`
