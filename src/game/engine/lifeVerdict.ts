import type { AchievementDefinition, LifePersona, LifeRating, LifeRecord, Player } from '../models'
import { achievementDefinitions } from '../data/achievements'
import { personaDefinitions } from '../data/personas'
import { getCareerTitle } from './careerProgress'
import { getNetWorth } from './finance'

export function getEarnedAchievements(player: Player): AchievementDefinition[] {
  return achievementDefinitions.filter(achievement => achievement.check(player))
}

export function calculateLifeScore(player: Player): LifeRating {
  const statAverage = (player.health + player.happiness + player.intelligence + player.looks) / 4
  const goalRatio = player.goals.length === 0
    ? 0
    : player.goals.filter(goal => goal.achievedAtAge !== undefined).length / player.goals.length
  const relationshipAverage =
    (player.relationships.parents + player.relationships.friends + (player.relationships.partner ?? 0)) / 3

  const score = Math.round(
    Math.min(player.age, 100) * 2 +
      statAverage * 2 +
      Math.log10(Math.max(getNetWorth(player), 0) + 1) * 30 +
      goalRatio * 200 +
      getEarnedAchievements(player).length * 15 +
      relationshipAverage
  )

  if (score >= 750) return { score, rating: 'ชีวิตระดับตำนาน' }
  if (score >= 620) return { score, rating: 'ชีวิตที่น่าจดจำ' }
  if (score >= 470) return { score, rating: 'ชีวิตที่มั่นคงงดงาม' }
  if (score >= 320) return { score, rating: 'ชีวิตธรรมดาที่มีความหมาย' }
  return { score, rating: 'ชีวิตที่ผ่านไปอย่างเงียบงัน' }
}

export function createLifeRecord(player: Player): LifeRecord {
  const persona = getLifePersona(player)
  const { score, rating } = calculateLifeScore(player)

  return {
    id: player.id,
    name: player.name,
    gender: player.gender,
    traits: player.traits,
    education: player.education,
    diedAtAge: player.age,
    causeOfDeath: player.causeOfDeath ?? 'ไม่ทราบสาเหตุ',
    personaTitle: persona.title,
    personaDescription: persona.description,
    rating,
    score,
    netWorth: getNetWorth(player),
    careerTitle: player.job === undefined ? undefined : getCareerTitle(player.job),
    partnerName: player.partnerProfile?.name,
    achievements: getEarnedAchievements(player).map(achievement => achievement.label),
    goalsAchieved: player.goals.filter(goal => goal.achievedAtAge !== undefined).length,
    goalsTotal: player.goals.length
  }
}

export function getLifePersona(player: Player): LifePersona {
  const scored = personaDefinitions
    .map(persona => ({ persona, value: persona.score(player) }))
    .sort((a, b) => b.value - a.value)

  const primary = scored[0]
  const secondary = scored[1]
  const hasStrongSecondary = secondary.value > 0 && secondary.value >= primary.value * 0.75

  return {
    title: hasStrongSecondary ? `${primary.persona.label}ผู้เป็น${secondary.persona.label}` : primary.persona.label,
    description: hasStrongSecondary
      ? `${primary.persona.mainText} ${secondary.persona.secondaryText}`
      : primary.persona.mainText
  }
}
