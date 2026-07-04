import type { LifeEvent } from '../../models'

export const familyEvents: LifeEvent[] = [
  {
    id: 'family_parent_advice',
    title: 'คำแนะนำจากพ่อแม่',
    description: 'พ่อแม่ของคุณชวนคุยเรื่องทางเลือกสำคัญในชีวิต',
    minAge: 8,
    maxAge: 45,
    weight: 8,
    tags: ['family', 'relationship'],
    choices: [
      {
        id: 'listen_carefully',
        label: 'ตั้งใจฟัง',
        resultText: 'คุณฟังอย่างจริงใจและได้มุมมองใหม่จากครอบครัว',
        effects: { intelligence: 2, happiness: 1, relationships: { parents: 5 } }
      },
      {
        id: 'brush_it_off',
        label: 'ปล่อยผ่าน',
        resultText: 'คุณไม่ได้ใส่ใจมากนัก และบทสนทนาจบลงแบบห่างเหิน',
        effects: { happiness: -1, relationships: { parents: -4 } }
      }
    ]
  },
  {
    id: 'family_sibling_argument',
    title: 'ทะเลาะกับพี่น้อง',
    description: 'คุณกับพี่น้องมีปากเสียงกันเรื่องเล็กๆ ที่บานปลาย',
    minAge: 5,
    maxAge: 30,
    weight: 7,
    tags: ['family', 'relationship'],
    condition: player => player.family.siblings.length > 0,
    choices: [
      {
        id: 'make_peace',
        label: 'เป็นฝ่ายคืนดี',
        resultText: 'คุณยอมลดทิฐิและบรรยากาศในบ้านก็ดีขึ้น',
        effects: { happiness: 2, relationships: { parents: 2 } }
      },
      {
        id: 'hold_grudge',
        label: 'เก็บความไม่พอใจไว้',
        resultText: 'คุณยังไม่อยากยอม และความตึงเครียดยังค้างอยู่',
        effects: { happiness: -3, relationships: { parents: -1 } }
      }
    ]
  }
]
