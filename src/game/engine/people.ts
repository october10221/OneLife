import type {
  ChoiceEffects,
  LifeLogEntry,
  Npc,
  NpcRole,
  PartnerProfile,
  Player,
  PlayerNpcs
} from '../models'
import { STAT_MAX, STAT_MIN } from '../constants'
import { clamp } from '../../utils/clamp'
import { randomInt } from './random'

const personNames = [
  'Nara', 'Win', 'Prim', 'Ken', 'Fah', 'Tul', 'Mint', 'Arm',
  'Ploy', 'Bank', 'June', 'Oat', 'Bell', 'Nott', 'Ing', 'Chris'
]

export const npcRoleLabels: Record<NpcRole, string> = {
  childhoodFriend: 'เพื่อนสมัยเด็ก',
  rival: 'คู่แข่ง',
  mentor: 'ผู้ชี้ทาง'
}

export const partnerStatusLabels: Record<PartnerProfile['status'], string> = {
  dating: 'คบหาดูใจ',
  engaged: 'คู่หมั้น',
  married: 'คู่สมรส',
  divorced: 'หย่าร้าง'
}

export function rollPersonName(): string {
  return personNames[randomInt(0, personNames.length - 1)]
}

export function resolvePartnerProfile(player: Player, effects: ChoiceEffects): PartnerProfile | undefined {
  if (effects.partnerStatus === undefined) return player.partnerProfile
  if (effects.partnerStatus === 'breakup') return undefined
  if (effects.partnerStatus === 'dating') {
    return player.partnerProfile ?? { name: rollPersonName(), status: 'dating', metAtAge: player.age }
  }
  if (player.partnerProfile === undefined) {
    return { name: rollPersonName(), status: effects.partnerStatus, metAtAge: player.age }
  }
  return { ...player.partnerProfile, status: effects.partnerStatus }
}

export function resolveNpcs(player: Player, effects: ChoiceEffects): PlayerNpcs {
  let nextNpcs = player.npcs

  if (effects.npcMeet !== undefined && nextNpcs[effects.npcMeet] === undefined) {
    nextNpcs = {
      ...nextNpcs,
      [effects.npcMeet]: { name: rollPersonName(), closeness: 30, metAtAge: player.age }
    }
  }

  if (effects.npcs !== undefined) {
    const adjusted: PlayerNpcs = { ...nextNpcs }
    for (const [role, delta] of Object.entries(effects.npcs) as Array<[NpcRole, number]>) {
      const npc = adjusted[role]
      if (npc === undefined) continue
      adjusted[role] = { ...npc, closeness: clamp(npc.closeness + delta, STAT_MIN, STAT_MAX) }
    }
    nextNpcs = adjusted
  }

  return nextNpcs
}

export function getRelationshipLogEntries(before: Player, after: Player): LifeLogEntry[] {
  const entries: LifeLogEntry[] = []

  if (before.partnerProfile === undefined && after.partnerProfile !== undefined) {
    entries.push({ age: before.age, text: `คุณเริ่มคบกับ ${after.partnerProfile.name}` })
  } else if (before.partnerProfile !== undefined && after.partnerProfile === undefined) {
    entries.push({ age: before.age, text: `คุณกับ ${before.partnerProfile.name} แยกทางกัน` })
  } else if (
    before.partnerProfile !== undefined &&
    after.partnerProfile !== undefined &&
    before.partnerProfile.status !== after.partnerProfile.status
  ) {
    if (after.partnerProfile.status === 'engaged') {
      entries.push({ age: before.age, text: `คุณหมั้นกับ ${after.partnerProfile.name} แล้ว` })
    } else if (after.partnerProfile.status === 'married') {
      entries.push({ age: before.age, text: `คุณกับ ${after.partnerProfile.name} แต่งงานกันแล้ว` })
    }
  }

  for (const role of Object.keys(npcRoleLabels) as NpcRole[]) {
    const beforeNpc = before.npcs[role]
    const afterNpc = after.npcs[role]
    if (beforeNpc === undefined && afterNpc !== undefined) {
      entries.push({
        age: before.age,
        text: `${afterNpc.name} กลายมาเป็น${npcRoleLabels[role]}ของคุณ`
      })
    }
  }

  return entries
}

export function getNpc(player: Player, role: NpcRole): Npc | undefined {
  return player.npcs[role]
}
