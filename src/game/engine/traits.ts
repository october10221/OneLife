import type { LifeEvent, Player, TraitId } from '../models'
import { allTraitIds, traitDefinitions } from '../data/traits'
import { randomInt } from './random'

export function hasTrait(player: Player, trait: TraitId): boolean {
  return player.traits.includes(trait)
}

export function rollTraits(): TraitId[] {
  const traits: TraitId[] = []
  const first = allTraitIds[randomInt(0, allTraitIds.length - 1)]
  traits.push(first)

  const takeSecond = randomInt(0, 1) === 1
  if (takeSecond) {
    const conflicts = traitDefinitions[first].conflictsWith ?? []
    const compatible = allTraitIds.filter(id => id !== first && !conflicts.includes(id))
    if (compatible.length > 0) {
      traits.push(compatible[randomInt(0, compatible.length - 1)])
    }
  }

  return traits
}

export function getTraitWeightMultiplier(player: Player, event: LifeEvent): number {
  let multiplier = 1
  for (const traitId of player.traits) {
    const tagMultipliers = traitDefinitions[traitId].eventWeightMultipliers
    if (tagMultipliers === undefined) continue
    for (const tag of event.tags) {
      multiplier *= tagMultipliers[tag] ?? 1
    }
  }
  return multiplier
}
