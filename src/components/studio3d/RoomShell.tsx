import { Surface } from './primitives'
import { resolveColor, resolveMaterial, type Vec3 } from './materialUtils'
import type { StudioConfig } from '../../lib/studio/types'

const pair = (value: number) => [value, value] as const

export const RoomShell = ({
  config,
  showCeilingDetail = true,
}: {
  config: StudioConfig
  showCeilingDetail?: boolean
}) => {
  const { width, length: depth, height } = config.room
  const wall = resolveColor(config.wallPaint)
  const floor = resolveMaterial(config.flooring)
  const accent = '#f0eadf'

  return (
    <group>
      <Surface position={[0, -0.035, 0]} size={[width, 0.07, depth]} materialId={config.flooring} roughness={floor.roughness} />
      <Surface position={[0, height / 2, -depth / 2]} size={[width, height, 0.06]} color={wall} roughness={0.92} receiveShadow />
      <Surface position={[-width / 2, height / 2, 0]} size={[0.06, height, depth]} color={wall} roughness={0.92} receiveShadow />
      <Surface position={[width / 2, height / 2, depth * 0.25]} size={[0.06, height, depth * 0.5]} color={wall} roughness={0.92} receiveShadow />

      <Surface position={[0, 0.06, -depth / 2 + 0.05]} size={[width, 0.12, 0.06]} color={accent} />
      <Surface position={[-width / 2 + 0.05, 0.06, 0]} size={[0.06, 0.12, depth]} color={accent} />

      {showCeilingDetail && (
        <group>
          <Surface position={[0, height - 0.035, -depth / 2 + 0.22]} size={[width, 0.07, 0.44]} color="#f4f0e8" roughness={0.9} />
          <Surface position={[-width / 2 + 0.22, height - 0.035, 0]} size={[0.44, 0.07, depth]} color="#f4f0e8" roughness={0.9} />
          <Surface position={[0, height - 0.035, depth / 2 - 0.22]} size={[width, 0.07, 0.44]} color="#f4f0e8" roughness={0.9} />
          <Surface
            position={[0, height - 0.09, -depth / 2 + 0.47]}
            size={[width * 0.82, 0.025, 0.035]}
            color="#fff8ea"
            emissive="#ffd8a0"
            emissiveIntensity={1.3}
          />
          <Surface
            position={[-width / 2 + 0.47, height - 0.09, 0]}
            size={[0.035, 0.025, depth * 0.82]}
            color="#fff8ea"
            emissive="#ffd8a0"
            emissiveIntensity={1.3}
          />
        </group>
      )}

      <WindowOnRight width={width} depth={depth} height={height} />
      <DoorOnRight width={width} depth={depth} height={height} />
    </group>
  )
}

const WindowOnRight = ({ width, depth, height }: { width: number; depth: number; height: number }) => {
  const x = width / 2 - 0.075
  const z = depth * 0.22
  const y = Math.min(height - 0.95, 1.75)
  const frameColor = '#e9e4da'
  const frame: Vec3 = [x, y, z]
  return (
    <group>
      <Surface position={frame} rotation={[0, Math.PI / 2, 0]} size={[1.3, 0.95, 0.045]} color="#b9d2dd" roughness={0.1} metalness={0.05} transparent opacity={0.42} castShadow={false} />
      {pair(0.68).map((offset) => (
        <Surface key={`h-${offset}`} position={[x, y + (offset > 0 ? 0.48 : -0.48), z]} rotation={[0, Math.PI / 2, 0]} size={[1.38, 0.055, 0.07]} color={frameColor} />
      ))}
      {[-0.68, 0.68].map((offset) => (
        <Surface key={`v-${offset}`} position={[x, y, z + offset]} rotation={[0, Math.PI / 2, 0]} size={[0.055, 1.02, 0.07]} color={frameColor} />
      ))}
      <Surface position={frame} rotation={[0, Math.PI / 2, 0]} size={[0.035, 0.95, 0.055]} color={frameColor} />
      <Surface position={[x - 0.05, y - 0.55, z]} size={[0.12, 0.05, 1.42]} color="#d8cfbf" />
    </group>
  )
}

const DoorOnRight = ({ width, depth, height }: { width: number; depth: number; height: number }) => {
  const x = width / 2 - 0.085
  const z = depth / 2 - 0.48
  const doorHeight = Math.min(2.1, height - 0.2)
  return (
    <group>
      <Surface position={[x, doorHeight / 2, z]} rotation={[0, Math.PI / 2, 0]} size={[0.86, doorHeight, 0.055]} color="#b9946b" roughness={0.5} />
      <Surface position={[x - 0.04, doorHeight - 0.02, z]} rotation={[0, Math.PI / 2, 0]} size={[0.94, 0.06, 0.08]} color="#e9e2d6" />
      <Surface position={[x - 0.04, 0.03, z]} rotation={[0, Math.PI / 2, 0]} size={[0.94, 0.06, 0.08]} color="#e9e2d6" />
      <Surface position={[x - 0.09, 1.02, z + 0.32]} size={[0.05, 0.04, 0.16]} color="#b99651" metalness={0.8} roughness={0.25} />
    </group>
  )
}
