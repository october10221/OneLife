import type { PersonaDefinition, Player } from '../models'
import { hasFlag } from '../engine/flags'
import { getNetWorth } from '../engine/finance'

function countFlags(player: Player, flags: string[]): number {
  return flags.filter(flag => hasFlag(player, flag)).length
}

export const personaDefinitions: PersonaDefinition[] = [
  {
    id: 'thinker',
    label: 'นักคิด',
    mainText: 'ชีวิตนี้เชื่อในความรู้มากกว่าโชค เลือกหนังสือก่อนงานเลี้ยง และมักเป็นคนที่ทุกคนหันมาถามเมื่อไม่มีใครมีคำตอบ',
    secondaryText: 'และไม่ว่าจะอยู่ตรงไหน สมองของเขาไม่เคยหยุดตั้งคำถาม',
    score: player =>
      player.intelligence +
      (player.education === 'graduate' ? 30 : player.education === 'college' ? 15 : 0) +
      countFlags(player, ['science_medal', 'studied_abroad']) * 15
  },
  {
    id: 'people_person',
    label: 'คนของผู้คน',
    mainText: 'ไม่ว่าไปที่ไหนก็มีคนจำชื่อได้ ชีวิตของเขาวัดกันด้วยจำนวนคนที่มายืนหน้างานศพ ไม่ใช่ตัวเลขในบัญชี',
    secondaryText: 'และรอบตัวเขาไม่เคยขาดเสียงหัวเราะของคนที่รักเขาจริง',
    score: player =>
      player.relationships.friends +
      (player.relationships.partner ?? 0) * 0.5 +
      (player.npcs.childhoodFriend?.closeness ?? 0) * 0.3 +
      (player.npcs.rival?.closeness ?? 0) * 0.2 +
      (player.npcs.mentor?.closeness ?? 0) * 0.2 +
      countFlags(player, ['sworn_friend', 'friend_emigrate_done']) * 10
  },
  {
    id: 'builder',
    label: 'นักสร้างตัว',
    mainText: 'เริ่มจากศูนย์แล้วไต่ขึ้นมาทีละขั้นด้วยมือตัวเอง เงินทุกบาทและตำแหน่งทุกขั้นมีเรื่องราวของหยาดเหงื่อกำกับ',
    secondaryText: 'และสิ่งที่เขาสร้างไว้จะยืนอยู่ต่อไปอีกนานหลังจากเขาจากไป',
    score: player =>
      (player.job !== undefined ? (player.job.level + 1) * 25 + Math.min(player.job.yearsTotal, 30) : 0) +
      Math.log10(Math.max(getNetWorth(player), 0) + 1) * 12
  },
  {
    id: 'risk_taker',
    label: 'นักเสี่ยงโชค',
    mainText: 'ชีวิตนี้ไม่เคยเลือกทางที่ปลอดภัยเมื่อมีทางที่สนุกกว่า ได้ก็เคยได้จนตัวลอย เจ็บก็เคยเจ็บจนจำ แต่ไม่เคยเบื่อสักวัน',
    secondaryText: 'และถ้าให้เลือกใหม่ เขาก็คงเลือกทางเดิมอยู่ดี',
    score: player =>
      countFlags(player, [
        'gambling_itch',
        'gambling_debt',
        'gambling_clean',
        'race_legend',
        'rider_crew',
        'dirty_money',
        'ex_convict'
      ]) * 30
  },
  {
    id: 'family_soul',
    label: 'คนของครอบครัว',
    mainText: 'ไม่ว่าโลกข้างนอกจะพาไปไกลแค่ไหน ใจของเขาจอดอยู่ที่โต๊ะข้าวที่บ้านเสมอ ครอบครัวไม่ใช่ส่วนหนึ่งของชีวิตเขา — มันคือทั้งหมด',
    secondaryText: 'และคนที่บ้านรู้เสมอว่าพึ่งพาเขาได้ทุกเมื่อ',
    score: player =>
      player.relationships.parents +
      countFlags(player, ['helped_sibling', 'kept_family_home', 'saved_memories', 'secret_reveal_done']) * 15
  },
  {
    id: 'dreamer',
    label: 'นักฝัน',
    mainText: 'โลกบอกให้เลือกความมั่นคง แต่เขาเลือกเสียงในหัวใจตัวเอง บางฝันเป็นจริง บางฝันล้มไม่เป็นท่า แต่ทุกฝันถูกไล่ตามจริง ๆ',
    secondaryText: 'และเขาไม่เคยต้องนั่งเสียดายว่า "ถ้าวันนั้นได้ลอง..."',
    score: player =>
      countFlags(player, ['music_spark', 'music_band', 'music_performer', 'chased_dream']) * 25 +
      player.happiness * 0.3
  },
  {
    id: 'survivor',
    label: 'ผู้ผ่านพายุ',
    mainText: 'ชีวิตขว้างทุกอย่างใส่เขา — ไฟ น้ำ หนี้ และความสูญเสีย — แต่ทุกครั้งที่ล้ม เขาใช้เวลาแค่พอหายใจแล้วก็ลุกขึ้นใหม่',
    secondaryText: 'และรอยแผลแต่ละแห่งของเขาคือหลักฐานว่าเขาไม่เคยยอมแพ้',
    score: player =>
      countFlags(player, [
        'house_fire_done',
        'great_flood_done',
        'ex_convict',
        'gambling_clean',
        'old_wound_done',
        'parent_hospital_done',
        'betrayal_done',
        'dog_farewell_done',
        'condition_cured'
      ]) * 25
  }
]
