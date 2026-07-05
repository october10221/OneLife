import type { Stats } from './Stats'
import type { EducationLevel, Relationships } from './Player'
import type { CareerId } from './Career'
import type { NpcRole, PartnerStatusEffect } from './Relationship'
import type { AssetId, InvestmentKind, Investments } from './Finance'
import type { ConditionId } from './Condition'

export type ChoiceEffects = Partial<Stats> & {
  education?: EducationLevel
  money?: number
  relationships?: Partial<Relationships>
  flags?: Record<string, boolean>
  prisonYears?: number
  career?: CareerId | 'none'
  partnerStatus?: PartnerStatusEffect
  npcMeet?: NpcRole
  npcs?: Partial<Record<NpcRole, number>>
  assets?: Partial<Record<AssetId, boolean>>
  invest?: Partial<Investments>
  investSellAll?: InvestmentKind
  conditions?: Partial<Record<ConditionId, boolean>>
  stress?: number
}

export type ChoiceOutcome = {
  weight: number
  resultText: string
  effects: ChoiceEffects
}

export type Choice = {
  id: string
  label: string
  resultText: string
  effects: ChoiceEffects
  outcomes?: ChoiceOutcome[]
}
