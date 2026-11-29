import { Cylinder, Orb, Surface } from './primitives'
import type { StudioConfig } from '../../lib/studio/types'

const faucetColors: Record<string, string> = {
  Chrome: '#c9ced1',
  'Brushed Brass': '#b99651',
  Gunmetal: '#45484b',
  'Rose Gold': '#c78f78',
}

const glassColors: Record<string, { color: string; opacity: number }> = {
  Clear: { color: '#dce7e9', opacity: 0.3 },
  Smoke: { color: '#8b9192', opacity: 0.55 },
  Frosted: { color: '#d2d6d4', opacity: 0.76 },
  Bronze: { color: '#9d8063', opacity: 0.58 },
}

const Mirror = ({ design, position, height }: { design: string; position: [number, number, number]; height: number }) => {
  if (design === 'Round') {
    return <Cylinder position={position} args={[0.32, 0.32, 0.025, 36]} rotation={[Math.PI / 2, 0, 0]} color="#e0e9eb" metalness={0.78} roughness={0.07} />
  }
  if (design === 'Cabinet') {
    return (
      <group position={position}>
        <Surface position={[0, 0, 0]} size={[0.72, height, 0.16]} color="#e6ded1" roughness={0.72} />
        <Surface position={[-0.17, 0, 0.085]} size={[0.34, height - 0.08, 0.02]} color="#d8e3e7" metalness={0.7} roughness={0.08} />
        <Surface position={[0.17, 0, 0.085]} size={[0.34, height - 0.08, 0.02]} color="#d8e3e7" metalness={0.7} roughness={0.08} />
      </group>
    )
  }
  return (
    <group position={position}>
      <Surface position={[0, 0, 0]} size={[design === 'Arch' ? 0.68 : 0.74, design === 'Arch' ? height * 0.82 : height, 0.025]} color="#d8e3e7" metalness={0.75} roughness={0.08} />
      {design === 'Arch' && <Cylinder position={[0, height * 0.3, 0]} args={[0.34, 0.34, 0.025, 32]} rotation={[Math.PI / 2, 0, 0]} color="#d8e3e7" metalness={0.75} roughness={0.08} />}
    </group>
  )
}

export const BathroomScene = ({ config }: { config: StudioConfig }) => {
  const { width, length, height } = config.room
  const backZ = -length / 2
  const tileColor = config.tileColor
  const faucet = faucetColors[config.faucetFinish] ?? '#c9ced1'
  const glass = glassColors[config.showerGlass] ?? glassColors.Clear
  const spa = config.layout === 'spa-bathroom'
  const compact = config.layout === 'compact-bathroom'
  const vanityWidth = compact ? 0.7 : 0.95
  const vanityX = -width / 2 + vanityWidth / 2 + 0.22
  const vanityZ = backZ + 0.48
  const showerX = width / 2 - (compact ? 0.6 : 0.85)
  const showerSize = compact ? 1.0 : 1.35
  const tileStep = config.tilePattern === 'Mosaic' ? 0.22 : config.tilePattern === 'Subway' ? 0.28 : 0.55

  return (
    <group>
      <Surface position={[0, 0.018, 0]} size={[width - 0.08, 0.03, length - 0.08]} color={tileColor} roughness={0.65} />
      {Array.from({ length: Math.ceil(width / tileStep) + 1 }, (_, index) => {
        const x = -width / 2 + index * tileStep
        return <Surface key={`floor-x-${index}`} position={[x, 0.034, 0]} size={[0.006, 0.004, length - 0.08]} color="#b9b4ab" />
      })}
      {Array.from({ length: Math.ceil(length / tileStep) + 1 }, (_, index) => {
        const z = -length / 2 + index * tileStep
        return <Surface key={`floor-z-${index}`} position={[0, 0.035, z]} size={[width - 0.08, 0.004, 0.006]} color="#b9b4ab" />
      })}
      <Surface position={[0, 0.92, backZ + 0.025]} size={[width - 0.08, 1.78, 0.035]} color={tileColor} roughness={0.55} />
      {Array.from({ length: Math.ceil((width - 0.08) / tileStep) + 1 }, (_, index) => (
        <Surface key={`wall-v-${index}`} position={[-width / 2 + index * tileStep, 0.92, backZ + 0.05]} size={[0.006, 1.78, 0.006]} color="#b9b4ab" />
      ))}
      {Array.from({ length: Math.ceil(1.78 / tileStep) + 1 }, (_, index) => (
        <Surface key={`wall-h-${index}`} position={[0, 0.03 + index * tileStep, backZ + 0.05]} size={[width - 0.08, 0.006, 0.006]} color="#b9b4ab" />
      ))}

      <group>
        <Surface position={[vanityX, 0.42, vanityZ]} size={[vanityWidth, 0.72, 0.52]} materialId={config.vanityMaterial} radius={0.035} />
        <Surface position={[vanityX, 0.8, vanityZ]} size={[vanityWidth + 0.06, 0.05, 0.57]} materialId="statuario-marble" />
        <Cylinder position={[vanityX, 0.84, vanityZ + 0.05]} args={[0.2, 0.16, 0.09, 28]} color="#f5f2ec" roughness={0.18} />
        <Cylinder position={[vanityX, 0.95, vanityZ - 0.12]} args={[0.018, 0.018, 0.24, 12]} color={faucet} metalness={0.85} roughness={0.2} />
        <Cylinder position={[vanityX, 1.06, vanityZ - 0.03]} args={[0.014, 0.014, 0.2, 12]} color={faucet} metalness={0.85} rotation={[Math.PI / 2, 0, 0]} />
        <Mirror design={config.mirrorDesign} position={[vanityX, 1.62, backZ + 0.08]} height={config.mirrorDesign === 'Round' ? 0.64 : 0.82} />
        <Surface position={[vanityX, 1.32, backZ + 0.1]} size={[vanityWidth, 0.025, 0.06]} color="#fff1d5" emissive="#ffd395" emissiveIntensity={config.lighting === 'dim' ? 0.7 : 1.6} />
      </group>

      <group position={[showerX, 0, backZ + showerSize / 2 + 0.12]}>
        <Surface position={[0, 0.055, 0]} size={[showerSize, 0.08, showerSize]} color="#e7e3dc" roughness={0.42} />
        <Surface position={[-showerSize / 2, 1.1, 0]} rotation={[0, Math.PI / 2, 0]} size={[showerSize, 2.15, 0.014]} color={glass.color} metalness={0.2} roughness={0.08} transparent opacity={glass.opacity} />
        <Surface position={[0, 1.1, showerSize / 2]} size={[showerSize, 2.15, 0.014]} color={glass.color} metalness={0.2} roughness={0.08} transparent opacity={glass.opacity} />
        <Cylinder position={[-showerSize / 2 + 0.07, 1.86, -showerSize / 2 + 0.08]} args={[0.1, 0.1, 0.025, 24]} color={faucet} metalness={0.85} />
        <Cylinder position={[-showerSize / 2 + 0.07, 1.06, -showerSize / 2 + 0.06]} args={[0.016, 0.016, 2.08, 10]} color={faucet} metalness={0.85} />
      </group>

      {spa && (
        <group position={[0, 0, length * 0.22]}>
          <Surface position={[0, 0.28, 0]} size={[1.5, 0.5, 0.72]} color="#f0ece4" roughness={0.32} radius={0.16} />
          <Surface position={[0, 0.51, 0]} size={[1.16, 0.04, 0.5]} color="#dce7e9" metalness={0.1} roughness={0.16} transparent opacity={0.65} />
        </group>
      )}

      <group position={[width / 2 - 0.42, 0, length * 0.18]}>
        <Surface position={[0, 0.22, -0.2]} size={[0.38, 0.44, 0.2]} color="#f3f0e9" roughness={0.3} radius={0.04} />
        <Orb position={[0, 0.3, 0.02]} radius={0.19} color="#f7f4ee" roughness={0.28} scale={[1, 0.8, 1.25]} />
        <Surface position={[0, 0.46, -0.2]} size={[0.42, 0.06, 0.24]} color="#f7f4ee" />
      </group>

      {height > 2.6 && (
        <Surface position={[0, height - 0.18, 0]} size={[width * 0.7, 0.035, length * 0.55]} color="#fff1d5" emissive="#ffd395" emissiveIntensity={0.9} />
      )}
    </group>
  )
}
