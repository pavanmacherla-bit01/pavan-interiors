import { Cylinder, Handle, Orb, Surface } from './primitives'
import { resolveMaterial } from './materialUtils'
import type { StudioConfig } from '../../lib/studio/types'

const ShelfInternals = ({ config, width, height, depth, center }: { config: StudioConfig; width: number; height: number; depth: number; center: [number, number, number] }) => {
  const shelfCount = Math.min(8, Math.max(1, config.wardrobe.shelves))
  const drawerCount = Math.min(6, Math.max(0, config.wardrobe.drawers))
  const hanging = Math.min(4, Math.max(0, config.wardrobe.hangingSections))
  return (
    <group position={center}>
      <Surface position={[0, height / 2, -depth / 2 + 0.02]} size={[width - 0.06, height - 0.06, 0.02]} color="#d8cfc0" />
      {Array.from({ length: shelfCount }, (_, index) => (
        <Surface key={index} position={[-width * 0.18, 0.24 + (index + 1) * ((height - 0.5) / (shelfCount + 1)), 0]} size={[width * 0.58, 0.025, depth - 0.1]} color="#cfc3af" />
      ))}
      {Array.from({ length: drawerCount }, (_, index) => (
        <Surface key={`drawer-${index}`} position={[width * 0.28, 0.22 + index * 0.22, depth * 0.12]} size={[width * 0.32, 0.18, depth * 0.72]} color="#c0b29d" radius={0.02} />
      ))}
      {Array.from({ length: hanging }, (_, index) => {
        const y = 1.35 + index * 0.38
        return (
          <group key={`hang-${index}`}>
            <Cylinder position={[0, y, 0]} args={[0.013, 0.013, width * 0.52, 8]} color="#b99651" metalness={0.8} rotation={[0, 0, Math.PI / 2]} />
            {[-1, 0, 1].map((offset) => (
              <Surface key={offset} position={[offset * width * 0.14, y - 0.19, 0]} size={[0.23, 0.34, 0.05]} color={['#8b8e91', '#c3b8a8', '#6c7580'][Math.abs(offset)]} roughness={0.9} />
            ))}
          </group>
        )
      })}
    </group>
  )
}

export const WardrobeScene = ({ config }: { config: StudioConfig }) => {
  const { height: roomHeight, length: roomDepth } = config.room
  const { width, height, depth } = config.wardrobe
  const color = resolveMaterial(config.wardrobeColor).color
  const frontZ = -roomDepth / 2 + depth / 2 + 0.1
  const center: [number, number, number] = [0, 0, frontZ]
  const doors = Math.min(8, Math.max(1, config.wardrobe.doors))
  const glassColor = config.wardrobe.glassFinish === 'Clear' ? '#dce7e9' : config.wardrobe.glassFinish === 'Frosted' ? '#d2d6d4' : '#8b9192'
  const mirrorColor = config.wardrobe.mirrorFinish === 'Bronzed' ? '#9d8d7a' : '#d8e3e7'
  const sliding = config.layout === 'sliding-wardrobe'
  const walkIn = config.layout === 'walk-in-wardrobe'
  const unitHeight = Math.min(height, roomHeight - 0.15)

  if (walkIn) {
    const sideDepth = Math.min(depth * 0.85, 0.58)
    return (
      <group>
        <ShelfInternals config={config} width={Math.min(2.0, width * 0.55)} height={unitHeight} depth={sideDepth} center={[-width / 2 + sideDepth / 2 + 0.15, 0, 0]} />
        <ShelfInternals config={config} width={Math.min(2.0, width * 0.55)} height={unitHeight} depth={sideDepth} center={[width / 2 - sideDepth / 2 - 0.15, 0, 0]} />
        <Surface position={[-width / 2 + sideDepth / 2 + 0.15, unitHeight / 2, 0]} size={[sideDepth, unitHeight, Math.min(2.0, width * 0.55)]} color={color} />
        <Surface position={[width / 2 - sideDepth / 2 - 0.15, unitHeight / 2, 0]} size={[sideDepth, unitHeight, Math.min(2.0, width * 0.55)]} color={color} />
        <Surface position={[0, 0.44, 0]} size={[Math.min(1.6, width * 0.42), 0.82, 0.62]} materialId={config.lowerShutter} radius={0.04} />
        <Surface position={[0, 0.87, 0]} size={[Math.min(1.7, width * 0.44), 0.05, 0.7]} materialId={config.countertop} />
        <Surface position={[0, unitHeight - 0.1, -roomDepth / 2 + 0.55]} size={[width * 0.72, 0.04, 0.05]} color="#fff0d2" emissive="#ffd395" emissiveIntensity={1.4} />
        {[-1, 1].map((side) => (
          <Orb key={side} position={[side * width * 0.28, unitHeight - 0.32, -roomDepth / 2 + 0.5]} radius={0.12} color="#fff2d8" />
        ))}
      </group>
    )
  }

  return (
    <group>
      <Surface position={center} size={[width, unitHeight, depth]} color={color} />
      <ShelfInternals config={config} width={width} height={unitHeight} depth={depth} center={[center[0], 0, frontZ - 0.02]} />
      <Surface position={[0, unitHeight + 0.04, frontZ]} size={[width + 0.05, 0.05, depth + 0.05]} materialId={config.countertop} />

      {sliding ? (
        <group>
          <Surface position={[0, 0.06, frontZ + depth / 2 + 0.02]} size={[width, 0.05, 0.05]} color="#8c8579" metalness={0.75} />
          <Surface position={[0, unitHeight - 0.06, frontZ + depth / 2 + 0.02]} size={[width, 0.05, 0.05]} color="#8c8579" metalness={0.75} />
          {Array.from({ length: Math.min(3, doors) }, (_, index) => {
            const panelWidth = width / Math.min(3, doors)
            const x = -width / 2 + (index + 0.5) * panelWidth + (index % 2 === 0 ? -0.05 : 0.05)
            return (
              <group key={index}>
                <Surface
                  position={[x, unitHeight / 2, frontZ + depth / 2 + 0.035 + index * 0.012]}
                  size={[panelWidth - 0.02, unitHeight - 0.16, 0.03]}
                  color={config.wardrobe.mirror && index === 1 ? mirrorColor : config.wardrobe.glass ? glassColor : color}
                  metalness={config.wardrobe.mirror ? 0.72 : 0.05}
                  roughness={config.wardrobe.mirror ? 0.08 : 0.55}
                  transparent={config.wardrobe.glass && !config.wardrobe.mirror}
                  opacity={config.wardrobe.glass && !config.wardrobe.mirror ? 0.72 : 1}
                />
                <Handle position={[x + panelWidth * 0.32, unitHeight * 0.52, frontZ + depth / 2 + 0.075]} materialId={config.handle} length={0.22} />
              </group>
            )
          })}
        </group>
      ) : (
        Array.from({ length: doors }, (_, index) => {
          const panelWidth = width / doors
          const x = -width / 2 + (index + 0.5) * panelWidth
          return (
            <group key={index}>
              <Surface position={[x, unitHeight / 2, frontZ + depth / 2 + 0.025]} size={[panelWidth - 0.014, unitHeight - 0.12, 0.03]} materialId={config.wardrobeColor} />
              {config.wardrobe.glass && index % 2 === 0 && (
                <Surface position={[x, unitHeight * 0.62, frontZ + depth / 2 + 0.043]} size={[panelWidth * 0.62, unitHeight * 0.42, 0.012]} color={glassColor} metalness={0.25} roughness={0.12} transparent opacity={0.62} />
              )}
              {config.wardrobe.mirror && index === doors - 1 && (
                <Surface position={[x, unitHeight * 0.6, frontZ + depth / 2 + 0.045]} size={[panelWidth * 0.78, unitHeight * 0.56, 0.012]} color={mirrorColor} metalness={0.75} roughness={0.08} />
              )}
              <Handle position={[x + (index % 2 === 0 ? panelWidth * 0.32 : -panelWidth * 0.32), unitHeight * 0.52, frontZ + depth / 2 + 0.065]} materialId={config.handle} length={0.18} />
            </group>
          )
        })
      )}
    </group>
  )
}
