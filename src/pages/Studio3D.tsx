import { Component, Suspense, lazy, useCallback, useRef, useState } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { Hand, Maximize2, MousePointer2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import { StudioProvider, useStudio } from '../context/StudioContext'
import { StudioControls } from '../components/studio3d/StudioControls'
import { findCategory } from '../lib/studio/data'
import type { StudioConfig, ViewerAction, ViewPreset } from '../lib/studio/types'
import { useSEO } from '../lib/seo'

const StudioCanvas = lazy(() => import('../components/studio3d/StudioCanvas'))

const views: ViewPreset[] = ['Perspective', 'Front', 'Side', 'Top', 'Corner', 'Reset']

class CanvasErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('3D studio error', error, info)
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#e8e2d8] p-8 text-center">
          <div>
            <p className="font-display text-2xl text-ink">3D preview unavailable</p>
            <p className="mt-2 text-xs text-ink/60">Reload the page or enable WebGL in your browser.</p>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

const canUseWebGL = () => {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

const StudioPage = () => {
  useSEO('Explore Every Design in 3D', 'Design your dream interiors. Customize every detail. Experience your home before it is built.')
  const { config, setCategory } = useStudio()
  const [view, setView] = useState<ViewPreset>('Perspective')
  const [action, setAction] = useState<ViewerAction>({ type: 'zoomIn', nonce: 0 })
  const [panMode, setPanMode] = useState(false)
  const [webgl] = useState(canUseWebGL)
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const category = findCategory(config.category)
  const onCanvasReady = useCallback((canvas: HTMLCanvasElement) => {
    canvasRef.current = canvas
  }, [])
  const onViewHandled = useCallback(() => setView('Perspective'), [])
  const zoom = (type: 'zoomIn' | 'zoomOut') => setAction((current) => ({ type, nonce: current.nonce + 1 }))
  const capturePreview = useCallback(() => canvasRef.current?.toDataURL('image/jpeg', 0.72), [])

  const toggleFullscreen = async () => {
    if (!containerRef.current) return
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await containerRef.current.requestFullscreen()
    } catch {
      return
    }
  }

  return (
    <main className="bg-cream">
      <section className="pt-8 md:pt-12">
        <div className="container-x">
          <div className="mx-auto w-full lg:w-[84%]">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">Interactive design studio</span>
                <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Explore Every Design in 3D</h1>
              </div>
              <p className="max-w-md text-[11px] leading-6 text-ink/50 sm:text-xs">
                Design your dream interiors. Customize every detail. Experience your home before it is built.
              </p>
            </div>

            <div ref={containerRef} className="relative h-[440px] overflow-hidden rounded-[28px] border border-ink/10 bg-[#e8e2d8] shadow-[0_40px_100px_-60px_rgba(11,10,9,0.7)] md:h-[620px] xl:h-[720px]">
              {webgl ? (
                <CanvasErrorBoundary>
                  <Suspense fallback={<div className="flex h-full items-center justify-center text-[11px] uppercase tracking-[0.2em] text-ink/40">Loading 3D studio…</div>}>
                    <StudioCanvas config={config} view={view} action={action} panMode={panMode} onCanvasReady={onCanvasReady} onViewHandled={onViewHandled} />
                  </Suspense>
                </CanvasErrorBoundary>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-ink/60">WebGL is unavailable in this browser.</div>
              )}
              <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-2 sm:left-6 sm:top-6">
                <span className="rounded-full bg-ink/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">{category.name}</span>
                <span className="rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">{view} view</span>
              </div>
              <div className="absolute right-4 top-4 flex flex-col gap-2 sm:right-6 sm:top-6">
                <button type="button" onClick={() => zoom('zoomIn')} aria-label="Zoom in" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-sm transition-colors hover:bg-white"><ZoomIn size={16} /></button>
                <button type="button" onClick={() => zoom('zoomOut')} aria-label="Zoom out" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-sm transition-colors hover:bg-white"><ZoomOut size={16} /></button>
                <button
                  type="button"
                  onClick={() => setPanMode((current) => !current)}
                  aria-label={panMode ? 'Switch to orbit mode' : 'Switch to pan mode'}
                  className={`flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-colors ${panMode ? 'bg-ink text-white' : 'bg-white/95 text-ink hover:bg-white'}`}
                >
                  {panMode ? <Hand size={16} /> : <MousePointer2 size={16} />}
                </button>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 sm:bottom-6 sm:left-6 sm:right-6">
                <span className="rounded-full bg-ink/75 px-3 py-1.5 text-[10px] text-white/80">Drag to rotate · Scroll or pinch to zoom · Right-drag to pan</span>
                <button type="button" onClick={() => void toggleFullscreen()} className="flex h-9 items-center gap-2 rounded-full bg-white/95 px-3 text-[10px] font-bold uppercase tracking-wider text-ink">
                  <Maximize2 size={14} /> Fullscreen
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {views.map((item) => {
                const label = item === 'Reset' ? 'Reset View' : item
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setView(item)}
                    className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors ${
                      view === item ? 'border-ink bg-ink text-white' : 'border-ink/12 bg-white text-ink/60 hover:border-gold'
                    }`}
                  >
                    {item === 'Reset' && <RotateCcw size={12} />}
                    {label}
                  </button>
                )
              })}
            </div>

            <div className="no-scrollbar -mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-2">
              {['kitchens', 'bedrooms', 'wardrobes', 'tv-units', 'living-rooms', 'bathrooms', 'dining-rooms', 'pooja-rooms'].map((id) => {
                const item = findCategory(id as StudioConfig['category'])
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCategory(item.id)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                      config.category === item.id ? 'border-ink bg-ink text-white' : 'border-ink/12 bg-white text-ink/60 hover:border-gold'
                    }`}
                  >
                    {item.name}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 pt-8 md:pb-28 md:pt-10">
        <div className="container-x">
          <StudioControls getPreview={capturePreview} />
        </div>
      </section>
    </main>
  )
}

export default function Studio3D() {
  return (
    <StudioProvider>
      <StudioPage />
    </StudioProvider>
  )
}
