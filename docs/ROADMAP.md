# Roadmap

This roadmap is organized around one question, not around a list of systems:

```txt
Does the player want to start one more life?
```

A life sim is not fun because it has a career system or a finance system. It is fun
because each life feels like a distinct **identity**, produces an unexpected **story**,
carries real **stakes**, and leaves a **legacy** worth chasing again. Systems only exist
to serve those four pillars. Features below are grouped by the pillar they feed, then
sequenced into phases by dependency and payoff.

## The Four Fun Pillars

1. **Identity** — every life should feel different from the first year.
2. **Story** — events should connect into a life, not fire at random and be forgotten.
3. **Stakes** — a life must be able to go wrong in memorable ways.
4. **Legacy** — death should create a reason to press "new life" again.

---

## Foundation (Built)

The playable core already exists and must keep working after every change:

- New life, age up, random eligible events, data-driven choice effects.
- Core stats (health, happiness, intelligence, looks) clamped 0–100; money can go negative.
- Family profile at birth, relationship values, family events.
- Yearly actions (limit 2/year), education milestones, College and Graduate progression.
- Life log, death rule, compact life summary, localStorage save/load with migration.

Everything below is additive. Do not regress the foundation.

---

## Phase 2: The Story Engine + Content Depth

**Goal:** turn isolated random events into a life that remembers itself, and give each
run a distinct starting identity — *before* writing a large volume of content, so new
content is authored against the final shape.

### 2.1 Memory & event chains (do this first) — Pillar: Story
- **Status:** Done.
- **Feature:** add a `flags` map to `Player` and let event/action `condition?` (already in
  the type) read it. Choices can set/clear flags.
- **Goal:** an event outcome at age 8 can unlock a follow-up event at age 20. This is the
  single change that converts "random events" into "a life story." Author all later
  content on top of it.

### 2.2 Birth identity — Pillar: Identity
- **Status:** Done. (Gender is player-chosen on New Life — male/female/random — instead of
  roll-only; traits are rolled at birth as planned.)
- **Feature:** roll **traits/talents** at birth (e.g. bright, charismatic, athletic,
  frail, unlucky) that bias starting stats and event weights. Add a **gender/sex** field
  to `Player` (currently missing, but needed by relationship and family content).
- **Goal:** two lives started back-to-back should feel visibly different in year one.

### 2.3 Life goals / bucket list — Pillar: Identity + Legacy
- **Status:** Done. (Player picks 1–3 goals from 8 on New Life, or rolls random; progress
  latches permanently and is tallied in the death summary.)
- **Feature:** assign or let the player pick 1–3 life ambitions (e.g. reach 10M money,
  marry, earn a Graduate degree, reach a top career rank).
- **Goal:** give the player a target beyond "don't die," and a scoreable outcome at death.

### 2.4 Content depth — Pillar: Story
- **Status:** Done. (76 events + 12 yearly actions; 5 new flag-driven chains — first love,
  sworn-friend betrayal, midnight racer, house fire, family secret; weights rebalanced via
  a 200-life simulation: distinct events seen per life 15→34, repeats per life 60→25.)
- **Feature:** grow to 50–100 events spread across all tags (childhood, school, career,
  family, relationship, health, money, random) and all age phases; rebalance `weight` per
  age phase; add more education/relationship/career/health/family events; add more yearly
  actions gated by age and career.
- **Goal:** the player rarely sees a repeat within a single life, and each age phase has
  its own texture.

---

## Phase 3: Stakes + Living Systems

**Goal:** make lives able to go wrong in dramatic ways, and turn flat number-tracking
systems into things with names, ladders, and arcs.

### 3.1 Real careers — Pillar: Identity + Stakes
- **Feature:** named careers with promotion ladders, salary curves, application
  requirements (education/age/intelligence), promotions, quitting, and getting fired.
  Replace the bare `job: string` with a structured job/career state.
- **Goal:** a long-term ladder the player can climb, fall off, or restart — a source of
  pride and of failure.

### 3.2 Relationships as characters — Pillar: Story + Stakes
- **Feature:** promote relationships from bare numbers to named entities (name, type,
  closeness, status). Support dating → marriage → divorce, drift, conflict, and
  reconciliation. Introduce recurring named NPCs (childhood friend, rival, mentor).
- **Goal:** emotional beats the player remembers — a betrayal, a reunion, a breakup.

### 3.3 Risk & drama — Pillar: Stakes
- **Feature:** crime and consequences (theft/fraud → arrest → prison time that skips
  years); random accidents and disasters; gambling / lottery / risky investment for
  high-variance money; addictions and vices with downward spirals to escape.
- **Goal:** the moments players screenshot and retell.

### 3.4 Health, disease & mind — Pillar: Stakes
- **Feature:** chronic conditions and diseases tied to age and habits (not just an
  `health` number), recovery decisions, and a mental-health/burnout dimension.
- **Goal:** mortality and wellbeing feel earned by choices, not arbitrary.

### 3.5 Personal finance — Pillar: Stakes
- **Feature:** yearly income and expenses, assets (house, car, pets) as status, money
  sinks, and event hooks; basic investing.
- **Goal:** money becomes a resource to manage over a lifetime, not a single counter.

### 3.6 Action system depth — Pillar: Identity
- **Feature:** action categories with cooldowns, costs, and unlocks gated by age, career,
  education, and traits.
- **Goal:** the yearly-action menu evolves as the life does.

---

## Phase 4: Legacy, Meta & Polish

**Goal:** give death meaning and make "new life" irresistible.

### 4.1 End-of-life payoff — Pillar: Legacy
- **Feature:** achievements/titles, a life score and rating, a named cause of death, and
  goal completion tallied against the Phase 2 bucket list.
- **Goal:** every death produces a verdict worth reacting to.

### 4.2 Generational play (heir) — Pillar: Legacy
- **Feature:** on death, continue as a child, inheriting money and some traits.
- **Goal:** the strongest replay driver — a life becomes a dynasty.

### 4.3 Meta & sharing — Pillar: Legacy
- **Feature:** a shareable life-summary card, a hall of fame of past lives, and
  cross-life statistics/records.
- **Goal:** compare runs and show off the wildest ones.

### 4.4 Presentation
- **Feature:** improved mobile UI, multiple save slots, and general polish.
- **Goal:** the game is pleasant to play in long sessions on any device.

---

## Recommended Priority (highest fun per effort)

1. **Memory & event chains (2.1)** — small model change, unlocks every future event.
2. **Birth identity: traits + goals (2.2, 2.3)** — makes each run distinct and directed.
3. **Risk & drama events (3.3)** — pure content that creates memorable, shareable moments.
4. **Real careers (3.1)** — the long-term goal players climb toward.
5. **End-of-life payoff (4.1)** — the reason to press "new life."

Do 2.1 before authoring bulk content: it is the foundation the story rests on.
