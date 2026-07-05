export type ConditionId = 'hypertension' | 'diabetes' | 'back_pain' | 'insomnia' | 'burnout'

export type ConditionDefinition = {
  id: ConditionId
  label: string
  description: string
  yearlyEffects: {
    health?: number
    happiness?: number
    money?: number
  }
}
