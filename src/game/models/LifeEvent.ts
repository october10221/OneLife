import type { Choice } from './Choice'
import type { Player } from './Player'

export type LifeEventTag =
  | 'childhood'
  | 'school'
  | 'career'
  | 'family'
  | 'relationship'
  | 'health'
  | 'money'
  | 'random'

export type LifeEvent = {
  id: string
  title: string
  description: string
  minAge?: number
  maxAge?: number
  weight?: number
  tags: LifeEventTag[]
  choices: Choice[]
  condition?: (player: Player) => boolean
}
