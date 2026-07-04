import { useEffect, useState } from 'react'
import { ageUp } from '../../game/engine/ageUp'
import { applyChoice } from '../../game/engine/applyChoice'
import { applyLifeAction } from '../../game/engine/applyLifeAction'
import { lifeActions } from '../../game/data/actions'
import { allEvents } from '../../game/data/events'
import { createNewLife } from '../../game/createNewLife'
import type { Choice, LifeAction, Player } from '../../game/models'
import { loadGame } from '../../storage/loadGame'
import { clearSaveGame, saveGame } from '../../storage/saveGame'
import { AgeButton } from '../components/AgeButton'
import { EventCard } from '../components/EventCard'
import { LifeActionsPanel } from '../components/LifeActionsPanel'
import { LifeLogPanel } from '../components/LifeLogPanel'
import { LifeSummaryPanel } from '../components/LifeSummaryPanel'
import { StatsPanel } from '../components/StatsPanel'

export function LifeScreen() {
  const [player, setPlayer] = useState<Player>(() => loadGame() ?? createNewLife())

  useEffect(() => {
    saveGame(player)
  }, [player])

  function handleAgeUp() {
    setPlayer(current => ageUp(current, allEvents))
  }

  function handleChoice(choice: Choice) {
    setPlayer(current => {
      if (current.pendingEvent === undefined) return current
      return applyChoice(current, current.pendingEvent, choice)
    })
  }

  function handleLifeAction(action: LifeAction) {
    setPlayer(current => applyLifeAction(current, action))
  }

  function handleNewLife() {
    clearSaveGame()
    setPlayer(createNewLife())
  }

  const canAgeUp = player.alive && player.pendingEvent === undefined

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <h1>One Life</h1>
          <p>A minimal local-first life simulator prototype.</p>
        </div>
        <button type="button" onClick={handleNewLife}>
          New Life
        </button>
      </header>

      <div className="layout-grid">
        <StatsPanel player={player} />

        <section className="main-column">
          {player.pendingEvent === undefined ? (
            <>
              {player.alive && (
                <LifeActionsPanel actions={lifeActions} player={player} onAction={handleLifeAction} />
              )}

              <section className="panel action-panel">
                <h2>{player.alive ? 'Another year awaits.' : 'Life complete.'}</h2>
                <p>
                  {player.alive
                    ? 'Take actions or age up to see what happens next.'
                    : 'Start a new life to play again.'}
                </p>
                <AgeButton disabled={!canAgeUp} onAgeUp={handleAgeUp} />
              </section>
            </>
          ) : (
            <EventCard event={player.pendingEvent} onChoose={handleChoice} />
          )}

          {!player.alive && <LifeSummaryPanel player={player} />}

          <LifeLogPanel entries={player.log} />
        </section>
      </div>
    </main>
  )
}
