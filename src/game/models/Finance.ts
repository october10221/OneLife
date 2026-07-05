export type AssetId = 'house' | 'car' | 'motorbike' | 'pet'

export type AssetDefinition = {
  id: AssetId
  label: string
  price: number
  upkeepPerYear: number
  happinessPerYear: number
}

export type Investments = {
  stock: number
  crypto: number
}

export type InvestmentKind = keyof Investments
