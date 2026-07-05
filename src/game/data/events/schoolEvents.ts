import type { LifeEvent } from '../../models'
import { hasFlag } from '../../engine/flags'
import { hasTrait } from '../../engine/traits'

export const schoolEvents: LifeEvent[] = [
  {
    id: 'school_sports_tryout',
    title: 'คัดตัวนักกีฬาโรงเรียน',
    description: 'ครูพละเห็นแววความแข็งแรงของคุณ และชวนให้มาคัดตัวเข้าทีมกีฬาของโรงเรียน',
    minAge: 8,
    maxAge: 14,
    weight: 12,
    tags: ['school', 'health'],
    condition: player => hasTrait(player, 'athletic') && !hasFlag(player, 'sports_tryout_done'),
    choices: [
      {
        id: 'join_team',
        label: 'เข้าร่วมทีม',
        resultText: 'คุณติดทีมตั้งแต่รอบแรก ตารางซ้อมแน่นขึ้นแต่คุณรู้สึกมีที่ทางของตัวเอง',
        effects: {
          health: 4,
          happiness: 4,
          intelligence: -2,
          flags: { sports_tryout_done: true, school_athlete: true }
        }
      },
      {
        id: 'skip_tryout',
        label: 'ขอบคุณครู แต่ไม่ไปคัดตัว',
        resultText: 'คุณเก็บเวลาหลังเลิกเรียนไว้กับการบ้านและเรื่องของตัวเอง',
        effects: {
          intelligence: 2,
          happiness: -1,
          flags: { sports_tryout_done: true }
        }
      }
    ]
  },
  {
    id: 'school_band_invite',
    title: 'คำชวนตั้งวงดนตรี',
    description: 'เพื่อนที่รู้ว่าคุณเล่นกีตาร์ได้ ชวนคุณตั้งวงเพื่อขึ้นเวทีงานโรงเรียนปลายปี',
    minAge: 13,
    maxAge: 17,
    weight: 14,
    tags: ['school', 'relationship'],
    condition: player => hasFlag(player, 'music_spark') && !hasFlag(player, 'music_band'),
    choices: [
      {
        id: 'join_band',
        label: 'ตกลง ซ้อมกันทุกเย็น',
        resultText: 'ห้องซ้อมกลายเป็นบ้านหลังที่สอง เกรดคุณหล่นลงแต่คุณมีวงของตัวเองแล้ว',
        effects: {
          happiness: 6,
          intelligence: -4,
          relationships: { friends: 8 },
          flags: { music_band: true }
        }
      },
      {
        id: 'focus_on_school',
        label: 'ปฏิเสธเพื่อโฟกัสการเรียน',
        resultText: 'คุณเลือกหนังสือแทนเวที เสียงกีตาร์ค่อย ๆ เงียบไปจากชีวิตคุณ',
        effects: {
          intelligence: 3,
          happiness: -3,
          flags: { music_spark: false }
        }
      }
    ]
  },
  {
    id: 'school_eternal_rival',
    title: 'ที่หนึ่งมีที่เดียว',
    description: 'ผลสอบติดประกาศหน้าห้อง คะแนนคุณกับเด็กอีกคนเท่ากันเป๊ะ เขาเดินมายื่นมือให้พร้อมรอยยิ้มท้าทาย "เทอมหน้า ฉันจะไม่ยอมเสมอแล้วนะ"',
    minAge: 10,
    maxAge: 16,
    weight: 8,
    tags: ['school', 'relationship'],
    condition: player => player.npcs.rival === undefined && player.intelligence >= 45,
    choices: [
      {
        id: 'accept_rivalry',
        label: 'จับมือแล้วรับคำท้า',
        resultText: 'ตั้งแต่วันนั้นทุกคะแนนสอบกลายเป็นสนามแข่ง คุณไม่ชอบเขาเลย แต่ปฏิเสธไม่ได้ว่าเพราะเขา คุณถึงเก่งขึ้นทุกปี',
        effects: {
          intelligence: 4,
          happiness: -1,
          npcMeet: 'rival'
        }
      },
      {
        id: 'shrug_it_off',
        label: 'ยิ้มแห้ง ๆ แล้วเดินหนี ไม่เอาด้วย',
        resultText: 'คุณไม่อยากแข่งกับใคร ชีวิตสบายดี แค่บางทีตอนเห็นชื่อเขาบนประกาศเกียรติคุณ ใจมันขัด ๆ นิดหน่อย',
        effects: {
          happiness: 2,
          intelligence: -1
        }
      }
    ]
  },
  {
    id: 'school_first_crush',
    title: 'คนที่นั่งข้างหน้าต่าง',
    description: 'มีคนในห้องที่คุณแอบมองมาทั้งเทอม วันนี้เพื่อนดันไปบอกเขาว่าคุณมีอะไรจะพูด ทั้งห้องหันมามองคุณ',
    minAge: 13,
    maxAge: 17,
    weight: 10,
    tags: ['school', 'relationship'],
    condition: player => !hasFlag(player, 'first_crush_done'),
    choices: [
      {
        id: 'confess',
        label: 'สูดหายใจลึกแล้วสารภาพตรงนั้นเลย',
        resultText: 'เขายิ้มเขิน ๆ แล้วบอกว่ารู้มานานแล้ว หลังเลิกเรียนวันนั้นพวกคุณเดินกลับบ้านทางเดียวกัน',
        effects: {
          happiness: 8,
          intelligence: -2,
          flags: { first_crush_done: true, first_love: true }
        }
      },
      {
        id: 'deny_everything',
        label: 'ปฏิเสธเสียงแข็งว่าไม่มีอะไร',
        resultText: 'เสียงฮาจางลง แต่ตอนเขาหันกลับไป คุณเห็นแววตาผิดหวังแวบหนึ่ง แล้วมันตามหลอกหลอนคุณอีกนาน',
        effects: {
          happiness: -4,
          intelligence: 2,
          flags: { first_crush_done: true, first_love_regret: true }
        }
      }
    ]
  },
  {
    id: 'school_bike_gang_invite',
    title: 'เสียงท่อท้ายซอย',
    description: 'รุ่นพี่ที่ซิ่งมอเตอร์ไซค์เก่งที่สุดในละแวกยื่นหมวกกันน็อกให้คุณ "คืนนี้ลองซ้อนดูไหม จะพาไปดูโลกอีกใบ"',
    minAge: 15,
    maxAge: 18,
    weight: 8,
    tags: ['school', 'random'],
    condition: player => !hasFlag(player, 'bike_invite_done'),
    choices: [
      {
        id: 'join_ride',
        label: 'รับหมวกแล้วขึ้นซ้อน',
        resultText: 'ลมปะทะหน้าตอนสองทุ่มบนถนนเลียบคลองคือความรู้สึกที่หนังสือเล่มไหนก็ไม่เคยบอกคุณ',
        effects: {
          happiness: 7,
          intelligence: -2,
          relationships: { parents: -6 },
          flags: { bike_invite_done: true, rider_crew: true }
        }
      },
      {
        id: 'refuse_ride',
        label: 'คืนหมวกแล้วเดินกลับบ้าน',
        resultText: 'สัปดาห์ต่อมามีข่าวรุ่นพี่ล้มเจ็บหนัก คุณมองหมวกกันน็อกใบนั้นในความทรงจำแล้วใจหาย',
        effects: {
          intelligence: 3,
          happiness: -2,
          flags: { bike_invite_done: true }
        }
      }
    ]
  },
  {
    id: 'school_exam_cheat_request',
    title: 'กระดาษโน้ตใต้โต๊ะ',
    description: 'กลางห้องสอบปลายภาค เพื่อนสนิทเขี่ยข้อศอกคุณเบา ๆ แล้วชี้ตาไปที่กระดาษคำตอบของคุณ',
    minAge: 13,
    maxAge: 18,
    weight: 7,
    tags: ['school'],
    choices: [
      {
        id: 'let_copy',
        label: 'เลื่อนกระดาษให้เนียน ๆ',
        resultText: 'เพื่อนรอดตาย แต่ทั้งคาบที่เหลือหัวใจคุณเต้นแรงกว่าตอนวิ่งรอบสนาม',
        effects: { relationships: { friends: 6 }, happiness: -2, intelligence: -1 }
      },
      {
        id: 'refuse_quietly',
        label: 'เบือนกระดาษหนีแล้วก้มหน้าทำต่อ',
        resultText: 'เพื่อนไม่คุยกับคุณไปหลายวัน แต่คุณนอนหลับสบายทุกคืน',
        effects: { intelligence: 2, relationships: { friends: -5 } }
      }
    ]
  },
  {
    id: 'school_science_fair',
    title: 'โครงงานวิทยาศาสตร์ระดับจังหวัด',
    description: 'โครงงานของคุณถูกเลือกไปแข่งระดับจังหวัด แต่รอบชิงดันตรงกับสัปดาห์สอบพอดี',
    minAge: 12,
    maxAge: 17,
    weight: 7,
    tags: ['school'],
    condition: player => player.intelligence >= 55 && !hasFlag(player, 'science_fair_done'),
    choices: [
      {
        id: 'go_all_in',
        label: 'ทุ่มให้โครงงานเต็มตัว',
        resultText: 'คุณคว้ารางวัลรองชนะเลิศมาพร้อมคะแนนสอบที่หล่นฮวบ แต่ใบประกาศใบนั้นแขวนอยู่ข้างเตียงอีกหลายปี',
        effects: {
          intelligence: 5,
          happiness: 5,
          flags: { science_fair_done: true, science_medal: true }
        }
      },
      {
        id: 'withdraw_fair',
        label: 'ถอนตัวไปเตรียมสอบ',
        resultText: 'คะแนนสอบออกมาสวยงาม แต่ตอนเห็นรูปทีมที่ไปแข่งลงหนังสือรุ่น ใจคุณแอบเสียดาย',
        effects: {
          intelligence: 3,
          happiness: -3,
          flags: { science_fair_done: true }
        }
      }
    ]
  },
  {
    id: 'school_teacher_challenge',
    title: 'ครูที่มองเห็นบางอย่างในตัวคุณ',
    description: 'ครูคนหนึ่งเรียกคุณไปคุยหลังคาบ "ครูว่าเธอไปได้ไกลกว่านี้ สนใจลงแข่งตอบปัญหาระดับประเทศไหม"',
    minAge: 12,
    maxAge: 18,
    weight: 6,
    tags: ['school'],
    condition: player => !hasFlag(player, 'teacher_challenge_done'),
    choices: [
      {
        id: 'accept_challenge',
        label: 'รับคำท้าแล้วติวหนักทุกเย็น',
        resultText: 'คุณไม่ชนะ แต่สิ่งที่ครูพูดตอนขากลับยังอยู่กับคุณ "แพ้วันนี้ ไม่ได้แปลว่าเก่งน้อยลง"',
        effects: {
          intelligence: 6,
          health: -2,
          happiness: 2,
          flags: { teacher_challenge_done: true }
        }
      },
      {
        id: 'decline_politely',
        label: 'ขอบคุณครู แต่ขอใช้ชีวิตปกติ',
        resultText: 'คุณมีเวลาให้เพื่อนและเกมเต็มที่ แม้บางคืนจะสงสัยว่าครูเห็นอะไรในตัวคุณ',
        effects: {
          happiness: 3,
          relationships: { friends: 3 },
          flags: { teacher_challenge_done: true }
        }
      }
    ]
  },
  {
    id: 'school_part_time_job',
    title: 'งานพิเศษหลังเลิกเรียน',
    description: 'ร้านสะดวกซื้อใกล้โรงเรียนติดป้ายรับพนักงานพาร์ทไทม์ ค่าแรงพอให้คุณมีเงินเก็บของตัวเองครั้งแรก',
    minAge: 15,
    maxAge: 18,
    weight: 7,
    tags: ['school', 'money'],
    choices: [
      {
        id: 'take_job',
        label: 'สมัครทำหลังเลิกเรียน',
        resultText: 'เงินเดือนแรกในซองทำให้คุณยืนตัวตรงขึ้น แม้ตาจะโรยลงในคาบเช้า',
        effects: { money: 1500, intelligence: -1, health: -2, happiness: 2 }
      },
      {
        id: 'focus_study',
        label: 'เก็บเวลาไว้เรียนกับพัก',
        resultText: 'คุณไม่มีเงินเก็บเหมือนเพื่อนบางคน แต่สมองแล่นทุกคาบเรียน',
        effects: { intelligence: 2, happiness: 1 }
      }
    ]
  },
  {
    id: 'school_sports_final',
    title: 'นัดชิงชนะเลิศกีฬาสี',
    description: 'ทีมของคุณเข้าชิงชนะเลิศครั้งแรกในรอบสิบปี ทั้งโรงเรียนมาเชียร์ แต่ขาคุณเจ็บมาตั้งแต่รอบรอง',
    minAge: 10,
    maxAge: 17,
    weight: 14,
    tags: ['school', 'health'],
    condition: player => hasFlag(player, 'school_athlete') && !hasFlag(player, 'sports_final_done'),
    choices: [
      {
        id: 'play_through_pain',
        label: 'กัดฟันลงเล่นทั้งที่เจ็บ',
        resultText: 'คุณพาทีมคว้าแชมป์ด้วยขาข้างเดียว เสียงทั้งสนามตะโกนชื่อคุณ แต่หมอสั่งพักยาวหลังจบเกม',
        effects: {
          health: -8,
          happiness: 9,
          relationships: { friends: 8 },
          flags: { sports_final_done: true, sports_champion: true }
        }
      },
      {
        id: 'sit_out_final',
        label: 'บอกโค้ชตรง ๆ แล้วนั่งข้างสนาม',
        resultText: 'ทีมแพ้ไปนิดเดียว บางคนโทษคุณ บางคนบอกว่าคุณกล้าหาญที่พูดความจริง ขาคุณหายสนิทในหนึ่งเดือน',
        effects: {
          health: 2,
          happiness: -5,
          relationships: { friends: -4 },
          flags: { sports_final_done: true }
        }
      }
    ]
  },
  {
    id: 'school_graduation_trip',
    title: 'ทริปสุดท้ายก่อนแยกย้าย',
    description: 'เพื่อนทั้งแก๊งวางแผนทริปทะเลก่อนจบ ม.ปลาย ทุกคนไปหมด แต่ค่าทริปไม่ใช่เงินน้อย ๆ',
    minAge: 17,
    maxAge: 18,
    weight: 10,
    tags: ['school', 'relationship', 'money'],
    condition: player => !hasFlag(player, 'grad_trip_done'),
    choices: [
      {
        id: 'join_trip',
        label: 'ควักเงินเก็บไปให้สุด',
        resultText: 'คืนสุดท้ายที่ชายหาด ทุกคนสัญญาว่าจะไม่หายไปจากกัน รูปคืนนั้นกลายเป็นรูปโปรดตลอดกาลของคุณ',
        effects: {
          money: -2000,
          happiness: 8,
          relationships: { friends: 8 },
          flags: { grad_trip_done: true }
        }
      },
      {
        id: 'skip_trip',
        label: 'บอกไปตรง ๆ ว่าขอเก็บเงินไว้เรียนต่อ',
        resultText: 'คุณดูรูปพวกเขาจากหน้าจอ เงินก้อนนั้นยังอยู่ แต่ในรูปหมู่รูปนั้นไม่มีคุณ',
        effects: {
          money: 500,
          happiness: -4,
          intelligence: 1,
          flags: { grad_trip_done: true }
        }
      }
    ]
  },
  {
    id: 'school_exam_pressure',
    title: 'ความกดดันก่อนสอบ',
    description: 'การสอบปลายภาคกำลังใกล้เข้ามา และคุณรู้สึกว่าความกดดันเริ่มสะสม',
    minAge: 12,
    maxAge: 18,
    weight: 12,
    tags: ['school'],
    choices: [
      {
        id: 'study_hard',
        label: 'ตั้งใจอ่านหนังสือ',
        resultText: 'คุณอ่านหนังสืออย่างสม่ำเสมอและรู้สึกพร้อมมากขึ้น',
        effects: { intelligence: 5, happiness: -2 }
      },
      {
        id: 'wing_it',
        label: 'วัดดวงเอา',
        resultText: 'คุณเลี่ยงการอ่านหนังสือและหวังว่าทุกอย่างจะออกมาดี',
        effects: { happiness: 2, intelligence: -3 }
      }
    ]
  },
  {
    id: 'school_group_project',
    title: 'งานกลุ่ม',
    description: 'ชั้นเรียนมอบหมายงานกลุ่มให้คุณทำกับคนที่แทบไม่รู้จัก',
    minAge: 10,
    maxAge: 18,
    weight: 10,
    tags: ['school', 'relationship'],
    choices: [
      {
        id: 'lead_project',
        label: 'เป็นคนนำทีม',
        resultText: 'คุณจัดระบบทีมและได้เรียนรู้วิธีประสานงานกับผู้คน',
        effects: { intelligence: 3, happiness: -1 }
      },
      {
        id: 'do_minimum',
        label: 'ทำเท่าที่จำเป็น',
        resultText: 'คุณเลี่ยงความเครียดได้ แต่เพื่อนร่วมทีมก็สังเกตเห็น',
        effects: { happiness: 1, intelligence: -1 }
      }
    ]
  }
]
