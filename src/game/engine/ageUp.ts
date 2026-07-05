import type { LifeEvent, Player } from '../models'
import { pickEvent } from './eventPicker'
import { getNaturalDeathCause, markDead, shouldDie } from './death'
import { clampPlayerStats } from './playerStats'
import { applyEducationMilestones } from './educationProgress'
import { applyCareerYear, getYearlySalary } from './careerProgress'
import { applyFinanceYear, getYearlyExpenses } from './finance'
import { applyWellnessYear } from './wellness'
import { updateGoalProgress } from './goals'
import { STAT_MAX, STAT_MIN } from '../constants'
import { clamp } from '../../utils/clamp'

function applyYearlyAging(player: Player): Player {
  const healthDecay = player.age >= 55 ? 2 : 1
  const salary = player.job === undefined ? 0 : getYearlySalary(player.job)
  const expenses = getYearlyExpenses({ ...player, age: player.age + 1 })

  const moneyParts = [
    ...(salary > 0 ? [`เงินเดือนทั้งปี +${salary.toLocaleString()}`] : []),
    ...(expenses > 0 ? [`ค่าใช้จ่าย -${expenses.toLocaleString()}`] : [])
  ]

  return clampPlayerStats({
    ...player,
    age: player.age + 1,
    actionsUsedThisYear: 0,
    health: player.health - healthDecay,
    log: [
      ...player.log,
      {
        age: player.age + 1,
        text:
          moneyParts.length > 0
            ? `คุณอายุ ${player.age + 1} ปี — ${moneyParts.join(' / ')}`
            : `คุณอายุ ${player.age + 1} ปี`
      }
    ]
  })
}

function agePrisonYear(player: Player): Player {
  const yearsLeft = (player.prisonYearsLeft ?? 0) - 1
  const newAge = player.age + 1

  return clampPlayerStats({
    ...player,
    age: newAge,
    actionsUsedThisYear: 0,
    prisonYearsLeft: yearsLeft > 0 ? yearsLeft : undefined,
    health: player.health - (newAge >= 55 ? 3 : 2),
    happiness: player.happiness - 3,
    stress: clamp(player.stress + 5, STAT_MIN, STAT_MAX),
    log: [
      ...player.log,
      {
        age: newAge,
        text: `คุณอายุ ${newAge} ปี — อีกหนึ่งปีที่ผ่านไปหลังกำแพงเรือนจำ`
      },
      ...(yearsLeft <= 0
        ? [
            {
              age: newAge,
              text: 'คุณพ้นโทษแล้ว ประตูเรือนจำปิดลงข้างหลัง โลกข้างนอกไม่เหมือนเดิมอีกต่อไป'
            }
          ]
        : [])
    ]
  })
}

export function ageUp(player: Player, events: LifeEvent[]): Player {
  if (!player.alive) return player
  if (player.pendingEvent !== undefined) return player

  if ((player.prisonYearsLeft ?? 0) > 0) {
    const agedPrisoner = updateGoalProgress(agePrisonYear(player))
    if (shouldDie(agedPrisoner)) {
      return markDead(agedPrisoner, getNaturalDeathCause(agedPrisoner, true))
    }
    return agedPrisoner
  }

  const agedPlayer = updateGoalProgress(
    applyEducationMilestones(applyWellnessYear(applyFinanceYear(applyCareerYear(applyYearlyAging(player)))))
  )

  if (shouldDie(agedPlayer)) {
    return markDead(agedPlayer, getNaturalDeathCause(agedPlayer))
  }

  return {
    ...agedPlayer,
    pendingEvent: pickEvent(events, agedPlayer)
  }
}
