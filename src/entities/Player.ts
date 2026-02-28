import Phaser from 'phaser';
import type { ClassData, PlayerMove } from '../types/game';
import { CLASSES } from '../data/classes';
import { MOVES } from '../data/moves';
import type { Enemy } from './Enemy';

export class Player extends Phaser.Physics.Arcade.Sprite {
  public damagePercent = 0;
  public knockbackResistance: number;
  public classData: ClassData;
  public playerMoves: PlayerMove[] = [];
  public currentHP: number;
  public maxHP: number;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    // Use a placeholder rectangle until real sprites exist
    const graphics = scene.add.graphics();
    graphics.fillStyle(0x4488ff, 1);
    graphics.fillRect(0, 0, 12, 16);
    graphics.generateTexture('player-placeholder', 12, 16);
    graphics.destroy();

    super(scene, x, y, 'player-placeholder');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    const classId = scene.registry.get('selectedClass') as string || 'high-flyer';
    this.classData = CLASSES[classId];

    this.maxHP = this.classData.baseHP;
    this.currentHP = this.maxHP;
    this.knockbackResistance = this.classData.knockbackResistance;

    // Set up starting move
    const startingMove = MOVES[this.classData.startingMoveId];
    if (startingMove) {
      this.playerMoves.push({
        moveId: startingMove.id,
        level: 1,
        cooldownRemaining: 0,
      });
    }

    // Physics body
    this.setCollideWorldBounds(false); // ring-out is possible
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(10, 14);
    body.setDrag(200, 200);
  }

  handleMovement(cursors: Phaser.Types.Input.Keyboard.CursorKeys): void {
    const speed = this.classData.moveSpeed;
    const body = this.body as Phaser.Physics.Arcade.Body;

    body.setVelocity(0, 0);

    if (cursors.left.isDown) {
      body.setVelocityX(-speed);
    } else if (cursors.right.isDown) {
      body.setVelocityX(speed);
    }

    if (cursors.up.isDown) {
      body.setVelocityY(-speed);
    } else if (cursors.down.isDown) {
      body.setVelocityY(speed);
    }

    // Normalize diagonal movement
    if (body.velocity.length() > speed) {
      body.velocity.normalize().scale(speed);
    }
  }

  takeDamage(damage: number): void {
    this.currentHP -= damage;
    this.damagePercent += damage;

    if (this.currentHP <= 0) {
      this.currentHP = 0;
    }
  }

  applyKnockback(direction: Phaser.Math.Vector2, force: number): void {
    const effectiveForce = force * (1 - this.knockbackResistance);
    const scaledForce = effectiveForce * (1 + this.damagePercent / 100);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(
      direction.x * scaledForce,
      direction.y * scaledForce,
    );
  }

  isRingedOut(ringBounds: Phaser.Geom.Rectangle): boolean {
    return !ringBounds.contains(this.x, this.y);
  }

  updateCooldowns(delta: number): void {
    for (const pm of this.playerMoves) {
      if (pm.cooldownRemaining > 0) {
        pm.cooldownRemaining -= delta;
      }
    }
  }

  getReadyMove(): PlayerMove | null {
    for (const pm of this.playerMoves) {
      if (pm.cooldownRemaining <= 0) {
        return pm;
      }
    }
    return null;
  }

  resetMoveCooldown(moveId: string): void {
    const pm = this.playerMoves.find((m) => m.moveId === moveId);
    if (pm) {
      const moveData = MOVES[moveId];
      if (moveData) {
        pm.cooldownRemaining = moveData.cooldown;
      }
    }
  }

  findNearestEnemy(enemyGroup: Phaser.Physics.Arcade.Group): Enemy | null {
    let nearest: Enemy | null = null;
    let nearestDist = Infinity;

    const enemies = enemyGroup.getChildren() as Enemy[];
    for (const enemy of enemies) {
      if (!enemy.active) continue;
      const dist = Phaser.Math.Distance.Between(this.x, this.y, enemy.x, enemy.y);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = enemy;
      }
    }

    return nearest;
  }
}
