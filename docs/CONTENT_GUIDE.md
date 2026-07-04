# Content Guide

## Goal

Event content should be original, concise, and replayable.

## Event Shape

Each event should include:

- `id`
- `title`
- `description`
- `minAge`
- `maxAge`
- `weight`
- `tags`
- `choices`

Each choice should include:

- `id`
- `label`
- `resultText`
- `effects`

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

## Content Safety

Do not copy text, event chains, UI naming, or exact mechanics from a proprietary game.

Use the genre pattern, but keep execution original.
