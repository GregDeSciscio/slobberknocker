# Slobberknocker — Case Study

A development log and portfolio write-up for Slobberknocker, a wrestling-themed auto-shooter roguelite built with Phaser 3, TypeScript, and Vite.

---

## Project Overview

**Genre:** Auto-shooter roguelite with wrestling theming and Smash Bros-style knockback mechanics

**Tech Stack:** Phaser 3 (WebGL), TypeScript (strict), Vite, Arcade Physics

**Target Platform:** Web (desktop browsers), with potential mobile later

**Solo Project Role:** Game design, programming, systems architecture, data modeling

### What Makes It Different

Most survivor-likes use HP-depletion as the kill mechanic. Slobberknocker replaces this with a **ring-out knockback system** inspired by Super Smash Bros — enemies accumulate damage percentage that amplifies how far knockback sends them. The wrestling ring boundary becomes the kill zone. This creates a fundamentally different moment-to-moment gameplay feel: positioning and knockback vectors matter more than raw DPS.

---

## Development Timeline

### Phase 1: Design & Documentation (Pre-Development)

**Objective:** Fully design the game before writing code.

**Work Done:**
- Wrote comprehensive game design document (PROJECT_BRIEF.md) covering core mechanics, player classes, enemies, bosses, progression systems, and 4-milestone scope
- Defined technical architecture (ARCHITECTURE.md): Phaser config, scene flow, entity pattern, system responsibilities, object pooling strategy, state management approach
- Created art & audio guide (ART_AND_AUDIO.md): pixel art specs, animation frames, sprite sheet strategy, SFX categories, music structure
- Built complete data tables (GAME_DATA.md): 4 player classes, 15 moves across 3 categories, 7 weapon pickups, 5 enemy types, 3 mini-bosses, 6 bosses, 6 championship titles, 7 stat upgrades
- Defined milestone plan (MILESTONES.md) with granular task checklists per phase

**Decisions Made:**
- Chose **Arcade Physics over Matter.js** — simpler, faster, and sufficient for top-down overlap detection. Knockback is manual velocity calculation, not physics-engine driven.
- Chose **data-driven design** — all game content (moves, enemies, classes, waves) defined as typed constants in `src/data/`. Allows tuning without touching game logic.
- Chose **320x180 base resolution** — matches the chunky pixel art style, scales cleanly, and keeps the asset budget tiny (~5MB target).
- Chose **object pooling** from day one — enemies, projectiles, and pickups use activate/deactivate rather than create/destroy, critical for maintaining 60 FPS with 50+ active entities.

**Lessons Learned:**
- Front-loading the design doc paid off immediately during scaffold — every file, interface, and system had a clear purpose from the start. Zero ambiguity about "where does this go?"
- The data tables (GAME_DATA.md) became the single source of truth that both the design docs and code reference. Worth the upfront investment.

---

### Phase 2: Project Scaffold

**Objective:** Set up the complete project structure with all files compiling cleanly, before implementing any gameplay.

**Work Done:**
- Initialized Phaser 3 + TypeScript + Vite with strict mode, ESLint, path aliases
- Created type definitions covering all game data interfaces (ClassData, Move, EnemyConfig, WaveConfig, UpgradeOption, RunState, PersistentState)
- Implemented all 7 Phaser scenes with proper lifecycle methods and scene transitions
- Built 4 entity classes extending Phaser.Physics.Arcade.Sprite with pooling support
- Stubbed 4 system classes with core method signatures and knockback formula
- Defined MVP game data: 1 class (High-Flyer), 4 moves, 3 enemy types + 1 boss, 10 waves
- Created utility modules for knockback math and localStorage persistence
- Runtime-generated placeholder textures (colored rectangles) so the game runs without any art assets

**Technical Highlights:**
- **Placeholder texture pattern:** Using `scene.add.graphics().generateTexture()` to create colored rectangles at runtime. Each entity type checks `scene.textures.exists()` before generating, avoiding duplicates. This lets the full game loop run before any pixel art exists.
- **Enemy pooling:** Enemies use an `activate(config, x, y)` / `deactivate()` pattern. The WaveSystem calls `group.getFirstDead(false)` to reuse deactivated enemies before creating new ones. This is the standard Phaser pooling approach.
- **Knockback formula:** `force = baseKnockback * (1 + targetDamagePercent / 100) * (1 - targetResistance)`. Damage percentage acts as a multiplier, so enemies get easier to knock out the more you hit them — the core Smash Bros feel.

**Decisions Made:**
- Used **flat ESLint config** (eslint.config.js) instead of legacy .eslintrc — future-proof for ESLint 9+
- Put all type interfaces in a **single `types/game.ts`** file rather than splitting per domain — keeps imports simple at this project's scale. Can split later if it grows unwieldy.
- Chose **`type: "module"`** in package.json for native ES module support throughout

**Lessons Learned:**
- Phaser's `ArcadePhysicsCallback` type for overlap/collider callbacks is broader than you'd expect (includes `Body | StaticBody | Tile | GameObjectWithBody`). Using `Phaser.Types.Physics.Arcade.ArcadePhysicsCallback` as a property type avoids fighting the type system.
- Vite build produces a ~1.2MB chunk because Phaser itself is large. This is expected and acceptable — code-splitting can be added later but isn't worth the complexity during MVP.

---

### Phase 3: Gameplay Loop Implementation

**Objective:** Wire all scaffolded systems together into a playable end-to-end gameplay loop.

**Work Done:**
- Implemented enemy AI with chase behavior, attack-on-cooldown, and knockback recovery (enemies skip chase while sliding)
- Built player auto-attack system: cooldown tracking per move, nearest-enemy targeting, automatic execution when in range
- Added ring-out detection running every frame for both enemies and player, with elimination handling (XP award, death tween, deactivation)
- Wired XP accumulation and level-up flow: XP from kills/ring-outs → threshold check → pause ArenaScene → launch LevelUpScene → apply upgrade → resume
- Implemented full HUD: HP bar (color-shifting green→yellow→red), damage % text, XP bar, wave counter, move cooldown indicator squares
- Connected wave events: wave-start announcements (tween animation), boss-wave triggers BossIntroScene, run-complete triggers victory ResultsScene
- Added visual juice: hit flash (white tint 100ms), screen shake on strong hits, wave announcement tweens, ring-out danger tint (red near edges), enemy death scale-down tween

**Technical Highlights:**
- **Enemy attack via events:** Enemies emit `'enemy-attack'` events rather than calling CombatSystem directly. ArenaScene listens and routes through `applyEnemyAttack()`, keeping the Enemy class decoupled from the combat system.
- **Smash-style enemy knockback formula:** `knockback = configPower * 100 * (1 + targetDamagePercent / 100) * (1 - targetResistance)`. Enemies use their config values directly rather than move data, keeping the system simple for MVP.
- **Cooldown-based auto-attack:** Player iterates equipped moves, fires the first one off cooldown if a target is in range. This naturally prioritizes faster moves (jab) over slower ones (hip toss) since they come off cooldown first.
- **Level-up scene communication:** ArenaScene pauses itself and launches LevelUpScene with upgrade options. LevelUpScene calls `scene.resume('ArenaScene', { upgrade })` to pass the selection back. ArenaScene listens for `'resume'` event to apply the upgrade.

**Decisions Made:**
- Used **event-driven enemy attacks** instead of direct method calls — cleaner separation, ArenaScene can add visual feedback in one place
- Applied **per-frame ring-out checks** instead of collision-based — simpler, no edge cases with fast-moving entities tunneling through boundaries
- **XP scaling formula:** `xpToNextLevel = 50 + level * 25` — linear scaling keeps early levels fast and later levels require more investment
- **Immediate physics disable on enemy elimination** — body disabled before death tween to prevent phantom collisions during the scale-down animation

**Lessons Learned:**
- Phaser's `scene.resume()` can pass data as a second argument, but the receiving scene must listen for the `'resume'` event on `this.events` (not `this.scene.events`) to capture it.
- Keeping all gameplay wiring in ArenaScene's `update()` rather than distributing it across systems makes the frame-by-frame execution order explicit and debuggable. Systems own logic; the scene owns orchestration.
- Ring-out danger tinting creates a useful visual warning without any HUD clutter — entities flash red when near the ring edge, teaching the mechanic through feel.

---

## Architecture Decisions Log

Ongoing record of significant technical choices and their rationale.

| Date | Decision | Rationale | Alternatives Considered |
|------|----------|-----------|------------------------|
| 2026-02-28 | Arcade Physics, not Matter.js | Performance + simplicity. Manual knockback gives more control. | Matter.js (overkill for top-down) |
| 2026-02-28 | Data-driven game content | Separate tuning from code. Type-safe constants. | Hardcoded in scenes (fragile), JSON files (lose type safety) |
| 2026-02-28 | Single types file | Project is small enough. Fewer import paths. | Per-domain type files |
| 2026-02-28 | Runtime placeholder textures | No art dependency. Game runs immediately. | Static placeholder PNGs (extra files to manage) |
| 2026-02-28 | Flat ESLint config | Forward-compatible with ESLint 9+ | Legacy .eslintrc |
| 2026-02-28 | Event-driven enemy attacks | Decouples Enemy from CombatSystem; centralizes visual feedback in ArenaScene | Direct method calls (tighter coupling) |
| 2026-02-28 | Per-frame ring-out checks | Simple, no tunneling edge cases | Collision-based boundary (misses fast entities) |
| 2026-02-28 | Scene orchestrates, systems own logic | Explicit frame execution order, easier to debug | Systems call each other (hidden dependencies) |

---

## Refinements & Iterations

Track of things that changed from the original design during implementation.

### From Design to Code

1. **Player constructor simplified:** Original architecture doc showed `ClassData` passed to constructor. Implementation pulls it from the scene registry instead, keeping the constructor signature clean and letting CharacterSelectScene set the choice.

2. **Wave data added:** The original architecture doc listed `moves.ts`, `enemies.ts`, `classes.ts`, `titles.ts` in data/. Implementation added `waves.ts` to define wave compositions declaratively rather than generating them procedurally in WaveSystem.

3. **Enemy class unified:** Design doc hinted at per-type enemy subclasses. Implementation uses a single `Enemy` class configured via `EnemyConfig` data objects — simpler, matches the data-driven philosophy.

---

## Performance Notes

Tracking performance-relevant decisions and measurements.

- **Build size:** ~1.2MB (minified, mostly Phaser). 336KB gzipped.
- **Target:** 60 FPS with 50 active enemies + 100 projectiles + particles
- **Pooling:** Enemies, projectiles, weapons all use activate/deactivate pattern
- **Asset budget:** ~5MB total (pixel art keeps this low)

---

## What's Next

Milestone 1 core loop is playable. Remaining MVP work:
- Velocity decay / drag tuning for knockback feel
- Distinct Midcarder and Heavyweight AI behaviors (dodge, wind-up)
- Boss phase mechanics (phase 2 at 50% HP, unique attack patterns)
- Pause menu overlay UI
- Timer HUD element
- ProgressionSystem integration (record run results, award currency)
- Floating damage numbers
- Tutorial / onboarding wave
- Scene transitions (ring bell, blackout/fade)

See [TODO.md](TODO.md) for the full task breakdown.

---

*This document is updated throughout development to track decisions, lessons, and project evolution.*
