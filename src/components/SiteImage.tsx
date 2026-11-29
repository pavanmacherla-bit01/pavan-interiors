import { useState } from 'react'
import type { CSSProperties } from 'react'
import { IMAGE_FALLBACKS, inferImageCategory } from '../lib/imageFallbacks'
import type { ImageCategory } from '../lib/imageFallbacks'

type Props = {
  src?: string
  alt: string
  className?: string
  wrapperClassName?: string
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
  decoding?: 'async' | 'sync' | 'auto'
  category?: ImageCategory
  hint?: string
  fallbackSrc?: string
  style?: CSSProperties
}

type ImageState = {
  source: string
  currentSrc: string
  loaded: boolean
  failed: boolean
}

export const SiteImage = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
  category,
  hint,
  fallbackSrc,
  style,
}: Props) => {
  const resolvedCategory = category ?? inferImageCategory(src, hint)
  const fallback = fallbackSrc ?? IMAGE_FALLBACKS[resolvedCategory]
  const initialSrc = src || fallback
  const [state, setState] = useState<ImageState>(() => ({
    source: initialSrc,
    currentSrc: initialSrc,
    loaded: false,
    failed: false,
  }))

  const activeState =
    state.source === initialSrc
      ? state
      : { source: initialSrc, currentSrc: initialSrc, loaded: false, failed: false }

  if (state.source !== initialSrc) setState(activeState)

  const handleRef = (node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth > 0 && !activeState.loaded) {
      setState((current) => (current.loaded ? current : { ...current, loaded: true }))
    }
  }

  const handleLoad = () => {
    setState((current) => (current.loaded ? current : { ...current, loaded: true }))
  }

  const handleError = () => {
    if (activeState.currentSrc !== fallback) {
      setState((current) => ({
        ...current,
        currentSrc: fallback,
        loaded: false,
        failed: false,
      }))
      return
    }
    setState((current) => ({ ...current, failed: true }))
  }

  return (
    <span className={`relative block overflow-hidden bg-charcoal/10 ${wrapperClassName}`}>
      {!activeState.loaded && !activeState.failed && (
        <span aria-hidden="true" className="image-skeleton pointer-events-none absolute inset-0 z-10" />
      )}
      {activeState.failed ? (
        <span
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ink/90 via-charcoal to-ink/70 px-4 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/70"
        >
          Image unavailable
        </span>
      ) : (
        <img
          key={activeState.currentSrc}
          ref={handleRef}
          src={activeState.currentSrc}
          alt={alt}
          className={className}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding={decoding}
          onLoad={handleLoad}
          onError={handleError}
          style={style}
        />
      )}
    </span>
  )
}
