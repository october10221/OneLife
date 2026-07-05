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
  },
  {
    id: 'night_out',
    label: 'ออกไปเที่ยวกลางคืน',
    description: 'ปล่อยตัวปล่อยใจกับแสงสีและเสียงเพลงสักคืน',
    resultText: 'คุณเต้นจนลืมเรื่องเครียดทั้งหมด กระเป๋าเบาลงและเช้าวันต่อมาหนักหัวนิดหน่อย',
    minAge: 18,
    maxAge: 55,
    tags: ['social'],
    effects: { happiness: 4, health: -2, money: -800, relationships: { friends: 3 } }
  },
  {
    id: 'risky_invest',
    label: 'ลงทุนความเสี่ยงสูง',
    description: 'เอาเงินเก็บบางส่วนไปเสี่ยงในตลาดที่ขึ้นแรงลงแรง',
    resultText: 'พอร์ตของคุณโตขึ้นในปีนี้ แลกกับหลายคืนที่นั่งเฝ้ากราฟจนเครียด',
    minAge: 20,
    maxAge: 70,
    tags: ['career'],
    condition: player => player.money >= 5000,
    effects: { money: 2000, happiness: -2 }
  },
  {
    id: 'make_merit',
    label: 'ทำบุญ',
    description: 'แบ่งเงินและเวลาไปช่วยเหลือคนอื่น',
    resultText: 'คุณกลับจากทำบุญด้วยกระเป๋าที่เบาลงและใจที่เบากว่า',
    minAge: 10,
    maxAge: 95,
    tags: ['social'],
    effects: { money: -300, happiness: 3 }
  },
  {
    id: 'extra_tutoring',
    label: 'เรียนพิเศษ',
    description: 'ลงคอร์สติวเข้มเพิ่มหลังเลิกเรียน',
    resultText: 'คุณเข้าใจบทเรียนที่เคยงงในห้องมากขึ้น แม้จะเหนื่อยและเสียเวลาเล่น',
    minAge: 10,
    maxAge: 18,
    tags: ['education'],
    effects: { intelligence: 4, money: -500, happiness: -2 }
  },
  {
    id: 'annual_checkup',
    label: 'ตรวจสุขภาพประจำปี',
    description: 'พบแพทย์เพื่อตรวจร่างกายก่อนที่อะไรจะสาย',
    resultText: 'หมอปรับยาและคำแนะนำให้เหมาะกับวัย คุณรู้สึกอุ่นใจกับร่างกายตัวเองขึ้น',
    minAge: 40,
    maxAge: 95,
    tags: ['health'],
    effects: { money: -1000, health: 3 }
  }
]
