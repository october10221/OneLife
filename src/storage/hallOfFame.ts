import type { LifeRecord } from '../game/models'
import { HALL_OF_FAME_KEY } from './storageKeys'

const MAX_RECORDS = 50

export function loadHallOfFame(): LifeRecord[] {
  const raw = localStorage.getItem(HALL_OF_FAME_KEY)
  if (raw === null) return []

  try {
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed as LifeRecord[]
  } catch {
    return []
  }
}

export function archiveLifeRecord(record: LifeRecord): LifeRecord[] {
  const records = loadHallOfFame()
  if (records.some(existing => existing.id === record.id)) return records

  const nextRecords = [record, ...records].slice(0, MAX_RECORDS)
  localStorage.setItem(HALL_OF_FAME_KEY, JSON.stringify(nextRecords))
  return nextRecords
}
