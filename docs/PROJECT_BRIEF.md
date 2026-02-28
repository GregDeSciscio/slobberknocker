# Project Brief: Slobberknocker

## Elevator Pitch

A wrestling-themed auto-shooter roguelite where you fight through waves of opponents, knock them out of the ring Smash Bros-style, collect wrestling moves and weapons as power-ups, and climb the championship ladder from curtain-jerker to undisputed world champion.

## Core Gameplay Loop

1. **Select** a wrestler class and enter a match (arena/ring)
2. **Survive** waves of enemies that spawn into the ring. Your wrestler auto-attacks with their equipped moves.
3. **Knock enemies out of the ring** using knockback mechanics. Enemies near the ropes/edge are vulnerable to ring-outs. HP damage softens enemies up; ring-out finishes them.
4. **Between waves**, choose upgrades: new wrestling moves, stat boosts (steroids), or equips.
5. **Face a boss** in the main event. Boss has an entrance cutscene with theme music and pyro.
6. **Win the title** or lose and start over with meta-progression rewards.

## Core Mechanic: Ring-Out Knockback

This is the differentiator. Unlike typical survivor games where enemies just lose HP and die, Slobberknocker uses a **knockback/ring-out system** inspired by Smash Bros:

- Enemies accumulate **damage %** (like Smash) that increases how far knockback sends them
- The **ring boundary** (ropes/edge) is the kill zone — enemies knocked past it are eliminated
- Player moves have different **knockback vectors** — some push outward, some launch upward (for juggles), some pull enemies in (for combos)
- Heavier enemies resist knockback more but are slower
- The ring itself can evolve (shrinking ring, exploding turnbuckles, cage match modifier)

### Ring-Out vs HP Kill

Enemies have HP. Reducing HP to zero *does* kill them, but it's slow. Ring-outs are faster and more rewarding (bonus XP/drops). The ideal play pattern is: soften enemies with auto-attacks, then use a big knockback move to send a cluster flying out of the ring.

### Visual Feedback Systems

Players need to *feel* and *see* knockback effectiveness:

- **Floating damage/knockback numbers** — small pixel-font numbers that pop and fade on hit
- **Ring-out danger indicator** — enemies flash red or trail sparks when near the ring boundary
- **Combo counter** — consecutive ring-outs trigger escalating callouts ("DOUBLE RING-OUT!", "TRIPLE!", "UNSTOPPABLE!")
- **Knockback trails** — speed lines behind entities being knocked back, intensity scales with force

## Player Classes

Four starting classes. More unlockable via meta-progression.

| Class | Speed | Power | Weight | Playstyle |
|---|---|---|---|---|
| **High-Flyer** | Fast | Medium | Light | Mobility, aerial moves, hit-and-run |
| **Strongman** | Slow | High | Heavy | Massive knockback, AoE slams |
| **Scoundrel** | Medium | Medium | Medium | Dirty tricks, distractions, weapon specialist |
| **Tank** | Slow | Low | Very Heavy | Hard to knock out, sustain, counter-attacks |

## Moves System (Weapons Equivalent)

Instead of guns/spells, the player collects **wrestling moves**. Each move auto-fires on a cooldown.

### Move Categories

- **Strikes:** Punches, kicks, chops, elbows — fast, low knockback, bread-and-butter damage
- **Grapples:** Suplexes, DDTs, piledrivers — slower, high damage, directional knockback
- **Aerial:** Crossbodies, moonsaults, diving elbows — AoE, require positioning
- **Signatures:** Character-specific powerful moves with long cooldowns
- **Finishers:** Ultimate moves, unlocked at high stacks. Massive knockback/damage.

### Move Upgrades

Each move can be leveled up (survivor-style pick-one-of-three between waves):
- Level 1: Base move
- Level 2-3: Improved damage/knockback/speed
- Level 4-5: Adds effects (stun, bleed, fire, AoE expansion)
- Level MAX: Signature variant with unique visual

## Weapons / Pickups (Power-Ups)

Classic wrestling weapons drop from enemies or appear in the ring:

- **Steel Chair** — Wide swing, huge knockback, limited uses
- **Folding Table** — Place it, slam enemies through it for massive AoE damage
- **Kendo Stick** — Rapid multi-hit, breaks after several uses
- **Ladder** — Climb for aerial advantage or swing as a weapon
- **Championship Belt** — Temporary buff (damage + speed)
- **Brass Knuckles** — Passive damage boost for a duration
- **Barbed Wire Bat** — Bleed DoT on hit

## Enemies

### Regular Enemies

- **Jobbers** — Weak, light, easily knocked out. Swarm in numbers.
- **Midcarders** — Moderate stats, some have signature attacks
- **Heavyweights** — Tanky, high knockback resistance, slow
- **Luchadors** — Fast, dodge-happy, attack from unexpected angles
- **Dirty Fighters** — Use weapons, throw powder, distract

### Mini-Bosses (Run-Ins / Interference)

Mini-bosses "run in" mid-match with a steel chair or weapon. They have:
- An entrance animation (sliding under the ropes)
- A signature weapon
- Higher knockback resistance
- A special attack pattern

### Bosses (Main Event)

Each boss is a champion defending their title. They feature:
- **Full entrance sequence** with theme music, pyro, lighting, and crowd reaction
- **Multiple phases** with different move sets
- **Signature and finisher moves** the player must dodge
- **Ring mechanics** — boss might change the ring (cage drops, ropes electrify, etc.)

## Progression Systems

### In-Run (Roguelite)

- XP from ring-outs and kills → level up → pick one of three upgrades
- Upgrades: new moves, move level-ups, stat boosts, equip slots
- Stat boosts themed as **steroids/supplements** (tongue-in-cheek)
- Equips: trunks, boots, entrance gear — passive bonuses

### Meta-Progression (Persistent)

- **Championship Titles** as progression milestones:
  - Hardcore Championship (first completion)
  - Cruiserweight Championship
  - Tag Team Championship (unlock partner mechanic)
  - Intercontinental Championship
  - World Heavyweight Championship
  - Undisputed Champion (true ending)
- Each title unlocks new: classes, moves, starting bonuses, cosmetics
- **Locker Room:** Persistent currency to unlock cosmetic equips
- **Hall of Fame:** Achievement tracking, stat records

## Visual Style

- **Brotato-inspired pixel art** — chunky sprites, exaggerated proportions, bold outlines
- **16×16 or 32×32 character sprites** at 320×180 base resolution, scaled up
- **Exaggerated animations** — big windups, impact frames, screen shake
- Ring is top-down or slight ¾ perspective
- Crowd as animated background tiles
- Particle FX for impacts, pyro, smoke, entrance effects

## Audio & Tone

- **Hades-like voiced character interactions** — promos, trash talk, callouts
- Funny character names: Don Depew, Sal DeShmutz, The Cremator, etc.
- Announcer callouts on big moves: "OH MY GOD!", "BAH GAWD!", "FROM THE TOP ROPE!"
- Each boss has a unique entrance theme (chiptune/synth)
- Crowd noise reacts dynamically to action (pops for big moves, boos for heels)
- Sound FX: mat slaps, bell rings, chair clangs, rope bounces

## Corpse / Body Mechanic (Simplified)

~~Original: corpses pile up and restrict movement, player must burn them.~~

**Revised:** Eliminated enemies leave **ragdoll bodies** that pile up and create soft obstacles. They fade after 8-10 seconds naturally. Certain moves (fire-based, table slams) can clear bodies early for **bonus XP**. Bodies near the ropes can be used as **stepping stones** for aerial moves. This keeps the mechanic flavorful without adding a management chore.

## Scope & MVP

### MVP (Milestone 1)

- 1 playable class (High-Flyer)
- 1 arena (standard ring + ringside area)
- Auto-attack + 4 unlockable moves
- Knockback/ring-out core mechanic
- 5 enemy types (3 regular, 1 mini-boss, 1 boss)
- Level-up screen with upgrade picks
- Boss with entrance sequence
- Basic HUD (HP, XP, move cooldowns)
- Placeholder pixel art and SFX

### Milestone 2

- All 4 classes
- 3 arena variants
- 10+ moves
- Weapon pickups (chair, table, kendo stick)
- Meta-progression (2-3 title tiers)
- Announcer callouts

### Milestone 3

- Full championship ladder (6 titles)
- 5+ bosses with unique entrances
- Equip system
- Locker room / cosmetics
- Polished art and audio
- Character voice lines / promos

### Milestone 4 (Polish)

- Ring modifiers (cage match, lumberjack, Royal Rumble mode)
- Leaderboards
- Daily/weekly challenge runs
- Full achievement system

## Accessibility

Accessibility features to implement across milestones:

- **Colorblind mode** — alternate palettes for class colors and game feedback (red/green danger/safe indicators). Critical given color-coded classes and ring-out boundary feedback.
- **Screen shake toggle** — option to reduce or disable screen shake for motion-sensitive players. Scale: Off / Reduced / Full.
- **HUD scaling** — option to increase HUD element sizes for readability. Especially important at 320×180 base resolution.
- **Remappable controls** — keyboard and gamepad bindings configurable in settings menu.
- **Audio cues for visual events** — ensure ring-out danger, boss phase transitions, and combo milestones have distinct audio cues alongside visual indicators.
