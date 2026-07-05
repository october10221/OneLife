import type { ConditionId, Player } from '../models'
import { conditionDefinitions } from '../data/conditions'
import { STAT_MAX, STAT_MIN } from '../constants'
import { clamp } from '../../utils/clamp'
import { clampPlayerStats } from './playerStats'

export function hasCondition(player: Player, condition: ConditionId): boolean {
  return player.conditions.includes(condition)
}

export function getYearlyStressDrift(player: Player): number {
  let drift = 0
  if (player.job !== undefined) drift += 2
  if (player.job === undefined && player.age >= 18 && player.age < 60) drift += 2
  if (player.money < 0) drift += 3
  if (player.assets.includes('pet')) drift -= 1
  if (player.relationships.parents >= 70) drift -= 1
  return drift
}

export function applyWellnessYear(player: Player): Player {
  const conditionEffects = player.conditions.reduce(
    (sum, id) => {
      const effects = conditionDefinitions[id].yearlyEffects
      return {
        health: sum.health + (effects.health ?? 0),
        happiness: sum.happiness + (effects.happiness ?? 0),
        money: sum.money + (effects.money ?? 0)
      }
    },
    { health: 0, happiness: 0, money: 0 }
  )

  return clampPlayerStats({
    ...player,
    health: player.health + conditionEffects.health,
    happiness: player.happiness + conditionEffects.happiness,
    money: player.money + conditionEffects.money,
    stress: clamp(player.stress + getYearlyStressDrift(player), STAT_MIN, STAT_MAX)
  })
}
