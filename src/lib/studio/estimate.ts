import { findLayout, findMaterial } from './data'
import type { EstimateLine, StudioConfig } from './types'

const categoryRates: Record<StudioConfig['category'], { carcass: number; finish: number; installation: number }> = {
  kitchens: { carcass: 5200, finish: 3600, installation: 1400 },
  bedrooms: { carcass: 3800, finish: 3000, installation: 1100 },
  wardrobes: { carcass: 4600, finish: 3400, installation: 1250 },
  'tv-units': { carcass: 4200, finish: 3200, installation: 1200 },
  'living-rooms': { carcass: 3600, finish: 2800, installation: 1000 },
  bathrooms: { carcass: 4800, finish: 3600, installation: 1500 },
  'dining-rooms': { carcass: 4000, finish: 3100, installation: 1100 },
  'pooja-rooms': { carcass: 4400, finish: 3400, installation: 1250 },
}

export type EstimateOverrides = {
  materials?: Record<string, number>
  rates?: Record<string, number>
}

const materialRate = (id: string, overrides?: EstimateOverrides) => {
  const configured = overrides?.materials?.[id]
  return configured ?? (findMaterial(id).price || 3200)
}

const configuredRate = (key: string, fallback: number, overrides?: EstimateOverrides) => overrides?.rates?.[key] ?? fallback

const round = (value: number) => Math.round(value / 100) * 100

export const calculateEstimate = (config: StudioConfig, overrides?: EstimateOverrides) => {
  const layout = findLayout(config.layout)
  const baseRates = categoryRates[config.category]
  const rates = {
    ...baseRates,
    carcass: configuredRate(`${config.category}_carcass`, baseRates.carcass, overrides),
    installation: configuredRate('installation', baseRates.installation, overrides),
  }
  const roomArea = config.room.width * config.room.length
  const lines: EstimateLine[] = []

  if (config.category === 'kitchens') {
    const run = config.kitchen.totalLength
    lines.push({ id: 'carcass', label: 'Cabinet carcass & hardware', basis: `${run.toFixed(1)} m run × ${layout.complexity.toFixed(2)} layout factor`, amount: round(run * rates.carcass * layout.complexity) })
    lines.push({ id: 'lower', label: 'Lower shutter finish', basis: `${(run * config.kitchen.cabinetHeight).toFixed(2)} sq m · ${findMaterial(config.lowerShutter).name}`, amount: round(run * config.kitchen.cabinetHeight * materialRate(config.lowerShutter, overrides)) })
    lines.push({ id: 'upper', label: 'Upper shutter finish', basis: `${(run * config.kitchen.upperHeight).toFixed(2)} sq m · ${findMaterial(config.upperShutter).name}`, amount: round(run * config.kitchen.upperHeight * materialRate(config.upperShutter, overrides)) })
    lines.push({ id: 'counter', label: 'Countertop', basis: `${(run * config.kitchen.counterDepth).toFixed(2)} sq m · ${findMaterial(config.countertop).name}`, amount: round(run * config.kitchen.counterDepth * materialRate(config.countertop, overrides)) })
  } else if (config.category === 'wardrobes') {
    const area = config.wardrobe.width * config.wardrobe.height
    lines.push({ id: 'carcass', label: 'Wardrobe carcass', basis: `${config.wardrobe.width.toFixed(1)} × ${config.wardrobe.height.toFixed(1)} m`, amount: round(area * rates.carcass * layout.complexity) })
    lines.push({ id: 'shutters', label: 'Door finish', basis: `${area.toFixed(2)} sq m · ${findMaterial(config.wardrobeColor).name}`, amount: round(area * materialRate(config.wardrobeColor, overrides)) })
    lines.push({ id: 'internals', label: 'Internal organisation', basis: `${config.wardrobe.shelves} shelves · ${config.wardrobe.drawers} drawers · ${config.wardrobe.hangingSections} hanging`, amount: round(config.wardrobe.shelves * 1800 + config.wardrobe.drawers * 2600 + config.wardrobe.hangingSections * 2200) })
    if (config.wardrobe.glass) lines.push({ id: 'glass', label: 'Glass doors', basis: config.wardrobe.glassFinish, amount: round(area * 2400) })
    if (config.wardrobe.mirror) lines.push({ id: 'mirror', label: 'Mirror finish', basis: config.wardrobe.mirrorFinish, amount: round(area * 1500) })
  } else if (config.category === 'tv-units') {
    const area = config.tv.width * config.tv.height
    lines.push({ id: 'panel', label: 'Feature panel', basis: `${area.toFixed(2)} sq m · ${findMaterial(config.upperShutter).name}`, amount: round(area * materialRate(config.upperShutter, overrides)) })
    lines.push({ id: 'cabinet', label: 'Media cabinet', basis: `${(config.tv.width * config.tv.depth).toFixed(2)} sq m · ${findMaterial(config.lowerShutter).name}`, amount: round(config.tv.width * config.tv.depth * materialRate(config.lowerShutter, overrides) * 1.6) })
    lines.push({ id: 'shelves', label: 'Open shelves', basis: `${config.tv.shelves} shelves`, amount: round(config.tv.shelves * 3200) })
    if (config.tv.lighting) lines.push({ id: 'lighting', label: 'Integrated lighting', basis: 'Concealed LED profile', amount: 12500 })
  } else {
    lines.push({ id: 'base', label: `${layout.name} base package`, basis: `${roomArea.toFixed(2)} sq m · ${layout.complexity.toFixed(2)} layout factor`, amount: round(roomArea * rates.carcass * layout.complexity) })
    lines.push({ id: 'finishes', label: 'Selected finishes', basis: `${findMaterial(config.flooring).name} · ${config.wallPaint}`, amount: round(roomArea * rates.finish) })
  }

  lines.push({ id: 'installation', label: 'Installation & finishing', basis: `Indicative ${Math.round(rates.installation)} per sq m`, amount: round(roomArea * rates.installation * layout.complexity) })
  const hardwarePrice = materialRate(config.handle, overrides)
  const hardwareCount = hardwarePrice > 1000 ? 8 : 5
  lines.push({ id: 'hardware', label: 'Hardware & accessories', basis: `${findMaterial(config.handle).name} · ${config.accessories.length} add-ons`, amount: round(hardwareCount * hardwarePrice + config.accessories.length * 4500) })
  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0)
  const contingencyPercent = configuredRate('contingency', 8, overrides)
  const contingency = round(subtotal * (contingencyPercent / 100))
  lines.push({ id: 'contingency', label: 'Contingency', basis: `${contingencyPercent}% allowance for site conditions`, amount: contingency })

  return { lines, subtotal, total: subtotal + contingency }
}

export type EstimateResult = ReturnType<typeof calculateEstimate>
