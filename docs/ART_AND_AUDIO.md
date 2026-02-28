# Art & Audio Guide

## Visual Style

Brotato-inspired pixel art: chunky, exaggerated, readable at small sizes, bold outlines, limited palette per character.

### Resolution & Scale

- Base canvas: **320×180** pixels
- Scaled up with `pixelArt: true` (nearest-neighbor)
- Character sprites: **32×32** for player/bosses, **16×16** for regular enemies
- Pickup/weapon sprites: **16×16**
- Ring tiles: **16×16**

### Perspective

¾ top-down (like classic SNES wrestling or Brotato). Characters face the camera slightly. Shadows cast downward.

### Color Palette

Use a strict shared palette (~24 colors) to maintain cohesion and pixel art readability. A tighter palette forces better contrast and keeps sprites legible at small sizes. Use a proven pixel art palette (e.g., from Lospec) as the base and expand only if needed.

Each wrestler class has a dominant color:
- High-Flyer: Blue/cyan
- Strongman: Red/orange
- Scoundrel: Purple/gold (note: purple/green reads as "villain/poison" at small sizes — test at 32×32 before committing; purple/gold or green/black are safer alternatives)
- Tank: Gray/gold

### Animation Specs

- Idle: 2-4 frames, looping
- Walk: 4 frames per direction
- Attack: 3-5 frames (windup → impact → recovery), impact frame is held 2x
- Hit reaction: 2 frames + flash white
- Ring-out: 3-4 frame tumble + poof/star particle
- Boss entrance: 8-12 frames, unique per boss

### Sprite Sheets

Pack into **texture atlases** (one per category):
- `player.png` — All player class sprites and animations
- `enemies.png` — All enemy sprites and animations
- `weapons.png` — Pickup/weapon sprites
- `ring.png` — Ring tiles, ropes, turnbuckles, crowd
- `fx.png` — Particles, impact stars, smoke, pyro
- `ui.png` — HUD elements, icons, frames

Use Phaser's atlas JSON format (TexturePacker or free alternatives).

### VFX

- **Impact:** White flash on hit sprite + impact star particle at contact point
- **Knockback:** Speed lines behind knocked entity (2-3 frame particle)
- **Ring-out:** Entity flies off screen + star burst + crowd pop particle
- **Level up:** Screen-wide flash + radial burst
- **Boss entrance:** Smoke particles, screen-edge pyro (upward particle streams), spotlight cone overlay
- **Screen shake:** On heavy hits — scale shake intensity to knockback force

## Audio

### Music

- **Menu:** Hype entrance-style synth/chiptune
- **Arena:** Looping uptempo battle track, layers add as wave difficulty increases
- **Boss entrance:** Unique 15-30 second theme per boss (chiptune/synth)
- **Boss fight:** Intensified arena track variant
- **Results:** Victory fanfare or defeat sting

### SFX Categories

- **Combat:** Punch impact, slam, chop, kick — vary pitch slightly per hit to avoid repetition
- **Weapons:** Chair clang (metallic), table crack (wood snap), kendo stick whip
- **Ring:** Rope bounce, mat thud, turnbuckle slam, bell ring (start/end of match)
- **UI:** Menu select, level up chime, upgrade pick, XP collect tick
- **Crowd:** Base ambient loop, pop (big move), chant (boss fight), boo (heel actions)
- **Announcer:** Pre-recorded callouts — "FROM THE TOP ROPE!", "RING OUT!", "THE MAIN EVENT!" etc.

### Audio Implementation

- Use Phaser's `SoundManager` with Web Audio API
- Music: `scene.sound.play('arena_bgm', { loop: true, volume: 0.5 })`
- SFX: Fire-and-forget with slight pitch randomization
- Announcer: Queue system — don't overlap callouts, prioritize by importance
- Crowd: Continuous ambient layer, duck during announcer, swell on events

### Voice Lines (Stretch Goal)

- Character promos: Short text-to-speech or recorded lines during character select and between matches
- Trash talk: Random barks during combat ("IS THAT ALL YOU GOT?", "STAY DOWN!")
- MVP: Text-only with portrait art (Punch-Out!! style). Voice added later.

## Asset Pipeline

1. Create sprites in pixel art tool (Aseprite, Pixelorama, LibreSprite)
2. Export as PNG sprite sheets or use TexturePacker for atlas
3. Place in `public/assets/sprites/` (atlases) or `public/assets/audio/`
4. Load in `BootScene.preload()` with Phaser loader
5. Reference by atlas key + frame name in code

### Placeholder Strategy

For development, use colored rectangles and basic shapes. Phaser's `generateTexture` and graphics primitives work for this. Replace with real art iteratively.

```typescript
// Placeholder: colored rectangle for player
const graphics = this.add.graphics();
graphics.fillStyle(0x3366ff);
graphics.fillRect(0, 0, 32, 32);
graphics.generateTexture('player_placeholder', 32, 32);
graphics.destroy();
```
