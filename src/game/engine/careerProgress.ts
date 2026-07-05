import type { CareerId, Player, PlayerJob } from '../models'
import { careerDefinitions } from '../data/careers'
import { hasFlag } from './flags'

const PROMOTION_CHANCE = 0.35

export function createPlayerJob(careerId: CareerId): PlayerJob {
  return { careerId, level: 0, yearsInLevel: 0, yearsTotal: 0 }
}

export function getCareerTitle(job: PlayerJob): string {
  const definition = careerDefinitions[job.careerId]
  return `${definition.levels[job.level].title} (${definition.name})`
}

export function getYearlySalary(job: PlayerJob): number {
  return careerDefinitions[job.careerId].levels[job.level].salary
}

export function isAtCareerPeak(job: PlayerJob): boolean {
  return job.level >= careerDefinitions[job.careerId].levels.length - 1
}

export function canApplyForCareer(player: Player, careerId: CareerId): boolean {
  if (player.job !== undefined) return false
  const { requirements } = careerDefinitions[careerId]
  if (requirements.minAge !== undefined && player.age < requirements.minAge) return false
  if (requirements.minIntelligence !== undefined && player.intelligence < requirements.minIntelligence) return false
  if (requirements.requiresFlag !== undefined && !hasFlag(player, requirements.requiresFlag)) return false
  if (requirements.education !== undefined) {
    const order = ['none', 'school', 'college', 'graduate']
    if (order.indexOf(player.education) < order.indexOf(requirements.education)) return false
  }
  return true
}

function isPromotionEligible(player: Player, job: PlayerJob): boolean {
  if (isAtCareerPeak(job)) return false
  const currentLevel = careerDefinitions[job.careerId].levels[job.level]
  if (job.yearsInLevel < currentLevel.minYearsInLevel) return false
  const nextLevel = careerDefinitions[job.careerId].levels[job.level + 1]
  if (nextLevel.minIntelligence !== undefined && player.intelligence < nextLevel.minIntelligence) return false
  return true
}

export function applyCareerYear(player: Player): Player {
  if (player.job === undefined) return player

  const job: PlayerJob = {
    ...player.job,
    yearsInLevel: player.job.yearsInLevel + 1,
    yearsTotal: player.job.yearsTotal + 1
  }

  const promoted = isPromotionEligible(player, job) && Math.random() < PROMOTION_CHANCE
  const nextJob: PlayerJob = promoted ? { ...job, level: job.level + 1, yearsInLevel: 0 } : job

  return {
    ...player,
    job: nextJob,
    money: player.money + getYearlySalary(player.job),
    log: promoted
      ? [
          ...player.log,
          {
            age: player.age,
            text: `คุณได้เลื่อนตำแหน่งเป็น ${getCareerTitle(nextJob)}`
          }
        ]
      : player.log
  }
}
