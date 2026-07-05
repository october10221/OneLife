import type { Player } from '../../game/models'
import { goalDefinitions } from '../../game/data/goals'
import { formatMoney } from '../../utils/formatMoney'

type LifeSummaryPanelProps = {
  player: Player
}

export function LifeSummaryPanel({ player }: LifeSummaryPanelProps) {
  const finalCareer = player.job ?? 'None'
  const siblingText = player.family.siblings.length === 0 ? 'no siblings' : `${player.family.siblings.length} sibling(s)`

  return (
    <section className="panel life-summary">
      <h2>Life Summary</h2>
      <div className="summary-grid">
        <p>
          <span>Age reached</span>
          <strong>{player.age}</strong>
        </p>
        <p>
          <span>Final money</span>
          <strong>{formatMoney(player.money)}</strong>
        </p>
        <p>
          <span>Education</span>
          <strong>{player.education}</strong>
        </p>
        <p>
          <span>Career</span>
          <strong>{finalCareer}</strong>
        </p>
        <p>
          <span>Family</span>
          <strong>{player.family.motherName}, {player.family.fatherName}, {siblingText}</strong>
        </p>
        <p>
          <span>Strongest stat</span>
          <strong>{getStrongestStat(player)}</strong>
        </p>
        {player.goals.length > 0 && (
          <p>
            <span>เป้าหมายชีวิต</span>
            <strong>
              สำเร็จ {player.goals.filter(goal => goal.achievedAtAge !== undefined).length}/{player.goals.length} —{' '}
              {player.goals
                .map(goal => `${goal.achievedAtAge !== undefined ? '✓' : '✗'} ${goalDefinitions[goal.id].label}`)
                .join(', ')}
            </strong>
          </p>
        )}
      </div>
    </section>
  )
}

function getStrongestStat(player: Player): string {
  const stats = [
    ['Health', player.health],
    ['Happiness', player.happiness],
    ['Intelligence', player.intelligence],
    ['Looks', player.looks]
  ] as const

  return stats.reduce((best, current) => (current[1] > best[1] ? current : best))[0]
}
