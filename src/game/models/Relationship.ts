export type PartnerStatus = 'dating' | 'engaged' | 'married' | 'divorced'

export type PartnerProfile = {
  name: string
  status: PartnerStatus
  metAtAge: number
}

export type PartnerStatusEffect = 'dating' | 'engaged' | 'married' | 'breakup'

export type NpcRole = 'childhoodFriend' | 'rival' | 'mentor'

export type Npc = {
  name: string
  closeness: number
  metAtAge: number
}

export type PlayerNpcs = Partial<Record<NpcRole, Npc>>
