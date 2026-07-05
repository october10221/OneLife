import type { Player } from '../models'
import { MAX_NATURAL_AGE } from '../constants'
import { updateGoalProgress } from './goals'

export function shouldDie(player: Player): boolean {
  if (player.health <= 0) return true
  if (player.age > MAX_NATURAL_AGE) return true
  return false
}

export function getNaturalDeathCause(player: Player, inPrison = false): string {
  if (player.age > MAX_NATURAL_AGE) {
    return inPrison ? 'สิ้นอายุขัยในเรือนจำ' : 'สิ้นอายุขัยอย่างสงบ'
  }
  if (inPrison) return 'เสียชีวิตในเรือนจำ'
  if (player.conditions.length > 0) return 'โรคเรื้อรังรุมเร้า'
  return 'สุขภาพทรุดโทรมตามวัย'
}

export function markDead(player: Player, cause: string): Player {
  const settledPlayer = updateGoalProgress(player)

  return {
    ...settledPlayer,
    alive: false,
    causeOfDeath: cause,
    pendingEvent: undefined,
    log: [
      ...settledPlayer.log,
      {
        age: player.age,
        text: `คุณเสียชีวิตเมื่ออายุ ${player.age} ปี — ${cause}`
      }
    ]
  }
}
