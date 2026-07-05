import type { LifeEvent } from './LifeEvent'
import type { LifeLogEntry } from './LifeLog'
import type { Stats } from './Stats'
import type { TraitId } from './Trait'
import type { PlayerGoal } from './Goal'
import type { PlayerJob } from './Career'
import type { PartnerProfile, PlayerNpcs } from './Relationship'
import type { AssetId, Investments } from './Finance'
import type { ConditionId } from './Condition'

export type Gender = 'male' | 'female'

export type EducationLevel = 'none' | 'school' | 'college' | 'graduate'

export type Relationships = {
  parents: number
  friends: number
  partner?: number
}

export type FamilyBackground = 'modest' | 'stable' | 'wealthy'

export type Family = {
  background: FamilyBackground
  motherName: string
  fatherName: string
  siblings: string[]
}

export type PlayerFlags = Record<string, boolean>

export type Player = Stats & {
  id: string
  name: string
  gender: Gender
  traits: TraitId[]
  age: number
  alive: boolean
  money: number
  assets: AssetId[]
  investments: Investments
  education: EducationLevel
  job?: PlayerJob
  family: Family
  relationships: Relationships
  partnerProfile?: PartnerProfile
  npcs: PlayerNpcs
  actionsUsedThisYear: number
  actionLastUsed: Record<string, number>
  flags: PlayerFlags
  goals: PlayerGoal[]
  conditions: ConditionId[]
  stress: number
  prisonYearsLeft?: number
  causeOfDeath?: string
  pendingEvent?: LifeEvent
  log: LifeLogEntry[]
}
