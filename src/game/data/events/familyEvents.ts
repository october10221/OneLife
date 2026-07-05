import type { LifeEvent } from '../../models'
import { hasFlag } from '../../engine/flags'

export const familyEvents: LifeEvent[] = [
  {
    id: 'family_secret_box',
    title: 'กล่องเหล็กใต้เตียง',
    description: 'ระหว่างช่วยแม่ทำความสะอาดบ้าน คุณเจอกล่องเหล็กเก่าใส่กุญแจอยู่ใต้เตียง มีจดหมายหลายฉบับโผล่มุมออกมา ลายมือไม่ใช่ของพ่อ',
    minAge: 10,
    maxAge: 16,
    weight: 6,
    tags: ['family', 'random'],
    condition: player => !hasFlag(player, 'secret_box_done'),
    choices: [
      {
        id: 'read_letters',
        label: 'แอบงัดอ่านตอนแม่ไม่อยู่',
        resultText: 'จดหมายเล่าเรื่องราวของแม่ก่อนจะเจอพ่อ ชีวิตอีกเวอร์ชันที่แม่ไม่เคยเล่า คุณเก็บความลับนี้ไว้คนเดียวแบบหนัก ๆ',
        effects: {
          intelligence: 3,
          happiness: -3,
          flags: { secret_box_done: true, knows_family_secret: true }
        }
      },
      {
        id: 'put_it_back',
        label: 'วางกลับที่เดิมเหมือนไม่เคยเห็น',
        resultText: 'บางเรื่องเป็นของแม่คนเดียว คุณบอกตัวเองแบบนั้น แต่ความสงสัยยังผุดขึ้นมาทุกครั้งที่เห็นแม่นั่งเหม่อ',
        effects: {
          happiness: -1,
          relationships: { parents: 2 },
          flags: { secret_box_done: true }
        }
      }
    ]
  },
  {
    id: 'family_secret_revealed',
    title: 'ความจริงบนโต๊ะอาหาร',
    description: 'ในวันเกิดของแม่ หลังแก้วที่สาม แม่พูดขึ้นมาเบา ๆ ว่า "มีเรื่องหนึ่งที่แม่อยากเล่าให้ฟังมานานแล้ว" — เรื่องเดียวกับในจดหมายใต้เตียง',
    minAge: 28,
    maxAge: 55,
    weight: 12,
    tags: ['family'],
    condition: player => hasFlag(player, 'knows_family_secret') && !hasFlag(player, 'secret_reveal_done'),
    choices: [
      {
        id: 'admit_knowing',
        label: 'สารภาพว่ารู้มาตั้งแต่เด็ก',
        resultText: 'แม่นิ่งไปอึดใจแล้วหัวเราะทั้งน้ำตา "เก็บไว้ได้ยังไงตั้งหลายปี" คืนนั้นแม่เล่าทุกอย่างที่จดหมายไม่ได้เขียน',
        effects: {
          happiness: 6,
          relationships: { parents: 12 },
          flags: { secret_reveal_done: true }
        }
      },
      {
        id: 'pretend_surprised',
        label: 'ทำเป็นเพิ่งเคยได้ยิน',
        resultText: 'คุณฟังเรื่องที่รู้อยู่แล้วด้วยสีหน้าตกใจปลอม ๆ ความลับของแม่จบลง แต่ของคุณยังอยู่',
        effects: {
          happiness: 1,
          relationships: { parents: 5 },
          flags: { secret_reveal_done: true }
        }
      }
    ]
  },
  {
    id: 'family_old_dog_farewell',
    title: 'เพื่อนสี่ขาตัวเก่า',
    description: 'หมาที่คุณอ้อนขอเลี้ยงตั้งแต่เด็กตอนนี้แก่มากแล้ว หมอบอกว่ามันเหลือเวลาอีกไม่นาน คืนนี้มันเอาหัวมาซบตักคุณเหมือนวันแรกที่เจอกัน',
    minAge: 13,
    maxAge: 22,
    weight: 14,
    tags: ['family', 'health'],
    condition: player => hasFlag(player, 'childhood_dog') && !hasFlag(player, 'dog_farewell_done'),
    choices: [
      {
        id: 'stay_until_end',
        label: 'อยู่ข้างมันจนวินาทีสุดท้าย',
        resultText: 'มันหลับไปในอ้อมแขนคุณ เจ็บที่สุดแต่คุณไม่เสียใจสักนิดที่วันนั้นตัดสินใจพามันกลับบ้าน',
        effects: {
          happiness: -6,
          intelligence: 2,
          relationships: { parents: 4 },
          flags: { dog_farewell_done: true }
        }
      },
      {
        id: 'cant_watch',
        label: 'ขอไม่อยู่ดูตอนสุดท้าย',
        resultText: 'แม่เป็นคนอยู่กับมันแทน คุณได้แต่ฟังจากหลังประตู หลายปีต่อมาคุณยังคิดว่าน่าจะเข้าไป',
        effects: {
          happiness: -8,
          flags: { dog_farewell_done: true }
        }
      }
    ]
  },
  {
    id: 'family_parent_hospital',
    title: 'โทรศัพท์ตอนตีสอง',
    description: 'เสียงโทรศัพท์ปลุกคุณกลางดึก พ่อล้มในห้องน้ำและถูกส่งโรงพยาบาล หมอบอกว่าต้องมีคนเฝ้าช่วงพักฟื้นยาวเป็นเดือน',
    minAge: 30,
    maxAge: 60,
    weight: 8,
    tags: ['family', 'health'],
    condition: player => !hasFlag(player, 'parent_hospital_done'),
    choices: [
      {
        id: 'care_yourself',
        label: 'ลางานมาเฝ้าเอง',
        resultText: 'หนึ่งเดือนในโรงพยาบาลเหนื่อยกว่างานไหน ๆ แต่ตอนพ่อบีบมือคุณก่อนออกจากโรงพยาบาล คุณรู้ว่าเลือกถูก',
        effects: {
          money: -3000,
          health: -3,
          happiness: 2,
          relationships: { parents: 12 },
          flags: { parent_hospital_done: true }
        }
      },
      {
        id: 'hire_caretaker',
        label: 'จ้างคนเฝ้ามืออาชีพ',
        resultText: 'พ่อได้รับการดูแลอย่างดีและคุณไม่ต้องทิ้งงาน แต่คำพูดของพ่อที่ว่า "ไม่เห็นหน้าแกเลยเดือนนี้" ยังก้องอยู่',
        effects: {
          money: -8000,
          relationships: { parents: 3 },
          flags: { parent_hospital_done: true }
        }
      }
    ]
  },
  {
    id: 'family_inheritance_fight',
    title: 'พินัยกรรมของอากง',
    description: 'ญาติผู้ใหญ่เสียโดยไม่ได้แบ่งสมบัติให้ชัดเจน ที่ดินผืนหนึ่งมีชื่อคุณเกี่ยวข้อง แต่ลุงกับป้าต่างอ้างสิทธิ์เสียงแข็งทั้งคู่',
    minAge: 35,
    maxAge: 65,
    weight: 5,
    tags: ['family', 'money'],
    condition: player => !hasFlag(player, 'inheritance_done'),
    choices: [
      {
        id: 'fight_for_share',
        label: 'จ้างทนายสู้ตามสิทธิ์',
        resultText: 'สองปีในชั้นศาลจบลงด้วยชัยชนะของคุณ เงินก้อนใหญ่เข้าบัญชี แต่โต๊ะรวมญาติปีใหม่ไม่มีเก้าอี้ของคุณอีกแล้ว',
        effects: {
          money: 60000,
          happiness: -4,
          relationships: { parents: -8 },
          flags: { inheritance_done: true }
        }
      },
      {
        id: 'walk_away',
        label: 'ถอนตัว ไม่เอาสักบาท',
        resultText: 'คุณลุกจากวงประชุมญาติแล้วบอกว่า "เชิญแบ่งกันตามสบาย" เงินไม่ได้ แต่ทุกงานบุญยังมีคนกอดคุณแน่นเสมอ',
        effects: {
          happiness: 3,
          intelligence: 2,
          relationships: { parents: 6 },
          flags: { inheritance_done: true }
        }
      }
    ]
  },
  {
    id: 'family_sibling_loan',
    title: 'พี่น้องมาขอยืมเงิน',
    description: 'พี่น้องของคุณโทรมาเสียงเครียด ธุรกิจกำลังจะไปไม่รอด ขอยืมเงินก้อนใหญ่ "สัญญาว่าจะคืนภายในปีนี้"',
    minAge: 25,
    maxAge: 60,
    weight: 6,
    tags: ['family', 'money'],
    condition: player => player.family.siblings.length > 0 && player.money >= 3000,
    choices: [
      {
        id: 'lend_money',
        label: 'โอนให้ทั้งที่ใจสั่น',
        resultText: 'เงินคืนมาช้ากว่าสัญญาเป็นปี แต่ตอนธุรกิจเขาฟื้น คนแรกที่เขาขอบคุณกลางวงข้าวคือคุณ',
        effects: {
          money: -5000,
          happiness: 1,
          relationships: { parents: 6 },
          flags: { helped_sibling: true }
        }
      },
      {
        id: 'refuse_loan',
        label: 'ปฏิเสธเพราะเก็บเงินไว้มีแผนแล้ว',
        resultText: 'ปลายสายเงียบไปนาน "เข้าใจ...ขอบใจนะ" หลังจากนั้นบทสนทนาของพวกคุณเหลือแค่สวัสดีปีใหม่',
        effects: {
          happiness: -3,
          relationships: { parents: -5 }
        }
      }
    ]
  },
  {
    id: 'family_new_year_reunion',
    title: 'สงกรานต์ที่บ้านเกิด',
    description: 'แม่โทรมาถามเป็นครั้งที่สามว่าปีนี้จะกลับบ้านสงกรานต์ไหม งานที่ออฟฟิศกองอยู่ตรงหน้า ตั๋วรถทัวร์ใกล้หมด',
    minAge: 22,
    maxAge: 60,
    weight: 7,
    tags: ['family'],
    choices: [
      {
        id: 'go_home',
        label: 'จองตั๋วเดี๋ยวนั้นเลย',
        resultText: 'น้ำอบ ข้าวเหนียวมะม่วง และเสียงหัวเราะของแม่ — งานรอได้ แต่บางอย่างรอไม่ได้',
        effects: {
          money: -800,
          happiness: 5,
          relationships: { parents: 8 }
        }
      },
      {
        id: 'work_through',
        label: 'ปีหน้าค่อยกลับ ปีนี้ขอเคลียร์งาน',
        resultText: 'คุณได้โบนัสพิเศษจากงานชิ้นนั้น ส่วนแม่ส่งรูปโต๊ะข้าวที่มีเก้าอี้ว่างหนึ่งตัวมาให้ดู',
        effects: {
          money: 2000,
          happiness: -3,
          relationships: { parents: -6 }
        }
      }
    ]
  },
  {
    id: 'family_childhood_home_sold',
    title: 'ป้ายประกาศขายหน้าบ้านเก่า',
    description: 'พ่อแม่แก่เกินจะดูแลบ้านหลังใหญ่ จึงตัดสินใจประกาศขายบ้านที่คุณโตมา ถ้าคุณอยากเก็บไว้ ต้องซื้อต่อเอง',
    minAge: 38,
    maxAge: 65,
    weight: 5,
    tags: ['family', 'money'],
    condition: player => !hasFlag(player, 'childhood_home_done'),
    choices: [
      {
        id: 'buy_home',
        label: 'กัดฟันซื้อเก็บไว้เอง',
        resultText: 'ห้องเดิมของคุณยังมีรอยดินสอวัดส่วนสูงบนวงกบ บางอย่างแพงแค่ไหนก็ต้องรักษาไว้',
        effects: {
          money: -50000,
          happiness: 6,
          relationships: { parents: 8 },
          flags: { childhood_home_done: true, kept_family_home: true }
        }
      },
      {
        id: 'let_it_go',
        label: 'ปล่อยขายตามแผนของพ่อแม่',
        resultText: 'วันส่งมอบบ้าน คุณขอเข้าไปยืนในห้องเดิมห้านาทีสุดท้าย แล้วปิดประตูเบา ๆ ให้ความทรงจำ',
        effects: {
          happiness: -4,
          intelligence: 2,
          flags: { childhood_home_done: true }
        }
      }
    ]
  },
  {
    id: 'family_parent_advice',
    title: 'คำแนะนำจากพ่อแม่',
    description: 'พ่อแม่ของคุณชวนคุยเรื่องทางเลือกสำคัญในชีวิต',
    minAge: 8,
    maxAge: 45,
    weight: 5,
    tags: ['family', 'relationship'],
    choices: [
      {
        id: 'listen_carefully',
        label: 'ตั้งใจฟัง',
        resultText: 'คุณฟังอย่างจริงใจและได้มุมมองใหม่จากครอบครัว',
        effects: { intelligence: 2, happiness: 1, relationships: { parents: 5 } }
      },
      {
        id: 'brush_it_off',
        label: 'ปล่อยผ่าน',
        resultText: 'คุณไม่ได้ใส่ใจมากนัก และบทสนทนาจบลงแบบห่างเหิน',
        effects: { happiness: -1, relationships: { parents: -4 } }
      }
    ]
  },
  {
    id: 'family_sibling_argument',
    title: 'ทะเลาะกับพี่น้อง',
    description: 'คุณกับพี่น้องมีปากเสียงกันเรื่องเล็กๆ ที่บานปลาย',
    minAge: 5,
    maxAge: 30,
    weight: 7,
    tags: ['family', 'relationship'],
    condition: player => player.family.siblings.length > 0,
    choices: [
      {
        id: 'make_peace',
        label: 'เป็นฝ่ายคืนดี',
        resultText: 'คุณยอมลดทิฐิและบรรยากาศในบ้านก็ดีขึ้น',
        effects: { happiness: 2, relationships: { parents: 2 } }
      },
      {
        id: 'hold_grudge',
        label: 'เก็บความไม่พอใจไว้',
        resultText: 'คุณยังไม่อยากยอม และความตึงเครียดยังค้างอยู่',
        effects: { happiness: -3, relationships: { parents: -1 } }
      }
    ]
  }
]
