import { Cylinder, Handle, Orb, Surface } from './primitives'
import { resolveColor, resolveMaterial } from './materialUtils'
import type { StudioConfig } from '../../lib/studio/types'

const headboardColors: Record<string, string> = {
  'Upholstered Fabric': '#b6a38d',
  'Walnut Veneer': '#6d4830',
  'Oak Slats': '#c9a77b',
  Leather: '#7d5844',
  'Fluted Panel': '#d3c5b2',
}

const BedsideLamp = ({ position, shade }: { position: [number, number, number]; shade: string }) => (
  <group position={position}>
    <Cylinder position={[0, 0.25, 0]} args={[0.035, 0.045, 0.5, 12]} color="#6d6256" metalness={0.65} />
    <Cylinder position={[0, 0.56, 0]} args={[0.16, 0.12, 0.16, 18]} color={shade} metalness={0} roughness={0.8} />
    <Orb position={[0, 0.53, 0]} radius={0.05} color="#fff0cf" />
  </group>
)

export const BedroomScene = ({ config }: { config: StudioConfig }) => {
  const { width, length, height } = config.room
  const luxury = config.layout === 'luxury-bedroom'
  const minimal = config.layout === 'minimal-bedroom'
  const bedWidth = luxury ? 1.9 : minimal ? 1.45 : 1.65
  const bedDepth = luxury ? 2.15 : 2.0
  const bedZ = -length / 2 + bedDepth / 2 + 0.24
  const bedColor = resolveColor(config.bedColor)
  const headboard = headboardColors[config.headboardMaterial] ?? '#b6a38d'
  const wardrobeColor = resolveMaterial(config.wardrobeColor).color
  const curtain = resolveColor(config.curtainColor)

  return (
    <group>
      <Surface position={[0, 0.18, bedZ]} size={[bedWidth + 0.16, 0.34, bedDepth + 0.14]} color="#6f5842" roughness={0.55} radius={0.05} />
      <Surface position={[0, 0.48, bedZ]} size={[bedWidth, 0.24, bedDepth]} color="#f1ece3" roughness={0.9} radius={0.06} />
      <Surface position={[0, 0.62, bedZ + bedDepth * 0.22]} size={[bedWidth - 0.08, 0.06, bedDepth * 0.5]} color={bedColor} roughness={0.95} radius={0.03} />
      {[-1, 1].map((side) => (
        <Surface key={side} position={[side * bedWidth * 0.25, 0.68, bedZ - bedDepth * 0.3]} size={[bedWidth * 0.38, 0.14, 0.36]} color="#f7f3ec" roughness={0.95} radius={0.05} />
      ))}
      <Surface position={[0, 0.72, -length / 2 + 0.14]} size={[bedWidth + (luxury ? 0.65 : 0.25), luxury ? 1.35 : 1.05, 0.14]} materialId={config.headboardMaterial === 'Walnut Veneer' ? 'walnut-laminate' : config.headboardMaterial === 'Oak Slats' ? 'light-oak' : undefined} color={headboard} roughness={0.82} radius={0.05} />
      {config.headboardMaterial === 'Fluted Panel' &&
        Array.from({ length: 12 }, (_, index) => (
          <Surface key={index} position={[-bedWidth / 2 + (index + 0.5) * (bedWidth / 12), 0.72, -length / 2 + 0.23]} size={[0.035, 1.15, 0.035]} color="#b8a88f" />
        ))}
      {(luxury || minimal) && (
        <Surface position={[0, 0.01, bedZ + bedDepth / 2 + 0.32]} size={[bedWidth * 0.75, 0.03, 0.5]} color={luxury ? '#8c6b4d' : '#d3c8b8'} roughness={0.85} />
      )}

      {[-1, 1].map((side) => {
        const x = side * (bedWidth / 2 + 0.38)
        return (
          <group key={side}>
            <Surface position={[x, 0.27, bedZ - bedDepth * 0.32]} size={[0.42, 0.5, 0.42]} materialId={config.flooring} color={minimal ? '#e2d8c8' : undefined} radius={0.04} />
            <Surface position={[x, 0.54, bedZ - bedDepth * 0.32]} size={[0.44, 0.04, 0.44]} color="#e6ded1" />
            <BedsideLamp position={[x, 0.56, bedZ - bedDepth * 0.32]} shade={curtain} />
          </group>
        )
      })}

      <group position={[-width / 2 + 0.36, 0, 0]}>
        <Surface position={[0, config.room.height * 0.44, 0]} size={[0.62, config.room.height * 0.86, Math.min(2.2, length * 0.7)]} color={wardrobeColor} roughness={0.62} />
        {Array.from({ length: 4 }, (_, index) => (
          <Surface key={index} position={[0.33, config.room.height * 0.44, -Math.min(2.2, length * 0.7) / 2 + (index + 0.5) * (Math.min(2.2, length * 0.7) / 4)]} rotation={[0, Math.PI / 2, 0]} size={[0.47, config.room.height * 0.82, 0.018]} color={wardrobeColor} />
        ))}
        <Handle position={[0.38, config.room.height * 0.52, 0]} materialId={config.handle} length={0.2} rotation={[0, Math.PI / 2, 0]} />
      </group>

      <group position={[width / 2 - 0.55, 0, -length * 0.05]}>
        <Surface position={[0, 0.38, 0]} size={[0.78, 0.06, 0.42]} materialId={config.headboardMaterial === 'Walnut Veneer' ? 'walnut-laminate' : 'light-oak'} radius={0.03} />
        {[-0.32, 0.32].map((x) => (
          <Surface key={x} position={[x, 0.19, 0]} size={[0.04, 0.36, 0.38]} color="#5b4d3d" />
        ))}
        <Surface position={[0, 1.05, -0.16]} size={[0.52, 0.72, 0.035]} color="#dce5e7" metalness={0.35} roughness={0.12} transparent opacity={0.72} />
        <Surface position={[0, 0.44, 0.1]} size={[0.2, 0.12, 0.14]} color={curtain} roughness={0.8} />
      </group>

      {[-0.78, 0.78].map((offset) => (
        <group key={offset}>
          {Array.from({ length: 4 }, (_, index) => (
            <Surface key={index} position={[width / 2 - 0.12, height * 0.44, length * 0.22 + offset + (index - 1.5) * 0.11]} size={[0.055, height * 0.78, 0.1]} color={curtain} roughness={0.95} />
          ))}
        </group>
      ))}

      {luxury && (
        <>
          <Surface position={[0, height - 0.12, -length / 2 + 0.8]} size={[1.6, 0.05, 0.06]} color="#fff1d6" emissive="#ffd18b" emissiveIntensity={1.6} />
          <Orb position={[0, height - 0.42, length * 0.15]} radius={0.18} color="#fff2d8" roughness={0.35} />
        </>
      )}
    </group>
  )
}
