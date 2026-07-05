import type { LifeEvent } from '../../models'
import { hasFlag } from '../../engine/flags'

export const healthEvents: LifeEvent[] = [
  {
    id: 'health_midnight_race',
    title: 'นัดใหญ่ถนนเลียบคลอง',
    description: 'แก๊งเก่าส่งข่าวว่าคืนนี้มีนัดวัดกันครั้งสุดท้ายก่อนต่างคนต่างไป เดิมพันกองกลางก้อนไม่เล็ก ทุกคนรอดูว่าคุณจะมาไหม',
    minAge: 19,
    maxAge: 28,
    weight: 12,
    tags: ['health', 'random'],
    condition: player => hasFlag(player, 'rider_crew') && !hasFlag(player, 'midnight_race_done'),
    choices: [
      {
        id: 'race_one_last_time',
        label: 'บิดครั้งสุดท้ายให้จบสวย',
        resultText: 'คุณเข้าเส้นชัยเป็นคันแรกพร้อมแผลครูดยาวจากตอนเกือบล้มโค้งสุดท้าย เงินเดิมพันกับตำนานเล็ก ๆ เป็นของคุณ',
        effects: {
          money: 6000,
          happiness: 7,
          health: -12,
          flags: { midnight_race_done: true, race_legend: true }
        }
      },
      {
        id: 'hang_up_helmet',
        label: 'ไปดูแต่แขวนหมวกไม่ลงแข่ง',
        resultText: 'คุณยืนดูเพื่อนบิดจากข้างทางแล้วรู้สึกทั้งโล่งทั้งหวิว บทหนึ่งของชีวิตปิดลงตรงนั้นเอง',
        effects: {
          happiness: -2,
          intelligence: 3,
          flags: { midnight_race_done: true }
        }
      }
    ]
  },
  {
    id: 'health_old_wound_returns',
    title: 'แผลเก่าทวงคืน',
    description: 'อาการปวดจากแผลสมัยหนุ่มสาวกลับมาเยือนถี่ขึ้นทุกปี หมอเสนอผ่าตัดใหญ่หนึ่งครั้งจบ หรืออยู่กับมันไปด้วยยาแก้ปวด',
    minAge: 35,
    maxAge: 55,
    weight: 10,
    tags: ['health'],
    condition: player =>
      (hasFlag(player, 'race_legend') || hasFlag(player, 'sports_champion')) &&
      !hasFlag(player, 'old_wound_done'),
    choices: [
      {
        id: 'surgery_now',
        label: 'ผ่าตัดให้จบเรื่อง',
        resultText: 'สองเดือนบนเตียงพักฟื้นแลกกับการตื่นเช้าโดยไม่ต้องคลำหายาอีกต่อไป ร่างกายขอบคุณคุณทุกวันหลังจากนั้น',
        effects: {
          money: -12000,
          health: 10,
          happiness: 2,
          flags: { old_wound_done: true }
        }
      },
      {
        id: 'live_with_it',
        label: 'ทนเอา แค่ปวดเป็นบางวัน',
        resultText: 'วันไหนฝนตั้งเค้าคุณรู้ก่อนกรมอุตุฯ ทุกครั้งที่ปวดคุณได้ย้อนนึกถึงคืนที่ได้แผลนี้มา — ก็คุ้มดีนี่ คุณบอกตัวเอง',
        effects: {
          health: -6,
          happiness: 1,
          flags: { old_wound_done: true }
        }
      }
    ]
  },
  {
    id: 'health_epidemic_wave',
    title: 'ไข้ระบาดทั้งเมือง',
    description: 'โรคระบาดตามฤดูกาลปีนี้หนักผิดปกติ โรงเรียนและออฟฟิศทยอยปิด ข่าวเตือนให้เลี่ยงที่คนแน่น แต่ชีวิตคุณยังต้องเดินต่อ',
    minAge: 15,
    maxAge: 90,
    weight: 4,
    tags: ['health', 'random'],
    choices: [
      {
        id: 'strict_quarantine',
        label: 'เก็บตัวเคร่งครัดจนกว่าจะซา',
        resultText: 'หนึ่งเดือนแห่งความเหงาผ่านไป คุณรอดมาแบบไม่มีไข้สักวัน แม้จะเริ่มคุยกับต้นไม้ในห้องเป็นเรื่องปกติ',
        effects: { happiness: -4, health: 2, intelligence: 1 }
      },
      {
        id: 'live_normally',
        label: 'ใช้ชีวิตปกติ ระวังเท่าที่ไหว',
        resultText: 'คุณล้มหมอนไปหนึ่งสัปดาห์เต็มพร้อมไข้สูงจนเพ้อ แต่อย่างน้อยก็ไม่พลาดงานเลี้ยงรุ่นที่ทุกคนพูดถึงอีกสิบปี',
        effects: { health: -8, happiness: 3 }
      }
    ]
  },
  {
    id: 'health_suspicious_lump',
    title: 'ผลตรวจที่ต้องตรวจซ้ำ',
    description: 'ผลตรวจสุขภาพประจำปีพบก้อนเนื้อที่ต้องตรวจเพิ่ม หมอบอกว่าส่วนใหญ่ไม่อันตราย แต่ควรรีบผ่าออกเพื่อความชัวร์',
    minAge: 40,
    maxAge: 75,
    weight: 5,
    tags: ['health'],
    condition: player => !hasFlag(player, 'lump_scare_done'),
    choices: [
      {
        id: 'operate_fast',
        label: 'นัดผ่าเร็วที่สุดที่คิวว่าง',
        resultText: 'ผลชิ้นเนื้อออกมาไม่ร้ายแรง คุณเสียเงินก้อนหนึ่งกับรอยแผลเล็ก ๆ แลกกับการได้นอนหลับสนิททุกคืนที่เหลือ',
        effects: {
          money: -10000,
          health: 4,
          happiness: 2,
          flags: { lump_scare_done: true }
        }
      },
      {
        id: 'wait_and_see',
        label: 'ขอติดตามอาการไปก่อน',
        resultText: 'หกเดือนแห่งการเลื่อนนัดและปลอบตัวเองว่าไม่เป็นไร ก้อนนั้นไม่โต แต่ความกังวลโตขึ้นทุกครั้งที่นอนไม่หลับ',
        effects: {
          health: -4,
          happiness: -4,
          flags: { lump_scare_done: true }
        }
      }
    ]
  },
  {
    id: 'health_street_food_gamble',
    title: 'หมูปิ้งเจ้าดัง',
    description: 'ร้านหมูปิ้งข้างทางที่คิวยาวที่สุดในซอยวันนี้มีกลิ่นแปลก ๆ นิดหน่อย แต่คุณหิวมากและคิวก็ถึงคุณแล้ว',
    minAge: 10,
    maxAge: 80,
    weight: 5,
    tags: ['health', 'random'],
    choices: [
      {
        id: 'eat_anyway',
        label: 'ซื้อสิบไม้ กลิ่นแค่นี้เรื่องจิ๊บ ๆ',
        resultText: 'คืนนั้นคุณได้ทำความรู้จักกับห้องน้ำบ้านตัวเองในมุมที่ไม่เคยรู้จักมาก่อน',
        effects: { health: -6, happiness: -2, money: -500 }
      },
      {
        id: 'walk_past',
        label: 'ถอยดีกว่า ท้องเราสำคัญ',
        resultText: 'วันรุ่งขึ้นครึ่งซอยลางานพร้อมกัน คุณเดินผ่านร้านที่ปิดชั่วคราวไปพร้อมรอยยิ้มผู้ชนะ',
        effects: { intelligence: 2, happiness: 1 }
      }
    ]
  },
  {
    id: 'health_marathon_dare',
    title: 'คำท้าวิ่งมาราธอน',
    description: 'เพื่อนสมัครวิ่งมาราธอนแล้วกดสมัครเผื่อคุณไว้ด้วยโดยไม่ถาม "อีกสี่เดือนเจอกันที่เส้นสตาร์ท ไม่มาถือว่าแพ้"',
    minAge: 20,
    maxAge: 55,
    weight: 5,
    tags: ['health'],
    condition: player => player.health >= 50,
    choices: [
      {
        id: 'train_serious',
        label: 'ซ้อมจริงจังสี่เดือนเต็ม',
        resultText: 'คุณเข้าเส้นชัยช้ากว่าเพื่อนยี่สิบนาทีแต่เร็วกว่าตัวเองเมื่อสี่เดือนก่อนหลายปีแสง เหรียญนั้นแขวนอยู่ที่โต๊ะทำงานจนทุกวันนี้',
        effects: { health: 7, happiness: 4, money: -800 }
      },
      {
        id: 'wing_the_race',
        label: 'ไปวันจริงเลย ร่างกายเราไหว',
        resultText: 'คุณเดินตั้งแต่กิโลเมตรที่สิบสอง ขาล็อกตอนสามสิบ และได้บทเรียนราคาแพงพร้อมตะคริวสามวัน',
        effects: { health: -7, happiness: 2 }
      }
    ]
  },
  {
    id: 'health_seasonal_flu',
    title: 'ไข้หวัดตามฤดูกาล',
    description: 'คุณเป็นไข้หวัดและรู้สึกอ่อนแรงอยู่หลายวัน',
    minAge: 5,
    maxAge: 95,
    weight: 3,
    tags: ['health'],
    choices: [
      {
        id: 'rest',
        label: 'พักผ่อนให้หาย',
        resultText: 'คุณดูแลอาการอย่างจริงจังและค่อยๆ ฟื้นตัว',
        effects: { health: -1, happiness: -1 }
      },
      {
        id: 'ignore_it',
        label: 'ไม่สนใจอาการ',
        resultText: 'คุณฝืนตัวเองมากเกินไปและอาการแย่ลง',
        effects: { health: -8, happiness: -3 }
      }
    ]
  },
  {
    id: 'health_start_exercise',
    title: 'นิสัยการออกกำลังกาย',
    description: 'คุณคิดจะเริ่มกิจวัตรออกกำลังกายแบบง่ายๆ',
    minAge: 13,
    maxAge: 80,
    weight: 3,
    tags: ['health'],
    choices: [
      {
        id: 'start_small',
        label: 'เริ่มจากเล็กๆ',
        resultText: 'กิจวัตรง่ายๆ ทำให้คุณรู้สึกมีพลังมากขึ้น',
        effects: { health: 5, happiness: 1 }
      },
      {
        id: 'skip_it',
        label: 'ข้ามไปก่อน',
        resultText: 'คุณตัดสินใจไม่เปลี่ยนกิจวัตรของตัวเอง',
        effects: { happiness: 1 }
      }
    ]
  }
]
