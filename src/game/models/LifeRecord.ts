import type { EducationLevel, Gender } from './Player'
import type { TraitId } from './Trait'

export type LifeRecord = {
  id: string
  name: string
  gender: Gender
  traits: TraitId[]
  education: EducationLevel
  diedAtAge: number
  causeOfDeath: string
  personaTitle: string
  personaDescription: string
  rating: string
  score: number
  netWorth: number
  careerTitle?: string
  partnerName?: string
  achievements: string[]
  goalsAchieved: number
  goalsTotal: number
}
