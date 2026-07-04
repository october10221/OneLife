import type { Choice, LifeEvent, Player } from '../models'
import { clampPlayerStats } from './playerStats'
import { markDead, shouldDie } from './death'

export function applyChoice(player: Player, event: LifeEvent, choice: Choice): Player {
  if (!player.alive) return player
  const relationshipEffects = choice.effects.relationships ?? {}

  const nextPlayer = clampPlayerStats({
    ...player,
    health: player.health + (choice.effects.health ?? 0),
    happiness: player.happiness + (choice.effects.happiness ?? 0),
    intelligence: player.intelligence + (choice.effects.intelligence ?? 0),
    looks: player.looks + (choice.effects.looks ?? 0),
    money: player.money + (choice.effects.money ?? 0),
    job: event.id === 'career_first_job_offer' && choice.id === 'accept_offer' ? 'Junior Assistant' : player.job,
    relationships: {
      parents: player.relationships.parents + (relationshipEffects.parents ?? 0),
      friends: player.relationships.friends + (relationshipEffects.friends ?? 0),
      partner:
        player.relationships.partner === undefined && relationshipEffects.partner === undefined
          ? undefined
          : (player.relationships.partner ?? 0) + (relationshipEffects.partner ?? 0)
    },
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
