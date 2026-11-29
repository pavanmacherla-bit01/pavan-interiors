import { useCallback, useEffect, useState } from 'react'
import {
  CalendarCheck,
  Calculator,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Palette,
  Settings,
  Star,
  Tags,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { CrudManager } from '../components/admin/CrudManager'
import { AdminGuard } from '../components/AdminGuard'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { defaultSiteContent } from '../lib/data'
import { supabase } from '../lib/supabase'
import { useSEO } from '../lib/seo'

type TabKey =
  | 'overview'
  | 'bookings'
  | 'enquiries'
  | 'estimates'
  | 'projects'
  | 'services'
  | 'properties'
  | 'pricing'
  | 'studioMaterials'
  | 'studioRates'
  | 'studioConfigs'
  | 'reviews'
  | 'content'

const tabs: { key: TabKey; label: string; icon: LucideIcon }[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'bookings', label: 'Bookings', icon: CalendarCheck },
  { key: 'enquiries', label: 'Enquiries', icon: MessageSquare },
  { key: 'estimates', label: 'Estimates', icon: Calculator },
  { key: 'projects', label: 'Projects', icon: FolderKanban },
  { key: 'services', label: 'Services', icon: Wrench },
  { key: 'properties', label: 'Property Types', icon: Tags },
  { key: 'pricing', label: 'Pricing', icon: FileText },
  { key: 'studioMaterials', label: 'Studio Materials', icon: Palette },
  { key: 'studioRates', label: 'Studio Rates', icon: Calculator },
  { key: 'studioConfigs', label: 'Studio Designs', icon: FileText },
  { key: 'reviews', label: 'Reviews', icon: Star },
  { key: 'content', label: 'Site Content', icon: Settings },
]

const statusOptions = ['new', 'contacted', 'in_progress', 'confirmed', 'completed', 'cancelled']

const Overview = ({ onNavigate }: { onNavigate: (tab: TabKey) => void }) => {
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [error, setError] = useState('')

  useEffect(() => {
    const client = supabase
    if (!client) return
    const tables = ['bookings', 'enquiries', 'estimates', 'studio_configs', 'projects', 'reviews']
    Promise.all(
      tables.map((table) => client.from(table).select('*', { count: 'exact', head: true })),
    ).then((results) => {
      const next: Record<string, number> = {}
      results.forEach((result, index) => {
        if (result.error) setError(result.error.message)
        next[tables[index]] = result.count ?? 0
      })
      setCounts(next)
    })
  }, [])

  const cards: { key: TabKey; label: string; value: number; icon: LucideIcon }[] = [
    { key: 'bookings', label: 'Consultation bookings', value: counts.bookings ?? 0, icon: CalendarCheck },
    { key: 'enquiries', label: 'Enquiries', value: counts.enquiries ?? 0, icon: MessageSquare },
    { key: 'estimates', label: 'Saved estimates', value: counts.estimates ?? 0, icon: Calculator },
    { key: 'studioConfigs', label: 'Studio designs', value: counts.studio_configs ?? 0, icon: Palette },
    { key: 'projects', label: 'Projects', value: counts.projects ?? 0, icon: FolderKanban },
    { key: 'reviews', label: 'Reviews', value: counts.reviews ?? 0, icon: Star },
  ]

  return (
    <div>
      <h2 className="text-2xl text-ink">Dashboard overview</h2>
      <p className="mt-1 text-xs text-ink/55">Live record counts from your Supabase database.</p>
      {error && <p className="mt-4 border border-red-200 bg-red-50 p-3 text-xs text-red-700">{error}</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <button key={card.key} type="button" onClick={() => onNavigate(card.key)} className="border border-ink/10 bg-white p-6 text-left transition-all hover:border-gold/50 hover:shadow-lg">
            <card.icon size={22} className="text-gold" strokeWidth={1.4} />
            <p className="mt-5 font-display text-4xl text-ink">{card.value}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-ink/45">{card.label}</p>
          </button>
        ))}
      </div>
      <div className="mt-6 border border-gold/35 bg-gold/10 p-5 text-xs leading-6 text-ink/65">
        Use the sidebar to manage each content type. Changes made here are written directly to Supabase and protected by row level security policies.
      </div>
    </div>
  )
}

const AdminContent = () => {
  useSEO('Admin Dashboard', 'Manage bookings, enquiries, projects, pricing and site content.')
  const { signOut, user } = useAuth()
  const { propertyTypes, refresh } = useData()
  const [tab, setTab] = useState<TabKey>('overview')
  const propertyNames = propertyTypes.map((item) => item.name)
  const refreshData = useCallback(() => void refresh(), [refresh])

  return (
    <div className="min-h-[80vh] bg-cream py-8">
      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
          <div>
            <span className="eyebrow">Admin dashboard</span>
            <h1 className="mt-2 text-3xl text-ink">Studio control panel</h1>
            <p className="mt-1 text-xs text-ink/45">Signed in as {user?.email ?? 'administrator'}</p>
          </div>
          <button type="button" onClick={() => void signOut()} className="btn btn-outline !min-h-[2.4rem] !px-3 !text-[10px]">
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 lg:sticky lg:top-24 lg:h-fit lg:flex-col" aria-label="Admin sections">
            {tabs.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`flex shrink-0 items-center gap-2 border px-3 py-2.5 text-[11px] font-semibold transition-colors ${
                  tab === item.key ? 'border-ink bg-ink text-white' : 'border-ink/10 bg-white text-ink/60 hover:border-gold/50'
                }`}
              >
                <item.icon size={14} /> {item.label}
              </button>
            ))}
          </nav>

          <div className="min-w-0 border border-ink/10 bg-white p-5 md:p-7">
            {tab === 'overview' && <Overview onNavigate={setTab} />}

            {tab === 'bookings' && (
              <CrudManager
                table="bookings"
                title="Consultation bookings"
                description="Review and update the status of every consultation request."
                columns={[
                  { key: 'full_name', label: 'Client' },
                  { key: 'mobile', label: 'Mobile' },
                  { key: 'property_type', label: 'Property' },
                  { key: 'preferred_date', label: 'Date' },
                  { key: 'status', label: 'Status' },
                  { key: 'created_at', label: 'Received' },
                ]}
                fields={[
                  { key: 'full_name', label: 'Full name', type: 'text' },
                  { key: 'mobile', label: 'Mobile', type: 'text' },
                  { key: 'email', label: 'Email', type: 'text' },
                  { key: 'city', label: 'City', type: 'text' },
                  { key: 'property_type', label: 'Property type', type: 'select', options: [...propertyNames, 'Other'] },
                  { key: 'property_area', label: 'Area (sq ft)', type: 'text' },
                  { key: 'preferred_date', label: 'Preferred date', type: 'text' },
                  { key: 'preferred_time', label: 'Preferred time', type: 'text' },
                  { key: 'design_requirements', label: 'Requirements', type: 'textarea' },
                  { key: 'budget_range', label: 'Budget range', type: 'text' },
                  { key: 'message', label: 'Additional message', type: 'textarea' },
                  { key: 'status', label: 'Status', type: 'select', options: statusOptions },
                ]}
                defaults={{ status: 'new' }}
                orderBy="created_at"
                searchKeys={['full_name', 'mobile', 'email', 'city']}
              />
            )}

            {tab === 'enquiries' && (
              <CrudManager
                table="enquiries"
                title="Enquiries"
                description="Contact messages and quotation requests."
                columns={[
                  { key: 'type', label: 'Type' },
                  { key: 'name', label: 'Name' },
                  { key: 'subject', label: 'Subject' },
                  { key: 'status', label: 'Status' },
                  { key: 'created_at', label: 'Received' },
                ]}
                fields={[
                  { key: 'type', label: 'Type', type: 'select', options: ['contact', 'quotation'] },
                  { key: 'name', label: 'Name', type: 'text' },
                  { key: 'email', label: 'Email', type: 'text' },
                  { key: 'mobile', label: 'Mobile', type: 'text' },
                  { key: 'subject', label: 'Subject', type: 'text' },
                  { key: 'message', label: 'Message', type: 'textarea' },
                  { key: 'details', label: 'Structured details (JSON)', type: 'json' },
                  { key: 'status', label: 'Status', type: 'select', options: statusOptions },
                ]}
                defaults={{ type: 'contact', status: 'new', details: {} }}
                orderBy="created_at"
                searchKeys={['name', 'email', 'subject']}
              />
            )}

            {tab === 'estimates' && (
              <CrudManager
                table="estimates"
                title="Saved estimates"
                description="Budget calculations submitted by visitors."
                columns={[
                  { key: 'name', label: 'Name' },
                  { key: 'total', label: 'Total' },
                  { key: 'email', label: 'Email' },
                  { key: 'created_at', label: 'Submitted' },
                ]}
                fields={[
                  { key: 'name', label: 'Name', type: 'text' },
                  { key: 'email', label: 'Email', type: 'text' },
                  { key: 'mobile', label: 'Mobile', type: 'text' },
                  { key: 'total', label: 'Estimated total', type: 'number' },
                  { key: 'breakdown', label: 'Breakdown (JSON)', type: 'json' },
                  { key: 'inputs', label: 'Inputs (JSON)', type: 'json' },
                ]}
                defaults={{ breakdown: {}, inputs: {} }}
                orderBy="created_at"
                searchKeys={['name', 'email', 'mobile']}
              />
            )}

            {tab === 'projects' && (
              <CrudManager
                table="projects"
                title="Projects"
                description="Add, edit and photograph portfolio projects. Images upload to the project-images storage bucket."
                columns={[
                  { key: 'title', label: 'Title' },
                  { key: 'category', label: 'Category' },
                  { key: 'location', label: 'Location' },
                  { key: 'active', label: 'Active' },
                ]}
                fields={[
                  { key: 'title', label: 'Title', type: 'text' },
                  { key: 'slug', label: 'URL slug', type: 'text', help: 'Lowercase and hyphen separated.' },
                  { key: 'category', label: 'Category', type: 'text' },
                  { key: 'property_type', label: 'Property type', type: 'text' },
                  { key: 'style', label: 'Design style', type: 'text' },
                  { key: 'location', label: 'Location', type: 'text' },
                  { key: 'description', label: 'Description', type: 'textarea', full: true },
                  { key: 'images', label: 'Image URLs (one per line)', type: 'list', full: true },
                  { key: 'featured', label: 'Featured', type: 'checkbox' },
                  { key: 'active', label: 'Active', type: 'checkbox' },
                  { key: 'demo', label: 'Mark as demo content', type: 'checkbox' },
                ]}
                defaults={{ images: [], active: true, featured: false, demo: false }}
                orderBy="created_at"
                searchKeys={['title', 'category', 'location']}
                uploadBucket="project-images"
                uploadField="images"
                uploadToArray
                onChanged={refreshData}
              />
            )}

            {tab === 'services' && (
              <CrudManager
                table="services"
                title="Services"
                description="Service titles, descriptions and icons shown throughout the site."
                columns={[
                  { key: 'title', label: 'Service' },
                  { key: 'icon', label: 'Icon' },
                  { key: 'active', label: 'Active' },
                ]}
                fields={[
                  { key: 'title', label: 'Title', type: 'text' },
                  { key: 'description', label: 'Description', type: 'textarea', full: true },
                  { key: 'icon', label: 'Icon name', type: 'select', options: ['Home', 'CookingPot', 'BedDouble', 'Sofa', 'Bath', 'Tv', 'Layers', 'Building2', 'Box', 'Ruler'] },
                  { key: 'image', label: 'Image URL', type: 'url' },
                  { key: 'active', label: 'Active', type: 'checkbox' },
                ]}
                defaults={{ active: true, icon: 'Home' }}
                searchKeys={['title', 'description']}
                onChanged={refreshData}
              />
            )}

            {tab === 'properties' && (
              <CrudManager
                table="property_types"
                title="Property categories"
                description="Property types used by the explorer and budget calculator."
                columns={[
                  { key: 'name', label: 'Name' },
                  { key: 'slug', label: 'Slug' },
                  { key: 'budget_range', label: 'Budget range' },
                  { key: 'active', label: 'Active' },
                ]}
                fields={[
                  { key: 'name', label: 'Name', type: 'text' },
                  { key: 'slug', label: 'Slug', type: 'text' },
                  { key: 'description', label: 'Description', type: 'textarea', full: true },
                  { key: 'image', label: 'Image URL', type: 'url' },
                  { key: 'rooms', label: 'Rooms (one per line)', type: 'list', full: true },
                  { key: 'budget_range', label: 'Budget range label', type: 'text' },
                  { key: 'active', label: 'Active', type: 'checkbox' },
                ]}
                defaults={{ rooms: [], active: true }}
                searchKeys={['name', 'slug']}
                onChanged={refreshData}
              />
            )}

            {tab === 'pricing' && (
              <CrudManager
                table="pricing"
                title="Budget pricing"
                description="These rates feed the public budget calculator. Edit values to match real business pricing."
                columns={[
                  { key: 'label', label: 'Item' },
                  { key: 'basic', label: 'Basic' },
                  { key: 'standard', label: 'Standard' },
                  { key: 'premium', label: 'Premium' },
                  { key: 'luxury', label: 'Luxury' },
                ]}
                fields={[
                  { key: 'key', label: 'Internal key', type: 'text' },
                  { key: 'label', label: 'Display label', type: 'text' },
                  { key: 'category', label: 'Category', type: 'select', options: ['base', 'addon'] },
                  { key: 'unit', label: 'Unit', type: 'text' },
                  { key: 'basic', label: 'Basic', type: 'number' },
                  { key: 'standard', label: 'Standard', type: 'number' },
                  { key: 'premium', label: 'Premium', type: 'number' },
                  { key: 'luxury', label: 'Luxury', type: 'number' },
                  { key: 'active', label: 'Active', type: 'checkbox' },
                ]}
                defaults={{ category: 'addon', unit: 'project', active: true }}
                searchKeys={['label', 'key']}
                onChanged={refreshData}
              />
            )}

            {tab === 'studioMaterials' && (
              <CrudManager
                table="studio_materials"
                title="3D studio materials"
                description="Material prices and finishes used by the live 3D studio estimate. Changes appear in the studio after refresh."
                columns={[
                  { key: 'name', label: 'Material' },
                  { key: 'category', label: 'Category' },
                  { key: 'price', label: 'Rate' },
                  { key: 'unit', label: 'Unit' },
                  { key: 'active', label: 'Active' },
                ]}
                fields={[
                  { key: 'id', label: 'Internal ID', type: 'text', help: 'Must match the material id used in the 3D studio.' },
                  { key: 'name', label: 'Display name', type: 'text' },
                  { key: 'category', label: 'Category', type: 'select', options: ['shutter', 'countertop', 'handle', 'flooring', 'other'] },
                  { key: 'color', label: 'Colour hex', type: 'text' },
                  { key: 'roughness', label: 'Roughness', type: 'number', help: '0 to 1.' },
                  { key: 'metalness', label: 'Metalness', type: 'number', help: '0 to 1.' },
                  { key: 'texture', label: 'Texture', type: 'select', options: ['', 'wood', 'marble', 'stone', 'terrazzo', 'concrete', 'tiles', 'glass'] },
                  { key: 'accent', label: 'Accent colour', type: 'text' },
                  { key: 'price', label: 'Demo rate', type: 'number' },
                  { key: 'unit', label: 'Unit', type: 'text' },
                  { key: 'active', label: 'Active', type: 'checkbox' },
                ]}
                defaults={{ category: 'shutter', color: '#d8d1c5', roughness: 0.7, metalness: 0.02, price: 0, unit: 'sq m', active: true }}
                primaryKey="id"
                searchKeys={['id', 'name', 'category']}
                onChanged={refreshData}
              />
            )}

            {tab === 'studioRates' && (
              <CrudManager
                table="studio_rates"
                title="3D studio rates"
                description="Configure carcass, installation and contingency allowances for the studio estimate."
                columns={[
                  { key: 'label', label: 'Rate' },
                  { key: 'amount', label: 'Amount' },
                  { key: 'unit', label: 'Unit' },
                  { key: 'category', label: 'Category' },
                  { key: 'active', label: 'Active' },
                ]}
                fields={[
                  { key: 'key', label: 'Internal key', type: 'text', help: 'Use kitchens_carcass, contingency, installation, etc.' },
                  { key: 'label', label: 'Display label', type: 'text' },
                  { key: 'amount', label: 'Amount', type: 'number' },
                  { key: 'unit', label: 'Unit', type: 'text' },
                  { key: 'category', label: 'Category', type: 'text' },
                  { key: 'active', label: 'Active', type: 'checkbox' },
                ]}
                defaults={{ category: 'studio', unit: 'sq m', amount: 0, active: true }}
                primaryKey="key"
                searchKeys={['key', 'label', 'category']}
                onChanged={refreshData}
              />
            )}

            {tab === 'studioConfigs' && (
              <CrudManager
                table="studio_configs"
                title="Saved 3D designs"
                description="Configurations submitted from the 3D studio quotation flow."
                columns={[
                  { key: 'name', label: 'Design' },
                  { key: 'category', label: 'Room' },
                  { key: 'layout', label: 'Layout' },
                  { key: 'estimate', label: 'Estimate' },
                  { key: 'status', label: 'Status' },
                ]}
                fields={[
                  { key: 'name', label: 'Design name', type: 'text' },
                  { key: 'category', label: 'Category', type: 'text' },
                  { key: 'layout', label: 'Layout', type: 'text' },
                  { key: 'config', label: 'Configuration (JSON)', type: 'json' },
                  { key: 'estimate', label: 'Estimate', type: 'number' },
                  { key: 'customer_name', label: 'Customer name', type: 'text' },
                  { key: 'customer_email', label: 'Customer email', type: 'text' },
                  { key: 'customer_mobile', label: 'Customer mobile', type: 'text' },
                  { key: 'status', label: 'Status', type: 'select', options: statusOptions },
                ]}
                defaults={{ status: 'new', estimate: 0, config: {} }}
                orderBy="created_at"
                searchKeys={['name', 'category', 'layout', 'customer_name', 'customer_email']}
              />
            )}

            {tab === 'reviews' && (
              <CrudManager
                table="reviews"
                title="Customer reviews"
                description="Verify submitted reviews before they are shown publicly as verified. Sample reviews stay labelled as samples."
                columns={[
                  { key: 'name', label: 'Client' },
                  { key: 'rating', label: 'Rating' },
                  { key: 'project_type', label: 'Project' },
                  { key: 'verified', label: 'Verified' },
                  { key: 'demo', label: 'Demo' },
                ]}
                fields={[
                  { key: 'name', label: 'Client name', type: 'text' },
                  { key: 'rating', label: 'Rating (1–5)', type: 'number' },
                  { key: 'review', label: 'Review', type: 'textarea', full: true },
                  { key: 'project_type', label: 'Project type', type: 'text' },
                  { key: 'avatar', label: 'Avatar URL', type: 'url' },
                  { key: 'verified', label: 'Verified client', type: 'checkbox' },
                  { key: 'demo', label: 'Demo content', type: 'checkbox' },
                ]}
                defaults={{ rating: 5, verified: false, demo: false }}
                orderBy="created_at"
                searchKeys={['name', 'project_type']}
                onChanged={refreshData}
              />
            )}

            {tab === 'content' && (
              <CrudManager
                table="site_content"
                title="Website content & contact details"
                description="Edit the general content object as JSON: brandName, tagline, phone, whatsapp, email, address, businessHours, mapEmbedUrl, studio copy and statistics. The address starts as a temporary Warangal location; replace it when confirmed."
                columns={[
                  { key: 'key', label: 'Content key' },
                  { key: 'value', label: 'JSON value' },
                ]}
                fields={[
                  { key: 'key', label: 'Key', type: 'text' },
                  { key: 'value', label: 'Value (JSON)', type: 'json', full: true },
                ]}
                defaults={{ key: 'general', value: defaultSiteContent }}
                primaryKey="key"
                searchKeys={['key']}
                onChanged={refreshData}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <AdminGuard>
      <AdminContent />
    </AdminGuard>
  )
}
