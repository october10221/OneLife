import type { Family, FamilyBackground } from './models'
import { randomInt } from './engine/random'

const motherNames = ['Maria', 'Linda', 'Grace', 'Nina', 'Emma']
const fatherNames = ['David', 'James', 'Michael', 'Daniel', 'Robert']
const siblingNames = ['Alex', 'Sam', 'Jordan', 'Taylor', 'Casey', 'Morgan']
const backgrounds: FamilyBackground[] = ['modest', 'stable', 'wealthy']

export function createFamily(): Family {
  const siblingCount = randomInt(0, 2)
  const siblings = Array.from({ length: siblingCount }, () => siblingNames[randomInt(0, siblingNames.length - 1)])

  return {
    background: backgrounds[randomInt(0, backgrounds.length - 1)],
    motherName: motherNames[randomInt(0, motherNames.length - 1)],
    fatherName: fatherNames[randomInt(0, fatherNames.length - 1)],
    siblings
  }
}
