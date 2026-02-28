# Architecture

Technical architecture for Slobberknocker using Phaser 3 + TypeScript + Vite.

## Engine Setup

### Phaser Config

```typescript
{
  type: Phaser.AUTO,           // WebGL with Canvas fallback
  width: 320,                  // Base resolution
  height: 180,
  pixelArt: true,              // Nearest-neighbor scaling
  scale: {
    mode: Phaser.Scale.FIT,    // Scale to fit viewport
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',         // Arcade physics for performance
    arcade: {
      gravity: { x: 0, y: 0 }, // Top-down, no gravity
      debug: false
    }
  }
}
```

### Why Arcade Physics (not Matter.js)

Arcade is faster and sufficient. We need: overlap detection, velocity, basic collision. Knockback is calculated manually (direction vector × knockback force × damage%). Matter.js adds overhead we don't need for a top-down arena.

## Scene Flow

```
BootScene → MenuScene → CharacterSelect → ArenaScene ⇄ LevelUpScene
                                              ↓
                                        BossIntroScene → ArenaScene (boss phase)
                                              ↓
                                        ResultsScene → MenuScene
```

- `BootScene`: Preload all assets, show loading bar
- `ArenaScene`: The main gameplay scene. Pauses and launches `LevelUpScene` as overlay.
- `BossIntroScene`: Runs as a cutscene, then returns to ArenaScene in boss mode.

## Entity Pattern

All game entities extend Phaser GameObjects and use composition for behavior.

```typescript
// Player.ts
export class Player extends Phaser.Physics.Arcade.Sprite {
  public damagePercent: number = 0;  // Smash-style damage accumulator
  public knockbackResistance: number;
  private moves: Move[] = [];

  constructor(scene: Phaser.Scene, x: number, y: number, classData: ClassData) {
    super(scene, x, y, classData.spriteKey);
    // ... setup
  }

  public addMove(move: Move): void { /* ... */ }
  public getMoves(): Move[] { return this.moves; }
}
```

### Enemy Subtypes

Enemies share a base `Enemy` class. Variants are configured via data objects, not deep inheritance:

```typescript
const JOBBER: EnemyConfig = {
  key: 'jobber',
  hp: 30,
  speed: 40,
  knockbackResistance: 0.2,
  weight: 'light',
  attacks: [{ type: 'melee', damage: 5, range: 20, cooldown: 1500 }]
};
```

## Core Systems

### CombatSystem

Owns all damage calculation, knockback, and ring-out detection.

```typescript
// Knockback formula (applied in CombatSystem):
const direction = new Phaser.Math.Vector2(
  target.x - attacker.x,
  target.y - attacker.y
).normalize();

const force = move.baseKnockback
  * (1 + target.damagePercent / 100)
  * (1 - target.knockbackResistance);

target.body.velocity.x += direction.x * force;
target.body.velocity.y += direction.y * force;
```

Ring-out check runs every physics step:
- If entity center passes ring boundary → ring-out triggered
- Ring boundary is a rectangle defined in ArenaScene
- Ring-out plays elimination animation + awards XP

### WaveSystem

Controls enemy spawning per match.

```
Wave structure:
  - Each wave defines: enemyTypes[], count, spawnDelay, spawnPattern
  - Waves escalate in difficulty (more enemies, heavier types)
  - Every N waves: mini-boss run-in
  - Final wave: boss trigger
```

Enemies spawn from ring edges (sliding under ropes) or from crowd (thrown in).

### UpgradeSystem

Manages the level-up pick screen.

- Maintains pool of available upgrades (moves, stats, equips)
- Generates 3 random options weighted by class affinity and current build
- Applies selected upgrade immediately
- Tracks move levels for upgrade paths

### ProgressionSystem

Handles meta-progression across runs.

- Reads/writes to localStorage
- Tracks: titles earned, currency, unlocks, stats
- Determines which content is available based on progression state

## Object Pooling

Critical for performance. Pool these entities:

- **Projectiles** — `scene.physics.add.group({ classType: Projectile, maxSize: 100, runChildUpdate: true })`
- **Enemies** — Pool per enemy type, recycle on death/ring-out
- **Pickups** — Small pool, recycle on collection
- **Particles** — Use Phaser's built-in particle emitter manager

### Pool Pattern

```typescript
// In ArenaScene.create()
this.enemyPool = this.physics.add.group({
  classType: Enemy,
  maxSize: 50,
  runChildUpdate: true,
  createCallback: (item: Phaser.GameObjects.GameObject) => (item as Enemy).init()
});

// Spawning
const enemy = this.enemyPool.get(x, y) as Enemy;
if (enemy) {
  enemy.activate(config);
}
```

## Collision Groups

```
Player ↔ Enemy          → Player takes damage, both get knockback
Player ↔ Pickup         → Collect pickup
PlayerProjectile ↔ Enemy → Enemy takes damage + knockback
Enemy ↔ Enemy           → Soft collision (nudge apart)
Enemy ↔ RingBoundary    → Ring-out check
Player ↔ RingBoundary   → Ring-out check (player loss)
```

## Camera & Viewport

- Camera follows player with slight deadzone for arena feel
- Screen shake on big impacts (scaled to knockback force)
- Flash effects on finishers
- Camera zoom-in on boss entrance, zoom-out during gameplay

## Data-Driven Design

All game content defined in `src/data/`:

- `classes.ts` — Player class stats, starting moves, unlock conditions
- `moves.ts` — Move definitions, upgrade paths, stats per level
- `enemies.ts` — Enemy configs (regular, mini-boss, boss)
- `waves.ts` — Wave compositions, spawn patterns, boss wave triggers
- `titles.ts` — Championship title definitions, unlock requirements
- `equips.ts` — Equip items, stat bonuses (Milestone 3)

This keeps gameplay tuning separate from code logic. Designers can adjust numbers without touching systems.

## State Management

- **In-scene state:** Phaser `DataManager` on the scene (`this.data`)
- **Cross-scene state:** Phaser `registry` (game-level DataManager)
- **Persistent state:** localStorage via ProgressionSystem (wrapped for safety)

Do NOT use global variables or singletons for game state.

## Performance Targets

- **60 FPS** with up to 50 active enemies, 100 projectiles, and particle effects
- Asset budget: ~5MB total (pixel art keeps this low)
- Use `setActive(false) / setVisible(false)` for pooled objects, not `destroy()`
- Texture atlases for all sprites (one atlas per category)
- Bitmap fonts for HUD text (no TTF rendering in gameplay)
