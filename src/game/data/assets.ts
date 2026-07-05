import type { AssetDefinition, AssetId } from '../models'

export const assetDefinitions: Record<AssetId, AssetDefinition> = {
  house: {
    id: 'house',
    label: 'บ้าน',
    price: 300000,
    upkeepPerYear: 3000,
    happinessPerYear: 2
  },
  car: {
    id: 'car',
    label: 'รถยนต์',
    price: 80000,
    upkeepPerYear: 2500,
    happinessPerYear: 1
  },
  motorbike: {
    id: 'motorbike',
    label: 'มอเตอร์ไซค์',
    price: 15000,
    upkeepPerYear: 600,
    happinessPerYear: 1
  },
  pet: {
    id: 'pet',
    label: 'สัตว์เลี้ยง',
    price: 2000,
    upkeepPerYear: 800,
    happinessPerYear: 2
  }
}

export const allAssetIds = Object.keys(assetDefinitions) as AssetId[]
