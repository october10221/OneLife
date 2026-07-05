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
  progress, death check, event pick). If the player is imprisoned it runs a prison year
  instead: decrement `prisonYearsLeft`, decay health/happiness, log in Thai, no event.
- `educationProgress`: applies age-based education milestones.
- `eventPicker`: filters eligible events (age window + `condition`) and picks one with
  weight = `(event.weight ?? 1) × trait multiplier`.
- `applyChoice`: resolves a weighted random outcome when the choice has `outcomes`,
  applies the resulting effects, appends logs, updates goal progress.
- `applyLifeAction`: applies yearly action effects, appends logs, updates goal progress,
  and records the action's use in `actionLastUsed`. `isActionEligible` additionally
  enforces per-action cooldowns (`cooldownYears`).
- `applyEffects`: single place where stat/money/education/relationship/flag effects land.
- `flags`: `hasFlag` helper used by content `condition` functions.
- `traits`: `rollTraits` (1–2 non-conflicting traits at birth), `hasTrait`,
  `getTraitWeightMultiplier` for event weighting.
- `goals`: `rollGoals`, `createPlayerGoals`, `updateGoalProgress` (latches
  `achievedAtAge`, appends Thai log line; idempotent).
- `people`: the named-character layer. `resolvePartnerProfile` handles the
  `partnerStatus` effect ('dating' creates a named partner, 'breakup' clears both the
  profile and the `relationships.partner` number, 'engaged'/'married' transition status);
  `resolveNpcs` handles `npcMeet` (creates a named NPC in one of three slots:
  childhoodFriend/rival/mentor) and `npcs` closeness deltas (clamped 0–100);
  `getRelationshipLogEntries` diffs before/after and appends Thai log lines with names.
- `wellness`: `hasCondition`, `getYearlyStressDrift` (job/debt/unemployment raise stress;
  pets and close family lower it), `applyWellnessYear` (yearly condition taxes on
  health/happiness/money + stress drift, clamped 0–100). Prison years add +5 stress in
  the prison branch instead. Effects: `conditions` add/cure (flags pattern), `stress`
  delta — resolved in `applyEffects`.
- `finance`: `getYearlyExpenses` (cost of living from age 18 + asset upkeep),
  `applyFinanceYear` (charges expenses, grants asset happiness, applies randomized
  yearly investment returns — stock −15%..+25%, crypto −60%..+120% with a Thai log line
  on big crypto swings), `getNetWorth` (money + portfolios + asset prices). Skipped
  entirely during prison years. Effects: `assets` add/remove, `invest` buys from cash,
  `investSellAll` liquidates a portfolio back to cash — all resolved in `applyEffects`.
- `careerProgress`: `canApplyForCareer` (age/education/intelligence/flag requirements),
  `applyCareerYear` (pays yearly salary, tracks tenure, rolls promotions with a Thai log),
  `getCareerTitle`/`getYearlySalary`/`isAtCareerPeak`. A `prisonYears` effect strips the
  job inside `applyEffects`.
- `death`: checks and marks death with a named Thai cause (`causeOfDeath`); settles goal
  progress one last time before the death log entry. Causes come from context: old age,
  yearly health decay, the killing event's tags, overwork, or dying in prison.
- `lifeVerdict`: read-only end-of-life evaluation — `getEarnedAchievements`,
  `calculateLifeScore` (score + Thai rating tier), and `getLifePersona` (picks the top of
  7 scored persona dimensions, blending a strong secondary into the title). Computed at
  display time from flags/stats; nothing extra is stored in the save.
- `random`: isolates random utilities.
- Relationship and stat changes are applied through data-driven choice effects.

## Data Layer

Location: `src/game/data`

Responsibilities:

- Event definitions (`events/` — one file per tag family, merged in `events/index.ts`).
- Yearly action definitions (`actions/`).
- Trait definitions (`traits.ts`): label/description (Thai), stat bias at birth,
  per-tag event weight multipliers, conflict pairs.
- Career definitions (`careers.ts`): Thai names, level ladders (title, yearly salary,
  tenure and intelligence gates), and application requirements.
- Asset definitions (`assets.ts`): Thai labels, price, yearly upkeep, yearly happiness.
- Condition definitions (`conditions.ts`): Thai labels and yearly health/happiness/money
  taxes for the five chronic conditions.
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

- Save/load/clear the game across 3 save slots (`SaveSlot = 1 | 2 | 3`). Slot 1 uses the
  legacy key so pre-slot saves load unchanged; the active slot persists in its own key.
- Hall of Fame (`hallOfFame.ts`, own key): load/append `LifeRecord` snapshots of finished
  lives — newest first, deduped by player id, capped at 50. Records are built by
  `createLifeRecord` in the engine; the UI archives one automatically when a life ends.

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
