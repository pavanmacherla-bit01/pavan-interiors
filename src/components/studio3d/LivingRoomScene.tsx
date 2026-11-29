import { Cylinder, Handle, Orb, Surface } from './primitives'
import { resolveMaterial } from './materialUtils'
import type { StudioConfig } from '../../lib/studio/types'

const Armchair = ({ position, rotation, color }: { position: [number, number, number]; rotation: [number, number, number]; color: string }) => (
  <group position={position} rotation={rotation}>
    <Surface position={[0, 0.24, 0]} size={[0.58, 0.34, 0.58]} color={color} roughness={0.92} radius={0.08} />
    <Surface position={[0, 0.48, -0.24]} size={[0.58, 0.58, 0.12]} color={color} roughness={0.92} radius={0.06} />
    {[-0.28, 0.28].map((x) => (
      <Surface key={x} position={[x, 0.36, 0]} size={[0.08, 0.18, 0.56]} color={color} roughness={0.92} radius={0.04} />
    ))}
  </group>
)

export const LivingRoomScene = ({ config }: { config: StudioConfig }) => {
  const { width, length, height } = config.room
  const luxury = config.layout === 'luxury-living'
  const compact = config.layout === 'compact-living'
  const { sofaColor, accentColor, rugColor, tableMaterial } = config.living
  const rugWidth = Math.min(width * 0.65, luxury ? 3.0 : 2.4)
  const rugDepth = Math.min(length * 0.5, luxury ? 2.2 : 1.6)
  const tableColor = resolveMaterial(tableMaterial).color

  return (
    <group>
      <Surface position={[0, 0.022, 0.2]} size={[rugWidth, 0.03, rugDepth]} color={rugColor} roughness={0.96} />
      <Surface position={[0, 0.04, 0.2]} size={[rugWidth - 0.16, 0.008, rugDepth - 0.16]} color={accentColor} roughness={0.96} />

      <group position={[0, 0, -length / 2 + 0.5]}>
        <Surface position={[0, 0.28, 0]} size={[Math.min(width - 1.2, luxury ? 2.8 : 2.2), 0.42, 0.78]} color={sofaColor} roughness={0.94} radius={0.09} />
        <Surface position={[0, 0.58, -0.32]} size={[Math.min(width - 1.2, luxury ? 2.8 : 2.2), 0.66, 0.18]} color={sofaColor} roughness={0.94} radius={0.07} />
        {[-1, 0, 1].map((index) => (
          <Surface key={index} position={[index * 0.62, 0.5, 0.03]} size={[0.52, 0.14, 0.48]} color={index === 0 ? accentColor : '#e7dfd2'} roughness={0.94} radius={0.05} />
        ))}
        {[-1, 1].map((side) => (
          <Surface key={side} position={[side * (Math.min(width - 1.2, luxury ? 2.8 : 2.2) / 2 + 0.04), 0.42, 0]} size={[0.12, 0.58, 0.82]} color={sofaColor} roughness={0.94} radius={0.06} />
        ))}
      </group>

      <group position={[0, 0, 0.25]}>
        <Surface position={[0, 0.38, 0]} size={[1.12, 0.06, 0.62]} materialId={tableMaterial} radius={0.05} />
        {[-0.46, 0.46].map((x) => (
          <Surface key={x} position={[x, 0.19, 0]} size={[0.06, 0.36, 0.52]} color={luxury ? '#b99651' : tableColor} />
        ))}
        <Orb position={[-0.2, 0.48, 0]} radius={0.09} color="#d8cbbb" />
        <Cylinder position={[0.22, 0.46, 0.05]} args={[0.12, 0.12, 0.08, 24]} color="#f1eee8" roughness={0.25} />
      </group>

      {!compact && (
        <>
          <Armchair position={[-width / 2 + 0.62, 0, length * 0.12]} rotation={[0, Math.PI / 2, 0]} color={accentColor} />
          <Armchair position={[width / 2 - 0.62, 0, length * 0.12]} rotation={[0, -Math.PI / 2, 0]} color={accentColor} />
        </>
      )}

      <group position={[0, 0, -length / 2 + 0.09]}>
        <Surface position={[0, 0.72, 0]} size={[Math.min(width - 0.8, 2.6), 1.3, 0.12]} color="#ded5c7" roughness={0.72} />
        <Surface position={[0, 0.72, 0.07]} size={[Math.min(width - 1.2, 2.2), 0.82, 0.03]} color="#263744" emissive="#142a3d" emissiveIntensity={0.3} metalness={0.2} roughness={0.12} />
        <Surface position={[0, 0.22, 0.3]} size={[Math.min(width - 0.8, 2.4), 0.36, 0.42]} materialId={tableMaterial} radius={0.03} />
        {[-0.6, 0, 0.6].map((x) => (
          <Handle key={x} position={[x, 0.28, 0.52]} materialId={config.handle} length={0.16} />
        ))}
      </group>

      {[-1, 1].map((side) => (
        <group key={side}>
          {Array.from({ length: 4 }, (_, index) => (
            <Surface key={index} position={[side * (width / 2 - 0.1), height * 0.46, length * 0.26 + (index - 1.5) * 0.1]} size={[0.05, height * 0.76, 0.09]} color={config.curtainColor} roughness={0.95} />
          ))}
        </group>
      ))}

      {luxury && (
        <>
          <Orb position={[0, height - 0.42, 0.2]} radius={0.22} color="#fff2d8" roughness={0.35} />
          <Surface position={[0, height - 0.12, -length / 2 + 0.72]} size={[2.6, 0.035, 0.05]} color="#fff1d5" emissive="#ffd395" emissiveIntensity={1.4} />
        </>
      )}
    </group>
  )
}
