import type { ChoiceEffects } from './Choice'
import type { Player } from './Player'

export type LifeActionTag = 'education' | 'health' | 'family' | 'social' | 'career' | 'finance'

export type LifeAction = {
  id: string
  label: string
  description: string
  resultText: string
  category: LifeActionTag
  minAge?: number
  maxAge?: number
  tags: LifeActionTag[]
  cooldownYears?: number
  effects: ChoiceEffects
  condition?: (player: Player) => boolean
}
