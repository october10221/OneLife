import type { Player } from '../game/models'
import { SAVE_GAME_KEY } from './storageKeys'
import type { SaveFile } from './saveGame'

export function loadGame(): Player | undefined {
  const rawSave = localStorage.getItem(SAVE_GAME_KEY)
  if (rawSave === null) return undefined

  try {
    const parsed = JSON.parse(rawSave) as SaveFile
    if (parsed.version !== 1) return undefined
    return parsed.player
  } catch {
    return undefined
  }
}
