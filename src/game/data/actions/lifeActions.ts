import type { CareerId, LifeAction } from '../../models'
import { canApplyForCareer } from '../../engine/careerProgress'
import { hasFlag } from '../../engine/flags'
import { hasTrait } from '../../engine/traits'
import { careerDefinitions } from '../careers'

function applyJobAction(careerId: CareerId, description: string, resultText: string): LifeAction {
  const career = careerDefinitions[careerId]
  return {
    id: `apply_${careerId}`,
    label: `สมัครงาน: ${career.name}`,
    description,
    resultText,
    category: 'career',
    minAge: career.requirements.minAge,
    tags: ['career'],
    condition: player => canApplyForCareer(player, careerId),
    effects: { career: careerId, happiness: 2 }
  }
}

export const lifeActions: LifeAction[] = [
  applyJobAction(
    'office',
    'ยื่นใบสมัครงานประจำในบริษัท มีเงินเดือนและเส้นทางเติบโต',
    'คุณผ่านสัมภาษณ์และเริ่มงานออฟฟิศตำแหน่งแรกในชีวิต'
  ),
  applyJobAction(
    'trades',
    'ฝากตัวเป็นลูกมือช่าง เรียนรู้งานฝีมือจากของจริง',
    'คุณเริ่มเป็นลูกมือในอู่ มือเปื้อนจาระบีแต่ใจฟู'
  ),
  applyJobAction(
    'medic',
    'สมัครเข้าโรงพยาบาล เส้นทางที่ยาวและหินที่สุด',
    'คุณสวมชุดกาวน์ครั้งแรกในฐานะแพทย์ฝึกหัด'
  ),
  applyJobAction(
    'merchant',
    'เปิดแผงค้าขายของตัวเอง เริ่มจากเล็กแต่เป็นนายตัวเอง',
    'แผงของคุณเปิดขายวันแรก กำไรน้อยแต่ทุกบาทเป็นของคุณ'
  ),
  applyJobAction(
    'artist',
    'ใช้ฝีมือดนตรีที่สั่งสมมาหางานเล่นประจำ',
    'คุณกลายเป็นนักดนตรีอาชีพเต็มตัว เวทีเล็ก ๆ แต่เป็นของจริง'
  ),
  {
    id: 'quit_job',
    category: 'career',
    label: 'ลาออกจากงาน',
    description: 'ทิ้งตำแหน่งปัจจุบันเพื่อเริ่มต้นใหม่',
    resultText: 'คุณยื่นใบลาออกและเดินออกมาพร้อมกล่องของส่วนตัวหนึ่งใบ อิสระและความไม่แน่นอนมาพร้อมกัน',
    minAge: 16,
    tags: ['career'],
    condition: player => player.job !== undefined,
    effects: { career: 'none', happiness: -1 }
  },
  {
    id: 'study',
    category: 'education',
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
    category: 'education',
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
    category: 'education',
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
    category: 'health',
    label: 'ออกกำลังกาย',
    description: 'ดูแลร่างกายด้วยกิจวัตรง่ายๆ',
    resultText: 'คุณออกกำลังกายและรู้สึกแข็งแรงขึ้น',
    minAge: 8,
    maxAge: 90,
    tags: ['health'],
    effects: { health: 3, happiness: 1, stress: -2 }
  },
  {
    id: 'family_time',
    category: 'family',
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
    category: 'social',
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
    category: 'career',
    label: 'รับงานเพิ่ม',
    description: 'แลกเวลาส่วนตัวกับรายได้พิเศษ',
    resultText: 'คุณรับงานเพิ่มและมีเงินมากขึ้น แต่ร่างกายล้าลง',
    minAge: 18,
    maxAge: 70,
    tags: ['career'],
    condition: player => player.job !== undefined,
    effects: { money: 1200, health: -2, happiness: -1, stress: 3 }
  },
  {
    id: 'night_out',
    category: 'social',
    cooldownYears: 1,
    label: 'ออกไปเที่ยวกลางคืน',
    description: 'ปล่อยตัวปล่อยใจกับแสงสีและเสียงเพลงสักคืน',
    resultText: 'คุณเต้นจนลืมเรื่องเครียดทั้งหมด กระเป๋าเบาลงและเช้าวันต่อมาหนักหัวนิดหน่อย',
    minAge: 18,
    maxAge: 55,
    tags: ['social'],
    effects: { happiness: 4, health: -2, money: -800, stress: -3, relationships: { friends: 3 } }
  },
  {
    id: 'invest_stock',
    category: 'finance',
    label: 'ลงทุนหุ้น 5,000',
    description: 'ย้ายเงินสดเข้าพอร์ตหุ้น โตช้าแต่มั่นคงกว่า ผลตอบแทนขยับทุกปี',
    resultText: 'คุณโอนเงินเข้าพอร์ตหุ้นและตั้งใจว่าจะไม่เช็คกราฟทุกชั่วโมง (ซึ่งล้มเหลวตั้งแต่วันแรก)',
    minAge: 20,
    maxAge: 85,
    tags: ['career'],
    condition: player => player.money >= 5000,
    effects: { invest: { stock: 5000 } }
  },
  {
    id: 'invest_crypto',
    category: 'finance',
    label: 'ลงทุน crypto 5,000',
    description: 'เงินก้อนนี้อาจคูณสามหรือหายไปครึ่งหนึ่งภายในปีเดียว',
    resultText: 'คุณกดซื้อเหรียญแล้วนั่งมองกราฟที่เต้นแรงกว่าหัวใจตัวเอง',
    minAge: 20,
    maxAge: 85,
    tags: ['career'],
    condition: player => player.money >= 5000,
    effects: { invest: { crypto: 5000 }, happiness: 1 }
  },
  {
    id: 'sell_stock_all',
    category: 'finance',
    label: 'ขายพอร์ตหุ้นทั้งหมด',
    description: 'เทขายหุ้นทุกตัวกลับมาเป็นเงินสด',
    resultText: 'คุณเทขายพอร์ตหุ้นทั้งหมด เงินกลับเข้าบัญชีพร้อมความโล่งปนเสียดายเล็ก ๆ',
    minAge: 20,
    maxAge: 95,
    tags: ['career'],
    condition: player => player.investments.stock > 0,
    effects: { investSellAll: 'stock' }
  },
  {
    id: 'sell_crypto_all',
    category: 'finance',
    label: 'ขายพอร์ต crypto ทั้งหมด',
    description: 'ขายทุกเหรียญกลับมาเป็นเงินสด ก่อนที่กราฟจะเปลี่ยนใจ',
    resultText: 'คุณกดขายทุกเหรียญ มือยังสั่นตอนเห็นยอดเงินเข้าบัญชี',
    minAge: 20,
    maxAge: 95,
    tags: ['career'],
    condition: player => player.investments.crypto > 0,
    effects: { investSellAll: 'crypto' }
  },
  {
    id: 'buy_house',
    category: 'finance',
    label: 'ซื้อบ้าน',
    description: 'บ้านของตัวเองหลังแรก ราคา 300,000',
    resultText: 'คุณรับกุญแจบ้านของตัวเองมาไว้ในมือ กลิ่นสีใหม่กับความรู้สึกว่า "ถึงบ้านแล้ว" ที่แท้จริง',
    minAge: 25,
    maxAge: 80,
    tags: ['family'],
    condition: player => player.money >= 300000 && !player.assets.includes('house'),
    effects: { money: -300000, assets: { house: true }, happiness: 6 }
  },
  {
    id: 'buy_car',
    category: 'finance',
    label: 'ซื้อรถยนต์',
    description: 'รถคันแรกของชีวิต ราคา 80,000',
    resultText: 'คุณขับรถของตัวเองออกจากเต็นท์รถอย่างช้า ๆ พร้อมยิ้มที่หุบไม่ลง',
    minAge: 20,
    maxAge: 80,
    tags: ['social'],
    condition: player => player.money >= 80000 && !player.assets.includes('car'),
    effects: { money: -80000, assets: { car: true }, happiness: 4 }
  },
  {
    id: 'buy_motorbike',
    category: 'finance',
    label: 'ซื้อมอเตอร์ไซค์',
    description: 'สองล้อคู่ใจ ราคา 15,000',
    resultText: 'คุณบิดรถคันใหม่รอบหมู่บ้านหนึ่งรอบ ลมปะทะหน้าเหมือนอิสรภาพ',
    minAge: 18,
    maxAge: 70,
    tags: ['social'],
    condition: player => player.money >= 15000 && !player.assets.includes('motorbike'),
    effects: { money: -15000, assets: { motorbike: true }, happiness: 3 }
  },
  {
    id: 'adopt_pet',
    category: 'family',
    label: 'รับสัตว์เลี้ยงมาดูแล',
    description: 'เพื่อนสี่ขาหนึ่งชีวิต ค่าเริ่มต้น 2,000',
    resultText: 'สมาชิกใหม่ของบ้านสำรวจทุกซอกมุมแล้วเลือกนอนทับเท้าคุณเป็นที่แรก',
    minAge: 18,
    maxAge: 85,
    tags: ['family'],
    condition: player => player.money >= 2000 && !player.assets.includes('pet'),
    effects: { money: -2000, assets: { pet: true }, happiness: 3 }
  },
  {
    id: 'make_merit',
    category: 'social',
    label: 'ทำบุญ',
    description: 'แบ่งเงินและเวลาไปช่วยเหลือคนอื่น',
    resultText: 'คุณกลับจากทำบุญด้วยกระเป๋าที่เบาลงและใจที่เบากว่า',
    minAge: 10,
    maxAge: 95,
    tags: ['social'],
    effects: { money: -300, happiness: 3, stress: -2 }
  },
  {
    id: 'extra_tutoring',
    category: 'education',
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
    category: 'health',
    cooldownYears: 1,
    label: 'ตรวจสุขภาพประจำปี',
    description: 'พบแพทย์เพื่อตรวจร่างกายก่อนที่อะไรจะสาย',
    resultText: 'หมอปรับยาและคำแนะนำให้เหมาะกับวัย คุณรู้สึกอุ่นใจกับร่างกายตัวเองขึ้น',
    minAge: 40,
    maxAge: 95,
    tags: ['health'],
    effects: { money: -1000, health: 3 }
  },
  {
    id: 'grand_vacation',
    label: 'ทริปใหญ่พักผ่อน',
    description: 'ทิ้งทุกอย่างไปเที่ยวไกล ๆ สักครั้ง ชาร์จใจแบบเต็มก้อน',
    resultText: 'หนึ่งสัปดาห์ที่ไม่มีอีเมล ไม่มีเดดไลน์ มีแต่วิวใหม่กับใจที่ค่อย ๆ เบาลง คุณกลับมาเป็นคนใหม่',
    category: 'health',
    minAge: 25,
    maxAge: 85,
    tags: ['health', 'social'],
    cooldownYears: 3,
    condition: player => player.money >= 8000,
    effects: { money: -8000, stress: -12, happiness: 5, health: 2 }
  },
  {
    id: 'short_ordination',
    label: 'บวชเรียนระยะสั้น',
    description: 'เข้าวัดปฏิบัติหนึ่งพรรษาสั้น ๆ ตามประเพณี',
    resultText: 'หนึ่งเดือนใต้ผ้าเหลือง ตื่นตีสี่ บิณฑบาต และความเงียบที่สอนคุณมากกว่าหนังสือทั้งชั้น',
    category: 'health',
    minAge: 20,
    maxAge: 70,
    tags: ['health', 'family'],
    cooldownYears: 10,
    condition: player => player.gender === 'male',
    effects: { stress: -20, happiness: 3, intelligence: 2, relationships: { parents: 6 } }
  },
  {
    id: 'private_tutor_gig',
    label: 'รับสอนพิเศษ',
    description: 'ใช้ความรู้ที่เรียนมาหารายได้เสริมช่วงเย็น',
    resultText: 'ลูกศิษย์คนแรกสอบผ่านแบบคะแนนพุ่ง ผู้ปกครองบอกต่อจนคิวสอนของคุณเต็ม',
    category: 'career',
    minAge: 20,
    maxAge: 70,
    tags: ['career', 'education'],
    condition: player => player.education === 'college' || player.education === 'graduate',
    effects: { money: 2500, stress: 2, intelligence: 1 }
  },
  {
    id: 'band_reunion_jam',
    label: 'ซ้อมดนตรีกับวงเก่า',
    description: 'นัดสมาชิกวงสมัยมัธยมมาเสียบแอมป์กันอีกครั้ง',
    resultText: 'ห้องซ้อมเช่ารายชั่วโมงดังสนั่นเหมือนสิบปีก่อน เพลงเดิมยังจำได้ทุกท่อน และเสียงหัวเราะยังคีย์เดิมเป๊ะ',
    category: 'social',
    minAge: 20,
    maxAge: 75,
    tags: ['social'],
    cooldownYears: 2,
    condition: player => hasFlag(player, 'music_band'),
    effects: { happiness: 5, stress: -5, money: -500, relationships: { friends: 4 } }
  },
  {
    id: 'charity_run',
    label: 'ลงแข่งวิ่งการกุศล',
    description: 'ใช้ร่างกายที่ฟิตกว่าใครลงสนามวิ่งเพื่อการกุศล',
    resultText: 'คุณเข้าเส้นชัยกลุ่มหน้าพร้อมเหรียญคล้องคอ เงินสมทบทุนถูกส่งต่อ และรูปวิ่งของคุณถูกแชร์ว่อน',
    category: 'health',
    minAge: 15,
    maxAge: 65,
    tags: ['health', 'social'],
    cooldownYears: 2,
    condition: player => hasTrait(player, 'athletic'),
    effects: { health: 4, happiness: 3, money: -500, looks: 1 }
  },
]
