import { useMemo, useState } from 'react'
import { Bookmark, Copy, Download, FileText, RotateCcw, Share2, Trash2 } from 'lucide-react'
import { useStudio } from '../../context/StudioContext'
import { useData } from '../../context/DataContext'
import { accessories, findCategory, findLayout, findMaterial, themes } from '../../lib/studio/data'
import { calculateEstimate } from '../../lib/studio/estimate'
import { formatCurrency } from '../../lib/utils'
import { downloadQuotationPdf } from '../../lib/quotationPdf'
import { ControlSection } from './controls'
import { QuoteModal } from './QuoteModal'

type Props = {
  getPreview?: () => string | undefined
}

export const StudioSummary = ({ getPreview }: Props) => {
  const { config, saved, reset, saveSnapshot, loadSnapshot, deleteSnapshot } = useStudio()
  const { studioMaterials, studioRates } = useData()
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [pdfStatus, setPdfStatus] = useState('')
  const overrides = useMemo(() => ({
    materials: Object.fromEntries(studioMaterials.map((item) => [item.id, Number(item.price)])),
    rates: Object.fromEntries(studioRates.map((item) => [item.key, Number(item.amount)])),
  }), [studioMaterials, studioRates])
  const estimate = useMemo(() => calculateEstimate(config, overrides), [config, overrides])
  const materials = [findMaterial(config.lowerShutter), findMaterial(config.upperShutter), findMaterial(config.countertop), findMaterial(config.flooring)]
  const paletteName = themes.find((item) => item.id === config.theme)?.name ?? 'Custom palette'
  const selectedAccessories = accessories.filter((item) => config.accessories.includes(item.id))
  const finishSelections = [
    { label: 'Palette', value: paletteName },
    { label: 'Lower shutters', value: findMaterial(config.lowerShutter).name },
    { label: 'Upper shutters', value: findMaterial(config.upperShutter).name },
    { label: 'Countertop', value: findMaterial(config.countertop).name },
    { label: 'Handles', value: findMaterial(config.handle).name },
    { label: 'Flooring', value: findMaterial(config.flooring).name },
  ]
  const summaryRows = [
    { label: 'Space', value: findCategory(config.category).name },
    { label: 'Layout', value: findLayout(config.layout).name },
    { label: 'Room', value: `${config.room.length.toFixed(2)} × ${config.room.width.toFixed(2)} × ${config.room.height.toFixed(2)} m` },
    { label: 'Add-ons', value: `${selectedAccessories.length} selected` },
  ]

  const resetDesign = () => {
    reset()
    setName('')
    setStatus('Design reset to the default configuration.')
  }

  const save = () => {
    const snapshot = saveSnapshot(name)
    setName('')
    setStatus(`Saved “${snapshot.name}” to this browser.`)
  }

  const downloadPdf = async () => {
    setDownloading(true)
    setPdfStatus('')
    try {
      await downloadQuotationPdf(
        {
          reference: `PI-${Date.now().toString(36).toUpperCase().slice(-6)}`,
          title: `${findCategory(config.category).name} — ${findLayout(config.layout).name}`,
          subtitle: 'Indicative estimate prepared from your 3D studio configuration.',
          customer: { name: 'Prospective client' },
          details: [
            { label: 'Space', value: findCategory(config.category).name },
            { label: 'Layout', value: findLayout(config.layout).name },
            {
              label: 'Room size',
              value: `${config.room.length.toFixed(2)} × ${config.room.width.toFixed(2)} × ${config.room.height.toFixed(2)} m`,
            },
            { label: 'Materials', value: materials.map((material) => material.name).join(', ') },
          ],
          lines: estimate.lines.map((line) => ({ label: line.label, basis: line.basis, amount: line.amount })),
          total: estimate.total,
          notes: [
            'Rates shown are demonstration values configured in the studio.',
            'A final measured quotation follows site verification, drawings and confirmed material selections.',
          ],
        },
        `pavan-interiors-quotation-${config.category}-${config.layout}.pdf`,
      )
      setPdfStatus('Quotation PDF downloaded.')
    } catch {
      setPdfStatus('Could not create the quotation PDF. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  const share = async () => {
    const encoded = encodeURIComponent(JSON.stringify(config))
    const link = `${window.location.origin}${window.location.pathname}#design=${encoded}`
    try {
      await navigator.clipboard.writeText(link)
      setStatus('Shareable design link copied to clipboard.')
    } catch {
      window.prompt('Copy this shareable design link:', link)
    }
  }

  const download = () => {
    const payload = {
      category: findCategory(config.category).name,
      layout: findLayout(config.layout).name,
      generatedAt: new Date().toISOString(),
      estimate,
      config,
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `pavan-interiors-${config.category}-${config.layout}.json`
    anchor.click()
    URL.revokeObjectURL(url)
    setStatus('Design configuration downloaded.')
  }

  return (
    <>
      <ControlSection title="Live Summary" eyebrow="Your selection" defaultOpen>
        <div className="grid gap-4 lg:grid-cols-[1.05fr_1fr]">
          <div className="rounded-2xl border border-gold/25 bg-gradient-to-br from-gold/10 via-white to-white p-5 sm:p-6">
            <span className="eyebrow !text-[9px]">Current design</span>
            <h3 className="mt-3 font-display text-3xl text-ink sm:text-4xl">{findCategory(config.category).name}</h3>
            <p className="mt-1 text-[11px] text-ink/50">{findLayout(config.layout).name} · {paletteName}</p>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              {summaryRows.map((row) => (
                <div key={row.label} className="rounded-xl bg-cream/80 p-3">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">{row.label}</dt>
                  <dd className="mt-1 text-[11px] font-semibold text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {finishSelections.map((item) => (
              <div key={item.label} className="rounded-xl border border-ink/10 bg-white p-3">
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">{item.label}</span>
                <span className="mt-1 block text-[11px] font-semibold text-ink">{item.value}</span>
              </div>
            ))}
            <div className="rounded-xl border border-gold/25 bg-gold/6 p-3 sm:col-span-2">
              <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">Accessories</span>
              <span className="mt-1 block text-[11px] font-semibold text-ink">
                {selectedAccessories.length ? selectedAccessories.map((item) => item.name).join(', ') : 'None selected'}
              </span>
            </div>
          </div>
        </div>
      </ControlSection>

      <ControlSection title="Budget Estimation" eyebrow="Indicative pricing" defaultOpen>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-2">
            {estimate.lines.map((line) => (
              <div key={line.id} className="flex items-start justify-between gap-3 border-b border-ink/8 pb-2 text-[11px] leading-5">
                <span className="min-w-0">
                  <span className="block font-semibold text-ink/75">{line.label}</span>
                  <span className="block text-[10px] text-ink/40">{line.basis}</span>
                </span>
                <span className="shrink-0 font-semibold text-ink">{formatCurrency(line.amount)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3 pt-2 text-[11px] font-semibold text-ink/70">
              <span>Subtotal before contingency</span>
              <span>{formatCurrency(estimate.subtotal)}</span>
            </div>
            <p className="pt-2 text-[10px] leading-5 text-ink/45">
              Rates are configured in the admin dashboard. The final quotation is measured and confirmed by the studio after site verification.
            </p>
          </div>
          <div className="rounded-3xl bg-ink p-6 text-ivory">
            <span className="eyebrow !text-gold">Indicative total</span>
            <p className="mt-4 font-display text-4xl text-ivory">{formatCurrency(estimate.total)}</p>
            <p className="mt-3 text-[10px] leading-5 text-ivory/55">
              Demo rates only. This estimate is for planning and is not a final price.
            </p>
            <div className="mt-5 space-y-2 border-t border-ivory/15 pt-4 text-[10px] text-ivory/55">
              <div className="flex items-center justify-between gap-3">
                <span>Selected layout factor</span>
                <span className="font-semibold text-ivory">{findLayout(config.layout).complexity.toFixed(2)}×</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Add-ons included</span>
                <span className="font-semibold text-ivory">{selectedAccessories.length}</span>
              </div>
            </div>
          </div>
        </div>
      </ControlSection>

      <ControlSection title="Save & Quotation Actions" eyebrow="Finish" defaultOpen>
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <button type="button" onClick={resetDesign} className="btn btn-outline !min-h-[2.8rem] !text-[10px]">
              <RotateCcw size={14} /> Reset Design
            </button>
            <button type="button" onClick={() => void share()} className="btn btn-outline !min-h-[2.8rem] !text-[10px]">
              <Share2 size={14} /> Share Design
            </button>
            <button type="button" onClick={() => void downloadPdf()} disabled={downloading} className="btn btn-outline !min-h-[2.8rem] !text-[10px]">
              <Download size={14} /> {downloading ? 'Preparing…' : 'Download PDF'}
            </button>
            <button type="button" onClick={download} className="btn btn-outline !min-h-[2.8rem] !text-[10px]">
              <Download size={14} /> Download Configuration
            </button>
            <button type="button" onClick={() => setQuoteOpen(true)} className="btn btn-gold !min-h-[2.8rem] !text-[10px] sm:col-span-2 xl:col-span-1">
              <FileText size={14} /> Request Formal Quotation
            </button>
          </div>
          {pdfStatus && <p className="text-[10px] leading-4 text-ink/55">{pdfStatus}</p>}

          <label className="block rounded-2xl border border-ink/10 bg-cream/70 p-4">
            <span className="field-label !text-[10px]">Design name</span>
            <span className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input className="field !min-h-[2.8rem] !text-[11px]" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Warm Walnut Kitchen" />
              <button type="button" onClick={save} className="btn btn-gold !min-h-[2.8rem] !text-[10px]">
                <Bookmark size={14} /> Save Design
              </button>
            </span>
          </label>

          {status && <p className="flex items-center gap-2 text-[10px] leading-4 text-ink/55"><Copy size={12} className="shrink-0 text-gold" />{status}</p>}

          {saved.length > 0 && (
            <div className="space-y-2">
              <p className="field-label !text-[9px]">Saved in this browser</p>
              <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {saved.slice(0, 6).map((snapshot) => (
                  <div key={snapshot.id} className="flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-white px-3 py-2">
                    <button type="button" onClick={() => { loadSnapshot(snapshot); setStatus(`Loaded “${snapshot.name}”.`) }} className="min-w-0 text-left">
                      <span className="block truncate text-[10px] font-semibold text-ink">{snapshot.name}</span>
                      <span className="block text-[9px] text-ink/40">{new Date(snapshot.createdAt).toLocaleDateString('en-IN')}</span>
                    </button>
                    <button type="button" onClick={() => deleteSnapshot(snapshot.id)} aria-label={`Delete ${snapshot.name}`} className="text-ink/35 hover:text-red-600"><Trash2 size={13} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </ControlSection>
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} getPreview={getPreview} />
    </>
  )
}
