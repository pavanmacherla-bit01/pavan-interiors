import { Handle, Surface } from './primitives'
import { resolveMaterial } from './materialUtils'
import type { StudioConfig } from '../../lib/studio/types'

export const TVScene = ({ config }: { config: StudioConfig }) => {
  const { width, length, height } = config.room
  const { width: unitWidth, height: unitHeight, depth, shelves } = config.tv
  const panelWidth = Math.min(width - 0.3, unitWidth)
  const panelHeight = Math.min(height - 0.35, unitHeight)
  const z = -length / 2 + 0.14
  const panelMaterial = config.tv.marbleTexture ? 'statuario-marble' : config.tv.woodTexture ? 'light-oak' : config.upperShutter
  const cabinetMaterial = config.lowerShutter
  const tvWidth = Math.min(1.75, panelWidth * 0.72)
  const tvHeight = tvWidth * 0.56
  const tvY = Math.min(panelHeight - 0.55, 1.55)
  const cabinetY = 0.34
  const floating = config.layout === 'floating-tv'
  const luxury = config.layout === 'luxury-tv'
  const minimal = config.layout === 'minimal-tv'

  return (
    <group>
      <Surface position={[0, panelHeight / 2 + 0.05, z]} size={[panelWidth + 0.16, panelHeight, 0.09]} materialId={panelMaterial} roughness={resolveMaterial(panelMaterial).roughness} />
      {luxury && (
        Array.from({ length: 18 }, (_, index) => (
          <Surface key={index} position={[-panelWidth / 2 + (index + 0.5) * (panelWidth / 18), panelHeight / 2 + 0.05, z + 0.06]} size={[0.045, panelHeight - 0.08, 0.035]} color="#b99651" metalness={0.65} roughness={0.32} />
        ))
      )}
      <Surface position={[0, tvY, z + 0.08]} size={[tvWidth + 0.06, tvHeight + 0.06, 0.045]} color="#151719" metalness={0.2} roughness={0.22} radius={0.015} />
      <Surface position={[0, tvY, z + 0.105]} size={[tvWidth, tvHeight, 0.012]} color="#263744" emissive="#142a3d" emissiveIntensity={config.tv.lighting ? 0.5 : 0.18} roughness={0.12} />

      {!floating && !minimal && (
        <group>
          <Surface position={[0, cabinetY, z + 0.34]} size={[panelWidth * 0.88, 0.52, depth]} materialId={cabinetMaterial} radius={0.025} />
          {[-1, 0, 1].map((index) => (
            <group key={index}>
              <Surface position={[index * panelWidth * 0.28, cabinetY, z + 0.34 + depth / 2 + 0.014]} size={[panelWidth * 0.27, 0.46, 0.024]} materialId={cabinetMaterial} />
              <Handle position={[index * panelWidth * 0.28, cabinetY + 0.1, z + 0.34 + depth / 2 + 0.05]} materialId={config.handle} length={0.2} />
            </group>
          ))}
          <Surface position={[0, 0.62, z + 0.34]} size={[panelWidth * 0.9, 0.04, depth + 0.05]} materialId={config.countertop} />
        </group>
      )}

      {floating && (
        <Surface position={[0, 0.55, z + 0.28]} size={[panelWidth * 0.72, 0.26, depth * 0.9]} materialId={cabinetMaterial} radius={0.04} />
      )}

      {minimal && (
        <Surface position={[0, 0.42, z + 0.22]} size={[panelWidth * 0.82, 0.72, depth * 0.75]} color="#e8e4dc" roughness={0.88} />
      )}

      {Array.from({ length: Math.min(6, Math.max(0, shelves)) }, (_, index) => {
        const side = index % 2 === 0 ? -1 : 1
        const level = 0.78 + Math.floor(index / 2) * 0.38
        const x = side * (panelWidth / 2 + 0.32)
        return (
          <group key={index}>
            <Surface position={[x, level, z + 0.19]} size={[0.62, 0.035, 0.32]} materialId={config.countertop} />
            <Surface position={[x, level + 0.12, z + 0.19]} size={[0.08, 0.2, 0.12]} color={index % 3 === 0 ? '#b99651' : '#8c7d68'} roughness={0.7} />
          </group>
        )
      })}

      {config.tv.lighting && (
        <>
          <Surface position={[0, panelHeight + 0.01, z + 0.08]} size={[panelWidth * 0.88, 0.02, 0.03]} color="#fff1d5" emissive="#ffcf8a" emissiveIntensity={2} />
          <Surface position={[-panelWidth / 2 - 0.08, panelHeight / 2, z + 0.07]} size={[0.02, panelHeight * 0.82, 0.025]} color="#fff1d5" emissive="#ffcf8a" emissiveIntensity={1.5} />
          <Surface position={[panelWidth / 2 + 0.08, panelHeight / 2, z + 0.07]} size={[0.02, panelHeight * 0.82, 0.025]} color="#fff1d5" emissive="#ffcf8a" emissiveIntensity={1.5} />
        </>
      )}

      {config.layout === 'marble-tv' && (
        <Surface position={[0, 0.06, z + 0.36]} size={[panelWidth * 0.92, 0.06, depth + 0.12]} materialId="statuario-marble" />
      )}
    </group>
  )
}
