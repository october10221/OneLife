import type { Player } from './Player'

export type AchievementDefinition = {
  id: string
  label: string
  description: string
  check: (player: Player) => boolean
}

export type PersonaDefinition = {
  id: string
  label: string
  mainText: string
  secondaryText: string
  score: (player: Player) => number
}

export type LifePersona = {
  title: string
  description: string
}

export type LifeRating = {
  score: number
  rating: string
}
