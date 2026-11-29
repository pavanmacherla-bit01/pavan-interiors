import { findMaterial, flooringMaterials, shutterMaterials, wallPaintColors } from '../../lib/studio/data'

export type Vec3 = [number, number, number]

export const resolveMaterial = (id: string) => {
  const direct = findMaterial(id)
  if (direct) return direct
  const flooring = flooringMaterials.find((item) => item.id === id)
  if (flooring) return flooring
  const paint = wallPaintColors.find((item) => item.id === id)
  if (paint) {
    return { id: paint.id, name: paint.name, color: paint.color, roughness: 0.92, metalness: 0, price: 0, unit: 'sq m' }
  }
  if (/^#[0-9a-f]{6}$/i.test(id)) {
    return { id, name: id, color: id, roughness: 0.72, metalness: 0.02, price: 0, unit: 'sq m' }
  }
  return shutterMaterials[0]
}

export const resolveColor = (value: string) => resolveMaterial(value).color
