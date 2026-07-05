import type { Player } from '../models'

export function hasFlag(player: Player, flag: string): boolean {
  return player.flags[flag] === true
}
