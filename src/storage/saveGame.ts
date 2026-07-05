import type { Player } from '../game/models'
import { ACTIVE_SLOT_KEY, getSaveKeyForSlot, type SaveSlot } from './storageKeys'

export type SaveFile = {
  version: 1
  savedAt: string
  player: Player
}

export function saveGame(player: Player, slot: SaveSlot = 1): void {
  const saveFile: SaveFile = {
    version: 1,
    savedAt: new Date().toISOString(),
    player
  }

  localStorage.setItem(getSaveKeyForSlot(slot), JSON.stringify(saveFile))
}

export function clearSaveGame(slot: SaveSlot = 1): void {
  localStorage.removeItem(getSaveKeyForSlot(slot))
}

export function getActiveSlot(): SaveSlot {
  const raw = localStorage.getItem(ACTIVE_SLOT_KEY)
  if (raw === '2') return 2
  if (raw === '3') return 3
  return 1
}

export function setActiveSlot(slot: SaveSlot): void {
  localStorage.setItem(ACTIVE_SLOT_KEY, String(slot))
}
