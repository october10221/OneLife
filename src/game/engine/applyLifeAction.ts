import { MAX_ACTIONS_PER_YEAR } from '../constants'
import type { LifeAction, Player } from '../models'
import { applyEffectsToPlayer } from './applyEffects'
import { markDead, shouldDie } from './death'
import { updateGoalProgress } from './goals'

export function isActionEligible(action: LifeAction, player: Player): boolean {
  if (!player.alive) return false
  if (player.pendingEvent !== undefined) return false
  if (player.actionsUsedThisYear >= MAX_ACTIONS_PER_YEAR) return false
  if (action.minAge !== undefined && player.age < action.minAge) return false
  if (action.maxAge !== undefined && player.age > action.maxAge) return false
  if (action.condition !== undefined && !action.condition(player)) return false
  return true
}

export function applyLifeAction(player: Player, action: LifeAction): Player {
  if (!isActionEligible(action, player)) return player

  const nextPlayer = updateGoalProgress({
    ...applyEffectsToPlayer(player, action.effects),
    actionsUsedThisYear: player.actionsUsedThisYear + 1,
    log: [
      ...player.log,
      {
        age: player.age,
        text: action.resultText
      }
    ]
  })

  if (shouldDie(nextPlayer)) {
    return markDead(nextPlayer)
  }

  return nextPlayer
}
