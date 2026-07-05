import type { PartnerProfile, Player, PlayerJob } from './models'
import { createFamily } from './createFamily'
import { createPlayerJob } from './engine/careerProgress'
import { rollPersonName } from './engine/people'
import { rollGender } from './createNewLife'

function ensurePartnerProfile(player: Pick<Player, 'partnerProfile' | 'relationships' | 'flags' | 'age'>): PartnerProfile | undefined {
  if (player.partnerProfile !== undefined) return player.partnerProfile
  if (player.relationships?.partner === undefined) return undefined
  return {
    name: rollPersonName(),
    status: (player.flags ?? {}).engaged === true ? 'engaged' : 'dating',
    metAtAge: Math.max(0, player.age - 1)
  }
}

type LoadedPlayer = Omit<Player, 'job'> & {
  family?: Player['family']
  job?: PlayerJob | string
}

export function ensurePlayerDefaults(player: LoadedPlayer): Player {
  return {
    ...player,
    job: typeof player.job === 'string' ? createPlayerJob('office') : player.job,
    family: player.family ?? createFamily(),
    actionsUsedThisYear: player.actionsUsedThisYear ?? 0,
    actionLastUsed: player.actionLastUsed ?? {},
    flags: player.flags ?? {},
    gender: player.gender ?? rollGender(),
    traits: player.traits ?? [],
    goals: player.goals ?? [],
    npcs: player.npcs ?? {},
    partnerProfile: ensurePartnerProfile(player),
    assets: player.assets ?? [],
    conditions: player.conditions ?? [],
    stress: player.stress ?? 0,
    investments: {
      stock: player.investments?.stock ?? 0,
      crypto: player.investments?.crypto ?? 0
    },
    relationships: {
      parents: player.relationships?.parents ?? 50,
      friends: player.relationships?.friends ?? 0,
      partner: player.relationships?.partner
    }
  }
}
