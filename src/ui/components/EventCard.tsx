import type { Choice, LifeEvent } from '../../game/models'

type EventCardProps = {
  event: LifeEvent
  onChoose: (choice: Choice) => void
}

export function EventCard({ event, onChoose }: EventCardProps) {
  return (
    <section className="panel event-card">
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      <div className="choice-list">
        {event.choices.map(choice => (
          <button key={choice.id} type="button" onClick={() => onChoose(choice)}>
            {choice.label}
          </button>
        ))}
      </div>
    </section>
  )
}
