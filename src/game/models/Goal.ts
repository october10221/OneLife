import type { Player } from './Player'

export type GoalId =
  | 'graduate_degree'
  | 'find_love'
  | 'wealthy'
  | 'long_life'
  | 'social_circle'
  | 'family_bond'
  | 'fit_at_sixty'
  | 'stage_performer'
  | 'career_peak'

export type GoalDefinition = {
  id: GoalId
  label: string
  description: string
  check: (player: Player) => boolean
}

export type PlayerGoal = {
  id: GoalId
  achievedAtAge?: number
}
