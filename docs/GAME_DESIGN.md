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

## Age Phases

- 0 to 5: early childhood.
- 6 to 18: school years.
- 18 to 30: early adult life.
- 30 to 55: adult stability and risk.
- 55 and above: aging, retirement, health decline.

## Event Design

A good event should have:

1. A clear situation.
2. At least two meaningful choices.
3. A visible tradeoff.
4. A result that updates the life log.

Avoid choices where one option is obviously always correct.

## MVP Death Rule

The player dies when:

- Health reaches zero or below.
- Age exceeds the maximum natural age.

Later versions may add disease, accidents, risky behavior, or legacy scoring.
