import type { Stats } from './Stats'
import type { EducationLevel, Relationships } from './Player'

export type ChoiceEffects = Partial<Stats> & {
  education?: EducationLevel
  money?: number
  relationships?: Partial<Relationships>
  flags?: Record<string, boolean>
}

export type Choice = {
  id: string
  label: string
  resultText: string
  effects: ChoiceEffects
}
