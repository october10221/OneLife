import type { LifeRecord } from '../../game/models'
import { formatMoney } from '../../utils/formatMoney'

type HallOfFamePanelProps = {
  records: LifeRecord[]
  onClose: () => void
}

function mostCommon(values: string[]): string | undefined {
  const counts = new Map<string, number>()
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
}

export function HallOfFamePanel({ records, onClose }: HallOfFamePanelProps) {
  const totalLives = records.length
  const oldest = records.reduce<LifeRecord | undefined>(
    (best, record) => (best === undefined || record.diedAtAge > best.diedAtAge ? record : best),
    undefined
  )
  const bestScore = records.reduce<LifeRecord | undefined>(
    (best, record) => (best === undefined || record.score > best.score ? record : best),
    undefined
  )
  const richest = records.reduce<LifeRecord | undefined>(
    (best, record) => (best === undefined || record.netWorth > best.netWorth ? record : best),
    undefined
  )
  const averageAge = totalLives === 0 ? 0 : Math.round(records.reduce((sum, r) => sum + r.diedAtAge, 0) / totalLives)
  const commonPersona = mostCommon(records.map(record => record.personaTitle))
  const commonCause = mostCommon(records.map(record => record.causeOfDeath))
  const uniqueAchievements = new Set(records.flatMap(record => record.achievements))

  return (
    <section className="panel hall-of-fame">
      <div className="panel-heading">
        <div>
          <h2>หอเกียรติยศ</h2>
          <p>บันทึกของทุกชีวิตที่เคยผ่านมา</p>
        </div>
        <button type="button" onClick={onClose}>
          กลับสู่เกม
        </button>
      </div>

      {totalLives === 0 ? (
        <p className="actions-empty">ยังไม่มีชีวิตที่จบลง — เรื่องราวแรกของคุณกำลังถูกเขียนอยู่</p>
      ) : (
        <>
          <div className="hof-stats">
            <p>
              <span>ชีวิตทั้งหมด</span>
              <strong>{totalLives}</strong>
            </p>
            <p>
              <span>อายุเฉลี่ย</span>
              <strong>{averageAge} ปี</strong>
            </p>
            {oldest && (
              <p>
                <span>อายุยืนที่สุด</span>
                <strong>{oldest.name} ({oldest.diedAtAge} ปี)</strong>
              </p>
            )}
            {bestScore && (
              <p>
                <span>คะแนนสูงสุด</span>
                <strong>{bestScore.name} ({bestScore.score})</strong>
              </p>
            )}
            {richest && (
              <p>
                <span>มั่งคั่งที่สุด</span>
                <strong>{richest.name} ({formatMoney(richest.netWorth)})</strong>
              </p>
            )}
            {commonPersona && (
              <p>
                <span>คุณมักใช้ชีวิตแบบ</span>
                <strong>{commonPersona}</strong>
              </p>
            )}
            {commonCause && (
              <p>
                <span>จากไปด้วยสาเหตุยอดฮิต</span>
                <strong>{commonCause}</strong>
              </p>
            )}
            <p>
              <span>ฉายาที่เคยได้ (ไม่ซ้ำ)</span>
              <strong>{uniqueAchievements.size}</strong>
            </p>
          </div>

          <div className="hof-list">
            {records.map(record => (
              <article key={record.id} className="hof-card">
                <h3>
                  {record.name} — อยู่ถึง {record.diedAtAge} ปี
                </h3>
                <p className="hof-cause">{record.causeOfDeath}</p>
                <p className="hof-persona">
                  <strong>คือ{record.personaTitle}</strong> — {record.personaDescription}
                </p>
                <p>
                  {record.rating} ({record.score} คะแนน)
                  {record.careerTitle !== undefined && <> · {record.careerTitle}</>}
                  {record.partnerName !== undefined && <> · คู่ชีวิต: {record.partnerName}</>}
                  {record.goalsTotal > 0 && <> · เป้าหมาย {record.goalsAchieved}/{record.goalsTotal}</>}
                </p>
                {record.achievements.length > 0 && <p className="hof-achievements">ฉายา: {record.achievements.join(', ')}</p>}
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
