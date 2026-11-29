import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'
import {
  AlertCircle,
  Check,
  LoaderCircle,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { supabase } from '../../lib/supabase'

export type AdminRow = Record<string, unknown>
export type AdminField = {
  key: string
  label: string
  type: 'text' | 'textarea' | 'number' | 'checkbox' | 'select' | 'list' | 'json' | 'url'
  options?: string[]
  full?: boolean
  help?: string
}

const fieldValue = (field: AdminField, value: unknown): string => {
  if (field.type === 'json') {
    return typeof value === 'string' ? value : JSON.stringify(value ?? {}, null, 2)
  }
  if (field.type === 'list') {
    return Array.isArray(value) ? value.map(String).join('\n') : String(value ?? '')
  }
  return String(value ?? '')
}

const displayValue = (value: unknown): ReactNode => {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  if (Array.isArray(value)) {
    return (
      <span className="block max-w-xs truncate">
        {value.length ? value.map(String).join(', ') : '—'}
      </span>
    )
  }
  if (typeof value === 'object') return <span className="block max-w-xs truncate">{JSON.stringify(value)}</span>
  return <span className="block max-w-xs truncate">{String(value)}</span>
}

export const CrudManager = ({
  table,
  title,
  description,
  columns,
  fields,
  defaults,
  primaryKey = 'id',
  orderBy,
  searchKeys = [],
  uploadBucket,
  uploadField,
  uploadToArray = false,
  onChanged,
}: {
  table: string
  title: string
  description?: string
  columns: { key: string; label: string }[]
  fields: AdminField[]
  defaults: AdminRow
  primaryKey?: string
  orderBy?: string
  searchKeys?: string[]
  uploadBucket?: string
  uploadField?: string
  uploadToArray?: boolean
  onChanged?: () => void
}) => {
  const [rows, setRows] = useState<AdminRow[]>([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [editing, setEditing] = useState<AdminRow | null>(null)
  const [form, setForm] = useState<AdminRow>({})
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const load = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    let request = supabase.from(table).select('*')
    if (orderBy) request = request.order(orderBy, { ascending: false })
    const { data, error: loadError } = await request
    if (loadError) setError(loadError.message)
    else {
      setRows((data ?? []) as AdminRow[])
      setError('')
    }
    setLoading(false)
  }, [table, orderBy])

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0)
    return () => window.clearTimeout(timer)
  }, [load])

  const visible = useMemo(() => {
    if (!query.trim()) return rows
    const needle = query.toLowerCase()
    return rows.filter((row) =>
      searchKeys.some((key) => String(row[key] ?? '').toLowerCase().includes(needle)),
    )
  }, [rows, query, searchKeys])

  const openNew = () => {
    setEditing(null)
    setForm({ ...defaults })
    setError('')
    setMessage('')
  }

  const openEdit = (row: AdminRow) => {
    setEditing(row)
    setForm({ ...row })
    setError('')
    setMessage('')
  }

  const set = (key: string, value: unknown) => setForm((current) => ({ ...current, [key]: value }))

  const save = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) return
    const payload: AdminRow = { ...form }
    for (const field of fields) {
      if (field.type === 'number') payload[field.key] = Number(form[field.key] ?? 0)
      if (field.type === 'checkbox') payload[field.key] = Boolean(form[field.key])
      if (field.type === 'list') {
        payload[field.key] = String(form[field.key] ?? '')
          .split(/[\n,]+/)
          .map((item) => item.trim())
          .filter(Boolean)
      }
      if (field.type === 'json') {
        try {
          payload[field.key] = JSON.parse(String(form[field.key] ?? '{}'))
        } catch {
          setError(`${field.label} must be valid JSON.`)
          return
        }
      }
    }
    if (primaryKey !== 'id') delete payload[primaryKey]
    if ('created_at' in payload) delete payload.created_at

    setBusy(true)
    const keyValue = editing?.[primaryKey]
    const result = keyValue
      ? await supabase.from(table).update(payload).eq(primaryKey, keyValue)
      : await supabase.from(table).insert([payload])
    setBusy(false)
    if (result.error) {
      setError(result.error.message)
      return
    }
    setMessage(keyValue ? 'Record updated.' : 'Record created.')
    setEditing(null)
    setForm({})
    await load()
    onChanged?.()
  }

  const remove = async (row: AdminRow) => {
    if (!supabase) return
    const keyValue = row[primaryKey]
    if (!keyValue || !window.confirm('Delete this record? This cannot be undone.')) return
    setBusy(true)
    const { error: deleteError } = await supabase.from(table).delete().eq(primaryKey, keyValue)
    setBusy(false)
    if (deleteError) setError(deleteError.message)
    else {
      setMessage('Record deleted.')
      await load()
      onChanged?.()
    }
  }

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !supabase || !uploadBucket || !uploadField) return
    setBusy(true)
    const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]+/g, '-')}`
    const { error: uploadError } = await supabase.storage
      .from(uploadBucket)
      .upload(path, file, { upsert: true, contentType: file.type })
    if (uploadError) {
      setError(`Upload failed: ${uploadError.message}`)
      setBusy(false)
      return
    }
    const { data } = supabase.storage.from(uploadBucket).getPublicUrl(path)
    if (uploadToArray) {
      const current = Array.isArray(form[uploadField]) ? (form[uploadField] as string[]) : []
      set(uploadField, [...current, data.publicUrl])
    } else {
      set(uploadField, data.publicUrl)
    }
    setBusy(false)
    setMessage('Image uploaded. Save the record to apply.')
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl text-ink">{title}</h2>
          {description && <p className="mt-1 max-w-2xl text-xs leading-6 text-ink/55">{description}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          {searchKeys.length > 0 && (
            <input className="field !w-auto min-w-[12rem] !min-h-[2.4rem] !py-1 !text-xs" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search records" aria-label={`Search ${title}`} />
          )}
          <button type="button" onClick={openNew} className="btn btn-dark !min-h-[2.4rem] !px-3 !text-[10px]"><Plus size={13} /> Add New</button>
        </div>
      </div>

      {error && <p className="mt-4 flex items-start gap-2 border border-red-200 bg-red-50 p-3 text-xs text-red-700"><AlertCircle size={15} className="shrink-0" />{error}</p>}
      {message && <p className="mt-4 flex items-start gap-2 border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800"><Check size={15} className="shrink-0" />{message}</p>}

      {editing && (
        <form onSubmit={save} className="mt-5 border border-gold/40 bg-cream p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg text-ink">{editing[primaryKey] ? 'Edit record' : 'New record'}</h3>
            <button type="button" onClick={() => setEditing(null)} className="text-ink/45 hover:text-ink" aria-label="Close editor"><X size={17} /></button>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <label key={field.key} className={field.full ? 'sm:col-span-2' : ''}>
                <span className="field-label">{field.label}</span>
                {field.type === 'textarea' || field.type === 'list' || field.type === 'json' ? (
                  <textarea
                    className="field min-h-20 !text-xs"
                    value={fieldValue(field, form[field.key])}
                    onChange={(e) => set(field.key, e.target.value)}
                  />
                ) : field.type === 'checkbox' ? (
                  <input type="checkbox" checked={Boolean(form[field.key])} onChange={(e) => set(field.key, e.target.checked)} className="mt-2 h-4 w-4 accent-[#b9975b]" />
                ) : field.type === 'select' ? (
                  <select className="field !text-xs" value={String(form[field.key] ?? '')} onChange={(e) => set(field.key, e.target.value)}>
                    <option value="">Select…</option>
                    {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                ) : (
                  <input
                    className="field !text-xs"
                    type={field.type === 'number' ? 'number' : field.type === 'url' ? 'url' : 'text'}
                    value={String(form[field.key] ?? '')}
                    onChange={(e) => set(field.key, e.target.value)}
                  />
                )}
                {field.help && <span className="mt-1 block text-[10px] text-ink/40">{field.help}</span>}
              </label>
            ))}
            {uploadBucket && uploadField && (
              <label className="sm:col-span-2">
                <span className="field-label">Upload image</span>
                <div className="mt-2 flex items-center gap-3">
                  <input type="file" accept="image/*" onChange={upload} className="block w-full text-xs text-ink/60 file:mr-3 file:border-0 file:bg-ink file:px-3 file:py-2 file:text-[10px] file:font-bold file:uppercase file:text-white" />
                  <Upload size={16} className="shrink-0 text-gold" />
                </div>
              </label>
            )}
          </div>
          <div className="mt-5 flex gap-2">
            <button type="submit" className="btn btn-gold !min-h-[2.4rem] !px-4 !text-[10px]" disabled={busy}>
              {busy ? <LoaderCircle size={13} className="animate-spin" /> : <Check size={13} />} Save Record
            </button>
            <button type="button" onClick={() => setEditing(null)} className="btn btn-outline !min-h-[2.4rem] !px-4 !text-[10px]">Cancel</button>
          </div>
        </form>
      )}

      <div className="mt-5 overflow-x-auto border border-ink/10 bg-white">
        {loading ? (
          <p className="p-6 text-xs text-ink/50">Loading records…</p>
        ) : visible.length === 0 ? (
          <p className="p-6 text-xs text-ink/50">No records found.</p>
        ) : (
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="bg-cream text-[10px] uppercase tracking-[0.14em] text-ink/45">
              <tr>
                {columns.map((column) => <th key={column.key} className="px-4 py-3">{column.label}</th>)}
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row, index) => (
                <tr key={String(row[primaryKey] ?? index)} className="border-t border-ink/8">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 text-ink/70">{displayValue(row[column.key])}</td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => openEdit(row)} className="text-ink/45 hover:text-gold-dark" aria-label="Edit record"><Pencil size={14} /></button>
                      <button type="button" onClick={() => remove(row)} className="text-ink/45 hover:text-red-600" aria-label="Delete record" disabled={busy}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
