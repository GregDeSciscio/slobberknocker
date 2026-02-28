import Phaser from 'phaser';
import type { Move } from '../types/game';
import { MOVES } from '../data/moves';
import { Player } from '../entities/Player';
import { Enemy } from '../entities/Enemy';

export class CombatSystem {
  private scene: Phaser.Scene;
  private ringBounds: Phaser.Geom.Rectangle;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;

    // Default ring bounds — centered in the 320×180 arena
    this.ringBounds = new Phaser.Geom.Rectangle(20, 10, 280, 160);
  }

  setRingBounds(bounds: Phaser.Geom.Rectangle): void {
    this.ringBounds = bounds;
  }

  applyDamageAndKnockback(
    attacker: Player | Enemy,
    target: Player | Enemy,
    moveId: string,
    moveLevel: number,
  ): void {
    const moveData = MOVES[moveId];
    if (!moveData) return;

    const damage = this.calculateDamage(moveData, moveLevel);
    const knockback = this.calculateKnockback(moveData, moveLevel, target);

    target.takeDamage(damage);

    // Knockback direction: attacker → target
    const direction = new Phaser.Math.Vector2(
      target.x - attacker.x,
      target.y - attacker.y,
    ).normalize();

    target.applyKnockback(direction, knockback);
  }

  calculateDamage(move: Move, level: number): number {
    // 15% damage increase per level
    return move.baseDamage * (1 + (level - 1) * 0.15);
  }

  calculateKnockback(move: Move, level: number, target: Player | Enemy): number {
    // Smash Bros-style: knockback scales with target's accumulated damage
    const baseKB = move.baseKnockback * (1 + (level - 1) * 0.1);
    const damageMultiplier = 1 + target.damagePercent / 100;
    const resistMultiplier = 1 - target.knockbackResistance;

    return baseKB * damageMultiplier * resistMultiplier;
  }

  applyEnemyAttack(enemy: Enemy, target: Player): void {
    const damage = enemy.config.damage;
    const knockback = enemy.config.knockbackPower * 100 * (1 + target.damagePercent / 100) * (1 - target.knockbackResistance);

    target.takeDamage(damage);

    const direction = new Phaser.Math.Vector2(
      target.x - enemy.x,
      target.y - enemy.y,
    ).normalize();

    target.applyKnockback(direction, knockback);
  }

  executePlayerMove(player: Player, target: Enemy, moveId: string, moveLevel: number): void {
    this.applyDamageAndKnockback(player, target, moveId, moveLevel);
  }

  checkRingOut(entity: Player | Enemy): boolean {
    return entity.isRingedOut(this.ringBounds);
  }

  update(_delta: number): void {
    // Per-frame combat logic handled by ArenaScene
  }
}
