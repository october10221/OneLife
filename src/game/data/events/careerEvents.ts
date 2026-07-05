import type { LifeEvent } from '../../models'
import { hasFlag } from '../../engine/flags'

export const careerEvents: LifeEvent[] = [
  {
    id: 'career_music_gig_offer',
    title: 'ข้อเสนอเล่นดนตรีประจำ',
    description: 'เจ้าของร้านอาหารเห็นคลิปวงเก่าของคุณ และเสนอให้มาเล่นประจำทุกคืนวันศุกร์',
    minAge: 18,
    maxAge: 25,
    weight: 14,
    tags: ['career', 'money'],
    condition: player => hasFlag(player, 'music_band') && !hasFlag(player, 'music_gig_done'),
    choices: [
      {
        id: 'take_gig',
        label: 'รับเล่นทุกคืนวันศุกร์',
        resultText: 'คุณกลับมาจับกีตาร์อีกครั้ง ได้ค่าตัวทุกสัปดาห์ แลกกับการนอนดึกและเสียงแหบ',
        effects: {
          money: 8000,
          happiness: 6,
          health: -3,
          flags: { music_gig_done: true, music_performer: true }
        }
      },
      {
        id: 'decline_gig',
        label: 'ปฏิเสธ ขอเก็บดนตรีไว้เป็นความทรงจำ',
        resultText: 'คุณขอบคุณเขาแล้วปฏิเสธ ใจหนึ่งเสียดาย แต่ชีวิตช่วงนี้ต้องการความแน่นอนมากกว่า',
        effects: {
          happiness: -3,
          intelligence: 2,
          flags: { music_gig_done: true }
        }
      }
    ]
  },
  {
    id: 'career_rival_returns',
    title: 'ชื่อที่คุ้นเคยในห้องประชุม',
    description: 'บริษัทเรียกประชุมทีมประมูลงานใหญ่ แล้วตัวแทนฝั่งคู่แข่งก็เดินเข้ามา — คนเดียวกับที่เคยแย่งที่หนึ่งกับคุณสมัยเรียน เขายิ้มมุมปากแบบเดิมเป๊ะ',
    minAge: 25,
    maxAge: 45,
    weight: 12,
    tags: ['career', 'relationship'],
    condition: player =>
      player.npcs.rival !== undefined && player.job !== undefined && !hasFlag(player, 'rival_showdown_done'),
    choices: [
      {
        id: 'crush_them',
        label: 'ทุ่มทุกอย่างเพื่อชนะให้ได้',
        resultText: 'คุณทำงานหนักที่สุดในรอบหลายปีและคว้างานนั้นมาได้ ตอนเดินสวนกันเขาพยักหน้าให้เบา ๆ — ความเคารพที่ต้องแลกมาด้วยการนอนสี่ชั่วโมง',
        effects: {
          money: 8000,
          intelligence: 3,
          health: -5,
          npcs: { rival: -10 },
          flags: { rival_showdown_done: true }
        }
      },
      {
        id: 'join_forces',
        label: 'เสนอให้สองบริษัทร่วมมือกันแทน',
        resultText: 'ดีลร่วมที่ไม่มีใครคาดคิดกลายเป็นงานที่ดีที่สุดของทั้งคู่ หลังเลิกประชุมเขาชวนไปกินข้าว "รู้ไหม ฉันเก่งขนาดนี้ก็เพราะแข่งกับแกนั่นแหละ"',
        effects: {
          money: 5000,
          happiness: 4,
          npcs: { rival: 25 },
          flags: { rival_showdown_done: true }
        }
      }
    ]
  },
  {
    id: 'career_mentor_appears',
    title: 'คนที่มองเห็นอะไรบางอย่างในตัวคุณ',
    description: 'รุ่นใหญ่ในสายงานที่ใคร ๆ ก็เกรงใจ เรียกคุณไปคุยหลังประชุม "ฝีมือแบบนี้ถ้าไม่มีคนชี้ทางก็เสียของ สนใจให้ฉันช่วยไหม"',
    minAge: 20,
    maxAge: 40,
    weight: 7,
    tags: ['career', 'relationship'],
    condition: player => player.npcs.mentor === undefined && player.job !== undefined,
    choices: [
      {
        id: 'accept_mentor',
        label: 'ยกมือไหว้แล้วขอเป็นลูกศิษย์',
        resultText: 'ทุกบทเรียนของเขาแลกมาด้วยงานที่หนักขึ้น แต่โลกการทำงานที่เคยมืด ๆ เริ่มมีแผนที่นำทาง',
        effects: {
          intelligence: 4,
          health: -1,
          npcMeet: 'mentor',
          npcs: { mentor: 15 }
        }
      },
      {
        id: 'go_it_alone',
        label: 'ขอบคุณ แต่อยากพิสูจน์ด้วยตัวเอง',
        resultText: 'คุณเลือกทางที่ชันกว่าและภูมิใจกับทุกก้าวที่ปีนเอง แม้บางครั้งจะแอบสงสัยว่าทางลัดสายนั้นหน้าตาเป็นยังไง',
        effects: {
          happiness: 2,
          intelligence: 1
        }
      }
    ]
  },
  {
    id: 'career_mentor_gamble',
    title: 'คำแนะนำที่ฟังดูบ้า',
    description: 'ผู้ชี้ทางของคุณโทรมากลางดึก "มีตำแหน่งเปิดในโปรเจกต์ที่ทุกคนบอกว่าเจ๊งแน่ แต่ฉันว่ามันคือโอกาสของแก เชื่อฉันไหม"',
    minAge: 25,
    maxAge: 50,
    weight: 9,
    tags: ['career'],
    condition: player =>
      player.npcs.mentor !== undefined && player.job !== undefined && !hasFlag(player, 'mentor_gamble_done'),
    choices: [
      {
        id: 'trust_mentor',
        label: 'เชื่อเขาแล้วกระโดดลงไป',
        resultText: 'โปรเจกต์ที่ "เจ๊งแน่" กลายเป็นตำนานของบริษัท และชื่อของคุณติดอยู่กับมัน เขาพูดแค่ว่า "ฉันบอกแล้ว" แล้วยิ้ม',
        effects: {
          money: 12000,
          intelligence: 3,
          health: -3,
          npcs: { mentor: 20 },
          flags: { mentor_gamble_done: true }
        }
      },
      {
        id: 'play_it_safe',
        label: 'ขอผ่าน มันเสี่ยงเกินไป',
        resultText: 'โปรเจกต์นั้นรุ่งจริงอย่างที่เขาว่า เขาไม่เคยพูดถึงมันอีกเลย ซึ่งทำให้มันดังอยู่ในหัวคุณกว่าเดิม',
        effects: {
          happiness: -3,
          intelligence: 2,
          npcs: { mentor: -10 },
          flags: { mentor_gamble_done: true }
        }
      }
    ]
  },
  {
    id: 'career_embezzle_temptation',
    title: 'ช่องโหว่ในระบบบัญชี',
    description: 'คุณบังเอิญพบช่องโหว่ในระบบเบิกจ่ายของบริษัท เงินก้อนใหญ่สามารถไหลเข้าบัญชีคุณได้โดยแทบไม่ทิ้งร่องรอย — คำว่า "แทบ" นั่นแหละที่ทำให้มือคุณเย็น',
    minAge: 25,
    maxAge: 50,
    weight: 5,
    tags: ['career', 'money'],
    condition: player => player.job !== undefined && !hasFlag(player, 'embezzle_done'),
    choices: [
      {
        id: 'take_the_money',
        label: 'โยกเงินเข้าบัญชีตัวเอง',
        resultText: 'คุณตัดสินใจเสี่ยงกับช่องโหว่นั้น',
        effects: {},
        outcomes: [
          {
            weight: 55,
            resultText: 'เงินไหลเข้ามาเงียบ ๆ ไม่มีใครตรวจพบ คุณรวยขึ้นพร้อมนิสัยเช็คโทรศัพท์ทุกครั้งที่มีเบอร์แปลกโทรมา',
            effects: {
              money: 30000,
              happiness: -3,
              flags: { embezzle_done: true, dirty_money: true }
            }
          },
          {
            weight: 45,
            resultText: 'ฝ่ายตรวจสอบเจอความผิดปกติในสามเดือน ตำรวจมารอที่ล็อบบี้ตอนเช้าวันจันทร์ ศาลตัดสินจำคุกสองปี',
            effects: {
              money: -15000,
              happiness: -10,
              prisonYears: 2,
              flags: { embezzle_done: true, ex_convict: true }
            }
          }
        ]
      },
      {
        id: 'report_the_hole',
        label: 'รายงานช่องโหว่ให้บริษัทปิด',
        resultText: 'ฝ่ายไอทีอุดช่องโหว่ภายในสัปดาห์นั้น ผู้บริหารส่งซองขอบคุณมาให้พร้อมจดชื่อคุณไว้ในลิสต์คนที่ไว้ใจได้',
        effects: {
          money: 3000,
          happiness: 3,
          intelligence: 2,
          flags: { embezzle_done: true }
        }
      }
    ]
  },
  {
    id: 'career_friend_business_offer',
    title: 'สัญญาใต้ต้นหูกวาง ภาคสอง',
    description: 'เพื่อนรักที่สาบานกันไว้ตั้งแต่เด็กกลับมาพร้อมแผนธุรกิจในมือ "ร้านกาแฟตรงหัวมุมกำลังเซ้ง ลงขันกันคนละครึ่งไหม แกกับฉัน เหมือนเดิม"',
    minAge: 22,
    maxAge: 35,
    weight: 12,
    tags: ['career', 'money', 'relationship'],
    condition: player => hasFlag(player, 'sworn_friend') && !hasFlag(player, 'friend_business_done'),
    choices: [
      {
        id: 'invest_together',
        label: 'ลงขันด้วยเงินเก็บเกือบทั้งหมด',
        resultText: 'พวกคุณเปิดร้านด้วยกันเหมือนตอนเด็กที่สร้างฐานทัพใต้ต้นไม้ แค่คราวนี้เดิมพันคือเงินจริง',
        effects: {
          money: -15000,
          happiness: 5,
          relationships: { friends: 8 },
          npcs: { childhoodFriend: 10 },
          flags: { friend_business_done: true, joint_business: true }
        }
      },
      {
        id: 'decline_softly',
        label: 'บอกว่าขอเชียร์อยู่ห่าง ๆ',
        resultText: 'เพื่อนยิ้มรับแต่ตาไม่ยิ้มด้วย "ไม่เป็นไร เข้าใจ" — ประโยคที่แปลว่าไม่เข้าใจ',
        effects: {
          intelligence: 2,
          relationships: { friends: -8 },
          flags: { friend_business_done: true }
        }
      }
    ]
  },
  {
    id: 'career_business_betrayal',
    title: 'ตัวเลขที่หายไปจากบัญชี',
    description: 'ร้านของพวกคุณไปได้สวย จนวันที่คุณนั่งดูบัญชีตอนดึกแล้วพบว่าเงินหายไปทีละนิดเป็นปี รวมแล้วก้อนใหญ่ และคนเดียวที่มีรหัสเบิกคือเพื่อนรักของคุณ',
    minAge: 25,
    maxAge: 45,
    weight: 14,
    tags: ['career', 'money', 'relationship'],
    condition: player => hasFlag(player, 'joint_business') && !hasFlag(player, 'betrayal_done'),
    choices: [
      {
        id: 'confront_friend',
        label: 'วางบัญชีลงตรงหน้าแล้วถามตรง ๆ',
        resultText: 'เขาร้องไห้สารภาพว่าเอาไปใช้หนี้พนัน คุณได้เงินคืนบางส่วนกับบทเรียนว่าคำสาบานตอนแปดขวบไม่มีลายเซ็นค้ำประกัน',
        effects: {
          money: 20000,
          happiness: -6,
          relationships: { friends: -20 },
          npcs: { childhoodFriend: -40 },
          flags: { betrayal_done: true, business_ended: true }
        }
      },
      {
        id: 'quiet_exit',
        label: 'ขายหุ้นส่วนคืนเงียบ ๆ โดยไม่แฉ',
        resultText: 'คุณออกจากธุรกิจโดยไม่ทำลายเขาต่อหน้าใคร หลายปีต่อมามีซองจดหมายใส่เงินกับคำว่า "ขอโทษ" ส่งมาถึงบ้าน',
        effects: {
          money: 5000,
          happiness: -3,
          intelligence: 3,
          relationships: { friends: -8 },
          flags: { betrayal_done: true, business_ended: true }
        }
      }
    ]
  },
  {
    id: 'career_rival_offer',
    title: 'ซองขาวจากบริษัทคู่แข่ง',
    description: 'บริษัทคู่แข่งเสนอเงินเดือนเกือบสองเท่าให้คุณย้ายไป ที่โต๊ะทำงานเดิม หัวหน้าเพิ่งฝากความหวังโปรเจกต์ใหญ่ปีหน้าไว้กับคุณ',
    minAge: 25,
    maxAge: 50,
    weight: 7,
    tags: ['career', 'money'],
    condition: player => player.job !== undefined,
    choices: [
      {
        id: 'jump_ship',
        label: 'รับข้อเสนอแล้วยื่นใบลาออก',
        resultText: 'เงินเดือนใหม่ทำให้ชีวิตหายใจคล่องขึ้นมาก แม้วันเก็บของออกจากออฟฟิศเดิมจะไม่มีใครมาช่วยยกกล่อง',
        effects: { money: 18000, happiness: 2, relationships: { friends: -5 } }
      },
      {
        id: 'stay_loyal',
        label: 'ปฏิเสธแล้วอยู่สู้กับทีมเดิม',
        resultText: 'หัวหน้ารู้เรื่องเข้าจนได้ และเงินเดือนคุณขยับขึ้นแบบเงียบ ๆ ในเดือนถัดมา พร้อมตำแหน่งในโปรเจกต์ที่ดีที่สุด',
        effects: { money: 4000, happiness: 3, intelligence: 1 }
      }
    ]
  },
  {
    id: 'career_high_stakes_project',
    title: 'โปรเจกต์ที่ไม่มีใครกล้าจับ',
    description: 'บริษัทได้งานใหญ่ที่สุดในรอบปี เดดไลน์โหดจนไม่มีใครยกมืออาสาเป็นหัวหน้าทีม ห้องประชุมเงียบ แล้วทุกสายตาก็หันมาที่คุณ',
    minAge: 25,
    maxAge: 55,
    weight: 7,
    tags: ['career'],
    condition: player => player.job !== undefined,
    choices: [
      {
        id: 'lead_project',
        label: 'ยกมือรับทั้งที่ขาสั่น',
        resultText: 'สามเดือนแห่งกาแฟเย็นชืดและคืนไม่หลับจบลงด้วยเสียงปรบมือทั้งบริษัท โบนัสก้อนพิเศษเข้าบัญชีพร้อมชื่อเสียงที่ตามมา',
        effects: { money: 10000, intelligence: 4, health: -6, happiness: 4 }
      },
      {
        id: 'support_role',
        label: 'ขอเป็นกำลังเสริมอยู่เบื้องหลัง',
        resultText: 'โปรเจกต์รอดมาได้ด้วยแรงหลายคนรวมทั้งคุณ เพียงแต่ชื่อบนสไลด์ปิดงานไม่ใช่ชื่อของคุณ',
        effects: { money: 2000, health: -1, happiness: -1 }
      }
    ]
  },
  {
    id: 'career_layoff_storm',
    title: 'ข่าวลือในลิฟต์',
    description: 'มีคนได้ยินผู้บริหารคุยกันเรื่อง "ปรับโครงสร้างครั้งใหญ่" ทั้งออฟฟิศระส่ำ บางคนเริ่มแอบปริ้นต์เรซูเม่',
    minAge: 28,
    maxAge: 55,
    weight: 6,
    tags: ['career', 'money'],
    condition: player => player.job !== undefined,
    choices: [
      {
        id: 'prepare_exit',
        label: 'อัปเดตเรซูเม่และเริ่มสัมภาษณ์เงียบ ๆ',
        resultText: 'รอบปลดจริงมาถึงแล้วข้ามหัวคุณไป แต่ข้อเสนอสำรองในมือทำให้คุณนั่งประชุมรอบนั้นด้วยใจนิ่งที่สุดในห้อง',
        effects: { intelligence: 3, happiness: -2, money: -500 }
      },
      {
        id: 'trust_the_ship',
        label: 'ทำงานต่อไปตามปกติ ไม่หวั่นไหว',
        resultText: 'คุณเลือกปักหลักกับที่เดิม',
        effects: {},
        outcomes: [
          {
            weight: 70,
            resultText: 'พายุผ่านไปโดยแผนกคุณรอดทั้งทีม ความนิ่งของคุณกลายเป็นที่พูดถึง แม้จะมีบางคืนที่คุณนอนไม่ค่อยหลับ',
            effects: { happiness: 2, health: -2 }
          },
          {
            weight: 30,
            resultText: 'ชื่อคุณอยู่ในรอบปลดจริง กล่องลังกับซองชดเชยบาง ๆ คือสิ่งที่บริษัทตอบแทนความภักดี คุณยืนหน้าตึกที่ทำงานมาหลายปีแล้วหายใจลึกหนึ่งครั้ง',
            effects: { money: 5000, happiness: -7, career: 'none' }
          }
        ]
      }
    ]
  },
  {
    id: 'career_side_hustle',
    title: 'ร้านเล็ก ๆ หลังเลิกงาน',
    description: 'งานอดิเรกของคุณเริ่มมีคนถามซื้อ ถ้าจริงจังกับมันหลังเลิกงานทุกวัน มันอาจกลายเป็นรายได้ทางที่สอง — แลกกับเวลานอน',
    minAge: 22,
    maxAge: 50,
    weight: 6,
    tags: ['career', 'money'],
    choices: [
      {
        id: 'start_hustle',
        label: 'เปิดร้านออนไลน์จริงจัง',
        resultText: 'ออร์เดอร์แรกทำให้คุณกรี๊ดคนเดียวในห้อง รายได้เสริมงอกขึ้นช้า ๆ พร้อมขอบตาที่คล้ำลง',
        effects: { money: 4000, health: -4, happiness: 3 }
      },
      {
        id: 'keep_hobby',
        label: 'เก็บไว้เป็นงานอดิเรกเหมือนเดิม',
        resultText: 'มันยังเป็นมุมเล็ก ๆ ที่คุณรัก ไม่มีเดดไลน์ ไม่มีรีวิวดาวเดียว มีแต่ความสุขเงียบ ๆ',
        effects: { happiness: 3 }
      }
    ]
  },
  {
    id: 'career_stolen_credit',
    title: 'สไลด์ที่ไม่มีชื่อคุณ',
    description: 'ไอเดียที่คุณเสนอในห้องประชุมเล็กเมื่อเดือนก่อน วันนี้หัวหน้ากำลังนำเสนอมันต่อผู้บริหารใหญ่ — ในฐานะไอเดียของเขาเอง',
    minAge: 24,
    maxAge: 50,
    weight: 6,
    tags: ['career'],
    condition: player => player.job !== undefined,
    choices: [
      {
        id: 'speak_up',
        label: 'ยกมือเสริมรายละเอียดที่มีแต่เจ้าของไอเดียถึงรู้',
        resultText: 'คุณอธิบายลึกจนทั้งห้องรู้ว่าใครคือเจ้าของตัวจริง ผู้บริหารจดชื่อคุณไว้ ส่วนหัวหน้าจดชื่อคุณไว้เหมือนกัน — คนละสมุด',
        effects: { intelligence: 2, happiness: 4, money: -1000 }
      },
      {
        id: 'swallow_it',
        label: 'นั่งเงียบแล้วกลืนความรู้สึกลงคอ',
        resultText: 'หัวหน้าได้หน้า คุณได้ซองโบนัส "ขอบคุณที่ช่วยซัพพอร์ต" มันจ่ายค่าอะไรได้หลายอย่าง ยกเว้นความรู้สึกตอนมองกระจก',
        effects: { money: 3000, happiness: -5 }
      }
    ]
  },
  {
    id: 'career_chase_dream',
    title: 'ใบลาออกในลิ้นชัก',
    description: 'คุณเขียนใบลาออกเก็บไว้ในลิ้นชักมาสามเดือน ความฝันที่เลื่อนมาตลอด — ร้านเล็ก ๆ ของตัวเอง — มีตึกแถวปล่อยเช่าพอดี ถ้าไม่ใช่ตอนนี้ แล้วเมื่อไหร่',
    minAge: 25,
    maxAge: 45,
    weight: 5,
    tags: ['career', 'money'],
    condition: player => player.job !== undefined && !hasFlag(player, 'dream_leap_done'),
    choices: [
      {
        id: 'take_the_leap',
        label: 'ยื่นใบลาออกแล้วเซ็นสัญญาเช่า',
        resultText: 'ปีแรกโหดกว่าที่ฝันไว้มาก แต่ทุกเช้าที่เปิดประตูร้านของตัวเอง คุณไม่เคยต้องตั้งนาฬิกาปลุกเลย',
        effects: {
          money: -20000,
          happiness: 8,
          health: -3,
          flags: { dream_leap_done: true, chased_dream: true }
        }
      },
      {
        id: 'keep_dreaming',
        label: 'ปิดลิ้นชักแล้วกลับไปทำงาน',
        resultText: 'ตึกแถวห้องนั้นกลายเป็นร้านของคนอื่นในสามเดือน คุณขับรถผ่านมันทุกเช้าระหว่างไปทำงาน',
        effects: {
          money: 3000,
          happiness: -4,
          flags: { dream_leap_done: true }
        }
      }
    ]
  },
  {
    id: 'career_first_job_offer',
    title: 'ข้อเสนองานแรก',
    description: 'บริษัทเล็กแห่งหนึ่งเสนองานระดับเริ่มต้นให้คุณ',
    minAge: 18,
    maxAge: 30,
    weight: 10,
    tags: ['career', 'money'],
    condition: player => player.job === undefined,
    choices: [
      {
        id: 'accept_offer',
        label: 'รับข้อเสนอ',
        resultText: 'คุณเริ่มงานแรกในตำแหน่งพนักงานทั่วไป และมีรายได้ที่มั่นคง',
        effects: { happiness: 2, career: 'office' }
      },
      {
        id: 'keep_searching',
        label: 'หางานต่อ',
        resultText: 'คุณปฏิเสธข้อเสนอและเปิดทางเลือกอื่นไว้',
        effects: { money: -1000, happiness: -1 }
      }
    ]
  },
  {
    id: 'career_overtime_request',
    title: 'คำขอทำงานล่วงเวลา',
    description: 'ผู้จัดการถามว่าคุณทำงานเพิ่มชั่วโมงในเดือนนี้ได้ไหม',
    minAge: 21,
    maxAge: 65,
    weight: 5,
    tags: ['career', 'money'],
    condition: player => player.job !== undefined,
    choices: [
      {
        id: 'work_overtime',
        label: 'ทำงานล่วงเวลา',
        resultText: 'คุณได้เงินเพิ่ม แต่รู้สึกหมดแรง',
        effects: { money: 2500, health: -3, happiness: -2 }
      },
      {
        id: 'protect_time',
        label: 'รักษาเวลาส่วนตัว',
        resultText: 'คุณเก็บช่วงเย็นไว้ให้ตัวเองและฟื้นพลังกลับมาบ้าง',
        effects: { happiness: 3, health: 1 }
      }
    ]
  }
]
