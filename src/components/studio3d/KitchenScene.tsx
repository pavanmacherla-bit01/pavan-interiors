import { Cylinder, Handle, Orb, Surface } from './primitives'
import { resolveColor, resolveMaterial, type Vec3 } from './materialUtils'
import type { StudioConfig } from '../../lib/studio/types'

type RunProps = {
  position: Vec3
  length: number
  depth: number
  counterHeight: number
  lowerMaterial: string
  upperMaterial: string
  countertop: string
  handle: string
  rotation?: Vec3
  doors?: number
  upper?: boolean
  upperHeight?: number
  sink?: boolean
  hob?: boolean
  lighting?: boolean
}

const CabinetRun = ({
  position,
  length,
  depth,
  counterHeight,
  lowerMaterial,
  upperMaterial,
  countertop,
  handle,
  rotation = [0, 0, 0],
  doors,
  upper = true,
  upperHeight = 0.68,
  sink = false,
  hob = false,
  lighting = false,
}: RunProps) => {
  const count = Math.max(2, doors ?? Math.round(length / 0.62))
  const width = length / count
  const lowerColor = resolveMaterial(lowerMaterial).color

  return (
    <group position={position} rotation={rotation}>
      <Surface position={[0, 0.055, 0]} size={[length, 0.11, depth - 0.08]} color="#3d3a35" roughness={0.9} />
      <Surface position={[0, (counterHeight - 0.12) / 2 + 0.1, -0.02]} size={[length, counterHeight - 0.12, depth - 0.04]} materialId={lowerMaterial} />
      {Array.from({ length: count }, (_, index) => {
        const x = -length / 2 + (index + 0.5) * width
        const drawer = index % 3 === 1
        return (
          <group key={index}>
            <Surface position={[x, counterHeight / 2, depth / 2 + 0.012]} size={[width - 0.014, counterHeight - 0.14, 0.026]} materialId={lowerMaterial} radius={0.006} />
            {drawer && (
              <Surface position={[x, counterHeight - 0.3, depth / 2 + 0.03]} size={[width - 0.04, 0.008, 0.008]} color="#2c2925" metalness={0.4} roughness={0.4} />
            )}
            <Handle position={[x, counterHeight - 0.18, depth / 2 + 0.045]} materialId={handle} length={Math.min(0.22, width * 0.42)} />
          </group>
        )
      })}
      <Surface position={[0, counterHeight + 0.022, 0]} size={[length + 0.04, 0.045, depth + 0.06]} materialId={countertop} roughness={resolveMaterial(countertop).roughness} repeat={3} />
      <Surface position={[0, counterHeight + 0.3, -depth / 2 + 0.035]} size={[length, 0.55, 0.02]} color="#d9d2c6" roughness={0.42} materialId="white-quartz" repeat={4} />
      {Array.from({ length: Math.max(2, Math.round(length / 0.5)) }, (_, index) => {
        const x = -length / 2 + (index + 1) * (length / (Math.max(2, Math.round(length / 0.5)) + 1))
        return <Surface key={`grout-${index}`} position={[x, counterHeight + 0.3, -depth / 2 + 0.05]} size={[0.005, 0.55, 0.004]} color="#bdb5a8" />
      })}

      {upper && (
        <group>
          <Surface position={[0, counterHeight + 0.62 + upperHeight / 2, -depth / 2 + 0.19]} size={[length * 0.82, upperHeight, 0.36]} materialId={upperMaterial} />
          {Array.from({ length: Math.max(2, Math.round((length * 0.82) / 0.62)) }, (_, index) => {
            const upperWidth = (length * 0.82) / Math.max(2, Math.round((length * 0.82) / 0.62))
            const x = -(length * 0.82) / 2 + (index + 0.5) * upperWidth
            return (
              <group key={`upper-${index}`}>
                <Surface position={[x, counterHeight + 0.62 + upperHeight / 2, -depth / 2 + 0.38]} size={[upperWidth - 0.012, upperHeight - 0.025, 0.024]} materialId={upperMaterial} radius={0.006} />
                <Handle position={[x, counterHeight + 0.62 + upperHeight - 0.14, -depth / 2 + 0.415]} materialId={handle} length={Math.min(0.2, upperWidth * 0.38)} />
              </group>
            )
          })}
          {lighting && (
            <Surface
              position={[0, counterHeight + 0.6, -depth / 2 + 0.32]}
              size={[length * 0.78, 0.018, 0.025]}
              color="#fff4dc"
              emissive="#ffcf88"
              emissiveIntensity={2}
            />
          )}
        </group>
      )}

      {sink && (
        <group>
          <Surface position={[length * 0.2, counterHeight + 0.045, 0.015]} size={[0.48, 0.018, 0.34]} color="#87908f" metalness={0.78} roughness={0.24} />
          <Surface position={[length * 0.2, counterHeight + 0.055, 0.015]} size={[0.42, 0.012, 0.28]} color="#5f6766" metalness={0.72} roughness={0.3} />
          <Cylinder position={[length * 0.2, counterHeight + 0.16, -0.14]} args={[0.012, 0.012, 0.22, 10]} color="#b99651" metalness={0.9} roughness={0.2} />
          <Cylinder position={[length * 0.2, counterHeight + 0.26, -0.08]} args={[0.012, 0.012, 0.14, 10]} color="#b99651" metalness={0.9} roughness={0.2} rotation={[Math.PI / 2, 0, 0]} />
        </group>
      )}

      {hob && (
        <group>
          <Surface position={[0, counterHeight + 0.052, 0.01]} size={[0.68, 0.018, 0.44]} color="#1d1f20" roughness={0.16} metalness={0.2} />
          {[-0.17, 0.17].flatMap((x) =>
            [-0.1, 0.1].map((z) => (
              <Cylinder key={`${x}-${z}`} position={[x, counterHeight + 0.066, z + 0.01]} args={[0.075, 0.075, 0.006, 24]} color="#3c4142" metalness={0.4} roughness={0.3} />
            )),
          )}
        </group>
      )}
      <Surface position={[0, 0.16, depth / 2 + 0.031]} size={[length - 0.03, 0.018, 0.01]} color={lowerColor} metalness={0.1} roughness={0.4} />
    </group>
  )
}

const TallUnit = ({ position, countertop, handle, mirror = false }: { position: Vec3; countertop: string; handle: string; mirror?: boolean }) => (
  <group position={position}>
    <Surface position={[0, 1.08, 0]} size={[0.62, 2.16, 0.62]} materialId="light-oak" />
    <Surface position={[0, 1.08, 0.322]} size={[0.59, 2.1, 0.026]} materialId={mirror ? 'acrylic-white' : 'light-oak'} />
    <Surface position={[0, 1.08, 0.34]} size={[0.006, 2.08, 0.008]} color="#c7b9a5" />
    <Handle position={[0.2, 1.15, 0.37]} materialId={handle} length={0.22} />
    <Surface position={[0, 2.18, 0]} size={[0.66, 0.035, 0.66]} materialId={countertop} />
  </group>
)

const Chimney = ({ position, width = 0.9 }: { position: Vec3; width?: number }) => (
  <group position={position}>
    <Surface position={[0, 1.72, 0]} size={[width, 0.18, 0.52]} color="#4b4d4c" metalness={0.7} roughness={0.28} radius={0.04} />
    <Surface position={[0, 1.86, -0.1]} size={[0.38, 0.62, 0.3]} color="#686a68" metalness={0.65} roughness={0.3} />
    <Surface position={[0, 1.63, 0.24]} size={[width * 0.8, 0.02, 0.03]} color="#fff1c9" emissive="#ffc472" emissiveIntensity={1.6} />
  </group>
)

const Island = ({ config }: { config: StudioConfig }) => {
  const { width, length: depth } = config.room
  const islandWidth = Math.min(1.9, width * 0.55)
  const islandDepth = Math.min(0.95, depth * 0.34)
  const z = depth * 0.12
  return (
    <group position={[0, 0, z]}>
      <Surface position={[0, 0.06, 0]} size={[islandWidth - 0.1, 0.12, islandDepth - 0.1]} color="#3d3a35" />
      <Surface position={[0, 0.46, 0]} size={[islandWidth, 0.68, islandDepth]} materialId={config.lowerShutter} />
      {[-1, 0, 1].map((index) => (
        <group key={index}>
          <Surface position={[index * (islandWidth / 3), 0.48, islandDepth / 2 + 0.012]} size={[islandWidth / 3 - 0.02, 0.62, 0.026]} materialId={config.lowerShutter} />
          <Handle position={[index * (islandWidth / 3), 0.72, islandDepth / 2 + 0.045]} materialId={config.handle} length={0.2} />
        </group>
      ))}
      <Surface position={[0, 0.82, 0]} size={[islandWidth + 0.12, 0.055, islandDepth + 0.12]} materialId={config.countertop} roughness={resolveMaterial(config.countertop).roughness} />
      <Surface position={[0, 0.855, 0]} size={[0.62, 0.018, 0.4]} color="#1d1f20" roughness={0.16} />
      {[-1, 0, 1].flatMap((x) =>
        [-0.08, 0.08].map((zOffset) => (
          <Cylinder key={`${x}-${zOffset}`} position={[x * 0.16, 0.87, zOffset]} args={[0.065, 0.065, 0.006, 20]} color="#414647" />
        )),
      )}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * (islandWidth / 2 + 0.42), 0, 0]}>
          <Cylinder position={[0, 0.34, 0]} args={[0.045, 0.045, 0.68, 12]} color="#4b4740" />
          <Surface position={[0, 0.71, 0]} size={[0.36, 0.09, 0.36]} color={resolveColor(config.curtainColor)} roughness={0.85} radius={0.03} />
        </group>
      ))}
    </group>
  )
}

export const KitchenScene = ({ config }: { config: StudioConfig }) => {
  const { width, length, height } = config.room
  const { counterHeight, counterDepth, totalLength, upperHeight } = config.kitchen
  const common = {
    counterHeight,
    depth: counterDepth,
    lowerMaterial: config.lowerShutter,
    upperMaterial: config.upperShutter,
    countertop: config.countertop,
    handle: config.handle,
    lighting: config.accessories.includes('undercab-light'),
    upperHeight,
  }
  const backLength = Math.min(totalLength, width - 0.35)
  const backZ = -length / 2 + counterDepth / 2 + 0.08
  const leftX = -width / 2 + counterDepth / 2 + 0.08
  const rightX = width / 2 - counterDepth / 2 - 0.08
  const sideLength = Math.min(length - 0.9, 2.4)

  return (
    <group>
      <CabinetRun position={[0, 0, backZ]} length={backLength} {...common} sink hob />
      <Chimney position={[0, 0, backZ + 0.05]} width={Math.min(1.05, backLength * 0.5)} />

      {config.layout === 'l-shaped' && (
        <CabinetRun
          position={[leftX, 0, -length / 2 + counterDepth / 2 + 0.22 + sideLength / 2]}
          length={sideLength}
          rotation={[0, Math.PI / 2, 0]}
          {...common}
          upper={false}
          doors={Math.max(2, Math.round(sideLength / 0.6))}
        />
      )}

      {config.layout === 'u-shaped' && (
        <>
          <CabinetRun position={[leftX, 0, -length / 2 + counterDepth / 2 + 0.22 + sideLength / 2]} length={sideLength} rotation={[0, Math.PI / 2, 0]} {...common} upper={false} />
          <CabinetRun position={[rightX, 0, -length / 2 + counterDepth / 2 + 0.22 + sideLength / 2]} length={sideLength} rotation={[0, -Math.PI / 2, 0]} {...common} upper={false} />
        </>
      )}

      {config.layout === 'parallel' && (
        <CabinetRun position={[0, 0, length / 2 - counterDepth / 2 - 0.1]} length={Math.min(backLength, width - 0.35)} rotation={[0, Math.PI, 0]} {...common} upper={false} />
      )}

      {config.layout === 'straight' && (
        <TallUnit position={[-width / 2 + 0.48, 0, backZ + 0.08]} countertop={config.countertop} handle={config.handle} />
      )}

      {config.layout === 'island' && <Island config={config} />}

      {config.accessories.includes('tall-unit') && (
        <TallUnit position={[width / 2 - 0.48, 0, backZ + 0.08]} countertop={config.countertop} handle={config.handle} />
      )}

      <Surface position={[width / 2 - 0.45, 0.91, backZ + 0.08]} size={[0.7, 1.82, 0.66]} color="#c7cbcb" metalness={0.55} roughness={0.28} radius={0.03} />
      <Surface position={[width / 2 - 0.45, 1.36, backZ + 0.43]} size={[0.03, 0.42, 0.012]} color="#4b4d4c" metalness={0.7} />
      <Orb position={[0, Math.min(height - 0.55, 2.2), config.layout === 'island' ? length * 0.12 : 0]} radius={0.17} color="#fff3d8" roughness={0.5} />
      <Cylinder position={[0, Math.min(height - 0.3, 2.38), config.layout === 'island' ? length * 0.12 : 0]} args={[0.008, 0.008, 0.34, 8]} color="#57534c" metalness={0.4} />
    </group>
  )
}
