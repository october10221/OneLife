import type { LifeEvent } from '../../models'
import { hasFlag } from '../../engine/flags'

export const educationEvents: LifeEvent[] = [
  {
    id: 'education_scholarship_abroad',
    title: 'อีเมลที่เปลี่ยนชีวิต',
    description: 'คุณได้รับคัดเลือกทุนแลกเปลี่ยนหนึ่งปีที่ต่างประเทศ เครื่องบินออกในสองเดือน — หนึ่งปีที่ทุกอย่างที่นี่จะเดินต่อโดยไม่มีคุณ',
    minAge: 18,
    maxAge: 24,
    weight: 7,
    tags: ['school', 'random'],
    condition: player =>
      player.education !== 'none' && player.intelligence >= 65 && !hasFlag(player, 'scholarship_done'),
    choices: [
      {
        id: 'fly_out',
        label: 'รับทุนแล้วจัดกระเป๋า',
        resultText: 'ปีนั้นคุณหลงทางในเมืองที่อ่านป้ายไม่ออก ร้องไห้คิดถึงบ้าน และกลับมาเป็นคนที่กว้างกว่าเดิมหนึ่งโลก',
        effects: {
          intelligence: 7,
          happiness: 3,
          relationships: { friends: -5, parents: -3 },
          flags: { scholarship_done: true, studied_abroad: true }
        }
      },
      {
        id: 'stay_home',
        label: 'สละสิทธิ์เพราะยังไม่พร้อมทิ้งทุกอย่าง',
        resultText: 'คุณอยู่ต่อกับคนที่รักและเส้นทางเดิมที่มั่นคง บางคืนคุณเปิดดูเมืองนั้นในแผนที่แล้วปิดลงเงียบ ๆ',
        effects: {
          happiness: -2,
          relationships: { friends: 3, parents: 3 },
          flags: { scholarship_done: true }
        }
      }
    ]
  },
  {
    id: 'education_thesis_disaster',
    title: 'ไฟล์วิจัยหายทั้งก้อน',
    description: 'ฮาร์ดดิสก์ที่เก็บงานวิจัยทั้งปีของคุณพังสนิท ร้านกู้ข้อมูลส่ายหัว เหลือเวลาก่อนกำหนดส่งสี่เดือน',
    minAge: 22,
    maxAge: 45,
    weight: 6,
    tags: ['school'],
    condition: player => player.education === 'graduate' && !hasFlag(player, 'thesis_disaster_done'),
    choices: [
      {
        id: 'rebuild_all',
        label: 'เริ่มใหม่หมดแบบไม่หลับไม่นอน',
        resultText: 'สี่เดือนนรกจบลงด้วยงานที่ดีกว่าฉบับแรกอย่างไม่น่าเชื่อ เพราะรอบนี้คุณรู้แล้วว่าอะไรไม่ต้องทำ',
        effects: {
          intelligence: 6,
          health: -6,
          happiness: -2,
          flags: { thesis_disaster_done: true }
        }
      },
      {
        id: 'request_extension',
        label: 'ยื่นเรื่องขอเลื่อนส่งหนึ่งปี',
        resultText: 'คุณได้เวลาหายใจ แลกกับค่าเทอมเพิ่มอีกหนึ่งปีและคำถามว่า "ยังไม่จบอีกเหรอ" ในทุกวงข้าวญาติ',
        effects: {
          money: -4000,
          happiness: -3,
          intelligence: 2,
          flags: { thesis_disaster_done: true }
        }
      }
    ]
  },
  {
    id: 'education_startup_temptation',
    title: 'เพื่อนร่วมรุ่นกับไอเดียพันล้าน',
    description: 'เพื่อนใน College ชวนคุณทำ startup ควบคู่ไปกับการเรียน "ไอเดียนี้รอไม่ได้ ถ้ารอเรียนจบมีคนทำตัดหน้าแน่"',
    minAge: 18,
    maxAge: 24,
    weight: 6,
    tags: ['school', 'money'],
    condition: player => player.education === 'college',
    choices: [
      {
        id: 'build_startup',
        label: 'ลุยควบสองอย่าง เรียนไปด้วยทำไปด้วย',
        resultText: 'ผลิตภัณฑ์ตัวแรกขายได้จริง เกรดคุณร่วงจริง และคุณได้เรียนรู้ว่าวันหนึ่งมี 24 ชั่วโมงเท่านั้นจริง ๆ',
        effects: { money: 6000, intelligence: -3, health: -4, happiness: 4 }
      },
      {
        id: 'decline_startup',
        label: 'ขอเรียนให้จบก่อน',
        resultText: 'สองปีต่อมา startup นั้นเจ๊งไปเงียบ ๆ เพื่อนบอกว่า "ขอบใจที่ไม่มาเจ๊งด้วยกัน" แล้วหัวเราะทั้งสองคน',
        effects: { intelligence: 3, happiness: 1 }
      }
    ]
  },
  {
    id: 'education_night_school',
    title: 'ห้องเรียนภาคค่ำ',
    description: 'ที่ทำงานเปิดโครงการสนับสนุนให้พนักงานเรียนภาคค่ำ คุณเป็นคนเดียวในแผนกที่ยังไม่จบขั้นสูง ใบสมัครอยู่ตรงหน้า',
    minAge: 25,
    maxAge: 45,
    weight: 5,
    tags: ['school'],
    condition: player => player.education === 'school' && player.job !== undefined,
    choices: [
      {
        id: 'enroll_night',
        label: 'สมัครเรียนหลังเลิกงาน',
        resultText: 'สามคืนต่อสัปดาห์ในห้องเรียนที่คุณแก่สุดในห้อง แต่ตอนเพื่อนร่วมชั้นเรียกคุณว่า "พี่คนเก่ง" มันหายเหนื่อยแปลก ๆ',
        effects: { intelligence: 5, health: -3, money: -1500, happiness: 2 }
      },
      {
        id: 'skip_enrollment',
        label: 'ประสบการณ์ก็สอนได้เหมือนกัน',
        resultText: 'คุณเลือกเก็บแรงกับเวลาไว้ งานยังไปได้ดีด้วยฝีมือล้วน ๆ แม้เพดานบางอย่างจะเริ่มมองเห็นราง ๆ',
        effects: { happiness: 1, health: 1 }
      }
    ]
  },
  {
    id: 'education_college_study_group',
    title: 'กลุ่มติวใน College',
    description: 'เพื่อนร่วมชั้นชวนคุณเข้ากลุ่มติวสำหรับวิชาที่ยากเป็นพิเศษ',
    minAge: 18,
    maxAge: 35,
    weight: 8,
    tags: ['school', 'relationship'],
    condition: player => player.education === 'college',
    choices: [
      {
        id: 'join_group',
        label: 'เข้าร่วมกลุ่มติว',
        resultText: 'คุณได้แลกเปลี่ยนความรู้กับเพื่อนและเข้าใจบทเรียนมากขึ้น',
        effects: { intelligence: 4, happiness: 1, relationships: { friends: 3 } }
      },
      {
        id: 'study_alone',
        label: 'อ่านเองคนเดียว',
        resultText: 'คุณควบคุมเวลาของตัวเองได้ดี แต่พลาดโอกาสรู้จักเพื่อนใหม่',
        effects: { intelligence: 2, happiness: -1 }
      }
    ]
  },
  {
    id: 'education_graduate_deadline',
    title: 'กำหนดส่งงานวิจัย',
    description: 'งานสำคัญใน Graduate program ใกล้ถึงกำหนดส่ง และคุณต้องตัดสินใจว่าจะจัดการอย่างไร',
    minAge: 22,
    maxAge: 45,
    weight: 7,
    tags: ['school'],
    condition: player => player.education === 'graduate',
    choices: [
      {
        id: 'focus_deeply',
        label: 'ทุ่มสมาธิเต็มที่',
        resultText: 'คุณทำงานออกมาได้ดีมาก แต่แทบไม่มีเวลาพัก',
        effects: { intelligence: 5, health: -2, happiness: -2 }
      },
      {
        id: 'keep_balance',
        label: 'รักษาสมดุลชีวิต',
        resultText: 'คุณส่งงานที่ดีพอและยังเหลือแรงดูแลตัวเอง',
        effects: { intelligence: 2, health: 1, happiness: 1 }
      }
    ]
  }
]
