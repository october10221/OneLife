import type { Choice, ChoiceEffects, Player, LifeEvent } from '../models'
import { markDead, shouldDie } from './death'
import { applyEffectsToPlayer } from './applyEffects'
import { updateGoalProgress } from './goals'
import { getRelationshipLogEntries } from './people'
import { pickWeighted } from './random'

function resolveChoiceResult(choice: Choice): { resultText: string; effects: ChoiceEffects } {
  if (choice.outcomes !== undefined && choice.outcomes.length > 0) {
    const outcome = pickWeighted(choice.outcomes, o => o.weight)
    if (outcome !== undefined) return outcome
  }
  return choice
}

export function applyChoice(player: Player, event: LifeEvent, choice: Choice): Player {
  if (!player.alive) return player

  const result = resolveChoiceResult(choice)
  const effectedPlayer = applyEffectsToPlayer(player, result.effects)
  const nextPlayer = updateGoalProgress({
    ...effectedPlayer,
    pendingEvent: undefined,
    log: [
      ...player.log,
      {
        age: player.age,
        text: result.resultText
      },
      ...getRelationshipLogEntries(player, effectedPlayer)
    ]
  })

  if (shouldDie(nextPlayer)) {
    return markDead(nextPlayer, getEventDeathCause(event))
  }

  return nextPlayer
}

function getEventDeathCause(event: LifeEvent): string {
  if (event.tags.includes('health')) return 'ล้มป่วยหนักเกินเยียวยา'
  if (event.tags.includes('random')) return 'เหตุไม่คาดฝันคร่าชีวิต'
  return 'ร่างกายพังจากการใช้ชีวิต'
}
