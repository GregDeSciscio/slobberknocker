# Game Data Reference

Data tables for classes, moves, enemies, weapons, and progression. These map directly to typed constants in `src/data/`.

## Player Classes

| Stat | High-Flyer | Strongman | Scoundrel | Tank |
|---|---|---|---|---|
| Base HP | 80 | 100 | 90 | 130 |
| Move Speed | 90 | 50 | 70 | 45 |
| Knockback Power | 1.0× | 1.5× | 1.0× | 0.7× |
| Knockback Resist | 0.6 | 0.8 | 0.7 | 0.95 |
| Weight | Light | Heavy | Medium | Very Heavy |
| Starting Move | Dropkick | Clothesline | Low Blow | Headbutt |
| Class Passive | Double jump / air dash | Super armor on heavy attacks | Crit chance + weapon duration | Auto-counter on hit |
| Unlock Condition | Default | Default | Win 1 run | Win run without being knocked down |

## Moves

### Strikes

| Move | Damage | Knockback | Cooldown (ms) | Range | Notes |
|---|---|---|---|---|---|
| Jab | 5 | 20 | 400 | Short | Fast, auto-combo to 3 hits |
| Chop | 8 | 35 | 600 | Short | Bleed at Lv3 |
| Dropkick | 12 | 60 | 1200 | Medium | Directional, player dashes forward |
| Spinning Lariat | 15 | 45 | 1500 | AoE (circle) | Hits all around player |
| Superkick | 20 | 80 | 2000 | Medium | High knockback, stun at Lv4 |

### Grapples

| Move | Damage | Knockback | Cooldown (ms) | Range | Notes |
|---|---|---|---|---|---|
| Hip Toss | 10 | 70 | 1400 | Melee | Throws enemy in aim direction |
| DDT | 18 | 50 | 1800 | Melee | Plants enemy, AoE shockwave at Lv3 |
| Powerbomb | 25 | 90 | 2500 | Melee | Vertical launch → ground slam |
| Suplex | 22 | 85 | 2200 | Melee | Throws enemy behind player |
| Piledriver | 30 | 40 | 3000 | Melee | Highest single-target damage, low knockback |

### Aerial

| Move | Damage | Knockback | Cooldown (ms) | Range | Notes |
|---|---|---|---|---|---|
| Crossbody | 15 | 55 | 1600 | AoE (cone) | Player leaps, hits landing zone |
| Moonsault | 20 | 65 | 2200 | AoE (circle) | Backflip, hits area behind then under |
| Diving Elbow | 25 | 70 | 2500 | AoE (small) | High damage, small area |
| 450 Splash | 30 | 80 | 3000 | AoE (medium) | Big windup, devastating |
| Shooting Star Press | 35 | 90 | 4000 | AoE (large) | Ultimate aerial, huge area |

## Weapons (Pickups)

| Weapon | Uses | Damage | Knockback | Special |
|---|---|---|---|---|
| Steel Chair | 5 | 20 | 100 | Wide arc, highest knockback of any pickup |
| Folding Table | 1 | 40 | 120 | Place then slam enemy through — AoE burst |
| Kendo Stick | 8 | 8 | 30 | Rapid hits, each hit stacks |
| Ladder | 3 | 15 | 60 | Long range swing or climb for aerial boost |
| Brass Knuckles | 30s | +5 per hit | +15 | Passive buff, enhances all strikes |
| Barbed Wire Bat | 4 | 18 | 50 | Bleed DoT (3 damage/sec for 5s) |
| Championship Belt | 15s | — | — | +30% damage, +20% speed for duration |

## Enemies

### Regular

| Enemy | HP | Speed | KB Resist | Weight | Behavior |
|---|---|---|---|---|---|
| Jobber | 25 | 50 | 0.1 | Light | Runs at player, weak punch |
| Midcarder | 50 | 40 | 0.3 | Medium | Combos, sometimes dodges |
| Heavyweight | 90 | 25 | 0.6 | Heavy | Slow, hard to ring-out, big hits |
| Luchador | 35 | 70 | 0.15 | Light | Dashes, leaps, attacks from angles |
| Dirty Fighter | 45 | 45 | 0.3 | Medium | Throws powder (blind), uses weapons |

### Mini-Bosses

| Mini-Boss | HP | Weapon | Special |
|---|---|---|---|
| The Manager | 80 | Briefcase | Summons 2 jobbers, throws money (distraction) |
| The Enforcer | 120 | Steel Chair | Charges, huge knockback swings |
| The Masked Man | 70 | None | Mirrors player's last used move |

### Bosses

| Boss | Title Defended | HP | Phases | Entrance Theme |
|---|---|---|---|---|
| Ricky Mayhem | Hardcore | 200 | 2 | Punk rock, pyro explosions |
| El Cielo | Cruiserweight | 180 | 2 | Mariachi + dubstep, confetti |
| The DePews (tag) | Tag Team | 150 each | 3 | Italian opera, smoke machines |
| Baron Krushev | Intercontinental | 300 | 3 | Military march, spotlight |
| Sal DeShmutz | World Heavyweight | 400 | 4 | Orchestral, full pyro + fireworks |
| ??? (True Final) | Undisputed | 500 | 5 | Silence → explosion |

## Championship Titles (Meta-Progression)

| Title | Unlock Condition | Reward |
|---|---|---|
| Hardcore Championship | Complete first run | Unlock Scoundrel class |
| Cruiserweight Championship | Complete run with High-Flyer, no ring-outs taken | Unlock aerial move pool |
| Tag Team Championship | Complete run using partner mechanic | Unlock tag partner system |
| Intercontinental Championship | Defeat Baron Krushev | Unlock equip system |
| World Heavyweight Championship | Defeat Sal DeShmutz | Unlock all starting moves |
| Undisputed Champion | Beat true final boss on hard | Hall of Fame entry, golden skin |

## Stat Upgrades (Steroids)

Between-wave level-up options. Themed as supplements/PEDs for humor.

| Upgrade | Effect | Max Stacks |
|---|---|---|
| Creatine | +10% move speed | 5 |
| Pre-Workout | +15% attack speed | 5 |
| Protein Shake | +15 max HP | 5 |
| Testosterone | +10% knockback power | 5 |
| HGH | +10% knockback resistance | 5 |
| Adrenaline Shot | +1 second invincibility on hit | 3 |
| Smelling Salts | Revive once per match at 50% HP | 1 |
