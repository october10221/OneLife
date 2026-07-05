# Architecture

The project uses a simple layered structure.

```txt
UI
Game action handlers
Engine
Data and models
Storage
```

## UI Layer

Location: `src/ui` and `src/app`

Responsibilities:

- Render player stats, traits, and gender.
- Render current event.
- Render choice buttons.
- Render available yearly action buttons.
- Render life goals and their achieved state (`GoalsPanel`).
- Render the new-life setup flow: gender picker, then goal picker (`GoalPickerPanel`).
- Render life log.
- Call game engine functions through event handlers.

The UI should not:

- Pick eligible events.
- Calculate stat effects.
- Apply yearly action effects.
- Decide death.
- Directly mutate player state.

## Engine Layer

Location: `src/game/engine`

Responsibilities:

- `ageUp`: increments age and coordinates yearly updates (education milestones, goal
  progress, death check, event pick).
- `educationProgress`: applies age-based education milestones.
- `eventPicker`: filters eligible events (age window + `condition`) and picks one with
  weight = `(event.weight ?? 1) × trait multiplier`.
- `applyChoice`: applies choice effects, appends logs, updates goal progress.
- `applyLifeAction`: applies yearly action effects, appends logs, updates goal progress.
- `applyEffects`: single place where stat/money/education/relationship/flag effects land.
- `flags`: `hasFlag` helper used by content `condition` functions.
- `traits`: `rollTraits` (1–2 non-conflicting traits at birth), `hasTrait`,
  `getTraitWeightMultiplier` for event weighting.
- `goals`: `rollGoals`, `createPlayerGoals`, `updateGoalProgress` (latches
  `achievedAtAge`, appends Thai log line; idempotent).
- `death`: checks and marks death; settles goal progress one last time before the
  death log entry.
- `random`: isolates random utilities.
- Relationship and stat changes are applied through data-driven choice effects.

## Data Layer

Location: `src/game/data`

Responsibilities:

- Event definitions (`events/` — one file per tag family, merged in `events/index.ts`).
- Yearly action definitions (`actions/`).
- Trait definitions (`traits.ts`): label/description (Thai), stat bias at birth,
  per-tag event weight multipliers, conflict pairs.
- Goal definitions (`goals.ts`): label/description (Thai) and a `check(player)` predicate.
- Future static data such as jobs, names, school stages, and balancing tables.

Events and actions should stay easy to scan and edit.

Event choices and yearly actions can change core stats, money, education, relationship
values, and flags through plain effect objects. Data files may import `hasFlag`/`hasTrait`
from the engine for `condition` functions, but never the other way around for content.

## Model Layer

Location: `src/game/models`

Responsibilities:

- Shared TypeScript contracts.
- Player (including `gender`, `traits`, `flags`, `goals`), family, relationship, event,
  choice, stats, trait, goal, and log types.
- `PlayerGoal` (`{ id, achievedAtAge? }`) is serializable save data; `GoalDefinition`
  holds the non-serializable `check` function and lives in data.

Changing models can affect many files. Keep changes small.

## Storage Layer

Location: `src/storage`

Responsibilities:

- Save game to localStorage.
- Load game from localStorage.
- Clear current save.

Storage should not contain game rules.

## Data Flow

```txt
New Life: pick gender (male/female/random)
pick 1-3 life goals or roll random
createNewLife(name?, gender?, goals?)
roll traits, apply trait stat bias, save to localStorage

Optional: click yearly action
applyLifeAction(player, action)
apply stat, money, education, relationship, and flag effects
update goal progress
save to localStorage

Click Age +1
ageUp(player, allEvents)
apply education milestones, update goal progress
new player state with pending event (weighted by traits, filtered by conditions/flags)
UI renders event
click choice
applyChoice(player, event, choice)
apply stat, money, education, relationship, and flag effects
update goal progress
new player state without pending event
save to localStorage
```
