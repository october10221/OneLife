import type { GoalId, Player, PlayerGoal } from '../models'
import { allGoalIds, goalDefinitions } from '../data/goals'
import { randomInt } from './random'

export function rollGoals(count = 2): GoalId[] {
  const pool = [...allGoalIds]
  const goals: GoalId[] = []
  while (goals.length < count && pool.length > 0) {
    goals.push(pool.splice(randomInt(0, pool.length - 1), 1)[0])
  }
  return goals
}

export function createPlayerGoals(goalIds: GoalId[]): PlayerGoal[] {
  return goalIds.map(id => ({ id }))
}

export function updateGoalProgress(player: Player): Player {
  const newlyAchieved = player.goals.filter(
    goal => goal.achievedAtAge === undefined && goalDefinitions[goal.id].check(player)
  )
  if (newlyAchieved.length === 0) return player

  return {
    ...player,
    goals: player.goals.map(goal =>
      newlyAchieved.includes(goal) ? { ...goal, achievedAtAge: player.age } : goal
    ),
    log: [
      ...player.log,
      ...newlyAchieved.map(goal => ({
        age: player.age,
        text: `เป้าหมายชีวิตสำเร็จ: ${goalDefinitions[goal.id].label}`
      }))
    ]
  }
}
