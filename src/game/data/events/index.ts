import type { LifeEvent } from '../../models'
import { careerEvents } from './careerEvents'
import { childhoodEvents } from './childhoodEvents'
import { healthEvents } from './healthEvents'
import { randomEvents } from './randomEvents'
import { relationshipEvents } from './relationshipEvents'
import { schoolEvents } from './schoolEvents'

export const allEvents: LifeEvent[] = [
  ...childhoodEvents,
  ...schoolEvents,
  ...careerEvents,
  ...relationshipEvents,
  ...healthEvents,
  ...randomEvents
]
