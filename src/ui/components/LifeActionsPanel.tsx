import { MAX_ACTIONS_PER_YEAR } from '../../game/constants'
import { isActionEligible } from '../../game/engine/applyLifeAction'
import type { LifeAction, Player } from '../../game/models'

type LifeActionsPanelProps = {
  actions: LifeAction[]
  player: Player
  onAction: (action: LifeAction) => void
}

export function LifeActionsPanel({ actions, player, onAction }: LifeActionsPanelProps) {
  const remainingActions = Math.max(0, MAX_ACTIONS_PER_YEAR - player.actionsUsedThisYear)

  return (
    <section className="panel life-actions">
      <div className="panel-heading">
        <div>
          <h2>Yearly Actions</h2>
          <p>{remainingActions} action(s) left this year</p>
        </div>
      </div>

      <div className="action-grid">
        {actions.map(action => {
          const eligible = isActionEligible(action, player)

          return (
            <button key={action.id} type="button" disabled={!eligible} onClick={() => onAction(action)}>
              <strong>{action.label}</strong>
              <span>{action.description}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
