import type { LifeLogEntry } from '../../game/models'

type LifeLogPanelProps = {
  entries: LifeLogEntry[]
}

export function LifeLogPanel({ entries }: LifeLogPanelProps) {
  return (
    <section className="panel life-log">
      <h2>Life Log</h2>
      <ol>
        {entries.slice().reverse().map((entry, index) => (
          <li key={`${entry.age}-${index}`}>
            <strong>Age {entry.age}:</strong> {entry.text}
          </li>
        ))}
      </ol>
    </section>
  )
}
