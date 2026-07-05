import type { ChoiceEffects, Player, PlayerFlags } from '../models'
import { clampPlayerStats } from './playerStats'

function applyFlagEffects(flags: PlayerFlags, flagEffects: Record<string, boolean>): PlayerFlags {
  const nextFlags = { ...flags }
  for (const [flag, value] of Object.entries(flagEffects)) {
    if (value) {
      nextFlags[flag] = true
    } else {
      delete nextFlags[flag]
    }
  }
  return nextFlags
}

export function applyEffectsToPlayer(player: Player, effects: ChoiceEffects): Player {
  const relationshipEffects = effects.relationships ?? {}

  return clampPlayerStats({
    ...player,
    flags: effects.flags === undefined ? player.flags : applyFlagEffects(player.flags, effects.flags),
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
