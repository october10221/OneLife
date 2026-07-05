import type { LifeLogEntry } from '../../game/models'

const MAX_VISIBLE_ENTRIES = 150

type LifeLogPanelProps = {
  entries: LifeLogEntry[]
}

export function LifeLogPanel({ entries }: LifeLogPanelProps) {
  const visibleEntries = entries.slice(-MAX_VISIBLE_ENTRIES).reverse()
  const hiddenCount = entries.length - visibleEntries.length

  return (
    <section className="panel life-log">
      <h2>Life Log</h2>
      <ol className="life-log-list">
        {visibleEntries.map((entry, index) => (
          <li key={`${entry.age}-${index}`}>
            <strong>Age {entry.age}:</strong> {entry.text}
          </li>
        ))}
      </ol>
      {hiddenCount > 0 && <p className="log-truncated">…และอีก {hiddenCount} เหตุการณ์ก่อนหน้านั้น</p>}
    </section>
  )
}
