const localImage = (number: number) => `/images/img-${String(number).padStart(2, '0')}.jpg`

export const IMAGE_FALLBACKS = {
  living: localImage(1),
  dining: localImage(38),
  kitchen: localImage(32),
  bedroom: localImage(5),
  bathroom: localImage(35),
  wardrobe: localImage(24),
  tv: localImage(11),
  balcony: localImage(37),
  pooja: localImage(16),
  ceiling: localImage(27),
  office: localImage(40),
  villa: localImage(22),
  interior: localImage(23),
  generic: localImage(1),
} as const

export type ImageCategory = keyof typeof IMAGE_FALLBACKS

const categoryByNumber: Record<number, ImageCategory> = {
  1: 'living',
  2: 'living',
  3: 'dining',
  4: 'bedroom',
  5: 'bedroom',
  6: 'bedroom',
  7: 'balcony',
  8: 'balcony',
  9: 'living',
  10: 'living',
  11: 'tv',
  12: 'bedroom',
  13: 'bathroom',
  14: 'living',
  15: 'kitchen',
  16: 'pooja',
  17: 'pooja',
  18: 'bathroom',
  19: 'bedroom',
  20: 'bedroom',
  21: 'wardrobe',
  22: 'villa',
  23: 'interior',
  24: 'wardrobe',
  25: 'bedroom',
  26: 'pooja',
  27: 'ceiling',
  28: 'ceiling',
  29: 'living',
  30: 'office',
  31: 'bedroom',
  32: 'kitchen',
  33: 'kitchen',
  34: 'kitchen',
  35: 'bathroom',
  36: 'bathroom',
  37: 'balcony',
  38: 'dining',
  39: 'bedroom',
  40: 'office',
  41: 'office',
}

export const inferImageCategory = (source?: string, hint?: string): ImageCategory => {
  const number = source?.match(/img-(\d+)\.jpg/i)?.[1]
  if (number && categoryByNumber[Number(number)]) return categoryByNumber[Number(number)]

  const text = `${hint ?? ''} ${source ?? ''}`.toLowerCase()
  if (/kitchen|modular/.test(text)) return 'kitchen'
  if (/bath|washroom/.test(text)) return 'bathroom'
  if (/wardrobe|closet|dressing/.test(text)) return 'wardrobe'
  if (/tv|media|entertainment/.test(text)) return 'tv'
  if (/pooja|mandir|prayer/.test(text)) return 'pooja'
  if (/ceiling|cove/.test(text)) return 'ceiling'
  if (/office|study|workspace|desk/.test(text)) return 'office'
  if (/balcony|terrace|outdoor/.test(text)) return 'balcony'
  if (/villa|house|apartment|property|home/.test(text)) return 'villa'
  if (/bedroom|bed room|sleep/.test(text)) return 'bedroom'
  if (/living|lounge|family room/.test(text)) return 'living'
  if (/dining|breakfast/.test(text)) return 'dining'
  if (/visuali[sz]ation|concept|3d/.test(text)) return 'interior'
  return 'generic'
}
