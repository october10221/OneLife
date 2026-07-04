import type { Player } from '../models'
import { STAT_MAX, STAT_MIN } from '../constants'
import { clamp } from '../../utils/clamp'

export function clampPlayerStats(player: Player): Player {
  return {
    ...player,
    health: clamp(player.health, STAT_MIN, STAT_MAX),
    happiness: clamp(player.happiness, STAT_MIN, STAT_MAX),
    intelligence: clamp(player.intelligence, STAT_MIN, STAT_MAX),
    looks: clamp(player.looks, STAT_MIN, STAT_MAX),
    relationships: {
      ...player.relationships,
      parents: clamp(player.relationships.parents, STAT_MIN, STAT_MAX),
      friends: clamp(player.relationships.friends, STAT_MIN, STAT_MAX),
      partner:
        player.relationships.partner === undefined
          ? undefined
          : clamp(player.relationships.partner, STAT_MIN, STAT_MAX)
    }
  }
}
