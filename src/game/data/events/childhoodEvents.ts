import type { LifeEvent } from '../../models'
import { hasFlag } from '../../engine/flags'

export const childhoodEvents: LifeEvent[] = [
  {
    id: 'child_old_guitar',
    title: 'กีตาร์เก่าในห้องเก็บของ',
    description: 'คุณเจอกีตาร์เก่าฝุ่นจับของพ่อในห้องเก็บของ สายยังพอดีดได้',
    minAge: 6,
    maxAge: 10,
    weight: 8,
    tags: ['childhood', 'family'],
    condition: player => !hasFlag(player, 'music_spark') && !hasFlag(player, 'music_passed'),
    choices: [
      {
        id: 'ask_to_learn',
        label: 'ขอพ่อสอนเล่น',
        resultText: 'พ่อยิ้มกว้างแล้วจูนสายให้ คุณดีดเพี้ยนทั้งเพลงแต่หยุดไม่ได้',
        effects: {
          happiness: 4,
          relationships: { parents: 4 },
          flags: { music_spark: true }
        }
      },
      {
        id: 'go_play_outside',
        label: 'วางคืนที่เดิมแล้วออกไปเล่นข้างนอก',
        resultText: 'คุณวิ่งเล่นกับเด็กแถวบ้านจนเย็น กีตาร์ตัวนั้นก็ถูกลืมไป',
        effects: {
          health: 3,
          happiness: 2,
          flags: { music_passed: true }
        }
      }
    ]
  },
  {
    id: 'child_stray_dog',
    title: 'หมาจรจัดหน้าบ้าน',
    description: 'หมาจรจัดตัวผอมมานั่งเฝ้าหน้าบ้านคุณสามวันติด มันมองคุณด้วยตาใส ๆ ทุกครั้งที่เดินผ่าน',
    minAge: 3,
    maxAge: 9,
    weight: 6,
    tags: ['childhood', 'random'],
    condition: player => !hasFlag(player, 'stray_dog_done'),
    choices: [
      {
        id: 'adopt_dog',
        label: 'อ้อนพ่อแม่ขอเลี้ยงมัน',
        resultText: 'หลังการเจรจาอันยาวนาน บ้านคุณก็มีสมาชิกสี่ขาเพิ่มมาหนึ่งตัว',
        effects: {
          happiness: 7,
          money: -300,
          flags: { stray_dog_done: true, childhood_dog: true }
        }
      },
      {
        id: 'leave_dog',
        label: 'ได้แต่แอบเอาข้าวให้ตอนไม่มีใครเห็น',
        resultText: 'วันหนึ่งมันก็หายไป คุณยังนึกถึงตามันได้จนทุกวันนี้',
        effects: {
          happiness: -2,
          intelligence: 1,
          flags: { stray_dog_done: true }
        }
      }
    ]
  },
  {
    id: 'child_climb_tall_tree',
    title: 'ต้นไม้ที่สูงที่สุดในซอย',
    description: 'เด็กแถวบ้านท้าว่าไม่มีใครกล้าปีนต้นมะขามใหญ่ท้ายซอยจนถึงกิ่งบนสุด',
    minAge: 5,
    maxAge: 10,
    weight: 6,
    tags: ['childhood', 'random'],
    choices: [
      {
        id: 'climb_to_top',
        label: 'ปีนให้ดูกันไปเลย',
        resultText: 'คุณถึงกิ่งบนสุดพร้อมแขนถลอกหนึ่งแถบ แต่เสียงเชียร์ข้างล่างคุ้มทุกบาดแผล',
        effects: { health: -5, happiness: 6, relationships: { friends: 5 } }
      },
      {
        id: 'stay_ground',
        label: 'บอกว่าเรื่องอะไรจะเสี่ยง',
        resultText: 'มีเด็กอีกคนปีนแทนแล้วตกลงมาแขนหัก คุณแอบคิดว่าตัดสินใจถูกแล้ว',
        effects: { intelligence: 2, happiness: -1 }
      }
    ]
  },
  {
    id: 'child_lost_in_market',
    title: 'พลัดหลงในตลาดนัด',
    description: 'มือคุณหลุดจากมือแม่กลางตลาดที่คนแน่นขนัด รอบตัวมีแต่คนแปลกหน้า',
    minAge: 3,
    maxAge: 7,
    weight: 5,
    tags: ['childhood', 'family'],
    condition: player => !hasFlag(player, 'lost_market_done'),
    choices: [
      {
        id: 'find_help',
        label: 'กลั้นน้ำตาแล้วเดินไปหาแม่ค้าที่คุ้นหน้า',
        resultText: 'แม่ค้าประกาศเสียงตามสายจนแม่วิ่งมารับ ทุกคนชมว่าคุณฉลาดเกินตัว',
        effects: { intelligence: 3, happiness: 1, flags: { lost_market_done: true } }
      },
      {
        id: 'cry_in_place',
        label: 'ยืนร้องไห้อยู่ตรงนั้น',
        resultText: 'แม่หาคุณเจอในสิบนาทีที่ยาวเหมือนหนึ่งชั่วโมง แล้วกอดคุณแน่นที่สุดในชีวิต',
        effects: { happiness: -2, relationships: { parents: 5 }, flags: { lost_market_done: true } }
      }
    ]
  },
  {
    id: 'child_talent_show',
    title: 'การแสดงวันเด็ก',
    description: 'ครูประกาศหานักแสดงขึ้นเวทีงานวันเด็ก แล้วสายตาครูก็หยุดที่คุณ',
    minAge: 5,
    maxAge: 10,
    weight: 6,
    tags: ['childhood', 'school'],
    condition: player => !hasFlag(player, 'talent_show_done'),
    choices: [
      {
        id: 'take_stage',
        label: 'รับคำแล้วซ้อมสุดฝีมือ',
        resultText: 'ขาคุณสั่นตอนขึ้นเวที แต่เสียงปรบมือตอนจบทำให้คุณยิ้มไม่หุบทั้งสัปดาห์',
        effects: { looks: 3, happiness: 5, flags: { talent_show_done: true } }
      },
      {
        id: 'hide_behind',
        label: 'ส่ายหัวแรง ๆ แล้วขอเป็นคนถือของ',
        resultText: 'คุณดูการแสดงจากหลังเวที ปลอดภัยดี แต่มีเสียงเล็ก ๆ ในใจถามว่าถ้าลองดูจะเป็นยังไง',
        effects: { happiness: 1, intelligence: 1, flags: { talent_show_done: true } }
      }
    ]
  },
  {
    id: 'child_neighbor_mango',
    title: 'มะม่วงบ้านข้าง ๆ',
    description: 'กิ่งมะม่วงบ้านข้าง ๆ ยื่นข้ามรั้วมา ลูกสุกเหลืองอร่ามห้อยต่ำจนเอื้อมถึง เพื่อนกระซิบว่าเอาเลย',
    minAge: 6,
    maxAge: 11,
    weight: 6,
    tags: ['childhood', 'random'],
    choices: [
      {
        id: 'take_mango',
        label: 'เด็ดแล้วแบ่งกันกิน',
        resultText: 'หวานที่สุดในชีวิต จนกระทั่งเจ้าของบ้านมาฟ้องแม่ตอนเย็น',
        effects: { happiness: 3, relationships: { parents: -4, friends: 3 } }
      },
      {
        id: 'knock_and_ask',
        label: 'ไปเคาะประตูขอดี ๆ',
        resultText: 'ป้าเจ้าของบ้านหัวเราะแล้วเด็ดให้ถุงใหญ่ แถมบอกว่ามาขอได้อีก',
        effects: { happiness: 2, intelligence: 2 }
      }
    ]
  },
  {
    id: 'child_friendship_pact',
    title: 'คำสาบานใต้ต้นหูกวาง',
    description: 'เพื่อนสนิทที่สุดของคุณชวนกรีดนิ้วสาบานว่าจะเป็นเพื่อนรักกันตลอดไป ไม่ว่าจะเกิดอะไรขึ้น',
    minAge: 8,
    maxAge: 12,
    weight: 8,
    tags: ['childhood', 'relationship'],
    condition: player => !hasFlag(player, 'friendship_pact_done'),
    choices: [
      {
        id: 'swear_pact',
        label: 'สาบานด้วยกัน',
        resultText: 'พวกคุณเป็นเงาของกันและกันตั้งแต่วันนั้น คำสาบานเด็ก ๆ แต่ใจมันจริง',
        effects: {
          happiness: 5,
          relationships: { friends: 10 },
          npcMeet: 'childhoodFriend',
          npcs: { childhoodFriend: 30 },
          flags: { friendship_pact_done: true, sworn_friend: true }
        }
      },
      {
        id: 'laugh_it_off',
        label: 'หัวเราะแล้วบอกว่าเชยมาก',
        resultText: 'เพื่อนทำหน้าเสียนิดหนึ่งก่อนจะหัวเราะตาม บางอย่างเปลี่ยนไปเล็ก ๆ หลังวันนั้น',
        effects: {
          intelligence: 1,
          relationships: { friends: -3 },
          flags: { friendship_pact_done: true }
        }
      }
    ]
  },
  {
    id: 'child_playground_bully',
    title: 'เด็กโตหน้าสนาม',
    description: 'เด็กโตกว่าคุณสองปีดักเรียกค่าผ่านทางเป็นขนมของคุณทุกเย็น วันนี้คุณเหลือขนมชิ้นสุดท้าย',
    minAge: 7,
    maxAge: 12,
    weight: 7,
    tags: ['childhood', 'school'],
    choices: [
      {
        id: 'stand_up',
        label: 'ยืนหยัดไม่ให้',
        resultText: 'คุณโดนผลักล้มแต่ไม่ยอมปล่อยขนม เด็กคนอื่นเห็นแล้วเริ่มกล้ายืนข้างคุณ',
        effects: { health: -3, happiness: 2, relationships: { friends: 6 } }
      },
      {
        id: 'tell_teacher',
        label: 'เอาเรื่องไปบอกครู',
        resultText: 'ครูจัดการเรื่องนี้จนจบ แต่มีเสียงแซวว่าขี้ฟ้องอยู่พักหนึ่ง',
        effects: { intelligence: 2, happiness: -1, relationships: { friends: -2 } }
      }
    ]
  },
  {
    id: 'child_first_friend',
    title: 'เพื่อนใหม่',
    description: 'คุณเจอเด็กอีกคนที่สวนสาธารณะ และเขาอยากเล่นกับคุณ',
    minAge: 3,
    maxAge: 8,
    weight: 10,
    tags: ['childhood', 'relationship'],
    choices: [
      {
        id: 'play_together',
        label: 'เล่นด้วยกัน',
        resultText: 'คุณใช้เวลาช่วงบ่ายเล่นด้วยกันและรู้สึกเหงาน้อยลง',
        effects: { happiness: 6, relationships: { friends: 8 } }
      },
      {
        id: 'stay_near_parents',
        label: 'อยู่ใกล้พ่อแม่',
        resultText: 'คุณอยู่ใกล้พ่อแม่และรู้สึกปลอดภัย',
        effects: { happiness: 2, relationships: { parents: 3 } }
      }
    ]
  },
  {
    id: 'child_broken_toy',
    title: 'ของเล่นพัง',
    description: 'ของเล่นชิ้นโปรดของคุณพังหลังจากเล่นหนักมาทั้งวัน',
    minAge: 2,
    maxAge: 9,
    weight: 8,
    tags: ['childhood', 'random'],
    choices: [
      {
        id: 'ask_for_help',
        label: 'ขอให้ผู้ใหญ่ช่วยซ่อม',
        resultText: 'มีคนช่วยซ่อมมันจนยังพอใช้ต่อได้',
        effects: { happiness: 1, intelligence: 1 }
      },
      {
        id: 'throw_tantrum',
        label: 'ร้องโวยวาย',
        resultText: 'คุณร้องไห้เสียงดัง ไม่มีใครมีความสุขกับบ่ายวันนั้น',
        effects: { happiness: -4 }
      }
    ]
  }
]
