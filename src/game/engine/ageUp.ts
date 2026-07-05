import type { LifeEvent, Player } from '../models'
import { pickEvent } from './eventPicker'
import { markDead, shouldDie } from './death'
import { clampPlayerStats } from './playerStats'
import { applyEducationMilestones } from './educationProgress'
import { updateGoalProgress } from './goals'

function applyYearlyAging(player: Player): Player {
  const healthDecay = player.age >= 55 ? 2 : 1

  return clampPlayerStats({
    ...player,
    age: player.age + 1,
    actionsUsedThisYear: 0,
    health: player.health - healthDecay,
    log: [
      ...player.log,
      {
        age: player.age + 1,
        text: `คุณอายุ ${player.age + 1} ปี`
      }
    ]
  })
}

export function ageUp(player: Player, events: LifeEvent[]): Player {
  if (!player.alive) return player
  if (player.pendingEvent !== undefined) return player

  const agedPlayer = updateGoalProgress(applyEducationMilestones(applyYearlyAging(player)))

  if (shouldDie(agedPlayer)) {
    return markDead(agedPlayer)
  }

  return {
    ...agedPlayer,
    pendingEvent: pickEvent(events, agedPlayer)
  }
}
