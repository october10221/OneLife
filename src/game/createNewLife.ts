import type { Player } from './models'
import { randomInt } from './engine/random'
import { createFamily } from './createFamily'

const defaultNames = ['Alex', 'Sam', 'Jordan', 'Taylor', 'Casey']

export function createNewLife(name?: string): Player {
  const resolvedName = name?.trim() || defaultNames[randomInt(0, defaultNames.length - 1)]
  const family = createFamily()

  return {
    id: crypto.randomUUID(),
    name: resolvedName,
    age: 0,
    alive: true,
    health: randomInt(65, 95),
    happiness: randomInt(45, 85),
    intelligence: randomInt(35, 85),
    looks: randomInt(35, 85),
    money: 0,
    education: 'none',
    family,
    relationships: {
      parents: randomInt(40, 90),
      friends: 0
    },
    actionsUsedThisYear: 0,
    log: [
      {
        age: 0,
        text: `${resolvedName} เกิดมาแล้ว`
      }
    ]
  }
}
