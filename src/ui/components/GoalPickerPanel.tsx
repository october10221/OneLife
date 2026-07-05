import type { GoalId } from '../../game/models'
import { allGoalIds, goalDefinitions } from '../../game/data/goals'

type GoalPickerPanelProps = {
  selected: GoalId[]
  onToggle: (goal: GoalId) => void
  onConfirm: () => void
  onRandom: () => void
  onCancel: () => void
}

export function GoalPickerPanel({ selected, onToggle, onConfirm, onRandom, onCancel }: GoalPickerPanelProps) {
  return (
    <section className="panel goal-picker">
      <h2>เลือกเป้าหมายชีวิต</h2>
      <p>เลือกได้ 1–3 อย่าง สิ่งที่เลือกจะเป็นเป้าหมายติดตัวไปทั้งชีวิต</p>
      <div className="goal-picker-list">
        {allGoalIds.map(id => {
          const definition = goalDefinitions[id]
          const isSelected = selected.includes(id)
          return (
            <button
              key={id}
              type="button"
              className={isSelected ? 'goal-option selected' : 'goal-option'}
              onClick={() => onToggle(id)}
            >
              <strong>{definition.label}</strong>
              <small>{definition.description}</small>
            </button>
          )
        })}
      </div>
      <div className="goal-picker-actions">
        <button type="button" disabled={selected.length < 1 || selected.length > 3} onClick={onConfirm}>
          เริ่มชีวิตใหม่ ({selected.length}/3)
        </button>
        <button type="button" onClick={onRandom}>
          สุ่มเป้าหมายให้ฉัน
        </button>
        <button type="button" onClick={onCancel}>
          ยกเลิก
        </button>
      </div>
    </section>
  )
}
