# AI Context

This project is a local-first text-based life simulation game.

It is inspired by the life simulator genre, but all content, names, UI, and event text must be original.

## Current Goal

Create a playable life sim where the player can:

1. Start a new life.
2. Age up one year at a time.
3. Receive a random eligible event.
4. Choose an option.
5. See stats and life log update.
6. Die when health reaches zero or maximum age is exceeded.
7. Restart with a new life.
8. Start with a basic family profile.
9. See a compact life summary after death.
10. Take limited yearly actions before aging up.
11. Progress through school milestones and optional higher education.
12. Choose a gender (male/female/random) when starting a new life.
13. Be born with 1–2 rolled traits that bias starting stats and event weights.
14. Pick 1–3 life goals (or roll random ones) whose progress latches and is
    tallied in the death summary.
15. Experience flag-driven event chains where a choice early in life unlocks
    follow-up events decades later.

## Architecture Boundaries

- `src/game/engine`: age-up, education milestones, event selection, choice application, death logic, random helpers.
- `src/game/data`: event and action content plus static game data.
- `src/game/models`: TypeScript types for player, family, relationships, events, choices, stats, and logs.
- `src/ui`: React components and screens.
- `src/storage`: localStorage save/load.
- `src/utils`: small generic helpers.

## Rules for AI Assistants

1. Make the smallest correct change.
2. Do not rewrite unrelated files.
3. Do not move game rules into React components.
4. Do not copy proprietary event text, UI, or branding from existing games.
5. Prefer data-driven events with plain effect objects.
6. Keep player stat values clamped from 0 to 100.
7. Add systems only when repeated logic exists.
8. Keep the MVP local-first unless explicitly asked otherwise.
9. Event text shown to players must always be Thai, while proper nouns and explicit English names stay in English.
10. Use relationship effects in event data instead of hard-coding relationship changes in React components.
11. Yearly action text shown to players must follow the same Thai-language rule as events.
12. Keep yearly action effects data-driven and apply them through the engine.
13. Education changes should use effect objects or education milestone helpers, not React component logic.
14. Life log text shown to players should be Thai while preserving proper nouns in English.
15. Flags are set/cleared only through choice or action `effects.flags` and read through
    `hasFlag` in event/action `condition` functions. Never mutate `player.flags` in UI code.
16. One-shot narrative events must guard themselves with a done-flag set by every choice,
    so they cannot fire twice in one life.
17. Trait and goal behavior is data-driven: definitions live in `src/game/data/traits.ts`
    and `src/game/data/goals.ts`; engine code reads them, UI only displays them.
18. Goal progress is latched only by `updateGoalProgress` in the engine (called on age up,
    after choices/actions, and on death). An achieved goal never becomes unachieved.
19. Random results use weighted `outcomes` on a choice, resolved inside `applyChoice`.
    UI never rolls randomness; saves never hold an unresolved outcome.
20. Prison time comes only from an `effects.prisonYears` value. While `prisonYearsLeft > 0`
    the player still ages (health/happiness decay) but gets no events, no actions, and no
    education milestones.

## Invariants

- `age` must be greater than or equal to 0.
- `health`, `happiness`, `intelligence`, and `looks` must stay between 0 and 100.
- `money` can be negative.
- `family` must exist on every loaded player.
- `flags`, `traits`, `goals`, and `gender` must exist on every loaded player
  (`ensurePlayerDefaults` fills them for old saves: `{}`, `[]`, `[]`, random gender).
- `npcs`, `assets`, `investments`, `conditions`, `stress`, and `actionLastUsed` must
  exist on every loaded player (defaults: `{}`, `[]`, zeroed portfolio, `[]`, `0`, `{}`).
- Every yearly action declares a `category`; the actions panel hides ineligible actions
  and never re-implements eligibility — it calls `isActionEligible`.
- `stress` stays between 0 and 100. Conditions are inflicted and cured only through
  `effects.conditions`.
- `actionsUsedThisYear` resets to 0 after aging up.
- A dead player cannot age up.
- A player with a pending event cannot age up until a choice is selected.
- The UI must not directly mutate player state.
- Event ids are unique across all event files. Choice ids are unique within their event.
- A `PlayerGoal.achievedAtAge`, once set, is never cleared.
