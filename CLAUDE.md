# CLAUDE.md

## Project

Slobberknocker — wrestling auto-shooter roguelite in Phaser 3 + TypeScript + Vite.

## Commands

```bash
npm run dev       # Dev server (localhost:5173)
npm run build     # Production build
npm run typecheck # TypeScript check (no emit)
npm run lint      # ESLint
```

## Code Style

- TypeScript strict mode, no `any`
- ES modules, named exports (except Phaser scenes which use default export)
- Phaser scenes extend `Phaser.Scene`, game objects extend `Phaser.GameObjects.*`
- Use Phaser's built-in object pooling (`this.add.group`) for entities that spawn/despawn frequently (projectiles, enemies, pickups)
- Game data lives in `src/data/` as typed constants — not hardcoded in scenes
- State shared across scenes via Phaser's `registry` or `DataManager`, not globals

## Architecture Rules

- One scene per file in `src/scenes/`
- Entity classes in `src/entities/` — extend Phaser GameObjects, not plain classes
- Systems in `src/systems/` are plain TS classes instantiated by scenes — they don't extend Phaser classes
- Keep physics logic in CombatSystem, not scattered across entities
- Knockback and ring-out detection are the core mechanic — always test after physics changes

## Key Design Decisions

- **Ring-out is the primary win condition**, not HP depletion. Enemies have HP but the player's main tool is knockback positioning.
- **Auto-attack with upgradeable moves** — player attacks automatically, upgrades change/add moves
- **Pixel art at 320×180 base resolution**, scaled up. All sprites target 16×16 or 32×32 tiles.

## Before Making Changes

Read the relevant doc in `docs/` before working on a system:
- Gameplay/mechanics → `docs/PROJECT_BRIEF.md`
- Technical patterns → `docs/ARCHITECTURE.md`
- Asset work → `docs/ART_AND_AUDIO.md`
- Data tables (classes, moves, enemies) → `docs/GAME_DATA.md`
- What to build next → `docs/MILESTONES.md`
