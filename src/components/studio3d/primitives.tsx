import { RoundedBox } from '@react-three/drei'
import { getStudioTexture } from '../../lib/studio/textures'
import { resolveMaterial, type Vec3 } from './materialUtils'

const StudioMaterial = ({
  materialId,
  color,
  roughness,
  metalness,
  repeat = 2,
  transparent,
  opacity,
  emissive,
  emissiveIntensity,
}: {
  materialId?: string
  color?: string
  roughness?: number
  metalness?: number
  repeat?: number
  transparent?: boolean
  opacity?: number
  emissive?: string
  emissiveIntensity?: number
}) => {
  const option = materialId ? resolveMaterial(materialId) : undefined
  const baseColor = color ?? option?.color ?? '#d8d1c5'
  const textureKind = option?.texture
  const map = getStudioTexture(textureKind, option?.accent ?? '#8c857a', repeat)
  return (
    <meshStandardMaterial
      color={baseColor}
      map={map}
      roughness={roughness ?? option?.roughness ?? 0.7}
      metalness={metalness ?? option?.metalness ?? 0.02}
      transparent={transparent}
      opacity={opacity}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
      side={transparent ? 2 : 0}
    />
  )
}

type SurfaceProps = {
  position: Vec3
  size: Vec3
  rotation?: Vec3
  materialId?: string
  color?: string
  roughness?: number
  metalness?: number
  repeat?: number
  transparent?: boolean
  opacity?: number
  emissive?: string
  emissiveIntensity?: number
  castShadow?: boolean
  receiveShadow?: boolean
  radius?: number
}

export const Surface = ({
  position,
  size,
  rotation,
  materialId,
  color,
  roughness,
  metalness,
  repeat,
  transparent,
  opacity,
  emissive,
  emissiveIntensity,
  castShadow = true,
  receiveShadow = true,
  radius = 0,
}: SurfaceProps) => {
  const material = (
    <StudioMaterial
      materialId={materialId}
      color={color}
      roughness={roughness}
      metalness={metalness}
      repeat={repeat}
      transparent={transparent}
      opacity={opacity}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
    />
  )
  if (radius > 0) {
    return (
      <RoundedBox
        args={size}
        radius={Math.min(radius, Math.min(...size) / 3)}
        smoothness={3}
        position={position}
        rotation={rotation}
        castShadow={castShadow}
        receiveShadow={receiveShadow}
      >
        {material}
      </RoundedBox>
    )
  }
  return (
    <mesh position={position} rotation={rotation} castShadow={castShadow} receiveShadow={receiveShadow}>
      <boxGeometry args={size} />
      {material}
    </mesh>
  )
}

export const Cylinder = ({
  position,
  args,
  color = '#b99651',
  roughness = 0.3,
  metalness = 0.65,
  rotation,
}: {
  position: Vec3
  args: [number, number, number, number?]
  color?: string
  roughness?: number
  metalness?: number
  rotation?: Vec3
}) => (
  <mesh position={position} rotation={rotation} castShadow receiveShadow>
    <cylinderGeometry args={args} />
    <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
  </mesh>
)

export const Orb = ({ position, radius, color, roughness = 0.7, scale = [1, 1, 1], emissive, emissiveIntensity }: { position: Vec3; radius: number; color: string; roughness?: number; scale?: Vec3; emissive?: string; emissiveIntensity?: number }) => (
  <mesh position={position} scale={scale} castShadow receiveShadow>
    <sphereGeometry args={[radius, 20, 16]} />
    <meshStandardMaterial color={color} roughness={roughness} emissive={emissive} emissiveIntensity={emissiveIntensity} />
  </mesh>
)

export const Handle = ({
  position,
  rotation = [0, 0, 0],
  materialId,
  length = 0.18,
}: {
  position: Vec3
  rotation?: Vec3
  materialId: string
  length?: number
}) => {
  if (materialId === 'handleless') return null
  const color = resolveMaterial(materialId).color
  return (
    <group position={position} rotation={rotation}>
      <Cylinder position={[0, 0, 0]} args={[0.008, 0.008, length, 8]} color={color} metalness={0.9} roughness={0.24} rotation={[0, 0, Math.PI / 2]} />
      <Cylinder position={[-length / 2, -0.018, 0]} args={[0.008, 0.008, 0.036, 8]} color={color} metalness={0.9} roughness={0.24} />
      <Cylinder position={[length / 2, -0.018, 0]} args={[0.008, 0.008, 0.036, 8]} color={color} metalness={0.9} roughness={0.24} />
    </group>
  )
}
