import type { LifeEvent } from '../../models'

export const healthEvents: LifeEvent[] = [
  {
    id: 'health_seasonal_flu',
    title: 'ไข้หวัดตามฤดูกาล',
    description: 'คุณเป็นไข้หวัดและรู้สึกอ่อนแรงอยู่หลายวัน',
    minAge: 5,
    maxAge: 95,
    weight: 6,
    tags: ['health'],
    choices: [
      {
        id: 'rest',
        label: 'พักผ่อนให้หาย',
        resultText: 'คุณดูแลอาการอย่างจริงจังและค่อยๆ ฟื้นตัว',
        effects: { health: -1, happiness: -1 }
      },
      {
        id: 'ignore_it',
        label: 'ไม่สนใจอาการ',
        resultText: 'คุณฝืนตัวเองมากเกินไปและอาการแย่ลง',
        effects: { health: -8, happiness: -3 }
      }
    ]
  },
  {
    id: 'health_start_exercise',
    title: 'นิสัยการออกกำลังกาย',
    description: 'คุณคิดจะเริ่มกิจวัตรออกกำลังกายแบบง่ายๆ',
    minAge: 13,
    maxAge: 80,
    weight: 7,
    tags: ['health'],
    choices: [
      {
        id: 'start_small',
        label: 'เริ่มจากเล็กๆ',
        resultText: 'กิจวัตรง่ายๆ ทำให้คุณรู้สึกมีพลังมากขึ้น',
        effects: { health: 5, happiness: 1 }
      },
      {
        id: 'skip_it',
        label: 'ข้ามไปก่อน',
        resultText: 'คุณตัดสินใจไม่เปลี่ยนกิจวัตรของตัวเอง',
        effects: { happiness: 1 }
      }
    ]
  }
]
