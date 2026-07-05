import type { Player } from '../game/models'
import { ensurePlayerDefaults } from '../game/ensurePlayerDefaults'
import { getSaveKeyForSlot, type SaveSlot } from './storageKeys'
import type { SaveFile } from './saveGame'

export function loadGame(slot: SaveSlot = 1): Player | undefined {
  const rawSave = localStorage.getItem(getSaveKeyForSlot(slot))
  if (rawSave === null) return undefined

  try {
    const parsed = JSON.parse(rawSave) as SaveFile
    if (parsed.version !== 1) return undefined
    return ensurePlayerDefaults(parsed.player)
  } catch {
    return undefined
  }
}
