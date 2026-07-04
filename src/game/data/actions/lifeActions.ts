import type { LifeAction } from '../../models'

export const lifeActions: LifeAction[] = [
  {
    id: 'study',
    label: 'อ่านหนังสือ',
    description: 'ใช้เวลาพัฒนาความรู้และสมาธิ',
    resultText: 'คุณใช้เวลาอ่านหนังสือและรู้สึกว่าตัวเองเข้าใจโลกมากขึ้น',
    minAge: 6,
    maxAge: 80,
    tags: ['education'],
    effects: { intelligence: 3, happiness: -1 }
  },
  {
    id: 'enroll_college',
    label: 'เข้าเรียน College',
    description: 'ใช้เงินและความพยายามเพื่อเปิดทางการศึกษาที่สูงขึ้น',
    resultText: 'คุณเข้าเรียน College และชีวิตเริ่มเต็มไปด้วยความรับผิดชอบใหม่',
    minAge: 18,
    maxAge: 28,
    tags: ['education'],
    condition: player => player.education === 'school' && player.intelligence >= 50,
    effects: { education: 'college', money: -2500, intelligence: 4, happiness: -1 }
  },
  {
    id: 'graduate_program',
    label: 'เรียนต่อ Graduate program',
    description: 'ต่อยอดความรู้ด้วยเส้นทางที่เข้มข้นกว่าเดิม',
    resultText: 'คุณเริ่มเส้นทาง Graduate program และรู้สึกว่าความเชี่ยวชาญของตัวเองลึกขึ้น',
    minAge: 22,
    maxAge: 40,
    tags: ['education'],
    condition: player => player.education === 'college' && player.intelligence >= 70,
    effects: { education: 'graduate', money: -5000, intelligence: 5, happiness: -2 }
  },
  {
    id: 'exercise',
    label: 'ออกกำลังกาย',
    description: 'ดูแลร่างกายด้วยกิจวัตรง่ายๆ',
    resultText: 'คุณออกกำลังกายและรู้สึกแข็งแรงขึ้น',
    minAge: 8,
    maxAge: 90,
    tags: ['health'],
    effects: { health: 3, happiness: 1 }
  },
  {
    id: 'family_time',
    label: 'ใช้เวลากับครอบครัว',
    description: 'ให้เวลากับคนที่บ้านและดูแลความสัมพันธ์',
    resultText: 'คุณใช้เวลากับครอบครัวและความสัมพันธ์แน่นแฟ้นขึ้น',
    minAge: 3,
    maxAge: 90,
    tags: ['family'],
    effects: { happiness: 2, relationships: { parents: 4 } }
  },
  {
    id: 'socialize',
    label: 'พบปะเพื่อน',
    description: 'ออกไปคุย เล่น หรือใช้เวลากับเพื่อน',
    resultText: 'คุณได้พบปะผู้คนและรู้สึกเชื่อมโยงกับเพื่อนมากขึ้น',
    minAge: 5,
    maxAge: 85,
    tags: ['social'],
    effects: { happiness: 3, relationships: { friends: 4 } }
  },
  {
    id: 'work_extra',
    label: 'รับงานเพิ่ม',
    description: 'แลกเวลาส่วนตัวกับรายได้พิเศษ',
    resultText: 'คุณรับงานเพิ่มและมีเงินมากขึ้น แต่ร่างกายล้าลง',
    minAge: 18,
    maxAge: 70,
    tags: ['career'],
    condition: player => player.job !== undefined,
    effects: { money: 1200, health: -2, happiness: -1 }
  }
]
