import { AlertTriangle, Ruler } from 'lucide-react'
import { useStudio } from '../../context/StudioContext'
import { clampDimension, dimensionBounds, formatMeters, validateConfig } from '../../lib/studio/data'
import { ControlSection } from './controls'

type FieldProps = {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
}

const DimensionField = ({ label, value, min, max, step = 0.05, onChange }: FieldProps) => (
  <label className="block">
    <span className="field-label !text-[10px]">{label}</span>
    <div className="relative">
      <input
        className="field !min-h-[2.5rem] !pr-10 !text-xs"
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(clampDimension(Number(event.target.value), min, max))}
      />
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-ink/35">m</span>
    </div>
  </label>
)

export const DimensionControls = () => {
  const { config, updateRoom, updateKitchen, updateWardrobe, updateTv } = useStudio()
  const errors = validateConfig(config)
  const isKitchen = config.category === 'kitchens'
  const isWardrobe = config.category === 'wardrobes'
  const isTv = config.category === 'tv-units'

  return (
    <ControlSection title="Dimensions" eyebrow="Exact planning" defaultOpen>
      <div className="space-y-6">
        <div>
          <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">
            <Ruler size={14} /> Room
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <DimensionField label="Length" value={config.room.length} {...dimensionBounds.length} onChange={(length) => updateRoom({ length })} />
            <DimensionField label="Width" value={config.room.width} {...dimensionBounds.width} onChange={(width) => updateRoom({ width })} />
            <DimensionField label="Height" value={config.room.height} {...dimensionBounds.height} onChange={(height) => updateRoom({ height })} />
          </div>
        </div>

        {isKitchen && (
          <div className="space-y-5">
            <div>
              <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">Cabinet dimensions</div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <DimensionField label="Kitchen run" value={config.kitchen.totalLength} {...dimensionBounds.totalLength} onChange={(totalLength) => updateKitchen({ totalLength })} />
                <DimensionField label="Cabinet height" value={config.kitchen.cabinetHeight} {...dimensionBounds.cabinetHeight} step={0.01} onChange={(cabinetHeight) => updateKitchen({ cabinetHeight })} />
                <DimensionField label="Upper height" value={config.kitchen.upperHeight} {...dimensionBounds.upperHeight} step={0.01} onChange={(upperHeight) => updateKitchen({ upperHeight })} />
              </div>
            </div>
            <div>
              <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">Countertop dimensions</div>
              <div className="grid gap-3 sm:grid-cols-2">
                <DimensionField label="Counter height" value={config.kitchen.counterHeight} {...dimensionBounds.counterHeight} step={0.01} onChange={(counterHeight) => updateKitchen({ counterHeight })} />
                <DimensionField label="Counter depth" value={config.kitchen.counterDepth} {...dimensionBounds.counterDepth} step={0.01} onChange={(counterDepth) => updateKitchen({ counterDepth })} />
              </div>
            </div>
          </div>
        )}

        {isWardrobe && (
          <div>
            <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">Wardrobe unit</div>
            <div className="grid gap-3 sm:grid-cols-3">
              <DimensionField label="Width" value={config.wardrobe.width} min={dimensionBounds.unitWidth.min} max={dimensionBounds.unitWidth.max} onChange={(width) => updateWardrobe({ width })} />
              <DimensionField label="Height" value={config.wardrobe.height} min={dimensionBounds.unitHeight.min} max={dimensionBounds.unitHeight.max} onChange={(height) => updateWardrobe({ height })} />
              <DimensionField label="Depth" value={config.wardrobe.depth} min={dimensionBounds.unitDepth.min} max={dimensionBounds.unitDepth.max} step={0.01} onChange={(depth) => updateWardrobe({ depth })} />
            </div>
          </div>
        )}

        {isTv && (
          <div>
            <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">TV unit</div>
            <div className="grid gap-3 sm:grid-cols-3">
              <DimensionField label="Width" value={config.tv.width} min={dimensionBounds.unitWidth.min} max={dimensionBounds.unitWidth.max} onChange={(width) => updateTv({ width })} />
              <DimensionField label="Height" value={config.tv.height} min={dimensionBounds.unitHeight.min} max={dimensionBounds.unitHeight.max} onChange={(height) => updateTv({ height })} />
              <DimensionField label="Depth" value={config.tv.depth} min={dimensionBounds.unitDepth.min} max={dimensionBounds.unitDepth.max} step={0.01} onChange={(depth) => updateTv({ depth })} />
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-ink/10 bg-cream p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">Dimension summary</p>
          <dl className="mt-3 grid gap-x-4 gap-y-2 text-[11px] text-ink/65 sm:grid-cols-2">
            <dt>Room</dt>
            <dd className="text-right font-semibold text-ink">
              {formatMeters(config.room.length)} × {formatMeters(config.room.width)} × {formatMeters(config.room.height)}
            </dd>
            {isKitchen && (
              <>
                <dt>Kitchen run</dt>
                <dd className="text-right font-semibold text-ink">{formatMeters(config.kitchen.totalLength)}</dd>
                <dt>Counter</dt>
                <dd className="text-right font-semibold text-ink">{formatMeters(config.kitchen.counterHeight)} H · {formatMeters(config.kitchen.counterDepth)} D</dd>
              </>
            )}
            {isWardrobe && (
              <>
                <dt>Wardrobe</dt>
                <dd className="text-right font-semibold text-ink">{formatMeters(config.wardrobe.width)} × {formatMeters(config.wardrobe.height)} × {formatMeters(config.wardrobe.depth)}</dd>
              </>
            )}
            {isTv && (
              <>
                <dt>TV unit</dt>
                <dd className="text-right font-semibold text-ink">{formatMeters(config.tv.width)} × {formatMeters(config.tv.height)} × {formatMeters(config.tv.depth)}</dd>
              </>
            )}
          </dl>
        </div>

        {errors.length > 0 && (
          <div className="space-y-1 rounded-xl border border-red-200 bg-red-50 p-3 text-[10px] leading-4 text-red-700">
            {errors.map((error) => (
              <p key={error} className="flex items-start gap-1.5"><AlertTriangle size={12} className="mt-0.5 shrink-0" />{error}</p>
            ))}
          </div>
        )}
        <p className="text-[10px] leading-4 text-ink/40">Geometry is constrained to realistic limits. Values are stored internally in metres.</p>
      </div>
    </ControlSection>
  )
}
