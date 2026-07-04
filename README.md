# One Life

A Life Simulation Text-Based RPG built with React, TypeScript, and Vite.

The player ages up year by year, receives life events, chooses actions, changes stats, and builds a life log until death.

The current draft includes a basic family profile, relationship effects, family events, yearly actions, education progression, local saves, and a compact life summary after death.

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
Create life
Take optional yearly actions
Age +1
Pick eligible event
Choose an option
Apply stat, education, relationship, and money effects
Append life log
Save to localStorage
Repeat until death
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
