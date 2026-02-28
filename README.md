# Slobberknocker

A wrestling-themed auto-shooter roguelite built with Phaser 3 and TypeScript.

Fight through over-the-top matches, knock enemies out of the ring, level up your wrestler, and face the champion in the main event for the title.

## Genre

Auto-shooter / bullet-hell survivor-like with wrestling theming, Smash Bros-style ring-out mechanics, and roguelite progression.

## Quick Start

```bash
npm install
npm run dev       # Start dev server at localhost:5173
npm run build     # Production build to dist/
npm run preview   # Preview production build
```

## Tech Stack

- **Engine:** Phaser 3 (latest)
- **Language:** TypeScript (strict)
- **Bundler:** Vite
- **Art Style:** Pixel art (Brotato-inspired)

## Project Structure

```
src/
├── main.ts                     # Entry point — creates Phaser.Game
├── game.ts                     # Phaser config (320×180, Arcade physics)
├── types/
│   └── game.ts                 # All TypeScript interfaces
├── scenes/
│   ├── BootScene.ts            # Asset loading with progress bar
│   ├── MenuScene.ts            # Main menu
│   ├── CharacterSelectScene.ts # Class/wrestler selection
│   ├── ArenaScene.ts           # Core gameplay
│   ├── LevelUpScene.ts         # Between-wave upgrade picks
│   ├── BossIntroScene.ts       # Boss entrance cutscene
│   └── ResultsScene.ts         # Match results / progression
├── entities/
│   ├── Player.ts               # Player sprite with movement + knockback
│   ├── Enemy.ts                # Poolable enemy with activate/deactivate
│   ├── Weapon.ts               # Pickup weapon with limited uses
│   └── Projectile.ts           # Poolable projectile
├── systems/
│   ├── CombatSystem.ts         # Damage, knockback, ring-outs
│   ├── WaveSystem.ts           # Enemy wave spawning + escalation
│   ├── UpgradeSystem.ts        # Move/stat upgrade logic
│   └── ProgressionSystem.ts    # Meta-progression & titles
├── data/
│   ├── classes.ts              # Player class definitions
│   ├── moves.ts                # Move stats + upgrade paths
│   ├── enemies.ts              # Enemy type configs
│   ├── waves.ts                # Wave compositions
│   └── titles.ts               # Championship title definitions
└── utils/
    ├── physics.ts              # Knockback calculation helpers
    └── storage.ts              # localStorage wrapper
public/
└── assets/
    ├── sprites/
    └── audio/
        ├── music/
        └── sfx/
```

## Current Status

**Milestone 1 (MVP) — In Progress**

- [x] Project scaffold (Phaser 3 + TypeScript + Vite, all compiling)
- [x] Scene flow: Boot → Menu → CharacterSelect → Arena → LevelUp → BossIntro → Results
- [x] Core systems stubbed: Combat, Wave, Upgrade, Progression
- [x] Data-driven: classes, moves, enemies, waves, titles
- [ ] Gameplay implementation (auto-attack, enemy AI, ring-outs, HUD)

See [TODO.md](TODO.md) for the full task breakdown and [MILESTONES.md](docs/MILESTONES.md) for the feature checklist.

## Documentation

- **[Project Brief](docs/PROJECT_BRIEF.md)** — Full game design, mechanics, and scope
- **[Architecture](docs/ARCHITECTURE.md)** — Technical systems and Phaser patterns
- **[Art & Audio](docs/ART_AND_AUDIO.md)** — Asset pipeline, style guide, specs
- **[Game Data](docs/GAME_DATA.md)** — Classes, moves, enemies, progression tables
- **[Milestones](docs/MILESTONES.md)** — Development phases and feature checklist
- **[TODO](TODO.md)** — Current task breakdown
- **[Case Study](CASE_STUDY.md)** — Development log and portfolio write-up

## License

TBD
