import type { LifeEvent } from './LifeEvent'
import type { LifeLogEntry } from './LifeLog'
import type { Stats } from './Stats'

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

export type Player = Stats & {
  id: string
  name: string
  age: number
  alive: boolean
  money: number
  education: EducationLevel
  job?: string
  family: Family
  relationships: Relationships
  actionsUsedThisYear: number
  pendingEvent?: LifeEvent
  log: LifeLogEntry[]
}
