import { useStudio } from '../../context/StudioContext'
import {
  faucetFinishes,
  flooringMaterials,
  headboardMaterials,
  handleMaterials,
  lightingOptions,
  mirrorDesigns,
  showerGlassOptions,
  shutterMaterials,
  tilePatterns,
  wallPaintColors,
} from '../../lib/studio/data'
import { ControlSection, MaterialSwatches } from './controls'

const ChoiceChips = ({
  options,
  value,
  onChange,
}: {
  options: { id: string; name: string; color?: string }[]
  value: string
  onChange: (id: string) => void
}) => (
  <div className="flex flex-wrap gap-2">
    {options.map((option) => {
      const active = option.id === value
      return (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.id)}
          aria-pressed={active}
          className={`flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-semibold transition-colors ${
            active ? 'border-ink bg-ink text-white' : 'border-ink/12 bg-white text-ink/60 hover:border-gold'
          }`}
        >
          {option.color && <span className="h-3 w-3 rounded-full border border-black/10" style={{ background: option.color }} />}
          {option.name}
        </button>
      )
    })}
  </div>
)

const SliderField = ({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}) => (
  <label className="block">
    <span className="field-label flex items-center justify-between !text-[10px]">
      <span>{label}</span>
      <span className="font-semibold text-ink">{value}</span>
    </span>
    <input type="range" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} className="mt-2 w-full accent-[#b9975b]" />
  </label>
)

const ToggleField = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) => (
  <label className="flex items-center justify-between gap-3 rounded-xl border border-ink/10 px-3 py-2.5 text-[11px] font-semibold text-ink/70">
    {label}
    <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 accent-[#b9975b]" />
  </label>
)

const bedColors = [
  { id: '#c9b8a3', name: 'Linen', color: '#c9b8a3' },
  { id: '#e8e2d8', name: 'Ivory', color: '#e8e2d8' },
  { id: '#879b82', name: 'Sage', color: '#879b82' },
  { id: '#69798e', name: 'Slate Blue', color: '#69798e' },
  { id: '#7d5844', name: 'Cognac', color: '#7d5844' },
  { id: '#3f4345', name: 'Graphite', color: '#3f4345' },
]

const curtainColors = [
  { id: '#e8dfd1', name: 'Ivory', color: '#e8dfd1' },
  { id: '#c8b49a', name: 'Linen', color: '#c8b49a' },
  { id: '#879b82', name: 'Sage', color: '#879b82' },
  { id: '#7a746c', name: 'Taupe', color: '#7a746c' },
  { id: '#4b4741', name: 'Charcoal', color: '#4b4741' },
  { id: '#b99651', name: 'Ochre', color: '#b99651' },
]

const BedroomControls = () => {
  const { config, update } = useStudio()
  return (
    <>
      <ControlSection title="Bed & Headboard" eyebrow="Bedroom finishes" defaultOpen>
        <div className="space-y-4">
          <div>
            <p className="field-label !text-[10px]">Bed colour</p>
            <div className="mt-2"><ChoiceChips options={bedColors} value={config.bedColor} onChange={(bedColor) => update({ bedColor })} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Headboard material</p>
            <div className="mt-2">
              <ChoiceChips
                options={headboardMaterials.map((name) => ({ id: name, name }))}
                value={config.headboardMaterial}
                onChange={(headboardMaterial) => update({ headboardMaterial })}
              />
            </div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Wardrobe colour</p>
            <div className="mt-2"><MaterialSwatches options={shutterMaterials} value={config.wardrobeColor} onChange={(wardrobeColor) => update({ wardrobeColor })} columns={4} /></div>
          </div>
        </div>
      </ControlSection>
      <ControlSection title="Room Palette" eyebrow="Walls, floor & light">
        <div className="space-y-4">
          <div>
            <p className="field-label !text-[10px]">Wall paint</p>
            <div className="mt-2">
              <ChoiceChips
                options={wallPaintColors.map((item) => ({ id: item.color, name: item.name, color: item.color }))}
                value={config.wallPaint}
                onChange={(wallPaint) => update({ wallPaint })}
              />
            </div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Flooring</p>
            <div className="mt-2"><MaterialSwatches options={flooringMaterials} value={config.flooring} onChange={(flooring) => update({ flooring })} columns={3} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Curtain colour</p>
            <div className="mt-2"><ChoiceChips options={curtainColors} value={config.curtainColor} onChange={(curtainColor) => update({ curtainColor })} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Lighting</p>
            <div className="mt-2">
              <ChoiceChips
                options={lightingOptions.map((item) => ({ id: item.id, name: item.name }))}
                value={config.lighting}
                onChange={(lighting) => update({ lighting })}
              />
            </div>
          </div>
        </div>
      </ControlSection>
    </>
  )
}

const WardrobeControls = () => {
  const { config, update, updateWardrobe } = useStudio()
  return (
    <>
      <ControlSection title="Doors & Finish" eyebrow="Wardrobe" defaultOpen>
        <div className="space-y-4">
          <SliderField label="Number of doors" value={config.wardrobe.doors} min={2} max={8} onChange={(doors) => updateWardrobe({ doors })} />
          <div>
            <p className="field-label !text-[10px]">Door colour</p>
            <div className="mt-2"><MaterialSwatches options={shutterMaterials} value={config.wardrobeColor} onChange={(wardrobeColor) => update({ wardrobeColor })} columns={4} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Glass finish</p>
            <div className="mt-2">
              <ChoiceChips
                options={[
                  { id: 'None', name: 'None' },
                  { id: 'Clear', name: 'Clear', color: '#dce7e9' },
                  { id: 'Smoke', name: 'Smoke', color: '#8b9192' },
                  { id: 'Frosted', name: 'Frosted', color: '#d2d6d4' },
                ]}
                value={config.wardrobe.glass ? config.wardrobe.glassFinish : 'None'}
                onChange={(finish) => updateWardrobe({ glass: finish !== 'None', glassFinish: finish })}
              />
            </div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Mirror finish</p>
            <div className="mt-2">
              <ChoiceChips
                options={[
                  { id: 'None', name: 'None' },
                  { id: 'Polished', name: 'Polished', color: '#d8e3e7' },
                  { id: 'Bronzed', name: 'Bronzed', color: '#9d8d7a' },
                ]}
                value={config.wardrobe.mirror ? config.wardrobe.mirrorFinish : 'None'}
                onChange={(finish) => updateWardrobe({ mirror: finish !== 'None', mirrorFinish: finish })}
              />
            </div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Handles</p>
            <div className="mt-2"><MaterialSwatches options={handleMaterials} value={config.handle} onChange={(handle) => update({ handle })} columns={3} /></div>
          </div>
        </div>
      </ControlSection>
      <ControlSection title="Internal Organisation" eyebrow="Storage">
        <div className="space-y-4">
          <SliderField label="Internal shelves" value={config.wardrobe.shelves} min={1} max={8} onChange={(shelves) => updateWardrobe({ shelves })} />
          <SliderField label="Drawers" value={config.wardrobe.drawers} min={0} max={6} onChange={(drawers) => updateWardrobe({ drawers })} />
          <SliderField label="Hanging sections" value={config.wardrobe.hangingSections} min={0} max={4} onChange={(hangingSections) => updateWardrobe({ hangingSections })} />
        </div>
      </ControlSection>
    </>
  )
}

const TVControls = () => {
  const { config, update, updateTv } = useStudio()
  return (
    <ControlSection title="Media Wall" eyebrow="TV unit finishes" defaultOpen>
      <div className="space-y-4">
        <div>
          <p className="field-label !text-[10px]">Panel colour</p>
          <div className="mt-2"><MaterialSwatches options={shutterMaterials} value={config.upperShutter} onChange={(upperShutter) => update({ upperShutter })} columns={4} /></div>
        </div>
        <div>
          <p className="field-label !text-[10px]">Cabinet colour</p>
          <div className="mt-2"><MaterialSwatches options={shutterMaterials} value={config.lowerShutter} onChange={(lowerShutter) => update({ lowerShutter })} columns={4} /></div>
        </div>
        <SliderField label="Open shelves" value={config.tv.shelves} min={0} max={6} onChange={(shelves) => updateTv({ shelves })} />
        <div className="space-y-2">
          <ToggleField label="Integrated lighting" checked={config.tv.lighting} onChange={(lighting) => updateTv({ lighting })} />
          <ToggleField label="Marble texture" checked={config.tv.marbleTexture} onChange={(marbleTexture) => updateTv({ marbleTexture, woodTexture: marbleTexture ? false : config.tv.woodTexture })} />
          <ToggleField label="Wood texture" checked={config.tv.woodTexture} onChange={(woodTexture) => updateTv({ woodTexture, marbleTexture: woodTexture ? false : config.tv.marbleTexture })} />
        </div>
      </div>
    </ControlSection>
  )
}

const paletteColors = [
  { id: '#f2ede4', name: 'Ivory', color: '#f2ede4' },
  { id: '#d8cbbb', name: 'Linen', color: '#d8cbbb' },
  { id: '#c8b49a', name: 'Sand', color: '#c8b49a' },
  { id: '#879b82', name: 'Sage', color: '#879b82' },
  { id: '#69798e', name: 'Slate', color: '#69798e' },
  { id: '#7d5844', name: 'Cognac', color: '#7d5844' },
  { id: '#3f4345', name: 'Graphite', color: '#3f4345' },
]

const LivingControls = () => {
  const { config, update, updateLiving } = useStudio()
  return (
    <>
      <ControlSection title="Seating & Textiles" eyebrow="Living room" defaultOpen>
        <div className="space-y-4">
          <div>
            <p className="field-label !text-[10px]">Sofa colour</p>
            <div className="mt-2"><ChoiceChips options={paletteColors} value={config.living.sofaColor} onChange={(sofaColor) => updateLiving({ sofaColor })} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Accent colour</p>
            <div className="mt-2"><ChoiceChips options={paletteColors} value={config.living.accentColor} onChange={(accentColor) => updateLiving({ accentColor })} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Rug colour</p>
            <div className="mt-2"><ChoiceChips options={paletteColors} value={config.living.rugColor} onChange={(rugColor) => updateLiving({ rugColor })} /></div>
          </div>
        </div>
      </ControlSection>
      <ControlSection title="Tables & Ambience" eyebrow="Living room">
        <div className="space-y-4">
          <div>
            <p className="field-label !text-[10px]">Coffee table</p>
            <div className="mt-2"><MaterialSwatches options={shutterMaterials} value={config.living.tableMaterial} onChange={(tableMaterial) => updateLiving({ tableMaterial })} columns={4} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Curtain colour</p>
            <div className="mt-2"><ChoiceChips options={curtainColors} value={config.curtainColor} onChange={(curtainColor) => update({ curtainColor })} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Lighting</p>
            <div className="mt-2">
              <ChoiceChips options={lightingOptions.map((item) => ({ id: item.id, name: item.name }))} value={config.lighting} onChange={(lighting) => update({ lighting })} />
            </div>
          </div>
        </div>
      </ControlSection>
    </>
  )
}

const BathroomControls = () => {
  const { config, update } = useStudio()
  return (
    <>
      <ControlSection title="Tiles & Vanity" eyebrow="Bathroom finishes" defaultOpen>
        <div className="space-y-4">
          <div>
            <p className="field-label !text-[10px]">Tile pattern</p>
            <div className="mt-2"><ChoiceChips options={tilePatterns.map((name) => ({ id: name, name }))} value={config.tilePattern} onChange={(tilePattern) => update({ tilePattern })} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Tile colour</p>
            <div className="mt-2"><ChoiceChips options={paletteColors} value={config.tileColor} onChange={(tileColor) => update({ tileColor })} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Vanity material</p>
            <div className="mt-2"><MaterialSwatches options={shutterMaterials} value={config.vanityMaterial} onChange={(vanityMaterial) => update({ vanityMaterial })} columns={4} /></div>
          </div>
        </div>
      </ControlSection>
      <ControlSection title="Mirror & Fittings" eyebrow="Bathroom details">
        <div className="space-y-4">
          <div>
            <p className="field-label !text-[10px]">Mirror design</p>
            <div className="mt-2"><ChoiceChips options={mirrorDesigns.map((name) => ({ id: name, name }))} value={config.mirrorDesign} onChange={(mirrorDesign) => update({ mirrorDesign })} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Faucet finish</p>
            <div className="mt-2"><ChoiceChips options={faucetFinishes.map((name) => ({ id: name, name }))} value={config.faucetFinish} onChange={(faucetFinish) => update({ faucetFinish })} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Shower glass</p>
            <div className="mt-2"><ChoiceChips options={showerGlassOptions.map((name) => ({ id: name, name }))} value={config.showerGlass} onChange={(showerGlass) => update({ showerGlass })} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Lighting</p>
            <div className="mt-2">
              <ChoiceChips options={lightingOptions.map((item) => ({ id: item.id, name: item.name }))} value={config.lighting} onChange={(lighting) => update({ lighting })} />
            </div>
          </div>
        </div>
      </ControlSection>
    </>
  )
}

const DiningControls = () => {
  const { config, updateDining } = useStudio()
  return (
    <ControlSection title="Table & Seating" eyebrow="Dining room" defaultOpen>
      <div className="space-y-4">
        <div>
          <p className="field-label !text-[10px]">Table material</p>
          <div className="mt-2"><MaterialSwatches options={shutterMaterials} value={config.dining.tableMaterial} onChange={(tableMaterial) => updateDining({ tableMaterial })} columns={4} /></div>
        </div>
        <div>
          <p className="field-label !text-[10px]">Chair colour</p>
          <div className="mt-2"><ChoiceChips options={paletteColors} value={config.dining.chairColor} onChange={(chairColor) => updateDining({ chairColor })} /></div>
        </div>
        <SliderField label="Seating capacity" value={config.dining.seating} min={4} max={8} onChange={(seating) => updateDining({ seating })} />
        <div>
          <p className="field-label !text-[10px]">Pendant finish</p>
          <div className="mt-2"><ChoiceChips options={faucetFinishes.map((name) => ({ id: name, name }))} value={config.dining.pendantFinish} onChange={(pendantFinish) => updateDining({ pendantFinish })} /></div>
        </div>
      </div>
    </ControlSection>
  )
}

const PoojaControls = () => {
  const { config, update, updatePooja } = useStudio()
  return (
    <>
      <ControlSection title="Mandir Finish" eyebrow="Pooja room" defaultOpen>
        <div className="space-y-4">
          <div>
            <p className="field-label !text-[10px]">Mandir material</p>
            <div className="mt-2"><MaterialSwatches options={shutterMaterials} value={config.pooja.mandirMaterial} onChange={(mandirMaterial) => updatePooja({ mandirMaterial })} columns={4} /></div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Backlight colour</p>
            <div className="mt-2">
              <ChoiceChips
                options={[
                  { id: '#ffd79a', name: 'Warm Amber', color: '#ffd79a' },
                  { id: '#ffcb85', name: 'Golden', color: '#ffcb85' },
                  { id: '#fff1d5', name: 'Soft Ivory', color: '#fff1d5' },
                ]}
                value={config.pooja.backlightColor}
                onChange={(backlightColor) => updatePooja({ backlightColor })}
              />
            </div>
          </div>
          <SliderField label="Cabinet doors" value={config.pooja.doors} min={0} max={4} onChange={(doors) => updatePooja({ doors })} />
          <ToggleField label="Decorative accents" checked={config.pooja.decorative} onChange={(decorative) => updatePooja({ decorative })} />
        </div>
      </ControlSection>
      <ControlSection title="Room Palette" eyebrow="Walls & floor">
        <div className="space-y-4">
          <div>
            <p className="field-label !text-[10px]">Wall paint</p>
            <div className="mt-2">
              <ChoiceChips options={wallPaintColors.map((item) => ({ id: item.color, name: item.name, color: item.color }))} value={config.wallPaint} onChange={(wallPaint) => update({ wallPaint })} />
            </div>
          </div>
          <div>
            <p className="field-label !text-[10px]">Flooring</p>
            <div className="mt-2"><MaterialSwatches options={flooringMaterials} value={config.flooring} onChange={(flooring) => update({ flooring })} columns={3} /></div>
          </div>
        </div>
      </ControlSection>
    </>
  )
}

export const CategoryControls = () => {
  const { category } = useStudio().config
  if (category === 'bedrooms') return <BedroomControls />
  if (category === 'wardrobes') return <WardrobeControls />
  if (category === 'tv-units') return <TVControls />
  if (category === 'living-rooms') return <LivingControls />
  if (category === 'bathrooms') return <BathroomControls />
  if (category === 'dining-rooms') return <DiningControls />
  if (category === 'pooja-rooms') return <PoojaControls />
  return null
}
