import { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { RoomConfig, StudioRoom } from '../../lib/types'

export type ViewPreset = 'Perspective' | 'Front' | 'Side' | 'Top'

type Vec3 = [number, number, number]

const Panel = ({
  position,
  args,
  color,
  roughness = 0.78,
  metalness = 0.04,
  rotation = [0, 0, 0],
  emissive,
  emissiveIntensity = 0,
  transparent = false,
  opacity = 1,
}: {
  position: Vec3
  args: Vec3
  color: string
  roughness?: number
  metalness?: number
  rotation?: Vec3
  emissive?: string
  emissiveIntensity?: number
  transparent?: boolean
  opacity?: number
}) => (
  <mesh position={position} rotation={rotation} castShadow receiveShadow>
    <boxGeometry args={args} />
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
      transparent={transparent}
      opacity={opacity}
    />
  </mesh>
)

const Cylinder = ({
  position,
  args,
  color,
  rotation = [0, 0, 0],
  roughness = 0.7,
  metalness = 0.05,
}: {
  position: Vec3
  args: [number, number, number, number?]
  color: string
  rotation?: Vec3
  roughness?: number
  metalness?: number
}) => (
  <mesh position={position} rotation={rotation} castShadow receiveShadow>
    <cylinderGeometry args={args} />
    <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
  </mesh>
)

const Sphere = ({ position, radius, color }: { position: Vec3; radius: number; color: string }) => (
  <mesh position={position} castShadow>
    <sphereGeometry args={[radius, 16, 16]} />
    <meshStandardMaterial color={color} roughness={0.8} />
  </mesh>
)

const materialColors: Record<RoomConfig['furnitureMaterial'], string> = {
  'Natural Wood': '#b98a5b',
  Walnut: '#6f4a31',
  Fabric: '#8f8a80',
  Metal: '#9a9a96',
}

const counterColors: Record<RoomConfig['countertop'], string> = {
  Quartz: '#eee9e1',
  Granite: '#4a4946',
  Marble: '#f3efe8',
  Wood: '#8a603c',
}

const tileColors: Record<RoomConfig['tile'], string> = {
  Ceramic: '#e6e0d6',
  Vitrified: '#d8d5ce',
  Marble: '#f0ece5',
  Mosaic: '#9c9a92',
}

const lightSettings: Record<RoomConfig['lighting'], { color: string; ambient: number; sun: number; cove: string }> = {
  Warm: { color: '#ffd9a0', ambient: 0.85, sun: 1.25, cove: '#ffca7a' },
  Neutral: { color: '#fff4e6', ambient: 1.05, sun: 1.35, cove: '#ffe7bd' },
  Cool: { color: '#dbe9ff', ambient: 1.1, sun: 1.45, cove: '#cfe3ff' },
  Ambient: { color: '#ffffff', ambient: 1.25, sun: 0.9, cove: '#fff4dc' },
}

const CameraController = ({ view, distance }: { view: ViewPreset; distance: number }) => {
  const camera = useThree((state) => state.camera)

  useEffect(() => {
    const positions: Record<ViewPreset, Vec3> = {
      Perspective: [distance * 1.25, distance * 0.85, distance * 1.35],
      Front: [0, distance * 0.7, distance * 1.65],
      Side: [distance * 1.65, distance * 0.75, 0.01],
      Top: [0.01, distance * 1.75, 0.8],
    }
    camera.position.set(...positions[view])
    camera.lookAt(0, 1, 0)
    camera.updateProjectionMatrix()
  }, [camera, view, distance])

  return null
}

const BaseRoom = ({
  width,
  depth,
  height,
  config,
  showCeiling,
}: {
  width: number
  depth: number
  height: number
  config: RoomConfig
  showCeiling: boolean
}) => {
  const lights = lightSettings[config.lighting]
  const floorTone = config.tile !== undefined ? tileColors[config.tile] : config.floorColor

  return (
    <group>
      <Panel position={[0, -0.04, 0]} args={[width, 0.08, depth]} color={config.floorColor} roughness={0.85} />
      <Panel position={[0, height / 2, -depth / 2]} args={[width, height, 0.08]} color={config.wallColor} />
      <Panel position={[-width / 2, height / 2, 0]} args={[0.08, height, depth]} color={config.wallColor} />
      {showCeiling && (
        <Panel position={[0, height, 0]} args={[width, 0.06, depth]} color="#f3efe8" roughness={0.9} />
      )}
      <Panel
        position={[0, height - 0.08, -depth / 2 + 0.06]}
        args={[width * 0.96, 0.04, 0.05]}
        color="#f6f3ed"
        emissive={lights.cove}
        emissiveIntensity={1.8}
      />
      <Panel
        position={[-width / 2 + 0.06, height - 0.08, 0]}
        args={[0.05, 0.04, depth * 0.96]}
        color="#f6f3ed"
        emissive={lights.cove}
        emissiveIntensity={1.8}
      />
      <Panel position={[0, 0.16, depth / 2 - 0.12]} args={[width, 0.32, 0.05]} color={floorTone} roughness={0.6} />
    </group>
  )
}

const LivingFurniture = ({ width, depth, config }: { width: number; depth: number; config: RoomConfig }) => {
  const wood = materialColors[config.furnitureMaterial]
  const backZ = -depth / 2 + 0.62

  return (
    <group>
      <Panel position={[0, 0.01, 0.2]} args={[width * 0.7, 0.02, depth * 0.6]} color="#cfc4b2" roughness={0.95} />
      <Panel position={[0, 0.28, backZ]} args={[1.85, 0.36, 0.72]} color={config.sofaColor} />
      <Panel position={[0, 0.62, backZ - 0.3]} args={[1.85, 0.72, 0.14]} color={config.sofaColor} />
      <Panel position={[-0.94, 0.48, backZ]} args={[0.13, 0.5, 0.72]} color={config.sofaColor} />
      <Panel position={[0.94, 0.48, backZ]} args={[0.13, 0.5, 0.72]} color={config.sofaColor} />
      <Panel position={[-0.45, 0.55, backZ + 0.1]} args={[0.55, 0.12, 0.5]} color="#e5dccb" />
      <Panel position={[0.45, 0.55, backZ + 0.1]} args={[0.55, 0.12, 0.5]} color="#e5dccb" />
      <Panel position={[0, 0.2, 0.1]} args={[0.95, 0.08, 0.55]} color={wood} roughness={0.45} />
      {[-0.36, 0.36].map((x) => (
        <Cylinder key={x} position={[x, 0.1, 0.1]} args={[0.035, 0.035, 0.2, 8]} color={wood} />
      ))}
      <Panel position={[-width / 2 + 0.18, 0.45, 0.1]} args={[0.28, 0.9, 1.5]} color={config.cabinetColor} />
      <Panel position={[-width / 2 + 0.35, 1.15, 0.1]} args={[0.05, 0.5, 1.1]} color="#171614" />
      <Panel position={[-width / 2 + 0.3, 0.02, -depth / 2 + 0.25]} args={[0.18, 0.7, 0.18]} color={config.curtainColor} />
      <Panel position={[-width / 2 + 0.3, 0.02, depth / 2 - 0.25]} args={[0.18, 0.7, 0.18]} color={config.curtainColor} />
      <Cylinder position={[width / 2 - 0.35, 0.22, -depth / 2 + 0.4]} args={[0.18, 0.14, 0.44, 10]} color="#9a7954" />
      <Sphere position={[width / 2 - 0.35, 0.72, -depth / 2 + 0.4]} radius={0.33} color="#5d7351" />
    </group>
  )
}

const BedroomFurniture = ({ width, depth, height, config }: { width: number; depth: number; height: number; config: RoomConfig }) => {
  const wood = materialColors[config.furnitureMaterial]
  const bedZ = -depth / 2 + 1.0

  return (
    <group>
      <Panel position={[0, 0.01, 0.4]} args={[width * 0.65, 0.02, depth * 0.45]} color="#d5c9b6" roughness={0.95} />
      <Panel position={[0, 0.22, bedZ]} args={[1.55, 0.42, 2.0]} color={wood} />
      <Panel position={[0, 0.48, bedZ]} args={[1.5, 0.2, 1.95]} color={config.theme === 'Heritage' ? '#c9b59b' : '#f1ece3'} />
      <Panel position={[0, 0.75, -depth / 2 + 0.12]} args={[1.75, 1.15, 0.12]} color={config.wardrobeColor} />
      {[-0.38, 0.38].map((x) => (
        <Panel key={x} position={[x, 0.63, bedZ - 0.65]} args={[0.55, 0.14, 0.34]} color="#f7f4ee" />
      ))}
      <Panel position={[0, 0.62, bedZ + 0.55]} args={[1.45, 0.06, 0.55]} color={config.sofaColor} />
      {[-1.05, 1.05].map((x) => (
        <group key={x}>
          <Panel position={[x, 0.27, bedZ - 0.55]} args={[0.38, 0.5, 0.38]} color={wood} />
          <Sphere position={[x, 0.72, bedZ - 0.55]} radius={0.14} color={lightSettings[config.lighting].cove} />
        </group>
      ))}
      <Panel position={[-width / 2 + 0.2, height * 0.38, 0]} args={[0.32, height * 0.72, depth * 0.65]} color={config.wardrobeColor} />
      <Panel position={[-width / 2 + 0.38, height * 0.38, 0]} args={[0.02, height * 0.7, depth * 0.6]} color="#d8cbb6" />
      <Panel position={[-width / 2 + 0.28, 0.02, -depth / 2 + 0.3]} args={[0.16, height * 0.78, 0.16]} color={config.curtainColor} />
      <Panel position={[-width / 2 + 0.28, 0.02, depth / 2 - 0.3]} args={[0.16, height * 0.78, 0.16]} color={config.curtainColor} />
    </group>
  )
}

const KitchenFurniture = ({ width, depth, config }: { width: number; depth: number; config: RoomConfig }) => {
  const counter = counterColors[config.countertop]
  const tile = tileColors[config.tile]
  const runWidth = width * 0.82
  const backZ = -depth / 2 + 0.38

  return (
    <group>
      <Panel position={[0, 0.44, backZ]} args={[runWidth, 0.88, 0.62]} color={config.cabinetColor} />
      <Panel position={[0, 0.91, backZ]} args={[runWidth + 0.06, 0.06, 0.68]} color={counter} roughness={0.28} metalness={0.08} />
      <Panel position={[0, 1.55, -depth / 2 + 0.08]} args={[runWidth, 0.62, 0.34]} color={config.cabinetColor} />
      <Panel position={[0, 1.22, -depth / 2 + 0.04]} args={[runWidth, 0.55, 0.03]} color={tile} roughness={0.35} />
      {Array.from({ length: 6 }, (_, index) => (
        <Panel
          key={index}
          position={[-runWidth / 2 + (index + 0.5) * (runWidth / 6), 1.22, -depth / 2 + 0.025]}
          args={[0.008, 0.54, 0.008]}
          color="#c8bfb0"
        />
      ))}
      <Panel position={[0, 0.45, 0.35]} args={[1.35, 0.88, 0.68]} color={config.cabinetColor} />
      <Panel position={[0, 0.92, 0.35]} args={[1.42, 0.07, 0.75]} color={counter} roughness={0.25} />
      <Panel position={[-0.35, 0.96, 0.35]} args={[0.34, 0.02, 0.24]} color="#6b6b68" metalness={0.7} roughness={0.3} />
      <Cylinder position={[-0.35, 1.05, 0.2]} args={[0.018, 0.018, 0.18, 8]} color="#b9b9b4" metalness={0.8} />
      {[-0.55, 0.55].map((x) => (
        <group key={x}>
          <Cylinder position={[x, 1.85, 0.35]} args={[0.01, 0.01, 0.55, 6]} color="#7a6a52" />
          <Cylinder position={[x, 1.55, 0.35]} args={[0.16, 0.1, 0.2, 12]} color="#b9975b" metalness={0.4} roughness={0.4} />
          <Sphere position={[x, 1.44, 0.35]} radius={0.09} color={lightSettings[config.lighting].cove} />
        </group>
      ))}
    </group>
  )
}

const BathroomFurniture = ({ width, depth, config }: { width: number; depth: number; config: RoomConfig }) => {
  const tile = tileColors[config.tile]
  return (
    <group>
      <Panel position={[0, 0.015, -depth / 2 + 0.75]} args={[width * 0.9, 0.03, depth * 0.72]} color={tile} roughness={0.35} />
      {Array.from({ length: 5 }, (_, index) => (
        <Panel
          key={`v-${index}`}
          position={[-width * 0.45 + index * (width * 0.9 / 5), 0.035, -depth / 2 + 0.75]}
          args={[0.008, 0.005, depth * 0.72]}
          color="#b7ae9f"
        />
      ))}
      <Panel position={[-width / 2 + 0.24, 0.42, 0.15]} args={[0.42, 0.84, 1.05]} color={config.cabinetColor} />
      <Panel position={[-width / 2 + 0.46, 0.86, 0.15]} args={[0.04, 0.06, 1.1]} color={counterColors.Quartz} roughness={0.3} />
      <Panel position={[-width / 2 + 0.46, 1.3, 0.15]} args={[0.03, 0.7, 0.85]} color="#cfd8dc" metalness={0.55} roughness={0.15} />
      <Panel position={[0.15, 0.32, -depth / 2 + 0.4]} args={[1.35, 0.62, 0.72]} color="#f2efe9" roughness={0.3} />
      <Panel position={[0.15, 0.66, -depth / 2 + 0.4]} args={[1.2, 0.03, 0.6]} color="#d9d4cb" />
      <Panel position={[width / 2 - 0.55, 0.42, 0.15]} args={[0.45, 0.7, 0.12]} color="#f4f1eb" transparent opacity={0.55} />
      <Cylinder position={[width / 2 - 0.55, 0.18, 0.15]} args={[0.22, 0.24, 0.36, 16]} color="#f4f1eb" />
      <Cylinder position={[width / 2 - 0.55, 0.42, 0.02]} args={[0.018, 0.018, 0.16, 8]} color="#b9975b" metalness={0.6} />
    </group>
  )
}

const TVRoomFurniture = ({ width, depth, config }: { width: number; depth: number; config: RoomConfig }) => {
  const wood = materialColors[config.furnitureMaterial]
  return (
    <group>
      <Panel position={[0, 0.01, 0]} args={[width * 0.7, 0.02, depth * 0.62]} color="#c8bcaa" roughness={0.95} />
      <Panel position={[-width / 2 + 0.2, 0.42, 0]} args={[0.3, 0.84, depth * 0.72]} color={config.cabinetColor} />
      <Panel position={[-width / 2 + 0.38, 1.2, 0]} args={[0.04, 0.72, 1.35]} color="#151515" />
      <Panel position={[-width / 2 + 0.41, 1.2, 0]} args={[0.02, 0.66, 1.28]} color="#2c3b4a" emissive="#1b2a3a" emissiveIntensity={0.35} />
      {[-0.75, 0, 0.75].map((z) => (
        <group key={z}>
          <Panel position={[0.7, 0.32, z]} args={[0.72, 0.42, 0.6]} color={config.sofaColor} />
          <Panel position={[0.98, 0.66, z]} args={[0.12, 0.7, 0.6]} color={config.sofaColor} />
          <Panel position={[0.7, 0.12, z]} args={[0.5, 0.06, 0.45]} color={wood} />
        </group>
      ))}
      <Panel position={[width / 2 - 0.28, 0.02, -depth / 2 + 0.3]} args={[0.16, 0.75, 0.16]} color={config.curtainColor} />
      <Panel position={[width / 2 - 0.28, 0.02, depth / 2 - 0.3]} args={[0.16, 0.75, 0.16]} color={config.curtainColor} />
    </group>
  )
}

const RoomGeometry = ({
  room,
  config,
  width,
  depth,
  height,
  showCeiling,
}: {
  room: StudioRoom
  config: RoomConfig
  width: number
  depth: number
  height: number
  showCeiling: boolean
}) => (
  <group>
    <BaseRoom width={width} depth={depth} height={height} config={config} showCeiling={showCeiling} />
    {room === 'Kitchen' && <KitchenFurniture width={width} depth={depth} config={config} />}
    {room === 'Bedroom' && <BedroomFurniture width={width} depth={depth} height={height} config={config} />}
    {room === 'Bathroom' && <BathroomFurniture width={width} depth={depth} config={config} />}
    {(room === 'Living Room' || room === 'TV Room') && (
      <LivingFurniture width={width} depth={depth} config={config} />
    )}
    {room === 'TV Room' && <TVRoomFurniture width={width} depth={depth} config={config} />}
  </group>
)

export const RoomScene = ({
  room,
  config,
  view,
  onCanvasReady,
}: {
  room: StudioRoom
  config: RoomConfig
  view: ViewPreset
  onCanvasReady: (canvas: HTMLCanvasElement) => void
}) => {
  const scale = 0.28
  const width = config.width * scale
  const depth = config.length * scale
  const height = config.height * scale
  const distance = Math.max(width, depth, height) * 1.5
  const lights = lightSettings[config.lighting]

  return (
    <Canvas
      shadows
      dpr={[1, 1.7]}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
      camera={{ position: [distance * 1.25, distance * 0.85, distance * 1.35], fov: 48, near: 0.1, far: 100 }}
      onCreated={({ gl }) => onCanvasReady(gl.domElement)}
    >
      <color attach="background" args={['#ded8cd']} />
      <fog attach="fog" args={['#ded8cd', distance * 2.2, distance * 5]} />
      <ambientLight intensity={lights.ambient} color={lights.color} />
      <directionalLight
        position={[distance, distance * 1.4, distance * 0.6]}
        intensity={lights.sun}
        color={lights.color}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[0, height - 0.15, 0]} intensity={0.45} color={lights.cove} />
      <RoomGeometry
        room={room}
        config={config}
        width={width}
        depth={depth}
        height={height}
        showCeiling={view !== 'Top'}
      />
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={1.2}
        maxDistance={distance * 3.5}
        maxPolarAngle={Math.PI / 2.02}
        target={[0, 1, 0]}
      />
      <CameraController view={view} distance={distance} />
    </Canvas>
  )
}
