import type { LifeEvent } from '../../models'

export const schoolEvents: LifeEvent[] = [
  {
    id: 'school_exam_pressure',
    title: 'ความกดดันก่อนสอบ',
    description: 'การสอบปลายภาคกำลังใกล้เข้ามา และคุณรู้สึกว่าความกดดันเริ่มสะสม',
    minAge: 12,
    maxAge: 18,
    weight: 12,
    tags: ['school'],
    choices: [
      {
        id: 'study_hard',
        label: 'ตั้งใจอ่านหนังสือ',
        resultText: 'คุณอ่านหนังสืออย่างสม่ำเสมอและรู้สึกพร้อมมากขึ้น',
        effects: { intelligence: 5, happiness: -2 }
      },
      {
        id: 'wing_it',
        label: 'วัดดวงเอา',
        resultText: 'คุณเลี่ยงการอ่านหนังสือและหวังว่าทุกอย่างจะออกมาดี',
        effects: { happiness: 2, intelligence: -3 }
      }
    ]
  },
  {
    id: 'school_group_project',
    title: 'งานกลุ่ม',
    description: 'ชั้นเรียนมอบหมายงานกลุ่มให้คุณทำกับคนที่แทบไม่รู้จัก',
    minAge: 10,
    maxAge: 18,
    weight: 10,
    tags: ['school', 'relationship'],
    choices: [
      {
        id: 'lead_project',
        label: 'เป็นคนนำทีม',
        resultText: 'คุณจัดระบบทีมและได้เรียนรู้วิธีประสานงานกับผู้คน',
        effects: { intelligence: 3, happiness: -1 }
      },
      {
        id: 'do_minimum',
        label: 'ทำเท่าที่จำเป็น',
        resultText: 'คุณเลี่ยงความเครียดได้ แต่เพื่อนร่วมทีมก็สังเกตเห็น',
        effects: { happiness: 1, intelligence: -1 }
      }
    ]
  }
]
