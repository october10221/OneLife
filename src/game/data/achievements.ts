import type { AchievementDefinition } from '../models'
import { hasFlag } from '../engine/flags'
import { isAtCareerPeak } from '../engine/careerProgress'
import { getNetWorth } from '../engine/finance'

export const achievementDefinitions: AchievementDefinition[] = [
  {
    id: 'millionaire',
    label: 'เศรษฐีเงินล้าน',
    description: 'จากไปพร้อมความมั่งคั่งรวมเกินหนึ่งล้าน',
    check: player => getNetWorth(player) >= 1000000
  },
  {
    id: 'homeowner',
    label: 'เจ้าของบ้าน',
    description: 'มีบ้านเป็นของตัวเองจนวันสุดท้าย',
    check: player => player.assets.includes('house')
  },
  {
    id: 'scholar',
    label: 'ปราชญ์',
    description: 'เรียนจนสุดทางการศึกษา',
    check: player => player.education === 'graduate'
  },
  {
    id: 'career_summit',
    label: 'สุดยอดแห่งอาชีพ',
    description: 'ไต่ถึงตำแหน่งสูงสุดของสายงาน',
    check: player => player.job !== undefined && isAtCareerPeak(player.job)
  },
  {
    id: 'family_heart',
    label: 'หัวใจของครอบครัว',
    description: 'รักษาสายใยกับพ่อแม่ไว้แน่นแฟ้นจนวันสุดท้าย',
    check: player => player.relationships.parents >= 80
  },
  {
    id: 'true_friend',
    label: 'มิตรแท้',
    description: 'มีมิตรภาพที่ลึกซึ้งตลอดชีวิต',
    check: player => player.relationships.friends >= 80
  },
  {
    id: 'soulmate',
    label: 'รักแท้มีจริง',
    description: 'จากไปโดยมีคู่ชีวิตที่ผูกพันเคียงข้าง',
    check: player => (player.relationships.partner ?? 0) >= 70
  },
  {
    id: 'everlasting_vow',
    label: 'รักเดียวจนวันสุดท้าย',
    description: 'แต่งงานและรักษาชีวิตคู่ให้แน่นแฟ้นจนลมหายใจสุดท้าย',
    check: player => player.partnerProfile?.status === 'married' && (player.relationships.partner ?? 0) >= 60
  },
  {
    id: 'worthy_opponent',
    label: 'คู่ปรับที่กลายเป็นเพื่อน',
    description: 'เปลี่ยนคู่แข่งทั้งชีวิตให้กลายเป็นมิตรภาพ',
    check: player => (player.npcs.rival?.closeness ?? 0) >= 60
  },
  {
    id: 'centenarian',
    label: 'หนึ่งศตวรรษ',
    description: 'มีชีวิตอยู่ครบหนึ่งร้อยปี',
    check: player => player.age >= 100
  },
  {
    id: 'sports_champion',
    label: 'แชมป์ในตำนานโรงเรียน',
    description: 'พาทีมคว้าแชมป์กีฬาสีทั้งที่บาดเจ็บ',
    check: player => hasFlag(player, 'sports_champion')
  },
  {
    id: 'road_legend',
    label: 'ตำนานถนนเลียบคลอง',
    description: 'ชนะนัดวัดครั้งสุดท้ายของแก๊งซิ่ง',
    check: player => hasFlag(player, 'race_legend')
  },
  {
    id: 'stage_soul',
    label: 'คนของเวที',
    description: 'ได้ใช้ชีวิตบนเวทีดนตรีจริง ๆ',
    check: player => hasFlag(player, 'music_performer')
  },
  {
    id: 'phoenix',
    label: 'ผู้ลุกขึ้นจากก้นเหว',
    description: 'หลุดจากวังวนการพนันได้สำเร็จ',
    check: player => hasFlag(player, 'gambling_clean')
  },
  {
    id: 'disease_slayer',
    label: 'ผู้ชนะโรคร้าย',
    description: 'ต่อสู้จนหายจากโรคเรื้อรังอย่างน้อยหนึ่งโรค',
    check: player => hasFlag(player, 'condition_cured')
  },
  {
    id: 'second_chance',
    label: 'ชีวิตบทที่สอง',
    description: 'ผ่านเรือนจำมาแล้วยังเดินต่อได้',
    check: player => hasFlag(player, 'ex_convict')
  },
  {
    id: 'flame_walker',
    label: 'ผู้ฝ่าเปลวไฟ',
    description: 'เผชิญหน้ากับไฟไหม้ครั้งใหญ่และรอดมาได้',
    check: player => hasFlag(player, 'house_fire_done')
  },
  {
    id: 'dream_chaser',
    label: 'นักฝันที่ลงมือทำ',
    description: 'กล้าทิ้งความมั่นคงเพื่อไล่ตามความฝัน',
    check: player => hasFlag(player, 'chased_dream')
  },
  {
    id: 'world_wanderer',
    label: 'คนเห็นโลก',
    description: 'เคยไปใช้ชีวิตในต่างแดน',
    check: player => hasFlag(player, 'studied_abroad')
  },
  {
    id: 'grey_fortune',
    label: 'เงินสีเทา',
    description: 'ความมั่งคั่งบางส่วนมาจากทางที่ไม่สะอาดนัก',
    check: player => hasFlag(player, 'dirty_money')
  },
  {
    id: 'home_keeper',
    label: 'ผู้รักษาบ้านเกิด',
    description: 'ซื้อบ้านวัยเด็กเก็บไว้ไม่ให้ตกเป็นของใคร',
    check: player => hasFlag(player, 'kept_family_home')
  }
]
