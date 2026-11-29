import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  defaultPricing,
  defaultSiteContent,
  demoProjects,
  designCategories,
  designs,
  propertyTypes,
  sampleReviews,
  services,
} from '../lib/data'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import type { StudioMaterialRow, StudioRateRow } from '../lib/studio/types'
import type {
  Design,
  PricingRow,
  ProcessStep,
  Project,
  Review,
  Service,
  SiteContent,
  Stat,
} from '../lib/types'

type DataContextValue = {
  siteContent: SiteContent
  projects: Project[]
  reviews: Review[]
  services: Service[]
  propertyTypes: typeof propertyTypes
  pricing: PricingRow[]
  studioMaterials: StudioMaterialRow[]
  studioRates: StudioRateRow[]
  designs: Design[]
  designCategories: readonly string[]
  loading: boolean
  refresh: () => Promise<void>
}

const DataContext = createContext<DataContextValue | null>(null)

const asRows = (data: unknown): Record<string, unknown>[] =>
  Array.isArray(data) ? (data as Record<string, unknown>[]) : []

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [siteContent, setSiteContent] = useState<SiteContent>(defaultSiteContent)
  const [projects, setProjects] = useState<Project[]>([...demoProjects] as Project[])
  const [reviews, setReviews] = useState<Review[]>(sampleReviews)
  const [serviceList, setServiceList] = useState<Service[]>(services)
  const [propertyList, setPropertyList] = useState(propertyTypes)
  const [pricing, setPricing] = useState<PricingRow[]>(defaultPricing)
  const [studioMaterials, setStudioMaterials] = useState<StudioMaterialRow[]>([])
  const [studioRates, setStudioRates] = useState<StudioRateRow[]>([])
  const [loading, setLoading] = useState(isSupabaseConfigured)

  const refresh = useCallback(async () => {
    if (!supabase) {
      setLoading(false)
      return
    }

    setLoading(true)
    const results = await Promise.allSettled([
      supabase.from('site_content').select('key,value'),
      supabase.from('projects').select('*').eq('active', true).order('created_at', { ascending: false }),
      supabase.from('reviews').select('*').order('created_at', { ascending: false }),
      supabase.from('services').select('*').eq('active', true).order('id', { ascending: true }),
      supabase.from('property_types').select('*').eq('active', true).order('id', { ascending: true }),
      supabase.from('pricing').select('*').eq('active', true).order('id', { ascending: true }),
      supabase.from('studio_materials').select('*').eq('active', true).order('id', { ascending: true }),
      supabase.from('studio_rates').select('*').eq('active', true).order('key', { ascending: true }),
    ])

    const values = results.map((result) => (result.status === 'fulfilled' ? result.value : null))

    const contentRows = asRows(values[0]?.data)
    if (contentRows.length) {
      const overrides = contentRows.reduce<Record<string, unknown>>((acc, row) => {
        acc[String(row.key)] = row.value
        return acc
      }, {})
      setSiteContent({ ...defaultSiteContent, ...overrides } as SiteContent)
    }

    const projectRows = asRows(values[1]?.data)
    if (projectRows.length) {
      setProjects(
        projectRows.map((row) => ({
          ...(row as unknown as Project),
          propertyType: String(row.property_type ?? row.propertyType ?? ''),
          images: Array.isArray(row.images) ? (row.images as string[]) : [],
        })),
      )
    }

    const reviewRows = asRows(values[2]?.data)
    const verifiedReviews = reviewRows
      .filter((row) => row.verified === true)
      .map((row) => ({
        ...(row as unknown as Review),
        projectType: String(row.project_type ?? row.projectType ?? ''),
        demo: false,
      }))
    setReviews([...verifiedReviews, ...sampleReviews])

    const serviceRows = asRows(values[3]?.data)
    if (serviceRows.length) setServiceList(serviceRows as unknown as Service[])

    const propertyRows = asRows(values[4]?.data)
    if (propertyRows.length) {
      setPropertyList(
        propertyRows.map((row) => ({
          ...(row as unknown as (typeof propertyTypes)[number]),
          rooms: Array.isArray(row.rooms) ? (row.rooms as string[]) : [],
        })),
      )
    }

    const pricingRows = asRows(values[5]?.data)
    if (pricingRows.length) setPricing(pricingRows as unknown as PricingRow[])

    const studioMaterialRows = asRows(values[6]?.data)
    if (studioMaterialRows.length) setStudioMaterials(studioMaterialRows as unknown as StudioMaterialRow[])

    const studioRateRows = asRows(values[7]?.data)
    if (studioRateRows.length) setStudioRates(studioRateRows as unknown as StudioRateRow[])

    setLoading(false)
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => void refresh(), 0)
    return () => window.clearTimeout(timer)
  }, [refresh])

  const value = useMemo<DataContextValue>(
    () => ({
      siteContent,
      projects,
      reviews,
      services: serviceList,
      propertyTypes: propertyList,
      pricing,
      studioMaterials,
      studioRates,
      designs,
      designCategories,
      loading,
      refresh,
    }),
    [
      siteContent,
      projects,
      reviews,
      serviceList,
      propertyList,
      pricing,
      studioMaterials,
      studioRates,
      loading,
      refresh,
    ],
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) throw new Error('useData must be used inside DataProvider')
  return context
}

export type { ProcessStep, Stat }
