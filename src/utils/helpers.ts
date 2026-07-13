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
