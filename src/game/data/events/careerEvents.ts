import type { LifeEvent } from '../../models'

export const careerEvents: LifeEvent[] = [
  {
    id: 'career_first_job_offer',
    title: 'ข้อเสนองานแรก',
    description: 'บริษัทเล็กแห่งหนึ่งเสนองานระดับเริ่มต้นให้คุณ',
    minAge: 18,
    maxAge: 30,
    weight: 10,
    tags: ['career', 'money'],
    condition: player => player.job === undefined,
    choices: [
      {
        id: 'accept_offer',
        label: 'รับข้อเสนอ',
        resultText: 'คุณเริ่มมีรายได้ที่มั่นคง',
        effects: { money: 12000, happiness: 2 }
      },
      {
        id: 'keep_searching',
        label: 'หางานต่อ',
        resultText: 'คุณปฏิเสธข้อเสนอและเปิดทางเลือกอื่นไว้',
        effects: { money: -1000, happiness: -1 }
      }
    ]
  },
  {
    id: 'career_overtime_request',
    title: 'คำขอทำงานล่วงเวลา',
    description: 'ผู้จัดการถามว่าคุณทำงานเพิ่มชั่วโมงในเดือนนี้ได้ไหม',
    minAge: 21,
    maxAge: 65,
    weight: 8,
    tags: ['career', 'money'],
    condition: player => player.job !== undefined,
    choices: [
      {
        id: 'work_overtime',
        label: 'ทำงานล่วงเวลา',
        resultText: 'คุณได้เงินเพิ่ม แต่รู้สึกหมดแรง',
        effects: { money: 2500, health: -3, happiness: -2 }
      },
      {
        id: 'protect_time',
        label: 'รักษาเวลาส่วนตัว',
        resultText: 'คุณเก็บช่วงเย็นไว้ให้ตัวเองและฟื้นพลังกลับมาบ้าง',
        effects: { happiness: 3, health: 1 }
      }
    ]
  }
]
