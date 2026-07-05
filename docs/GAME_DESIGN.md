# Game Design

## Design Target

The first version should make the player feel curious about the next year.

The core test is:

```txt
Does the player want to click Age +1 again?
```

## Core Stats

- Health: physical condition.
- Happiness: emotional condition.
- Intelligence: learning and decision quality.
- Looks: appearance and charisma proxy.
- Money: financial position.

Stats except money are clamped from 0 to 100.

## Birth Identity

Every new life starts distinct:

- **Gender** — the player chooses male, female, or random on the New Life flow.
  Default names are picked per gender. Content may condition on `player.gender`
  (e.g. military draft lottery for men).
- **Traits** — 1–2 traits are rolled at birth from six definitions: หัวไว (bright),
  มีเสน่ห์ (charismatic), แข็งแรง (athletic), ขี้โรค (frail), ดวงดี (lucky),
  ดวงซวย (unlucky). Conflicting pairs (athletic↔frail, lucky↔unlucky) never roll
  together. Each trait biases starting stats and multiplies event weights per tag
  (e.g. frail makes health events 1.5× more likely, athletic 0.7×).

Traits are visible in the stats panel and mentioned in the birth log. They are rolled,
not chosen — identity is dealt, goals are picked.

## Life Goals

On the New Life flow (after gender) the player picks 1–3 goals from 8, or rolls
2 random ones. Goals give a target beyond "don't die":

- เรียนจบขั้นสูงสุด (graduate), มีคู่รักที่ผูกพัน (partner ≥ 50), มีเงินเก็บก้อนโต
  (money ≥ 100k), อายุยืนถึง 80, เพื่อนสนิทแน่นแฟ้น (friends ≥ 80), ผูกพันกับครอบครัว
  (parents ≥ 80 at 30+), สุขภาพดีตอนอายุ 60 (health ≥ 70 at 60+), ได้ขึ้นเวทีเป็นนักดนตรี
  (via the music event chain).

Progress latches: once achieved (logged with the age), a goal never un-achieves even if
the stat later drops. The death summary tallies achieved/total — this feeds the Phase 4
end-of-life scoring.

## Memory & Event Chains

Choices can set or clear boolean flags on the player (`effects.flags`). Event and action
`condition` functions read them with `hasFlag`. This turns isolated events into stories:

- A chain is 2–4 events linked by flags across age windows (e.g. เจอกีตาร์ตอนเด็ก →
  ตั้งวงตอนมัธยม → ข้อเสนอเล่นประจำตอนโต).
- Chain follow-ups get high weight (12–16) so they reliably fire once unlocked.
- Every one-shot narrative event guards itself with a done-flag set by all choices.

Current chains include: music, first love, sworn-friend betrayal, midnight racer,
house fire, family secret, plus trait/flag payoffs (school athlete final, old wound).

## Family and Relationships

Each new life starts with a family background, parent names, and zero to two siblings.

Relationship values currently track:

- Parents.
- Friends.
- Partner, when a relationship starts.

Choices may affect relationships as well as core stats and money. Family events should make the player feel rooted in a household before later systems add marriage, children, and legacy.

## Named Characters

On top of the aggregate numbers, key people are named entities:

- **Partner** — `partnerProfile { name, status, metAtAge }` alongside the closeness
  number. Status flows dating → engaged → married (or divorced). Content drives
  transitions with the `partnerStatus` effect; 'breakup' clears both the profile and the
  number. The engine logs milestones with the partner's name in Thai.
- **Recurring NPCs** — three lifelong slots: childhood friend (created by the pact chain,
  wounded by the betrayal chain), rival (school showdown → career rematch → old-age
  truce), mentor (career guide → risky advice → farewell). Created via `npcMeet`,
  adjusted via `npcs` closeness deltas, conditioned on with `player.npcs.<role>`.

Design rule: character content should pay off across decades — the same named person
returning years later is the emotional core of this system.

## Yearly Actions

Before aging up, the player can take a limited number of yearly actions. The current limit is two actions per year.

Current action types:

- Study: improves intelligence with a small happiness cost.
- Enter College: upgrades education after school when requirements are met.
- Graduate program: upgrades education after College when requirements are met.
- Exercise: improves health and happiness.
- Family time: improves happiness and parent relationship.
- Socialize: improves happiness and friendships.
- Extra work: earns money when the player has a job, with health and happiness costs.
- Night out (18–55): fun and friends at a money and health cost.
- Risky invest (20+, needs savings): grows money with stress.
- Make merit: trades money for happiness.
- Extra tutoring (school years): intelligence for money and free time.
- Annual checkup (40+): pays money to protect health.

Actions should create agency without replacing random life events. They should be useful but small enough that aging up and reacting to events remains the main loop.

The menu is organized, not exhaustive:

- Every action has a **category** (การเรียน, สุขภาพ, ครอบครัว, สังคม, การงาน, การเงิน)
  rendered as tabs; only categories with at least one available action appear.
- **Ineligible actions are hidden, never shown disabled** — a child sees a handful of
  buttons, an adult investor sees the finance tab fill up. The menu evolves with the life.
- **Cooldowns** (`cooldownYears`) let stronger actions exist without spam: ตรวจสุขภาพ (1),
  เที่ยวกลางคืน (1), ทริปใหญ่พักผ่อน (3), ซ้อมวงเก่า (2), ลงวิ่งการกุศล (2),
  บวชเรียนระยะสั้น (10). Last-used ages live in `actionLastUsed` on the player.
- **Unlocks** gate actions by age, money, education (รับสอนพิเศษ), gender (บวช),
  trait (ลงวิ่ง — athletic), and story flags (ซ้อมวงเก่า — `music_band`).

## Careers

Five careers, each a ladder of Thai-titled levels with yearly salaries paid on age-up:

- พนักงานออฟฟิศ (18+, school): 12k → 20k → 32k → 50k
- ช่างฝีมือ (16+): 8k → 15k → 24k → 38k
- แพทย์ (24+, graduate, int ≥ 75): 30k → 45k → 65k
- ค้าขาย (18+): 6k → 14k → 30k
- นักดนตรีอาชีพ (20+, requires the `music_performer` flag from the music chain): 9k → 25k → 45k

Rules: apply via yearly actions when unemployed and requirements pass; promotion is a
~35%/year roll once tenure and intelligence gates are met; quitting is a yearly action;
firing comes from event outcomes (e.g. layoffs); a prison sentence strips the job.
The `career_peak` life goal rewards reaching any ladder's top. `job` on the player is a
structured `PlayerJob` (career, level, tenure), never a bare string.

## Health, Disease & Mind

Health is more than a number:

- **Chronic conditions** (ความดันสูง, เบาหวาน, ออฟฟิศซินโดรม, นอนไม่หลับเรื้อรัง,
  ภาวะหมดไฟ) tax health/happiness/money every year until cured. They arrive through
  warning events tied to age and habits — the player can change their lifestyle early
  (cheap but effortful) or gamble on outcomes and risk the diagnosis.
- **Every condition is curable** through a treatment decision event — always costly in
  money, effort, or both. Curing one sets the `condition_cured` flag (achievement
  "ผู้ชนะโรคร้าย", survivor persona).
- **Stress (0–100, visible)** is the mental-health dimension. It drifts yearly: work +2,
  debt +3, working-age unemployment +2, prison +5; pets and close family −1 each.
  Actions relieve it (exercise, merit, nights out, therapy, temple retreat). At ≥ 80
  with a job, the burnout breaking-point event fires: take unpaid leave, quit, or push
  on and acquire the burnout condition.
- Dying of low health while carrying a condition names the death "โรคเรื้อรังรุมเร้า".

## Personal Finance

Money is a lifetime resource, not a counter:

- **Income**: yearly salary from the career ladder, event windfalls, actions.
- **Expenses**: from age 18, a base cost of living (3,000/yr) plus upkeep for each owned
  asset, charged on age-up and shown in the age log line. Money can go negative (debt).
- **Assets**: บ้าน (300k, +2 happiness/yr), รถยนต์ (80k), มอเตอร์ไซค์ (15k), สัตว์เลี้ยง
  (2k) — bought via yearly actions, each with upkeep; events can grant or destroy them.
- **Investing**: stock (−15%..+25%/yr, expected ~+6%) and crypto (−60%..+120%/yr, high
  variance with dramatic log lines). Buy in 5,000 chunks, sell a whole portfolio anytime
  via actions. Market events (crash, meme coin, IPO) hook into the portfolios.
- **Net worth** (cash + portfolios + assets) is the measure used by the wealthy goal,
  the millionaire achievement, and the life score.

## Age Phases

- 0 to 5: early childhood.
- 6 to 18: school years.
- 18 to 30: early adult life.
- 30 to 55: adult stability and risk.
- 55 and above: aging, retirement, health decline.

## Education Progression

Education currently has four levels:

- None.
- School.
- College.
- Graduate.

The player starts with no formal education, enters school at age 6, and reaches the end of school at age 18. Further education is handled through yearly actions:

- Enter College: available after school when intelligence is high enough.
- Graduate program: available after College when intelligence is high enough.

Education should unlock events, careers, and future action options. It should not become a pure stat grind; costs, age windows, and tradeoffs should matter.

## Event Design

A good event should have:

1. A clear situation.
2. At least two meaningful choices.
3. A visible tradeoff.
4. A result that updates the life log.

Avoid choices where one option is obviously always correct.

The content pool (~76 events) is balanced with a simulation harness (200 random lives):
target is a high distinct-events-seen count per life and low repeats. Weight bands:

- 2–4: rare dramatic events (jackpot, house fire, viral clip) — each life gets different ones.
- 3–6: repeatable filler (flu, quiet year, found cash).
- 6–10: common situational events.
- 12–16: chain follow-ups and flag payoffs — near-guaranteed once unlocked.

Stakes tuning: a player who reacts to low health (e.g. exercises) should comfortably
reach old age; fully random play dies around 60. Dangerous choices must be survivable
but felt.

Player-facing event and action text must be Thai. Proper nouns and explicit English names stay in English.

## MVP Death Rule

The player dies when:

- Health reaches zero or below.
- Age exceeds the maximum natural age.

Later versions may add disease, accidents, risky behavior, or legacy scoring.

## Hall of Fame (cross-run memory)

Every finished life is archived as a compact record and browsable from the header at any
time. The hall answers two questions:

- **"ชีวิตที่ผ่านมาแต่ละคนเป็นคนแบบไหน"** — each card shows the life's persona verdict,
  rating/score, final career, partner, goal tally, cause of death, and earned titles.
- **"โดยรวมแล้วคุณเล่นยังไง"** — aggregate stats: lives lived, average and longest age,
  best score, richest life, the persona you become most often, your most common cause of
  death, and unique achievements collected across all runs.

By owner decision the game is single-life with no sharing/export — the hall is a private
trophy shelf, not a social feature.

## Life Summary (End-of-life payoff)

When a player dies, the summary delivers a verdict worth reacting to, in this order:

1. **Cause of death** — named in Thai, derived from how death actually happened
   (สิ้นอายุขัย, ล้มป่วยหนัก, เหตุไม่คาดฝัน, หักโหมเกินไป, เสียชีวิตในเรือนจำ, ...).
2. **Persona** — "what kind of person were they": 7 dimensions (นักคิด, คนของผู้คน,
   นักสร้างตัว, นักเสี่ยงโชค, คนของครอบครัว, นักฝัน, ผู้ผ่านพายุ) are scored from the
   life's stats and flags; the top one becomes a Thai title + paragraph, and a strong
   runner-up blends in ("นักฝันผู้เป็นนักเสี่ยงโชค").
3. **Life score & rating** — weighted score (age, stats, money log-scale, goal ratio,
   achievements, relationships) mapped to 5 Thai tiers from ชีวิตระดับตำนาน down to
   ชีวิตที่ผ่านไปอย่างเงียบงัน. Calibrated so random play centers on the middle tier and
   the legend tier stays rare.
4. **Achievements** — 17 titles earned mostly from chain flags (แชมป์กีฬาสี, ตำนานถนน
   เลียบคลอง, ผู้ลุกขึ้นจากก้นเหว, เงินสีเทา, ...), so different lives die with
   different honors.
5. **Goal tally** and the basic facts (age, money, education, career, family,
   strongest stat).
