import type { Player } from '../models'
import { MAX_NATURAL_AGE } from '../constants'
import { updateGoalProgress } from './goals'

export function shouldDie(player: Player): boolean {
  if (player.health <= 0) return true
  if (player.age > MAX_NATURAL_AGE) return true
  return false
}

export function markDead(player: Player): Player {
  const settledPlayer = updateGoalProgress(player)

  return {
    ...settledPlayer,
    alive: false,
    pendingEvent: undefined,
    log: [
      ...settledPlayer.log,
      {
        age: player.age,
        text: `คุณเสียชีวิตเมื่ออายุ ${player.age} ปี`
      }
    ]
  }
}
