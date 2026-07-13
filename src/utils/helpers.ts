export function generateId(): string {
  return Math.random().toString(36).substring(2, 11)
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}min` : `${h}h`
}

function parseFraction(str: string): number {
  const parts = str.split('/')
  if (parts.length === 2) {
    const num = parseFloat(parts[0])
    const den = parseFloat(parts[1])
    return den !== 0 ? num / den : 0
  }
  return parseFloat(str) || 0
}

function formatQuantity(value: number): string {
  if (value === 0) return '0'

  const whole = Math.floor(value)
  const frac = value - whole

  const fractionMap: [number, string][] = [
    [1 / 8, '1/8'],
    [1 / 4, '1/4'],
    [1 / 3, '1/3'],
    [3 / 8, '3/8'],
    [1 / 2, '1/2'],
    [5 / 8, '5/8'],
    [2 / 3, '2/3'],
    [3 / 4, '3/4'],
    [7 / 8, '7/8'],
  ]

  if (frac < 0.0625) {
    return whole === 0 ? formatFloat(value) : String(whole)
  }

  for (const [threshold, symbol] of fractionMap) {
    if (Math.abs(frac - threshold) < 0.0625) {
      return whole === 0 ? symbol : `${whole} ${symbol}`
    }
  }

  return formatFloat(value)
}

function formatFloat(value: number): string {
  const rounded = Math.round(value * 100) / 100
  return String(Number.isInteger(rounded) ? rounded : rounded.toFixed(1))
}

export function scaleIngredients(
  ingredientes: string[],
  originalPortions: number,
  targetPortions: number,
): string[] {
  if (originalPortions === targetPortions || originalPortions === 0) {
    return [...ingredientes]
  }

  const multiplier = targetPortions / originalPortions

  return ingredientes.map((ingrediente) => {
    const regex = /^(\d+(?:\s+\d+\/\d+)?|\d+\/\d+|\d+[.,]\d+)\s*/
    const match = ingrediente.match(regex)

    if (!match) return ingrediente

    const rawNumber = match[1].replace(',', '.')
    let quantity: number

    if (rawNumber.includes(' ')) {
      const [whole, frac] = rawNumber.split(' ')
      quantity = parseFloat(whole) + parseFraction(frac)
    } else if (rawNumber.includes('/')) {
      quantity = parseFraction(rawNumber)
    } else {
      quantity = parseFloat(rawNumber)
    }

    if (isNaN(quantity)) return ingrediente

    const newQty = quantity * multiplier
    const formatted = formatQuantity(newQty)

    return ingrediente.slice(match[0].length) ? `${formatted} ${ingrediente.slice(match[0].length)}` : formatted
  })
}

export type VideoPlatform = 'youtube' | 'instagram' | 'facebook' | null

export interface ParsedVideo {
  platform: VideoPlatform
  embedUrl: string
}

function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url)
    if (parsed.hostname === 'youtu.be') {
      return parsed.pathname.slice(1).split('?')[0] || null
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        return parsed.pathname.slice(7).split('?')[0] || null
      }
      return parsed.searchParams.get('v')
    }
  } catch {
    return null
  }
  return null
}

function extractInstagramId(url: string): { type: 'reel' | 'p'; id: string } | null {
  try {
    const parsed = new URL(url)
    if (!parsed.hostname.includes('instagram.com')) return null

    const reelMatch = parsed.pathname.match(/\/reel\/([^/]+)/)
    if (reelMatch) return { type: 'reel', id: reelMatch[1] }

    const postMatch = parsed.pathname.match(/\/p\/([^/]+)/)
    if (postMatch) return { type: 'p', id: postMatch[1] }

    return null
  } catch {
    return null
  }
}

function extractFacebookUrl(url: string): string | null {
  try {
    const parsed = new URL(url)
    if (!parsed.hostname.includes('facebook.com') && !parsed.hostname.includes('fb.watch')) {
      return null
    }
    return url
  } catch {
    return null
  }
}

export function parseVideoUrl(url: string): ParsedVideo {
  if (!url || !url.trim()) {
    return { platform: null, embedUrl: '' }
  }

  const trimmed = url.trim()

  const ytId = extractYouTubeId(trimmed)
  if (ytId) {
    return { platform: 'youtube', embedUrl: `https://www.youtube.com/embed/${ytId}` }
  }

  const ig = extractInstagramId(trimmed)
  if (ig) {
    const embedPath = ig.type === 'reel' ? 'reel' : 'p'
    return { platform: 'instagram', embedUrl: `https://www.instagram.com/${embedPath}/embed/${ig.id}/` }
  }

  const fbUrl = extractFacebookUrl(trimmed)
  if (fbUrl) {
    return {
      platform: 'facebook',
      embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(fbUrl)}&show_text=false&width=560`,
    }
  }

  return { platform: null, embedUrl: trimmed }
}
