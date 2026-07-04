import type { Player } from '../../game/models'
import { formatMoney } from '../../utils/formatMoney'

type StatsPanelProps = {
  player: Player
}

export function StatsPanel({ player }: StatsPanelProps) {
  return (
    <section className="panel stats-panel">
      <h2>{player.name}</h2>
      <p>Age: {player.age}</p>
      <p>Status: {player.alive ? 'Alive' : 'Dead'}</p>
      <p>Health: {player.health}</p>
      <p>Happiness: {player.happiness}</p>
      <p>Intelligence: {player.intelligence}</p>
      <p>Looks: {player.looks}</p>
      <p>Money: {formatMoney(player.money)}</p>
      <p>Education: {player.education}</p>
      <p>Job: {player.job ?? 'None'}</p>
    </section>
  )
}
