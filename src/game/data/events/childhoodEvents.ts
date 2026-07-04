import type { LifeEvent } from '../../models'

export const childhoodEvents: LifeEvent[] = [
  {
    id: 'child_first_friend',
    title: 'เพื่อนใหม่',
    description: 'คุณเจอเด็กอีกคนที่สวนสาธารณะ และเขาอยากเล่นกับคุณ',
    minAge: 3,
    maxAge: 8,
    weight: 10,
    tags: ['childhood', 'relationship'],
    choices: [
      {
        id: 'play_together',
        label: 'เล่นด้วยกัน',
        resultText: 'คุณใช้เวลาช่วงบ่ายเล่นด้วยกันและรู้สึกเหงาน้อยลง',
        effects: { happiness: 6, relationships: { friends: 8 } }
      },
      {
        id: 'stay_near_parents',
        label: 'อยู่ใกล้พ่อแม่',
        resultText: 'คุณอยู่ใกล้พ่อแม่และรู้สึกปลอดภัย',
        effects: { happiness: 2, relationships: { parents: 3 } }
      }
    ]
  },
  {
    id: 'child_broken_toy',
    title: 'ของเล่นพัง',
    description: 'ของเล่นชิ้นโปรดของคุณพังหลังจากเล่นหนักมาทั้งวัน',
    minAge: 2,
    maxAge: 9,
    weight: 8,
    tags: ['childhood', 'random'],
    choices: [
      {
        id: 'ask_for_help',
        label: 'ขอให้ผู้ใหญ่ช่วยซ่อม',
        resultText: 'มีคนช่วยซ่อมมันจนยังพอใช้ต่อได้',
        effects: { happiness: 1, intelligence: 1 }
      },
      {
        id: 'throw_tantrum',
        label: 'ร้องโวยวาย',
        resultText: 'คุณร้องไห้เสียงดัง ไม่มีใครมีความสุขกับบ่ายวันนั้น',
        effects: { happiness: -4 }
      }
    ]
  }
]
