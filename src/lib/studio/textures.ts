import * as THREE from 'three'

const textureCache = new Map<string, THREE.CanvasTexture>()

const seeded = (seed: number) => {
  const value = Math.sin(seed * 912.371) * 43758.5453
  return value - Math.floor(value)
}

const createCanvas = (size = 256) => {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext('2d')
  if (!context) return null
  return { canvas, context }
}

const finish = (canvas: HTMLCanvasElement, repeat: number) => {
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(repeat, repeat)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

export const getStudioTexture = (kind?: string, accent = '#8c857a', repeat = 2): THREE.CanvasTexture | undefined => {
  if (!kind || typeof document === 'undefined') return undefined
  const key = `${kind}-${accent}-${repeat}`
  const cached = textureCache.get(key)
  if (cached) return cached

  const created = createCanvas()
  if (!created) return undefined
  const { canvas, context } = created

  if (kind === 'wood') {
    context.fillStyle = '#f2ede5'
    context.fillRect(0, 0, 256, 256)
    for (let index = 0; index < 48; index += 1) {
      const y = index * 5.4
      context.strokeStyle = `rgba(85, 63, 42, ${0.04 + seeded(index) * 0.1})`
      context.lineWidth = 0.5 + seeded(index + 9) * 1.8
      context.beginPath()
      context.moveTo(0, y)
      context.bezierCurveTo(70, y + seeded(index + 3) * 6 - 3, 160, y + seeded(index + 5) * 6 - 3, 256, y)
      context.stroke()
    }
  } else if (kind === 'marble') {
    context.fillStyle = '#fbf9f5'
    context.fillRect(0, 0, 256, 256)
    context.strokeStyle = `${accent}55`
    for (let index = 0; index < 14; index += 1) {
      context.lineWidth = 0.5 + seeded(index) * 1.6
      context.beginPath()
      let x = seeded(index + 4) * 256
      context.moveTo(x, -10)
      for (let y = 0; y < 270; y += 18) {
        x += (seeded(index * 31 + y) - 0.5) * 26
        context.lineTo(x, y)
      }
      context.stroke()
    }
  } else if (kind === 'stone') {
    context.fillStyle = '#f4f2ee'
    context.fillRect(0, 0, 256, 256)
    for (let index = 0; index < 2200; index += 1) {
      const x = seeded(index) * 256
      const y = seeded(index + 41) * 256
      context.fillStyle = `rgba(60, 58, 54, ${0.02 + seeded(index + 91) * 0.09})`
      context.fillRect(x, y, 1.3, 1.3)
    }
  } else if (kind === 'terrazzo') {
    context.fillStyle = '#f4f0e8'
    context.fillRect(0, 0, 256, 256)
    const chips = ['#9d9384', '#c7a98c', '#77766f', '#d8cdbb']
    for (let index = 0; index < 150; index += 1) {
      const x = seeded(index) * 256
      const y = seeded(index + 71) * 256
      const size = 2 + seeded(index + 17) * 6
      context.fillStyle = chips[index % chips.length]
      context.globalAlpha = 0.62
      context.beginPath()
      context.ellipse(x, y, size, size * (0.4 + seeded(index + 3) * 0.5), seeded(index + 8) * Math.PI, 0, Math.PI * 2)
      context.fill()
    }
    context.globalAlpha = 1
  } else if (kind === 'concrete') {
    context.fillStyle = '#ebe9e5'
    context.fillRect(0, 0, 256, 256)
    for (let index = 0; index < 5000; index += 1) {
      const x = seeded(index) * 256
      const y = seeded(index + 19) * 256
      const value = Math.floor(180 + seeded(index + 55) * 60)
      context.fillStyle = `rgba(${value}, ${value}, ${value}, 0.16)`
      context.fillRect(x, y, 1, 1)
    }
  } else if (kind === 'tiles') {
    context.fillStyle = '#f5f2ec'
    context.fillRect(0, 0, 256, 256)
    context.strokeStyle = 'rgba(90, 86, 78, 0.24)'
    context.lineWidth = 2
    context.strokeRect(2, 2, 252, 252)
    context.beginPath()
    context.moveTo(128, 0)
    context.lineTo(128, 256)
    context.moveTo(0, 128)
    context.lineTo(256, 128)
    context.stroke()
  } else if (kind === 'glass') {
    context.fillStyle = '#f7fafb'
    context.fillRect(0, 0, 256, 256)
    context.strokeStyle = 'rgba(255,255,255,0.6)'
    context.lineWidth = 12
    context.beginPath()
    context.moveTo(-20, 220)
    context.lineTo(220, -20)
    context.stroke()
  }

  const texture = finish(canvas, repeat)
  textureCache.set(key, texture)
  return texture
}
