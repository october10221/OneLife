import type { Stats } from './Stats'
import type { LifeEventTag } from './LifeEvent'

export type TraitId = 'bright' | 'charismatic' | 'athletic' | 'frail' | 'lucky' | 'unlucky'

export type TraitDefinition = {
  id: TraitId
  label: string
  description: string
  statBias: Partial<Stats>
  eventWeightMultipliers?: Partial<Record<LifeEventTag, number>>
  conflictsWith?: TraitId[]
}
