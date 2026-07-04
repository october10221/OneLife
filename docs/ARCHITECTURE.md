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

- Render player stats.
- Render current event.
- Render choice buttons.
- Render available yearly action buttons.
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

- `ageUp`: increments age and coordinates yearly updates.
- `educationProgress`: applies age-based education milestones.
- `eventPicker`: filters and picks eligible events.
- `applyChoice`: applies choice effects and appends logs.
- `applyLifeAction`: applies yearly action effects and appends logs.
- `death`: checks and marks death.
- `random`: isolates random utilities.
- Relationship and stat changes are applied through data-driven choice effects.

## Data Layer

Location: `src/game/data`

Responsibilities:

- Event definitions.
- Yearly action definitions.
- Future static data such as jobs, names, school stages, and balancing tables.

Events and actions should stay easy to scan and edit.

Event choices and yearly actions can change core stats, money, education, and relationship values through plain effect objects.

## Model Layer

Location: `src/game/models`

Responsibilities:

- Shared TypeScript contracts.
- Player, family, relationship, event, choice, stats, and log types.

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
Optional: click yearly action
applyLifeAction(player, action)
apply stat, money, education, and relationship effects
save to localStorage
Click Age +1
ageUp(player, allEvents)
apply education milestones
new player state with pending event
UI renders event
click choice
applyChoice(player, event, choice)
apply stat, money, education, and relationship effects
new player state without pending event
save to localStorage
```
