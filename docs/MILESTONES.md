# Milestones

Development phases for Slobberknocker. Each milestone builds on the previous and results in a playable state.

---

## Milestone 1 — Core Loop (MVP)

The game is playable end-to-end with placeholder art.

### Setup
- [x] Initialize Phaser 3 + TypeScript + Vite project
- [x] Configure 320×180 base resolution with pixel-perfect scaling
- [x] Set up Arcade physics (no gravity, top-down)
- [x] Create scene skeleton: Boot → Menu → CharacterSelect → Arena → LevelUp → BossIntro → Results
- [x] Type definitions for all game data (ClassData, Move, EnemyConfig, WaveConfig, etc.)
- [x] Data files: classes, moves, enemies, waves, titles
- [x] Utility modules: physics helpers, localStorage wrapper

### Player
- [x] Player entity with 8-directional movement (keyboard)
- [ ] Gamepad support
- [x] Auto-attack system: player fires current move on cooldown toward nearest enemy
- [x] Damage % accumulator (Smash-style)
- [x] Knockback reaction with velocity-based knockback
- [ ] Velocity decay / drag tuning
- [x] Death / ring-out state

### Ring & Ring-Outs
- [x] Arena scene with ring boundary (rectangular, visible ropes)
- [x] Ring-out detection: entity crosses boundary → elimination
- [x] Ring-out animation and XP reward
- [x] Player ring-out = match loss
- [ ] Ringside area outside ropes (enemies can be knocked here before full ring-out)

### Enemies
- [x] Base Enemy class with pooling (activate/deactivate pattern)
- [x] Jobber AI: chase player, melee attack
- [-] Midcarder AI: slightly smarter, occasional dodge (uses base chase for now)
- [-] Heavyweight AI: slow, high knockback resistance (uses base chase, slow speed from config)
- [x] Enemy data configs (Jobber, Midcarder, Heavyweight, Ricky Mayhem)
- [x] Enemy ring-out and HP death behaviors

### Combat
- [x] CombatSystem: damage calculation, knockback vectors
- [x] Knockback formula: base × (1 + damage%) × (1 - resistance)
- [x] Collision groups: player↔enemy, enemy↔boundary ring-out checks
- [x] Hit flash and screen shake

### Waves
- [x] WaveSystem: spawn enemies in escalating waves (10 waves defined)
- [x] Rest period between waves (2-second delay)
- [x] Wave counter HUD element + wave announcement tween
- [x] Final wave triggers boss (wave 10 = Ricky Mayhem)

### Upgrades
- [x] XP bar and level-up trigger
- [x] LevelUpScene overlay: pick 1 of 3 upgrades
- [x] 4 starting moves defined (Jab, Dropkick, Chop, Hip Toss)
- [x] 3 stat upgrades defined (speed, knockback power, HP)
- [x] UpgradeSystem: option generation, move unlock/upgrade, stat boost logic
- [x] Move level-up (Lv1 → Lv2 for damage/cooldown improvement)

### Boss
- [x] 1 boss data defined (Ricky Mayhem)
- [x] BossIntroScene: entrance animation with placeholder effects (tween + screen shake)
- [ ] Boss 2-phase mechanic
- [ ] Boss attack patterns (charge, AoE slam, summon jobbers)
- [ ] Boss defeat → Results screen with title unlock

### HUD
- [x] Player HP bar (color shifts green→yellow→red as HP drops)
- [x] Damage % indicator (text next to HP bar)
- [x] XP bar
- [x] Move cooldown icons (small squares docked at bottom)
- [x] Wave counter (persistent text + flash announcement on wave start)
- [ ] Timer (show between waves or on demand, not persistent — preserve screen real estate)
- [ ] Auto-hiding HUD (fade to ~20% opacity during calm, return on combat events)

### Pause Menu
- [x] Pause toggle (ESC key pauses/resumes physics)
- [ ] Pause menu overlay UI (resume, settings, quit to menu)
- [ ] Volume controls (music, SFX, announcer)

### Death / Game-Over Screen
- [x] ResultsScene with victory/elimination display
- [x] Run stats summary (kills, ring-outs, waves cleared, time)
- [x] Retry / quit to menu options
- [x] Wire up actual game-over triggers (player ring-out, HP depletion)

### Tutorial / Onboarding
- [ ] First-run tutorial wave (2-3 jobbers with guided prompts)
- [ ] Teach ring-out mechanic ("Knock them past the ropes!")
- [ ] Teach damage % ("Soften them up first!")
- [ ] Skip option for returning players

### Scene Transitions
- [ ] Ring bell + blackout transition for match start/end
- [ ] Spotlight fade for boss intros
- [ ] No hard cuts between scenes — every transition is authored

---

## Milestone 2 — Content & Classes

The game has variety and replayability.

### Classes
- [ ] All 4 classes implemented with unique stats and passives
- [ ] Character select screen with class preview
- [ ] Starting move differs per class

### Moves
- [ ] Full move pool: 5 strikes, 5 grapples, 5 aerials
- [ ] Move upgrade paths to Lv5 with added effects
- [ ] Moves have distinct visual and knockback profiles

### Weapons
- [ ] Pickup entity with pooling
- [ ] Steel Chair, Folding Table, Kendo Stick implemented
- [ ] Weapons drop from enemies or spawn in ring
- [ ] Limited uses, clear visual feedback on remaining uses

### Enemies
- [ ] Luchador and Dirty Fighter enemy types
- [ ] Mini-boss run-in system (The Enforcer)
- [ ] Mini-boss entrance animation

### Arenas
- [ ] 3 ring variants (standard, small ring, ringside brawl)
- [ ] Ring variant affects spawn patterns and boundary size

### Meta-Progression
- [ ] Persistent save via localStorage
- [ ] Hardcore and Cruiserweight titles with unlock rewards
- [ ] Persistent currency (fans/dollars) dropped by enemies
- [ ] Unlock screen showing titles and rewards

### Polish
- [ ] Announcer callout system (text + SFX)
- [ ] Crowd ambient audio with event reactions
- [ ] Body pile mechanic (fade after 8s, clear for bonus XP)

---

## Milestone 3 — Full Campaign

Complete championship ladder with all bosses.

- [ ] All 6 bosses with unique entrances and phase mechanics
- [ ] Full championship title ladder
- [ ] Tag Team title: partner mechanic (AI ally)
- [ ] Equip system: trunks, boots, entrance gear with passive bonuses
- [ ] All weapon pickups implemented
- [ ] Signature and finisher moves per class
- [ ] Locker room screen (cosmetic unlocks)
- [ ] Character voice lines / text promos between matches
- [ ] Polished pixel art for all entities
- [ ] Full SFX and music tracks
- [ ] Ring modifier: cage match (no ring-outs, HP only)

---

## Milestone 4 — Polish & Endgame

- [ ] Ring modifiers: Royal Rumble, Lumberjack, Inferno match
- [ ] True final boss and Undisputed title
- [ ] Achievement system (Hall of Fame)
- [ ] Daily/weekly challenge runs with modifiers
- [ ] Leaderboards (local, or server if applicable)
- [ ] Difficulty modes (Normal, Hard, Legendary)
- [ ] Settings menu (audio, controls, accessibility)
- [ ] Mobile touch controls
- [ ] Performance profiling and optimization pass
- [ ] Splash screen, credits, about
