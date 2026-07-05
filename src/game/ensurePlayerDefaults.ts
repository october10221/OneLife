import type { Player } from './models'
import { createFamily } from './createFamily'
import { rollGender } from './createNewLife'

type LoadedPlayer = Player & {
  family?: Player['family']
}

export function ensurePlayerDefaults(player: LoadedPlayer): Player {
  return {
    ...player,
    family: player.family ?? createFamily(),
    actionsUsedThisYear: player.actionsUsedThisYear ?? 0,
    flags: player.flags ?? {},
    gender: player.gender ?? rollGender(),
    traits: player.traits ?? [],
    goals: player.goals ?? [],
    relationships: {
      parents: player.relationships?.parents ?? 50,
      friends: player.relationships?.friends ?? 0,
      partner: player.relationships?.partner
    }
  }
}
