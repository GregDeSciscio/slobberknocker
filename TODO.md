# TODO

Current task breakdown for Slobberknocker. Updated as work progresses.

Legend: `[x]` done, `[-]` partial/stubbed, `[ ]` not started

---

## Milestone 1 — Core Loop (MVP)

### Setup & Scaffold
- [x] Phaser 3 + TypeScript + Vite project initialized
- [x] 320x180 base resolution, pixel-perfect scaling, Arcade physics
- [x] All 7 scenes created (Boot, Menu, CharacterSelect, Arena, LevelUp, BossIntro, Results)
- [x] Type definitions for all game data
- [x] Data files: classes, moves, enemies, waves, titles
- [x] Entity classes: Player, Enemy, Weapon, Projectile (with pooling pattern)
- [x] System classes: CombatSystem, WaveSystem, UpgradeSystem, ProgressionSystem
- [x] Utility modules: physics helpers, localStorage wrapper
- [x] Placeholder textures (runtime-generated colored rectangles)

### Player — Gameplay
- [x] 8-directional keyboard movement with diagonal normalization
- [x] Auto-attack system (fire current move on cooldown toward nearest enemy)
- [x] Auto-target nearest enemy
- [x] Move cooldown tracking per equipped move
- [ ] Velocity decay / drag tuning for knockback feel
- [x] Death state (HP reaches 0)
- [x] Ring-out state (player crosses boundary → match loss)
- [ ] Gamepad support
- [ ] I-frames after taking a hit

### Enemy AI
- [x] Base chase behavior (move toward player)
- [x] Jobber AI: rush player, melee attack on cooldown
- [-] Midcarder AI: chase with occasional dodge/sidestep (uses base chase for now)
- [-] Heavyweight AI: slow approach, big wind-up attack (uses base chase, slow speed from config)
- [ ] Enemy-to-enemy soft collision (nudge apart)
- [x] Enemy ring-out behavior (elimination animation + XP award)
- [x] Enemy HP death behavior (kill animation + XP award)

### Combat — Integration
- [x] Wire CombatSystem into ArenaScene overlap callbacks
- [x] Auto-attack → CombatSystem → damage + knockback on target
- [x] Ring-out detection running every physics step
- [x] Ring-out elimination (enemy): play animation, award XP, deactivate
- [x] Ring-out elimination (player): trigger game-over
- [x] Hit flash (white tint on damage)
- [x] Screen shake on heavy hits (scale to knockback force)
- [ ] Floating damage numbers

### Wave Flow
- [x] WaveSystem spawns enemies from ring edges
- [x] Wave announcement ("WAVE 3" text flash)
- [-] Rest period visual/audio cue between waves (2s delay exists, no audio yet)
- [x] Wave completion check → next wave or boss trigger
- [x] Boss wave triggers BossIntroScene before spawning boss

### Upgrade Flow
- [x] UpgradeSystem generates 3 options
- [x] XP accumulation from kills/ring-outs
- [x] XP bar HUD element
- [x] Level-up trigger → pause ArenaScene → launch LevelUpScene
- [x] Apply selected upgrade to player (new move, move level-up, or stat boost)
- [x] Resume ArenaScene after selection

### Boss
- [x] Ricky Mayhem data defined (200 HP, 2 phases)
- [x] BossIntroScene with entrance animation (name tween + screen shake)
- [ ] Boss phase transitions (phase 1 → phase 2 at 50% HP)
- [ ] Boss attack patterns: charge, AoE slam, summon jobbers
- [ ] Boss defeat → transition to ResultsScene with victory

### HUD
- [x] Player HP bar (color shifts green→yellow→red as HP drops)
- [x] Damage % indicator (text next to HP bar)
- [x] XP bar
- [x] Move cooldown icons (small squares at bottom)
- [x] Wave counter (persistent text + flash announcement on wave start)
- [ ] Timer (between waves or on demand)
- [ ] Auto-hiding HUD (fade during calm, return on combat)

### Pause Menu
- [x] ESC pauses/resumes physics
- [ ] Pause overlay UI (resume, settings, quit to menu)
- [ ] Volume sliders (music, SFX)

### Results & Game-Over
- [x] ResultsScene with victory/elimination display + stats
- [x] Retry and menu buttons
- [x] Wire game-over triggers (player ring-out, player HP depletion)
- [ ] ProgressionSystem.recordRunEnd() called on match end
- [ ] Currency award based on performance

### Tutorial
- [ ] First-run tutorial wave (2-3 jobbers with guided prompts)
- [ ] Teach ring-out ("Knock them past the ropes!")
- [ ] Teach damage % ("Soften them up first!")
- [ ] Skip option for returning players

### Scene Transitions
- [ ] Ring bell SFX on match start/end
- [ ] Blackout/fade transition between scenes
- [ ] Spotlight fade for boss intros

### Visual Feedback
- [ ] Knockback trails (speed lines behind knocked entities)
- [x] Ring-out danger indicator (red tint near boundary)
- [ ] Ring-out burst particles
- [ ] Level-up flash effect
- [ ] Combo counter for consecutive ring-outs

---

## Milestone 2 — Content & Classes

- [ ] All 4 classes: High-Flyer, Strongman, Scoundrel, Tank
- [ ] Character select screen with class preview and stats
- [ ] Full move pool: 5 strikes, 5 grapples, 5 aerials
- [ ] Move upgrade paths to Lv5 with added effects
- [ ] Weapon pickups: Steel Chair, Folding Table, Kendo Stick
- [ ] Luchador and Dirty Fighter enemy types
- [ ] Mini-boss: The Enforcer (run-in system)
- [ ] 3 ring variants (standard, small ring, ringside brawl)
- [ ] Persistent save / meta-progression
- [ ] Championship titles: Hardcore, Cruiserweight
- [ ] Persistent currency (fans/dollars)
- [ ] Announcer callout system
- [ ] Crowd ambient audio with event reactions
- [ ] Body pile mechanic

---

## Milestone 3 — Full Campaign

- [ ] All 6 bosses with unique entrances and phases
- [ ] Full championship title ladder
- [ ] Tag Team title with partner AI
- [ ] Equip system (trunks, boots, entrance gear)
- [ ] All weapon pickups
- [ ] Signature and finisher moves per class
- [ ] Locker room (cosmetic unlocks)
- [ ] Character promos between matches
- [ ] Polished pixel art for all entities
- [ ] Full SFX and music
- [ ] Cage match modifier

---

## Milestone 4 — Polish & Endgame

- [ ] Ring modifiers: Royal Rumble, Lumberjack, Inferno
- [ ] True final boss + Undisputed title
- [ ] Achievement system (Hall of Fame)
- [ ] Daily/weekly challenge runs
- [ ] Leaderboards
- [ ] Difficulty modes
- [ ] Settings menu (audio, controls, accessibility)
- [ ] Mobile touch controls
- [ ] Performance profiling
- [ ] Splash screen, credits

---

## Non-Milestone / Ongoing

- [ ] Replace placeholder textures with real pixel art
- [ ] Bitmap font for HUD (replace monospace text)
- [ ] Texture atlases (one per sprite category)
- [ ] Audio: music tracks, SFX, announcer lines
- [ ] Accessibility: colorblind mode, screen shake toggle, HUD scaling, remappable controls
