# Content Guide

## Goal

Event content should be original, concise, and replayable.

## Event Shape

Each event should include:

- `id` — unique across all event files, prefixed by file (`child_`, `school_`,
  `career_`, `family_`, `relationship_`, `health_`, `education_`, `random_`)
- `title`
- `description`
- `minAge`
- `maxAge`
- `weight`
- `tags`
- `choices`
- `condition` (optional) — a `(player) => boolean` predicate for flags, traits,
  gender, education, job, money, or relationship requirements

Each choice should include:

- `id` — unique within its event
- `label`
- `resultText`
- `effects` — stats, `money`, `education`, `relationships`, `flags`, `prisonYears`,
  `career`, `partnerStatus`, `npcMeet`, `npcs`, `assets` (add/remove like flags),
  `invest` (buys from cash), `investSellAll`, `conditions` (inflict/cure like flags),
  and `stress` (delta, clamped 0–100)
- `outcomes` (optional) — weighted random results for risky choices

## Named Characters in Content

- Start a romance with `partnerStatus: 'dating'` (engine names the partner and logs it);
  advance with `'engaged'`/`'married'`; end it with `'breakup'` — this clears both the
  profile and the partner number, so post-breakup dating events become eligible again.
- Gate partner content on `player.partnerProfile?.status` (e.g. wedding requires
  'engaged', divorce requires 'married' plus low closeness).
- Create a recurring NPC with `npcMeet: 'childhoodFriend' | 'rival' | 'mentor'` and move
  the bond with `npcs: { rival: -10 }`. Condition follow-ups on
  `player.npcs.rival !== undefined` so the same named person returns decades later.
- Do not put personal names in event text — the engine's log lines carry the names.

## Risky Choices (outcomes)

When a choice should succeed or fail by chance, give it `outcomes`. The engine picks one
by weight and uses that entry's `resultText` and `effects` instead of the choice's own
(which then serve only as a fallback and should still be valid Thai text):

```ts
{
  id: 'all_in',
  label: 'เทหมดหน้าตัก',
  resultText: 'คุณดันเงินทั้งกองเข้ากลางโต๊ะ',
  effects: {},
  outcomes: [
    { weight: 25, resultText: '...ชนะ...', effects: { money: 25000, happiness: 7 } },
    { weight: 75, resultText: '...หมดตัว...', effects: { money: -15000, flags: { gambling_debt: true } } }
  ]
}
```

Guidelines: risky options should usually have negative expected value but a tempting
upside; the safe option should be quietly reasonable. Crime can sentence the player with
`prisonYears` (2–4 years) in a failure outcome — prison skips events, actions, and
education until released. Pair crime with an `ex_convict` flag for stigma follow-ups.

## Flags and Chains

Flags are the memory of a life. Use them for two things:

**1. One-shot guard.** Any event that tells a specific story must not fire twice.
Give it a done-flag, set it in every choice, and require its absence:

```ts
condition: player => !hasFlag(player, 'talent_show_done'),
choices: [
  { ...effects: { ..., flags: { talent_show_done: true } } },
  { ...effects: { ..., flags: { talent_show_done: true } } }
]
```

**2. Chains.** A choice sets a story flag; a later event requires it. Clearing a flag
(`flags: { music_spark: false }`) closes the branch permanently:

```ts
// age 6-10: set music_spark  →  age 13-17: requires music_spark, sets music_band
// age 18-25: requires music_band
condition: player => hasFlag(player, 'music_band') && !hasFlag(player, 'music_gig_done')
```

Chain follow-ups should use weight 12–16 so the payoff reliably arrives once unlocked.
Import `hasFlag` from `../../engine/flags` and `hasTrait` from `../../engine/traits`.

## Weight Bands

- 2–4: rare drama (jackpot, house fire, viral moment) — screenshot moments.
- 3–6: repeatable filler that may fire a few times per life.
- 6–10: common situational events.
- 12–16: chain follow-ups and flag payoffs.

After adding a batch, run the simulation harness and check distinct-per-life,
repeats-per-life, and that no event never fires.

## Tone

Use direct, plain text.

## Language

All player-facing event and action text must be written in Thai.

This includes:

- `title`
- `description`
- choice `label`
- choice `resultText`
- action `label`
- action `description`
- action `resultText`
- life log text

Keep proper nouns, brand names, character names, technical identifiers, and other explicit English names in English.

Good:

```txt
ผู้จัดการถามว่าคุณทำงานเพิ่มชั่วโมงในเดือนนี้ได้ไหม
```

Avoid:

```txt
A totally wacky boss appears with a mega ultra job quest.
```

## Choice Design

Good choices create tradeoffs:

- Study hard: more intelligence, less happiness.
- Work overtime: more money, less health.
- Rest: more health, less money or progress.

Lean exciting. The player should hesitate before picking:

- High-stakes pairs work best: big reward with a real cost (money vs health,
  love vs friendship, glory vs injury) against a safe option that quietly stings.
- Dangerous choices must be survivable but felt — no instant deaths, no free wins.
- Emotional beats (a farewell, a betrayal, a reunion) are as exciting as money.
  Write resultText with a concrete image, not a summary
  (e.g. "แม่ส่งรูปโต๊ะข้าวที่มีเก้าอี้ว่างหนึ่งตัวมาให้ดู").

Use identity to make events personal: condition on traits (`hasTrait`), gender,
education, job, or earlier flags so different lives see different stories.

## Content Safety

Do not copy text, event chains, UI naming, or exact mechanics from a proprietary game.

Use the genre pattern, but keep execution original.
