import type { LifeEvent } from '../../models'
import { hasFlag } from '../../engine/flags'

export const randomEvents: LifeEvent[] = [
  {
    id: 'random_draft_notice',
    title: 'หมายเรียกเกณฑ์ทหาร',
    description: 'จดหมายจากสัสดีมาถึงบ้าน ปีนี้คุณต้องไปรายงานตัวคัดเลือกทหาร',
    minAge: 20,
    maxAge: 22,
    weight: 20,
    tags: ['random'],
    condition: player => player.gender === 'male' && !hasFlag(player, 'draft_resolved'),
    choices: [
      {
        id: 'volunteer',
        label: 'สมัครใจเข้ากรม',
        resultText: 'หนึ่งปีในกรมฝึกคุณจนร่างกายแกร่งขึ้นและมีเบี้ยเลี้ยงติดตัว แต่ชีวิตข้างนอกต้องหยุดรอ',
        effects: {
          health: 6,
          money: 5000,
          happiness: -4,
          flags: { draft_resolved: true, served_military: true }
        }
      },
      {
        id: 'take_the_lottery',
        label: 'ไปวัดดวงจับใบดำใบแดง',
        resultText: 'มือคุณสั่นตอนล้วงลงไปในกล่อง โชคดีที่ได้ใบดำ คุณเดินออกมาโล่งอกทั้งตัว',
        effects: {
          happiness: 5,
          health: -1,
          flags: { draft_resolved: true }
        }
      }
    ]
  },
  {
    id: 'random_house_fire',
    title: 'เปลวไฟกลางดึก',
    description: 'กลิ่นควันปลุกคุณตอนตีสาม ไฟจากบ้านข้าง ๆ กำลังลามมาถึงหลังคาบ้านคุณ ทุกคนออกมาปลอดภัยแล้ว แต่กล่องความทรงจำทั้งชีวิตของคุณยังอยู่ในห้อง',
    minAge: 25,
    maxAge: 60,
    weight: 3,
    tags: ['random', 'health'],
    condition: player => !hasFlag(player, 'house_fire_done'),
    choices: [
      {
        id: 'run_back_in',
        label: 'ฝ่าควันกลับเข้าไปเอากล่องนั้น',
        resultText: 'คุณออกมาพร้อมกล่องในอ้อมแขนและปอดที่สำลักควันจนต้องนอนโรงพยาบาล รูปถ่ายกับจดหมายทุกฉบับรอดมากับคุณ',
        effects: {
          health: -10,
          money: -12000,
          happiness: 2,
          flags: { house_fire_done: true, saved_memories: true }
        }
      },
      {
        id: 'stay_safe',
        label: 'ยืนกอดครอบครัวอยู่ฝั่งถนน',
        resultText: 'คุณดูทุกอย่างกลายเป็นเถ้าโดยไม่บาดเจ็บสักแผล ของซื้อใหม่ได้ แต่บางกล่องไม่มีขายที่ไหน',
        effects: {
          money: -18000,
          happiness: -6,
          intelligence: 2,
          flags: { house_fire_done: true }
        }
      }
    ]
  },
  {
    id: 'random_lottery_jackpot',
    title: 'เลขท้ายตรงทุกตัว',
    description: 'คุณถือสลากใบเดียวที่ซื้อแก้เซ็งไว้เทียบกับประกาศผลสามรอบ มันตรงทุกตัวจริง ๆ เงินก้อนใหญ่ที่สุดที่เคยถืออยู่ในมือคุณ',
    minAge: 20,
    maxAge: 80,
    weight: 2,
    tags: ['random', 'money'],
    condition: player => !hasFlag(player, 'jackpot_done'),
    choices: [
      {
        id: 'keep_it_all',
        label: 'เก็บเงียบไว้ใช้ตามแผนตัวเอง',
        resultText: 'ไม่มีใครรู้ว่าทำไมปีนั้นคุณดูสบายขึ้นผิดตา เงินทั้งก้อนถูกใช้อย่างมีแผนที่สุดในชีวิต',
        effects: {
          money: 40000,
          happiness: 8,
          flags: { jackpot_done: true }
        }
      },
      {
        id: 'share_family',
        label: 'ประกาศกลางบ้านแล้วแบ่งพ่อแม่ครึ่งหนึ่ง',
        resultText: 'แม่ร้องไห้ตอนรับซอง พ่อเอาไปซ่อมหลังคาที่รั่วมาสามปี บ้านทั้งหลังคึกคักเหมือนปีใหม่มาก่อนกำหนด',
        effects: {
          money: 20000,
          happiness: 6,
          relationships: { parents: 12 },
          flags: { jackpot_done: true }
        }
      }
    ]
  },
  {
    id: 'random_viral_clip',
    title: 'คลิปสามสิบวินาทีที่โลกเห็น',
    description: 'มีคนถ่ายตอนคุณทำอะไรเปิ่น ๆ ในที่สาธารณะแล้วโพสต์ลงโซเชียล ตื่นมาอีกทีคลิปมียอดดูหลักล้านและหน้าคุณอยู่ทุกฟีด',
    minAge: 15,
    maxAge: 45,
    weight: 3,
    tags: ['random'],
    condition: player => !hasFlag(player, 'viral_clip_done'),
    choices: [
      {
        id: 'ride_the_wave',
        label: 'เล่นกับกระแสให้สุด',
        resultText: 'คุณอัดคลิปล้อตัวเองจนคนรักในความติดดิน มีงานรีวิวเล็ก ๆ เข้ามาช่วงหนึ่ง ก่อนกระแสจะผ่านไปเหมือนที่มันมา',
        effects: {
          money: 3000,
          looks: 3,
          happiness: 4,
          intelligence: -1,
          flags: { viral_clip_done: true }
        }
      },
      {
        id: 'go_dark',
        label: 'ปิดโซเชียลหนีจนกว่าจะเงียบ',
        resultText: 'สองสัปดาห์แห่งความสงบดิจิทัลทำให้คุณอ่านหนังสือจบสองเล่ม กระแสหาคนใหม่ให้ดูภายในสามวันตามระเบียบ',
        effects: {
          happiness: -2,
          intelligence: 3,
          flags: { viral_clip_done: true }
        }
      }
    ]
  },
  {
    id: 'random_fat_wallet',
    title: 'กระเป๋าเงินบนม้านั่ง',
    description: 'กระเป๋าเงินหนังหนาเตอะวางอยู่บนม้านั่งรถเมล์ ข้างในมีเงินสดก้อนใหญ่กับบัตรของชายคนหนึ่ง ไม่มีกล้อง ไม่มีใครเห็น',
    minAge: 15,
    maxAge: 75,
    weight: 4,
    tags: ['random', 'money'],
    choices: [
      {
        id: 'return_wallet',
        label: 'ตามที่อยู่ในบัตรไปคืน',
        resultText: 'เจ้าของเป็นลุงคนขับแท็กซี่ที่เพิ่งถอนเงินค่าเทอมลูก แกยัดแบงก์ใส่มือคุณหนึ่งใบพร้อมโค้งจนคุณเขิน',
        effects: { money: 1000, happiness: 5 }
      },
      {
        id: 'pocket_cash',
        label: 'หยิบแต่เงินสด ทิ้งกระเป๋าไว้ที่เดิม',
        resultText: 'เงินก้อนนั้นใช้สบายอยู่หลายเดือน แค่ทุกครั้งที่เห็นแท็กซี่ผ่าน คุณจะนึกถึงรูปเด็กในกระเป๋าใบนั้น',
        effects: { money: 8000, happiness: -4 }
      }
    ]
  },
  {
    id: 'random_class_reunion_elder',
    title: 'งานคืนสู่เหย้ารุ่นเก๋า',
    description: 'การ์ดเชิญงานรวมรุ่นครบรอบใหญ่มาถึงบ้าน รายชื่อคนที่ยืนยันมามีทั้งชื่อที่คุณคิดถึงและชื่อที่ไม่ได้ยินมาหลายสิบปี',
    minAge: 55,
    maxAge: 85,
    weight: 8,
    tags: ['random', 'relationship'],
    choices: [
      {
        id: 'attend_reunion',
        label: 'รีดเสื้อตัวเก่งแล้วไปงาน',
        resultText: 'ทุกคนหัวขาวขึ้นแต่มุกเดิม ๆ ยังขำเหมือนวันจบการศึกษา คุณกลับบ้านดึกที่สุดในรอบสิบปีด้วยแก้มที่ปวดเพราะยิ้ม',
        effects: { money: -500, happiness: 7, relationships: { friends: 8 } }
      },
      {
        id: 'skip_reunion',
        label: 'ดูรูปในกลุ่มไลน์เอาก็พอ',
        resultText: 'รูปหมู่ถูกส่งเข้ากลุ่มตอนเที่ยงคืน มีคนคอมเมนต์ถามหาคุณสามคน คุณพิมพ์ตอบว่า "ปีหน้าไปแน่" เป็นปีที่สี่ติดต่อกัน',
        effects: { happiness: -3 }
      }
    ]
  },
  {
    id: 'random_temple_retreat',
    title: 'เจ็ดวันในความเงียบ',
    description: 'เพื่อนวัยเดียวกันชวนไปปฏิบัติธรรมเจ็ดวันที่วัดป่าต่างจังหวัด ไม่มีโทรศัพท์ ไม่มีเสียงรถ มีแต่คุณกับความคิดตัวเอง',
    minAge: 50,
    maxAge: 90,
    weight: 7,
    tags: ['random', 'health'],
    choices: [
      {
        id: 'join_retreat',
        label: 'ฝากบ้านไว้กับลูกหลานแล้วไป',
        resultText: 'สามวันแรกคุณคิดถึงมือถือแทบขาดใจ วันที่เจ็ดคุณไม่อยากเปิดมันอีกเลย ใจที่กลับมาเบากว่าตอนไปหลายกิโล',
        effects: { money: -300, happiness: 6, health: 3 }
      },
      {
        id: 'too_quiet_for_me',
        label: 'เจ็ดวันไม่มีมือถือ ขอบายดีกว่า',
        resultText: 'คุณอยู่บ้านดูซีรีส์จบไปอีกเรื่องอย่างมีความสุขดี แค่แอบสงสัยว่าความเงียบแบบนั้นหน้าตาเป็นยังไง',
        effects: { happiness: 1 }
      }
    ]
  },
  {
    id: 'random_found_cash',
    title: 'เจอเงินสด',
    description: 'คุณเจอเงินสดตกอยู่บนพื้นระหว่างเดินกลับบ้าน',
    minAge: 8,
    maxAge: 90,
    weight: 3,
    tags: ['random', 'money'],
    choices: [
      {
        id: 'keep_it',
        label: 'เก็บไว้เอง',
        resultText: 'คุณเก็บเงินไว้และเอาไปให้รางวัลตัวเองภายหลัง',
        effects: { money: 50, happiness: 1 }
      },
      {
        id: 'turn_it_in',
        label: 'นำไปส่งคืน',
        resultText: 'คุณนำเงินไปส่งคืนและรู้สึกดีกับทางเลือกนี้',
        effects: { happiness: 3 }
      }
    ]
  },
  {
    id: 'random_quiet_year',
    title: 'ปีที่เงียบสงบ',
    description: 'ปีนี้ไม่มีอะไรหวือหวา ชีวิตค่อยๆ เดินหน้าต่อไปอย่างเงียบสงบ',
    minAge: 0,
    maxAge: 100,
    weight: 3,
    tags: ['random'],
    choices: [
      {
        id: 'enjoy_peace',
        label: 'เพลิดเพลินกับความสงบ',
        resultText: 'คุณเห็นคุณค่าของความมั่นคงนี้',
        effects: { happiness: 1, health: 1 }
      },
      {
        id: 'feel_restless',
        label: 'รู้สึกอยู่ไม่สุข',
        resultText: 'คุณสงสัยว่าตัวเองควรทำอะไรกับชีวิตให้มากกว่านี้หรือเปล่า',
        effects: { happiness: -1, intelligence: 1 }
      }
    ]
  }
]
