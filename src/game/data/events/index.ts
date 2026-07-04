import type { LifeEvent } from '../../models'
import { careerEvents } from './careerEvents'
import { childhoodEvents } from './childhoodEvents'
import { familyEvents } from './familyEvents'
import { healthEvents } from './healthEvents'
import { randomEvents } from './randomEvents'
import { relationshipEvents } from './relationshipEvents'
import { schoolEvents } from './schoolEvents'

export const allEvents: LifeEvent[] = [
  ...childhoodEvents,
  ...schoolEvents,
  ...familyEvents,
  ...careerEvents,
  ...relationshipEvents,
  ...healthEvents,
  ...randomEvents
]
