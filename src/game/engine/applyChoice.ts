import type { Choice, LifeEvent, Player } from '../models'
import { markDead, shouldDie } from './death'
import { applyEffectsToPlayer } from './applyEffects'
import { updateGoalProgress } from './goals'

export function applyChoice(player: Player, event: LifeEvent, choice: Choice): Player {
  if (!player.alive) return player

  const effectedPlayer = applyEffectsToPlayer(player, choice.effects)
  const nextPlayer = updateGoalProgress({
    ...effectedPlayer,
    job: event.id === 'career_first_job_offer' && choice.id === 'accept_offer' ? 'Junior Assistant' : player.job,
    pendingEvent: undefined,
    log: [
      ...player.log,
      {
        age: player.age,
        text: choice.resultText
      }
    ]
  })

  if (shouldDie(nextPlayer)) {
    return markDead(nextPlayer)
  }

  return nextPlayer
}
