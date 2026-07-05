import type { LifeLogEntry, Player } from '../models'
import { assetDefinitions } from '../data/assets'
import { clampPlayerStats } from './playerStats'

const ADULT_BASE_EXPENSES = 3000
const CRYPTO_LOG_THRESHOLD = 0.3

function randomReturn(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

export function getYearlyExpenses(player: Player): number {
  if (player.age < 18) return 0
  const upkeep = player.assets.reduce((sum, id) => sum + assetDefinitions[id].upkeepPerYear, 0)
  return ADULT_BASE_EXPENSES + upkeep
}

export function getAssetHappinessPerYear(player: Player): number {
  return player.assets.reduce((sum, id) => sum + assetDefinitions[id].happinessPerYear, 0)
}

export function getNetWorth(player: Player): number {
  const assetValue = player.assets.reduce((sum, id) => sum + assetDefinitions[id].price, 0)
  return player.money + player.investments.stock + player.investments.crypto + assetValue
}

export function applyFinanceYear(player: Player): Player {
  const expenses = getYearlyExpenses(player)
  const assetHappiness = getAssetHappinessPerYear(player)

  const stockReturn = player.investments.stock > 0 ? randomReturn(-0.15, 0.25) : 0
  const cryptoReturn = player.investments.crypto > 0 ? randomReturn(-0.6, 1.2) : 0
  const nextStock = Math.round(player.investments.stock * (1 + stockReturn))
  const nextCrypto = Math.round(player.investments.crypto * (1 + cryptoReturn))

  const logs: LifeLogEntry[] = []
  if (player.investments.crypto > 0 && Math.abs(cryptoReturn) >= CRYPTO_LOG_THRESHOLD) {
    const percent = Math.round(Math.abs(cryptoReturn) * 100)
    logs.push({
      age: player.age,
      text:
        cryptoReturn > 0
          ? `พอร์ต crypto ของคุณพุ่งขึ้น ${percent}%`
          : `พอร์ต crypto ของคุณดิ่งลง ${percent}%`
    })
  }

  return clampPlayerStats({
    ...player,
    money: player.money - expenses,
    happiness: player.happiness + assetHappiness,
    investments: { stock: nextStock, crypto: nextCrypto },
    log: [...player.log, ...logs]
  })
}
