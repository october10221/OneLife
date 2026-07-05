import type { Player } from '../../game/models'
import { goalDefinitions } from '../../game/data/goals'

type GoalsPanelProps = {
  player: Player
}

export function GoalsPanel({ player }: GoalsPanelProps) {
  if (player.goals.length === 0) return null

  return (
    <section className="panel goals-panel">
      <h2>เป้าหมายชีวิต</h2>
      <ul className="goal-list">
        {player.goals.map(goal => {
          const definition = goalDefinitions[goal.id]
          const achieved = goal.achievedAtAge !== undefined
          return (
            <li key={goal.id} className={achieved ? 'goal-achieved' : undefined}>
              <span>{achieved ? '✓' : '○'}</span> {definition.label}
              {achieved && <small> (อายุ {goal.achievedAtAge})</small>}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
