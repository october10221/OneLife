import type { ConditionDefinition, ConditionId } from '../models'

export const conditionDefinitions: Record<ConditionId, ConditionDefinition> = {
  hypertension: {
    id: 'hypertension',
    label: 'ความดันสูง',
    description: 'ภัยเงียบที่กัดกินร่างกายทีละปี',
    yearlyEffects: { health: -2 }
  },
  diabetes: {
    id: 'diabetes',
    label: 'เบาหวาน',
    description: 'ต้องคุมอาหารและพึ่งยาไปตลอด',
    yearlyEffects: { health: -3, money: -1500 }
  },
  back_pain: {
    id: 'back_pain',
    label: 'ออฟฟิศซินโดรม',
    description: 'หลังและคอที่ประท้วงจากการนั่งทำงานนาน',
    yearlyEffects: { health: -1, happiness: -1 }
  },
  insomnia: {
    id: 'insomnia',
    label: 'นอนไม่หลับเรื้อรัง',
    description: 'ทุกคืนคือการต่อสู้กับเพดานห้อง',
    yearlyEffects: { health: -1, happiness: -2 }
  },
  burnout: {
    id: 'burnout',
    label: 'ภาวะหมดไฟ',
    description: 'ข้างในว่างเปล่า ทุกอย่างหนักไปหมดแม้แต่การตื่นนอน',
    yearlyEffects: { health: -2, happiness: -4 }
  }
}

export const allConditionIds = Object.keys(conditionDefinitions) as ConditionId[]
