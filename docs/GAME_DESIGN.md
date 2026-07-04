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

## Family and Relationships

Each new life starts with a family background, parent names, and zero to two siblings.

Relationship values currently track:

- Parents.
- Friends.
- Partner, when a relationship starts.

Choices may affect relationships as well as core stats and money. Family events should make the player feel rooted in a household before later systems add marriage, children, and legacy.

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

Actions should create agency without replacing random life events. They should be useful but small enough that aging up and reacting to events remains the main loop.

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

Player-facing event and action text must be Thai. Proper nouns and explicit English names stay in English.

## MVP Death Rule

The player dies when:

- Health reaches zero or below.
- Age exceeds the maximum natural age.

Later versions may add disease, accidents, risky behavior, or legacy scoring.

## Life Summary

When a player dies, the UI shows a compact life summary with final age, money, education, career, family, and strongest stat.
