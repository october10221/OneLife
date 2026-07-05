import type { CareerDefinition, CareerId } from '../models'

export const careerDefinitions: Record<CareerId, CareerDefinition> = {
  office: {
    id: 'office',
    name: 'พนักงานออฟฟิศ',
    requirements: { minAge: 18, education: 'school' },
    levels: [
      { title: 'พนักงานทั่วไป', salary: 12000, minYearsInLevel: 2 },
      { title: 'หัวหน้าทีม', salary: 20000, minYearsInLevel: 3, minIntelligence: 55 },
      { title: 'ผู้จัดการ', salary: 32000, minYearsInLevel: 4, minIntelligence: 65 },
      { title: 'ผู้บริหาร', salary: 50000, minYearsInLevel: 0, minIntelligence: 75 }
    ]
  },
  trades: {
    id: 'trades',
    name: 'ช่างฝีมือ',
    requirements: { minAge: 16 },
    levels: [
      { title: 'ลูกมือ', salary: 8000, minYearsInLevel: 2 },
      { title: 'ช่าง', salary: 15000, minYearsInLevel: 3 },
      { title: 'หัวหน้าช่าง', salary: 24000, minYearsInLevel: 4, minIntelligence: 50 },
      { title: 'เจ้าของอู่', salary: 38000, minYearsInLevel: 0, minIntelligence: 55 }
    ]
  },
  medic: {
    id: 'medic',
    name: 'แพทย์',
    requirements: { minAge: 24, education: 'graduate', minIntelligence: 75 },
    levels: [
      { title: 'แพทย์ฝึกหัด', salary: 30000, minYearsInLevel: 3 },
      { title: 'แพทย์', salary: 45000, minYearsInLevel: 5, minIntelligence: 80 },
      { title: 'แพทย์เฉพาะทาง', salary: 65000, minYearsInLevel: 0 }
    ]
  },
  merchant: {
    id: 'merchant',
    name: 'ค้าขาย',
    requirements: { minAge: 18 },
    levels: [
      { title: 'แผงตลาด', salary: 6000, minYearsInLevel: 2 },
      { title: 'ร้านประจำ', salary: 14000, minYearsInLevel: 4 },
      { title: 'เจ้าของกิจการ', salary: 30000, minYearsInLevel: 0, minIntelligence: 55 }
    ]
  },
  artist: {
    id: 'artist',
    name: 'นักดนตรีอาชีพ',
    requirements: { minAge: 20, requiresFlag: 'music_performer' },
    levels: [
      { title: 'นักดนตรีกลางคืน', salary: 9000, minYearsInLevel: 3 },
      { title: 'ศิลปินมีชื่อ', salary: 25000, minYearsInLevel: 5 },
      { title: 'ตำนานวงการ', salary: 45000, minYearsInLevel: 0 }
    ]
  }
}

export const allCareerIds = Object.keys(careerDefinitions) as CareerId[]
