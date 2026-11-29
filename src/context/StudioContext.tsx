import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  applyLayout,
  createDefaultConfig,
  findTheme,
  normalizeConfig,
} from '../lib/studio/data'
import type {
  StudioCategoryId,
  StudioConfig,
  StudioLayoutId,
  StudioSnapshot,
} from '../lib/studio/types'
import { readJSON, writeJSON } from '../lib/utils'

const STORAGE_KEY = 'pavan_studio_designs_v2'

type StudioContextValue = {
  config: StudioConfig
  saved: StudioSnapshot[]
  setCategory: (category: StudioCategoryId) => void
  setLayout: (layout: StudioLayoutId) => void
  setTheme: (themeId: string) => void
  update: (patch: Partial<StudioConfig>) => void
  updateRoom: (patch: Partial<StudioConfig['room']>) => void
  updateKitchen: (patch: Partial<StudioConfig['kitchen']>) => void
  updateWardrobe: (patch: Partial<StudioConfig['wardrobe']>) => void
  updateTv: (patch: Partial<StudioConfig['tv']>) => void
  updateLiving: (patch: Partial<StudioConfig['living']>) => void
  updateDining: (patch: Partial<StudioConfig['dining']>) => void
  updatePooja: (patch: Partial<StudioConfig['pooja']>) => void
  toggleAccessory: (id: string) => void
  setConfig: (config: StudioConfig) => void
  reset: () => void
  saveSnapshot: (name: string) => StudioSnapshot
  loadSnapshot: (snapshot: StudioSnapshot) => void
  deleteSnapshot: (id: string) => void
}

const StudioContext = createContext<StudioContextValue | null>(null)

const readSharedConfig = (): StudioConfig | null => {
  if (typeof window === 'undefined' || !window.location.hash.startsWith('#design=')) return null
  try {
    const raw = decodeURIComponent(window.location.hash.slice('#design='.length))
    return normalizeConfig(JSON.parse(raw))
  } catch {
    return null
  }
}

export const StudioProvider = ({ children }: { children: ReactNode }) => {
  const [config, setConfigState] = useState<StudioConfig>(() => readSharedConfig() ?? createDefaultConfig())
  const [saved, setSaved] = useState<StudioSnapshot[]>(() => readJSON<StudioSnapshot[]>(STORAGE_KEY, []))

  useEffect(() => {
    writeJSON(STORAGE_KEY, saved)
  }, [saved])

  const setConfig = useCallback((next: StudioConfig) => setConfigState(normalizeConfig(next)), [])

  const update = useCallback((patch: Partial<StudioConfig>) => {
    setConfigState((current) => ({ ...current, ...patch }))
  }, [])

  const updateRoom = useCallback((patch: Partial<StudioConfig['room']>) => {
    setConfigState((current) => ({ ...current, room: { ...current.room, ...patch } }))
  }, [])

  const updateKitchen = useCallback((patch: Partial<StudioConfig['kitchen']>) => {
    setConfigState((current) => ({ ...current, kitchen: { ...current.kitchen, ...patch } }))
  }, [])

  const updateWardrobe = useCallback((patch: Partial<StudioConfig['wardrobe']>) => {
    setConfigState((current) => ({ ...current, wardrobe: { ...current.wardrobe, ...patch } }))
  }, [])

  const updateTv = useCallback((patch: Partial<StudioConfig['tv']>) => {
    setConfigState((current) => ({ ...current, tv: { ...current.tv, ...patch } }))
  }, [])

  const setCategory = useCallback((category: StudioCategoryId) => {
    setConfigState(createDefaultConfig(category))
  }, [])

  const setLayout = useCallback((layout: StudioLayoutId) => {
    setConfigState((current) => applyLayout(current, current.category, layout))
  }, [])

  const setTheme = useCallback((themeId: string) => {
    const theme = findTheme(themeId)
    setConfigState((current) => ({
      ...current,
      theme: theme.id,
      lowerShutter: theme.lower,
      upperShutter: theme.upper,
      countertop: theme.countertop,
      handle: theme.handle,
      wallPaint: theme.wall,
      flooring: theme.flooring,
    }))
  }, [])

  const updateLiving = useCallback((patch: Partial<StudioConfig['living']>) => {
    setConfigState((current) => ({ ...current, living: { ...current.living, ...patch } }))
  }, [])

  const updateDining = useCallback((patch: Partial<StudioConfig['dining']>) => {
    setConfigState((current) => ({ ...current, dining: { ...current.dining, ...patch } }))
  }, [])

  const updatePooja = useCallback((patch: Partial<StudioConfig['pooja']>) => {
    setConfigState((current) => ({ ...current, pooja: { ...current.pooja, ...patch } }))
  }, [])

  const toggleAccessory = useCallback((id: string) => {
    setConfigState((current) => ({
      ...current,
      accessories: current.accessories.includes(id)
        ? current.accessories.filter((item) => item !== id)
        : [...current.accessories, id],
    }))
  }, [])

  const reset = useCallback(() => {
    setConfigState(createDefaultConfig())
  }, [])

  const saveSnapshot = useCallback((name: string) => {
    const snapshot: StudioSnapshot = {
      id: `studio-${Date.now()}`,
      name: name.trim() || `Design ${new Date().toLocaleDateString('en-IN')}`,
      config: normalizeConfig(config),
      createdAt: new Date().toISOString(),
    }
    setSaved((current) => [snapshot, ...current].slice(0, 24))
    return snapshot
  }, [config])

  const loadSnapshot = useCallback((snapshot: StudioSnapshot) => {
    setConfigState(normalizeConfig(snapshot.config))
  }, [])

  const deleteSnapshot = useCallback((id: string) => {
    setSaved((current) => current.filter((item) => item.id !== id))
  }, [])

  const value = useMemo<StudioContextValue>(
    () => ({
      config,
      saved,
      setCategory,
      setLayout,
      setTheme,
      update,
      updateRoom,
      updateKitchen,
      updateWardrobe,
      updateTv,
      updateLiving,
      updateDining,
      updatePooja,
      toggleAccessory,
      setConfig,
      reset,
      saveSnapshot,
      loadSnapshot,
      deleteSnapshot,
    }),
    [config, saved, setCategory, setLayout, setTheme, update, updateRoom, updateKitchen, updateWardrobe, updateTv, updateLiving, updateDining, updatePooja, toggleAccessory, setConfig, reset, saveSnapshot, loadSnapshot, deleteSnapshot],
  )

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export const useStudio = () => {
  const context = useContext(StudioContext)
  if (!context) throw new Error('useStudio must be used inside StudioProvider')
  return context
}
