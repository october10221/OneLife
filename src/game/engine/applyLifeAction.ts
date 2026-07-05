import { MAX_ACTIONS_PER_YEAR } from '../constants'
import type { LifeAction, Player } from '../models'
import { applyEffectsToPlayer } from './applyEffects'
import { markDead, shouldDie } from './death'
import { updateGoalProgress } from './goals'
import { getRelationshipLogEntries } from './people'

export function isActionOnCooldown(action: LifeAction, player: Player): boolean {
  if (action.cooldownYears === undefined) return false
  const lastUsed = player.actionLastUsed[action.id]
  if (lastUsed === undefined) return false
  return player.age - lastUsed < action.cooldownYears
}

export function isActionEligible(action: LifeAction, player: Player): boolean {
  if (!player.alive) return false
  if ((player.prisonYearsLeft ?? 0) > 0) return false
  if (player.pendingEvent !== undefined) return false
  if (player.actionsUsedThisYear >= MAX_ACTIONS_PER_YEAR) return false
  if (action.minAge !== undefined && player.age < action.minAge) return false
  if (action.maxAge !== undefined && player.age > action.maxAge) return false
  if (isActionOnCooldown(action, player)) return false
  if (action.condition !== undefined && !action.condition(player)) return false
  return true
}

export function applyLifeAction(player: Player, action: LifeAction): Player {
  if (!isActionEligible(action, player)) return player

  const effectedPlayer = applyEffectsToPlayer(player, action.effects)
  const nextPlayer = updateGoalProgress({
    ...effectedPlayer,
    actionsUsedThisYear: player.actionsUsedThisYear + 1,
    actionLastUsed: { ...player.actionLastUsed, [action.id]: player.age },
    log: [
      ...player.log,
      {
        age: player.age,
        text: action.resultText
      },
      ...getRelationshipLogEntries(player, effectedPlayer)
    ]
  })

  if (shouldDie(nextPlayer)) {
    return markDead(nextPlayer, 'หักโหมกับชีวิตเกินไป')
  }

  return nextPlayer
}
