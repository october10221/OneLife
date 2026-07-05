import type { LifeEvent, Player } from '../models'
import { pickWeighted } from './random'
import { getTraitWeightMultiplier } from './traits'

export function isEventEligible(event: LifeEvent, player: Player): boolean {
  if (event.minAge !== undefined && player.age < event.minAge) return false
  if (event.maxAge !== undefined && player.age > event.maxAge) return false
  if (event.condition !== undefined && !event.condition(player)) return false
  return true
}

export function getEventWeight(event: LifeEvent, player: Player): number {
  return (event.weight ?? 1) * getTraitWeightMultiplier(player, event)
}

export function pickEvent(events: LifeEvent[], player: Player): LifeEvent | undefined {
  const eligibleEvents = events.filter(event => isEventEligible(event, player))
  return pickWeighted(eligibleEvents, event => getEventWeight(event, player))
}
