import type { LifeEvent } from '../../models'
import { hasFlag } from '../../engine/flags'
import { hasCondition } from '../../engine/wellness'

export const healthEvents: LifeEvent[] = [
  {
    id: 'health_bp_warning',
    title: 'ตัวเลขบนใบผลตรวจ',
    description: 'หมอวงกลมตัวเลขความดันบนใบผลตรวจสองรอบ "ยังไม่ถึงขั้นเป็นโรค แต่ถ้าใช้ชีวิตแบบเดิมต่อ ปีหน้าเรามาคุยกันเรื่องยา"',
    minAge: 38,
    maxAge: 55,
    weight: 8,
    tags: ['health'],
    condition: player => !hasCondition(player, 'hypertension') && !hasFlag(player, 'bp_warning_done'),
    choices: [
      {
        id: 'change_lifestyle',
        label: 'เปลี่ยนชีวิตจริงจัง ลดเค็มออกกำลัง',
        resultText: 'สามเดือนแรกทรมานที่สุด แต่ตัวเลขรอบถัดไปทำให้หมอยิ้ม และกางเกงเก่าที่ใส่ไม่ได้กลับมาใส่ได้อีกครั้ง',
        effects: {
          health: 3,
          stress: -3,
          happiness: -1,
          flags: { bp_warning_done: true }
        }
      },
      {
        id: 'ignore_warning',
        label: 'แค่เลขบนกระดาษ ชีวิตยังต้องกินต้องเที่ยว',
        resultText: 'คุณใช้ชีวิตแบบเดิมต่อ',
        effects: { flags: { bp_warning_done: true } },
        outcomes: [
          {
            weight: 60,
            resultText: 'ปีถัดมาตัวเลขทะลุเกณฑ์ หมอเขียนคำว่า "ความดันโลหิตสูง" ลงในประวัติ และคุณได้ถุงยาชุดแรกกลับบ้าน',
            effects: {
              conditions: { hypertension: true },
              happiness: -3,
              flags: { bp_warning_done: true }
            }
          },
          {
            weight: 40,
            resultText: 'ร่างกายคุณใจดีกับคุณเกินคาด ตัวเลขทรงตัวมาได้อีกปี หมอส่ายหัวแล้วบอกว่า "ดวงดีไม่ใช่แผนสุขภาพนะ"',
            effects: { flags: { bp_warning_done: true } }
          }
        ]
      }
    ]
  },
  {
    id: 'health_sugar_warning',
    title: 'ของหวานแก้วโปรด',
    description: 'ผลตรวจน้ำตาลในเลือดขึ้นเส้นเหลือง หมอถามถึงชาไข่มุกวันละแก้วกับข้าวเหนียวมะม่วงทุกสุดสัปดาห์ด้วยสีหน้ารู้ทัน',
    minAge: 45,
    maxAge: 70,
    weight: 8,
    tags: ['health'],
    condition: player => !hasCondition(player, 'diabetes') && !hasFlag(player, 'sugar_warning_done'),
    choices: [
      {
        id: 'cut_the_sugar',
        label: 'หักดิบของหวานตั้งแต่วันนี้',
        resultText: 'สัปดาห์แรกคุณฝันถึงชานมไข่มุก แต่พอสามเดือนผ่านไป ระดับน้ำตาลกลับมาปกติและลิ้นคุณเริ่มรู้จักรสหวานจากผลไม้อีกครั้ง',
        effects: {
          health: 2,
          happiness: -2,
          flags: { sugar_warning_done: true }
        }
      },
      {
        id: 'sweet_life',
        label: 'ชีวิตไม่มีของหวานจะเรียกว่าชีวิตได้ไง',
        resultText: 'คุณสั่งแก้วโปรดต่อไป',
        effects: { flags: { sugar_warning_done: true } },
        outcomes: [
          {
            weight: 65,
            resultText: 'ปีถัดมาคำว่า "เบาหวาน" ถูกพิมพ์ลงในใบวินิจฉัย พร้อมตารางยาและรายจ่ายประจำที่จะอยู่กับคุณไปอีกนาน',
            effects: {
              conditions: { diabetes: true },
              happiness: -4,
              flags: { sugar_warning_done: true }
            }
          },
          {
            weight: 35,
            resultText: 'ตัวเลขแกว่งอยู่เส้นเหลืองแต่ยังไม่ข้าม คุณรอดมาอีกปีพร้อมนิสัยเดิมครบถ้วน',
            effects: { flags: { sugar_warning_done: true } }
          }
        ]
      }
    ]
  },
  {
    id: 'health_office_syndrome_onset',
    title: 'อาการชาที่ปลายนิ้ว',
    description: 'ช่วงนี้คอกับหลังของคุณตึงตลอดเวลา บางวันปลายนิ้วชาจนพิมพ์งานผิด เพื่อนร่วมงานบอกว่านี่คือสัญญาณคลาสสิกของออฟฟิศซินโดรม',
    minAge: 28,
    maxAge: 55,
    weight: 8,
    tags: ['health', 'career'],
    condition: player =>
      player.job !== undefined && !hasCondition(player, 'back_pain') && !hasFlag(player, 'office_syndrome_done'),
    choices: [
      {
        id: 'fix_workspace',
        label: 'ลงทุนเก้าอี้ดี ๆ และลุกยืดเส้นทุกชั่วโมง',
        resultText: 'เก้าอี้ราคาเท่าเงินเดือนครึ่งเดือนกับนาฬิกาปลุกยืดเส้น กลายเป็นการลงทุนที่หลังของคุณขอบคุณไปอีกยี่สิบปี',
        effects: {
          money: -6000,
          health: 2,
          flags: { office_syndrome_done: true }
        }
      },
      {
        id: 'push_through_pain',
        label: 'งานเยอะ ไว้หายเองแหละ',
        resultText: 'คุณนวดคอสองทีแล้วก้มหน้าทำงานต่อ',
        effects: { flags: { office_syndrome_done: true } },
        outcomes: [
          {
            weight: 70,
            resultText: 'หกเดือนต่อมาคุณตื่นมาพร้อมคอที่หันไม่ได้ หมอกายภาพดูฟิล์มแล้วบอกว่า "อยู่กันยาวนะครับเคสนี้"',
            effects: {
              conditions: { back_pain: true },
              happiness: -3,
              flags: { office_syndrome_done: true }
            }
          },
          {
            weight: 30,
            resultText: 'อาการทุเลาไปเองอย่างน่าประหลาด ร่างกายวัยนี้ยังพอมีน้ำใจให้คุณอยู่บ้าง',
            effects: { flags: { office_syndrome_done: true } }
          }
        ]
      }
    ]
  },
  {
    id: 'health_sleepless_nights',
    title: 'ตีสามอีกแล้ว',
    description: 'คุณจ้องเพดานมาสามชั่วโมง สมองเปิดเรื่องงาน เรื่องเงิน เรื่องทุกอย่างวนไปเหมือนไม่มีปุ่มปิด นี่คือคืนที่สี่ติดต่อกัน',
    minAge: 25,
    maxAge: 60,
    weight: 10,
    tags: ['health'],
    condition: player =>
      player.stress >= 50 && !hasCondition(player, 'insomnia') && !hasFlag(player, 'sleepless_done'),
    choices: [
      {
        id: 'fix_sleep_habits',
        label: 'จัดระเบียบชีวิตใหม่ งดจอก่อนนอน',
        resultText: 'สองสัปดาห์ของวินัยเหล็กแลกกับการได้หลับก่อนเที่ยงคืนอีกครั้ง ความคิดในหัวเริ่มมีปุ่มหรี่เสียง',
        effects: {
          stress: -8,
          health: 1,
          flags: { sleepless_done: true }
        }
      },
      {
        id: 'coffee_and_grind',
        label: 'กาแฟแก้วที่สามช่วยได้เสมอ',
        resultText: 'คุณสู้ความง่วงด้วยคาเฟอีนและสู้ความตื่นด้วยความเหนื่อย วงจรนี้หมุนแน่นขึ้นเรื่อย ๆ จนกลายเป็นเรื่องปกติที่ไม่ปกติ',
        effects: {
          conditions: { insomnia: true },
          intelligence: 1,
          flags: { sleepless_done: true }
        }
      }
    ]
  },
  {
    id: 'health_burnout_breaking_point',
    title: 'เช้าที่ลุกไม่ขึ้น',
    description: 'เช้าวันจันทร์ คุณนั่งอยู่ขอบเตียงพร้อมชุดทำงานครบ แต่ร่างกายไม่ยอมลุก ไม่ใช่ขี้เกียจ ไม่ใช่ป่วยกาย — มันคือความว่างเปล่าที่สะสมมานานจนล้น',
    minAge: 25,
    maxAge: 55,
    weight: 16,
    tags: ['health', 'career'],
    condition: player =>
      player.stress >= 80 && player.job !== undefined && !hasCondition(player, 'burnout'),
    choices: [
      {
        id: 'take_long_leave',
        label: 'ยื่นลาพักยาวไม่รับเงินเดือน',
        resultText: 'สามเดือนของการตื่นสายโดยไม่รู้สึกผิด ปลูกต้นไม้ และนั่งเฉย ๆ โดยไม่มีเดดไลน์ คุณค่อย ๆ ได้ยินเสียงตัวเองอีกครั้ง',
        effects: {
          money: -10000,
          stress: -40,
          happiness: 4
        }
      },
      {
        id: 'quit_everything',
        label: 'ลาออก ชีวิตสำคัญกว่าตำแหน่ง',
        resultText: 'อีเมลลาออกสั้นที่สุดที่คุณเคยเขียน เดินออกจากตึกวันสุดท้ายตัวเบาเหมือนวางกระเป๋าที่แบกมาสิบปี ข้างหน้าไม่มีแผน แต่มีอากาศหายใจ',
        effects: {
          career: 'none',
          stress: -30,
          happiness: 2
        }
      },
      {
        id: 'push_on_empty',
        label: 'ฝืนลุกไปทำงาน ทุกคนก็เหนื่อยเหมือนกันทั้งนั้น',
        resultText: 'คุณลากตัวเองไปออฟฟิศได้อีกหลายเดือน ทำงานด้วยโหมดอัตโนมัติ ยิ้มด้วยกล้ามเนื้อ จนวันหนึ่งความว่างเปล่านั้นกลายเป็นผู้อาศัยถาวร',
        effects: {
          conditions: { burnout: true },
          happiness: -4
        }
      }
    ]
  },
  {
    id: 'health_burnout_recovery',
    title: 'มือที่ยื่นมา',
    description: 'เพื่อนสนิทสังเกตว่าคุณหายไปจากทุกวงสังสรรค์ วันนี้เขามายืนหน้าบ้านพร้อมนามบัตรนักจิตบำบัดที่เคยช่วยเขาไว้ "ลองดูสักครั้ง เพื่อฉันก็ได้"',
    minAge: 25,
    maxAge: 60,
    weight: 14,
    tags: ['health', 'relationship'],
    condition: player => hasCondition(player, 'burnout'),
    choices: [
      {
        id: 'start_therapy',
        label: 'รับนามบัตรแล้วโทรนัดในวันนั้น',
        resultText: 'สิบครั้งของการบำบัดสอนให้คุณรู้ว่าไฟที่มอดไม่ได้แปลว่าดับตลอดกาล วันที่คุณหัวเราะเสียงดังอีกครั้ง เพื่อนคนนั้นน้ำตาซึม',
        effects: {
          money: -8000,
          conditions: { burnout: false },
          stress: -25,
          happiness: 5,
          relationships: { friends: 8 },
          flags: { condition_cured: true }
        }
      },
      {
        id: 'not_ready_yet',
        label: '"ขอบใจ แต่เดี๋ยวมันก็ผ่านไปเอง"',
        resultText: 'เพื่อนไม่เถียง แค่วางนามบัตรไว้บนโต๊ะ มันอยู่ตรงนั้นอีกหลายเดือน และทุกครั้งที่เห็น คุณรู้สึกทั้งรำคาญและอุ่นใจปนกัน',
        effects: {
          happiness: -2
        }
      }
    ]
  },
  {
    id: 'health_hypertension_program',
    title: 'ทางเลือกที่โรงพยาบาล',
    description: 'ความดันของคุณคุมไม่อยู่ด้วยยาอย่างเดียว หมอเสนอโปรแกรมปรับชีวิตเข้มข้นหกเดือน — แพงและเหนื่อย แต่มีโอกาสหลุดจากยาไปเลย',
    minAge: 40,
    maxAge: 75,
    weight: 12,
    tags: ['health'],
    condition: player => hasCondition(player, 'hypertension'),
    choices: [
      {
        id: 'commit_program',
        label: 'เข้าโปรแกรมเต็มตัว',
        resultText: 'หกเดือนของอาหารจืด ตารางวิ่ง และการชั่งน้ำหนักทุกเช้า จบลงด้วยประโยคที่รอมานาน "หยุดยาได้แล้วครับ"',
        effects: {
          money: -12000,
          conditions: { hypertension: false },
          health: 4,
          flags: { condition_cured: true }
        }
      },
      {
        id: 'stay_on_meds',
        label: 'กินยาไปเรื่อย ๆ ก็อยู่ได้',
        resultText: 'ถุงยาประจำเดือนกลายเป็นสมาชิกถาวรของกระเป๋าคุณ มันจัดการอาการได้ แค่ไม่เคยจัดการต้นเหตุ',
        effects: {
          money: -1500,
          happiness: -1
        }
      }
    ]
  },
  {
    id: 'health_diabetes_program',
    title: 'คลาสเรียนของคนน้ำตาลสูง',
    description: 'โรงพยาบาลเปิดโปรแกรมคุมเบาหวานแบบเข้มข้น มีนักโภชนาการประกบตัว หมอบอกว่าเคสระยะนี้ถ้าตั้งใจจริงมีสิทธิ์กลับมาปกติ',
    minAge: 45,
    maxAge: 80,
    weight: 12,
    tags: ['health'],
    condition: player => hasCondition(player, 'diabetes'),
    choices: [
      {
        id: 'full_commitment',
        label: 'ทุ่มเต็มที่ตามโปรแกรม',
        resultText: 'หนึ่งปีของตาชั่งอาหารและรองเท้าวิ่งคู่ใหม่ วันที่ผลเลือดกลับมาเขียวทั้งใบ คุณถ่ายรูปมันเก็บไว้เหมือนใบปริญญา',
        effects: {
          money: -15000,
          conditions: { diabetes: false },
          health: 5,
          happiness: 3,
          flags: { condition_cured: true }
        }
      },
      {
        id: 'manage_loosely',
        label: 'คุมบ้างหลุดบ้างตามประสา',
        resultText: 'บางเดือนดี บางเดือนพัง ตัวเลขแกว่งเหมือนอารมณ์คนคุม โรคยังอยู่และคุณสองคนก็เรียนรู้จะอยู่ด้วยกันแบบระแวง ๆ',
        effects: {
          health: -1,
          happiness: 1
        }
      }
    ]
  },
  {
    id: 'health_physio_course',
    title: 'คอร์สกายภาพสิบครั้ง',
    description: 'อาการออฟฟิศซินโดรมของคุณถึงจุดที่นักกายภาพส่ายหัว เขาเสนอคอร์สรักษาสิบครั้งพร้อมการบ้านยืดเส้นทุกวัน "หายขาดได้ ถ้าคุณทำการบ้านจริง"',
    minAge: 28,
    maxAge: 65,
    weight: 12,
    tags: ['health'],
    condition: player => hasCondition(player, 'back_pain'),
    choices: [
      {
        id: 'complete_course',
        label: 'ลงคอร์สและทำการบ้านครบทุกวัน',
        resultText: 'สิบครั้งของการถูกดัดจนร้อง กับการบ้านที่น่าเบื่อที่สุดในชีวิต แลกกับเช้าวันแรกในรอบหลายปีที่ตื่นมาแล้วไม่ปวดอะไรเลย',
        effects: {
          money: -6000,
          conditions: { back_pain: false },
          health: 3,
          flags: { condition_cured: true }
        }
      },
      {
        id: 'massage_when_bad',
        label: 'ไปนวดเอาเฉพาะตอนอาการหนัก',
        resultText: 'ร้านนวดประจำจำชื่อเล่นคุณได้แล้ว อาการดีขึ้นทีละสองสัปดาห์แล้วกลับมาใหม่ เหมือนเช่าความสบายเป็นรายเดือน',
        effects: {
          money: -1200,
          happiness: 1
        }
      }
    ]
  },
  {
    id: 'health_sleep_clinic',
    title: 'คลินิกความฝัน',
    description: 'หลังนอนไม่หลับเรื้อรังมานาน คุณเจอคลินิกเฉพาะทางด้านการนอน มีโปรแกรมวิเคราะห์และบำบัดครบวงจร ราคาก็ครบวงจรเช่นกัน',
    minAge: 25,
    maxAge: 70,
    weight: 12,
    tags: ['health'],
    condition: player => hasCondition(player, 'insomnia'),
    choices: [
      {
        id: 'sleep_therapy',
        label: 'เข้าโปรแกรมบำบัดการนอน',
        resultText: 'พวกเขาสอนคุณตั้งแต่อุณหภูมิห้องยันวิธีวางความคิดก่อนนอน คืนแรกที่หลับยาวแปดชั่วโมง คุณตื่นมาน้ำตาคลอโดยไม่รู้ตัว',
        effects: {
          money: -7000,
          conditions: { insomnia: false },
          stress: -10,
          health: 2,
          flags: { condition_cured: true }
        }
      },
      {
        id: 'used_to_it',
        label: 'ชินแล้ว ตีสามคือเวลาส่วนตัวของฉัน',
        resultText: 'คุณเปลี่ยนคืนนอนไม่หลับให้เป็นเวลาดูซีรีส์และคิดเรื่องเก่า ๆ มันเกือบจะโรแมนติก ถ้าไม่นับขอบตากับความเบลอตอนบ่าย',
        effects: {
          happiness: 1,
          health: -1
        }
      }
    ]
  },
  {
    id: 'health_first_therapy_visit',
    title: 'ห้องที่มีแค่โซฟากับกล่องทิชชู่',
    description: 'ช่วงนี้ข้างในคุณหนักจนสังเกตได้เอง คุณเปิดหน้าจองคิวนักจิตวิทยาค้างไว้สามวันแล้ว นิ้วลอยอยู่เหนือปุ่มยืนยันนัด',
    minAge: 20,
    maxAge: 60,
    weight: 10,
    tags: ['health'],
    condition: player => player.stress >= 65 && !hasFlag(player, 'first_therapy_done'),
    choices: [
      {
        id: 'book_session',
        label: 'กดยืนยันนัด',
        resultText: 'ห้าสิบนาทีแรกคุณพูดมากกว่าที่พูดกับใครมาทั้งปี ไม่มีเวทมนตร์ ไม่มีคำตัดสิน มีแค่คนที่ฟังจริง ๆ และมันเปลี่ยนอะไรบางอย่าง',
        effects: {
          money: -2500,
          stress: -20,
          happiness: 4,
          flags: { first_therapy_done: true }
        }
      },
      {
        id: 'close_the_tab',
        label: 'ปิดหน้าจอ ยังไม่พร้อมเล่าให้คนแปลกหน้าฟัง',
        resultText: 'คุณบอกตัวเองว่าจัดการเองได้เหมือนทุกครั้ง หน้าจองคิวนั้นยังอยู่ในประวัติเบราว์เซอร์ รอวันที่คุณพร้อมกว่านี้',
        effects: {
          stress: 3,
          flags: { first_therapy_done: true }
        }
      }
    ]
  },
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
