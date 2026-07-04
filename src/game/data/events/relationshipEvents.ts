import type { LifeEvent } from '../../models'

export const relationshipEvents: LifeEvent[] = [
  {
    id: 'relationship_old_friend_calls',
    title: 'เพื่อนเก่าติดต่อมา',
    description: 'เพื่อนเก่าคนหนึ่งติดต่อมาและถามว่าชีวิตช่วงนี้เป็นอย่างไรบ้าง',
    minAge: 16,
    maxAge: 80,
    weight: 8,
    tags: ['relationship'],
    choices: [
      {
        id: 'catch_up',
        label: 'คุยกันจริงจัง',
        resultText: 'คุณได้คุยกันอย่างอบอุ่นและรู้สึกผูกพันมากขึ้น',
        effects: { happiness: 4, relationships: { friends: 5 } }
      },
      {
        id: 'ignore_call',
        label: 'ไม่รับสาย',
        resultText: 'คุณไม่รับสายและใช้ชีวิตในวันนั้นต่อไป',
        effects: { happiness: -1, relationships: { friends: -2 } }
      }
    ]
  },
  {
    id: 'relationship_possible_date',
    title: 'นัดเดตที่อาจเกิดขึ้น',
    description: 'คนที่น่าสนใจคนหนึ่งถามว่าคุณอยากไปดื่มกาแฟด้วยกันไหม',
    minAge: 18,
    maxAge: 60,
    weight: 7,
    tags: ['relationship'],
    condition: player => player.relationships.partner === undefined,
    choices: [
      {
        id: 'say_yes',
        label: 'ตอบตกลง',
        resultText: 'เดตครั้งนั้นเป็นไปได้ดีกว่าที่คาดไว้',
        effects: { happiness: 5, money: -40, relationships: { partner: 35 } }
      },
      {
        id: 'decline',
        label: 'ปฏิเสธอย่างสุภาพ',
        resultText: 'คุณยังคงโฟกัสกับแผนของตัวเอง',
        effects: { happiness: 1 }
      }
    ]
  }
]
