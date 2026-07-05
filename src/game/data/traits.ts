import type { TraitDefinition, TraitId } from '../models'

export const traitDefinitions: Record<TraitId, TraitDefinition> = {
  bright: {
    id: 'bright',
    label: 'หัวไว',
    description: 'เรียนรู้เร็วกว่าเด็กวัยเดียวกัน',
    statBias: { intelligence: 8 },
    eventWeightMultipliers: { school: 1.3 }
  },
  charismatic: {
    id: 'charismatic',
    label: 'มีเสน่ห์',
    description: 'ใคร ๆ ก็อยากเข้าใกล้',
    statBias: { looks: 6 },
    eventWeightMultipliers: { relationship: 1.3 }
  },
  athletic: {
    id: 'athletic',
    label: 'แข็งแรง',
    description: 'ร่างกายทนทาน ป่วยยาก',
    statBias: { health: 8 },
    eventWeightMultipliers: { health: 0.7 },
    conflictsWith: ['frail']
  },
  frail: {
    id: 'frail',
    label: 'ขี้โรค',
    description: 'ป่วยง่ายมาตั้งแต่เกิด',
    statBias: { health: -8 },
    eventWeightMultipliers: { health: 1.5 },
    conflictsWith: ['athletic']
  },
  lucky: {
    id: 'lucky',
    label: 'ดวงดี',
    description: 'เรื่องดี ๆ มักวิ่งเข้าหา',
    statBias: { happiness: 5 },
    eventWeightMultipliers: { random: 1.3 },
    conflictsWith: ['unlucky']
  },
  unlucky: {
    id: 'unlucky',
    label: 'ดวงซวย',
    description: 'เรื่องไม่คาดฝันหาคุณเจอเสมอ',
    statBias: { happiness: -5 },
    eventWeightMultipliers: { random: 1.4 },
    conflictsWith: ['lucky']
  }
}

export const allTraitIds = Object.keys(traitDefinitions) as TraitId[]
