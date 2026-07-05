import type { LifeEvent } from '../../models'
import { hasFlag } from '../../engine/flags'

export const relationshipEvents: LifeEvent[] = [
  {
    id: 'relationship_rival_truce',
    title: 'กาแฟกับคู่ปรับเก่า',
    description: 'ข้อความจากคนที่แข่งกับคุณมาทั้งชีวิตเด้งขึ้นมา "ว่าง ๆ มากินกาแฟกันไหม แก่กันขนาดนี้แล้ว น่าจะคุยกันรู้เรื่องสักที"',
    minAge: 50,
    maxAge: 80,
    weight: 8,
    tags: ['relationship'],
    condition: player => player.npcs.rival !== undefined && !hasFlag(player, 'rival_truce_done'),
    choices: [
      {
        id: 'meet_for_coffee',
        label: 'ไปตามนัด',
        resultText: 'สองชั่วโมงของการแฉความหลังกันคนละชุด คุณเพิ่งรู้ว่าเขาเก็บข่าวความสำเร็จของคุณไว้ทุกชิ้น เหมือนที่คุณเก็บของเขา',
        effects: {
          happiness: 6,
          npcs: { rival: 40 },
          flags: { rival_truce_done: true }
        }
      },
      {
        id: 'leave_it_in_past',
        label: 'อ่านแล้วไม่ตอบ',
        resultText: 'บางสงครามจบไปนานแล้ว คุณแค่ไม่รู้จะเริ่มสนทนากับอดีตยังไง ข้อความนั้นค้างอยู่อย่างนั้นตลอดไป',
        effects: {
          happiness: -2,
          intelligence: 1,
          flags: { rival_truce_done: true }
        }
      }
    ]
  },
  {
    id: 'relationship_mentor_farewell',
    title: 'ข่าวจากคนที่เคยชี้ทาง',
    description: 'โทรศัพท์แจ้งข่าวว่าผู้ชี้ทางของคุณจากไปอย่างสงบเมื่อคืน งานอำลาจัดวันเสาร์นี้ และครอบครัวเขาถามว่าคุณจะพูดอะไรสักหน่อยไหม',
    minAge: 40,
    maxAge: 80,
    weight: 7,
    tags: ['relationship'],
    condition: player => player.npcs.mentor !== undefined && !hasFlag(player, 'mentor_farewell_done'),
    choices: [
      {
        id: 'give_eulogy',
        label: 'ขึ้นพูดในงานทั้งที่รู้ว่าจะร้องไห้',
        resultText: 'คุณเล่าเรื่องโทรศัพท์ตอนตีสองครั้งนั้นให้ทั้งงานฟัง เสียงหัวเราะปนสะอื้นเต็มห้อง ทางที่เขาชี้ไว้ยังอยู่ในตัวคุณทุกก้าว',
        effects: {
          happiness: -3,
          intelligence: 3,
          relationships: { friends: 5 },
          flags: { mentor_farewell_done: true }
        }
      },
      {
        id: 'grieve_quietly',
        label: 'ไปร่วมงานเงียบ ๆ แถวหลังสุด',
        resultText: 'คุณวางดอกไม้แล้วออกจากงานก่อนใคร บางความรู้สึกมันใหญ่เกินกว่าจะพูดต่อหน้าคน คุณขับรถวนเส้นทางที่เขาเคยพาไปจนค่ำ',
        effects: {
          happiness: -5,
          flags: { mentor_farewell_done: true }
        }
      }
    ]
  },
  {
    id: 'relationship_wedding_day',
    title: 'วันที่รอคอย',
    description: 'ฤกษ์งานแต่งของพวกคุณใกล้เข้ามา เหลือแค่ต้องตัดสินใจว่าจะจัดแบบไหน — เงินเก็บกับความฝันของอีกฝ่ายวางอยู่คนละฝั่งของตาชั่ง',
    minAge: 22,
    maxAge: 55,
    weight: 16,
    tags: ['relationship', 'family'],
    condition: player => player.partnerProfile?.status === 'engaged',
    choices: [
      {
        id: 'grand_wedding',
        label: 'จัดใหญ่ให้สมกับที่รอมา',
        resultText: 'งานคืนนั้นทุกคนที่คุณรักอยู่พร้อมหน้า ภาพคู่บ่าวสาวกลางแสงไฟกลายเป็นรูปที่แขวนกลางบ้านไปตลอด แม้บัญชีจะเบาหวิว',
        effects: {
          money: -60000,
          happiness: 10,
          partnerStatus: 'married',
          relationships: { partner: 12, parents: 6 },
          flags: { married_once: true }
        }
      },
      {
        id: 'simple_wedding',
        label: 'จดทะเบียนเรียบง่าย เก็บเงินไว้สร้างชีวิต',
        resultText: 'มีแค่ครอบครัวกับเพื่อนสนิทไม่กี่คนที่อำเภอ แหวนเกลี้ยง ๆ สองวง แต่มือที่กุมกันแน่นไม่ต่างจากงานหรูที่ไหน',
        effects: {
          money: -5000,
          happiness: 5,
          partnerStatus: 'married',
          relationships: { partner: 8 },
          flags: { married_once: true }
        }
      }
    ]
  },
  {
    id: 'relationship_dating_crossroad',
    title: 'ความเงียบที่กินเวลานาน',
    description: 'ช่วงหลังพวกคุณเจอกันน้อยลง คุยกันสั้นลง คืนนี้อีกฝ่ายพูดขึ้นมาเบา ๆ ว่า "เรายังเหมือนเดิมกันอยู่ไหม"',
    minAge: 18,
    maxAge: 60,
    weight: 13,
    tags: ['relationship'],
    condition: player =>
      player.partnerProfile?.status === 'dating' && (player.relationships.partner ?? 0) < 30,
    choices: [
      {
        id: 'end_it_kindly',
        label: 'ยอมรับความจริงแล้วบอกลาดี ๆ',
        resultText: 'พวกคุณนั่งคุยกันครั้งสุดท้ายอย่างคนที่เคยรักกัน ไม่มีใครผิด มีแค่ทางที่ไม่ไปด้วยกันแล้ว',
        effects: {
          happiness: -5,
          intelligence: 2,
          partnerStatus: 'breakup'
        }
      },
      {
        id: 'fight_for_it',
        label: 'ขอเวลาพิสูจน์ว่ายังรักอยู่',
        resultText: 'คุณเริ่มจากมื้อเย็นทุกวันศุกร์และการฟังที่ตั้งใจกว่าเดิม ความรู้สึกบางอย่างค่อย ๆ ไหลกลับมา',
        effects: {
          happiness: 2,
          relationships: { partner: 15 },
          money: -1500
        }
      }
    ]
  },
  {
    id: 'relationship_married_drift',
    title: 'คนแปลกหน้าในบ้านเดียวกัน',
    description: 'ชีวิตแต่งงานของพวกคุณกลายเป็นตารางเวร ต่างคนต่างเหนื่อย ต่างคนต่างเงียบ มื้อข้าวมีเสียงช้อนดังกว่าเสียงคุย',
    minAge: 25,
    maxAge: 70,
    weight: 12,
    tags: ['relationship'],
    condition: player =>
      player.partnerProfile?.status === 'married' && (player.relationships.partner ?? 0) < 40,
    choices: [
      {
        id: 'date_again',
        label: 'ชวนกันไปเดตเหมือนตอนเพิ่งเจอกัน',
        resultText: 'ร้านเดิมที่เคยไปสมัยจีบกันยังอยู่ และตรงมุมโต๊ะนั้น คุณได้ยินเสียงหัวเราะแบบที่ไม่ได้ยินมานานมาก',
        effects: {
          money: -2000,
          happiness: 5,
          relationships: { partner: 18 }
        }
      },
      {
        id: 'let_it_drift',
        label: 'ปล่อยไป ต่างคนต่างอยู่ก็สงบดี',
        resultText: 'บ้านสงบจริง สงบแบบห้องรอที่ไม่มีใครเรียกคิว พวกคุณชำนาญขึ้นเรื่อย ๆ ในการเดินสวนกันโดยไม่มองตา',
        effects: {
          happiness: -4,
          relationships: { partner: -12 }
        }
      }
    ]
  },
  {
    id: 'relationship_divorce_papers',
    title: 'เอกสารบนโต๊ะกินข้าว',
    description: 'หลังปีที่เงียบที่สุดของชีวิตคู่ อีกฝ่ายวางซองเอกสารลงตรงหน้า "เราทั้งคู่รู้มานานแล้ว แค่ไม่มีใครกล้าพูดก่อน"',
    minAge: 27,
    maxAge: 70,
    weight: 14,
    tags: ['relationship', 'money'],
    condition: player =>
      player.partnerProfile?.status === 'married' && (player.relationships.partner ?? 0) < 20,
    choices: [
      {
        id: 'sign_papers',
        label: 'เซ็นแล้วแยกย้ายกันไปมีชีวิตที่ดี',
        resultText: 'การหย่าจบลงอย่างผู้ใหญ่ แบ่งทรัพย์สินครึ่งหนึ่งและความทรงจำคนละกอง วันย้ายออกอีกฝ่ายพูดว่า "ขอบคุณสำหรับช่วงเวลาที่ดีนะ"',
        effects: {
          money: -40000,
          happiness: -6,
          partnerStatus: 'breakup',
          flags: { divorced_once: true }
        }
      },
      {
        id: 'ask_for_counseling',
        label: 'ขอโอกาสสุดท้าย ไปหานักบำบัดคู่ด้วยกัน',
        resultText: 'ห้องนักบำบัดกลายเป็นที่แรกในรอบหลายปีที่พวกคุณพูดความจริงต่อกัน มันไม่ได้ซ่อมทุกอย่าง แต่ซองเอกสารนั้นถูกเก็บกลับเข้าลิ้นชัก',
        effects: {
          money: -8000,
          happiness: 1,
          relationships: { partner: 20 }
        }
      }
    ]
  },
  {
    id: 'relationship_second_honeymoon',
    title: 'ตั๋วสองใบกับกระเป๋าใบเดิม',
    description: 'ครบรอบแต่งงานปีนี้ คุณเจอรูปฮันนีมูนเก่าโดยบังเอิญ ทะเลในรูปยังสวยเหมือนเดิม และตั๋วเครื่องบินช่วงโปรกำลังจะหมดเขตคืนนี้',
    minAge: 30,
    maxAge: 75,
    weight: 8,
    tags: ['relationship'],
    condition: player =>
      player.partnerProfile?.status === 'married' && (player.relationships.partner ?? 0) >= 50,
    choices: [
      {
        id: 'book_the_trip',
        label: 'กดจองก่อนแล้วค่อยบอกทีหลัง',
        resultText: 'ที่ชายหาดเดิม อีกฝ่ายหัวเราะจนตาหยี "แก่ขนาดนี้แล้วยังบ้าเหมือนเดิม" — คำชมที่ดีที่สุดที่คุณเคยได้รับ',
        effects: {
          money: -12000,
          happiness: 8,
          health: 2,
          relationships: { partner: 12 }
        }
      },
      {
        id: 'save_the_money',
        label: 'เก็บเงินไว้ดีกว่า ทะเลไม่หนีไปไหน',
        resultText: 'คุณปิดแท็บโปรโมชั่นแล้วกลับไปทำงานต่อ ทะเลไม่หนีไปไหนจริง ๆ แต่บางโอกาสก็ไม่กลับมาอีก',
        effects: {
          money: 2000,
          happiness: -2
        }
      }
    ]
  },
  {
    id: 'relationship_partner_illness',
    title: 'ห้องรอหน้าห้องตรวจ',
    description: 'คู่ชีวิตของคุณป่วยหนักต้องรักษาต่อเนื่องเป็นปี ค่ารักษาสูงและใครสักคนต้องอยู่ดูแลใกล้ชิด',
    minAge: 35,
    maxAge: 80,
    weight: 6,
    tags: ['relationship', 'health'],
    condition: player =>
      player.partnerProfile?.status === 'married' && !hasFlag(player, 'partner_illness_done'),
    choices: [
      {
        id: 'stay_bedside',
        label: 'ลดงานลงมาดูแลเองทุกวัน',
        resultText: 'หนึ่งปีของโจ๊กตอนเช้า ยาตอนเย็น และมือที่กุมกันในห้องรอ วันที่หมอบอกว่าหายดี อีกฝ่ายร้องไห้แล้วพูดว่า "ถ้าไม่มีเธอ..."',
        effects: {
          money: -25000,
          health: -4,
          happiness: 3,
          relationships: { partner: 20 },
          flags: { partner_illness_done: true }
        }
      },
      {
        id: 'work_harder_for_bills',
        label: 'ทำงานหนักขึ้นเพื่อจ่ายค่ารักษาที่ดีที่สุด',
        resultText: 'คุณจ่ายค่าห้องพิเศษและหมอที่เก่งที่สุดไหว แต่เก้าอี้ข้างเตียงตัวนั้นส่วนใหญ่ว่างเปล่า อีกฝ่ายหายดีพร้อมคำถามที่ไม่เคยถามออกมา',
        effects: {
          money: -15000,
          health: -2,
          happiness: -4,
          relationships: { partner: -8 },
          flags: { partner_illness_done: true }
        }
      }
    ]
  },
  {
    id: 'relationship_first_love_reunion',
    title: 'เจอกันอีกครั้ง',
    description: 'ในร้านกาแฟที่คุณแวะประจำ คนที่เคยเดินกลับบ้านทางเดียวกับคุณสมัยมัธยมยืนต่อแถวอยู่ข้างหน้า เขาหันมาแล้วตาโต "นี่เธอจริง ๆ เหรอ"',
    minAge: 19,
    maxAge: 28,
    weight: 14,
    tags: ['relationship'],
    condition: player =>
      hasFlag(player, 'first_love') &&
      !hasFlag(player, 'reunion_done') &&
      player.relationships.partner === undefined,
    choices: [
      {
        id: 'rekindle',
        label: 'ชวนนั่งคุยเหมือนไม่มีปีที่หายไป',
        resultText: 'กาแฟแก้วเดียวกลายเป็นสามชั่วโมง บางความรู้สึกไม่เคยไปไหน แค่รอเวลาให้กลับมาเจอกัน',
        effects: {
          happiness: 8,
          relationships: { partner: 50 },
          partnerStatus: 'dating',
          flags: { reunion_done: true, reunited_love: true }
        }
      },
      {
        id: 'polite_wave',
        label: 'ทักทายสั้น ๆ แล้วขอตัว',
        resultText: 'คุณเดินออกจากร้านพร้อมกาแฟที่ขมกว่าปกติ บางบทก็ควรจบไว้ที่บทเดิม — คุณบอกตัวเองแบบนั้น',
        effects: {
          happiness: -3,
          intelligence: 2,
          flags: { reunion_done: true }
        }
      }
    ]
  },
  {
    id: 'relationship_regret_message',
    title: 'ข้อความที่พิมพ์แล้วลบ',
    description: 'คุณเห็นรูปของคนที่คุณไม่กล้าสารภาพในวันนั้นโผล่ขึ้นมา เขากำลังจะย้ายไปทำงานต่างประเทศ นิ้วคุณค้างอยู่บนแป้นพิมพ์',
    minAge: 19,
    maxAge: 26,
    weight: 12,
    tags: ['relationship'],
    condition: player => hasFlag(player, 'first_love_regret') && !hasFlag(player, 'regret_message_done'),
    choices: [
      {
        id: 'send_message',
        label: 'ส่งข้อความบอกความจริงของวันนั้น',
        resultText: 'เขาตอบกลับมาว่า "รู้ตั้งนานแล้ว รอเธอพูดอยู่ตั้งหลายปี" พวกคุณหัวเราะกันจนตีสอง มันไม่ใช่จุดเริ่มของความรัก แต่เป็นจุดจบของความค้างคา',
        effects: {
          happiness: 6,
          flags: { regret_message_done: true }
        }
      },
      {
        id: 'delete_draft',
        label: 'ลบข้อความแล้วปิดจอ',
        resultText: 'เครื่องบินของเขาขึ้นในอีกสามวัน คุณไม่เคยรู้เลยว่าคำตอบจะเป็นอะไร และนั่นแหละที่หนักที่สุด',
        effects: {
          happiness: -4,
          intelligence: 1,
          flags: { regret_message_done: true }
        }
      }
    ]
  },
  {
    id: 'relationship_love_triangle',
    title: 'คนที่สามในแชท',
    description: 'เพื่อนร่วมงานคนหนึ่งเริ่มส่งข้อความหาคุณทุกคืน ทั้งที่รู้ว่าคุณมีคนรักแล้ว คืนนี้เขาส่งมาว่า "ถ้าเจอกันก่อน คงไม่ต้องเป็นแบบนี้"',
    minAge: 22,
    maxAge: 50,
    weight: 5,
    tags: ['relationship'],
    condition: player => player.relationships.partner !== undefined && (player.relationships.partner ?? 0) > 0,
    choices: [
      {
        id: 'cut_it_off',
        label: 'ตอบชัด ๆ ว่าอย่าส่งมาอีก แล้วเล่าให้คนรักฟัง',
        resultText: 'บทสนทนากับคนรักคืนนั้นไม่ง่าย แต่ตอนจบเขาจับมือคุณแน่นกว่าเดิม "ขอบคุณที่บอก"',
        effects: {
          happiness: -1,
          relationships: { partner: 8 }
        }
      },
      {
        id: 'keep_texting',
        label: 'คุยต่อ แค่คุยเฉย ๆ ไม่มีอะไร',
        resultText: '"แค่คุย" กลายเป็นความลับที่ต้องคอยลบแชท และคนรักของคุณเริ่มถามว่าทำไมช่วงนี้คุณยิ้มให้โทรศัพท์บ่อยจัง',
        effects: {
          happiness: 3,
          relationships: { partner: -15 }
        }
      }
    ]
  },
  {
    id: 'relationship_big_fight',
    title: 'ศึกใหญ่ในบ้าน',
    description: 'เรื่องเล็กนิดเดียวบานปลายเป็นการทะเลาะครั้งใหญ่ที่สุดของพวกคุณ คนรักของคุณหิ้วกระเป๋าไปนอนบ้านเพื่อน',
    minAge: 20,
    maxAge: 65,
    weight: 7,
    tags: ['relationship'],
    condition: player => player.relationships.partner !== undefined && (player.relationships.partner ?? 0) > 0,
    choices: [
      {
        id: 'apologize_first',
        label: 'ขับรถตามไปง้อทั้งที่ยังไม่แน่ใจว่าใครผิด',
        resultText: 'เขาเปิดประตูมาด้วยตาแดง ๆ แล้วพูดว่า "นึกว่าจะไม่มา" บางครั้งการมาก่อนสำคัญกว่าการถูก',
        effects: {
          happiness: 2,
          relationships: { partner: 10 }
        }
      },
      {
        id: 'wait_them_out',
        label: 'รอให้เขากลับมาขอโทษเอง',
        resultText: 'สามวันผ่านไปเขากลับมาเก็บของเพิ่ม บ้านเงียบลงเรื่อย ๆ และคุณเริ่มไม่แน่ใจว่ากำลังชนะหรือแพ้',
        effects: {
          happiness: -5,
          relationships: { partner: -12 }
        }
      }
    ]
  },
  {
    id: 'relationship_proposal',
    title: 'คำถามสำคัญที่สุดในชีวิต',
    description: 'ความสัมพันธ์ของคุณมาถึงจุดที่ทุกคนรอบตัวถามว่าเมื่อไหร่ คืนนี้บรรยากาศเป็นใจ และแหวนอยู่ในกระเป๋ามาสามเดือนแล้ว',
    minAge: 24,
    maxAge: 50,
    weight: 12,
    tags: ['relationship', 'family'],
    condition: player =>
      (player.relationships.partner ?? 0) >= 60 && !hasFlag(player, 'proposal_done'),
    choices: [
      {
        id: 'propose_now',
        label: 'คุกเข่าลงตรงนั้นเลย',
        resultText: 'เสียงตอบรับดังทั้งร้าน คนแปลกหน้าทั้งร้านปรบมือให้ คืนนั้นโลกทั้งใบเป็นของพวกคุณ',
        effects: {
          money: -30000,
          happiness: 10,
          relationships: { partner: 15 },
          partnerStatus: 'engaged',
          flags: { proposal_done: true, engaged: true }
        }
      },
      {
        id: 'not_yet',
        label: 'เก็บแหวนไว้ก่อน ยังไม่ใช่เวลา',
        resultText: 'คุณบอกตัวเองว่ารอให้พร้อมกว่านี้ แต่แววตาเขาตอนเห็นคู่ข้างโต๊ะสวมแหวนกัน มันบาดใจคุณเงียบ ๆ',
        effects: {
          happiness: -3,
          relationships: { partner: -8 },
          flags: { proposal_done: true }
        }
      }
    ]
  },
  {
    id: 'relationship_admirer_confession',
    title: 'จดหมายไม่ลงชื่อ',
    description: 'มีคนฝากช่อดอกไม้กับโน้ตไว้หน้าประตู "ชอบคุณมานานแล้ว ถ้าใจว่างช่วยมาที่ร้านเดิมตอนหกโมงเย็น"',
    minAge: 18,
    maxAge: 45,
    weight: 6,
    tags: ['relationship'],
    condition: player => player.relationships.partner === undefined,
    choices: [
      {
        id: 'go_meet',
        label: 'ไปตามนัดเพราะอยากรู้ว่าใคร',
        resultText: 'คนที่นั่งรออยู่คือคนที่คุณไม่เคยคิดถึงในแง่นั้นเลย แต่บทสนทนาเย็นนั้นทำให้คุณเริ่มมองเขาใหม่',
        effects: {
          happiness: 5,
          relationships: { partner: 35 },
          partnerStatus: 'dating'
        }
      },
      {
        id: 'stay_home',
        label: 'ไม่ไป เพราะไม่อยากให้ความหวังใคร',
        resultText: 'ดอกไม้เหี่ยวไปตามเวลา คุณไม่เคยรู้ว่าใครส่งมา และเขาก็ไม่เคยส่งมาอีก',
        effects: {
          happiness: -1,
          intelligence: 1
        }
      }
    ]
  },
  {
    id: 'relationship_friend_emigrates',
    title: 'สนามบินตอนเช้ามืด',
    description: 'เพื่อนสนิทของคุณได้งานที่ต่างประเทศ ไฟลท์ออกหกโมงเช้าวันจันทร์ เขาบอกว่าไม่ต้องมาส่งก็ได้ เดี๋ยวเศร้าเปล่า ๆ',
    minAge: 20,
    maxAge: 45,
    weight: 6,
    tags: ['relationship'],
    condition: player => player.relationships.friends >= 30 && !hasFlag(player, 'friend_emigrate_done'),
    choices: [
      {
        id: 'airport_sendoff',
        label: 'ตื่นตีสี่ไปส่งให้ถึงเกต',
        resultText: 'ตอนกอดลากันเขาพูดเสียงสั่น "แกนี่มันเพื่อนกูจริง ๆ" ระยะทางไม่เคยตัดขาดมิตรภาพแบบนี้ได้',
        effects: {
          health: -1,
          happiness: 4,
          relationships: { friends: 8 },
          flags: { friend_emigrate_done: true }
        }
      },
      {
        id: 'just_text',
        label: 'ส่งข้อความอวยพรแทน เช้าเกินไป',
        resultText: 'เขาตอบกลับด้วยสติกเกอร์ยิ้ม หลังจากนั้นแชทของพวกคุณก็ค่อย ๆ เว้นช่วงห่างขึ้นเรื่อย ๆ',
        effects: {
          happiness: -2,
          relationships: { friends: -6 },
          flags: { friend_emigrate_done: true }
        }
      }
    ]
  },
  {
    id: 'relationship_wingman_duty',
    title: 'ภารกิจพ่อสื่อแม่สื่อ',
    description: 'เพื่อนขอร้องให้คุณช่วยเป็นตัวกลางจีบคนที่เขาชอบ ปัญหาคืออีกฝ่ายดันมาถูกใจคุณแทน',
    minAge: 18,
    maxAge: 35,
    weight: 5,
    tags: ['relationship'],
    condition: player => player.relationships.partner === undefined && player.looks >= 55,
    choices: [
      {
        id: 'stay_loyal',
        label: 'เคลียร์ตรง ๆ แล้วถอยให้เพื่อน',
        resultText: 'สุดท้ายไม่มีใครสมหวังสักคน แต่มิตรภาพของคุณกับเพื่อนแน่นขึ้นเพราะเขารู้ว่าคุณเลือกอะไร',
        effects: {
          happiness: -2,
          relationships: { friends: 8 }
        }
      },
      {
        id: 'follow_heart',
        label: 'ตามใจตัวเอง ตอบตกลงเขา',
        resultText: 'คุณได้เริ่มความสัมพันธ์ใหม่ แต่เพื่อนคนนั้นไม่มานั่งโต๊ะเดิมอีกเลย ความรักครั้งนี้มีราคาที่ต้องจ่าย',
        effects: {
          happiness: 4,
          relationships: { partner: 40, friends: -12 },
          partnerStatus: 'dating'
        }
      }
    ]
  },
  {
    id: 'relationship_old_friend_calls',
    title: 'เพื่อนเก่าติดต่อมา',
    description: 'เพื่อนเก่าคนหนึ่งติดต่อมาและถามว่าชีวิตช่วงนี้เป็นอย่างไรบ้าง',
    minAge: 16,
    maxAge: 80,
    weight: 4,
    tags: ['relationship'],
    choices: [
      {
        id: 'catch_up',
        label: 'คุยกันจริงจัง',
        resultText: 'คุณได้คุยกันอย่างอบอุ่นและรู้สึกผูกพันมากขึ้น',
        effects: { happiness: 4, relationships: { friends: 5 } }
      },
      {
        id: 'ignore_call',
        label: 'ไม่รับสาย',
        resultText: 'คุณไม่รับสายและใช้ชีวิตในวันนั้นต่อไป',
        effects: { happiness: -1, relationships: { friends: -2 } }
      }
    ]
  },
  {
    id: 'relationship_possible_date',
    title: 'นัดเดตที่อาจเกิดขึ้น',
    description: 'คนที่น่าสนใจคนหนึ่งถามว่าคุณอยากไปดื่มกาแฟด้วยกันไหม',
    minAge: 18,
    maxAge: 60,
    weight: 7,
    tags: ['relationship'],
    condition: player => player.relationships.partner === undefined,
    choices: [
      {
        id: 'say_yes',
        label: 'ตอบตกลง',
        resultText: 'เดตครั้งนั้นเป็นไปได้ดีกว่าที่คาดไว้',
        effects: { happiness: 5, money: -40, relationships: { partner: 35 }, partnerStatus: 'dating' }
      },
      {
        id: 'decline',
        label: 'ปฏิเสธอย่างสุภาพ',
        resultText: 'คุณยังคงโฟกัสกับแผนของตัวเอง',
        effects: { happiness: 1 }
      }
    ]
  }
]
