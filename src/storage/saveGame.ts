import type { Player } from '../game/models'
import { SAVE_GAME_KEY } from './storageKeys'

export type SaveFile = {
  version: 1
  savedAt: string
  player: Player
}

export function saveGame(player: Player): void {
  const saveFile: SaveFile = {
    version: 1,
    savedAt: new Date().toISOString(),
    player
  }

  localStorage.setItem(SAVE_GAME_KEY, JSON.stringify(saveFile))
}

export function clearSaveGame(): void {
  localStorage.removeItem(SAVE_GAME_KEY)
}
