import type { LifeEvent } from '../../models'

export const educationEvents: LifeEvent[] = [
  {
    id: 'education_college_study_group',
    title: 'กลุ่มติวใน College',
    description: 'เพื่อนร่วมชั้นชวนคุณเข้ากลุ่มติวสำหรับวิชาที่ยากเป็นพิเศษ',
    minAge: 18,
    maxAge: 35,
    weight: 8,
    tags: ['school', 'relationship'],
    condition: player => player.education === 'college',
    choices: [
      {
        id: 'join_group',
        label: 'เข้าร่วมกลุ่มติว',
        resultText: 'คุณได้แลกเปลี่ยนความรู้กับเพื่อนและเข้าใจบทเรียนมากขึ้น',
        effects: { intelligence: 4, happiness: 1, relationships: { friends: 3 } }
      },
      {
        id: 'study_alone',
        label: 'อ่านเองคนเดียว',
        resultText: 'คุณควบคุมเวลาของตัวเองได้ดี แต่พลาดโอกาสรู้จักเพื่อนใหม่',
        effects: { intelligence: 2, happiness: -1 }
      }
    ]
  },
  {
    id: 'education_graduate_deadline',
    title: 'กำหนดส่งงานวิจัย',
    description: 'งานสำคัญใน Graduate program ใกล้ถึงกำหนดส่ง และคุณต้องตัดสินใจว่าจะจัดการอย่างไร',
    minAge: 22,
    maxAge: 45,
    weight: 7,
    tags: ['school'],
    condition: player => player.education === 'graduate',
    choices: [
      {
        id: 'focus_deeply',
        label: 'ทุ่มสมาธิเต็มที่',
        resultText: 'คุณทำงานออกมาได้ดีมาก แต่แทบไม่มีเวลาพัก',
        effects: { intelligence: 5, health: -2, happiness: -2 }
      },
      {
        id: 'keep_balance',
        label: 'รักษาสมดุลชีวิต',
        resultText: 'คุณส่งงานที่ดีพอและยังเหลือแรงดูแลตัวเอง',
        effects: { intelligence: 2, health: 1, happiness: 1 }
      }
    ]
  }
]
