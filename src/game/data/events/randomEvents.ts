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
    id: 'random_market_crash',
    title: 'จอแดงทั้งกระดาน',
    description: 'ข่าวเช้าประกาศวิกฤตการเงินโลก ตลาดหุ้นดิ่งหนักสุดในรอบทศวรรษ พอร์ตของคุณแดงเถือกและทุกคนรอบตัวกำลังเทขาย',
    minAge: 20,
    maxAge: 85,
    weight: 4,
    tags: ['random', 'money'],
    condition: player => player.investments.stock >= 10000,
    choices: [
      {
        id: 'hold_the_line',
        label: 'กัดฟันถือต่อ วิกฤตไม่อยู่ตลอดไป',
        resultText: 'คุณปิดแอปแล้วไปใช้ชีวิต หนึ่งปีต่อมาตลาดฟื้นและพอร์ตของคุณกลับมาพร้อมบทเรียนว่าคนที่นิ่งที่สุดคือคนที่เหลือรอด',
        effects: { happiness: -3, intelligence: 3 }
      },
      {
        id: 'panic_sell',
        label: 'เทขายทุกตัวตอนนี้ ก่อนจะเหลือศูนย์',
        resultText: 'คุณขายก้นเหวพอดิบพอดี เงินที่เหลือปลอดภัยในบัญชี แต่ตอนตลาดเด้งกลับในหกเดือน คุณปิดแอปข่าวไปเลยหนึ่งปี',
        effects: { investSellAll: 'stock', money: -5000, happiness: -5 }
      }
    ]
  },
  {
    id: 'random_meme_coin',
    title: 'เหรียญที่ใคร ๆ ก็พูดถึง',
    description: 'เหรียญใหม่ชื่อประหลาดกำลังไวรัล กลุ่มไลน์ลงทุนของคุณเด้งทั้งคืน "ขึ้นมา 300% ในสัปดาห์เดียว รีบเข้าก่อนตกรถ!"',
    minAge: 20,
    maxAge: 70,
    weight: 4,
    tags: ['random', 'money'],
    condition: player => player.money >= 10000 && !hasFlag(player, 'meme_coin_done'),
    choices: [
      {
        id: 'ape_in',
        label: 'ใส่เงินก้อนใหญ่ตามกระแส',
        resultText: 'คุณกดซื้อตอนตีสองพร้อมหัวใจเต้นรัว',
        effects: {},
        outcomes: [
          {
            weight: 30,
            resultText: 'เหรียญพุ่งต่ออีกสามเท่าก่อนคุณขายทัน กลุ่มไลน์ยกให้คุณเป็นตำนาน และคุณฉลาดพอที่จะไม่บอกใครว่ามันคือดวงล้วน ๆ',
            effects: {
              money: 20000,
              happiness: 6,
              flags: { meme_coin_done: true }
            }
          },
          {
            weight: 70,
            resultText: 'สามวันต่อมานักพัฒนาเชิดเงินหนี เหรียญเหลือศูนย์กับกราฟที่ชันเหมือนหน้าผา กลุ่มไลน์นั้นเงียบสนิทเป็นครั้งแรก',
            effects: {
              money: -10000,
              happiness: -6,
              intelligence: 2,
              flags: { meme_coin_done: true }
            }
          }
        ]
      },
      {
        id: 'stay_out',
        label: 'ปล่อยรถไฟขบวนนี้ไป',
        resultText: 'คุณดูกราฟพุ่งด้วยความเสียดายสามวัน แล้วดูมันดิ่งลงเหวด้วยความโล่งใจไปอีกสามปี',
        effects: {
          intelligence: 2,
          happiness: -1,
          flags: { meme_coin_done: true }
        }
      }
    ]
  },
  {
    id: 'random_hot_ipo',
    title: 'หุ้นน้องใหม่ที่ทุกคนจับตา',
    description: 'บริษัทเทคดาวรุ่งกำลังเข้าตลาด นักวิเคราะห์ครึ่งหนึ่งบอกว่านี่คืออนาคต อีกครึ่งบอกว่าฟองสบู่ โบรกเกอร์ของคุณโทรมาถามว่าเอาโควตาไหม',
    minAge: 22,
    maxAge: 70,
    weight: 4,
    tags: ['random', 'money'],
    condition: player => player.money >= 8000,
    choices: [
      {
        id: 'take_allocation',
        label: 'รับโควตาจองซื้อ',
        resultText: 'คุณกดจองหุ้น IPO ก้อนหนึ่ง',
        effects: {},
        outcomes: [
          {
            weight: 55,
            resultText: 'วันแรกที่เข้าตลาด หุ้นเปิดเหนือจองสามสิบเปอร์เซ็นต์ พอร์ตคุณโตขึ้นแบบไม่ต้องทำอะไรเลยนอกจากกล้า',
            effects: { invest: { stock: 8000 }, money: 3000, happiness: 4 }
          },
          {
            weight: 45,
            resultText: 'หุ้นเปิดต่ำจองและไหลลงต่อทั้งไตรมาส คุณได้เป็นเจ้าของ "อนาคต" ในราคาที่แพงกว่าคนอื่นเขา',
            effects: { invest: { stock: 8000 }, money: -3000, happiness: -3 }
          }
        ]
      },
      {
        id: 'pass_ipo',
        label: 'ขอดูเชิงก่อน',
        resultText: 'คุณวางหูแล้วกลับไปทำงาน เงินต้นยังอยู่ครบ ซึ่งบางปีแค่นั้นก็ถือว่าชนะแล้ว',
        effects: { intelligence: 1 }
      }
    ]
  },
  {
    id: 'random_roof_leak',
    title: 'เสียงหยดน้ำตอนฝนตก',
    description: 'หลังคาบ้านของคุณรั่วตรงห้องนอนพอดี ช่างบอกว่าถ้าปะแค่จุดนี้ก็อยู่ได้สักพัก แต่โครงหลังคาทั้งผืนใกล้หมดอายุแล้ว',
    minAge: 26,
    maxAge: 85,
    weight: 6,
    tags: ['random', 'money'],
    condition: player => player.assets.includes('house'),
    choices: [
      {
        id: 'full_renovation',
        label: 'เปลี่ยนโครงหลังคาใหม่ทั้งผืน',
        resultText: 'สองสัปดาห์ของเสียงตอกและฝุ่นจบลงด้วยหลังคาที่จะอยู่ไปอีกสามสิบปี ฝนตกคืนนั้นคุณนอนฟังเสียงมันอย่างสบายใจ',
        effects: { money: -15000, happiness: 2 }
      },
      {
        id: 'patch_it',
        label: 'ปะเฉพาะจุดไปก่อน',
        resultText: 'รอยรั่วหยุดไปหนึ่งฤดู แล้วย้ายไปโผล่ตรงห้องนั่งเล่นแทน กะละมังใบที่สามเข้าประจำการ',
        effects: { money: -2000, happiness: -3 }
      }
    ]
  },
  {
    id: 'random_car_breakdown',
    title: 'ควันขาวบนไหล่ทาง',
    description: 'รถของคุณส่งเสียงแปลก ๆ มาสักพัก วันนี้มันตัดสินใจพักผ่อนถาวรกลางถนน ช่างเสนอสองทาง: ยกเครื่องใหม่ หรือซ่อมแบบประคอง',
    minAge: 21,
    maxAge: 80,
    weight: 6,
    tags: ['random', 'money'],
    condition: player => player.assets.includes('car'),
    choices: [
      {
        id: 'engine_overhaul',
        label: 'ยกเครื่องใหม่ให้จบ',
        resultText: 'รถกลับมาเงียบและนุ่มเหมือนวันแรกที่ถอยออกมา กระเป๋าคุณเบาลงแต่ใจไม่ต้องคอยลุ้นทุกครั้งที่ติดเครื่อง',
        effects: { money: -12000, happiness: 1 }
      },
      {
        id: 'quick_fix',
        label: 'ซ่อมประคองไปก่อน',
        resultText: 'รถวิ่งได้อีกครั้งพร้อมเสียงเดิมที่เบาลงนิดหน่อย คุณกับช่างเริ่มสนิทกันเพราะเจอกันบ่อยกว่าญาติ',
        effects: { money: -3000, happiness: -2 }
      }
    ]
  },
  {
    id: 'random_stray_cat',
    title: 'เสียงเหมียวหน้าประตู',
    description: 'แมวส้มตัวหนึ่งมานั่งหน้าประตูบ้านคุณสามเช้าติด วันนี้มันเอาหัวถูขาคุณแล้วเดินเข้าบ้านเหมือนเป็นเจ้าของมาแต่ชาติก่อน',
    minAge: 18,
    maxAge: 85,
    weight: 5,
    tags: ['random', 'family'],
    condition: player => !player.assets.includes('pet'),
    choices: [
      {
        id: 'keep_the_cat',
        label: 'ยอมแพ้ให้เจ้าส้ม รับเลี้ยงมัน',
        resultText: 'คุณกลายเป็นทาสแมวเต็มตัวภายในสัปดาห์เดียว ค่าอาหารกับทรายแมวเพิ่มเข้ามาในบัญชีรายจ่าย แลกกับเสียงครางเบา ๆ ทุกเย็น',
        effects: { assets: { pet: true }, money: -500, happiness: 4 }
      },
      {
        id: 'find_it_a_home',
        label: 'หาบ้านใหม่ให้มัน',
        resultText: 'เพื่อนร่วมงานรับเจ้าส้มไปเลี้ยง มันมีชีวิตที่ดีและคุณได้ดูรูปมันทุกสัปดาห์ พร้อมความรู้สึกแปลก ๆ ทุกครั้งที่เดินผ่านหน้าประตู',
        effects: { happiness: -1, intelligence: 1 }
      }
    ]
  },
  {
    id: 'random_casino_first_taste',
    title: 'โต๊ะไพ่หลังร้านคาราโอเกะ',
    description: 'งานเลี้ยงย้ายวงมาจบที่ห้องหลังร้าน มีโต๊ะไพ่ที่เงินหมุนเร็วจนตาลาย เพื่อนยัดชิปใส่มือคุณ "แค่ขำ ๆ น่า เบิร์นความสนุก"',
    minAge: 20,
    maxAge: 60,
    weight: 5,
    tags: ['random', 'money'],
    condition: player =>
      !hasFlag(player, 'casino_first_done') &&
      !hasFlag(player, 'gambling_itch') &&
      !hasFlag(player, 'gambling_clean'),
    choices: [
      {
        id: 'play_a_hand',
        label: 'ลองสักตาสองตา',
        resultText: 'คุณนั่งลงที่โต๊ะแล้ววางชิปตาแรก',
        effects: {},
        outcomes: [
          {
            weight: 70,
            resultText: 'มือใหม่ดวงเฮง คุณลุกจากโต๊ะพร้อมเงินหนากว่าตอนมานั่ง ระหว่างทางกลับบ้านคุณคิดคำเดียวซ้ำ ๆ ว่า "ง่ายขนาดนี้เลยเหรอ"',
            effects: {
              money: 4000,
              happiness: 6,
              flags: { casino_first_done: true, gambling_itch: true }
            }
          },
          {
            weight: 30,
            resultText: 'ชิปหมดในชั่วโมงเดียว เพื่อนหัวเราะแล้วเลี้ยงข้าวต้มปลอบใจ เจ็บนิดหน่อยแต่จบตรงนั้น',
            effects: {
              money: -2500,
              happiness: -3,
              flags: { casino_first_done: true }
            }
          }
        ]
      },
      {
        id: 'just_watch',
        label: 'ถือแก้วดูอยู่ข้างโต๊ะพอ',
        resultText: 'คุณดูคนที่โต๊ะสลับกันยิ้มและหน้าเสียอยู่สองชั่วโมง แล้วเข้าใจว่าทำไมเจ้าของร้านถึงรวย',
        effects: {
          intelligence: 2,
          happiness: 1,
          flags: { casino_first_done: true }
        }
      }
    ]
  },
  {
    id: 'random_gambling_all_in',
    title: 'ตาเดียวถอนทุนหมด',
    description: 'คุณกลับมาที่โต๊ะเดิมบ่อยขึ้นเรื่อย ๆ คืนนี้เสียมาทั้งคืนจนเหลือเงินก้อนสุดท้าย เจ้ามือมองคุณแล้วยิ้ม "ตาเดียวพี่ อาจถอนหมดก็ได้นะ"',
    minAge: 20,
    maxAge: 65,
    weight: 14,
    tags: ['random', 'money'],
    condition: player => hasFlag(player, 'gambling_itch') && !hasFlag(player, 'gambling_debt'),
    choices: [
      {
        id: 'all_in',
        label: 'เทหมดหน้าตัก',
        resultText: 'คุณดันเงินทั้งกองเข้ากลางโต๊ะ',
        effects: {},
        outcomes: [
          {
            weight: 25,
            resultText: 'ไพ่เปิดมาเข้าทางคุณหมด ทั้งวงเฮลั่น คุณกลับบ้านพร้อมเงินก้อนโตและความเชื่อผิด ๆ ที่อันตรายกว่าเดิมว่า "ดวงเราเหนือกว่าเจ้า"',
            effects: { money: 25000, happiness: 7 }
          },
          {
            weight: 75,
            resultText: 'ไพ่ใบสุดท้ายดับทุกความหวัง เงินเก็บทั้งก้อนละลายในสิบวินาที คุณเดินออกมานั่งริมฟุตบาทจนฟ้าสาง และเริ่มคิดเรื่องหยิบยืม',
            effects: {
              money: -15000,
              happiness: -8,
              flags: { gambling_debt: true }
            }
          }
        ]
      },
      {
        id: 'small_bets_only',
        label: 'แทงเบา ๆ พอหายอยาก',
        resultText: 'คุณเล่นเล็ก ๆ ประคองตัวทั้งคืน เสียค่าสนุกนิดหน่อยแต่ยังเดินออกมาหัวตั้งอยู่ — แค่รู้ตัวว่าเริ่มมานั่งที่โต๊ะนี้บ่อยเกินไปแล้ว',
        effects: { money: -1500, happiness: 2 }
      }
    ]
  },
  {
    id: 'random_loan_shark_knock',
    title: 'เสียงเคาะประตูตอนสองทุ่ม',
    description: 'หนี้พนันพาคุณไปหาเงินกู้นอกระบบ และดอกมันโตเร็วกว่าที่คิด คืนนี้ลูกน้องเจ้าหนี้มายืนพิงรถหน้าบ้าน "พี่เขาให้มาถามว่าจะเอายังไง"',
    minAge: 20,
    maxAge: 65,
    weight: 15,
    tags: ['random', 'money'],
    condition: player => hasFlag(player, 'gambling_debt') && !hasFlag(player, 'loan_shark_done'),
    choices: [
      {
        id: 'double_or_nothing',
        label: 'ขอยืมเพิ่ม ไปแก้มือถอนทุนคืน',
        resultText: 'คุณกลับไปที่โต๊ะพร้อมเงินกู้ก้อนใหม่',
        effects: {},
        outcomes: [
          {
            weight: 20,
            resultText: 'ปาฏิหาริย์มีจริงหนึ่งคืน คุณถอนคืนพอปิดหนี้ได้เกือบหมดแล้วสาบานกับตัวเองว่าจะไม่แตะไพ่อีก มือคุณยังสั่นตอนนับเงินคืนเจ้าหนี้',
            effects: {
              money: 8000,
              happiness: 3,
              flags: { loan_shark_done: true }
            }
          },
          {
            weight: 80,
            resultText: 'หนี้ก้อนใหม่จมหายไปในโต๊ะเดียวกัน ตอนนี้ยอดรวมใหญ่จนต้องขายรถ และเสียงเคาะประตูจะกลับมาอีกทุกต้นเดือน',
            effects: {
              money: -12000,
              health: -4,
              happiness: -8,
              flags: { loan_shark_done: true }
            }
          }
        ]
      },
      {
        id: 'sell_and_settle',
        label: 'ขายของมีค่าปิดหนี้ให้จบ',
        resultText: 'มอเตอร์ไซค์คันแรกในชีวิต นาฬิกาที่พ่อให้ และทีวีในห้อง — หายไปหมดในเสาร์เดียว แต่คุณนอนหลับโดยไม่ต้องเงี่ยหูฟังเสียงรถหน้าบ้านอีก',
        effects: {
          money: -10000,
          happiness: -4,
          intelligence: 3,
          flags: { loan_shark_done: true, gambling_debt: false }
        }
      }
    ]
  },
  {
    id: 'random_family_intervention',
    title: 'ทุกคนนั่งรออยู่ในห้องนั่งเล่น',
    description: 'คุณกลับถึงบ้านแล้วพบว่าไฟเปิดทุกดวง พ่อ แม่ และคนที่คุณรักนั่งเรียงกันบนโซฟา บนโต๊ะมีสลิปโอนเงินที่คุณคิดว่าซ่อนไว้ดีแล้ว "เรารู้หมดแล้ว มาคุยกัน"',
    minAge: 21,
    maxAge: 65,
    weight: 12,
    tags: ['family', 'random'],
    condition: player => hasFlag(player, 'gambling_itch') && !hasFlag(player, 'intervention_done'),
    choices: [
      {
        id: 'break_down_admit',
        label: 'ทรุดลงตรงนั้นแล้วยอมรับทุกอย่าง',
        resultText: 'คืนนั้นทั้งบ้านร้องไห้ด้วยกัน แม่กอดคุณแน่นที่สุดตั้งแต่คุณโตมา พวกเขาช่วยวางแผนใช้หนี้และพาคุณไปกลุ่มบำบัดทุกอาทิตย์',
        effects: {
          happiness: 2,
          relationships: { parents: 10 },
          flags: {
            intervention_done: true,
            gambling_itch: false,
            gambling_debt: false,
            gambling_clean: true
          }
        }
      },
      {
        id: 'deny_and_storm_out',
        label: 'บอกว่าทุกคนคิดมากไปเองแล้วเดินออก',
        resultText: 'ประตูปิดดังกว่าที่ตั้งใจ คุณขับรถวนเมืองสองชั่วโมงแล้วไปจบที่โต๊ะเดิม คืนนี้บ้านหลังนั้นไม่มีใครหลับ',
        effects: {
          happiness: -6,
          relationships: { parents: -10 },
          flags: { intervention_done: true }
        }
      }
    ]
  },
  {
    id: 'random_rock_bottom',
    title: 'ก้นเหว',
    description: 'ตีสี่ หน้าบ่อนปิดแล้ว คุณนั่งอยู่บนขอบฟุตบาทกับกระเป๋าที่ว่างเปล่า โทรศัพท์มีสายที่ไม่ได้รับจากบ้านสิบสี่สาย และคุณเพิ่งนึกได้ว่าพรุ่งนี้วันเกิดแม่',
    minAge: 22,
    maxAge: 65,
    weight: 13,
    tags: ['random', 'health'],
    condition: player =>
      hasFlag(player, 'gambling_itch') &&
      hasFlag(player, 'intervention_done') &&
      !hasFlag(player, 'rock_bottom_done'),
    choices: [
      {
        id: 'call_home',
        label: 'กดโทรกลับบ้านทั้งที่ไม่รู้จะพูดอะไร',
        resultText: 'แม่รับตั้งแต่กริ๊งแรกเหมือนนั่งเฝ้าโทรศัพท์อยู่ "กลับบ้านเถอะลูก" คุณเดินเข้ากลุ่มบำบัดในสัปดาห์นั้นและไม่กลับไปที่โต๊ะอีกเลย',
        effects: {
          happiness: 3,
          relationships: { parents: 12 },
          flags: {
            rock_bottom_done: true,
            gambling_itch: false,
            gambling_debt: false,
            gambling_clean: true
          }
        }
      },
      {
        id: 'sleep_it_off',
        label: 'ปิดโทรศัพท์แล้วบอกตัวเองว่าพรุ่งนี้ค่อยว่ากัน',
        resultText: 'พรุ่งนี้ที่ว่าไม่เคยมาถึง มีแต่โต๊ะเดิม เก้าอี้เดิม และกระเป๋าที่เบาลงเรื่อย ๆ',
        effects: {
          money: -5000,
          health: -5,
          happiness: -7,
          flags: { rock_bottom_done: true }
        }
      }
    ]
  },
  {
    id: 'random_clean_temptation',
    title: 'กลิ่นเดิมที่ลอยกลับมา',
    description: 'สองปีแล้วที่คุณไม่แตะไพ่ วันนี้เพื่อนเก่าจากวงนั้นโผล่มาที่ทำงาน "โต๊ะเปิดใหม่ ใหญ่กว่าเดิม คนเก่า ๆ ถามถึงแกทุกคืน ไปแก้มือหน่อยไหม"',
    minAge: 23,
    maxAge: 70,
    weight: 5,
    tags: ['random'],
    condition: player => hasFlag(player, 'gambling_clean'),
    choices: [
      {
        id: 'stand_firm',
        label: 'เลี้ยงกาแฟเขาหนึ่งแก้วแล้วปฏิเสธ',
        resultText: 'คุณเล่าให้เขาฟังว่าสองปีนี้ได้อะไรคืนมาบ้าง เขาเงียบไปนาน ก่อนถามเบา ๆ ว่า "กลุ่มบำบัดที่ว่า...รับคนเพิ่มไหม"',
        effects: { happiness: 4, intelligence: 2 }
      },
      {
        id: 'one_last_visit',
        label: '"แค่ไปนั่งดูเฉย ๆ" คุณบอกตัวเอง',
        resultText: 'คำโกหกที่คุณรู้ทันทีที่พูดจบ ชิปกองแรกวางลงก่อนเที่ยงคืน และทุกอย่างที่สร้างมาสองปีเริ่มนับถอยหลัง',
        effects: {
          money: -3000,
          happiness: -3,
          flags: { gambling_clean: false, gambling_itch: true }
        }
      }
    ]
  },
  {
    id: 'random_cheap_phones',
    title: 'มือถือราคาเพื่อน',
    description: 'คนรู้จักเปิดกระเป๋าโชว์มือถือรุ่นใหม่แกะกล่องสิบเครื่อง ราคาถูกกว่าห้างครึ่งหนึ่ง "ของหลุดโกดัง ไม่ต้องถามเยอะ รับไปขายต่อกำไรงาม"',
    minAge: 18,
    maxAge: 45,
    weight: 5,
    tags: ['random', 'money'],
    condition: player => !hasFlag(player, 'cheap_phones_done'),
    choices: [
      {
        id: 'resell_them',
        label: 'รับมาขายต่อ กำไรคือกำไร',
        resultText: 'คุณตัดสินใจรับของล็อตนั้นมา',
        effects: {},
        outcomes: [
          {
            weight: 60,
            resultText: 'ขายหมดในสองสัปดาห์ กำไรเหนาะ ๆ โดยไม่มีใครถามที่มา คุณพยายามไม่คิดถึงคำว่า "ของหลุด" มากนัก',
            effects: {
              money: 6000,
              happiness: 2,
              flags: { cheap_phones_done: true, dirty_money: true }
            }
          },
          {
            weight: 40,
            resultText: 'เครื่องที่สามที่ขายไปเป็นของที่ถูกแจ้งหาย ตำรวจตามถึงบ้าน คุณรอดคุกเพราะให้ความร่วมมือ แต่โดนปรับหนักและมีประวัติติดตัว',
            effects: {
              money: -8000,
              happiness: -5,
              flags: { cheap_phones_done: true }
            }
          }
        ]
      },
      {
        id: 'walk_away_deal',
        label: 'ของไม่มีที่มา ไม่เอาดีกว่า',
        resultText: 'สองเดือนต่อมามีข่าวจับเครือข่ายของโจรกรรมโกดัง คุณเลื่อนข่าวผ่านด้วยมือที่ไม่สั่นเลย',
        effects: {
          intelligence: 2,
          happiness: 1,
          flags: { cheap_phones_done: true }
        }
      }
    ]
  },
  {
    id: 'random_ponzi_invite',
    title: 'ดีลลับวงใน',
    description: 'รุ่นพี่ที่ดูรวยขึ้นผิดหูผิดตาชวนคุณเข้า "วงลงทุนปิด" ผลตอบแทนสิบเปอร์เซ็นต์ต่อเดือน ขอแค่ชวนคนต่ออีกสองคน — ทุกอย่างในตัวมันกรีดร้องว่าแชร์ลูกโซ่ แต่ตัวเลขมันหอมเหลือเกิน',
    minAge: 22,
    maxAge: 50,
    weight: 4,
    tags: ['random', 'money'],
    condition: player => !hasFlag(player, 'ponzi_done'),
    choices: [
      {
        id: 'join_scheme',
        label: 'ลงเงินแล้วชวนคนต่อ',
        resultText: 'คุณโอนเงินเข้าวงพร้อมส่งลิงก์ต่อให้เพื่อนสองคน',
        effects: {},
        outcomes: [
          {
            weight: 35,
            resultText: 'คุณถอนตัวออกมาทันก่อนวงแตกสามเดือน กำไรอยู่ในมือ แต่เพื่อนสองคนที่คุณชวนไม่ทัน สายตาพวกเขาตอนเจอกันมันแพงกว่ากำไรที่ได้',
            effects: {
              money: 20000,
              happiness: -4,
              relationships: { friends: -12 },
              flags: { ponzi_done: true, dirty_money: true }
            }
          },
          {
            weight: 65,
            resultText: 'วงแตกและชื่อคุณอยู่ในสายการชวน ศาลชี้ว่าคุณมีส่วนรับผิดในฐานะแม่ข่าย โทษจำคุกสามปี',
            effects: {
              money: -20000,
              happiness: -10,
              prisonYears: 3,
              relationships: { friends: -10, parents: -8 },
              flags: { ponzi_done: true, ex_convict: true }
            }
          }
        ]
      },
      {
        id: 'warn_others',
        label: 'ปฏิเสธแล้วเตือนคนรอบตัว',
        resultText: 'บางคนขอบคุณคุณ บางคนหาว่าคุณอิจฉาที่เขากำลังจะรวย หกเดือนต่อมาวงแตกจริง และกลุ่มไลน์นั้นก็เงียบไปตลอดกาล',
        effects: {
          intelligence: 3,
          happiness: 1,
          relationships: { friends: -3 },
          flags: { ponzi_done: true }
        }
      }
    ]
  },
  {
    id: 'random_mugging',
    title: 'เงามืดในซอยเปลี่ยว',
    description: 'ทางลัดกลับบ้านคืนนี้เงียบผิดปกติ ชายคนหนึ่งก้าวออกมาจากเงาตึกพร้อมของแหลมในมือ "กระเป๋ากับมือถือ เร็ว"',
    minAge: 15,
    maxAge: 70,
    weight: 3,
    tags: ['random', 'health'],
    choices: [
      {
        id: 'hand_it_over',
        label: 'ยื่นให้แล้วถอยออกมา',
        resultText: 'คุณเสียของทั้งหมดแต่เดินออกจากซอยด้วยขาทั้งสองข้าง ตำรวจบอกว่าคุณตัดสินใจถูกแล้ว',
        effects: { money: -4000, happiness: -4 }
      },
      {
        id: 'fight_back',
        label: 'สู้ เพราะเงินเก็บทั้งเดือนอยู่ในนั้น',
        resultText: 'คุณตัดสินใจขัดขืน',
        effects: {},
        outcomes: [
          {
            weight: 40,
            resultText: 'เสียงตะโกนของคุณทำให้ไฟบ้านข้างซอยเปิด คนร้ายเผ่นหนี คุณรอดมาพร้อมของครบและขาที่ยังสั่นอีกสามวัน',
            effects: { happiness: 3, health: -2 }
          },
          {
            weight: 60,
            resultText: 'มันจบเร็วมาก คุณตื่นอีกทีที่โรงพยาบาลพร้อมแผลเย็บและกระเป๋าที่หายไปอยู่ดี',
            effects: { money: -6000, health: -13, happiness: -5 }
          }
        ]
      }
    ]
  },
  {
    id: 'random_rainy_ride',
    title: 'ฝนถล่มตอนตีหนึ่ง',
    description: 'งานเลี้ยงเลิกดึกและฝนตกหนักมาก ตาคุณเริ่มหนักพอ ๆ กับฝน บ้านอยู่อีกสี่สิบกิโล ปั๊มข้างหน้ามีที่ให้งีบ',
    minAge: 18,
    maxAge: 65,
    weight: 4,
    tags: ['random', 'health'],
    choices: [
      {
        id: 'push_through',
        label: 'ฝืนขับต่อ ใกล้ถึงแล้ว',
        resultText: 'คุณบีบพวงมาลัยแน่นแล้วขับฝ่าม่านฝน',
        effects: {},
        outcomes: [
          {
            weight: 65,
            resultText: 'คุณถึงบ้านตอนตีสองครึ่งแบบหมดสภาพ อาบน้ำแล้วสลบคาหมอน โชคยังเข้าข้างคนดื้อ',
            effects: { health: -2, happiness: 1 }
          },
          {
            weight: 35,
            resultText: 'วูบเดียวเท่านั้น รถไถลลงข้างทางชนเสาไฟ คุณรอดมาด้วยซี่โครงร้าวกับค่าซ่อมที่ทำให้อยากร้องไห้',
            effects: { health: -15, money: -10000, happiness: -6 }
          }
        ]
      },
      {
        id: 'nap_at_station',
        label: 'จอดงีบที่ปั๊มก่อน',
        resultText: 'คุณตื่นตอนตีสี่ด้วยคอเคล็ดนิดหน่อย ฝนหยุดแล้ว ถนนโล่งและคุณถึงบ้านอย่างปลอดภัย',
        effects: { health: -1, happiness: -1, intelligence: 1 }
      }
    ]
  },
  {
    id: 'random_great_flood',
    title: 'น้ำมาไวกว่าข่าว',
    description: 'ประกาศเตือนน้ำท่วมใหญ่มาถึงตอนน้ำเริ่มซึมเข้าปากซอยแล้ว เพื่อนบ้านทยอยขนของขึ้นรถ คุณมีเวลาไม่กี่ชั่วโมง',
    minAge: 22,
    maxAge: 75,
    weight: 2,
    tags: ['random'],
    condition: player => !hasFlag(player, 'great_flood_done'),
    choices: [
      {
        id: 'stay_and_defend',
        label: 'อยู่เฝ้าบ้าน ขนของขึ้นที่สูง',
        resultText: 'สามวันบนชั้นสองกับน้ำที่ไหลอยู่ข้างล่าง คุณรักษาของสำคัญไว้ได้เกือบหมด แลกกับไข้จากการแช่น้ำและวันที่ยาวที่สุดในชีวิต',
        effects: {
          money: -5000,
          health: -7,
          happiness: -2,
          flags: { great_flood_done: true }
        }
      },
      {
        id: 'evacuate_now',
        label: 'หอบของจำเป็นแล้วอพยพทันที',
        resultText: 'คุณดูข่าวน้ำท่วมซอยตัวเองจากบ้านญาติ กลับมาอีกทีเฟอร์นิเจอร์ชั้นล่างไปหมด แต่ทุกคนในบ้านไม่มีใครเป็นอะไรเลย',
        effects: {
          money: -14000,
          happiness: -4,
          intelligence: 2,
          flags: { great_flood_done: true }
        }
      }
    ]
  },
  {
    id: 'random_ex_convict_interview',
    title: 'ช่องว่างในประวัติ',
    description: 'การสัมภาษณ์งานดำเนินไปด้วยดี จนผู้สัมภาษณ์เลื่อนดูเรซูเม่แล้วหยุดตรงช่วงปีที่หายไป "ช่วงนี้คุณทำอะไรอยู่ครับ"',
    minAge: 22,
    maxAge: 55,
    weight: 12,
    tags: ['random', 'career'],
    condition: player => hasFlag(player, 'ex_convict') && !hasFlag(player, 'convict_interview_done'),
    choices: [
      {
        id: 'tell_truth',
        label: 'บอกความจริงทั้งหมด',
        resultText: 'ห้องเงียบไปพักหนึ่ง ผู้สัมภาษณ์มองหน้าคุณแล้วพูดว่า "ขอบคุณที่ไม่โกหก คนกล้าพูดแบบนี้หายาก" คุณได้โอกาสครั้งที่สองพร้อมเงินเดือนเริ่มต้นที่ต่ำกว่าเดิม',
        effects: {
          money: 5000,
          happiness: 4,
          flags: { convict_interview_done: true }
        }
      },
      {
        id: 'cover_the_gap',
        label: 'บอกว่าไปช่วยธุรกิจที่บ้าน',
        resultText: 'คุณได้งานทันที แต่สามเดือนต่อมาฝ่ายบุคคลตรวจประวัติย้อนหลังเจอ คุณถูกเชิญออกแบบเงียบ ๆ พร้อมกระเป๋ากล่องเดียว',
        effects: {
          money: -2000,
          happiness: -6,
          flags: { convict_interview_done: true }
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
        effects: { money: -300, happiness: 6, health: 3, stress: -8 }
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
