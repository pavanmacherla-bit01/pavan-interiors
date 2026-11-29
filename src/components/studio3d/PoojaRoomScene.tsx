import { Cylinder, Handle, Orb, Surface } from './primitives'
import { resolveMaterial } from './materialUtils'
import type { StudioConfig } from '../../lib/studio/types'

export const PoojaRoomScene = ({ config }: { config: StudioConfig }) => {
  const { width, height, length } = config.room
  const { mandirMaterial, backlightColor, doors, decorative } = config.pooja
  const materialColor = resolveMaterial(mandirMaterial).color
  const niche = config.layout === 'niche-pooja'
  const open = config.layout === 'open-pooja'
  const cabinet = config.layout === 'cabinet-pooja'
  const unitWidth = Math.min(width - 0.5, open ? 1.3 : niche ? 1.5 : 1.7)
  const unitHeight = Math.min(height - 0.4, 2.2)
  const z = -length / 2 + 0.12

  return (
    <group>
      <Surface position={[0, 0.16, z + 0.38]} size={[unitWidth + 0.18, 0.3, 0.74]} materialId={mandirMaterial} radius={0.04} />
      <Surface position={[0, 0.33, z + 0.38]} size={[unitWidth + 0.24, 0.055, 0.82]} materialId="statuario-marble" />
      <Surface position={[0, unitHeight / 2 + 0.16, z]} size={[unitWidth, unitHeight, 0.14]} color={materialColor} roughness={0.62} />

      {niche && (
        <>
          <Surface position={[0, 1.12, z + 0.09]} size={[unitWidth * 0.72, 1.22, 0.04]} color="#f0e7d8" roughness={0.85} />
          <Cylinder position={[0, 1.62, z + 0.12]} args={[unitWidth * 0.36, unitWidth * 0.36, 0.04, 28]} rotation={[Math.PI / 2, 0, 0]} color="#f0e7d8" roughness={0.85} />
        </>
      )}

      {!niche && (
        <Surface position={[0, 1.12, z + 0.09]} size={[unitWidth * 0.74, 1.28, 0.04]} color="#d9c8a9" roughness={0.8} />
      )}

      <Surface position={[0, 1.88, z + 0.12]} size={[unitWidth * 0.8, 0.025, 0.04]} color={backlightColor} emissive={backlightColor} emissiveIntensity={2.2} />
      <Surface position={[-unitWidth * 0.38, 1.12, z + 0.12]} size={[0.02, 1.3, 0.03]} color={backlightColor} emissive={backlightColor} emissiveIntensity={1.8} />
      <Surface position={[unitWidth * 0.38, 1.12, z + 0.12]} size={[0.02, 1.3, 0.03]} color={backlightColor} emissive={backlightColor} emissiveIntensity={1.8} />

      <group position={[0, 0.46, z + 0.4]}>
        <Cylinder position={[-0.24, 0.06, 0]} args={[0.14, 0.1, 0.05, 28]} color="#b99651" metalness={0.82} roughness={0.24} />
        <Orb position={[-0.24, 0.16, 0]} radius={0.09} color="#f2d9a2" roughness={0.3} />
        <Cylinder position={[0.16, 0.05, 0]} args={[0.12, 0.09, 0.05, 28]} color="#c58b4d" roughness={0.62} />
        <Cylinder position={[0.16, 0.16, 0]} args={[0.01, 0.01, 0.16, 8]} color="#fff0cf" roughness={0.4} />
        <Orb position={[0.16, 0.25, 0]} radius={0.035} color="#ffcf72" emissive="#ffb54a" emissiveIntensity={2.8} />
      </group>

      {decorative && (
        <>
          {[-1, 1].map((side) => (
            <Orb key={side} position={[side * unitWidth * 0.32, 1.28, z + 0.22]} radius={0.11} color="#d7b77d" roughness={0.62} />
          ))}
          <Surface position={[0, 0.48, z + 0.58]} size={[unitWidth * 0.5, 0.025, 0.18]} color="#b99651" metalness={0.75} roughness={0.3} />
        </>
      )}

      {cabinet && Array.from({ length: Math.min(4, Math.max(0, doors)) }, (_, index) => {
        const panelWidth = unitWidth / Math.max(1, doors)
        const x = -unitWidth / 2 + (index + 0.5) * panelWidth
        return (
          <group key={index}>
            <Surface position={[x, 0.92, z + 0.16]} size={[panelWidth - 0.02, 1.2, 0.035]} materialId={mandirMaterial} />
            <Handle position={[x + panelWidth * 0.3, 0.94, z + 0.2]} materialId={config.handle} length={0.16} />
          </group>
        )
      })}

      <Surface position={[0, 0.02, z + 1.0]} size={[Math.min(width * 0.6, 1.4), 0.03, 0.7]} color="#d8cbbb" roughness={0.96} />
    </group>
  )
}
