import type { Player } from '../../game/models'
import { goalDefinitions } from '../../game/data/goals'
import { getCareerTitle } from '../../game/engine/careerProgress'
import { getNetWorth } from '../../game/engine/finance'
import { calculateLifeScore, getEarnedAchievements, getLifePersona } from '../../game/engine/lifeVerdict'
import { partnerStatusLabels } from '../../game/engine/people'
import { formatMoney } from '../../utils/formatMoney'

type LifeSummaryPanelProps = {
  player: Player
}

export function LifeSummaryPanel({ player }: LifeSummaryPanelProps) {
  const finalCareer = player.job === undefined ? 'None' : getCareerTitle(player.job)
  const siblingText = player.family.siblings.length === 0 ? 'no siblings' : `${player.family.siblings.length} sibling(s)`
  const persona = getLifePersona(player)
  const { score, rating } = calculateLifeScore(player)
  const achievements = getEarnedAchievements(player)

  return (
    <section className="panel life-summary">
      <h2>Life Summary</h2>

      {player.causeOfDeath !== undefined && <p className="death-cause">สาเหตุการจากไป: {player.causeOfDeath}</p>}

      <div className="persona-block">
        <h3>{player.name} คือ{persona.title}</h3>
        <p>{persona.description}</p>
      </div>

      <p className="life-rating">
        <strong>{rating}</strong> — {score} คะแนน
      </p>

      {achievements.length > 0 && (
        <div className="achievement-block">
          <h3>ฉายาที่ได้รับ</h3>
          <ul className="achievement-list">
            {achievements.map(achievement => (
              <li key={achievement.id}>
                <strong>{achievement.label}</strong> — {achievement.description}
              </li>
            ))}
          </ul>
        </div>
      )}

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
          <span>Net worth</span>
          <strong>{formatMoney(getNetWorth(player))}</strong>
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
        {player.partnerProfile !== undefined && (
          <p>
            <span>คู่ชีวิต</span>
            <strong>
              {player.partnerProfile.name} ({partnerStatusLabels[player.partnerProfile.status]})
            </strong>
          </p>
        )}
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
