import type { ChoiceEffects } from './Choice'
import type { Player } from './Player'

export type LifeActionTag = 'education' | 'health' | 'family' | 'social' | 'career'

export type LifeAction = {
  id: string
  label: string
  description: string
  resultText: string
  minAge?: number
  maxAge?: number
  tags: LifeActionTag[]
  effects: ChoiceEffects
  condition?: (player: Player) => boolean
}
