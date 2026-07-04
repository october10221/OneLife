import type { Stats } from './Stats'

export type ChoiceEffects = Partial<Stats> & {
  money?: number
}

export type Choice = {
  id: string
  label: string
  resultText: string
  effects: ChoiceEffects
}
