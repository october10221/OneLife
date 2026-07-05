import type { Player } from '../../game/models'
import { traitDefinitions } from '../../game/data/traits'
import { formatMoney } from '../../utils/formatMoney'

type StatsPanelProps = {
  player: Player
}

const familyBackgroundLabels = {
  modest: 'Modest',
  stable: 'Stable',
  wealthy: 'Wealthy'
}

const educationLabels = {
  none: 'None',
  school: 'School',
  college: 'College',
  graduate: 'Graduate'
}

export function StatsPanel({ player }: StatsPanelProps) {
  return (
    <section className="panel stats-panel">
      <h2>{player.name}</h2>
      <p>Gender: {player.gender === 'male' ? 'Male' : 'Female'}</p>
      <p>Traits: {player.traits.length === 0 ? 'None' : player.traits.map(id => traitDefinitions[id].label).join(', ')}</p>
      <p>Age: {player.age}</p>
      <p>Status: {player.alive ? 'Alive' : 'Dead'}</p>
      <p>Health: {player.health}</p>
      <p>Happiness: {player.happiness}</p>
      <p>Intelligence: {player.intelligence}</p>
      <p>Looks: {player.looks}</p>
      <p>Money: {formatMoney(player.money)}</p>
      <p>Education: {educationLabels[player.education]}</p>
      <p>Job: {player.job ?? 'None'}</p>
      <p>Family: {familyBackgroundLabels[player.family.background]}</p>
      <p>Parents: {player.family.motherName} & {player.family.fatherName}</p>
      <p>Siblings: {player.family.siblings.length === 0 ? 'None' : player.family.siblings.join(', ')}</p>
      <p>Parent Bond: {player.relationships.parents}</p>
      <p>Friends: {player.relationships.friends}</p>
      <p>Partner: {player.relationships.partner ?? 'None'}</p>
    </section>
  )
}
