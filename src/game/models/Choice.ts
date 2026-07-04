import type { Stats } from './Stats'
import type { Relationships } from './Player'

export type ChoiceEffects = Partial<Stats> & {
  money?: number
  relationships?: Partial<Relationships>
}

export type Choice = {
  id: string
  label: string
  resultText: string
  effects: ChoiceEffects
}
