# AI Context

This project is a local-first text-based life simulation game.

It is inspired by the life simulator genre, but all content, names, UI, and event text must be original.

## Current Goal

Create a playable MVP where the player can:

1. Start a new life.
2. Age up one year at a time.
3. Receive a random eligible event.
4. Choose an option.
5. See stats and life log update.
6. Die when health reaches zero or maximum age is exceeded.
7. Restart with a new life.
8. Start with a basic family profile.
9. See a compact life summary after death.

## Architecture Boundaries

- `src/game/engine`: age-up, event selection, choice application, death logic, random helpers.
- `src/game/data`: event content and static game data, including family events.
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

## Invariants

- `age` must be greater than or equal to 0.
- `health`, `happiness`, `intelligence`, and `looks` must stay between 0 and 100.
- `money` can be negative.
- `family` must exist on every loaded player.
- A dead player cannot age up.
- A player with a pending event cannot age up until a choice is selected.
- The UI must not directly mutate player state.
