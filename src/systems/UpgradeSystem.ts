import Phaser from 'phaser';
import type { UpgradeOption, PlayerMove } from '../types/game';
import { MOVES } from '../data/moves';

export class UpgradeSystem {
  private moveLevels: Map<string, number> = new Map();
  private unlockedMoves: Set<string> = new Set();

  constructor() {
    // Starting state is set when a run begins
  }

  initRun(startingMoveId: string): void {
    this.moveLevels.clear();
    this.unlockedMoves.clear();
    this.unlockedMoves.add(startingMoveId);
    this.moveLevels.set(startingMoveId, 1);
  }

  generateOptions(playerMoves: PlayerMove[], count = 3): UpgradeOption[] {
    const pool: UpgradeOption[] = [];

    // Move upgrades (upgrade existing moves)
    for (const pm of playerMoves) {
      const move = MOVES[pm.moveId];
      if (move && pm.level < move.maxLevel) {
        pool.push({
          id: `upgrade-${move.id}`,
          name: `${move.name} +`,
          description: `Upgrade ${move.name} to level ${pm.level + 1}`,
          type: 'move-upgrade',
          moveId: move.id,
        });
      }
    }

    // New move unlocks
    for (const [moveId, move] of Object.entries(MOVES)) {
      if (!this.unlockedMoves.has(moveId)) {
        pool.push({
          id: `unlock-${moveId}`,
          name: move.name,
          description: `Unlock ${move.name}: ${move.type} move`,
          type: 'move-unlock',
          moveId: moveId,
        });
      }
    }

    // Stat boosts
    pool.push(
      {
        id: 'stat-speed',
        name: 'Speed Boost',
        description: 'Move Speed +10%',
        type: 'stat-boost',
        statKey: 'moveSpeed',
        statValue: 0.1,
      },
      {
        id: 'stat-knockback',
        name: 'Power Up',
        description: 'Knockback Power +10%',
        type: 'stat-boost',
        statKey: 'knockbackPower',
        statValue: 0.1,
      },
      {
        id: 'stat-hp',
        name: 'Tough Body',
        description: 'Max HP +15',
        type: 'stat-boost',
        statKey: 'maxHP',
        statValue: 15,
      },
    );

    // Shuffle and pick
    Phaser.Utils.Array.Shuffle(pool);
    return pool.slice(0, count);
  }

  applyUpgrade(option: UpgradeOption): void {
    switch (option.type) {
      case 'move-unlock':
        if (option.moveId) {
          this.unlockedMoves.add(option.moveId);
          this.moveLevels.set(option.moveId, 1);
        }
        break;
      case 'move-upgrade':
        if (option.moveId) {
          const current = this.moveLevels.get(option.moveId) ?? 1;
          this.moveLevels.set(option.moveId, current + 1);
        }
        break;
      case 'stat-boost':
        // Stat boosts are applied by the caller (ArenaScene) to the player
        break;
    }
  }

  getMoveLevel(moveId: string): number {
    return this.moveLevels.get(moveId) ?? 0;
  }

  isUnlocked(moveId: string): boolean {
    return this.unlockedMoves.has(moveId);
  }
}
