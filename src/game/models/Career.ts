import type { EducationLevel } from './Player'

export type CareerId = 'office' | 'trades' | 'medic' | 'merchant' | 'artist'

export type CareerLevel = {
  title: string
  salary: number
  minYearsInLevel: number
  minIntelligence?: number
}

export type CareerRequirements = {
  minAge?: number
  education?: EducationLevel
  minIntelligence?: number
  requiresFlag?: string
}

export type CareerDefinition = {
  id: CareerId
  name: string
  levels: CareerLevel[]
  requirements: CareerRequirements
}

export type PlayerJob = {
  careerId: CareerId
  level: number
  yearsInLevel: number
  yearsTotal: number
}
