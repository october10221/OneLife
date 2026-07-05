# One Life

A Life Simulation Text-Based RPG built with React, TypeScript, and Vite.

The player ages up year by year, receives life events, chooses actions, changes stats, and builds a life log until death.

The current build includes: birth identity (chosen gender + rolled traits that bias stats
and event odds), player-picked life goals with latched progress, a flag system powering
multi-decade event chains (first love, friend betrayal, midnight racer, family secret,
and more), ~76 Thai-language events across all age phases, 12 yearly actions, a family
profile, relationship effects, education progression, 3 local save slots with migration,
a life summary with goal tally after death, a Hall of Fame archiving every finished
life with cross-run statistics and per-life persona verdicts, and a mobile-friendly UI.

The roadmap in `docs/ROADMAP.md` is fully implemented (4.2 generational play was cut by
design — the game is intentionally single-life).

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Core Loop

```txt
Create life (pick gender, pick 1-3 life goals, traits are rolled)
Take optional yearly actions
Age +1
Pick eligible event (filtered by age/conditions/flags, weighted by traits)
Choose an option
Apply stat, education, relationship, money, and flag effects
Update goal progress
Append life log
Save to localStorage
Repeat until death, then see the life summary and goal tally
```

## Project Boundaries

Game rules belong in `src/game`.

React components belong in `src/ui`.

Save/load belongs in `src/storage`.

Avoid putting event selection, death rules, or stat math inside React components.

## Important Docs

Read these before changing the project:

1. `docs/AI_CONTEXT.md`
2. `docs/ARCHITECTURE.md`
3. `docs/GAME_DESIGN.md`
4. `docs/CONTENT_GUIDE.md`
