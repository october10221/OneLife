import type { LifeEvent } from '../../models'

export const randomEvents: LifeEvent[] = [
  {
    id: 'random_found_cash',
    title: 'เจอเงินสด',
    description: 'คุณเจอเงินสดตกอยู่บนพื้นระหว่างเดินกลับบ้าน',
    minAge: 8,
    maxAge: 90,
    weight: 5,
    tags: ['random', 'money'],
    choices: [
      {
        id: 'keep_it',
        label: 'เก็บไว้เอง',
        resultText: 'คุณเก็บเงินไว้และเอาไปให้รางวัลตัวเองภายหลัง',
        effects: { money: 50, happiness: 1 }
      },
      {
        id: 'turn_it_in',
        label: 'นำไปส่งคืน',
        resultText: 'คุณนำเงินไปส่งคืนและรู้สึกดีกับทางเลือกนี้',
        effects: { happiness: 3 }
      }
    ]
  },
  {
    id: 'random_quiet_year',
    title: 'ปีที่เงียบสงบ',
    description: 'ปีนี้ไม่มีอะไรหวือหวา ชีวิตค่อยๆ เดินหน้าต่อไปอย่างเงียบสงบ',
    minAge: 0,
    maxAge: 100,
    weight: 4,
    tags: ['random'],
    choices: [
      {
        id: 'enjoy_peace',
        label: 'เพลิดเพลินกับความสงบ',
        resultText: 'คุณเห็นคุณค่าของความมั่นคงนี้',
        effects: { happiness: 1, health: 1 }
      },
      {
        id: 'feel_restless',
        label: 'รู้สึกอยู่ไม่สุข',
        resultText: 'คุณสงสัยว่าตัวเองควรทำอะไรกับชีวิตให้มากกว่านี้หรือเปล่า',
        effects: { happiness: -1, intelligence: 1 }
      }
    ]
  }
]
