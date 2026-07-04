export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function pickWeighted<T>(items: T[], getWeight: (item: T) => number): T | undefined {
  const totalWeight = items.reduce((sum, item) => sum + Math.max(0, getWeight(item)), 0)

  if (items.length === 0 || totalWeight <= 0) {
    return undefined
  }

  let cursor = Math.random() * totalWeight

  for (const item of items) {
    cursor -= Math.max(0, getWeight(item))
    if (cursor <= 0) return item
  }

  return items[items.length - 1]
}
