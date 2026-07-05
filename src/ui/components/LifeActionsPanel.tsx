import { useState } from 'react'
import { MAX_ACTIONS_PER_YEAR } from '../../game/constants'
import { isActionEligible } from '../../game/engine/applyLifeAction'
import type { LifeAction, LifeActionTag, Player } from '../../game/models'

type LifeActionsPanelProps = {
  actions: LifeAction[]
  player: Player
  onAction: (action: LifeAction) => void
}

const categoryOrder: LifeActionTag[] = ['education', 'health', 'family', 'social', 'career', 'finance']

const categoryLabels: Record<LifeActionTag, string> = {
  education: 'การเรียน',
  health: 'สุขภาพ',
  family: 'ครอบครัว',
  social: 'สังคม',
  career: 'การงาน',
  finance: 'การเงิน'
}

export function LifeActionsPanel({ actions, player, onAction }: LifeActionsPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState<LifeActionTag | undefined>(undefined)
  const remainingActions = Math.max(0, MAX_ACTIONS_PER_YEAR - player.actionsUsedThisYear)

  const eligibleActions = actions.filter(action => isActionEligible(action, player))
  const categories = categoryOrder.filter(category =>
    eligibleActions.some(action => action.category === category)
  )
  const activeCategory =
    selectedCategory !== undefined && categories.includes(selectedCategory) ? selectedCategory : categories[0]
  const visibleActions = eligibleActions.filter(action => action.category === activeCategory)

  return (
    <section className="panel life-actions">
      <div className="panel-heading">
        <div>
          <h2>Yearly Actions</h2>
          <p>เหลือ {remainingActions} ครั้งในปีนี้</p>
        </div>
      </div>

      {eligibleActions.length === 0 ? (
        <p className="actions-empty">
          {remainingActions === 0 ? 'ใช้ครบแล้วปีนี้ — กด Age +1 เพื่อไปต่อ' : 'ยังไม่มีสิ่งที่ทำได้ในตอนนี้'}
        </p>
      ) : (
        <>
          <div className="action-tabs">
            {categories.map(category => {
              const count = eligibleActions.filter(action => action.category === category).length
              return (
                <button
                  key={category}
                  type="button"
                  className={category === activeCategory ? 'action-tab active' : 'action-tab'}
                  onClick={() => setSelectedCategory(category)}
                >
                  {categoryLabels[category]} ({count})
                </button>
              )
            })}
          </div>

          <div className="action-grid">
            {visibleActions.map(action => (
              <button key={action.id} type="button" onClick={() => onAction(action)}>
                <strong>
                  {action.label}
                  {action.cooldownYears !== undefined && (
                    <small className="cooldown-hint"> ⏳ ทุก {action.cooldownYears} ปี</small>
                  )}
                </strong>
                <span>{action.description}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
