import { BRAND_LOGO_SRC } from './brand'
import { formatCurrency } from './utils'

export type QuotationPdfLine = {
  label: string
  basis?: string
  amount: number
}

export type QuotationPdfData = {
  reference: string
  title: string
  subtitle?: string
  customer?: { name?: string; email?: string; mobile?: string; city?: string }
  details?: { label: string; value: string }[]
  lines: QuotationPdfLine[]
  total: number
  notes?: string[]
}

const PAGE_WIDTH = 1190
const PAGE_HEIGHT = 1684
const INK = '#0b0a09'
const GOLD = '#c9a96a'
const IVORY = '#f7f2e8'
const CREAM = '#f7f2e8'
const MUTED = '#6d655a'
const LINE = '#ded5c5'
const encoder = new TextEncoder()

const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = src
  })

const drawWrapped = (
  ctx: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
) => {
  const words = value.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (current && ctx.measureText(candidate).width > maxWidth) {
      lines.push(current)
      current = word
      if (lines.length >= maxLines) break
    } else {
      current = candidate
    }
  }
  if (current && lines.length < maxLines) lines.push(current)
  lines.forEach((line, index) => ctx.fillText(line, x, y + index * lineHeight))
  return y + lines.length * lineHeight
}

const rule = (ctx: CanvasRenderingContext2D, y: number, color = LINE) => {
  ctx.strokeStyle = color
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(80, y)
  ctx.lineTo(PAGE_WIDTH - 80, y)
  ctx.stroke()
}

const renderPage = async (data: QuotationPdfData) => {
  const canvas = document.createElement('canvas')
  canvas.width = PAGE_WIDTH
  canvas.height = PAGE_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas rendering is unavailable.')

  const logo = await loadImage(BRAND_LOGO_SRC)

  ctx.fillStyle = CREAM
  ctx.fillRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT)

  ctx.fillStyle = INK
  ctx.fillRect(0, 0, PAGE_WIDTH, 292)
  ctx.fillStyle = GOLD
  ctx.fillRect(0, 292, PAGE_WIDTH, 3)

  if (logo) {
    const scale = Math.min(250 / logo.naturalWidth, 168 / logo.naturalHeight)
    const width = logo.naturalWidth * scale
    const height = logo.naturalHeight * scale
    ctx.fillStyle = INK
    ctx.fillRect(74, 44, width + 12, height + 12)
    ctx.strokeStyle = 'rgba(201,169,106,0.7)'
    ctx.lineWidth = 2
    ctx.strokeRect(75, 45, width + 10, height + 10)
    ctx.drawImage(logo, 80, 50, width, height)
  } else {
    ctx.fillStyle = IVORY
    ctx.font = '600 36px Georgia, serif'
    ctx.fillText('PAVAN', 82, 126)
    ctx.fillStyle = GOLD
    ctx.font = '600 15px Arial, sans-serif'
    ctx.fillText('INTERIORS', 84, 154)
  }

  ctx.textAlign = 'right'
  ctx.fillStyle = GOLD
  ctx.font = '700 15px Arial, sans-serif'
  ctx.fillText('PAVAN INTERIORS · DESIGN STUDIO', PAGE_WIDTH - 80, 92)
  ctx.fillStyle = IVORY
  ctx.font = '500 48px Georgia, serif'
  ctx.fillText('QUOTATION', PAGE_WIDTH - 80, 164)
  ctx.fillStyle = 'rgba(247,242,232,0.65)'
  ctx.font = '400 17px Arial, sans-serif'
  ctx.fillText(`Ref: ${data.reference}`, PAGE_WIDTH - 80, 212)
  ctx.fillText(
    new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    PAGE_WIDTH - 80,
   238,
  )
  ctx.textAlign = 'left'

  let y = 360
  ctx.fillStyle = GOLD
  ctx.font = '700 14px Arial, sans-serif'
  ctx.fillText('INDICATIVE ESTIMATE', 80, y)
  y += 56
  ctx.fillStyle = INK
  ctx.font = '500 42px Georgia, serif'
  drawWrapped(ctx, data.title, 80, y, PAGE_WIDTH - 160, 50, 2)
  y += data.title.length > 34 ? 104 : 58
  if (data.subtitle) {
    ctx.fillStyle = MUTED
    ctx.font = '400 18px Arial, sans-serif'
    y = drawWrapped(ctx, data.subtitle, 80, y, PAGE_WIDTH - 160, 26, 2) + 12
  }

  y += 22
  rule(ctx, y)
  y += 44
  ctx.fillStyle = GOLD
  ctx.font = '700 13px Arial, sans-serif'
  ctx.fillText('PREPARED FOR', 80, y)
  ctx.fillText('PROJECT BRIEF', 640, y)
  y += 36
  ctx.font = '600 22px Arial, sans-serif'
  ctx.fillStyle = INK
  ctx.fillText(data.customer?.name || 'Valued client', 80, y)
  let leftY = y + 30
  ctx.font = '400 17px Arial, sans-serif'
  ctx.fillStyle = MUTED
  for (const value of [data.customer?.email, data.customer?.mobile, data.customer?.city].filter(Boolean)) {
    ctx.fillText(value as string, 80, leftY)
    leftY += 26
  }

  let rightY = y
  ctx.font = '400 17px Arial, sans-serif'
  for (const detail of (data.details ?? []).slice(0, 6)) {
    ctx.fillStyle = MUTED
    ctx.fillText(detail.label.toUpperCase(), 640, rightY)
    ctx.fillStyle = INK
    ctx.font = '600 17px Arial, sans-serif'
    drawWrapped(ctx, detail.value, 860, rightY, PAGE_WIDTH - 940, 22, 1)
    ctx.font = '400 17px Arial, sans-serif'
    rightY += 30
  }

  y = Math.max(leftY, rightY) + 34
  ctx.fillStyle = INK
  ctx.fillRect(80, y, PAGE_WIDTH - 160, 46)
  ctx.fillStyle = GOLD
  ctx.font = '700 13px Arial, sans-serif'
  ctx.fillText('DESCRIPTION', 100, y + 30)
  ctx.fillText('BASIS', 600, y + 30)
  ctx.textAlign = 'right'
  ctx.fillText('AMOUNT', PAGE_WIDTH - 100, y + 30)
  ctx.textAlign = 'left'
  y += 46

  for (const line of data.lines) {
    ctx.fillStyle = INK
    ctx.font = '600 19px Arial, sans-serif'
    drawWrapped(ctx, line.label, 100, y + 32, 470, 22, 1)
    ctx.fillStyle = MUTED
    ctx.font = '400 16px Arial, sans-serif'
    if (line.basis) drawWrapped(ctx, line.basis, 600, y + 32, 330, 20, 1)
    ctx.textAlign = 'right'
    ctx.fillStyle = INK
    ctx.font = '600 19px Arial, sans-serif'
    ctx.fillText(formatCurrency(line.amount), PAGE_WIDTH - 100, y + 32)
    ctx.textAlign = 'left'
    y += 58
    rule(ctx, y, 'rgba(11,10,9,0.1)')
  }

  y += 34
  ctx.fillStyle = INK
  ctx.fillRect(80, y, PAGE_WIDTH - 160, 104)
  ctx.fillStyle = IVORY
  ctx.font = '700 15px Arial, sans-serif'
  ctx.fillText('INDICATIVE TOTAL', 106, y + 62)
  ctx.textAlign = 'right'
  ctx.fillStyle = GOLD
  ctx.font = '500 38px Georgia, serif'
  ctx.fillText(formatCurrency(data.total), PAGE_WIDTH - 106, y + 68)
  ctx.textAlign = 'left'

  if (data.notes?.length) {
    y += 144
    ctx.fillStyle = GOLD
    ctx.font = '700 13px Arial, sans-serif'
    ctx.fillText('NOTES', 80, y)
    y += 28
    ctx.fillStyle = MUTED
    ctx.font = '400 16px Arial, sans-serif'
    for (const note of data.notes.slice(0, 4)) {
      y = drawWrapped(ctx, `•  ${note}`, 80, y, PAGE_WIDTH - 160, 24, 2) + 12
    }
  }

  const footerY = PAGE_HEIGHT - 104
  rule(ctx, footerY - 30, GOLD)
  ctx.fillStyle = INK
  ctx.font = '700 14px Arial, sans-serif'
  ctx.fillText('PAVAN INTERIORS', 80, footerY)
  ctx.fillStyle = MUTED
  ctx.font = '400 15px Arial, sans-serif'
  ctx.fillText('Premium residential interiors · Bengaluru, India', 80, footerY + 26)
  ctx.textAlign = 'right'
  ctx.fillText('Indicative estimate · Not a final measured quotation', PAGE_WIDTH - 80, footerY + 26)
  ctx.textAlign = 'left'

  return canvas
}

const buildPdf = (jpeg: Uint8Array, pixelWidth: number, pixelHeight: number) => {
  const pageWidth = 595
  const pageHeight = 842
  const chunks: Uint8Array[] = []
  const offsets = [0, 0, 0, 0, 0, 0]
  let cursor = 0
  const append = (part: string | Uint8Array) => {
    const bytes = typeof part === 'string' ? encoder.encode(part) : part
    chunks.push(bytes)
    cursor += bytes.length
  }
  const beginObject = (id: number) => {
    offsets[id] = cursor
    append(`${id} 0 obj\n`)
  }
  const endObject = () => append('endobj\n')

  append('%PDF-1.4\n')
  beginObject(1)
  append('<< /Type /Catalog /Pages 2 0 R >>\n')
  endObject()
  beginObject(2)
  append('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\n')
  endObject()
  beginObject(3)
  append(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\n`,
  )
  endObject()
  beginObject(4)
  append(
    `<< /Type /XObject /Subtype /Image /Width ${pixelWidth} /Height ${pixelHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,
  )
  append(jpeg)
  append('\nendstream\n')
  endObject()
  const content = `q\n${pageWidth} 0 0 ${pageHeight} 0 0 cm\n/Im0 Do\nQ\n`
  beginObject(5)
  append(`<< /Length ${encoder.encode(content).length} >>\nstream\n${content}endstream\n`)
  endObject()
  const xrefOffset = cursor
  append('xref\n0 6\n0000000000 65535 f \n')
  for (let id = 1; id <= 5; id += 1) append(`${String(offsets[id]).padStart(10, '0')} 00000 n \n`)
  append(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`)
  return new Blob(chunks as unknown as BlobPart[], { type: 'application/pdf' })
}

const decodeBase64 = (value: string) => {
  const binary = atob(value)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return bytes
}

export const downloadQuotationPdf = async (data: QuotationPdfData, fileName = 'pavan-interiors-quotation.pdf') => {
  const canvas = await renderPage(data)
  const dataUrl = canvas.toDataURL('image/jpeg', 0.94)
  const jpeg = decodeBase64(dataUrl.slice(dataUrl.indexOf(',') + 1))
  const url = URL.createObjectURL(buildPdf(jpeg, canvas.width, canvas.height))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = fileName
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
