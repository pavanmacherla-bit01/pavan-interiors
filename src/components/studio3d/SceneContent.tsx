import { RoomShell } from './RoomShell'
import { KitchenScene } from './KitchenScene'
import { BedroomScene } from './BedroomScene'
import { WardrobeScene } from './WardrobeScene'
import { TVScene } from './TVScene'
import { LivingRoomScene } from './LivingRoomScene'
import { BathroomScene } from './BathroomScene'
import { DiningRoomScene } from './DiningRoomScene'
import { PoojaRoomScene } from './PoojaRoomScene'
import type { StudioConfig, ViewPreset } from '../../lib/studio/types'

const CategoryScene = ({ config }: { config: StudioConfig }) => {
  if (config.category === 'kitchens') return <KitchenScene config={config} />
  if (config.category === 'bedrooms') return <BedroomScene config={config} />
  if (config.category === 'wardrobes') return <WardrobeScene config={config} />
  if (config.category === 'tv-units') return <TVScene config={config} />
  if (config.category === 'living-rooms') return <LivingRoomScene config={config} />
  if (config.category === 'bathrooms') return <BathroomScene config={config} />
  if (config.category === 'dining-rooms') return <DiningRoomScene config={config} />
  if (config.category === 'pooja-rooms') return <PoojaRoomScene config={config} />
  return null
}

export const SceneContent = ({ config, view }: { config: StudioConfig; view: ViewPreset }) => (
  <group>
    <RoomShell config={config} showCeilingDetail={view !== 'Top'} />
    <CategoryScene config={config} />
  </group>
)
