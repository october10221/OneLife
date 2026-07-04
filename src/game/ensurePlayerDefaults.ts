import type { Player } from './models'
import { createFamily } from './createFamily'

type LoadedPlayer = Player & {
  family?: Player['family']
}

export function ensurePlayerDefaults(player: LoadedPlayer): Player {
  return {
    ...player,
    family: player.family ?? createFamily(),
    actionsUsedThisYear: player.actionsUsedThisYear ?? 0,
    relationships: {
      parents: player.relationships?.parents ?? 50,
      friends: player.relationships?.friends ?? 0,
      partner: player.relationships?.partner
    }
  }
}
