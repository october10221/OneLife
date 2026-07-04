import type { Player } from '../models'

export function applyEducationMilestones(player: Player): Player {
  if (player.age === 6 && player.education === 'none') {
    return {
      ...player,
      education: 'school',
      log: [
        ...player.log,
        {
          age: player.age,
          text: 'คุณเริ่มเข้าโรงเรียน'
        }
      ]
    }
  }

  if (player.age === 18 && player.education === 'school') {
    return {
      ...player,
      log: [
        ...player.log,
        {
          age: player.age,
          text: 'คุณเรียนจบระดับโรงเรียนและเริ่มคิดถึงเส้นทางต่อไป'
        }
      ]
    }
  }

  return player
}
