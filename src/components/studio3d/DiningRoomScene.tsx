import { Cylinder, Handle, Orb, Surface } from './primitives'
import type { StudioConfig } from '../../lib/studio/types'

const Chair = ({ position, rotation, color }: { position: [number, number, number]; rotation: [number, number, number]; color: string }) => (
  <group position={position} rotation={rotation}>
    <Surface position={[0, 0.46, 0]} size={[0.44, 0.06, 0.42]} color={color} roughness={0.9} radius={0.05} />
    <Surface position={[0, 0.72, -0.18]} size={[0.44, 0.5, 0.06]} color={color} roughness={0.9} radius={0.04} />
    {[-0.17, 0.17].map((x) => (
      <Surface key={x} position={[x, 0.22, 0]} size={[0.04, 0.44, 0.04]} color="#5b4b3b" />
    ))}
  </group>
)

const Pendant = ({ x, z, y, color }: { x: number; z: number; y: number; color: string }) => (
  <group position={[x, y, z]}>
    <Cylinder position={[0, 0.32, 0]} args={[0.008, 0.008, 0.64, 8]} color={color} metalness={0.85} />
    <Cylinder position={[0, 0, 0]} args={[0.16, 0.07, 0.13, 24]} color={color} metalness={0.8} roughness={0.28} />
    <Orb position={[0, -0.06, 0]} radius={0.055} color="#fff1d5" roughness={0.3} />
  </group>
)

export const DiningRoomScene = ({ config }: { config: StudioConfig }) => {
  const { width, length, height } = config.room
  const { tableMaterial, chairColor, seating, pendantFinish } = config.dining
  const tableLength = Math.min(length * 0.46, seating >= 6 ? 1.9 : 1.25)
  const tableWidth = Math.min(width * 0.36, 0.95)
  const classic = config.layout === 'classic-dining'
  const luxury = config.layout === 'classic-dining'
  const z = length * 0.05
  const seats = Math.min(8, Math.max(4, seating))
  const longSideSeats = Math.max(1, Math.floor((seats - 2) / 2))

  return (
    <group>
      <Surface position={[0, 0.022, z]} size={[Math.min(width * 0.78, 3.2), 0.025, Math.min(length * 0.72, 3.0)]} color={config.living.rugColor} roughness={0.96} />
      <group position={[0, 0, z]}>
        <Surface position={[0, 0.76, 0]} size={[tableLength, 0.07, tableWidth]} materialId={tableMaterial} radius={0.04} />
        <Surface position={[0, 0.39, 0]} size={[tableLength * 0.42, 0.72, tableWidth * 0.42]} color={classic ? '#6a4e38' : '#c8bfb2'} roughness={0.62} />
        <Surface position={[0, 0.08, 0]} size={[tableLength * 0.62, 0.05, tableWidth * 0.65]} color={classic ? '#6a4e38' : '#b3aa9d'} />
        {[-tableLength * 0.3, 0, tableLength * 0.3].map((x) => (
          <Cylinder key={x} position={[x, 0.82, 0]} args={[0.1, 0.1, 0.015, 24]} color="#f3efe7" roughness={0.2} />
        ))}
        <Cylinder position={[0, 0.85, 0]} args={[0.06, 0.06, 0.16, 24]} color={pendantFinish === 'Black Profile' ? '#1d1d1c' : '#b99651'} metalness={0.8} />
      </group>

      <Chair position={[0, 0, -tableWidth / 2 - 0.3]} rotation={[0, 0, 0]} color={chairColor} />
      <Chair position={[0, 0, tableWidth / 2 + 0.3]} rotation={[0, Math.PI, 0]} color={chairColor} />
      {Array.from({ length: longSideSeats }, (_, index) => {
        const x = -tableLength / 2 + (index + 1) * (tableLength / (longSideSeats + 1))
        return (
          <group key={index}>
            <Chair position={[x, 0, -tableWidth / 2 - 0.12]} rotation={[0, Math.PI / 2, 0]} color={chairColor} />
            <Chair position={[x, 0, tableWidth / 2 + 0.12]} rotation={[0, -Math.PI / 2, 0]} color={chairColor} />
          </group>
        )
      })}

      <group position={[0, 0, -length / 2 + 0.16]}>
        <Surface position={[0, 0.92, 0]} size={[Math.min(width - 0.8, 2.6), 1.76, 0.34]} materialId={tableMaterial} radius={0.03} />
        {[-1, 1].map((side) => (
          <group key={side}>
            <Surface position={[side * 0.62, 1.32, 0.2]} size={[0.92, 0.62, 0.025]} color="#e4dfd5" metalness={0.12} roughness={0.45} transparent opacity={0.68} />
            <Handle position={[side * 0.18, 0.92, 0.22]} materialId={config.handle} length={0.18} />
          </group>
        ))}
        <Surface position={[0, 1.86, 0.2]} size={[Math.min(width - 0.9, 2.4), 0.03, 0.05]} color="#fff1d5" emissive="#ffd395" emissiveIntensity={1.2} />
      </group>

      {Array.from({ length: Math.min(3, luxury ? 3 : 2) }, (_, index) => (
        <Pendant key={index} x={(index - (luxury ? 1 : 0.5)) * 0.6} z={z} y={Math.min(height - 0.4, 2.1)} color={pendantFinish === 'Black Profile' ? '#1d1d1c' : '#b99651'} />
      ))}
    </group>
  )
}
