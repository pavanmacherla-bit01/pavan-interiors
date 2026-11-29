import { useEffect, useMemo, useRef } from 'react'
import type { ComponentRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { SceneContent } from './SceneContent'
import type { StudioConfig, ViewerAction, ViewPreset } from '../../lib/studio/types'
import { lightingOptions } from '../../lib/studio/data'
import type { Vec3 } from './materialUtils'

type Controls = ComponentRef<typeof OrbitControls>

const CameraRig = ({
  view,
  config,
  action,
  panMode,
  onViewHandled,
}: {
  view: ViewPreset
  config: StudioConfig
  action: ViewerAction
  panMode: boolean
  onViewHandled: () => void
}) => {
  const controls = useRef<Controls>(null)
  const camera = useThree((state) => state.camera)
  const invalidate = useThree((state) => state.invalidate)
  const { width, length, height } = config.room
  const radius = Math.max(width, length, height) * 1.65
  const target = useMemo<Vec3>(() => [0, Math.min(height * 0.42, 1.25), 0], [height])

  useEffect(() => {
    const positions: Record<Exclude<ViewPreset, 'Reset'>, Vec3> = {
      Perspective: [radius * 0.78, radius * 0.58, radius * 0.86],
      Corner: [radius * 0.86, radius * 0.52, -radius * 0.82],
      Front: [0, radius * 0.42, radius * 1.12],
      Side: [radius * 1.12, radius * 0.42, 0.01],
      Top: [0.01, radius * 1.28, 0.02],
    }
    const preset = view === 'Reset' ? 'Perspective' : view
    camera.position.set(...positions[preset])
    controls.current?.target.set(...target)
    controls.current?.update()
    invalidate()
    if (view === 'Reset') onViewHandled()
  }, [camera, height, invalidate, length, onViewHandled, radius, target, view, width])

  useEffect(() => {
    if (!controls.current || action.nonce === 0) return
    const offset = camera.position.clone().sub(controls.current.target)
    const factor = action.type === 'zoomIn' ? 0.82 : 1.22
    const distance = Math.max(radius * 0.28, Math.min(radius * 2.6, offset.length() * factor))
    camera.position.copy(controls.current.target).add(offset.normalize().multiplyScalar(distance))
    controls.current.update()
    invalidate()
  }, [action, camera, invalidate, radius])

  useEffect(() => {
    const current = controls.current
    if (!current) return
    current.mouseButtons.LEFT = panMode ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE
    current.touches.ONE = panMode ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE
    current.update()
  }, [panMode])

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan
      enableDamping
      dampingFactor={0.08}
      minDistance={radius * 0.28}
      maxDistance={radius * 2.6}
      minPolarAngle={0.08}
      maxPolarAngle={Math.PI / 2.02}
      target={target}
    />
  )
}

const Lighting = ({ config }: { config: StudioConfig }) => {
  const light = lightingOptions.find((item) => item.id === config.lighting) ?? lightingOptions[0]
  const { width, length, height } = config.room
  const radius = Math.max(width, length)
  return (
    <>
      <hemisphereLight args={[light.color, '#8c7f6d', light.intensity * 0.65]} />
      <ambientLight intensity={0.42} color="#fff8ee" />
      <directionalLight
        position={[radius * 1.4, height * 2.4, radius * 1.1]}
        intensity={light.intensity}
        color={light.color}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-radius * 1.4}
        shadow-camera-right={radius * 1.4}
        shadow-camera-top={radius * 1.4}
        shadow-camera-bottom={-radius * 1.4}
        shadow-bias={-0.0003}
      />
      <pointLight position={[0, height - 0.25, 0]} intensity={0.65} color={light.color} distance={radius * 2} />
      <pointLight position={[-width / 2 + 0.4, height - 0.3, length / 2 - 0.4]} intensity={0.35} color="#ffe7c2" distance={radius * 1.4} />
    </>
  )
}

const WebGLFallback = () => (
  <div className="flex h-full w-full items-center justify-center bg-[#e8e2d8] p-8 text-center">
    <div>
      <p className="font-display text-2xl text-ink">3D preview unavailable</p>
      <p className="mt-2 text-xs text-ink/60">This browser could not start WebGL. Enable hardware acceleration or try another browser.</p>
    </div>
  </div>
)

export default function StudioCanvas({
  config,
  view,
  action,
  panMode,
  onCanvasReady,
  onViewHandled,
}: {
  config: StudioConfig
  view: ViewPreset
  action: ViewerAction
  panMode: boolean
  onCanvasReady: (canvas: HTMLCanvasElement) => void
  onViewHandled: () => void
}) {
  const radius = Math.max(config.room.width, config.room.length, config.room.height)

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop="always"
      gl={{ preserveDrawingBuffer: true, antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: [radius, radius * 0.7, radius], fov: 46, near: 0.05, far: 100 }}
      fallback={<WebGLFallback />}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.08
        onCanvasReady(gl.domElement)
      }}
    >
      <color attach="background" args={['#e8e2d8']} />
      <fog attach="fog" args={['#e8e2d8', radius * 3.3, radius * 7]} />
      <Lighting config={config} />
      <SceneContent config={config} view={view} />
      <ContactShadows position={[0, 0.01, 0]} opacity={0.34} scale={radius * 1.7} blur={2.6} far={3.4} resolution={512} color="#4a4238" />
      <CameraRig view={view} config={config} action={action} panMode={panMode} onViewHandled={onViewHandled} />
    </Canvas>
  )
}
