import { useEffect, useState } from 'react'
import { ageUp } from '../../game/engine/ageUp'
import { applyChoice } from '../../game/engine/applyChoice'
import { applyLifeAction } from '../../game/engine/applyLifeAction'
import { lifeActions } from '../../game/data/actions'
import { allEvents } from '../../game/data/events'
import { createNewLife } from '../../game/createNewLife'
import { createLifeRecord } from '../../game/engine/lifeVerdict'
import type { Choice, Gender, GoalId, LifeAction, LifeRecord, Player } from '../../game/models'
import { loadGame } from '../../storage/loadGame'
import { clearSaveGame, getActiveSlot, saveGame, setActiveSlot } from '../../storage/saveGame'
import { SAVE_SLOTS, type SaveSlot } from '../../storage/storageKeys'
import { archiveLifeRecord, loadHallOfFame } from '../../storage/hallOfFame'
import { AgeButton } from '../components/AgeButton'
import { EventCard } from '../components/EventCard'
import { GoalPickerPanel } from '../components/GoalPickerPanel'
import { GoalsPanel } from '../components/GoalsPanel'
import { HallOfFamePanel } from '../components/HallOfFamePanel'
import { LifeActionsPanel } from '../components/LifeActionsPanel'
import { LifeLogPanel } from '../components/LifeLogPanel'
import { LifeSummaryPanel } from '../components/LifeSummaryPanel'
import { StatsPanel } from '../components/StatsPanel'

type NewLifeSetup =
  | { step: 'gender' }
  | { step: 'goals'; gender?: Gender }

export function LifeScreen() {
  const [slot, setSlot] = useState<SaveSlot>(() => getActiveSlot())
  const [player, setPlayer] = useState<Player>(() => loadGame(getActiveSlot()) ?? createNewLife())
  const [setup, setSetup] = useState<NewLifeSetup | undefined>(undefined)
  const [selectedGoals, setSelectedGoals] = useState<GoalId[]>([])
  const [hallRecords, setHallRecords] = useState<LifeRecord[]>(() => loadHallOfFame())
  const [showHall, setShowHall] = useState(false)

  useEffect(() => {
    saveGame(player, slot)
  }, [player, slot])

  useEffect(() => {
    if (!player.alive) {
      setHallRecords(archiveLifeRecord(createLifeRecord(player)))
    }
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

  function handleGenderPicked(gender?: Gender) {
    setSetup({ step: 'goals', gender })
    setSelectedGoals([])
  }

  function handleToggleGoal(goal: GoalId) {
    setSelectedGoals(current =>
      current.includes(goal) ? current.filter(id => id !== goal) : [...current, goal]
    )
  }

  function handleStartLife(goals?: GoalId[]) {
    if (setup?.step !== 'goals') return
    clearSaveGame(slot)
    setPlayer(createNewLife(undefined, setup.gender, goals))
    setSetup(undefined)
    setSelectedGoals([])
  }

  function handleCancelSetup() {
    setSetup(undefined)
    setSelectedGoals([])
  }

  function handleSwitchSlot(nextSlot: SaveSlot) {
    if (nextSlot === slot) return
    setActiveSlot(nextSlot)
    setSlot(nextSlot)
    setPlayer(loadGame(nextSlot) ?? createNewLife())
    setSetup(undefined)
    setSelectedGoals([])
    setShowHall(false)
  }

  const canAgeUp = player.alive && player.pendingEvent === undefined

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <h1>One Life</h1>
          <p>หนึ่งชีวิต หลายทางเลือก — ทุกการตัดสินใจมีราคาของมัน</p>
        </div>
        {setup?.step === 'gender' ? (
          <div className="gender-picker">
            <button type="button" onClick={() => handleGenderPicked('male')}>
              ชาย
            </button>
            <button type="button" onClick={() => handleGenderPicked('female')}>
              หญิง
            </button>
            <button type="button" onClick={() => handleGenderPicked()}>
              สุ่ม
            </button>
            <button type="button" onClick={handleCancelSetup}>
              ยกเลิก
            </button>
          </div>
        ) : (
          <div className="hero-buttons">
            <div className="slot-picker">
              {SAVE_SLOTS.map(saveSlot => (
                <button
                  key={saveSlot}
                  type="button"
                  className={saveSlot === slot ? 'slot-button active' : 'slot-button'}
                  onClick={() => handleSwitchSlot(saveSlot)}
                >
                  Slot {saveSlot}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setShowHall(current => !current)}>
              หอเกียรติยศ{hallRecords.length > 0 ? ` (${hallRecords.length})` : ''}
            </button>
            <button type="button" onClick={() => setSetup({ step: 'gender' })} disabled={setup !== undefined}>
              New Life
            </button>
          </div>
        )}
      </header>

      <div className="layout-grid">
        <div className="side-column">
          <StatsPanel player={player} />
          <GoalsPanel player={player} />
        </div>

        <section className="main-column">
          {showHall ? (
            <HallOfFamePanel records={hallRecords} onClose={() => setShowHall(false)} />
          ) : setup?.step === 'goals' ? (
            <GoalPickerPanel
              selected={selectedGoals}
              onToggle={handleToggleGoal}
              onConfirm={() => handleStartLife(selectedGoals)}
              onRandom={() => handleStartLife()}
              onCancel={handleCancelSetup}
            />
          ) : player.pendingEvent === undefined ? (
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
