import type { ChoiceEffects, Player } from '../models'
import { clampPlayerStats } from './playerStats'

export function applyEffectsToPlayer(player: Player, effects: ChoiceEffects): Player {
  const relationshipEffects = effects.relationships ?? {}

  return clampPlayerStats({
    ...player,
    health: player.health + (effects.health ?? 0),
    happiness: player.happiness + (effects.happiness ?? 0),
    intelligence: player.intelligence + (effects.intelligence ?? 0),
    looks: player.looks + (effects.looks ?? 0),
    education: effects.education ?? player.education,
    money: player.money + (effects.money ?? 0),
    relationships: {
      parents: player.relationships.parents + (relationshipEffects.parents ?? 0),
      friends: player.relationships.friends + (relationshipEffects.friends ?? 0),
      partner:
        player.relationships.partner === undefined && relationshipEffects.partner === undefined
          ? undefined
          : (player.relationships.partner ?? 0) + (relationshipEffects.partner ?? 0)
    }
  })
}
