import type { Player } from '../../game/models'
import { traitDefinitions } from '../../game/data/traits'
import { assetDefinitions } from '../../game/data/assets'
import { conditionDefinitions } from '../../game/data/conditions'
import { getCareerTitle } from '../../game/engine/careerProgress'
import { getNetWorth } from '../../game/engine/finance'
import { npcRoleLabels, partnerStatusLabels } from '../../game/engine/people'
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
      {(player.prisonYearsLeft ?? 0) > 0 && <p>โทษจำคุกเหลืออีก {player.prisonYearsLeft} ปี</p>}
      <p>Health: {player.health}</p>
      <p>Happiness: {player.happiness}</p>
      <p>Stress: {player.stress}</p>
      {player.conditions.length > 0 && (
        <p>โรคประจำตัว: {player.conditions.map(id => conditionDefinitions[id].label).join(', ')}</p>
      )}
      <p>Intelligence: {player.intelligence}</p>
      <p>Looks: {player.looks}</p>
      <p>Money: {formatMoney(player.money)}</p>
      {(player.investments.stock > 0 || player.investments.crypto > 0) && (
        <p>
          Investments: หุ้น {formatMoney(player.investments.stock)} | crypto {formatMoney(player.investments.crypto)}
        </p>
      )}
      {player.assets.length > 0 && (
        <p>Assets: {player.assets.map(id => assetDefinitions[id].label).join(', ')}</p>
      )}
      <p>Net Worth: {formatMoney(getNetWorth(player))}</p>
      <p>Education: {educationLabels[player.education]}</p>
      <p>Job: {player.job === undefined ? 'None' : getCareerTitle(player.job)}</p>
      <p>Family: {familyBackgroundLabels[player.family.background]}</p>
      <p>Parents: {player.family.motherName} & {player.family.fatherName}</p>
      <p>Siblings: {player.family.siblings.length === 0 ? 'None' : player.family.siblings.join(', ')}</p>
      <p>Parent Bond: {player.relationships.parents}</p>
      <p>Friends: {player.relationships.friends}</p>
      <p>
        Partner:{' '}
        {player.partnerProfile === undefined
          ? 'None'
          : `${player.partnerProfile.name} (${partnerStatusLabels[player.partnerProfile.status]}) — ${player.relationships.partner ?? 0}`}
      </p>
      {(Object.entries(player.npcs) as Array<[keyof typeof npcRoleLabels, { name: string; closeness: number }]>).map(
        ([role, npc]) => (
          <p key={role}>
            {npcRoleLabels[role]}: {npc.name} — {npc.closeness}
          </p>
        )
      )}
    </section>
  )
}
