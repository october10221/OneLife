import type { AssetId, ChoiceEffects, ConditionId, Investments, Player, PlayerFlags, PlayerJob } from '../models'
import { STAT_MAX, STAT_MIN } from '../constants'
import { clamp } from '../../utils/clamp'
import { clampPlayerStats } from './playerStats'
import { createPlayerJob } from './careerProgress'
import { resolveNpcs, resolvePartnerProfile } from './people'

function resolveConditions(
  conditions: ConditionId[],
  conditionEffects: Partial<Record<ConditionId, boolean>>
): ConditionId[] {
  let nextConditions = conditions
  for (const [conditionId, active] of Object.entries(conditionEffects) as Array<[ConditionId, boolean]>) {
    if (active && !nextConditions.includes(conditionId)) {
      nextConditions = [...nextConditions, conditionId]
    } else if (!active && nextConditions.includes(conditionId)) {
      nextConditions = nextConditions.filter(id => id !== conditionId)
    }
  }
  return nextConditions
}

function resolveAssets(assets: AssetId[], assetEffects: Partial<Record<AssetId, boolean>>): AssetId[] {
  let nextAssets = assets
  for (const [assetId, owned] of Object.entries(assetEffects) as Array<[AssetId, boolean]>) {
    if (owned && !nextAssets.includes(assetId)) {
      nextAssets = [...nextAssets, assetId]
    } else if (!owned && nextAssets.includes(assetId)) {
      nextAssets = nextAssets.filter(id => id !== assetId)
    }
  }
  return nextAssets
}

function resolveInvestments(player: Player, effects: ChoiceEffects): { investments: Investments; moneyDelta: number } {
  let { stock, crypto } = player.investments
  let moneyDelta = 0

  if (effects.invest !== undefined) {
    const stockBuy = effects.invest.stock ?? 0
    const cryptoBuy = effects.invest.crypto ?? 0
    stock += stockBuy
    crypto += cryptoBuy
    moneyDelta -= stockBuy + cryptoBuy
  }

  if (effects.investSellAll === 'stock') {
    moneyDelta += stock
    stock = 0
  } else if (effects.investSellAll === 'crypto') {
    moneyDelta += crypto
    crypto = 0
  }

  return { investments: { stock, crypto }, moneyDelta }
}

function resolveJobEffect(player: Player, effects: ChoiceEffects): PlayerJob | undefined {
  if ((effects.prisonYears ?? 0) > 0) return undefined
  if (effects.career === undefined) return player.job
  if (effects.career === 'none') return undefined
  return createPlayerJob(effects.career)
}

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
  const brokeUp = effects.partnerStatus === 'breakup'
  const { investments, moneyDelta } = resolveInvestments(player, effects)

  return clampPlayerStats({
    ...player,
    assets: effects.assets === undefined ? player.assets : resolveAssets(player.assets, effects.assets),
    investments,
    conditions:
      effects.conditions === undefined ? player.conditions : resolveConditions(player.conditions, effects.conditions),
    stress: clamp(player.stress + (effects.stress ?? 0), STAT_MIN, STAT_MAX),
    flags: effects.flags === undefined ? player.flags : applyFlagEffects(player.flags, effects.flags),
    job: resolveJobEffect(player, effects),
    partnerProfile: resolvePartnerProfile(player, effects),
    npcs: resolveNpcs(player, effects),
    prisonYearsLeft:
      effects.prisonYears === undefined
        ? player.prisonYearsLeft
        : Math.max(0, (player.prisonYearsLeft ?? 0) + effects.prisonYears) || undefined,
    health: player.health + (effects.health ?? 0),
    happiness: player.happiness + (effects.happiness ?? 0),
    intelligence: player.intelligence + (effects.intelligence ?? 0),
    looks: player.looks + (effects.looks ?? 0),
    education: effects.education ?? player.education,
    money: player.money + (effects.money ?? 0) + moneyDelta,
    relationships: {
      parents: player.relationships.parents + (relationshipEffects.parents ?? 0),
      friends: player.relationships.friends + (relationshipEffects.friends ?? 0),
      partner: brokeUp
        ? undefined
        : player.relationships.partner === undefined && relationshipEffects.partner === undefined
          ? undefined
          : (player.relationships.partner ?? 0) + (relationshipEffects.partner ?? 0)
    }
  })
}
