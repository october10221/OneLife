import type { Gender, GoalId, Player } from './models'
import { randomInt } from './engine/random'
import { rollTraits } from './engine/traits'
import { createPlayerGoals, rollGoals } from './engine/goals'
import { clampPlayerStats } from './engine/playerStats'
import { createFamily } from './createFamily'
import { goalDefinitions } from './data/goals'
import { traitDefinitions } from './data/traits'

const maleNames = ['Alex', 'Sam', 'Jordan', 'Daniel', 'Casey']
const femaleNames = ['Taylor', 'Nina', 'Emma', 'Grace', 'Mila']

export function rollGender(): Gender {
  return randomInt(0, 1) === 0 ? 'male' : 'female'
}

export function createNewLife(name?: string, gender?: Gender, goals?: GoalId[]): Player {
  const resolvedGender = gender ?? rollGender()
  const defaultNames = resolvedGender === 'male' ? maleNames : femaleNames
  const resolvedName = name?.trim() || defaultNames[randomInt(0, defaultNames.length - 1)]
  const family = createFamily()
  const traits = rollTraits()
  const resolvedGoals = goals !== undefined && goals.length > 0 ? goals : rollGoals()

  const statBias = traits.reduce(
    (bias, traitId) => {
      const traitBias = traitDefinitions[traitId].statBias
      return {
        health: bias.health + (traitBias.health ?? 0),
        happiness: bias.happiness + (traitBias.happiness ?? 0),
        intelligence: bias.intelligence + (traitBias.intelligence ?? 0),
        looks: bias.looks + (traitBias.looks ?? 0)
      }
    },
    { health: 0, happiness: 0, intelligence: 0, looks: 0 }
  )

  const traitLabels = traits.map(traitId => traitDefinitions[traitId].label)

  return clampPlayerStats({
    id: crypto.randomUUID(),
    name: resolvedName,
    gender: resolvedGender,
    traits,
    age: 0,
    alive: true,
    health: randomInt(65, 95) + statBias.health,
    happiness: randomInt(45, 85) + statBias.happiness,
    intelligence: randomInt(35, 85) + statBias.intelligence,
    looks: randomInt(35, 85) + statBias.looks,
    money: 0,
    assets: [],
    investments: { stock: 0, crypto: 0 },
    education: 'none',
    family,
    relationships: {
      parents: randomInt(40, 90),
      friends: 0
    },
    npcs: {},
    conditions: [],
    stress: 0,
    actionsUsedThisYear: 0,
    actionLastUsed: {},
    flags: {},
    goals: createPlayerGoals(resolvedGoals),
    log: [
      {
        age: 0,
        text: `${resolvedName} เกิดมาแล้ว`
      },
      {
        age: 0,
        text: `ติดตัวมาแต่เกิด: ${traitLabels.join(', ')}`
      },
      {
        age: 0,
        text: `เป้าหมายชีวิต: ${resolvedGoals.map(id => goalDefinitions[id].label).join(', ')}`
      }
    ]
  })
}
