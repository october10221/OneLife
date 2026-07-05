export const SAVE_GAME_KEY = 'life-sim-draft:save:v1'
export const HALL_OF_FAME_KEY = 'life-sim-draft:hall-of-fame:v1'
export const ACTIVE_SLOT_KEY = 'life-sim-draft:active-slot'

export type SaveSlot = 1 | 2 | 3

export const SAVE_SLOTS: SaveSlot[] = [1, 2, 3]

export function getSaveKeyForSlot(slot: SaveSlot): string {
  return slot === 1 ? SAVE_GAME_KEY : `${SAVE_GAME_KEY}:slot${slot}`
}
