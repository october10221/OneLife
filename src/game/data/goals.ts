import type { GoalDefinition, GoalId } from '../models'
import { hasFlag } from '../engine/flags'
import { isAtCareerPeak } from '../engine/careerProgress'
import { getNetWorth } from '../engine/finance'

export const goalDefinitions: Record<GoalId, GoalDefinition> = {
  graduate_degree: {
    id: 'graduate_degree',
    label: 'เรียนจบขั้นสูงสุด',
    description: 'เรียนต่อจนจบระดับ Graduate',
    check: player => player.education === 'graduate'
  },
  find_love: {
    id: 'find_love',
    label: 'มีคู่รักที่ผูกพัน',
    description: 'พบใครสักคนและรักษาความสัมพันธ์ให้แน่นแฟ้น',
    check: player => (player.relationships.partner ?? 0) >= 50
  },
  wealthy: {
    id: 'wealthy',
    label: 'มีเงินล้าน',
    description: 'สร้างความมั่งคั่งรวม (เงินสด + พอร์ตลงทุน + ทรัพย์สิน) ให้ถึง 1,000,000',
    check: player => getNetWorth(player) >= 1000000
  },
  long_life: {
    id: 'long_life',
    label: 'อายุยืนถึง 80 ปี',
    description: 'ดูแลตัวเองให้อยู่ถึงวัย 80',
    check: player => player.age >= 80
  },
  social_circle: {
    id: 'social_circle',
    label: 'มีเพื่อนสนิทแน่นแฟ้น',
    description: 'สร้างมิตรภาพที่ลึกซึ้งตลอดชีวิต',
    check: player => player.relationships.friends >= 80
  },
  family_bond: {
    id: 'family_bond',
    label: 'ผูกพันกับครอบครัวจนโต',
    description: 'รักษาสายใยกับพ่อแม่ให้เหนียวแน่นจนอายุ 30',
    check: player => player.relationships.parents >= 80 && player.age >= 30
  },
  fit_at_sixty: {
    id: 'fit_at_sixty',
    label: 'สุขภาพดีตอนอายุ 60',
    description: 'ถึงวัย 60 โดยที่ร่างกายยังแข็งแรง',
    check: player => player.age >= 60 && player.health >= 70
  },
  stage_performer: {
    id: 'stage_performer',
    label: 'ได้ขึ้นเวทีเป็นนักดนตรี',
    description: 'ไปให้ถึงวันที่ได้เล่นดนตรีต่อหน้าผู้คนจริง ๆ',
    check: player => hasFlag(player, 'music_performer')
  },
  career_peak: {
    id: 'career_peak',
    label: 'ไต่ถึงจุดสูงสุดของอาชีพ',
    description: 'เลื่อนขั้นจนถึงตำแหน่งสูงสุดของสายอาชีพใดอาชีพหนึ่ง',
    check: player => player.job !== undefined && isAtCareerPeak(player.job)
  }
}

export const allGoalIds = Object.keys(goalDefinitions) as GoalId[]
